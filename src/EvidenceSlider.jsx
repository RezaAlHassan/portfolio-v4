import React, { useId, useRef, useState } from 'react';
import SlideToolbar from './SlideToolbar';
import './evidence-slider.css';

// Manual navigation only: wheel and page scroll never change the active slide.
export default function EvidenceSlider({ children, label, slideLabels = [] }) {
  const slides = React.Children.toArray(children);
  const [active, setActive] = useState(0);
  const id = useId();
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const select = (index) => setActive(Math.max(0, Math.min(slides.length - 1, index)));

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const next = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  }

  return <section className="evidence-slider" tabIndex={0} role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
    <SlideToolbar label="Choose a prototype screen" labels={slides.map((_, index) => slideLabels[index] || `Slide ${index + 1}`)} active={active} onSelect={select} controls={`${id}-slides`}/>
    <div className="evidence-slider-stage" id={`${id}-slides`}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick.current = false;
        gesture.current = { x: event.clientX, y: event.clientY, dragging: false };
      }}
      onPointerMove={(event) => {
        const start = gesture.current;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (!start.dragging && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
          gesture.current = null;
          return;
        }
        if (!start.dragging && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
          start.dragging = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerUp={(event) => {
        const start = gesture.current;
        gesture.current = null;
        if (!start?.dragging) return;
        suppressClick.current = true;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 50) select(active + (dx < 0 ? 1 : -1));
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { gesture.current = null; }}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (!suppressClick.current || event.detail === 0) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }}>
      {slides.map((slide, index) => <div key={slide.key} aria-hidden={index !== active} inert={index !== active} className="evidence-slider-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
        {slide}
      </div>)}
    </div>
  </section>;
}

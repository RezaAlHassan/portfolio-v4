import React, { useId, useRef, useState } from 'react';
import SlideToolbar from './SlideToolbar';
import { ExpandableImage } from './LegacyPortfolio';
import './ink-interface-carousel.css';

// Full-size interface evidence with immediate, manual slide selection.
export default function InkInterfaceCarousel({ slides, label }) {
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const carousel = useRef(null);
  const layers = useRef([]);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const id = useId();

  function select(index) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    if (next === current.current) return;
    if (layers.current[current.current]?.contains(document.activeElement)) carousel.current?.focus({ preventScroll: true });
    current.current = next;
    setActive(next);
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const next = { ArrowLeft: current.current - 1, ArrowRight: current.current + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  }

  return <section className="ink-interface-carousel" ref={carousel} tabIndex={0} role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
    <SlideToolbar label="Choose an interface" labels={slides.map(slide => slide.title)} active={active} onSelect={select} controls={`${id}-images`}/>
    <div className="ink-interface-stage" id={`${id}-images`}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick.current = false;
        gesture.current = { x: event.clientX, y: event.clientY, dragging: false };
      }}
      onPointerMove={event => {
        const start = gesture.current;
        if (!start) return;
        const dx = event.clientX - start.x, dy = event.clientY - start.y;
        if (!start.dragging && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return; }
        if (!start.dragging && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
          start.dragging = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerUp={event => {
        const start = gesture.current;
        gesture.current = null;
        if (!start?.dragging) return;
        suppressClick.current = true;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 50) select(current.current + (dx < 0 ? 1 : -1));
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { gesture.current = null; }}
      onDragStart={event => event.preventDefault()}
      onClickCapture={event => {
        if (!suppressClick.current || event.detail === 0) return;
        event.preventDefault(); event.stopPropagation(); suppressClick.current = false;
      }}>
      {slides.map((slide, index) => <div key={slide.src} ref={element => { layers.current[index] = element; }} className="ink-interface-slide"
        data-active={index === active || undefined}
        aria-hidden={index !== active} inert={index !== active} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
        <ExpandableImage src={slide.src} alt={slide.alt} caption={slide.title} loading="eager"/>
      </div>)}
    </div>
    <div className="ink-interface-caption"><h3>{slides[active].title}</h3><p>{slides[active].description}</p></div>
  </section>;
}

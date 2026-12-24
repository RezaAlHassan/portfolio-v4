import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './slide-toolbar.css';

// One control row above every image viewer: named screens on the left, arrows on the right.
export default function SlideToolbar({ labels, active, onSelect, controls, label }) {
  const rail = useRef(null);
  useEffect(() => {
    const strip = rail.current;
    const selected = strip?.children[active];
    if (!selected) return;
    if (selected.offsetLeft < strip.scrollLeft || selected.offsetLeft + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: Math.max(0, selected.offsetLeft - (strip.clientWidth - selected.offsetWidth) / 2) });
    }
  }, [active]);
  return <div className="slide-toolbar">
    <div className="slide-tabs" ref={rail} role="group" aria-label={label}>
      {labels.map((name, index) => <button key={name} type="button" aria-current={index === active ? 'true' : undefined} aria-controls={controls} onClick={() => onSelect(index)}>{name}</button>)}
    </div>
    <div className="slide-arrows">
      <button type="button" aria-label="Previous screen" aria-controls={controls} disabled={active === 0} onClick={() => onSelect(active - 1)}><ChevronLeft size={20} aria-hidden="true"/></button>
      <button type="button" aria-label="Next screen" aria-controls={controls} disabled={active === labels.length - 1} onClick={() => onSelect(active + 1)}><ChevronRight size={20} aria-hidden="true"/></button>
    </div>
    <span className="slide-status" role="status" aria-live="polite" aria-atomic="true">{`${labels[active]}, ${active + 1} of ${labels.length}`}</span>
  </div>;
}

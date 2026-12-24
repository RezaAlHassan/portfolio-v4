import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import './image-viewer.css';

const STEP = 1.5;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Full-screen image viewer. Scale 1 is the image fitted to the screen.
export default function ImageViewer({ image, onClose }) {
  const [scale, setScale] = useState(1);
  const [limit, setLimit] = useState(4);
  const dialog = useRef(null);
  const stage = useRef(null);
  const picture = useRef(null);
  const closeButton = useRef(null);
  const view = useRef({ scale: 1, x: 0, y: 0, max: 4 });
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  const apply = useCallback((next, x, y, animate = false) => {
    const img = picture.current;
    const area = stage.current;
    if (!img || !area) return;
    const size = clamp(next, 1, view.current.max);
    // Pan only as far as the image edges, and keep it centred on any side that fits.
    const spareX = Math.max(0, (img.offsetWidth * size - area.clientWidth) / 2);
    const spareY = Math.max(0, (img.offsetHeight * size - area.clientHeight) / 2);
    Object.assign(view.current, { scale: size, x: clamp(x, -spareX, spareX), y: clamp(y, -spareY, spareY) });
    img.style.transition = animate ? '' : 'none';
    img.style.transform = `translate(${view.current.x}px, ${view.current.y}px) scale(${size})`;
    setScale(size);
  }, []);

  // Zoom while keeping the point under the cursor, or the screen centre, in place.
  const zoomTo = useCallback((next, clientX, clientY, animate = true) => {
    const { scale: from, x, y, max } = view.current;
    const size = clamp(next, 1, max);
    const box = stage.current.getBoundingClientRect();
    const px = clientX === undefined ? 0 : clientX - box.left - box.width / 2;
    const py = clientY === undefined ? 0 : clientY - box.top - box.height / 2;
    apply(size, px - (px - x) * (size / from), py - (py - y) * (size / from), animate);
  }, [apply]);

  const measure = useCallback(() => {
    const img = picture.current;
    if (!img?.offsetWidth) return;
    view.current.max = clamp((img.naturalWidth / img.offsetWidth) * 1.5, 4, 8);
    setLimit(view.current.max);
    apply(view.current.scale, view.current.x, view.current.y);
  }, [apply]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === 'Tab') {
        const buttons = [...dialog.current.querySelectorAll('button:not(:disabled)')];
        const at = buttons.indexOf(document.activeElement);
        event.preventDefault();
        buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
        return;
      }
      if (event.key === 'Escape') { onClose(); return; }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const { scale: size, x, y } = view.current;
      const actions = {
        '+': () => zoomTo(size * STEP),
        '=': () => zoomTo(size * STEP),
        '-': () => zoomTo(size / STEP),
        0: () => zoomTo(1),
        ArrowLeft: () => apply(size, x + 90, y, true),
        ArrowRight: () => apply(size, x - 90, y, true),
        ArrowUp: () => apply(size, x, y + 90, true),
        ArrowDown: () => apply(size, x, y - 90, true),
      };
      if (!actions[event.key]) return;
      event.preventDefault();
      actions[event.key]();
    };
    // React wheel listeners are passive, so the page could scroll or zoom behind the viewer.
    const onWheel = event => {
      event.preventDefault();
      const delta = clamp(event.deltaY * (event.deltaMode ? 30 : 1), -120, 120);
      zoomTo(view.current.scale * Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.0025)), event.clientX, event.clientY, false);
    };
    const area = stage.current;
    window.addEventListener('keydown', onKeyDown);
    area.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      area.removeEventListener('wheel', onWheel);
    };
  }, [apply, onClose, zoomTo]);

  const startGesture = moved => {
    const points = [...pointers.current.values()];
    gesture.current = {
      ...view.current,
      moved,
      onImage: gesture.current?.onImage,
      cx: points.reduce((sum, p) => sum + p.x, 0) / points.length,
      cy: points.reduce((sum, p) => sum + p.y, 0) / points.length,
      gap: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0,
    };
  };
  const onPointerDown = event => {
    if (event.button !== 0) return;
    stage.current.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 1) gesture.current = { onImage: event.target === picture.current };
    startGesture(pointers.current.size > 1);
  };
  const onPointerMove = event => {
    if (!pointers.current.has(event.pointerId) || pointers.current.size > 2) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const points = [...pointers.current.values()];
    const start = gesture.current;
    const cx = points.reduce((sum, p) => sum + p.x, 0) / points.length;
    const cy = points.reduce((sum, p) => sum + p.y, 0) / points.length;
    if (!start.moved && Math.hypot(cx - start.cx, cy - start.cy) < 5) return;
    start.moved = true;
    const size = start.gap
      ? clamp(start.scale * Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) / start.gap, 1, view.current.max)
      : start.scale;
    const box = stage.current.getBoundingClientRect();
    const px = start.cx - box.left - box.width / 2;
    const py = start.cy - box.top - box.height / 2;
    apply(size, px - (px - start.x) * (size / start.scale) + cx - start.cx, py - (py - start.y) * (size / start.scale) + cy - start.cy);
  };
  const onPointerEnd = event => {
    if (!pointers.current.delete(event.pointerId)) return;
    if (pointers.current.size) { startGesture(true); return; }
    const { moved, onImage } = gesture.current;
    gesture.current = null;
    if (moved || event.type === 'pointercancel') return;
    if (!onImage) onClose();
    else if (view.current.scale > 1.01) zoomTo(1);
    else zoomTo(2.5, event.clientX, event.clientY);
  };

  const zoomed = scale > 1.01;
  return <div ref={dialog} className="image-viewer" role="dialog" aria-modal="true" aria-label="Image viewer" data-zoomed={zoomed || undefined}>
    <div ref={stage} className="image-viewer-stage" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
      <img ref={picture} src={image.src} alt={image.alt} draggable="false" onLoad={measure}/>
    </div>
    <div className="image-viewer-controls">
      <button type="button" onClick={() => zoomTo(view.current.scale / STEP)} aria-disabled={!zoomed} aria-label="Zoom out"><ZoomOut aria-hidden="true"/></button>
      <button type="button" className="image-viewer-level" onClick={() => zoomTo(1)} aria-label={`Zoom ${Math.round(scale * 100)}%. Fit image to screen`}>{Math.round(scale * 100)}%</button>
      <button type="button" onClick={() => zoomTo(view.current.scale * STEP)} aria-disabled={scale >= limit - 0.01} aria-label="Zoom in"><ZoomIn aria-hidden="true"/></button>
    </div>
    <button ref={closeButton} type="button" className="image-viewer-close" onClick={onClose} aria-label="Close image viewer"><X aria-hidden="true"/></button>
    {image.caption && <p className="image-viewer-caption">{image.caption}</p>}
  </div>;
}

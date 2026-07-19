import { el } from '../ui/renderer.js';

/**
 * Montessori-style letter tracing: a big faint model letter in the
 * background, a transparent canvas on top the child draws on with a
 * finger or mouse (Pointer Events cover both). No validation, no score —
 * the control of error is the model letter itself, visible under the
 * child's own stroke, exactly like sandpaper letters.
 *
 * @param {HTMLElement} container
 * @param {Object} config - { letterForm: string, color: string (CSS color) }
 */
export function renderTracingCanvas(container, { letterForm, color }) {
  const wrapper = el('div', { className: 'tracing-canvas__wrapper' });
  const guide = el('div', { className: 'tracing-canvas__guide arabic' }, letterForm);
  const canvas = document.createElement('canvas');
  canvas.className = 'tracing-canvas__draw';

  wrapper.appendChild(guide);
  wrapper.appendChild(canvas);

  let ctx = null;
  let drawing = false;
  let lastPoint = null;

  function sizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.strokeStyle = color;
  }

  function getPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function startDraw(event) {
    if (!ctx) return;
    drawing = true;
    lastPoint = getPoint(event);
    canvas.setPointerCapture(event.pointerId);
    // Draw a dot on tap alone, so a simple touch still leaves a mark
    ctx.beginPath();
    ctx.arc(lastPoint.x, lastPoint.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function moveDraw(event) {
    if (!drawing || !ctx) return;
    const point = getPoint(event);
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPoint = point;
  }

  function endDraw() {
    drawing = false;
    lastPoint = null;
  }

  function clearCanvas() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  canvas.addEventListener('pointerdown', startDraw);
  canvas.addEventListener('pointermove', moveDraw);
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);
  canvas.addEventListener('pointerleave', endDraw);

  // The wrapper needs to be laid out (real width/height) before sizing the canvas
  requestAnimationFrame(sizeCanvas);

  const clearBtn = el('button', {
    className: 'btn btn--outline tracing-canvas__clear',
    type: 'button',
    onClick: clearCanvas
  }, '🧹 Effacer');

  container.appendChild(wrapper);
  container.appendChild(clearBtn);
}

// The sky, wildlife and fireflies share dimensions and visibility rules.
export function animateHero(canvas, paint, background) {
  const parent = canvas.parentElement;
  const layers = background ? [canvas, background] : [canvas];
  let width, height, frame, last = 0, resized = true;
  let visible = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function update() {
    cancelAnimationFrame(frame);
    if (visible && width && height && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    if (resized || now - last >= 1000 / 60 - 1 || motion.matches) {
      // Changing canvas dimensions clears the bitmap. Resize and repaint in one frame.
      if (resized) sizeLayers();
      paint(width, height, now, resized);
      resized = false;
      last = now;
    }
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    resized = true;
    update();
  }
  function sizeLayers() {
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3600000 / (width * height)));
    for (const layer of layers) {
      // Keep the sky and lunar detail sharp while limiting fill work on moving layers.
      const density = layer === canvas ? Math.min(ratio, 1.5) : ratio;
      layer.width = Math.round(width * density);
      const layerHeight = layer === canvas ? height * .65 : height;
      layer.height = Math.round(layerHeight * density);
      layer.getContext('2d').setTransform(layer.width / width, 0, 0, layer.height / layerHeight, 0, 0);
    }
  }
  const sizing = new ResizeObserver(resize);
  sizing.observe(parent);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  visibility.observe(canvas);
  resize();
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);
  return {
    update,
    dispose() {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizing.disconnect();
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
    },
  };
}

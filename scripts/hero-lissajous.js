(function () {
  var canvas = document.querySelector('.hero__lissajous');
  if (!canvas) return;

  var hero = canvas.closest('.hero');
  var ctx = canvas.getContext('2d');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var running = false;
  var start = null;
  var raf = null;

  /* One Lissajous figure = two oscillators: x = A sin(at+δ), y = B sin(bt) */
  var curves = [
    { a: 5, b: 4, d: Math.PI / 2, scaleX: 0.42, scaleY: 0.32, color: 'rgba(64, 64, 64, 0.22)', width: 1.4 },
  ];

  function gcd(x, y) {
    return y === 0 ? x : gcd(y, x % y);
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = hero.clientWidth;
    var h = hero.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawCurve(c, phase, w, h) {
    var g = gcd(c.a, c.b);
    var tMax = (2 * Math.PI * c.b) / g;
    var cx = w * 0.5;
    var cy = h * 0.5;
    var scaleX = w * c.scaleX;
    var scaleY = h * c.scaleY;
    var samples = 1000;
    var i;
    var t;
    var x;
    var y;

    ctx.beginPath();
    for (i = 0; i <= samples; i++) {
      t = (i / samples) * tMax;
      x = cx + scaleX * Math.sin(c.a * t + c.d + phase);
      y = cy + scaleY * Math.sin(c.b * t + phase * 0.65);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = c.color;
    ctx.lineWidth = c.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function paint(phase) {
    var w = hero.clientWidth;
    var h = hero.clientHeight;

    ctx.clearRect(0, 0, w, h);

    curves.forEach(function (c) {
      drawCurve(c, phase, w, h);
    });
  }

  function frame(ts) {
    if (!running) return;
    if (!start) start = ts;
    paint((ts - start) * 0.00012);
    raf = requestAnimationFrame(frame);
  }

  function startLissajous() {
    if (running) return;
    running = true;
    start = null;
    resize();
    hero.classList.add('hero--live');
    if (reduced) {
      paint(0);
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function stopLissajous() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  resize();
  window.addEventListener('resize', function () {
    resize();
    if (running) paint(start ? (performance.now() - start) * 0.00012 : 0);
  });

  /* Graph hero: wait for resolve. Plain hero: run immediately. */
  if (hero.classList.contains('hero--graph')) {
    if (hero.classList.contains('hero--resolved')) startLissajous();
    new MutationObserver(function () {
      if (hero.classList.contains('hero--resolved')) startLissajous();
      else stopLissajous();
    }).observe(hero, { attributes: true, attributeFilter: ['class'] });
  } else {
    startLissajous();
  }
})();

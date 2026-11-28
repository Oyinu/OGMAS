(function () {
  // Set the contract address here when it is live
  var CA = "";
  var el = document.getElementById("ca"),
    btn = document.getElementById("copy"),
    txt = document.getElementById("copyTxt");
  if (CA) el.textContent = CA;
  btn.addEventListener("click", function () {
    if (!CA) {
      txt.textContent = "Not live yet";
      setTimeout(function () {
        txt.textContent = "Copy";
      }, 1600);
      return;
    }
    var done = function () {
      txt.textContent = "Copied";
      setTimeout(function () {
        txt.textContent = "Copy";
      }, 1600);
    };
    try {
      navigator.clipboard.writeText(CA).then(done, done);
    } catch (e) {
      done();
    }
  });

  // Snowfall
  var c = document.getElementById("snow"),
    x = c.getContext("2d"),
    flakes = [],
    W,
    H,
    dpr;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make(top) {
    return {
      x: Math.random() * W,
      y: top ? -10 : Math.random() * H,
      r: Math.random() * 2.8 + 0.8,
      s: Math.random() * 0.9 + 0.4,
      d: Math.random() * Math.PI * 2,
      w: Math.random() * 0.02 + 0.005,
    };
  }
  function init() {
    size();
    flakes = [];
    var n = Math.min(140, Math.floor(W / 9));
    for (var i = 0; i < n; i++) flakes.push(make(false));
  }
  function tick() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = "rgba(255,255,255,.88)";
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s * (0.6 + f.r * 0.35);
      f.d += f.w;
      f.x += Math.sin(f.d) * 0.6;
      if (f.y > H + 10) flakes[i] = make(true);
      x.beginPath();
      x.arc(f.x, f.y, f.r, 0, 6.2832);
      x.fill();
    }
    requestAnimationFrame(tick);
  }
  window.addEventListener("resize", init);
  init();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) tick();
})();

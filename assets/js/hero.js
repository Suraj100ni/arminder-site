// Home hero: a wall of screens, built in Three.js.
// Right-hand panel only. Mouse tilts the wall; a click sends a pulse
// across the screens. If Three.js fails to load, the static CSS wall
// in the HTML stays visible and the page reads exactly the same.
(function () {
  "use strict";
  var wrap = document.getElementById("hero-3d");
  var canvas = document.getElementById("hero-canvas");
  if (!wrap || !canvas) return;
  if (typeof THREE === "undefined") {
    document.body.classList.add("no-three");
    return;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("no-three");
    return;
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
  } catch (e) {
    document.body.classList.add("no-three");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d2f33);
  var camera = new THREE.PerspectiveCamera(42, 2, 0.1, 100);
  camera.position.set(0, 0.4, 9.5);

  scene.add(new THREE.AmbientLight(0xffffff, 0.85));
  var key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(4, 6, 6);
  scene.add(key);

  // A wall of screens: 4 columns x 3 rows. Some on, some dark, one live.
  var wall = new THREE.Group();
  var screens = [];
  var palette = [0xc14a2e, 0x14665a, 0xe8a33d, 0x7fb0a4, 0x2f6f8f, 0xd8c98a];
  var cols = 4, rows = 3, gap = 0.22, w = 1.55, h = 0.95;
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var on = (r * cols + c) % 5 !== 4; // every fifth screen is dark/off
      var mat = new THREE.MeshStandardMaterial({
        color: on ? palette[(r * cols + c) % palette.length] : 0x22363a,
        emissive: on ? palette[(r * cols + c) % palette.length] : 0x000000,
        emissiveIntensity: on ? 0.55 : 0,
        roughness: 0.45
      });
      var screen = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), mat);
      screen.position.set((c - (cols - 1) / 2) * (w + gap), ((rows - 1) / 2 - r) * (h + gap), 0);
      screen.userData.baseEmissive = mat.emissiveIntensity;
      screen.userData.phase = (r + c) * 0.7;
      wall.add(screen);
      screens.push(screen);
      // Thin stand under the bottom row
      if (r === rows - 1) {
        var stand = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.55, 0.08),
          new THREE.MeshStandardMaterial({ color: 0x0f1c1e, roughness: 0.7 })
        );
        stand.position.set(screen.position.x, screen.position.y - 0.75, 0);
        wall.add(stand);
      }
    }
  }
  scene.add(wall);

  var mouseX = 0, mouseY = 0, pulse = 0;
  function onMove(e) {
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX != null ? e.clientX : (e.touches && e.touches[0].clientX);
    var y = e.clientY != null ? e.clientY : (e.touches && e.touches[0].clientY);
    if (x == null) return;
    mouseX = ((x - rect.left) / rect.width - 0.5) * 2;
    mouseY = ((y - rect.top) / rect.height - 0.5) * 2;
  }
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("touchmove", onMove, { passive: true });
  canvas.addEventListener("click", function () { pulse = 1; });

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var width = Math.max(280, rect.width);
    var height = Math.max(200, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  var clock = new THREE.Clock();
  var running = true;
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    var t = clock.getElapsedTime();
    // Gentle tilt follows the mouse; it never moves the panel itself.
    wall.rotation.y += ((mouseX * 0.22) - wall.rotation.y) * 0.06;
    wall.rotation.x += ((-mouseY * 0.12) - wall.rotation.x) * 0.06;
    if (pulse > 0) pulse = Math.max(0, pulse - 0.02);
    screens.forEach(function (s, i) {
      var wave = pulse > 0 ? Math.sin(i * 0.9 - pulse * 9) * pulse * 0.5 : 0;
      var idle = Math.sin(t * 1.2 + s.userData.phase) * 0.05;
      s.material.emissiveIntensity = Math.max(0, s.userData.baseEmissive + idle + wave);
      s.position.z = wave * 0.18;
    });
    renderer.render(scene, camera);
  }
  // Pause when the hero is off-screen, so the page stays light.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var visible = entries[0] && entries[0].isIntersecting;
      if (visible && !running) { running = true; tick(); }
      else if (!visible) { running = false; }
    }).observe(canvas);
  }
  tick();
})();

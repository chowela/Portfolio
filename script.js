(function () {
  "use strict";

  function splitIntoLetters(el) {
    var text = el.getAttribute("data-text") || el.textContent;
    el.textContent = "";
    var chars = [];
    for (var i = 0; i < text.length; i++) {
      var span = document.createElement("span");
      span.className = "ch";
      if (text[i] === " ") {
        span.innerHTML = "&nbsp;";
        span.style.pointerEvents = "none";
      } else {
        span.textContent = text[i];
      }
      el.appendChild(span);
      chars.push(span);
    }
    return chars;
  }

  var targets = [];
  var nameLine = document.querySelector(".hero-line");
  var subLine = document.getElementById("heroSub");

  if (nameLine) splitIntoLetters(nameLine);
  if (subLine) splitIntoLetters(subLine);

  var allChars = Array.prototype.slice.call(document.querySelectorAll(".hero .ch"));
  allChars.forEach(function () {
    targets.push({ x: 0, y: 0 });
  });

  var RADIUS = 130;
  var STRENGTH = 0.6;
  var mouse = { x: -9999, y: -9999 };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", function () {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function tick() {
    for (var i = 0; i < allChars.length; i++) {
      var ch = allChars[i];
      var rect = ch.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var dx = cx - mouse.x;
      var dy = cy - mouse.y;
      var dist = Math.sqrt(dx * dx + dy * dy);

      var tx = 0;
      var ty = 0;
      if (dist < RADIUS && dist > 0) {
        var force = (1 - dist / RADIUS) * STRENGTH;
        tx = (dx / dist) * force * RADIUS;
        ty = (dy / dist) * force * RADIUS;
      }

      targets[i].x = lerp(targets[i].x, tx, 0.14);
      targets[i].y = lerp(targets[i].y, ty, 0.14);
      ch.style.transform =
        "translate(" + targets[i].x.toFixed(2) + "px," + targets[i].y.toFixed(2) + "px)";
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

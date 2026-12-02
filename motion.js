(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  var video = document.querySelector("video.loop");
  if (video) {
    video.muted = true;
    if (reduce) {
      video.removeAttribute("autoplay");
      video.pause();
    } else {
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }
  }

  var typed = document.querySelector("[data-type]");
  if (typed && !reduce) {
    var phrases = [
      "Délai pour transmettre un acte au contrôle de légalité",
      "Pièces d’un dossier de déclaration préalable",
      "Note publiée sur l’intranet des agents"
    ];
    var pi = 0;
    var ci = 0;
    var dir = 1;
    function tick() {
      var phrase = phrases[pi];
      ci += dir;
      if (ci >= phrase.length) {
        dir = -1;
        setTimeout(tick, 1400);
        return;
      }
      if (ci <= 0) {
        dir = 1;
        pi = (pi + 1) % phrases.length;
      }
      typed.textContent = phrases[pi].slice(0, Math.max(ci, 0));
      setTimeout(tick, dir < 0 ? 28 : 42);
    }
    typed.textContent = "";
    tick();
  }

  var nodes = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach(function (node) { io.observe(node); });
  } else {
    nodes.forEach(function (node) { node.classList.add("on"); });
  }

  var cards = document.querySelectorAll("[data-parallax]");
  var wide = window.matchMedia("(min-width: 981px)");
  if (cards.length && !reduce) {
    var scheduled = false;
    function place() {
      scheduled = false;
      cards.forEach(function (card) {
        if (card.closest(".hero") && !wide.matches) {
          card.style.translate = "0 0";
          return;
        }
        var rect = card.getBoundingClientRect();
        var center = rect.top + rect.height / 2 - window.innerHeight / 2;
        var shift = Math.max(-36, Math.min(36, center * -0.06));
        card.style.translate = "0 " + shift.toFixed(1) + "px";
      });
    }
    function onScroll() {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(place);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    place();
  }
})();

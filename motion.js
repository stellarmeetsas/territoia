(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  if (reduce) document.documentElement.classList.add("reduce");

  var root = document.querySelector("[data-product]");
  if (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-tab]"));
    var panels = Array.prototype.slice.call(root.querySelectorAll("[data-panel]"));
    var meter = root.querySelector(".meter span");
    var index = 0;
    var timer = 0;

    function show(n) {
      index = n;
      tabs.forEach(function (tab, i) {
        var on = i === n;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel, i) {
        panel.hidden = i !== n;
      });
      if (meter) {
        meter.style.animation = "none";
        void meter.offsetWidth;
        meter.style.animation = "";
      }
    }

    function arm() {
      if (reduce) return;
      clearInterval(timer);
      timer = setInterval(function () {
        if (root.matches(":hover") || root.contains(document.activeElement)) return;
        show((index + 1) % tabs.length);
      }, 5600);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        show(i);
        arm();
      });
    });
    root.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      var dir = event.key === "ArrowRight" ? 1 : -1;
      var next = (index + dir + tabs.length) % tabs.length;
      show(next);
      tabs[next].focus();
      arm();
    });
    show(0);
    arm();
  }

  var nodes = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window && nodes.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach(function (node) { io.observe(node); });
  } else {
    nodes.forEach(function (node) { node.classList.add("on"); });
  }
})();

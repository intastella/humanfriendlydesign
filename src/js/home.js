// The Spline 3D viewer is a large script (~1.7 MB) that also downloads a scene,
// a worker and WASM, then sets up WebGL. Loading it in the <head> tied up the
// main thread (badly in Safari), which delayed the page content fading in.
// Instead, load it only on screens where it is shown, after the page has loaded
// and the content has faded in. The static image stands in until it is ready.

const SPLINE_VIEWER_SRC = "https://unpkg.com/@splinetool/viewer@0.9.414/build/spline-viewer.js";

// Matches $screen-medium, where the 3D embed is shown.
const SPLINE_MEDIA_QUERY = "(min-width: 768px)";

// Wait for the content fade-in (750ms delay + transition) before starting.
const SPLINE_LOAD_DELAY = 1500;

function loadSplineViewer() {
  const splineEmbed = document.querySelector(".js-spline-viewer");
  const splineStatic = document.querySelector(".js-spline-static");

  if (splineEmbed === null || !window.matchMedia(SPLINE_MEDIA_QUERY).matches) {
    return;
  }

  splineEmbed.addEventListener("load-complete", function() {
    splineEmbed.classList.add("spline-desktop-embed--on");

    if (splineStatic !== null) {
      splineStatic.classList.add("spline-desktop-static--off");
    }
  }, { once: true });

  const script = document.createElement("script");
  script.type = "module";
  script.src = SPLINE_VIEWER_SRC;
  document.head.appendChild(script);
}

function whenIdle(callback) {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(callback, { timeout: 2000 });
  } else {
    setTimeout(callback, 0);
  }
}

window.addEventListener("load", function() {
  setTimeout(function() {
    whenIdle(loadSplineViewer);
  }, SPLINE_LOAD_DELAY);
});

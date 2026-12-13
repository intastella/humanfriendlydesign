// The Spline 3D viewer is a large script (~1.7 MB) that also downloads a scene,
// a worker and WASM, then sets up WebGL. Loading it in the <head> tied up the
// main thread (badly in Safari), which delayed the page content fading in.
// Instead, load it only on screens where it is shown, after the page has loaded
// and the content has faded in. The static image stands in until it is ready.

const SPLINE_VIEWER_SRC = "https://unpkg.com/@splinetool/viewer@0.9.414/build/spline-viewer.js";

// Matches $screen-medium, where the 3D embed is shown.
const SPLINE_MEDIA_QUERY = "(min-width: 768px)";

// Start the 3D only once the sections in view have finished fading in.
// Setting up the scene ties up Safari's main thread, which freezes any
// fade-in still running (the scroll-view fade takes 2s). This is a fallback
// in case a fade never reports that it finished.
const SPLINE_MAX_WAIT = 4000;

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

function hasFade(element) {
  return parseFloat(window.getComputedStyle(element).transitionDuration) > 0;
}

// Matches the 0.25 threshold the scroll views use in global.js, so we only
// wait for sections that will actually fade in without scrolling.
function isInView(element) {
  const rect = element.getBoundingClientRect();
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return rect.height > 0 && visible / rect.height >= 0.25;
}

// Calls back once the main content and every scroll view in view have
// finished fading in, or after SPLINE_MAX_WAIT, whichever comes first.
function afterFadeIns(callback) {
  const main = document.querySelector(".js-tmpl-main");
  const fading = Array.prototype.slice.call(document.querySelectorAll(".js-scroll-view"))
    .filter(function(element) {
      return hasFade(element) && isInView(element);
    });

  if (main !== null && hasFade(main)) {
    fading.push(main);
  }

  let remaining = fading.length;
  let done = false;

  function finish() {
    if (!done) {
      done = true;
      callback();
    }
  }

  if (remaining === 0) {
    finish();
    return;
  }

  fading.forEach(function(element) {
    element.addEventListener("transitionend", function onEnd(event) {
      if (event.target !== element || event.propertyName !== "opacity") {
        return;
      }

      element.removeEventListener("transitionend", onEnd);
      remaining -= 1;

      if (remaining === 0) {
        finish();
      }
    });
  });

  setTimeout(finish, SPLINE_MAX_WAIT);
}

window.addEventListener("load", function() {
  afterFadeIns(function() {
    whenIdle(loadSplineViewer);
  });
});

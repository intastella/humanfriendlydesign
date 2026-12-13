/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/home.js":
/*!************************!*\
  !*** ./src/js/home.js ***!
  \************************/
/***/ (() => {

eval("// The Spline 3D viewer is a large script (~1.7 MB) that also downloads a scene,\n// a worker and WASM, then sets up WebGL. Loading it in the <head> tied up the\n// main thread (badly in Safari), which delayed the page content fading in.\n// Instead, load it only on screens where it is shown, after the page has loaded\n// and the content has faded in. The static image stands in until it is ready.\n\nconst SPLINE_VIEWER_SRC = \"https://unpkg.com/@splinetool/viewer@0.9.414/build/spline-viewer.js\";\n\n// Matches $screen-medium, where the 3D embed is shown.\nconst SPLINE_MEDIA_QUERY = \"(min-width: 768px)\";\n\n// Start the 3D only once the sections in view have finished fading in.\n// Setting up the scene ties up Safari's main thread, which freezes any\n// fade-in still running (the scroll-view fade takes 2s). This is a fallback\n// in case a fade never reports that it finished.\nconst SPLINE_MAX_WAIT = 4000;\n\nfunction loadSplineViewer() {\n  const splineEmbed = document.querySelector(\".js-spline-viewer\");\n  const splineStatic = document.querySelector(\".js-spline-static\");\n\n  if (splineEmbed === null || !window.matchMedia(SPLINE_MEDIA_QUERY).matches) {\n    return;\n  }\n\n  splineEmbed.addEventListener(\"load-complete\", function() {\n    splineEmbed.classList.add(\"spline-desktop-embed--on\");\n\n    if (splineStatic !== null) {\n      splineStatic.classList.add(\"spline-desktop-static--off\");\n    }\n  }, { once: true });\n\n  const script = document.createElement(\"script\");\n  script.type = \"module\";\n  script.src = SPLINE_VIEWER_SRC;\n  document.head.appendChild(script);\n}\n\nfunction whenIdle(callback) {\n  if (\"requestIdleCallback\" in window) {\n    window.requestIdleCallback(callback, { timeout: 2000 });\n  } else {\n    setTimeout(callback, 0);\n  }\n}\n\nfunction hasFade(element) {\n  return parseFloat(window.getComputedStyle(element).transitionDuration) > 0;\n}\n\n// Matches the 0.25 threshold the scroll views use in global.js, so we only\n// wait for sections that will actually fade in without scrolling.\nfunction isInView(element) {\n  const rect = element.getBoundingClientRect();\n  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);\n  return rect.height > 0 && visible / rect.height >= 0.25;\n}\n\n// Calls back once the main content and every scroll view in view have\n// finished fading in, or after SPLINE_MAX_WAIT, whichever comes first.\nfunction afterFadeIns(callback) {\n  const main = document.querySelector(\".js-tmpl-main\");\n  const fading = Array.prototype.slice.call(document.querySelectorAll(\".js-scroll-view\"))\n    .filter(function(element) {\n      return hasFade(element) && isInView(element);\n    });\n\n  if (main !== null && hasFade(main)) {\n    fading.push(main);\n  }\n\n  let remaining = fading.length;\n  let done = false;\n\n  function finish() {\n    if (!done) {\n      done = true;\n      callback();\n    }\n  }\n\n  if (remaining === 0) {\n    finish();\n    return;\n  }\n\n  fading.forEach(function(element) {\n    element.addEventListener(\"transitionend\", function onEnd(event) {\n      if (event.target !== element || event.propertyName !== \"opacity\") {\n        return;\n      }\n\n      element.removeEventListener(\"transitionend\", onEnd);\n      remaining -= 1;\n\n      if (remaining === 0) {\n        finish();\n      }\n    });\n  });\n\n  setTimeout(finish, SPLINE_MAX_WAIT);\n}\n\nwindow.addEventListener(\"load\", function() {\n  afterFadeIns(function() {\n    whenIdle(loadSplineViewer);\n  });\n});\n\n\n//# sourceURL=webpack://humanfriendlydesign/./src/js/home.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/js/home.js"]();
/******/ 	
/******/ })()
;
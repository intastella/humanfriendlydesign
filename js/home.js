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

eval("// The Spline 3D viewer is a large script (~1.7 MB) that also downloads a scene,\n// a worker and WASM, then sets up WebGL. Loading it in the <head> tied up the\n// main thread (badly in Safari), which delayed the page content fading in.\n// Instead, load it only on screens where it is shown, after the page has loaded\n// and the content has faded in. The static image stands in until it is ready.\n\nconst SPLINE_VIEWER_SRC = \"https://unpkg.com/@splinetool/viewer@0.9.414/build/spline-viewer.js\";\n\n// Matches $screen-medium, where the 3D embed is shown.\nconst SPLINE_MEDIA_QUERY = \"(min-width: 768px)\";\n\n// Wait for the content fade-in (750ms delay + transition) before starting.\nconst SPLINE_LOAD_DELAY = 1500;\n\nfunction loadSplineViewer() {\n  const splineEmbed = document.querySelector(\".js-spline-viewer\");\n  const splineStatic = document.querySelector(\".js-spline-static\");\n\n  if (splineEmbed === null || !window.matchMedia(SPLINE_MEDIA_QUERY).matches) {\n    return;\n  }\n\n  splineEmbed.addEventListener(\"load-complete\", function() {\n    splineEmbed.classList.add(\"spline-desktop-embed--on\");\n\n    if (splineStatic !== null) {\n      splineStatic.classList.add(\"spline-desktop-static--off\");\n    }\n  }, { once: true });\n\n  const script = document.createElement(\"script\");\n  script.type = \"module\";\n  script.src = SPLINE_VIEWER_SRC;\n  document.head.appendChild(script);\n}\n\nfunction whenIdle(callback) {\n  if (\"requestIdleCallback\" in window) {\n    window.requestIdleCallback(callback, { timeout: 2000 });\n  } else {\n    setTimeout(callback, 0);\n  }\n}\n\nwindow.addEventListener(\"load\", function() {\n  setTimeout(function() {\n    whenIdle(loadSplineViewer);\n  }, SPLINE_LOAD_DELAY);\n});\n\n\n//# sourceURL=webpack://humanfriendlydesign/./src/js/home.js?");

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
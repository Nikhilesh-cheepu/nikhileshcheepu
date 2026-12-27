// Runs before first paint so reduced-motion visitors never see an entrance animation start.
(function () {
  var stored = null;
  try { stored = localStorage.getItem("motion"); } catch (e) { /* storage unavailable */ }
  var systemReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reduce = stored ? stored === "reduce" : systemReduce;
  document.documentElement.dataset.motion = reduce ? "reduce" : "full";
})();

/**
 * RoboFiesta — Main Application Script
 * Initial scaffold verifying DOM & Bootstrap readiness.
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const statusBtn = document.getElementById("rfStatusCheckBtn");
  const statusOutput = document.getElementById("rfJsStatus");

  if (!statusBtn || !statusOutput) {
    return;
  }

  statusBtn.addEventListener("click", () => {
    const bootstrapLoaded = typeof window.bootstrap !== "undefined";
    statusOutput.textContent = bootstrapLoaded
      ? "System online: HTML, CSS, JavaScript, and Bootstrap 5 are connected."
      : "JavaScript connected, but Bootstrap 5 bundle was not detected.";
  });
});

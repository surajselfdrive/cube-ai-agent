const scenarios = {
  busy: {
    title: "Mode: Busy Builder (High Workload Detected)",
    points: [
      "Order Placed: High-protein lunch + filtered water pack before 12:30 PM so work blocks are not interrupted.",
      "Offer Blocked: Flash-sale gadget promo rejected—low utility score for current week.",
      "Daily Makeover: Shifts evening wind-down reminder 45 minutes earlier and queues a short summary of unread messages."
    ]
  },
  lazy: {
    title: "Mode: Maximum Lazy Mode (Zero-Effort Day)",
    points: [
      "Order Placed: Ready-to-eat meals and household refills queued automatically under your monthly cap.",
      "Offer Blocked: 14 promotional deals and loyalty popups silenced; only 1 high-match restock surfaces.",
      "Daily Makeover: Cuts non-essential decisions, groups chores into a single quick window, and keeps room cues calm."
    ]
  },
  reset: {
    title: "Mode: Recovery Makeover (Sleep & Routine Drift)",
    points: [
      "Order Placed: Electrolytes and fresh fruit ordered for morning delivery; late-night snack impulse skipped.",
      "Offer Blocked: High-stimulation entertainment & impulse upgrades paused until sleep rhythm stabilizes.",
      "Daily Makeover: Resets morning start time gradually over 3 days instead of forcing an abrupt alarm shock."
    ]
  }
};

function renderScenario(mode) {
  const box = document.getElementById("simOutput");
  const item = scenarios[mode] || scenarios.busy;
  box.innerHTML = `
    <h3>${item.title}</h3>
    <ul>${item.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderScenario("busy");

  const buttons = document.querySelectorAll(".mode-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderScenario(btn.dataset.mode);
    });
  });
});
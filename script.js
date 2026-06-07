document.addEventListener("DOMContentLoaded", () => {
  // --- APK Download Button Enhancement ---
  const downloadButtons = document.querySelectorAll(".apk-download-btn");

  downloadButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      // Keep the original text to restore it later
      const originalText = button.textContent.trim();

      // Temporarily change text to indicate download startup
      button.textContent = "Starting download...";
      button.style.pointerEvents = "none"; // Disable multiple clicks during transition
      button.style.opacity = "0.85";

      setTimeout(() => {
        // Restore original text and state
        button.textContent = originalText;
        button.style.pointerEvents = "auto";
        button.style.opacity = "1";
      }, 2000);
    });
  });

  // --- Interactive Phone Mockup Navigation ---
  const viewTasks = document.getElementById("view-tasks");
  const viewLoading = document.getElementById("view-loading");
  const viewSchedule = document.getElementById("view-schedule");

  const generateBtn = document.getElementById("generate-schedule-trigger");
  const resetBtn = document.getElementById("reset-mockup-trigger");

  // Transition function
  function transitionScreen(fromScreen, toScreen, callback) {
    fromScreen.classList.remove("active");

    // Give brief moment for fade out animation
    setTimeout(() => {
      toScreen.classList.add("active");
      if (callback) callback();
    }, 250);
  }

  if (generateBtn && resetBtn && viewTasks && viewLoading && viewSchedule) {
    // Generate trigger
    generateBtn.addEventListener("click", () => {
      // Step 1: Transition Tasks -> Loading
      transitionScreen(viewTasks, viewLoading, () => {
        // Step 2: Show loading for 1500ms, then transition Loading -> Schedule
        setTimeout(() => {
          transitionScreen(viewLoading, viewSchedule);
        }, 1500);
      });
    });

    // Reset trigger
    resetBtn.addEventListener("click", () => {
      // Transition Schedule -> Tasks
      transitionScreen(viewSchedule, viewTasks);
    });
  }

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });
});

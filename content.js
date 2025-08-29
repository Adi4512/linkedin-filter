(function() {
  let buttonInjected = false;
  let currentUrl = '';

  function createButton() {
    const existingButton = document.getElementById("applyTrackerBtn");
    if (existingButton) return;

    // Create button
    const button = document.createElement("button");
    button.id = "applyTrackerBtn";
    button.innerText = "Last 1 Hour";

    // Style button (right side docked, gradient)
    button.style.position = "fixed";
    button.style.top = "100px";
    button.style.right = "30px";
    button.style.zIndex = "9999";
    button.style.padding = "15px 30px";
    button.style.fontSize = "18px";
    button.style.fontWeight = "bold";
    button.style.background = "linear-gradient(135deg, #0073b1, #00a0dc)";
    button.style.color = "#fff";
    button.style.border = "none";
    button.style.borderRadius = "12px";
    button.style.cursor = "pointer";
    button.style.boxShadow = "0px 6px 12px rgba(0,0,0,0.2)";
    button.style.transition = "all 0.3s ease";

    // Hover effect
    button.onmouseover = () => {
      button.style.background = "linear-gradient(135deg, #005582, #0082a3)";
      button.style.transform = "scale(1.05)";
      button.style.boxShadow = "0px 8px 16px rgba(0,0,0,0.3)";
    };
    button.onmouseout = () => {
      button.style.background = "linear-gradient(135deg, #0073b1, #00a0dc)";
      button.style.transform = "scale(1)";
      button.style.boxShadow = "0px 6px 12px rgba(0,0,0,0.2)";
    };

    // Click handler - apply f_TPR=r3600 filter
    button.addEventListener("click", () => {
      try {
        let url = new URL(window.location.href);
        url.searchParams.set("f_TPR", "r3600");
        window.location.href = url.toString();
      } catch (error) {
        // Fallback if URL manipulation fails
        window.location.href = window.location.href + (window.location.href.includes('?') ? '&' : '?') + 'f_TPR=r3600';
      }
    });

    document.body.appendChild(button);
    buttonInjected = true;
  }

  function removeButton() {
    const existingButton = document.getElementById("applyTrackerBtn");
    if (existingButton) {
      existingButton.remove();
      buttonInjected = false;
    }
  }

  // Check if we're on a LinkedIn jobs page
  function isLinkedInJobsPage() {
    const url = window.location.href;
    return url.includes("linkedin.com/jobs/search-results");
  }

  // Main function to check and inject button
  function checkAndInject() {
    const url = window.location.href;
    
    // Only proceed if URL actually changed
    if (url === currentUrl) return;
    currentUrl = url;

    if (isLinkedInJobsPage()) {
      // Small delay to ensure page is loaded
      setTimeout(() => {
        if (!buttonInjected) {
          createButton();
        }
      }, 1000);
    } else {
      removeButton();
    }
  }

  // Initial check
  checkAndInject();

  // Simple URL change detection
  let lastUrl = location.href;
  
  // Check for URL changes periodically (less aggressive than MutationObserver)
  setInterval(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      checkAndInject();
    }
  }, 2000);

  // Listen for popstate events (back/forward navigation)
  window.addEventListener('popstate', checkAndInject);
})();

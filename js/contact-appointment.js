
document.addEventListener("DOMContentLoaded", () => {

  // Disable past appointment dates
  const dateInput = document.querySelector('input[type="date"]');

  if (dateInput) {
    const today = new Date();
    dateInput.min = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");
  }

  // Submission popup
  const params = new URLSearchParams(window.location.search);
  const status = params.get("status");

  if (status === "success" || status === "error") {

    const overlay = document.createElement("div");
    overlay.className = "submission-popup-overlay";

    const popup = document.createElement("div");
    popup.className = "submission-popup";

    const success = status === "success";

    popup.innerHTML = `
      <div class="popup-icon ${success ? "success" : "error"}">
        <i class="fa-solid ${success ? "fa-check" : "fa-xmark"}"></i>
      </div>

      <h3>${success ? "Thank You!" : "Submission Failed"}</h3>

      <p>
        ${success
          ? "Your details have been submitted successfully. Our team will contact you soon."
          : "Sorry, your request could not be sent. Please try again or contact us directly."}
      </p>

      <button type="button" class="popup-close-btn">
        OK
      </button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    popup.querySelector(".popup-close-btn").addEventListener("click", () => {
      overlay.remove();
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    // Remove status from URL
    window.history.replaceState(
      {},
      document.title,
      window.location.pathname
    );
  }

});

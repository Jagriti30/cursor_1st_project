(function () {
  const modal = document.getElementById("loginModal");
  const openBtn = document.getElementById("openLogin");
  const closeBtn = document.getElementById("closeLogin");
  const form = document.getElementById("loginForm");

  if (openBtn && modal) {
    openBtn.addEventListener("click", function () {
      modal.classList.remove("hidden");
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", function () {
      modal.classList.add("hidden");
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Login submitted!");
    });
  }
})();

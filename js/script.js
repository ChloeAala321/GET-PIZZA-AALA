document.addEventListener("DOMContentLoaded", () => {
  const accordionBtns = document.querySelectorAll(".accordion-btn");

  accordionBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const currentBtn = e.currentTarget;
      const content = currentBtn.nextElementSibling;
      const icon = currentBtn.querySelector(".fa-chevron-up, .fa-chevron-down");
      const isOpen = !content.classList.contains("hidden");

      accordionBtns.forEach((otherBtn) => {
        const otherContent = otherBtn.nextElementSibling;
        const otherIcon = otherBtn.querySelector(
          ".fa-chevron-up, .fa-chevron-down",
        );

        otherContent.classList.add("hidden");
        if (otherIcon) {
          otherIcon.classList.remove("fa-chevron-up");
          otherIcon.classList.add("fa-chevron-down");
        }
      });

      if (!isOpen) {
        content.classList.remove("hidden");
        if (icon) {
          icon.classList.remove("fa-chevron-down");
          icon.classList.add("fa-chevron-up");
        }
      }
    });
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mainMenu = document.getElementById("main-menu");

  if (menuBtn && mainMenu) {
    menuBtn.addEventListener("click", () => {
      mainMenu.classList.toggle("hidden");
    });
  }
});

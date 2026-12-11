const burgerMenu = document.querySelector(".burger-menu");
const navMobile = document.querySelector(".nav-mobile");
const mobileLinks = navMobile.querySelectorAll("a");

burgerMenu.addEventListener("click", () => {
  navMobile.classList.toggle("active");

  const isOpen = navMobile.classList.contains("active");

  burgerMenu.setAttribute("aria-expanded", isOpen);

  mobileLinks.forEach((item) => {
    item.addEventListener("click", () => {
      navMobile.classList.remove("active");

      burgerMenu.setAttribute("aria-expanded", false);
    });
  });
});

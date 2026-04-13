// header
const header = {};

header.headerMenuBtn = function () {
  const body = document.querySelector("body");
  const menuBtn = document.querySelector("header .header-menu-btn");
  const header = document.querySelector("header");
  const main = document.querySelector(".main");
  const footer = document.querySelector("footer");
  const footerMenu = document.querySelectorAll(".footer-menu .footer-btn-wrap");
  const mainSwiperSlide = document.querySelector("main .swiper-slide.black");
  const applyBtn = document.querySelector(".apply");

  menuBtn.addEventListener("click", function () {
    if (menuBtn.classList.contains("on")) {
      // 닫을때
      menuBtn.classList.remove("on");
      header.classList.remove("active");
      footer.classList.remove("active");
      for (let i = 0; i < footerMenu.length; i++) {
        footerMenu[i].classList.remove("blind");
      }
      body.style.overflowY = "auto";
      if (document.contains(main)) {
        footer.classList.add("active");
      }
      if (document.contains(mainSwiperSlide)) {
        if (mainSwiperSlide.classList.contains("swiper-slide-active")) {
          footer.classList.remove("active");
        } else {
          footer.classList.add("active");
        }
      }
      if (document.contains(applyBtn)) {
        footer.classList.add("space");
        applyBtn.classList.remove("blind");
      }
    } else {
      // 열때
      menuBtn.classList.add("on");
      header.classList.add("active");
      footer.classList.add("active");
      for (let i = 0; i < footerMenu.length; i++) {
        footerMenu[i].classList.add("blind");
        footerMenu[2].classList.remove("blind");
      }
      body.style.overflow = "hidden";
      if (document.contains(applyBtn)) {
        footer.classList.remove("space");
        applyBtn.classList.add("blind");
      }
    }
  });
};

// footer
const footer = {};

// interaction
const interaction = {};

// handler
const handler = {};

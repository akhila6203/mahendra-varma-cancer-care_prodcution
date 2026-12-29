
/* =========================================
   HOME PAGE - HERO SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const hero = document.querySelector(".hero");

  if (hero) {

    const slides = [...hero.querySelectorAll(".slide")];
    const dots = [...hero.querySelectorAll(".ux-dots button")];

    const prevButton = hero.querySelector(".prev");
    const nextButton = hero.querySelector(".next");

    let currentSlide = 0;
    let heroTimer = null;

    function updateHero(index) {

      if (!slides.length) return;

      currentSlide = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("on", i === currentSlide);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("on", i === currentSlide);
      });

    }

    function startHeroAutoplay() {

      clearInterval(heroTimer);

      if (slides.length > 1) {

        heroTimer = setInterval(() => {
          updateHero(currentSlide + 1);
        }, 5000);

      }

    }

    function changeHeroSlide(index) {

      updateHero(index);
      startHeroAutoplay();

    }

    if (prevButton) {

      prevButton.addEventListener("click", function () {
        changeHeroSlide(currentSlide - 1);
      });

    }

    if (nextButton) {

      nextButton.addEventListener("click", function () {
        changeHeroSlide(currentSlide + 1);
      });

    }

    dots.forEach((dot, index) => {

      dot.addEventListener("click", function () {
        changeHeroSlide(index);
      });

    });

    if (slides.length) {
      updateHero(0);
      startHeroAutoplay();
    }

  }


  /* =========================================
     HOME PAGE - TESTIMONIAL SLIDER
  ========================================= */

  const testimonialTrack =
    document.querySelector(".testimonial-track");

  const testimonialCards = [
    ...document.querySelectorAll(".testimonial-card")
  ];

  const testimonialPrev =
    document.querySelector(".testimonial-prev");

  const testimonialNext =
    document.querySelector(".testimonial-next");

  const testimonialDots =
    document.querySelector(".testimonial-dots");

  let testimonialIndex = 0;
  let testimonialTimer = null;


  function getVisibleTestimonials() {

    if (window.innerWidth <= 767) {
      return 1;
    }

    if (window.innerWidth <= 1100) {
      return 2;
    }

    return 3;

  }


  function getMaxTestimonialIndex() {

    return Math.max(
      0,
      testimonialCards.length - getVisibleTestimonials()
    );

  }


  function createTestimonialDots() {

    if (!testimonialDots) return;

    testimonialDots.innerHTML = "";

    const totalDots = getMaxTestimonialIndex() + 1;

    for (let i = 0; i < totalDots; i++) {

      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "testimonial-dot";

      dot.setAttribute(
        "aria-label",
        "Show testimonial position " + (i + 1)
      );

      dot.addEventListener("click", function () {

        testimonialIndex = i;

        updateTestimonials();
        restartTestimonialAutoplay();

      });

      testimonialDots.appendChild(dot);

    }

  }


  function updateTestimonials() {

    if (!testimonialTrack || !testimonialCards.length) {
      return;
    }

    const maxIndex = getMaxTestimonialIndex();

    testimonialIndex = Math.max(
      0,
      Math.min(testimonialIndex, maxIndex)
    );

    const firstCard = testimonialCards[0];

    const cardWidth =
      firstCard.getBoundingClientRect().width;

    const trackStyle =
      window.getComputedStyle(testimonialTrack);

    const gap =
      parseFloat(trackStyle.columnGap) || 0;

    const distance =
      (cardWidth + gap) * testimonialIndex;

    testimonialTrack.style.transform =
      "translateX(-" + distance + "px)";


    /* Update dots */

    if (testimonialDots) {

      const dots = [
        ...testimonialDots.querySelectorAll(".testimonial-dot")
      ];

      dots.forEach((dot, index) => {

        dot.classList.toggle(
          "active",
          index === testimonialIndex
        );

      });

    }


    /* Arrow status */

    if (testimonialPrev) {
      testimonialPrev.disabled = maxIndex === 0;
    }

    if (testimonialNext) {
      testimonialNext.disabled = maxIndex === 0;
    }

  }


  function moveTestimonial(direction) {

    const maxIndex = getMaxTestimonialIndex();

    if (maxIndex <= 0) return;

    testimonialIndex += direction;

    if (testimonialIndex > maxIndex) {
      testimonialIndex = 0;
    }

    if (testimonialIndex < 0) {
      testimonialIndex = maxIndex;
    }

    updateTestimonials();

  }


  function startTestimonialAutoplay() {

    clearInterval(testimonialTimer);

    if (getMaxTestimonialIndex() > 0) {

      testimonialTimer = setInterval(function () {

        moveTestimonial(1);

      }, 5000);

    }

  }


  function restartTestimonialAutoplay() {

    clearInterval(testimonialTimer);
    startTestimonialAutoplay();

  }


  if (testimonialTrack && testimonialCards.length) {

    createTestimonialDots();

    updateTestimonials();

    startTestimonialAutoplay();


    if (testimonialPrev) {

      testimonialPrev.addEventListener("click", function () {

        moveTestimonial(-1);
        restartTestimonialAutoplay();

      });

    }


    if (testimonialNext) {

      testimonialNext.addEventListener("click", function () {

        moveTestimonial(1);
        restartTestimonialAutoplay();

      });

    }


    /* Recalculate slider when screen size changes */

    let resizeTimer;

    window.addEventListener("resize", function () {

      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(function () {

        testimonialIndex = 0;

        createTestimonialDots();
        updateTestimonials();
        restartTestimonialAutoplay();

      }, 200);

    });

  }


  /* =========================================
     HOME PAGE - GALLERY TABS
  ========================================= */

  const gallerySection =
    document.querySelector(".home-gallery");

  if (gallerySection) {

    const galleryTabs = [
      ...gallerySection.querySelectorAll(".gallery-tab")
    ];

    const galleryContents = [
      ...gallerySection.querySelectorAll(".gallery-tab-content")
    ];


    function activateGalleryTab(tabName) {

      galleryTabs.forEach(tab => {

        const isActive =
          tab.dataset.tab === tabName;

        tab.classList.toggle("active", isActive);

      });


      galleryContents.forEach(content => {

        const isActive =
          content.id === tabName + "Content";

        content.classList.toggle("active", isActive);

      });

    }


    galleryTabs.forEach(tab => {

      tab.addEventListener("click", function () {

        const tabName = tab.dataset.tab;

        if (!tabName) return;

        activateGalleryTab(tabName);

      });

    });


    /* Default tab */

    activateGalleryTab("photos");

  }

});






// const slides = [...document.querySelectorAll('.hero .slide')]
// let now = 0
// let timer
// function show(n) {
//   now = (n + slides.length) % slides.length
//   slides.forEach((s, i) => s.classList.toggle('on', i === now))
//   clearTimeout(timer)
//   timer = setTimeout(() => show(now + 1), 5000)
// }
// document.querySelector('.hero .prev').onclick = () => show(now - 1)
// document.querySelector('.hero .next').onclick = () => show(now + 1)
// show(0)

// const dotBtns=[...document.querySelectorAll('.ux-dots button')]
// const syncDots=()=>dotBtns.forEach((d,i)=>d.classList.toggle('on',slides[i].classList.contains('on')))
// dotBtns.forEach((d,i)=>d.onclick=()=>show(i))
// new MutationObserver(syncDots).observe(document.querySelector('.hero'),{subtree:true,attributeFilter:['class']})
// syncDots()

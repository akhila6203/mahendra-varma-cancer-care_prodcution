document.addEventListener("DOMContentLoaded", () => {
  const reveal = () => {
    const nodes = document.querySelectorAll(
      "section,.card,.specialty-card,.treatments-card,.mv-card,.blog-card",
    );
    nodes.forEach((n) => n.classList.add("reveal"));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    nodes.forEach((n) => io.observe(n));
  };
  reveal();
  document.querySelectorAll("[data-tab]").forEach((btn) =>
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("[data-tab]")
        .forEach((b) => b.classList.toggle("active", b === btn));
      document
        .querySelectorAll(".gallery-tab-content")
        .forEach((p) =>
          p.classList.toggle("active", p.id === `${btn.dataset.tab}Content`),
        );
    }),
  );
  const videoModal = document.getElementById("videoModal"),
    videoFrame = document.getElementById("galleryVideoFrame");
  document.querySelectorAll("[data-youtube]").forEach((card) =>
    card.addEventListener("click", () => {
      const id = card.dataset.youtube;
      if (videoFrame && videoModal) {
        videoFrame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
        videoModal.classList.add("active");
        videoModal.setAttribute("aria-hidden", "false");
      }
    }),
  );
  const closeVideo = () => {
    if (videoFrame) videoFrame.src = "";
    if (videoModal) {
      videoModal.classList.remove("active");
      videoModal.setAttribute("aria-hidden", "true");
    }
  };
  document
    .querySelectorAll(".video-modal-close,.video-modal-backdrop")
    .forEach((b) => b.addEventListener("click", closeVideo));
  const galleryPhotos = document.getElementById("galleryPhotoGrid");
  if (galleryPhotos) {
    const imgs = [
      "gallery-1.jpg",
      "gallery-2.jpg",
      "gallery-3.jpg",
      "gallery-4.jpg",
      "gallery-5.jpg",
      "gallery-6.jpg",
      "aaaaaa.jpg",
    ];
    galleryPhotos.innerHTML = imgs
      .map(
        (im, i) =>
          `<button class="gallery-photo-card" type="button" data-photo="assets/images/gallery/${im}" aria-label="Open gallery image ${i + 1}"><img src="assets/images/gallery/${im}" alt="Surgical oncology gallery image ${i + 1}" loading="lazy"></button>`,
      )
      .join("");
    galleryPhotos.querySelectorAll("[data-photo]").forEach((b) =>
      b.addEventListener("click", () => {
        const m = document.getElementById("photoModal"),
          img = document.getElementById("modalPhoto");
        if (m && img) {
          img.src = b.dataset.photo;
          m.classList.add("active");
          m.setAttribute("aria-hidden", "false");
        }
      }),
    );
  }
  document
    .querySelectorAll(".photo-modal-close,.photo-modal-backdrop")
    .forEach((b) =>
      b.addEventListener("click", () => {
        const m = document.getElementById("photoModal");
        if (m) {
          m.classList.remove("active");
          m.setAttribute("aria-hidden", "true");
        }
      }),
    );
  const videoGrid = document.getElementById("galleryVideoGrid");
  if (videoGrid) {
    const vids = [
      ["Breast cancer surgery explained", "GPezcWOjE3k"],
      ["Cancer awareness and surgical oncology", "GPezcWOjE3k"],
    ];
    videoGrid.innerHTML = vids
      .map(
        ([title, id]) =>
          `<button class="video-gallery-card" type="button" data-youtube="${id}"><img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="${title}"><span class="play-icon"><i class="fa-solid fa-play"></i></span><strong>${title}</strong></button>`,
      )
      .join("");
    videoGrid.querySelectorAll("[data-youtube]").forEach((card) =>
      card.addEventListener("click", () => {
        if (videoFrame && videoModal) {
          videoFrame.src = `https://www.youtube-nocookie.com/embed/${card.dataset.youtube}?autoplay=1`;
          videoModal.classList.add("active");
          videoModal.setAttribute("aria-hidden", "false");
        }
      }),
    );
  }
  // Blog cards: reveal in batches sized for each breakpoint.
  /* duplicate FAQ removed from detail pages */
});

/* Detail-page navigation: smooth in-page links and accessible focus */
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".detail-side-card nav a,.blog-toc-box nav a")
    .forEach((a) => {
      a.addEventListener("click", () => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
          target.setAttribute("tabindex", "-1");
          setTimeout(() => target.focus({ preventScroll: true }), 350);
        }
      });
    });
});

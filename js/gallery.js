
document.addEventListener("DOMContentLoaded", () => {

    // GALLERY DATA
    const photos = [
        "gallery-1.jpg",
        "gallery-2.jpg",
        "gallery-3.jpg",
        "gallery-4.jpg",
        "gallery-5.jpg",
        "gallery-6.jpg",
        "aaaaaa.jpg"
    ];

    const videos = [
        "SkRFjK2SdrM",
        "1xArRpHOe1Y",
        "2NKG_sXckCM",
        "r8p9L1-RFOM",
        "htbQj8RSa_4",
        "RbKEdl7rQ0A",
        "ZDtcclBDEE8",
        "zdEucNzHyDE",
        "033oFNbt7Q8"
    ];

    const photoGrid = document.getElementById("galleryPhotoGrid");
    const videoGrid = document.getElementById("galleryVideoGrid");

    const photoMoreBtn = document.getElementById("photoMoreBtn");
    const videoMoreBtn = document.getElementById("videoMoreBtn");

    // Desktop: 8, Tablet: 4, Mobile: 3
    function getBatchSize() {
        if (window.innerWidth <= 640) return 3;
        if (window.innerWidth <= 1199) return 4;
        return 8;
    }

    let photoVisible = getBatchSize();
    let videoVisible = getBatchSize();

    // PHOTO GALLERY
    function renderPhotos() {
        if (!photoGrid) return;

        photoGrid.innerHTML = photos.slice(0, photoVisible).map((image, index) => `
            <button
                class="gallery-photo-card"
                type="button"
                data-photo="assets/images/gallery/${image}"
                aria-label="View gallery photo ${index + 1}"
            >
                <img
                    src="assets/images/gallery/${image}"
                    alt="Dr. Mahendra Varma gallery photograph ${index + 1}"
                    loading="lazy"
                >
            </button>
        `).join("");

        if (photoMoreBtn) {
            photoMoreBtn.hidden = photoVisible >= photos.length;
        }

        photoGrid.querySelectorAll("[data-photo]").forEach(card => {
            card.addEventListener("click", () => {
                const modal = document.getElementById("photoModal");
                const modalImage = document.getElementById("modalPhoto");

                if (modal && modalImage) {
                    modalImage.src = card.dataset.photo;
                    modal.classList.add("active");
                    modal.setAttribute("aria-hidden", "false");
                }
            });
        });
    }

    // GET ORIGINAL YOUTUBE TITLE
    const videoTitles = {};

    async function getYouTubeTitle(id) {
        if (videoTitles[id]) return videoTitles[id];

        try {
            const url = `https://www.youtube.com/watch?v=${id}`;

            const response = await fetch(
                `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`
            );

            if (!response.ok) throw new Error("Title unavailable");

            const data = await response.json();
            videoTitles[id] = data.title;

            return data.title;

        } catch (error) {
            return "Watch on YouTube";
        }
    }

    // VIDEO GALLERY
    function renderVideos() {
        if (!videoGrid) return;

        videoGrid.innerHTML = videos.slice(0, videoVisible).map(id => `
            <button
                class="video-gallery-card"
                type="button"
                data-youtube="${id}"
                aria-label="Play YouTube video"
            >
                <div class="video-thumbnail-wrap">
                    <img
                        src="https://img.youtube.com/vi/${id}/hqdefault.jpg"
                        alt="YouTube video thumbnail"
                        loading="lazy"
                    >
                    <span class="play-icon">
                        <i class="fa-solid fa-play"></i>
                    </span>
                </div>

                <strong class="youtube-video-title">
                    Loading video title...
                </strong>
            </button>
        `).join("");

        if (videoMoreBtn) {
            videoMoreBtn.hidden = videoVisible >= videos.length;
        }

        videoGrid.querySelectorAll(".video-gallery-card").forEach(card => {
            const id = card.dataset.youtube;
            const titleElement = card.querySelector(".youtube-video-title");

            // Attach click immediately
            card.addEventListener("click", () => {
                const modal = document.getElementById("videoModal");
                const frame = document.getElementById("galleryVideoFrame");

                if (modal && frame) {
                    frame.src =
                        `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;

                    modal.classList.add("active");
                    modal.setAttribute("aria-hidden", "false");
                }
            });

            getYouTubeTitle(id).then(title => {
                if (titleElement && card.isConnected) {
                    titleElement.textContent = title;
                }
            });
        });
    }

    // VIEW MORE
    photoMoreBtn?.addEventListener("click", () => {
        photoVisible += getBatchSize();
        renderPhotos();
    });

    videoMoreBtn?.addEventListener("click", () => {
        videoVisible += getBatchSize();
        renderVideos();
    });

    // TABS
    document.querySelectorAll("[data-tab]").forEach(button => {
        button.addEventListener("click", () => {

            document.querySelectorAll("[data-tab]").forEach(tab => {
                tab.classList.toggle("active", tab === button);
            });

            document.querySelectorAll(".gallery-tab-content").forEach(panel => {
                panel.classList.toggle(
                    "active",
                    panel.id === `${button.dataset.tab}Content`
                );
            });
        });
    });

    // CLOSE PHOTO MODAL
    document.querySelectorAll(
        ".photo-modal-close, .photo-modal-backdrop"
    ).forEach(button => {
        button.addEventListener("click", () => {
            const modal = document.getElementById("photoModal");

            if (modal) {
                modal.classList.remove("active");
                modal.setAttribute("aria-hidden", "true");
            }
        });
    });

    // CLOSE VIDEO MODAL
    function closeVideoModal() {
        const modal = document.getElementById("videoModal");
        const frame = document.getElementById("galleryVideoFrame");

        if (frame) frame.src = "";

        if (modal) {
            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");
        }
    }

    document.querySelectorAll(
        ".video-modal-close, .video-modal-backdrop"
    ).forEach(button => {
        button.addEventListener("click", closeVideoModal);
    });

    // INITIAL RENDER
    renderPhotos();
    renderVideos();
});

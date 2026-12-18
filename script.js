
document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // INTRO SCREEN / REPLAY INTRO
    // =====================================

    const introScreen = document.getElementById("introScreen");
    const enterPortfolioButton = document.getElementById("enterPortfolio");
    const replayIntroButton = document.getElementById("replayIntro");
    let introHideTimer = null;
    const stampCards = document.querySelectorAll(".stamp-card");
    const stampCounter = document.getElementById("stampCounter");
    const stampProgress = document.getElementById("stampProgress");
    const questMessage = document.getElementById("questMessage");
    const stampCollected = new Set();
    const stampMessages = [
        "Mactan Shrine unlocked! History stop collected. 🏛️",
        "Sto. Niño Church unlocked! Culture stop collected. ⛪",
        "Anjo World unlocked! Fun stop collected. 🎡"
    ];

    function updateStampGame() {
        const total = stampCollected.size;
        if (stampCounter) stampCounter.innerHTML = "<strong>" + total + "</strong><span>/ 3</span>";
        if (stampProgress) stampProgress.style.width = (total / 3 * 100) + "%";

        if (total === 3) {
            if (questMessage) questMessage.innerHTML = "<span>🎉</span> All stamps collected! Your Cebu story is ready.";
            if (enterPortfolioButton) {
                enterPortfolioButton.disabled = false;
                enterPortfolioButton.innerHTML = 'UNLOCK MY PORTFOLIO <span>↗</span>';
                enterPortfolioButton.classList.add("is-unlocked");
            }
            if (introScreen) introScreen.classList.add("quest-complete");
        }
    }

    stampCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const stamp = Number(card.dataset.stamp);
            if (stampCollected.has(stamp)) return;
            stampCollected.add(stamp);
            card.classList.add("collected");
            card.querySelector(".stamp-status").textContent = "✓";
            if (questMessage) questMessage.innerHTML = "<span>✨</span> " + stampMessages[stamp];
            updateStampGame();
        });
    });

    function closeIntro() {
        if (!introScreen) return;
        introScreen.classList.add("is-leaving");
        document.body.classList.remove("intro-active");

        if (replayIntroButton) replayIntroButton.classList.add("show");

        window.clearTimeout(introHideTimer);
        introHideTimer = window.setTimeout(function () {
            introScreen.style.display = "none";
            introScreen.setAttribute("aria-hidden", "true");
            window.scrollTo({ top: 0, behavior: "auto" });
        }, 600);
    }

    function replayIntro() {
        if (!introScreen) return;
        stampCollected.clear();
        stampCards.forEach(function (card) {
            card.classList.remove("collected");
            const status = card.querySelector(".stamp-status");
            if (status) status.textContent = "＋";
        });
        if (stampCounter) stampCounter.innerHTML = "<strong>0</strong><span>/ 3</span>";
        if (stampProgress) stampProgress.style.width = "0%";
        if (questMessage) questMessage.innerHTML = "<span>💡</span> Psst... tap each stop to collect its stamp!";
        if (enterPortfolioButton) {
            enterPortfolioButton.disabled = true;
            enterPortfolioButton.innerHTML = 'COLLECT 3 STAMPS FIRST <span>🔒</span>';
            enterPortfolioButton.classList.remove("is-unlocked");
        }
        introScreen.classList.remove("quest-complete");
        window.clearTimeout(introHideTimer);
        introScreen.style.display = "flex";
        introScreen.setAttribute("aria-hidden", "false");
        introScreen.classList.remove("is-leaving");
        document.body.classList.add("intro-active");
        if (replayIntroButton) replayIntroButton.classList.remove("show");
        window.scrollTo({ top: 0, behavior: "auto" });
    }

    if (enterPortfolioButton) {
        enterPortfolioButton.addEventListener("click", closeIntro);
    }

    if (replayIntroButton) {
        replayIntroButton.addEventListener("click", replayIntro);
    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
    }

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navLinks) navLinks.classList.remove("open");
        });
    });


    // =====================================
    // AUTOMATIC IMAGE SLIDESHOW
    // =====================================

    const slideshows = document.querySelectorAll(".slideshow");

    slideshows.forEach(function (slideshow) {

        const images = Array.from(slideshow.querySelectorAll("img"));
        const counter = slideshow.querySelector(".image-count");

        if (images.length === 0) return;

        let currentIndex = 0;
        let timer = null;

        function showSlide(index) {
            images.forEach(function (image) {
                image.classList.remove("active");
            });

            images[index].classList.add("active");
            currentIndex = index;

            if (counter) {
                counter.textContent =
                    String(index + 1).padStart(2, "0") +
                    " / " +
                    String(images.length).padStart(2, "0");
            }
        }

        function nextSlide() {
            showSlide((currentIndex + 1) % images.length);
        }

        function startSlideshow() {
            if (timer || images.length <= 1) return;
            timer = setInterval(nextSlide, 1600);
        }

        function stopSlideshow() {
            clearInterval(timer);
            timer = null;
        }

        slideshow.addEventListener("mouseenter", startSlideshow);
        slideshow.addEventListener("mouseleave", stopSlideshow);

        slideshow.addEventListener("touchstart", function () {
            startSlideshow();
        }, { passive: true });

        slideshow.addEventListener("touchend", function () {
            setTimeout(stopSlideshow, 4000);
        }, { passive: true });

        showSlide(0);
    });


    // =====================================
    // FULLSCREEN PHOTO VIEWER
    // =====================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");

    const closeButton = document.getElementById("lightboxClose");
    const previousButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    let currentPhotos = [];
    let currentPhotoIndex = 0;

    function displayLightboxPhoto() {
        if (!currentPhotos.length || !lightboxImage) return;

        const photo = currentPhotos[currentPhotoIndex];

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        if (lightboxCaption) {
            lightboxCaption.textContent = photo.title;
        }

        if (lightboxCounter) {
            lightboxCounter.textContent =
                (currentPhotoIndex + 1) + " of " + currentPhotos.length;
        }
    }

    function openLightbox(photos, index) {
        if (!lightbox || !photos || photos.length === 0) return;

        currentPhotos = photos;
        currentPhotoIndex = index;

        displayLightboxPhoto();

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    }

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");

        if (lightboxImage) {
            lightboxImage.src = "";
        }
    }

    function showNextPhoto() {
        if (!currentPhotos.length) return;

        currentPhotoIndex = (currentPhotoIndex + 1) % currentPhotos.length;
        displayLightboxPhoto();
    }

    function showPreviousPhoto() {
        if (!currentPhotos.length) return;

        currentPhotoIndex =
            (currentPhotoIndex - 1 + currentPhotos.length) % currentPhotos.length;

        displayLightboxPhoto();
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }

    if (nextButton) {
        nextButton.addEventListener("click", showNextPhoto);
    }

    if (previousButton) {
        previousButton.addEventListener("click", showPreviousPhoto);
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }


    // =====================================
    // VIEW PHOTOS BUTTONS
    // =====================================

    document.querySelectorAll(".view-photos").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".place-card");

            if (!card) return;

            const images = Array.from(
                card.querySelectorAll(".slideshow img")
            );

            const heading = card.querySelector("h3");
            const title = heading ? heading.textContent : "Tour photos";

            const photos = images.map(function (image) {
                return {
                    src: image.src,
                    alt: image.alt,
                    title: title
                };
            });

            openLightbox(photos, 0);
        });
    });


    // =====================================
    // CERTIFICATE VIEWER
    // =====================================

    const certificateButton = document.getElementById("viewCertificate");
    const certificateImage = document.getElementById("certificateImage");

    function openCertificate() {

        if (!certificateImage) return;

        openLightbox([{
            src: certificateImage.src,
            alt: certificateImage.alt,
            title: "Cebu Educational Tour Certificate"
        }], 0);
    }

    if (certificateButton) {
        certificateButton.addEventListener("click", openCertificate);
    }

    if (certificateImage) {
        certificateImage.addEventListener("click", openCertificate);
    }


    // =====================================
    // KEYBOARD CONTROLS
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (!lightbox || !lightbox.classList.contains("open")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") showNextPhoto();
        if (event.key === "ArrowLeft") showPreviousPhoto();
    });


    // =====================================
    // SWIPE CONTROLS FOR MOBILE
    // =====================================

    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {

        lightbox.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener("touchend", function (event) {

            touchEndX = event.changedTouches[0].screenX;

            const difference = touchEndX - touchStartX;

            if (Math.abs(difference) < 50) return;

            if (difference < 0) showNextPhoto();
            else showPreviousPhoto();

        }, { passive: true });
    }


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    // =====================================
    // SCROLL PROGRESS BAR
    // =====================================

    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const pageSections = document.querySelectorAll("main section[id]");

    function updateScrollElements() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        if (scrollProgress) {
            scrollProgress.style.width = progress + "%";
        }

        if (backToTop) {
            if (scrollTop > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        }

        let currentSection = "";

        pageSections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (scrollTop >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navItems.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });
    }

    window.addEventListener("scroll", updateScrollElements, { passive: true });

    updateScrollElements();


    // =====================================
    // BACK TO TOP
    // =====================================

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});

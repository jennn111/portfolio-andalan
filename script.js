
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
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

        // Touch support for mobile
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

        if (!currentPhotos.length) return;

        const photo = currentPhotos[currentPhotoIndex];

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;
        lightboxCaption.textContent = photo.title;

        lightboxCounter.textContent =
            (currentPhotoIndex + 1) + " of " + currentPhotos.length;
    }

    function openLightbox(photos, index) {

        if (!photos || photos.length === 0) return;

        currentPhotos = photos;
        currentPhotoIndex = index;

        displayLightboxPhoto();

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("no-scroll");
    }

    function closeLightbox() {

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("no-scroll");

        lightboxImage.src = "";
    }

    function showNextPhoto() {

        if (!currentPhotos.length) return;

        currentPhotoIndex =
            (currentPhotoIndex + 1) % currentPhotos.length;

        displayLightboxPhoto();
    }

    function showPreviousPhoto() {

        if (!currentPhotos.length) return;

        currentPhotoIndex =
            (currentPhotoIndex - 1 + currentPhotos.length) %
            currentPhotos.length;

        displayLightboxPhoto();
    }

    closeButton.addEventListener("click", closeLightbox);
    nextButton.addEventListener("click", showNextPhoto);
    previousButton.addEventListener("click", showPreviousPhoto);


    // Close when clicking outside the image
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }
    });


    // =====================================
    // VIEW PHOTOS BUTTONS
    // Each card opens only its own photos.
    // =====================================

    document.querySelectorAll(".view-photos").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".place-card");

            const images = Array.from(
                card.querySelectorAll(".slideshow img")
            );

            const photos = images.map(function (image) {

                return {
                    src: image.src,
                    alt: image.alt,
                    title: card.querySelector("h3").textContent
                };

            });

            openLightbox(photos, 0);
        });
    });


    // =====================================
    // KEYBOARD CONTROLS
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showNextPhoto();
        }

        if (event.key === "ArrowLeft") {
            showPreviousPhoto();
        }
    });


    // =====================================
    // SWIPE CONTROLS FOR MOBILE
    // =====================================

    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    lightbox.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchEndX - touchStartX;

        if (Math.abs(difference) < 50) return;

        if (difference < 0) {
            showNextPhoto();
        } else {
            showPreviousPhoto();
        }

    }, { passive: true });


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
            {
                threshold: 0.12
            }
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

    // Active navigation
    const pageSections = document.querySelectorAll("main section[id]");

    function updateScrollElements() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        scrollProgress.style.width = progress + "%";


        // Back to top visibility
        if (scrollTop > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }


        // Active navigation link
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

    window.addEventListener("scroll", updateScrollElements, {
        passive: true
    });

    updateScrollElements();


    // =====================================
    // BACK TO TOP
    // =====================================

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

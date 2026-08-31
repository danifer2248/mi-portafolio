/* =====================================================
   LOADER
===================================================== */

const loader = document.querySelector(".loader");
const loaderNumber = document.querySelector(".loader-number");

let counter = 0;

const loading = setInterval(() => {

    counter += Math.floor(Math.random() * 10) + 1;

    if (counter >= 100) {

        counter = 100;

        clearInterval(loading);

        setTimeout(() => {

            loader.classList.add("hide");

        }, 400);

    }

    loaderNumber.textContent =
        String(counter).padStart(2, "0");

}, 40);


/* =====================================================
   CUSTOM CURSOR
===================================================== */

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

let mouseX = 0;
let mouseY = 0;

let followerX = 0;
let followerY = 0;


document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";

});


function animateCursor() {

    followerX +=
        (mouseX - followerX) * 0.12;

    followerY +=
        (mouseY - followerY) * 0.12;

    follower.style.left = followerX + "px";
    follower.style.top = followerY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();


/* =====================================================
   CURSOR HOVER
===================================================== */

const interactiveElements =
    document.querySelectorAll(
        "a, button, .project-image"
    );


interactiveElements.forEach((element) => {

    element.addEventListener("mouseenter", () => {

        follower.style.width = "70px";
        follower.style.height = "70px";

        follower.style.background =
            "rgba(0, 166, 166, 0.15)";

    });


    element.addEventListener("mouseleave", () => {

        follower.style.width = "45px";
        follower.style.height = "45px";

        follower.style.background =
            "transparent";

    });

});


/* =====================================================
   REVEAL ON SCROLL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".project, .intro-text, .about-content, .statement, .contact-content"
    );


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =====================================================
   IMAGE PARALLAX
===================================================== */

const images =
    document.querySelectorAll(".project-image");

const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");


function setMenuState(isOpen) {

    navbar.classList.toggle("menu-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );

}


menuToggle.addEventListener("click", () => {

    setMenuState(!navbar.classList.contains("menu-open"));

});


navMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => setMenuState(false));

});


document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        setMenuState(false);

    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 900) {

        setMenuState(false);

    }

});


/* =====================================================
   MAYHEM CAROUSEL
===================================================== */

const mayhemCarousel = document.querySelector(".mayhem-carousel");

if (mayhemCarousel) {

    const mayhemSlides = Array.from(
        mayhemCarousel.querySelectorAll(".mayhem-slide")
    );
    const mayhemPrevious = mayhemCarousel.querySelector(".mayhem-prev");
    const mayhemNext = mayhemCarousel.querySelector(".mayhem-next");
    const mayhemCounter = mayhemCarousel.querySelector(".mayhem-counter");
    const mayhemTotal = mayhemSlides.length;

    let mayhemIndex = 0;
    let touchStartX = 0;
    let touchStartY = 0;

    function loadMayhemSlide(index) {

        const normalizedIndex = (index + mayhemTotal) % mayhemTotal;
        const image = mayhemSlides[normalizedIndex].querySelector("img");

        if (image.dataset.src) {

            image.src = image.dataset.src;
            delete image.dataset.src;

        }

    }

    function preloadMayhemNeighbors() {

        loadMayhemSlide(mayhemIndex - 1);
        loadMayhemSlide(mayhemIndex + 1);

    }

    function releaseDistantMayhemSlides() {

        mayhemSlides.forEach((slide, index) => {

            const distanceForward = (index - mayhemIndex + mayhemTotal) % mayhemTotal;
            const distanceBackward = (mayhemIndex - index + mayhemTotal) % mayhemTotal;

            if (distanceForward <= 1 || distanceBackward <= 1) {

                return;

            }

            const image = slide.querySelector("img");

            if (image.getAttribute("src")) {

                image.dataset.src = image.currentSrc || image.src;
                image.removeAttribute("src");

            }

        });

    }

    function updateMayhemCarousel(nextIndex) {

        mayhemIndex = (nextIndex + mayhemTotal) % mayhemTotal;

        mayhemSlides.forEach((slide, index) => {

            const isActive = index === mayhemIndex;

            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));

        });

        mayhemCounter.textContent =
            `${String(mayhemIndex + 1).padStart(2, "0")} / ${String(mayhemTotal).padStart(2, "0")}`;

        loadMayhemSlide(mayhemIndex);
        preloadMayhemNeighbors();
        releaseDistantMayhemSlides();

    }

    function prepareMayhemCarousel() {

        loadMayhemSlide(mayhemIndex);
        preloadMayhemNeighbors();
        releaseDistantMayhemSlides();

    }

    mayhemPrevious.addEventListener("click", () => {

        updateMayhemCarousel(mayhemIndex - 1);

    });

    mayhemNext.addEventListener("click", () => {

        updateMayhemCarousel(mayhemIndex + 1);

    });

    mayhemCarousel.addEventListener("touchstart", (event) => {

        const touch = event.changedTouches[0];

        touchStartX = touch.clientX;
        touchStartY = touch.clientY;

    }, { passive: true });

    mayhemCarousel.addEventListener("touchend", (event) => {

        const touch = event.changedTouches[0];
        const offsetX = touch.clientX - touchStartX;
        const offsetY = touch.clientY - touchStartY;

        if (Math.abs(offsetX) < 45 || Math.abs(offsetX) <= Math.abs(offsetY)) {

            return;

        }

        updateMayhemCarousel(
            offsetX < 0 ? mayhemIndex + 1 : mayhemIndex - 1
        );

    }, { passive: true });

    document.addEventListener("keydown", (event) => {

        const carouselBounds = mayhemCarousel.getBoundingClientRect();
        const carouselIsVisible =
            carouselBounds.top < window.innerHeight && carouselBounds.bottom > 0;

        if (
            window.innerWidth <= 900 ||
            !carouselIsVisible ||
            event.key !== "ArrowLeft" && event.key !== "ArrowRight"
        ) {

            return;

        }

        event.preventDefault();

        updateMayhemCarousel(
            event.key === "ArrowRight" ? mayhemIndex + 1 : mayhemIndex - 1
        );

    });

    const mayhemLoader = new IntersectionObserver(
        (entries) => {

            if (entries[0].isIntersecting) {

                prepareMayhemCarousel();
                mayhemLoader.disconnect();

            }

        },
        { rootMargin: "300px 0px" }
    );

    mayhemLoader.observe(mayhemCarousel);

}


/* =====================================================
   COCHABAMBA CITY BRANDING CAROUSEL
===================================================== */

const cochaCarousel = document.querySelector(".cocha-carousel");

if (cochaCarousel) {

    const cochaSlides = Array.from(cochaCarousel.querySelectorAll(".cocha-slide"));
    const cochaPrevious = cochaCarousel.querySelector(".cocha-prev");
    const cochaNext = cochaCarousel.querySelector(".cocha-next");
    const cochaCounter = cochaCarousel.querySelector(".cocha-counter");
    const cochaTotal = cochaSlides.length;

    let cochaIndex = 0;
    let cochaTouchX = 0;
    let cochaTouchY = 0;

    function loadCochaSlide(index) {

        const slide = cochaSlides[(index + cochaTotal) % cochaTotal];
        const image = slide.querySelector("img");

        if (image.dataset.src) {

            image.src = image.dataset.src;
            delete image.dataset.src;

        }

    }

    function getAverageColor(image) {

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {

            return { r: 214, g: 198, b: 168 };

        }

        const size = 28;

        canvas.width = size;
        canvas.height = size;

        context.drawImage(image, 0, 0, size, size);

        const { data } = context.getImageData(0, 0, size, size);

        let red = 0;
        let green = 0;
        let blue = 0;
        let count = 0;

        for (let index = 0; index < data.length; index += 4) {

            const alpha = data[index + 3];

            if (alpha < 10) {

                continue;

            }

            red += data[index];
            green += data[index + 1];
            blue += data[index + 2];
            count += 1;

        }

        if (!count) {

            return { r: 214, g: 198, b: 168 };

        }

        return {
            r: Math.round(red / count),
            g: Math.round(green / count),
            b: Math.round(blue / count)
        };

    }

    function updateCochaBackdrop(image) {

        if (!image) {

            return;

        }

        const imageSource = image.currentSrc || image.src;

        cochaCarousel.style.setProperty("--cocha-backdrop", `url("${imageSource}")`);

        const color = getAverageColor(image);

        cochaCarousel.style.setProperty(
            "--cocha-tint-rgb",
            `${color.r}, ${color.g}, ${color.b}`
        );

    }

    function updateCochaCarousel(nextIndex) {

        cochaIndex = (nextIndex + cochaTotal) % cochaTotal;

        cochaSlides.forEach((slide, index) => {

            const isActive = index === cochaIndex;

            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));

            if (isActive) {

                const activeImage = slide.querySelector("img");
                updateCochaBackdrop(activeImage);

            }

        });

        cochaCounter.textContent =
            `${String(cochaIndex + 1).padStart(2, "0")} / ${String(cochaTotal).padStart(2, "0")}`;

        loadCochaSlide(cochaIndex);
        loadCochaSlide(cochaIndex - 1);
        loadCochaSlide(cochaIndex + 1);

    }

    cochaPrevious.addEventListener("click", () => {

        updateCochaCarousel(cochaIndex - 1);

    });

    cochaNext.addEventListener("click", () => {

        updateCochaCarousel(cochaIndex + 1);

    });

    cochaCarousel.addEventListener("touchstart", (event) => {

        const touch = event.changedTouches[0];

        cochaTouchX = touch.clientX;
        cochaTouchY = touch.clientY;

    }, { passive: true });

    cochaCarousel.addEventListener("touchend", (event) => {

        const touch = event.changedTouches[0];
        const offsetX = touch.clientX - cochaTouchX;
        const offsetY = touch.clientY - cochaTouchY;

        if (Math.abs(offsetX) < 45 || Math.abs(offsetX) <= Math.abs(offsetY)) {

            return;

        }

        updateCochaCarousel(offsetX < 0 ? cochaIndex + 1 : cochaIndex - 1);

    }, { passive: true });

    document.addEventListener("keydown", (event) => {

        const bounds = cochaCarousel.getBoundingClientRect();
        const isVisible = bounds.top < window.innerHeight && bounds.bottom > 0;

        if (
            window.innerWidth <= 900 ||
            !isVisible ||
            event.key !== "ArrowLeft" && event.key !== "ArrowRight"
        ) {

            return;

        }

        event.preventDefault();
        updateCochaCarousel(event.key === "ArrowRight" ? cochaIndex + 1 : cochaIndex - 1);

    });

    const cochaLoader = new IntersectionObserver(
        (entries) => {

            if (entries[0].isIntersecting) {

                const activeImage = cochaSlides[cochaIndex].querySelector("img");

                loadCochaSlide(1);
                loadCochaSlide(-1);
                updateCochaBackdrop(activeImage);
                cochaLoader.disconnect();

            }

        },
        { rootMargin: "300px 0px" }
    );

    cochaLoader.observe(cochaCarousel);

}


window.addEventListener("scroll", () => {

    const scrollPosition =
        window.scrollY;

    navbar.classList.toggle(
        "scrolled",
        scrollPosition > 24
    );

    images.forEach((image) => {

        const rect =
            image.getBoundingClientRect();

        const speed = 0.03;

        if (
            rect.top < window.innerHeight &&
            rect.bottom > 0
        ) {

            const movement =
                (rect.top - window.innerHeight / 2)
                * speed;

            image.style.backgroundPosition =
                `center calc(50% + ${movement}px)`;

        }

    });

});


/* =====================================================
   SMOOTH ANCHOR LINKS
===================================================== */

document.querySelectorAll(
    'a[href^="#"]'
).forEach((anchor) => {

    anchor.addEventListener(
        "click",
        function(event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }
    );

});

navbar.classList.toggle("scrolled", window.scrollY > 24);

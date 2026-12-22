
/* =========================================
   WRAP & TWIRI - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. SMOOTH SCROLLING */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* 2. CLOSE MOBILE NAVBAR AFTER CLICKING A LINK */

    const navbarLinks = document.querySelectorAll(
        ".navbar-collapse .nav-link"
    );

    const navbarCollapse = document.querySelector(
        ".navbar-collapse"
    );

    navbarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show") &&
                window.bootstrap
            ) {
                const collapseInstance =
                    bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

                collapseInstance.hide();
            }

        });

    });


    /* 3. SCROLL REVEAL ANIMATIONS */

    const revealElements = document.querySelectorAll(
        ".food-card, .highlight-card, .step-card, " +
        ".about-section, .gallery img, .menu-cta"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);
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


    /* 4. BACK TO TOP BUTTON */

    const backToTop = document.querySelector("#backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* 5. FOOD CARD INTERACTIONS */

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.classList.add("food-card-active");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("food-card-active");
        });

    });


    /* 6. GET SELECTED FOOD FROM MENU PAGE */

    const selectedFood = new URLSearchParams(
        window.location.search
    ).get("item");

    const foodInput = document.querySelector("#foodItem");

    if (selectedFood && foodInput) {
        foodInput.value = selectedFood;
    }


    /* 7. CURRENT YEAR IN FOOTER */

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    /* 8. NAVBAR SCROLL EFFECT */

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 50) {
                navbar.classList.add("navbar-scrolled");
            } else {
                navbar.classList.remove("navbar-scrolled");
            }

        });

    }

});



/* =========================================
   9. WRAP & TWIRI WHATSAPP CONTACT FORM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // GET CUSTOMER DETAILS
        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const subject = document.getElementById("subject").value;
        const foodItem = document.getElementById("foodItem").value.trim();
        const message = document.getElementById("message").value.trim();

        // WRAP & TWIRI BUSINESS NUMBER
        const whatsappNumber = "254721804110";

        // CREATE WHATSAPP MESSAGE
        const whatsappMessage = `
Hello Wrap & Twiri! 

I have a new enquiry from your website.

CUSTOMER DETAILS
-------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

ENQUIRY DETAILS
-------------------------
Subject: ${subject}
Food Item: ${foodItem || "Not specified"}

Message:
${message}

Thank you!
        `;

        // CREATE WHATSAPP URL
        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        // OPEN WHATSAPP
        const newTab = window.open(whatsappURL, "_blank");

        // FALLBACK IF POPUP IS BLOCKED
        if (!newTab) {
            window.location.href = whatsappURL;
        }

    });

});


// OPEN WRAP & TWIRI LIVE CHAT

const liveChatButton = document.getElementById("openLiveChat");

if (liveChatButton) {
    liveChatButton.addEventListener("click", function () {

        if (window.Tawk_API &&
            typeof window.Tawk_API.maximize === "function") {

            window.Tawk_API.maximize();

        } else {
            alert("Our live chat is loading. Please try again shortly.");
        }

    });
}



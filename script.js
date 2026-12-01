
document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // NAVBAR MOBILE
    // ==========================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const menuIcon = menuToggle.querySelector("i");
    const navLinks = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }

    });

    // Tutup menu ketika link diklik
    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

        });

    });


    // ==========================
    // STICKY NAVBAR
    // ==========================

    const header = document.getElementById("header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });


    // ==========================
    // ACTIVE NAVBAR
    // ==========================

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNav);


    // ==========================
    // SCROLL ANIMATION
    // ==========================

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // ==========================
    // FILTER LAYANAN
    // ==========================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".service-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const filterValue = this.getAttribute("data-filter");

            serviceCards.forEach(card => {

                const category = card.getAttribute("data-category");

                if (
                    filterValue === "all" ||
                    category === filterValue
                ) {

                    card.classList.remove("hide");

                } else {

                    card.classList.add("hide");

                }

            });

        });

    });


    // ==========================
    // PESAN WHATSAPP
    // ==========================

    const orderButtons = document.querySelectorAll(".order-btn");

    const whatsappNumber = "6285382920804";

    orderButtons.forEach(button => {

        button.addEventListener("click", function () {

            const serviceName = this.getAttribute("data-service");

            const message =
                `Halo Turkey Laundry55, saya ingin memesan layanan ${serviceName}.

Mohon informasi lebih lanjut mengenai harga dan proses pemesanannya.

Terima kasih.`;

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");

        });

    });


    // ==========================
    // TAHUN FOOTER OTOMATIS
    // ==========================

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // ==========================
    // TUTUP NAVBAR SAAT KLIK LUAR
    // ==========================

    document.addEventListener("click", function (event) {

        if (
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navMenu.classList.remove("active");

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

        }

    });

});

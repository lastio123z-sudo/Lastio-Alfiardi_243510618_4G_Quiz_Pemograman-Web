document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth Custom Scroll Progress Bar
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById("scroll-progress").style.width = scrolled + "%";
    });

    // Glassmorphism Header Scroll Effect
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Navbar Toggle Menu
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("is-active");
    });

    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("is-active");
        });
    });

    // Audio Ambient Player System
    const btnAudio = document.getElementById("btn-audio");
    const bgMusic = document.getElementById("bg-music");

    btnAudio.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            btnAudio.classList.add("playing");
            btnAudio.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            bgMusic.pause();
            btnAudio.classList.remove("playing");
            btnAudio.innerHTML = '<i class="fas fa-music"></i>';
        }
    });

    // Stats Dynamic Counter Animation
    const statsNum = document.querySelectorAll(".stat-number");
    
    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const target = +entry.target.getAttribute("data-target");
                const countIt = () => {
                    const current = +entry.target.innerText;
                    const increment = target / 40; // Menyesuaikan kecepatan hitung
                    if(current < target) {
                        entry.target.innerText = Math.ceil(current + increment);
                        setTimeout(countIt, 35);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                countIt();
                observer.unobserve(entry.target);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounters, { threshold: 0.6 });
    statsNum.forEach(num => counterObserver.observe(num));

    // Intersection Observer for Reveal Elements on Scroll
    const revealSections = document.querySelectorAll(".reveal-on-scroll");
    
    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("appeared");
            }
        });
    };

    const sectionObserver = new IntersectionObserver(revealCallback, { threshold: 0.12 });
    revealSections.forEach(section => sectionObserver.observe(section));

    // Isotope-like Advanced Portfolio Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            portfolioItems.forEach(item => {
                if (filterValue === "all" || item.classList.contains(filterValue)) {
                    item.style.display = "block";
                    setTimeout(() => {
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    }, 50);
                } else {
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.85)";
                    setTimeout(() => item.style.display = "none", 400);
                }
            });
        });
    });

    // Modal Interactive Showcase System
    const modal = document.getElementById("portfolio-modal");
    const closeModal = document.querySelector(".close-modal");
    const modalImgWrapper = document.querySelector(".modal-img-wrapper");
    const modalTitle = document.querySelector(".modal-title");
    const modalDesc = document.querySelector(".modal-desc");
    const modalTag = document.querySelector(".modal-tag");

    portfolioItems.forEach(item => {
        item.addEventListener("click", () => {
            const title = item.getAttribute("data-title");
            const desc = item.getAttribute("data-desc");
            const category = item.querySelector(".item-info span").innerText;
            const bgImage = window.getComputedStyle(item.querySelector(".item-img")).backgroundImage;

            modalTitle.innerText = title;
            modalDesc.innerText = desc;
            modalTag.innerText = category;
            modalImgWrapper.style.background = bgImage;
            modalImgWrapper.style.backgroundSize = "cover";
            modalImgWrapper.style.backgroundPosition = "center";

            modal.classList.add("open");
        });
    });

    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    window.addEventListener("click", (e) => { if(e.target === modal) modal.classList.remove("open"); });

    // Petuah Quotes Carousel Auto-Slider
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach(s => s.classList.remove("active"));
        dots.forEach(d => d.classList.remove("active"));
        slides[index].classList.add("active");
        dots[index].classList.add("active");
    };

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            currentSlide = parseInt(dot.getAttribute("data-slide"));
            showSlide(currentSlide);
        });
    });

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 8000);

    // Ajax Newsletter Placeholder Feedback
    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Terima kasih! Anda berhasil berlangganan Warta Budaya Kuansing.");
        e.target.reset();
    });
});
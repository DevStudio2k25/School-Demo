const siteConfig = {
    phone: "(555) 123-4567",
    email: "admissions@aureliaheights.edu",
    address: "1422 Academic Way, Heights View, California 90210",
    navigation: [
        { href: "index.html", label: "Home", key: "home" },
        { href: "about.html", label: "About", key: "about" },
        { href: "academics.html", label: "Academics", key: "academics" },
        { href: "admissions.html", label: "Admissions", key: "admissions" },
        { href: "campus-life.html", label: "Campus Life", key: "campus-life" },
        { href: "contact.html", label: "Contact", key: "contact" }
    ],
    footerColumns: [
        {
            title: "Explore",
            links: [
                { href: "about.html", label: "School Story" },
                { href: "academics.html", label: "Learning Model" },
                { href: "campus-life.html", label: "Student Experience" },
                { href: "admissions.html", label: "Admissions Path" }
            ]
        },
        {
            title: "Families",
            links: [
                { href: "contact.html", label: "Book a Visit" },
                { href: "contact.html#faq", label: "FAQ" },
                { href: "contact.html", label: "Parent Services" },
                { href: "admissions.html", label: "Tuition and Aid" }
            ]
        },
        {
            title: "Connect",
            links: [
                { href: "contact.html", label: "(555) 123-4567" },
                { href: "contact.html", label: "admissions@aureliaheights.edu" },
                { href: "contact.html", label: "Instagram" },
                { href: "contact.html", label: "LinkedIn" }
            ]
        }
    ]
};

function createHeader(activePage) {
    const navLinks = siteConfig.navigation
        .map(
            (item) => `
                <a href="${item.href}" ${item.key === activePage ? 'aria-current="page"' : ""}>
                    ${item.label}
                </a>
            `
        )
        .join("");

    return `
        <header class="site-header" data-header>
            <div class="container">
                <div class="nav-shell">
                    <a href="index.html" class="brand" aria-label="Aurelia Heights School home">
                        <span class="brand-mark">A</span>
                        <span class="brand-copy">
                            <span class="brand-name">Aurelia Heights</span>
                            <span class="brand-tag">Independent School</span>
                        </span>
                    </a>
                    <nav class="nav-links" aria-label="Primary">
                        ${navLinks}
                    </nav>
                    <div class="nav-actions">
                        <a href="contact.html" class="button button-secondary">Schedule a Visit</a>
                        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-menu-toggle>
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    `;
}

function createFooter() {
    const columnMarkup = siteConfig.footerColumns
        .map(
            (column) => `
                <div class="footer-column">
                    <h3>${column.title}</h3>
                    ${column.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join("")}
                </div>
            `
        )
        .join("");

    return `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-shell surface-dark">
                    <div class="footer-grid">
                        <div class="footer-column">
                            <a href="index.html" class="brand" aria-label="Aurelia Heights School home">
                                <span class="brand-mark">A</span>
                                <span class="brand-copy">
                                    <span class="brand-name">Aurelia Heights</span>
                                    <span class="brand-tag">Where curiosity becomes character</span>
                                </span>
                            </a>
                            <p>
                                A future-ready school experience designed around academic stretch, student wellbeing,
                                bold creativity, and real-world leadership.
                            </p>
                            <p>${siteConfig.address}</p>
                        </div>
                        ${columnMarkup}
                    </div>
                    <div class="footer-bottom">
                        <span>Copyright 2026 Aurelia Heights School. Crafted to feel launch-ready, not temporary.</span>
                        <span>${siteConfig.phone} | ${siteConfig.email}</span>
                    </div>
                </div>
            </div>
        </footer>
    `;
}

function mountChrome() {
    const activePage = document.body.dataset.page || "";
    const headerTarget = document.querySelector("[data-site-header]");
    const footerTarget = document.querySelector("[data-site-footer]");

    if (headerTarget) {
        headerTarget.innerHTML = createHeader(activePage);
    }

    if (footerTarget) {
        footerTarget.innerHTML = createFooter();
    }
}

function setupHeader() {
    const header = document.querySelector("[data-header]");
    const toggleButton = document.querySelector("[data-menu-toggle]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (header) {
        const syncHeader = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 18);
        };

        syncHeader();
        window.addEventListener("scroll", syncHeader, { passive: true });
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            const isOpen = document.body.classList.toggle("menu-open");
            toggleButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            document.body.classList.remove("menu-open");
            if (toggleButton) {
                toggleButton.setAttribute("aria-expanded", "false");
            }
        });
    });
}

function setupReveal() {
    const revealNodes = document.querySelectorAll("[data-reveal]");

    if (!revealNodes.length) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealNodes.forEach((node) => observer.observe(node));
}

function setupForms() {
    document.querySelectorAll("form").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const submitButton = form.querySelector('button[type="submit"]');

            if (submitButton) {
                const originalLabel = submitButton.textContent;
                submitButton.textContent = "Inquiry received";
                submitButton.disabled = true;

                window.setTimeout(() => {
                    submitButton.textContent = originalLabel;
                    submitButton.disabled = false;
                }, 2200);
            }
        });
    });
}

function setupCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((node) => {
        node.textContent = new Date().getFullYear();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    mountChrome();
    setupHeader();
    setupReveal();
    setupForms();
    setupCurrentYear();
});


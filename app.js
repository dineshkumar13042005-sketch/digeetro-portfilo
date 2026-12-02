/**
 * Digeetro Digital - Client Deliverables & Growth Dashboard
 * Luxury Lavender & Midnight Indigo Theme Script
 * Interactive filtering, 3D video simulation, modals & toasts
 */

document.addEventListener("DOMContentLoaded", () => {
    initCardFiltering();
    initVideoPlayer();
    initContactModal();
    initActionButtons();
    initSubTabs();
    initPosterLightbox();
});

/**
 * 1. Filtering & Navigation Across Deliverable Cards
 */
function initCardFiltering() {
    const tabButtons = document.querySelectorAll(".top-nav-tabs .tab-btn");
    const sidebarLinks = document.querySelectorAll(".sidebar-nav-menu .nav-item-link");
    const quickAccessChips = document.querySelectorAll(".qa-chip");
    const cards = document.querySelectorAll(".deliverable-card-lux");

    function applyFilter(filterName, shouldScroll = true) {
        // 1. Update Topbar Tabs
        tabButtons.forEach(btn => {
            const btnFilter = btn.getAttribute("data-filter");
            if (btnFilter === filterName) {
                if (filterName === "all") {
                    btn.className = "tab-btn active-dark-tab";
                } else {
                    btn.className = "tab-btn active-tab";
                }
            } else {
                btn.className = "tab-btn";
            }
        });

        // 2. Update Sidebar Navigation Links
        sidebarLinks.forEach(link => {
            if (link.getAttribute("data-filter") === filterName) {
                link.classList.add("active-link");
            } else {
                link.classList.remove("active-link");
            }
        });

        // 3. Show / Hide / Animate Cards & Sync Muted Autoplay Videos
        cards.forEach(card => {
            const cardSection = card.getAttribute("data-section");
            const isVisible = filterName === "all" || cardSection === filterName;
            if (isVisible) {
                card.style.display = "block";
                card.classList.add("card-animate-in");
                card.querySelectorAll(".showcase-video-player").forEach(v => {
                    v.muted = true;
                    v.play().catch(() => { });
                });
            } else {
                card.style.display = "none";
                card.classList.remove("card-animate-in");
                card.querySelectorAll(".showcase-video-player").forEach(v => {
                    if (!v.paused) v.pause();
                });
            }
        });

        // 4. Smooth Scrolling & Highlighting
        if (shouldScroll) {
            if (filterName === "all") {
                const showcaseArea = document.getElementById("deliverables");
                if (showcaseArea) showcaseArea.scrollIntoView({ behavior: "smooth", block: "start" });
            } else {
                const targetCard = document.querySelector(`.deliverable-card-lux[data-section="${filterName}"]`);
                if (targetCard) {
                    const scrollBlock = targetCard.offsetHeight > window.innerHeight * 0.85 ? "start" : "center";
                    targetCard.scrollIntoView({ behavior: "smooth", block: scrollBlock });
                    targetCard.classList.add("card-highlight-glow");
                    setTimeout(() => targetCard.classList.remove("card-highlight-glow"), 1800);
                }
            }
        }
    }

    // Default: show "1. Performance" on load (or matching hash section)
    const hashMap = {
        "#card-performance": "performance",
        "#card-poster": "poster",
        "#card-video": "video",
        "#card-web-seo": "web-seo",
        "#card-insta-clients": "insta",
        "#card-reviews": "reviews"
    };
    const initialFilter = hashMap[window.location.hash] || "performance";
    applyFilter(initialFilter, false);

    // Top Tabs Event Listeners
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter") || "all";
            applyFilter(filter, true);
            const label = btn.querySelector("span:last-child")?.textContent || filter;
            showToast(`Filter: ${label.trim()}`);
        });
    });

    // Sidebar Links Event Listeners
    sidebarLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const filter = link.getAttribute("data-filter");
            if (filter) {
                applyFilter(filter, true);
                const title = link.querySelector(".nav-text")?.textContent || filter;
                showToast(`Viewing: ${title}`);
            }
        });
    });

    // Quick Access Chips Event Listeners
    quickAccessChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const filter = chip.getAttribute("data-filter");
            if (filter) {
                applyFilter(filter, true);
                showToast(`Quick Access: ${chip.textContent.trim()}`);
            }
        });
    });

    // Watch Demo Button -> Filters directly to Card 3 Video
    const watchDemoBtn = document.getElementById("watch-demo-btn");
    if (watchDemoBtn) {
        watchDemoBtn.addEventListener("click", () => {
            applyFilter("video", true);
            showToast("Playing 4K Commercial Video Master Showcase");
        });
    }
}

/**
 * 2. Card Sub-Tabs Interaction (Inside each deliverable card)
 */
function initSubTabs() {
    const subTabButtons = document.querySelectorAll(".lux-subtab");

    function activateSubTab(btn, notify = true) {
        const parentRow = btn.closest(".card-lux-tabs-row");

        if (!parentRow) return;

        parentRow.querySelectorAll(".lux-subtab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const subKey = btn.getAttribute("data-sub");
        const cardContainer = btn.closest(".deliverable-card-lux");
        if (subKey && cardContainer) {
            const panels = cardContainer.querySelectorAll(".perf-subtab-panel");
            if (panels.length) {
                panels.forEach(panel => {
                    panel.classList.toggle("active", panel.id === `perf-panel-${subKey}`);
                });
            }
        }

        if (notify) {
            showToast(`Active tab: ${btn.textContent.trim()}`);
        }
    }

    subTabButtons.forEach(btn => {
        btn.addEventListener("click", () => activateSubTab(btn, true));
    });

    const subKey = window.location.hash.replace(/^#/, "");
    if (subKey) {
        const targetTab = document.querySelector(`.lux-subtab[data-sub="${subKey}"]`);
        if (targetTab) activateSubTab(targetTab, false);
    }
}

/**
 * 3. Card 3: Showcase Video Muted Autoplay & Single-Audio Guard
 */
function initVideoPlayer() {
    const videos = document.querySelectorAll(".showcase-video-player");
    if (!videos.length) return;

    videos.forEach(video => {
        video.addEventListener("volumechange", () => {
            if (!video.muted) {
                videos.forEach(other => {
                    if (other !== video) {
                        other.muted = true;
                    }
                });
            }
        });
    });
}

/**
 * 4. Contact Dialog Modal ("Let's Talk")
 */
function initContactModal() {
    const openBtn = document.getElementById("open-contact-btn");
    const sidebarUpgradeBtn = document.getElementById("sidebar-upgrade-btn");
    const closeBtn = document.getElementById("close-modal-btn");
    const modal = document.getElementById("contact-modal");
    const form = document.getElementById("contact-dialog-form");
    const feedback = document.getElementById("modal-feedback");

    if (!modal) return;

    function openModal() {
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        if (feedback) feedback.textContent = "";
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (sidebarUpgradeBtn) sidebarUpgradeBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("contact-name").value;
            const service = document.getElementById("contact-service").value;
            if (feedback) {
                feedback.innerHTML = `<strong>&#10003; Thank you ${name}!</strong> Your request for <em>${service}</em> has been received. Dhanya & Gnanaprabu will contact you within 24 hours.`;
            }
            setTimeout(() => {
                closeModal();
                form.reset();
                showToast("✅ Project inquiry submitted successfully!");
            }, 2000);
        });
    }
}

/**
 * 5. Action Buttons & Notification Bell
 */
function initActionButtons() {
    const downloadBtn = document.getElementById("download-report-btn");
    const bellBtn = document.getElementById("bell-notify-btn");
    const detailBtns = document.querySelectorAll(".view-details-pill-btn");

    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            showToast("📥 Downloading Digeetro 6-Deliverable Growth Report (PDF)...");
        });
    }

    if (bellBtn) {
        bellBtn.addEventListener("click", () => {
            showToast("🔔 1 New Campaign Alert: Loop Mode Meta ROAS scaled to 4.8x!");
        });
    }

    detailBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            showToast("📊 Displaying full attribution breakdown & ROAS audit...");
        });
    });
}

/**
 * 6. Global Toast Notification Helper
 */
function showToast(message) {
    let toast = document.getElementById("toast-notify");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

/**
 * 7. Poster Lightbox Modal (Click to View Full Size Poster)
 */
function initPosterLightbox() {
    const posterCards = document.querySelectorAll(".poster-card-item");
    const lightboxModal = document.getElementById("poster-lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("close-lightbox-btn");

    if (!lightboxModal || !lightboxImg) return;

    function openLightbox(src, title) {
        lightboxImg.src = src;
        lightboxImg.alt = title;
        if (lightboxCaption) lightboxCaption.textContent = title;
        lightboxModal.classList.add("active");
        lightboxModal.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
        lightboxModal.classList.remove("active");
        lightboxModal.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
    }

    posterCards.forEach(card => {
        card.addEventListener("click", () => {
            const src = card.getAttribute("data-src");
            const title = card.getAttribute("data-title") || "Client Poster";
            if (src) {
                openLightbox(src, title);
                showToast(`Viewing ${title}`);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightboxModal.classList.contains("active")) {
            closeLightbox();
        }
    });
}

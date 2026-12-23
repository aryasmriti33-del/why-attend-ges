(() => {
  "use strict";

  const TRACKS = {
    startups: {
      index: "01",
      code: "01 / STARTUPS",
      tag: "Incubation & Funding",
      kicker: "Founders & Ventures",
      title: "Startups",
      image: "assets/startups.jpg",
      alt: "Startup founders pitching in a dark modern innovation hall with warm amber lighting",
      bullets: [
        "Mentorship, team-building, resource access and funding opportunities for selected student teams",
        "Access to free incubation and patenting support by IIT Kharagpur for selected startup teams",
      ],
    },
    students: {
      index: "02",
      code: "02 / STUDENTS",
      tag: "Upskilling & Internships",
      kicker: "Builders & Talent",
      title: "Students",
      image: "assets/students.jpg",
      alt: "University students collaborating around laptops inside a contemporary dark glass atrium workshop",
      bullets: [
        "Access to structured upskilling modules, projects and internship programs for students",
      ],
    },
    institutes: {
      index: "03",
      code: "03 / INSTITUTES",
      tag: "Labs & IIC Co-hosting",
      kicker: "Faculty & Academia",
      title: "Partnering Institutes",
      image: "assets/institutes.jpg",
      alt: "Modern university research lab and institutional glass conference pods with copper architectural lights",
      bullets: [
        "Long term collaborations of partnering institutes with IIT Kharagpur for Entrepreneurship activities",
        "Collaboration with IIT Kharagpur labs for product development and Research",
        "Opportunities to co-host IIC activities",
      ],
    },
  };

  /* -------------------------------------------------------------------------
     1. Expanding Concept Stage (Kortrijk Xpo-Inspired Showcase)
     ------------------------------------------------------------------------- */
  const panels = Array.from(document.querySelectorAll(".concept-panel"));
  const signalItems = Array.from(document.querySelectorAll(".signal-item"));

  function setExpandedPanel(targetKey) {
    panels.forEach((panel) => {
      const isMatch = panel.dataset.track === targetKey;
      panel.classList.toggle("is-expanded", isMatch);
      panel.setAttribute("aria-expanded", String(isMatch));
    });
    signalItems.forEach((item) => {
      item.classList.toggle("is-active", item.dataset.signalTrack === targetKey);
    });
    syncSettingPreview(targetKey);
  }

  signalItems.forEach((item) => {
    item.addEventListener("click", () => {
      setExpandedPanel(item.dataset.signalTrack);
    });
  });

  panels.forEach((panel) => {
    const key = panel.dataset.track;

    panel.addEventListener("mouseenter", () => {
      if (window.matchMedia("(hover: hover) and (min-width: 1041px)").matches) {
        setExpandedPanel(key);
      }
    });

    panel.addEventListener("click", (event) => {
      if (event.target.closest("[data-open-drawer]")) return;
      setExpandedPanel(key);
    });

    panel.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setExpandedPanel(key);
      }
    });
  });

  // Keyboard shortcuts: 1, 2, 3 and ArrowLeft / ArrowRight
  const trackOrder = ["startups", "students", "institutes"];
  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
      return;
    }

    if (event.key === "1" || event.key === "2" || event.key === "3") {
      setExpandedPanel(trackOrder[Number(event.key) - 1]);
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      const currentIdx = panels.findIndex((p) => p.classList.contains("is-expanded"));
      if (currentIdx === -1) return;
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const nextIdx = (currentIdx + delta + trackOrder.length) % trackOrder.length;
      setExpandedPanel(trackOrder[nextIdx]);
    }
  });

  /* -------------------------------------------------------------------------
     2. "The Right Setting for Every Concept" Directory Preview Sync
     ------------------------------------------------------------------------- */
  const directoryRows = Array.from(document.querySelectorAll(".directory-row"));
  const previewImgs = Array.from(document.querySelectorAll(".setting-preview-img"));
  const previewCode = document.getElementById("previewCode");
  const previewTag = document.getElementById("previewTag");

  function syncSettingPreview(trackKey) {
    const data = TRACKS[trackKey];
    if (!data) return;

    directoryRows.forEach((row) => {
      row.classList.toggle("is-active", row.dataset.syncTrack === trackKey);
    });

    previewImgs.forEach((img) => {
      img.classList.toggle("is-visible", img.dataset.preview === trackKey);
    });

    if (previewCode) previewCode.textContent = data.code;
    if (previewTag) previewTag.textContent = data.tag;
  }

  directoryRows.forEach((row) => {
    const key = row.dataset.syncTrack;
    row.addEventListener("mouseenter", () => syncSettingPreview(key));
    row.addEventListener("focus", () => syncSettingPreview(key));
  });

  /* -------------------------------------------------------------------------
     5. Slide-Over Track Detail & Express Interest Drawer
     ------------------------------------------------------------------------- */
  const drawer = document.getElementById("trackDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const drawerIndex = document.getElementById("drawerIndex");
  const drawerImg = document.getElementById("drawerImg");
  const drawerKicker = document.getElementById("drawerKicker");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerList = document.getElementById("drawerList");
  const inquiryTrack = document.getElementById("inquiryTrack");
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");

  let lastTrigger = null;

  function openDrawer(trackKey = "startups", triggerEl = null) {
    const data = TRACKS[trackKey] || TRACKS.startups;
    lastTrigger = triggerEl;

    drawerIndex.textContent = `${data.index} / ASSOCIATION TRACK`;
    drawerImg.src = data.image;
    drawerImg.alt = data.alt;
    drawerKicker.textContent = data.kicker;
    drawerTitle.textContent = data.title;
    inquiryTrack.value = trackKey;
    formFeedback.textContent = "";

    drawerList.innerHTML = "";
    data.bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      drawerList.appendChild(li);
    });

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      drawerClose.focus();
    });
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }, 320);
  }

  document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const trackKey = btn.dataset.openDrawer;
      setExpandedPanel(trackKey);
      openDrawer(trackKey, btn);
    });
  });

  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(inquiryForm);
    const name = String(formData.get("name") || "").trim();
    const track = TRACKS[inquiryTrack.value]?.title || "GES";
    formFeedback.textContent = `Thanks, ${name || "there"} — interest noted for the ${track} track.`;
    inquiryForm.reset();
    inquiryTrack.value = Object.keys(TRACKS).find((k) => TRACKS[k].title === track) || "startups";
  });

  /* -------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();

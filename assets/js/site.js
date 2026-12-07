(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const tabs = Array.from(document.querySelectorAll("[data-task-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-task-panel]"));

  const loadDemo = (panel) => {
    const media = panel.querySelector("[data-demo-src]");
    if (!media) return;
    const src = media.getAttribute("data-demo-src");
    if (src && media.getAttribute("src") !== src) {
      media.setAttribute("src", src);
    }
  };

  const activate = (id) => {
    tabs.forEach((tab) => {
      const on = tab.dataset.taskTab === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((panel) => {
      const on = panel.dataset.taskPanel === id;
      panel.hidden = !on;
      if (on) {
        loadDemo(panel);
        const media = panel.querySelector("img, video");
        if (media && media.tagName === "VIDEO") {
          media.currentTime = 0;
          media.play().catch(() => {});
        }
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab.dataset.taskTab));
  });

  const first = panels.find((panel) => !panel.hidden) || panels[0];
  if (first) loadDemo(first);

  const copyBtn = document.getElementById("copy-bibtex");
  const bibtex = document.getElementById("bibtex");
  if (copyBtn && bibtex) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibtex.textContent.trim());
        copyBtn.textContent = "Copied";
        window.setTimeout(() => {
          copyBtn.textContent = "Copy BibTeX";
        }, 1600);
      } catch (_) {
        copyBtn.textContent = "Copy failed";
      }
    });
  }

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.hidden = true;
  lightbox.innerHTML = '<img alt="" />';
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector("img");

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
  };

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
    });
  });
  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();

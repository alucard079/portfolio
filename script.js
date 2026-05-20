const header = document.querySelector("[data-header]");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
};

const classifyAssetFrames = () => {
  document.querySelectorAll(".asset-frame img").forEach((image) => {
    const frame = image.closest(".asset-frame");
    if (!frame || !image.naturalWidth || !image.naturalHeight) return;

    const ratio = image.naturalWidth / image.naturalHeight;
    frame.classList.toggle("is-tall", ratio < 0.62);
    frame.classList.toggle("is-wide", ratio > 1.85);
  });
};

const addProjectAssetLinks = () => {
  document.querySelectorAll(".case-card").forEach((card) => {
    const copy = card.querySelector(".case-copy");
    const firstAsset = card.querySelector(".asset-frame");
    if (!copy || !firstAsset || copy.querySelector(".project-link")) return;

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = firstAsset.href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "View screenshots";
    copy.append(link);
  });
};

const enableLazyMedia = () => {
  document.querySelectorAll("img").forEach((image, index) => {
    image.loading = index < 2 ? "eager" : "lazy";
    image.decoding = "async";
  });
};

const setupRevealAnimations = () => {
  const selectors = [
    ".about-layout > *",
    ".metric",
    ".work-card",
    ".capability-card",
    ".section-heading",
    ".case-card",
    ".credential-list article",
    ".footer-layout > *",
  ];

  const revealItems = document.querySelectorAll(selectors.join(","));
  revealItems.forEach((item, index) => {
    item.dataset.reveal = "";
    item.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
  });

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
};

setHeaderState();
enableLazyMedia();
addProjectAssetLinks();
setupRevealAnimations();
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("load", classifyAssetFrames);

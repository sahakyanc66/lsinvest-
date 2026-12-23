(() => {
  const scrollProgress = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === id);
    });
  }

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    scrollProgress.style.width = `${progress}%`;
    scrollTopBtn.classList.toggle("visible", scrollY > 280);

    // Determine active section based on scroll position
    const probe = scrollY + window.innerHeight * 0.35;
    let activeId = sections[0]?.id || "hero";

    for (const section of sections) {
      if (section.offsetTop <= probe) {
        activeId = section.id;
      }
    }

    // Ensure final section activates when scrolled to the bottom
    if (docHeight > 0 && scrollY >= docHeight - 24 && sections.length > 0) {
      activeId = sections[sections.length - 1].id;
    }

    setActiveNav(activeId);
  }

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
})();

document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";

    if (linkPath === currentPath) {
      link.classList.add("active");
    }
  });

  const search = document.getElementById("guideSearch");

  if (search) {
    search.addEventListener("input", () => {
      const keyword = search.value.toLowerCase();

      document.querySelectorAll(".guide-card").forEach(card => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(keyword) ? "" : "none";
      });
    });
  }
});
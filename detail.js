document.addEventListener("DOMContentLoaded", () => {
  renderProjectDetail();
  initBackgroundScroll();
});

function initBackgroundScroll() {
  const updateScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    document.documentElement.style.setProperty('--scroll-y', `${scrollY * 0.12}px`);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll(); // Initial call
}

function renderProjectDetail() {
  const container = document.getElementById("project-detail-content");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');
  
  // projectsData is imported from main.js
  if (!projectId || !projectsData || !projectsData[projectId]) {
    container.innerHTML = `
      <div style="text-align: center; padding: 6rem 0;">
        <h2 style="font-family: var(--font-serif); font-size: 2.2rem; margin-bottom: 1rem;">Proyek tidak ditemukan</h2>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Maaf, detail proyek yang Anda cari tidak tersedia atau telah dihapus.</p>
        <a href="index.html" class="btn btn-primary">Kembali ke Beranda</a>
      </div>
    `;
    return;
  }

  const project = projectsData[projectId];

  // Update page title
  document.title = `${project.title || project.category} | Portfolio Calvin H. Sugiarto`;

  // Render header
  let html = `
    <div class="detail-header reveal">
      <span class="detail-tag">${project.category}</span>
      ${project.title ? `<h1 class="detail-title">${project.title}</h1>` : ''}
    </div>
  `;

  // Check category to select appropriate template
  if (project.category === "UI/UX Design") {
    html += `
      <div class="uiux-container stagger-group">
        ${project.subProjects.map((sub) => `
          <div class="sub-project-card stagger-item">
            <div class="sub-project-img">
              <img src="${sub.image}" alt="${sub.title}" loading="lazy">
            </div>
            <div class="sub-project-info">
              <h3 class="sub-project-title">${sub.title}</h3>
              <div class="sub-project-detail">
                <div class="sub-project-section">
                  <p>${sub.background}</p>
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    // Graphic Design / Multimedia Template: 3-row portrait gallery grid (9 items total)
    let aspectClass = "";
    if (project.category === "Graphic Design" || project.category === "Photography" || project.category === "Design Flyer") {
      aspectClass = "gallery-story-ig";
    } else if (project.category === "Social Media Design" || project.category === "Design Feed Instragam" || project.category === "Design Feed Instagram") {
      aspectClass = "gallery-feed-ig";
    }

    html += `
      <div class="gallery-container reveal">
        <div class="gallery-grid-3rows ${aspectClass} stagger-group">
          ${project.gallery.map((imgUrl, index) => `
            <div class="gallery-item stagger-item">
              <img src="${imgUrl}" alt="Galeri ${index + 1} - ${project.title || project.category}" loading="lazy">
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = html;

  // Re-initialize Scroll Reveal animations for dynamically generated elements
  if (typeof initScrollReveal === 'function') {
    initScrollReveal();
  }
}

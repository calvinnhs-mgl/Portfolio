// ==========================================
// 1. PROJECT DATA DATABASE
// ==========================================
const projectsData = {
  1: {
    category: "UI/UX Design",
    client: "Nexafit Health Co.",
    duration: "2 Bulan",
    tools: ["Figma", "Adobe XD", "Illustrator"],
    image: "assets/ui.png",
    subProjects: [
      {
        title: "Aplikasi Sewa Kamera",
        image: "assets/projectui copy.jpg",
        background: "Design Aplikasi ini menyediakan berbagai kategori penyewaan, seperti kamera, lensa, lighting, dan aksesoris, sehingga pengguna dapat menemukan kebutuhan mereka. Selain itu, pengguna dapat melihat daftar produk populer, informasi harga sewa, spesifikasi singkat, serta melakukan pemesanan secara langsung melalui aplikasi.",
      },
      {
        title: "Aplikasi Pesan Makanan",
        image: "assets/projectui3.jpg",
        background: "Pada project ini, saya membuat design aplikasi pemesanan makanan yang memungkinkan pengguna untuk mencari restoran, melihat menu, memilih makanan dan minuman, melakukan pemesanan, hingga menyelesaikan pembayaran melalui aplikasi.",
      },
      {
        title: "Aplikasi Anggota Dojang Taekwondo",
        image: "assets/projectui2'.jpg",
        background: "Pada project ini, saya membuat prototype hingga frontend nya. Aplikasi ini untuk mempermudah anggota dalam mengakses data informasi terkait pencapaian sabuk, event apa saja yang pernah di ikuti dan dapat melihat sertifikat yang pernah di dapatkan.",
      },
      {
        title: "Redesign Website KBS Online",
        image: "assets/projectui4.jpg",
        background: "Project ini merupakan bagian dari program magang di Dinas Komunikasi, Informatika, dan Persandian Kota Yogyakarta, yang dikerjakan secara berkelompok dengan sistem kerja hybrid (Work From Home dan Work From Office). Pada project ini, saya bertanggung jawab untuk melakukan redesign antarmuka (UI) dan meningkatkan pengalaman pengguna (UX) pada website KBS Online, sebuah platform pembelajaran daring yang digunakan oleh siswa.",
      },
      {
        title: "Webgis Puskesmas Umbulharjo Yogyakarta",
        image: "assets/project5.jpg",
        background: "Project ini merupakan tugas mata kuliah yang dikerjakan secara berkelompok dengan tujuan mengembangkan Website Geographic Information System (WebGIS) untuk mendukung pengelolaan data di Puskesmas Umbulharjo 1, Yogyakarta. Project ini dibuat berdasarkan kebutuhan dari pihak puskesmas untuk mempermudah pengelolaan dan visualisasi data kesehatan secara digital.",
      }
    ]
  },
  2: {
    category: "Design Flyer",
    client: "Global Tech Summit 2024",
    duration: "3 Minggu",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    image: "assets/df.png",
    gallery: [
      "df/df1.jpg",
      "df/df2.jpg",
      "df/df3.jpg",
      "df/df4.jpg",
      "df/df5.jpg",
      "df/df6.jpg",
      "df/df7.jpg",
      "df/df8.jpg",
      "df/df9.jpg",
      "df/df10.jpg",
      "df/df11.jpg",
      "df/df12.jpg",
      "df/df13.jpg",
      "df/df15.jpg",
      "df/df16.jpg",
      "df/df17.jpg",
      "df/df18.jpg",
      "df/df19.jpg",
      "df/df20.jpg",
      "df/df21.jpg",
      "df/df22.jpg",
      "df/df23.jpg",
    ]
  },
  3: {
    category: "Design Feed Instragam",
    client: "Serene Creatives",
    duration: "1 Bulan",
    tools: ["Photoshop", "Lightroom", "Canva"],
    image: "assets/dfi.jpg",
    gallery: [
      "dfi/post1.jpg",
      "dfi/post2.jpg",
      "dfi/post3.jpg",
      "dfi/post4.jpg",
      "dfi/post5.jpg",
      "dfi/post6.jpg",
      "dfi/post7.jpg",
      "dfi/post8.jpg",
      "dfi/post9.jpg",

    ]
  },
  4: {
    category: "Photography",
    client: "Karya Mandiri Agency",
    duration: "2 Minggu",
    tools: ["Sony A7III Camera", "Lightroom", "Photoshop"],
    image: "assets/pg.png",
    gallery: [
      "fg/fg1.jpg",
      "fg/fg2.jpg",
      "fg/fg3.jpg",
      "fg/fg4.jpg",
      "fg/fg5.jpg",
      "fg/fg6.jpg",
      "fg/fg7.jpg",
      "fg/fg8.jpg",
      "fg/fg9.jpg",
      "fg/fg10.jpg",
      "fg/fg11.jpg",
      "fg/fg12.jpg",
      "fg/fg13.jpg",
      "fg/fg14.jpg",
      "fg/fg15.jpg",
      "fg/fg16.jpg",
      "fg/fg17.jpg",
      "fg/fg18.jpg",
      "fg/fg19.jpg",
      "fg/fg20.jpg",
      "fg/fg21.jpg",
      "fg/fg22.jpg",
      "fg/fg23.jpg",
      "fg/fg24.jpg",
      "fg/fg25.jpg",
      "fg/fg26.jpg",
      "fg/fg27.jpg",
      "fg/fg28.jpg",
      "fg/fg29.jpg",
      "fg/fg30.jpg",
      "fg/fg31.jpg",
      "fg/fg32.jpg",
      "fg/fg33.jpg",
      "fg/fg34.jpg",
      "fg/fg35.jpg",
      "fg/fg36.jpg",
      "fg/fg37.jpg",
    ]
  },
  5: {
    category: "Graphic Design",
    client: "Resto Rasa Nusantara",
    duration: "1 Bulan",
    tools: ["Illustrator", "Photoshop"],
    image: "assets/project-flyer.jpg",
    gallery: [
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
    ]
  },
  6: {
    title: "E-Commerce Mobile Redesign",
    category: "UI/UX Design",
    client: "Toko Kelontong Digital",
    duration: "5 Minggu",
    tools: ["Figma", "Sketch", "Spline"],
    image: "assets/project-uiux.jpg",
    subProjects: [
      {
        title: "Sub-Project 1: Accessible Product Search & Filtering",
        image: "assets/project-uiux.jpg",
        background: "Penelitian menunjukkan lansia sering kesulitan menemukan tombol pencarian kecil dan menu filter bertingkat yang membingungkan.",
        role: "UX Researcher & Designer - Menyusun prototipe aksesibilitas dan melakukan survei kegunaan dengan responden usia lanjut.",
        challenges: "Mendesain ulang sistem filter agar tetap komprehensif tetapi tidak membingungkan pengguna dengan fungsi teknis yang kompleks."
      },
      {
        title: "Sub-Project 2: Simplified Senior Checkout Flow",
        image: "assets/project-uiux.jpg",
        background: "Tingginya angka kegagalan transaksi belanja online bagi lansia karena proses checkout dan pembayaran yang terlampau panjang dan rumit.",
        role: "Lead UI Designer - Merancang visualisasi langkah-langkah checkout yang tebal, teks berukuran besar, dan target tombol yang lebar.",
        challenges: "Menyeimbangkan tingkat keamanan data transaksi dengan kemudahan konfirmasi pembayaran instan bagi kelompok lanjut usia."
      }
    ]
  }
};

// ==========================================
// 2. DOCUMENT READY INITIALIZER
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeader();
  initMobileMenu();
  initProjectNavigation();
  initScrollReveal();
  initFilters();
  initScrollSpy();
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

// ==========================================
// 3. THEME TOGGLER (LIGHT / DARK)
// ==========================================
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
    updateThemeIcon("dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    updateThemeIcon("light");
  }

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  if (theme === "dark") {
    themeToggle.innerHTML = `
      <svg class="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
  } else {
    themeToggle.innerHTML = `
      <svg class="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
      </svg>
    `;
  }
}

// ==========================================
// 4. HEADER SCROLL EFFECT
// ==========================================
function initHeader() {
  const header = document.getElementById("header");
  if (!header) return;

  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    if (!document.title.includes("Projects") && !document.title.includes("Detail")) {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      if (!document.title.includes("Projects") && !document.title.includes("Detail")) {
        header.classList.remove("scrolled");
      }
    }
  });
}

// ==========================================
// 5. MOBILE MENU DRAWER
// ==========================================
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  const navLinks = navMenu.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// ==========================================
// 6. PROJECT DIRECT NAVIGATION LOGIC
// ==========================================
function initProjectNavigation() {
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      const projectId = card.getAttribute("data-project-id");
      if (projectId) {
        window.location.href = `project-detail.html?id=${projectId}`;
      }
    });
  });
}

// ==========================================
// 7. SCROLL-TRIGGERED ANIMATIONS
// ==========================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .stagger-group');

  const revealNow = (element) => {
    element.classList.add('revealed');
    const items = element.querySelectorAll('.stagger-item');
    items.forEach(it => it.classList.add('revealed'));
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealNow(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => observer.observe(el));

    window.setTimeout(() => {
      revealElements.forEach(el => {
        if (!el.classList.contains('revealed')) {
          revealNow(el);
          observer.unobserve(el);
        }
      });
    }, 400);
  } else {
    revealElements.forEach(el => revealNow(el));
  }
}

// ==========================================
// 8. PROJECT FILTERING (PROJECTS PAGE)
// ==========================================
function initFilters() {
  const filterContainer = document.querySelector(".project-filters");
  if (!filterContainer) return;

  const buttons = filterContainer.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".projects-grid .project-card");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      cards.forEach(card => {
        const cardCat = card.getAttribute("data-category");
        if (filterVal === "all" || cardCat === filterVal) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
}

// ==========================================
// 9. ACTIVE NAVIGATION LINK HIGHLIGHTER (SCROLLSPY)
// ==========================================
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navMenu = document.getElementById("nav-menu");
  if (!sections.length || !navMenu || document.title.includes("Projects") || document.title.includes("Detail")) return;

  const navLinks = navMenu.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });
}

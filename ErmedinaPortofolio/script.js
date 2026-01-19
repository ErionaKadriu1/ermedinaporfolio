
document.getElementById("year").textContent = new Date().getFullYear();


document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70,
        behavior: "smooth",
      });
    }


    const navMobile = document.getElementById("navMobile");
    if (navMobile) navMobile.classList.remove("open");
  });
});


const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("navMobile");

if (navToggle && navMobile) {
  navToggle.addEventListener("click", () => {
    navMobile.classList.toggle("open");
  });
}


const galleries = {
  sketches: {
    title: "Fashion Sketches",
    images: [
      {
        src: "images/sketch1.jpeg",
        caption: "Line sketch for mermaid silhouette.",
      },
      {
        src: "images/sketch2.jpeg",
        caption: "Layered tulle sketch with open back.",
      },
      {
        src: "images/sketch3.jpeg",
        caption: "Minimal column dress with strong shoulders.",
      },
    ],
  },
  wedding: {
    title: "Wedding Dresses",
    images: [
      {
        src: "images/weding3.jpeg",
        caption: "Silk A-line gown with soft draping.",
      },
      {
        src: "images/weding4.jpeg",
        caption: "Off-shoulder lace dress with long train.",
      },
      {
        src: "images/weding5.jpeg",
        caption: "Modern minimalist satin wedding dress.",
      },
    ],
  },
  bridal: {
    title: "Bridal Couture",
    images: [
      {
        src: "images/bridal.jpg.jpeg",
        caption: "Hand-beaded bodice with layered tulle skirt.",
      },
      {
        src: "images/bridal2.jpeg",
        caption: "Corseted bridal look with structured sleeves.",
      },
      {
        src: "images/bridal3.jpeg",
        caption: "Custom embroidered veil and gown set.",
      },
      {
        src: "images/bridal4.jpeg",
        caption: "Custom embroidered veil and gown set.",
      },
    ],
  },
};

let currentCategory = null;
let currentIndex = 0;

const lightboxEl = document.getElementById("lightbox");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

function updateLightbox() {
  if (!currentCategory) return;
  const gallery = galleries[currentCategory];
  const item = gallery.images[currentIndex];

  lightboxTitle.textContent = gallery.title;
  lightboxImage.src = item.src;
  lightboxImage.alt = gallery.title;
  lightboxCaption.textContent = item.caption;
}

function openGallery(category) {
  currentCategory = category;
  currentIndex = 0;
  updateLightbox();
  lightboxEl.classList.add("show");
}

function closeLightbox() {
  lightboxEl.classList.remove("show");
}

function nextImage() {
  const gallery = galleries[currentCategory];
  currentIndex = (currentIndex + 1) % gallery.images.length;
  updateLightbox();
}

function prevImage() {
  const gallery = galleries[currentCategory];
  currentIndex =
    (currentIndex - 1 + gallery.images.length) % gallery.images.length;
  updateLightbox();
}


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  } else if (e.key === "ArrowRight") {
    if (lightboxEl.classList.contains("show")) nextImage();
  } else if (e.key === "ArrowLeft") {
    if (lightboxEl.classList.contains("show")) prevImage();
  }
});

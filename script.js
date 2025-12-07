// ===== SLIDER =====
let slides = document.querySelectorAll('.slide');
let index = 0;

function showSlide() {
  slides.forEach((slide, i) => slide.classList.remove('active'));
  slides[index].classList.add('active');
  index = (index + 1) % slides.length;
}
setInterval(showSlide, 5000);

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(src) {
  lightbox.style.display = 'flex';
  lightboxImg.src = src;
}

function closeLightbox() {
  lightbox.style.display = 'none';
}

// ===== PANIER =====
let cartItems = [];
function addToCart(productName) {
  cartItems.push(productName);
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  cartItems.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    cartList.appendChild(li);
  });
}

// ===== LANGUE =====
const translations = {
  "fr": {
    "nav_home": "Accueil",
    "nav_services": "Services",
    "nav_shop": "Boutique",
    "nav_gallery": "Galerie",
    "nav_contact": "Contact",
    "slider_title": "Bienvenue chez AUTO AURA",
    "slider_text": "Transformez votre véhicule en œuvre d'art",
    "intro_title": "Découvrez nos services exclusifs",
    "intro_text": "Chez AUTO AURA, nous redéfinissons l'expérience automobile avec des personnalisations premium.",
    "contact_title": "Contactez-nous",
    "confirmation_text": "Merci ! Votre message a été envoyé."
  },
  "en": {
    "nav_home": "Home",
    "nav_services": "Services",
    "nav_shop": "Shop",
    "nav_gallery": "Gallery",
    "nav_contact": "Contact",
    "slider_title": "Welcome to AUTO AURA",
    "slider_text": "Transform your vehicle into a work of art",
    "intro_title": "Discover our exclusive services",
    "intro_text": "At AUTO AURA, we redefine the automotive experience with premium customizations.",
    "contact_title": "Contact Us",
    "confirmation_text": "Thank you! Your message has been sent."
  }
};

const langToggle = document.getElementById('lang-toggle');
langToggle.addEventListener('click', () => {
  const current = langToggle.textContent === "EN" ? "en" : "fr";
  const nextLang = current === "en" ? "fr" : "en";
  langToggle.textContent = nextLang.toUpperCase();
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if(translations[nextLang][key]) el.textContent = translations[nextLang][key];
  });
});

// ===== MODE CLAIR / SOMBRE =====
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if(document.body.classList.contains('dark-mode')){
    themeToggle.textContent = "Mode Clair";
  } else {
    themeToggle.textContent = "Mode Sombre";
  }
});

// ===== CHANGEMENT DE COULEUR =====
const colorSelect = document.getElementById('color-select');
colorSelect.addEventListener('change', () => {
  document.documentElement.style.setProperty('--main-color', colorSelect.value);
});



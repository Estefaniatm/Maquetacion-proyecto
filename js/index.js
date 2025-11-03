// Cargar nombre de usuario si está registrado
document.addEventListener('DOMContentLoaded', function() {
  const username = localStorage.getItem('username');
  const userNameElement = document.getElementById('userName');
  
  if (username && userNameElement) {
    userNameElement.textContent = username;
  }

  // Animaciones al hacer scroll
  observeElements();
  
  // Inicializar carrito
  updateCartCount();
});

// menú móvil
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
  navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    
    // Animación del botón hamburguesa
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translateY(10px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// Cerrar menú móvil al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function() {
    if (window.innerWidth <= 768) {
      navMenu.classList.remove('active');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
});

// Búsqueda
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-input');

if (searchBtn) {
  searchBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
      console.log('Buscando:', searchTerm);
      alert(`Buscando: ${searchTerm}`);
      // Aquí irá tu lógica de búsqueda
    }
  });
}

// Enter en búsqueda
if (searchInput) {
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchBtn.click();
    }
  });
}

// Selector de categorías
const categorySelect = document.getElementById('categorias');
if (categorySelect) {
  categorySelect.addEventListener('change', function() {
    const category = this.value;
    if (category) {
      console.log('Categoría seleccionada:', category);
      alert(`Filtrando por: ${category}`);
      // Aquí irá tu lógica de filtrado
    }
  });
}

// Botones de favoritos
document.querySelectorAll('.producto-fav').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    // Toggle estado favorito
    if (this.style.color === 'red') {
      this.style.color = '';
      this.textContent = '❤️';
    } else {
      this.style.color = 'red';
      this.textContent = '💖';
    }
  });
});

// Carrito de compras
const cartBtn = document.querySelector('.cart-btn');
let cartCount = 0;

function updateCartCount() {
  const savedCount = localStorage.getItem('cartCount');
  if (savedCount) {
    cartCount = parseInt(savedCount);
    const countElement = document.querySelector('.cart-count');
    if (countElement) {
      countElement.textContent = cartCount;
    }
  }
}

if (cartBtn) {
  cartBtn.addEventListener('click', function() {
    alert(`Tienes ${cartCount} artículo(s) en tu carrito`);
    // Aquí puedes redirigir a la página del carrito
    // window.location.href = '/carrito.html';
  });
}

// Añadir al carrito (ejemplo)
document.querySelectorAll('.card-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    cartCount++;
    localStorage.setItem('cartCount', cartCount);
    updateCartCount();
    
    // Animación del botón
    this.textContent = '✓ Añadido';
    this.style.background = 'var(--success)';
    this.style.color = 'white';
    
    setTimeout(() => {
      this.textContent = 'Ver más';
      this.style.background = '';
      this.style.color = '';
    }, 2000);
  });
});

// Perfil de usuario
const userProfile = document.getElementById('userProfile');
if (userProfile) {
  userProfile.addEventListener('click', function() {
    const isLoggedIn = localStorage.getItem('userRegistered');
    
    if (isLoggedIn === 'true') {
      const username = localStorage.getItem('username');
      const options = `
        👤 ${username}
        📦 Mis Pedidos
        ❤️ Favoritos
        ⚙️ Configuración
        🚪 Cerrar Sesión
      `;
      
      const choice = confirm('¿Deseas cerrar sesión?');
      if (choice) {
        localStorage.removeItem('userRegistered');
        localStorage.removeItem('username');
        localStorage.removeItem('userEmail');
        localStorage.setItem('cartCount', '0');
        alert('Has cerrado sesión');
        window.location.reload();
      }
    } else {
      window.location.href = '/registro.html';
    }
  });
}

// Animaciones al scroll
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });

  // Observar cards de categorías
  document.querySelectorAll('.category-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // Observar cards de productos
  document.querySelectorAll('.producto-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
}

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar transparente al hacer scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  }
  
  lastScroll = currentScroll;
});
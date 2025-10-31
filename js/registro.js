document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const formData = {
    username: document.getElementById('username').value,
    email: document.getElementById('email').value,
    password: document.getElementById('password').value,
    birthdate: document.getElementById('birthdate').value
  };
  
  console.log('Datos de registro:', formData);
  
  alert('¡Registro exitoso! Bienvenido a Market Community');
});

document.querySelectorAll('input').forEach((input, index) => {
  input.style.animation = `slideUp 0.6s ease-out ${index * 0.1}s both`;
});
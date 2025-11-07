document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
 
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const birthdate = document.getElementById('birthdate').value;
  
  if (!username || !email || !password || !birthdate) {
    alert('Por favor completa todos los campos');
    return;
  }
  
  if (password.length < 8) {
    alert('La contraseña debe tener al menos 8 caracteres');
    return;
  }
  
  const edad = calcularEdad(birthdate);
  if (edad < 13) {
    alert('Debes tener al menos 13 años para registrarte');
    return;
  }
  
  const formData = {
    username: username,
    email: email,
    password: password,
    birthdate: birthdate,
    edad: edad
  };
  
  console.log('Datos de registro:', formData);
  
  localStorage.setItem('userRegistered', 'true');
  localStorage.setItem('username', username);
  localStorage.setItem('userEmail', email);
  
  alert('¡Registro exitoso! Bienvenido a Market Community, ' + username + '!');
  
  window.location.href = '/index.html';
});

// Función para calcular edad
function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  
  return edad;
}

document.querySelectorAll('input').forEach((input, index) => {
  input.style.animation = `slideUp 0.6s ease-out ${index * 0.1}s both`;
});

// Validación en tiempo real de la contraseña
document.getElementById('password').addEventListener('input', function() {
  const password = this.value;
  if (password.length > 0 && password.length < 8) {
    this.style.borderColor = '#f56565';
  } else if (password.length >= 8) {
    this.style.borderColor = '#48bb78';
  }
});
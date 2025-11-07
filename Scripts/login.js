// ===================== INICIO DE SESIÓN =====================
function iniciarSesion() {
  const user = document.getElementById('usuario').value.trim();
  const pass = document.getElementById('contrasena').value.trim();
  const mensaje = document.getElementById('mensaje');

  const encontrado = usuarios.find(u => u.user === user && u.pass === pass);

  if (encontrado) {
    localStorage.setItem("usuarioActivo", JSON.stringify(encontrado));
    mensaje.style.color = "lime";
    mensaje.textContent = `Bienvenido, ${encontrado.rol}`;
    setTimeout(() => window.location.href = "Pages/dashboard.html", 1000);
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "Usuario o contraseña incorrectos";
  }
}

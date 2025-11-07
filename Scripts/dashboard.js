// ===================== MOSTRAR OPCIONES POR ROL =====================
function mostrarOpciones() {
  const userData = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!userData) return window.location.href = "../index.html";
  const rol = userData.rol;
  const permisos = userData.permisos;
  const contenedor = document.getElementById("opciones");

  contenedor.innerHTML = `<h2>Bienvenido ${userData.user} (${rol})</h2>`;
  const botones = [];

  if (rol === "Administrador") botones.push({ texto: "👥 Gestionar Usuarios", destino: "manage_users.html" });
  if (rol === "Dueño") {
    botones.push({ texto: "💡 Gestionar Dispositivos", destino: "manage_devices.html" });
    botones.push({ texto: "🎛️ Controlar Dispositivos", destino: "guest_control.html" });
  }
  if (rol === "Técnico") botones.push({ texto: "🧰 Modo Prueba", destino: "test_mode.html" });
  if (rol === "Invitado") {
    if (permisos.includes("Visualizar Dispositivos")) botones.push({ texto: "👁️ Visualizar Dispositivos", destino: "guest_view.html" });
    if (permisos.includes("Controlar Dispositivos")) botones.push({ texto: "🎛️ Controlar Dispositivos", destino: "guest_control.html" });
  }

  botones.forEach(b => {
    const btn = document.createElement("button");
    btn.textContent = b.texto;
    btn.onclick = () => window.location.href = b.destino;
    contenedor.appendChild(btn);
  });

  const cerrar = document.createElement("button");
  cerrar.textContent = "🚪 Cerrar sesión";
  cerrar.onclick = cerrarSesion;
  contenedor.appendChild(cerrar);
}

function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "../index.html";
}

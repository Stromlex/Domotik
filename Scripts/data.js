// ===================== DATOS BASE =====================
let usuarios = JSON.parse(localStorage.getItem("usuariosDomotik")) || [
  { user: "admin", pass: "1234", rol: "Administrador", permisos: ["Gestionar Usuarios"] },
  { user: "dueno", pass: "1234", rol: "Dueño", permisos: ["Gestionar Dispositivos", "Controlar Dispositivos"] },
  { user: "tecnico", pass: "1234", rol: "Técnico", permisos: ["Modo Prueba"] },
  { user: "invitado", pass: "1234", rol: "Invitado", permisos: ["Visualizar Dispositivos"] }
];

let dispositivos = JSON.parse(localStorage.getItem("dispositivosDomotik")) || [];

// ===================== GUARDAR DATOS =====================
function guardarUsuarios() {
  localStorage.setItem("usuariosDomotik", JSON.stringify(usuarios));
}

function guardarDispositivos() {
  localStorage.setItem("dispositivosDomotik", JSON.stringify(dispositivos));
}

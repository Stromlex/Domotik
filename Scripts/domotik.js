// ===================== DATOS BASE =====================
let usuarios = JSON.parse(localStorage.getItem("usuariosDomotik")) || [
  { user: "admin", pass: "1234", rol: "Administrador", permisos: ["Gestionar Usuarios"] },
  { user: "dueno", pass: "1234", rol: "Dueño", permisos: ["Gestionar Dispositivos", "Controlar Dispositivos"] },
  { user: "tecnico", pass: "1234", rol: "Técnico", permisos: ["Modo Prueba"] },
  { user: "invitado", pass: "1234", rol: "Invitado", permisos: ["Visualizar Dispositivos"] }
];

let dispositivos = JSON.parse(localStorage.getItem("dispositivosDomotik")) || [];

// ===================== UTILIDADES =====================
function notificar(mensaje, tipo = "exito") {
  let alerta = document.createElement("div");
  alerta.className = `alerta ${tipo}`;
  alerta.textContent = mensaje;
  document.body.appendChild(alerta);
  setTimeout(() => alerta.remove(), 2500);
}

// ===================== GUARDAR CAMBIOS =====================
function guardarUsuarios() {
  localStorage.setItem("usuariosDomotik", JSON.stringify(usuarios));
}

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

// ===================== CIERRE DE SESIÓN =====================
function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "../index.html";
}

// ===================== MOSTRAR OPCIONES POR ROL =====================
function mostrarOpciones() {
  const userData = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!userData) {
    window.location.href = "../index.html";
    return;
  }
  
  const rol = userData.rol;
  const permisos = userData.permisos || [];

  console.log("Usuario activo:", userData); // Para debug

  const contenedor = document.getElementById("opciones");
  if (!contenedor) {
    console.error("No se encontró el elemento 'opciones'");
    return;
  }

  contenedor.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px;">
      <h2>Bienvenido <span style="color: #2563eb;">${userData.user}</span></h2>
      <p style="color: #ccc; font-size: 18px;">Rol: <strong>${rol}</strong></p>
    </div>
    <div class="dashboard-buttons">
  `;

  const botones = [];

  // Administrador
  if (rol === "Administrador") {
    botones.push({ 
      texto: "👥 Gestionar Usuarios", 
      destino: "manage_users.html",
      color: "blue" 
    });
  }

  // Dueño
  if (rol === "Dueño") {
    botones.push({ 
      texto: "💡 Gestionar Dispositivos", 
      destino: "manage_devices.html",
      color: "green" 
    });
    botones.push({ 
      texto: "🎛️ Controlar Dispositivos", 
      destino: "guest_control.html",
      color: "purple" 
    });
  }

  // Técnico
  if (rol === "Técnico") {
    botones.push({ 
      texto: "🧰 Modo Prueba", 
      destino: "test_mode.html",
      color: "orange" 
    });
  }

  // Invitado
  if (rol === "Invitado") {
    if (permisos.includes("Visualizar Dispositivos")) {
      botones.push({ 
        texto: "👁️ Visualizar Dispositivos", 
        destino: "guest_view.html",
        color: "blue" 
      });
    }
    if (permisos.includes("Controlar Dispositivos")) {
      botones.push({ 
        texto: "🎛️ Control de Dispositivos", 
        destino: "guest_control.html",
        color: "green" 
      });
    }
  }

  // Mostrar botones
  botones.forEach(b => {
    const btn = document.createElement("button");
    btn.textContent = b.texto;
    btn.className = `btn-dashboard ${b.color}`;
    btn.onclick = () => window.location.href = b.destino;
    contenedor.querySelector('.dashboard-buttons').appendChild(btn);
  });

  // Botón de cerrar sesión
  const cerrar = document.createElement("button");
  cerrar.textContent = "🚪 Cerrar sesión";
  cerrar.className = "btn-dashboard red";
  cerrar.onclick = cerrarSesion;
  contenedor.querySelector('.dashboard-buttons').appendChild(cerrar);

  contenedor.innerHTML += '</div>';
}

// ===================== INICIALIZACIÓN AUTOMÁTICA =====================
document.addEventListener('DOMContentLoaded', function() {
  console.log("Página cargada, verificando usuario...");
  
  // Dashboard
  if (document.getElementById("opciones")) {
    console.log("Inicializando dashboard...");
    mostrarOpciones();
  }
  
  // Gestión de usuarios
  if (document.getElementById("tablaUsuarios")) {
    console.log("Inicializando gestión de usuarios...");
    mostrarUsuarios();
  }
  
  // Gestión de dispositivos
  if (document.getElementById("tablaDispositivos")) {
    console.log("Inicializando gestión de dispositivos...");
    const controlable = window.location.pathname.includes("manage_devices.html") || 
                       window.location.pathname.includes("guest_control.html");
    mostrarDispositivos(controlable);
  }
});

// ====================== GESTIÓN DE USUARIOS ======================
function mostrarUsuarios() {
  const tabla = document.getElementById("tablaUsuarios");
  if (!tabla) return;

  tabla.innerHTML = `
    <tr>
      <th>Usuario</th>
      <th>Rol</th>
      <th>Permisos</th>
      <th>Acciones</th>
    </tr>
  `;

  usuarios.forEach((u, i) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${u.user}</td>
      <td>${u.rol}</td>
      <td>${u.permisos?.join(", ") || "—"}</td>
      <td>
        ${u.rol === "Invitado" ? `<button onclick="editarPermisos(${i})">⚙️ Permisos</button>` : "<span>—</span>"}
        <button onclick="modificarUsuario(${i})">✏️</button>
        <button onclick="eliminarUsuario(${i})">🗑️</button>
      </td>`;
    tabla.appendChild(fila);
  });
}

function agregarUsuario() {
  const nombre = document.getElementById("nuevoUsuario").value.trim();
  const contrasena = document.getElementById("nuevaContrasena").value.trim();
  const rol = document.getElementById("nuevoRol").value;

  if (!nombre || !contrasena || !rol) {
    return notificar("Completa todos los campos", "error");
  }
  
  if (usuarios.some(u => u.user === nombre)) {
    return notificar("⚠️ El usuario ya existe", "error");
  }

  // Agregar el nuevo usuario con permisos por defecto según el rol
  const nuevoUsuario = { 
    user: nombre, 
    pass: contrasena, 
    rol: rol, 
    permisos: [] 
  };

  // Asignar permisos por defecto según el rol
  if (rol === "Invitado") {
    nuevoUsuario.permisos = ["Visualizar Dispositivos"];
  } else if (rol === "Dueño") {
    nuevoUsuario.permisos = ["Gestionar Dispositivos", "Controlar Dispositivos"];
  } else if (rol === "Administrador") {
    nuevoUsuario.permisos = ["Gestionar Usuarios"];
  } else if (rol === "Técnico") {
    nuevoUsuario.permisos = ["Modo Prueba"];
  }

  usuarios.push(nuevoUsuario);
  guardarUsuarios();
  mostrarUsuarios();
  
  // Limpiar formulario
  document.getElementById("nuevoUsuario").value = "";
  document.getElementById("nuevaContrasena").value = "";
  document.getElementById("nuevoRol").value = "";
  
  notificar("✅ Usuario agregado correctamente");
}

function eliminarUsuario(i) {
  if (!confirm(`¿Eliminar usuario ${usuarios[i].user}?`)) return;
  usuarios.splice(i, 1);
  guardarUsuarios();
  mostrarUsuarios();
  notificar("🗑️ Usuario eliminado");
}

function modificarUsuario(i) {
  const u = usuarios[i];
  const nuevoNombre = prompt("Nuevo nombre:", u.user);
  const nuevaContrasena = prompt("Nueva contraseña:", u.pass);
  const nuevoRol = prompt("Nuevo rol:", u.rol);
  if (nuevoNombre && nuevaContrasena && nuevoRol) {
    usuarios[i] = { ...u, user: nuevoNombre, pass: nuevaContrasena, rol: nuevoRol };
    guardarUsuarios();
    mostrarUsuarios();
    notificar("✏️ Usuario modificado correctamente");
  }
}

// =================== PERMISOS DEL INVITADO ===================
function editarPermisos(i) {
  const u = usuarios[i];
  const editor = document.getElementById("permisoEditor");
  if (!editor) {
    console.error("No se encontró el elemento permisoEditor");
    return;
  }
  
  editor.style.display = "flex";
  editor.innerHTML = `
    <div class="modal">
      <h3>Permisos para ${u.user}</h3>
      <label>
        <input type="checkbox" value="Visualizar Dispositivos" 
          ${u.permisos.includes("Visualizar Dispositivos") ? "checked" : ""}> 
        Visualizar Dispositivos
      </label>
      <label>
        <input type="checkbox" value="Controlar Dispositivos" 
          ${u.permisos.includes("Controlar Dispositivos") ? "checked" : ""}> 
        Controlar Dispositivos
      </label>
      <div class="acciones">
        <button onclick="guardarPermisos(${i})">💾 Guardar</button>
        <button onclick="cancelarPermisos()">❌ Cancelar</button>
      </div>
    </div>
  `;
}

function guardarPermisos(i) {
  const checkboxes = document.querySelectorAll("#permisoEditor input[type='checkbox']");
  const permisos = Array.from(checkboxes).filter(chk => chk.checked).map(chk => chk.value);
  usuarios[i].permisos = permisos;
  guardarUsuarios();
  mostrarUsuarios();
  cancelarPermisos();
  notificar("✅ Permisos actualizados correctamente");
}

function cancelarPermisos() {
  const editor = document.getElementById("permisoEditor");
  if (editor) {
    editor.style.display = "none";
    editor.innerHTML = "";
  }
}

// ===================== DISPOSITIVOS =====================
function agregarDispositivo() {
  const nombre = document.getElementById("nombreDispositivo").value.trim();
  const tipo = document.getElementById("tipoDispositivo").value.trim();
  const zona = document.getElementById("zonaDispositivo").value.trim();
  if (!nombre || !tipo || !zona) return notificar("⚠️ Complete todos los campos", "error");
  const nuevo = { nombre, tipo, zona, estado: "Apagado" };
  dispositivos.push(nuevo);
  localStorage.setItem("dispositivosDomotik", JSON.stringify(dispositivos));
  mostrarDispositivos(true);
  notificar("💡 Dispositivo agregado correctamente");
}

function mostrarDispositivos(controlable = false) {
  const tabla = document.getElementById("tablaDispositivos");
  if (!tabla) return;
  tabla.innerHTML = `
    <tr><th>Nombre</th><th>Tipo</th><th>Zona</th><th>Estado</th><th>Acciones</th></tr>`;
  dispositivos.forEach((d, i) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${d.nombre}</td>
      <td>${d.tipo}</td>
      <td>${d.zona}</td>
      <td style="color:${d.estado === "Encendido" ? "lime" : "gray"}">${d.estado}</td>
      <td>
        ${controlable ? `<button onclick="toggleEstado(${i})">${d.estado === "Encendido" ? "Apagar" : "Encender"}</button>` : ""}
        <button onclick="modificarDispositivo(${i})">✏️</button>
        <button onclick="eliminarDispositivo(${i})">🗑️</button>
      </td>`;
    tabla.appendChild(fila);
  });
}

function toggleEstado(i) {
  dispositivos[i].estado = dispositivos[i].estado === "Encendido" ? "Apagado" : "Encendido";
  localStorage.setItem("dispositivosDomotik", JSON.stringify(dispositivos));
  mostrarDispositivos(true);
}

function modificarDispositivo(i) {
  const d = dispositivos[i];
  const nuevoNombre = prompt("Nuevo nombre:", d.nombre);
  const nuevoTipo = prompt("Nuevo tipo:", d.tipo);
  const nuevaZona = prompt("Nueva zona:", d.zona);
  
  if (nuevoNombre && nuevoTipo && nuevaZona) {
    dispositivos[i] = { 
      ...d, 
      nombre: nuevoNombre, 
      tipo: nuevoTipo, 
      zona: nuevaZona 
    };
    localStorage.setItem("dispositivosDomotik", JSON.stringify(dispositivos));
    mostrarDispositivos(true);
    notificar("✏️ Dispositivo modificado correctamente");
  }
}

function eliminarDispositivo(i) {
  if (!confirm(`¿Eliminar dispositivo ${dispositivos[i].nombre}?`)) return;
  dispositivos.splice(i, 1);
  localStorage.setItem("dispositivosDomotik", JSON.stringify(dispositivos));
  mostrarDispositivos(true);
  notificar("🗑️ Dispositivo eliminado");
}

// ===================== INICIALIZACIÓN =====================
// Ejecutar funciones cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
  // Gestión de usuarios
  if (document.getElementById("tablaUsuarios")) {
    mostrarUsuarios();
  }
  
  // Gestión de dispositivos
  if (document.getElementById("tablaDispositivos")) {
    const controlable = window.location.pathname.includes("manage_devices.html") || 
                       window.location.pathname.includes("guest_control.html");
    mostrarDispositivos(controlable);
  }
  
  // Dashboard
  if (document.getElementById("opciones")) {
    mostrarOpciones();
  }
});

// ===================== ESTILOS CSS DINÁMICOS =====================
const estilo = document.createElement("style");
estilo.textContent = `
  .alerta {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: #fff;
    font-weight: bold;
    animation: fadeInOut 2.5s ease-in-out;
    z-index: 1000;
  }
  .alerta.exito { background-color: #16a34a; }
  .alerta.error { background-color: #dc2626; }
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translateY(-10px); }
    10% { opacity: 1; transform: translateY(0); }
    90% { opacity: 1; }
    100% { opacity: 0; transform: translateY(-10px); }
  }

  /* Estilos para el modal de permisos */
  #permisoEditor {
    position: fixed;
    top: 0; left: 0;
    width: 100vw; height: 100vh;
    background: rgba(0,0,0,0.6);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }

  #permisoEditor .modal {
    background: #1e293b;
    color: white;
    padding: 25px 30px;
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    text-align: left;
    width: 320px;
  }

  #permisoEditor h3 {
    text-align: center;
    margin-bottom: 15px;
    color: white;
  }

  #permisoEditor label {
    display: block;
    margin: 12px 0;
    cursor: pointer;
    font-size: 16px;
  }

  #permisoEditor input[type="checkbox"] {
    margin-right: 10px;
    transform: scale(1.2);
  }

  #permisoEditor .acciones {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    gap: 10px;
  }

  #permisoEditor button {
    background: #2563eb;
    border: none;
    color: white;
    border-radius: 8px;
    padding: 10px 16px;
    cursor: pointer;
    transition: 0.2s;
    font-size: 14px;
  }

  #permisoEditor button:hover {
    background: #1d4ed8;
  }
`;
document.head.appendChild(estilo);
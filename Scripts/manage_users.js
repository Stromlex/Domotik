// ===================== GESTIÓN DE USUARIOS =====================
function mostrarUsuarios() {
  const tabla = document.getElementById("tablaUsuarios");
  tabla.innerHTML = `
    <tr><th>Usuario</th><th>Rol</th><th>Permisos</th><th>Acciones</th></tr>
  `;

  usuarios.forEach((u, i) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${u.user}</td>
      <td>${u.rol}</td>
      <td>${u.permisos?.join(", ") || "—"}</td>
      <td>
        ${u.rol === "Invitado" ? `<button onclick="editarPermisos(${i})">⚙️ Permisos</button>` : ""}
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

  if (!nombre || !contrasena || !rol) return notificar("Completa todos los campos", "error");
  if (usuarios.some(u => u.user === nombre)) return notificar("⚠️ El usuario ya existe", "error");

  usuarios.push({ user: nombre, pass: contrasena, rol, permisos: [] });
  guardarUsuarios();
  mostrarUsuarios();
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

// ====== PERMISOS INVITADOS ======
function editarPermisos(i) {
  const u = usuarios[i];
  const editor = document.getElementById("permisoEditor");
  editor.style.display = "flex";
  editor.innerHTML = `
    <div class="modal">
      <h3>Permisos de ${u.user}</h3>
      <label><input type="checkbox" value="Visualizar Dispositivos" ${u.permisos.includes("Visualizar Dispositivos") ? "checked" : ""}> Visualizar Dispositivos</label>
      <label><input type="checkbox" value="Controlar Dispositivos" ${u.permisos.includes("Controlar Dispositivos") ? "checked" : ""}> Controlar Dispositivos</label>
      <div class="acciones">
        <button onclick="guardarPermisos(${i})">💾 Guardar</button>
        <button onclick="cancelarPermisos()">❌ Cancelar</button>
      </div>
    </div>`;
}

function guardarPermisos(i) {
  const checkboxes = document.querySelectorAll("#permisoEditor input[type='checkbox']");
  const permisos = Array.from(checkboxes).filter(chk => chk.checked).map(chk => chk.value);
  usuarios[i].permisos = permisos;
  guardarUsuarios();
  mostrarUsuarios();
  cancelarPermisos();
  notificar("✅ Permisos actualizados");
}

function cancelarPermisos() {
  const editor = document.getElementById("permisoEditor");
  editor.style.display = "none";
  editor.innerHTML = "";
}

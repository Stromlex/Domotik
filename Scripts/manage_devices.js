// ===================== GESTIÓN DE DISPOSITIVOS =====================
function agregarDispositivo() {
  const nombre = document.getElementById("nombreDispositivo").value.trim();
  const tipo = document.getElementById("tipoDispositivo").value.trim();
  const zona = document.getElementById("zonaDispositivo").value.trim();
  if (!nombre || !tipo || !zona) return notificar("⚠️ Complete todos los campos", "error");
  const nuevo = { nombre, tipo, zona, estado: "Apagado" };
  dispositivos.push(nuevo);
  guardarDispositivos();
  mostrarDispositivos(true);
  notificar("💡 Dispositivo agregado correctamente");
}

function mostrarDispositivos(controlable = false) {
  const tabla = document.getElementById("tablaDispositivos");
  if (!tabla) return;
  tabla.innerHTML = `<tr><th>Nombre</th><th>Tipo</th><th>Zona</th><th>Estado</th><th>Acciones</th></tr>`;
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
  guardarDispositivos();
  mostrarDispositivos(true);
}

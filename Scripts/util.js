// ===================== ALERTAS =====================
function notificar(mensaje, tipo = "exito") {
  let alerta = document.createElement("div");
  alerta.className = `alerta ${tipo}`;
  alerta.textContent = mensaje;
  document.body.appendChild(alerta);
  setTimeout(() => alerta.remove(), 2500);
}

// ===================== ESTILO ALERTAS =====================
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
`;
document.head.appendChild(estilo);

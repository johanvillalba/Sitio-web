function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    // La alerta se muestra correctamente al entrar al dashboard
    mostrarAlerta();
  } else {
    document.getElementById("error").innerText = "Credenciales incorrectas";
  }
}

// Lógica de la Alerta
let timerAlerta = null;

function mostrarAlerta() {
  document.getElementById("alerta").classList.remove("hidden");
  clearTimeout(timerAlerta);
  timerAlerta = setTimeout(cerrarAlerta, 4000);
}

function cerrarAlerta() {
  document.getElementById("alerta").classList.add("hidden");
  clearTimeout(timerAlerta);
}

// Lista de tareas
function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;
  const li = document.createElement("li");
  li.textContent = input.value.trim();
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

// Control del Slider y Volumen
function updateValue(val) {
  document.getElementById("value").innerText = val;
  const audio = document.getElementById("audio");
  audio.volume = val / 100;
}

// Activar audio tras interacción inicial segura
document.body.addEventListener("click", () => {
  const audio = document.getElementById("audio");
  if (audio.paused) {
    audio.volume = 0.5; // Volumen inicial al 50%
    audio.play().catch(err => console.log("La reproducción automática fue prevenida por el navegador hasta una interacción más directa."));
  }
}, { once: true });

let colorActual = "linear-gradient(135deg, #667eea, #764ba2)";

// Botón cambiar color
function cambiarColor() {
  colorActual = "linear-gradient(135deg, #ff6a00, #ee0979)";
  document.body.style.background = colorActual;
}

// Modo oscuro
function toggleModo(el) {
  if (el.checked) {
    document.body.style.background = "#111";
  } else {
    document.body.style.background = colorActual;
  }
}
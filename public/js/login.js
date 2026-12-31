// Dirección que valida el acceso por POST (campos: correo y contrasena), por ejemplo "api/login.php".
// Debe responder 200 si los datos son correctos y 401 si no lo son.
// Mientras esté vacía, la pantalla valida los campos pero no inicia sesión.
const URL_LOGIN = "";
const URL_INICIO = "adm/registro/";

const $ = (id) => document.getElementById(id);
const form = $("login");

function avisar(tipo, texto) {
  $("aviso").className = `alert mb-0 alert-${tipo}`;
  $("aviso").textContent = texto;
}

function mostrarContrasena(visible) {
  $("contrasena").type = visible ? "text" : "password";
  $("ver").textContent = visible ? "Ocultar" : "Mostrar";
  $("ver").setAttribute("aria-label", visible ? "Ocultar contraseña" : "Mostrar contraseña");
}
$("ver").addEventListener("click", () => mostrarContrasena($("contrasena").type === "password"));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  $("aviso").classList.add("d-none");
  $("correo").value = $("correo").value.trim();
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    form.querySelector("input:invalid").focus();
    return;
  }
  if (!URL_LOGIN) {
    avisar("warning", "Todavía no se puede iniciar sesión: falta indicar la dirección de acceso en URL_LOGIN.");
    return;
  }

  mostrarContrasena(false);
  const boton = $("entrar");
  boton.disabled = true;
  boton.textContent = "Entrando…";
  try {
    const r = await fetch(URL_LOGIN, { method: "POST", body: new FormData(form) });
    if (r.ok) {
      location.href = URL_INICIO;
      return;
    }
    if (r.status !== 401) throw new Error(r.status);
    form.classList.remove("was-validated");
    $("contrasena").value = "";
    $("contrasena").focus();
    avisar("danger", "El correo o la contraseña no son correctos.");
  } catch {
    avisar("danger", "No se pudo iniciar sesión. Revisa la conexión e inténtalo de nuevo.");
  }
  boton.disabled = false;
  boton.textContent = "Entrar";
});

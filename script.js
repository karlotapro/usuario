function validarLogin() {
  let usuario = document.getElementById("usuario").value;
  let contrasena = document.getElementById("contrasena").value;
  let mensaje = document.getElementById("mensaje");

  let usuarioCorrecto = "Karlitapresidenta";
  let contrasenaCorrecta = "211208";

  if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
    window.location.href = "hola.html";
    return false;
  } else {
    mensaje.innerText = "Usuario o contraseña incorrectos";
    return false; // Evita que se envíe el formulario
  }
}

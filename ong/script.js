function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const message = document.getElementById("message");

  // exemplo de usuário fixo
  const userValido = "admin";
  const senhaValida = "1234";

  if (user === userValido && pass === senhaValida) {
    message.style.color = "green";
    message.textContent = "Login bem-sucedido!";
    // redirecionar para outra página
    setTimeout(() => window.location.href = "dashboard.html", 1000);
  } else {
    message.textContent = "Usuário ou senha incorretos!";
  }
}
    

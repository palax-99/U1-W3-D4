function aggiungiTask() {
  let input = document.getElementById("taskInput");
  let testo = input.value;

  if (testo === "") {
    return;
  }

  let lista = document.getElementById("lista");
  let nuovo = document.createElement("li");

  nuovo.textContent = testo;

  nuovo.onclick = function () {
    nuovo.classList.toggle("completato");
  };

  let btn = document.createElement("button");
  btn.textContent = "X";
  btn.className = "bottone-elimina";

  btn.onclick = function () {
    lista.removeChild(nuovo);
  };

  nuovo.appendChild(btn);
  lista.appendChild(nuovo);
  input.value = "";
}

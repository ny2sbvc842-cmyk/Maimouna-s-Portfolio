// Mon portfolio : le JavaScript

// Changer de langue : le site s'ouvre en anglais (EN)
document.getElementById("btn-fr").onclick = function () {
  document.body.classList.add("francais");
};

document.getElementById("btn-en").onclick = function () {
  document.body.classList.remove("francais");
};

// Ouvrir et fermer le menu ☰
document.getElementById("burger").onclick = function () {
  document.getElementById("menu").classList.toggle("ouvert");
};

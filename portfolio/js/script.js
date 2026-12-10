// Mon portfolio : le JavaScript

// Changer de langue : FR ou EN
document.getElementById("btn-en").onclick = function () {
  document.body.classList.add("anglais");
};

document.getElementById("btn-fr").onclick = function () {
  document.body.classList.remove("anglais");
};

// Ouvrir et fermer le menu ☰
document.getElementById("burger").onclick = function () {
  document.getElementById("menu").classList.toggle("ouvert");
};

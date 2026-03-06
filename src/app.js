import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";
// botton y temporizador
const button = document.getElementById("buttonCard");
const buttonJk = document.getElementById("buttonJoker");
let temporizador = null;
let jokers = 0;
const example = document.getElementById("example")
example.innerHTML = jokers
function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

function generateCard() {
  //write your code here
  // numero, palo numero de carta, palo de carta
  const cardNumber = ["A", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const suitOfCards = ["Diamonds", "Spades", "Hearts", "Clubs", "Joker"];
  const randomCardNumber = Math.floor(Math.random() * cardNumber.length);
  const randomSuitNumber = Math.floor(Math.random() * suitOfCards.length);
  const selectedNumber = cardNumber[randomCardNumber];
  const finalSuit = suitOfCards[randomSuitNumber];
  // mostrar el nuemero y el simbolo en el html
  if (finalSuit != 'Joker') {
    document.getElementById('cardContent').innerHTML = selectedNumber;
    document.getElementById('Card').className = "";
    document.getElementById('Card').classList.add("card");
    document.getElementById('Card').classList.add(getSuitClass(finalSuit));
  }
  else {
    document.getElementById('cardContent').innerHTML = "";
    document.getElementById('Card').classList.add(getSuitClass(finalSuit));
    jokers += 1
  }
  if (jokers % 2 === 0) {
    document.getElementById("cardContent").style.color = randomRGB();
  } else {
    document.getElementById("cardContent").style.color = "black";
  }
}
// funcion del after y before
function getSuitClass(suitOfCards) {
  switch (suitOfCards) {
    case "Clubs": return "suit-clubs";
    case "Hearts": return "suit-hearts";
    case "Diamonds": return "suit-diamonds";
    case "Spades": return "suit-spades";
    case "Joker": return "suit-joker";
  }
}
// Iniciar temporizador automático
function startAutoChange(seconds = 10) {
  if (temporizador) clearInterval(temporizador);           // evita duplicados
  temporizador = setInterval(generateCard, seconds * 1000);
}
// al recargar la pagina y ademas empieza el auto refresh de cartas
window.onload = function () {
  generateCard();
  startAutoChange(10);
  document.getElementById("cardContent").style.color = "black"; // empieza en negro
};
// click y cambia
button.addEventListener("click", function () {
  generateCard();
});
buttonJk.addEventListener("click", function () {
    document.getElementById('cardContent').innerHTML = "";
    document.getElementById('Card').className = "card";
    document.getElementById('Card').classList.add(getSuitClass("Joker"));

    jokers++;
    example.innerHTML = jokers;

    document.getElementById("cardContent").style.color = 
        (jokers % 2 === 0) ? randomRGB() : "black";
});
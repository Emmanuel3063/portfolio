alert('hello');
console.log('hello op console');
const knop = document.getElementById("cookie-accepteren");
const melding = document.getElementById("cookie-melding");

// Controleren of cookies al geaccepteerd zijn
if (localStorage.getItem("cookies") === "geaccepteerd") {
    melding.style.display = "none";
}

knop.addEventListener("click", function () {
    localStorage.setItem("cookies", "geaccepteerd");

    melding.style.display = "none";

    console.log("Cookies zijn opgeslagen!");
});

const themaKnop = document.getElementById("thema-knop");
document.body.classList.add("dark-mode");
themaKnop.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});
let loopvariable = 60;

while (loopvariable  >=0 ){
  console.log(loopvariable);
  loopvariable -= 1;
} 

let teller = 0;

let interval = setInterval(function() {
    document.getElementById("countdown").innerHTML = teller;

    teller++;

    if (teller > 60) {
        clearInterval(interval);
    }
}, 1000);
let jarig = new Date(2027, 5, 14);
let nu = new Date();

let verschil = jarig - nu;

console.log(verschil);
let dagen = Math.ceil(verschil / (1000 * 60 * 60 * 24));

console.log("Je bent over " + dagen + " dagen jarig!");


function updateCountdown() {

    const vandaag = new Date();

    let verjaardag = new Date(

        vandaag.getFullYear(), 5, 14

    );

    if (vandaag >= verjaardag) {

        verjaardag.setFullYear(verjaardag.getFullYear() + 1);

    }

    const verschil = verjaardag - vandaag;

    const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));

    const uren = Math.floor((verschil / (1000 * 60 * 60)) % 24);

    const minuten = Math.floor((verschil / (1000 * 60)) % 60);

    const seconden = Math.floor((verschil / 1000) % 60);

    document.getElementById("countdown").innerHTML =

        `${dagen}d ${uren}h ${minuten}m ${seconden}s`;

}

updateCountdown();

setInterval(updateCountdown, 1000);
 
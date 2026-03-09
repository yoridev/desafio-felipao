//Desafio feito com Switch Case

let xpTotal = 900; // Mudar o numero de XP
let heroi = "Nohyia"
let titulo = ""

switch (true) {
  case xpTotal < 1000:
    titulo = "Ferro"
    break;
  case xpTotal >= 1001 && xpTotal <= 2000:
    titulo = "Bronze"
    break;
  case xpTotal >= 2001 && xpTotal <= 5000:
    titulo = "Prata"
    break;
  case xpTotal >= 5001 && xpTotal <= 7000:
    titulo = "Ouro"
    break;
  case xpTotal >= 7001 && xpTotal <= 8000:
    titulo = "Platina"
    break;
  case xpTotal >= 8001 && xpTotal <= 9000:
    titulo = "Ascendente"
    break;
  case xpTotal >= 9001 && xpTotal <= 10000:
    titulo = "Imortal"
    break;
  case xpTotal >= 10001:
    titulo = "Radiante"
    break;
}

console.log("O herói de nome " + heroi, "está no nível de " + titulo);



// Se XP for menor do que 1.000 = Ferro
// Se XP for entre 1.001 e 2.000 = Bronze
// Se XP for entre 2.001 e 5.000 = Prata
// Se XP for entre 5.001 e 7.000 = Ouro
// Se XP for entre 7.001 e 8.000 = Platina
// Se XP for entre 8.001 e 9.000 = Ascendente
// Se XP for entre 9.001 e 10.000= Imortal
// Se XP for maior ou igual a 10.001 = Radiante
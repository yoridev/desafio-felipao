let heroi = "Nohyia"
let xpTotal = 9500
let titulo = ""

if (xpTotal < 1000){
    titulo = "Ferro"
}else if(xpTotal >= 1001 && xpTotal <= 2000){
    titulo = "Bronze"
}else if(xpTotal >= 2001 && xpTotal <= 5000){
    titulo = "Prata"
}else if(xpTotal >= 5001 && xpTotal <= 7000){
    titulo = "Ouro"
}else if(xpTotal >= 7001 && xpTotal <= 8000){
    titulo = "Platina"
}else if(xpTotal >= 8001 && xpTotal <= 9000){
    titulo = "Ascendente"
}else if(xpTotal >= 9001 && xpTotal <= 10000){
    titulo = "Imortal"
}else if(xpTotal >= 10001){
    titulo = "Radiante"
}

console.log("O herói de nome " + heroi + " está no nível de " + titulo);
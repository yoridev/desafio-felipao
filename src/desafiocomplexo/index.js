let herois = [
    {nomeHeroi: "Sariel", xpHeroi: 50000, titulo: ""},
    {nomeHeroi: "Lia", xpHeroi: 3000, titulo: ""},
    {nomeHeroi: "Nohyia", xpHeroi: 4269, titulo: ""}
]

for (let count = 0; count < herois.length; count++) {
    switch (true) {
        case herois[count].xpHeroi < 1000:
            herois[count].titulo = "Ferro"
            break;
        case herois[count].xpHeroi >= 1001 && herois[count].xpHeroi <= 2000:
            herois[count].titulo = "Bronze"
            break;
        case herois[count].xpHeroi >= 2001 && herois[count].xpHeroi <= 5000:
            herois[count].titulo = "Prata"
            break;
        case herois[count].xpHeroi >= 5001 && herois[count].xpHeroi <= 7000:
            herois[count].titulo = "Ouro"
            break;
        case herois[count].xpHeroi >= 7001 && herois[count].xpHeroi <= 8000:
            herois[count].titulo = "Platina"
            break;
        case herois[count].xpHeroi >= 8001 && herois[count].xpHeroi <= 9000:
            herois[count].titulo = "Ascendente"
            break;
        case herois[count].xpHeroi >= 9001 && herois[count].xpHeroi <= 10000:
            herois[count].titulo = "Imortal"
            break;
        case herois[count].xpHeroi >= 10001:
            herois[count].titulo = "Radiante"
            break;
    }

    console.log("Nome do herói é " + herois[count].nomeHeroi + " e seu XP total é " + herois[count].xpHeroi + " e seu título é " + herois[count].titulo)

}
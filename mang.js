const mängijad = [
  { nimi: "Mari", skoor: 0, valmis: false },
  { nimi: "Jüri", skoor: 0, valmis: false },
];

let lõpetanud = 0;

while (lõpetanud < mängijad.length) {
  console.log("\nKes mängib?");
  mängijad.forEach((mängija, indeks) => {
    if (!mängija.valmis) {
      console.log(`${indeks + 1}. ${mängija.nimi}`);
    }
  });

  console.write("Vali mängija numbri järgi: ");

  let valitudMängija;
  for await (const rida of console) {
    const valik = Number(rida.trim());
    valitudMängija = mängijad[valik - 1];

    if (
      valitudMängija &&
      !valitudMängija.valmis
    ) {
      break;
    }

    console.write("Vali nimekirjast mängija number: ");
  }

  const number = Math.floor(Math.random() * 10) + 1;
  console.log(`\n${valitudMängija.nimi}, arva ära arv vahemikus 1–10!`);
  console.write("Sinu arvamus: ");

  for await (const rida of console) {
    const arvamus = Number(rida.trim());

    if (!Number.isInteger(arvamus) || arvamus < 1 || arvamus > 10) {
      console.write("Sisesta täisarv vahemikus 1–10: ");
      continue;
    }

    if (arvamus === number) {
      valitudMängija.skoor++;
      valitudMängija.valmis = true;
      lõpetanud++;

      console.log(`Õige! ${valitudMängija.nimi} saab 1 punkti juurde.`);
      break;
    } else {
      valitudMängija.skoor--;
      console.log(`Vale! ${valitudMängija.nimi} skoor on nüüd ${valitudMängija.skoor}.`);
      console.write("Proovi uuesti: ");
    }
  }
}

console.log("\nMäng läbi! Lõppskoorid:");
for (const mängija of mängijad) {
  console.log(`${mängija.nimi}: ${mängija.skoor} punkti`);
}
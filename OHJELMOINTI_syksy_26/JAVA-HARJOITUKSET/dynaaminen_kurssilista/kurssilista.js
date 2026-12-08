const taulukko = [
    {nimi: "Talousmatematiikka",
    taso: "peruskurssi",
    kesto: 5 + " viikkoa",
    aktiivisuus: true},

    {nimi: "Talousmatematiikan jatkokurssi",
    taso: "syventävä kurssi",
    kesto: 5 + " viikkoa",
    aktiivisuus: false},

    {nimi: "Fysiikan perusteet",
    taso: "peruskurssi",
    kesto: 6 + " viikkoa",
    aktiivisuus: false},

    {nimi: "Fysiikan jatkokurssi",
    taso: "syventävä kurssi",
    kesto: 6 + " viikkoa",
    aktiivisuus: true},

    {nimi: "Filosofian perusteet",
    taso: "peruskurssi",
    kesto: 12 + " viikkoa",
    aktiivisuus: true},

    {nimi: "Yhteiskuntafilosofian perusteet",
    taso: "peruskurssi",
    kesto: 5 + " viikkoa",
    aktiivisuus: false}
];

const kurssiNimet = taulukko.map (kurssi => kurssi.nimi);
const kurssiTaso = taulukko.map (kurssi => kurssi.taso);
const kurssiKesto = taulukko.map (kurssi => kurssi.kesto);
const kurssiAktiivisuus = taulukko.map (kurssi => kurssi.aktiivisuus);

console.log(kurssiNimet, kurssiTaso, kurssiKesto, kurssiAktiivisuus);

const kurssiA = taulukko[0];
const kurssiB = taulukko[1];
const kurssiC = taulukko[2];
const kurssiD = taulukko[3];
const kurssiE = taulukko[4];
const kurssiF = taulukko[5];

console.log(kurssiA, kurssiB, kurssiC, kurssiD, kurssiE, kurssiF);

const esittelyTeksti = document.createElement("p");
esittelyTeksti.textContent = "Tarjolla olevat kurssit: " + kurssiNimet.join(", ") + ".";

const artikkeliYksi = document.createElement("article");
artikkeliYksi.textContent = kurssiA.nimi + ": " + kurssiA.taso + ". Kesto: " +  kurssiA.kesto + ".";

const artikkeliKaksi = document.createElement("article");
artikkeliKaksi.textContent = kurssiB.nimi + ": " + kurssiB.taso + ". Kesto: " +  kurssiB.kesto + ".";

const artikkeliKolme = document.createElement("article");
artikkeliKolme.textContent = kurssiC.nimi + ": " + kurssiC.taso + ". Kesto: " +  kurssiC.kesto + ".";

const artikkeliNeljä = document.createElement("article");
artikkeliNeljä.textContent = kurssiD.nimi + ": " + kurssiD.taso + ". Kesto: " +  kurssiD.kesto + ".";

const artikkeliViisi = document.createElement("article");
artikkeliViisi.textContent = kurssiE.nimi + ": " + kurssiE.taso + ". Kesto: " +  kurssiE.kesto + ".";

const artikkeliKuusi = document.createElement("article");
artikkeliKuusi.textContent = kurssiF.nimi + ": " + kurssiF.taso + ". Kesto: " +  kurssiF.kesto + ".";

const kurssiInfo = document.querySelector("h1");
const kurssiLista = document.querySelectorAll(".card");
const varausNappi = document.querySelectorAll(".painike");

kurssiInfo.append(esittelyTeksti);
kurssiLista[0].append(artikkeliYksi);
kurssiLista[1].append(artikkeliKaksi);
kurssiLista[2].append(artikkeliKolme);
kurssiLista[3].append(artikkeliNeljä);
kurssiLista[4].append(artikkeliViisi);
kurssiLista[5].append(artikkeliKuusi);


let i = 0;

for (const kurssi of taulukko) {
    if (kurssi.aktiivisuus === true) {
        varausNappi[i].textContent = "Varaa kurssi";
        varausNappi[i].classList.add("active");
        kurssiLista[i].classList.add("active");
    } else {
        varausNappi[i].textContent = "Kurssi ei ole aktiivinen";
        varausNappi[i].classList.add("inactive");
        kurssiLista[i].classList.add("inactive");
    }
    i = i + 1;
}
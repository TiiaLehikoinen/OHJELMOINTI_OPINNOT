const kurssit = [
    {id: 1,
    nimi: "Talousmatematiikka",
    taso: "peruskurssi",
    kesto: 5,
    hinta: 100, 
    aktiivisuus: true},

    {id: 2,
    nimi: "Talousmatematiikan jatkokurssi",
    taso: "syventävä kurssi",
    kesto: 5,
    hinta: 150,
    aktiivisuus: false},

    {id: 3,
    nimi: "Fysiikan perusteet",
    taso: "peruskurssi",
    kesto: 6,
    hinta: 120,
    aktiivisuus: true},

    {id: 4,
    nimi: "Fysiikan jatkokurssi",
    taso: "syventävä kurssi",
    kesto: 6,
    hinta: 170,
    aktiivisuus: false},

    {id: 5,
    nimi: "Filosofian perusteet",
    taso: "peruskurssi",
    kesto: 12,
    hinta: 200,
    aktiivisuus: true},

    {id: 6,
    nimi: "Yhteiskuntafilosofian perusteet",
    taso: "peruskurssi",
    kesto: 5,
    hinta: 100,
    aktiivisuus: false}
];

/*kurssit.push(
    {id: 7,
    nimi: "Uusi kurssi",
    taso: "peruskurssi",
    kesto: 5,
    hinta: 100,
    aktiivisuus: true}
);*/ //TOIMII

const kurssiLista = document.querySelector("#grid-container");

for(const kurssi of kurssit) {
    const artikkeli = document.createElement("article");
        kurssiLista.append(artikkeli);
        artikkeli.dataset.courseId = kurssi.id; //Tarkoittaa HTML:ssä data-course-id
        console.log(artikkeli.dataset.courseId);
    const kurssiNimi = document.createElement("h2");
        kurssiNimi.textContent = kurssi.nimi;
    const kurssiAihe = document.createElement("p");
        kurssiAihe.textContent = kurssi.taso + ". Kesto: " + kurssi.kesto + " viikkoa. Hinta: " + kurssi.hinta + " €.";
    artikkeli.append(kurssiNimi);
    artikkeli.append(kurssiAihe);

    const varausNappi = document.createElement("button");
        if(kurssi.aktiivisuus === true) {
            varausNappi.classList.add("active")
            varausNappi.textContent = "Varaa kurssi";
        } else {
            varausNappi.classList.add("inactive")
            varausNappi.textContent = "Kurssi ei ole aktiivinen";
        }
    artikkeli.append(varausNappi);
};


//VANHA YRITYS
/*let i = 0;

for (const kurssi of kurssit) {
    if (kurssi.aktiivisuus === true) {
        varausNappi[i].textContent = "Varaa kurssi";
        varausNappi[i].classList.add("active");
        kurssiLista[i].classList.add("active");
    } else {
        varausNappi[i].textContent = "Kurssi ei ole aktiivinen";
        varausNappi[i].classList.add("inactive");
        kurssiLista[i].classList.add("inactive");
    }
    i = i + 1;*/

/*const kurssiNimet = taulukko.map (kurssi => kurssi.nimi);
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
}*/
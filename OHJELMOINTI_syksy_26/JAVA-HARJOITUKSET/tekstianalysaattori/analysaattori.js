// Muuttujat
    const analysoitavaTeksti = document.querySelector("#analysoitava-teksti");
    const analyysiNappi = document.querySelector("#analyysi-nappi");

    const merkkienMaara = document.querySelector("#merkkien-maara");
    const sanojenMaara = document.querySelector("#sanojen-maara");
    const loytyykoSana = document.querySelector("#loytyyko-sana");
    const upperCased = document.querySelector("#upper-case");
    const lowerCased = document.querySelector("#lower-case");
    const ensimmaisetMerkit = document.querySelector("#ensimmaiset-merkit");

//URL slug
    const urlOtsikko = 'Tämä on yksinkertainen tekstianalysaatio harjoitus';
    const slug = urlOtsikko.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, "-");
    console.log(`URL slug: ${slug}`);


//Kuuntelijat
    analyysiNappi.disabled = true;
    let kayttajaHavaittu = false;

    analysoitavaTeksti.addEventListener('input', () => {
        kayttajaHavaittu = true;
        analyysiNappi.disabled = false; 
        console.log('Käyttäjä havaittu testikentässä!');
    }); 

    analyysiNappi.addEventListener('click', () => {
        if(kayttajaHavaittu === true) { 

            const tulos = siivottuTeksti();
        
                if(tulos === undefined) {
                    return;
                }

            const tekstiVersioYksi = tulos.tasatutValilyonnit;
            //const tekstiVersioKaksi = tulos.ilmanMerkkeja;

            const analyysinTulos = analyysi(tulos);

            //Käyttäjälle
            merkkienMaara.textContent = tekstiVersioYksi.length;
            sanojenMaara.textContent = tulos.taulukkoSanoista.length;
            loytyykoSana.textContent = `${analyysinTulos.viesti} ${analyysinTulos.lista} ${analyysinTulos.esiintyminen}`;
            upperCased.textContent = tekstiVersioYksi.toUpperCase();
            lowerCased.textContent = tekstiVersioYksi.toLowerCase();
            ensimmaisetMerkit.textContent = analyysinTulos.merkkienMaara;
        }
    });


//Syötteen haku
    function haetaanSyote () {
        const teksti = analysoitavaTeksti.value;

        if(teksti.trim().length === 0) { 
            alert('Syötä analysoitava teksti!');
            return; 
        }
        else { 
            console.log('Analyysi aloitettu!');
            return teksti;
        }
    };

    
//Syötteen siivous
    const siivottuTeksti = function siivotaan () {
        const syote = haetaanSyote();

            if(syote === undefined) {
                return;
            }

            const siivottuTekstiValilyonnit = function poistetaanValilyonnit () {
                const valilyonnitTasattu = syote.trim().replace(/\s+/g, " ");
                console.log(`Välilyönnit käsitelty: ${valilyonnitTasattu}`);  
                return valilyonnitTasattu;
            };
            const siivottuTekstiMerkit = function poistetaanMerkit () {
                const tekstiIlmanValilyontejaTaiMerkkeja = syote.replace(/[.,!?;:]/g, ' ').trim(); //.replace(haettava, korvaava); Metodien ketjuttaminen
                console.log(`Merkit poistettu: ${tekstiIlmanValilyontejaTaiMerkkeja}`);
                return tekstiIlmanValilyontejaTaiMerkkeja;
            };

            const tasatutValilyonnit = siivottuTekstiValilyonnit();
            const ilmanMerkkeja = siivottuTekstiMerkit();
            const taulukkoSanoista = ilmanMerkkeja.toLowerCase().split(/\s+/).filter(sana => sana.length > 0);
                console.log(`Taulukko sanoista -- Sanojen määrä: ${taulukkoSanoista.length} ja sisältö: ${taulukkoSanoista}`); 

        return { // Objektin palauttaminen.
            tasatutValilyonnit: tasatutValilyonnit,
            ilmanMerkkeja: ilmanMerkkeja,
            taulukkoSanoista: taulukkoSanoista
        } 
    };
    

//Sanojen esiintyminen ja analyysi
    const analyysi = function analysoidaan (syote) { // syote = tulos, joka on objektina palautettu siivottuTeksti() funktiosta.
        
        //Mainitut sanat
            const haettavatSanat = ['onnellinen', 'surullinen', 'tyytyväinen', 'ärtynyt', 'neutraali'];
            const loytyneetSanat = [];

            for (const sana of syote.taulukkoSanoista) {
                if (haettavatSanat.includes(sana)) { // Huomaamaton haku kun includes:in tarkkuus kirjainkoossa ohitetaan .toLowerCase tai .toUpperCase
                    loytyneetSanat.push(sana);
                    console.log(`Osuma: ${sana}`);    
                } 
                else {
                console.log(`Ei osumaa: ${sana}`);
                }
            } 

        //Ensimmäiset 20 merkkiä
            const merkit = syote.tasatutValilyonnit.slice(0, 20);

        //Sanojen esiintymismäärä
            const sana = 'Onnellinen';
            const loytyneetSanatMaara = [];

            for(const haettavaSana of syote.taulukkoSanoista) {
                if(haettavaSana.toLowerCase() === sana.toLowerCase()) {
                    loytyneetSanatMaara.push(haettavaSana);
                }
            };

            if(loytyneetSanatMaara.length === 0) {
                console.log(`Etsittävää sanaa: ${sana} ei löytynyt`);
            } else {
                console.log(`${sana} on haettu ja löytynyt!`);
            }
            
            let summa = 0;
            for(let i = 0; i <= loytyneetSanatMaara.length -1; i = i + 1) {
                summa += 1;
            };
            console.log(`Onnelisuus mainittiin: ${summa} kertaa!`);

        return {
            loytyneetSanat: loytyneetSanat.length > 0,
            mainitutSanat: loytyneetSanat, 
            viesti: loytyneetSanat.length > 0 ? `Mainitsit etsityn sanan/sanat!` : `Et maininnut etsittyä sanaa!`, 
            lista: loytyneetSanat.length > 0 ? `Mainitut sanat: ${loytyneetSanat.join(', ')}.` : `---`,
            esiintyminen: loytyneetSanat.length > 0 ? `Mainittuja sanoja oli tekstissä yhteensä: ${loytyneetSanat.length}.` : ``,
            merkkienMaara: syote.tasatutValilyonnit.length > 20 ? `${merkit}...` : `${merkit}`
        }; 
    };




// Script

const spielKreuzBtn = document.getElementById("spielKreuzBtn");
const spielPikBtn = document.getElementById("spielPikBtn");
const spielHerzBtn = document.getElementById("spielHerzBtn");
const spielKaroBtn = document.getElementById("spielKaroBtn");
const spielNullBtn = document.getElementById("spielNullBtn");
const spielGrandBtn = document.getElementById("spielGrandBtn");

const bubeKreuzBtn = document.getElementById("bubeKreuzBtn");
const bubePikBtn = document.getElementById("bubePikBtn");
const bubeHerzBtn = document.getElementById("bubeHerzBtn");
const bubeKaroBtn = document.getElementById("bubeKaroBtn");

const handBtn = document.getElementById("handBtn");
const schneiderBtn = document.getElementById("schneiderBtn");

const nullHandBtn = document.getElementById("nullHandBtn");
const nullOuvertBtn = document.getElementById("nullOuvertBtn");

const optionenNull = document.getElementById("optionenNull");
const optionenNormal = document.getElementById("optionenNormal");

const berechnenBtn = document.getElementById("berechnenBtn");

// Überprüft, ob Optionen für Null oder Nicht-Null angezeigt werden
function checkNull(){

    // Nur für das Zurücksetzen bei neuer Berechnung
    document.getElementById("ergebnisText").textContent = "";
    optionenNull.style.display = "none";
    optionenNormal.style.display = "none";

    // Eigentliche Überprüfung
    if(spielNullBtn.checked){
        optionenNull.style.display = "block";
    }else if(spielKreuzBtn.checked || spielPikBtn.checked || spielHerzBtn.checked || spielKaroBtn.checked || spielNullBtn.checked || spielGrandBtn.checked){
        optionenNormal.style.display = "block";
    }

}

// Überprüft, ob und welches Spiel ausgewählt wurde
const eventListener = document.querySelectorAll('input[name="spiel"]');
eventListener.forEach(radio => {
    radio.addEventListener('change', checkNull);});
checkNull();

// Berechnet den Grundwert (außer Null)
function grundwertBerechnen() {

    let grundwert = -1

    if(spielGrandBtn.checked){
        grundwert = 24;
    }
    if(spielKreuzBtn.checked){
        grundwert = 12;
    }
    if(spielPikBtn.checked){
        grundwert = 11;
    }
    if(spielHerzBtn.checked){
        grundwert = 10;
    }
    if(spielKaroBtn.checked){
        grundwert = 9;
    }

    return grundwert;

}

// Berechnet die Spitzen, also mit oder ohne wie viel Buben
function spitzenBerechnen() {

    if(bubeKreuzBtn.checked){
        if(bubePikBtn.checked){
            if(bubeHerzBtn.checked){
                if(bubeKaroBtn.checked){
                    return 4;
                }else{
                    return 3;
                }
            }else{
                return 2;
            }
        }else {
            return 1;
        }
    }else{
        if(bubePikBtn.checked){
            return 1;
        }else if(bubeHerzBtn.checked){
            return 2;
        }else if(bubeKaroBtn.checked){
            return 3;
        }else {
            return 4;
        }
    }

}

// Berechnet die Gewinnstufe (normal 1)
function gewinnstufeBerechnen() {

    let gewinnstufe = 1;

    if(handBtn.checked){
        gewinnstufe++;
    }

    if(schneiderBtn.checked){
        gewinnstufe++;
    }

    return gewinnstufe;
}

// Berechnet den Reizwert für Null
function reizwertNullBerechnen() {

    let reizwert = 23;

    if(nullHandBtn.checked && nullOuvertBtn.checked){
        reizwert = 59;
    }else if(nullHandBtn.checked){
        reizwert = 35;
    }else if(nullOuvertBtn.checked){
        reizwert = 46;
    }

    return reizwert;

}

// Berechnet den Reizwert mit Formel (Spitzen + Gewinnstufe) * Grundwert
berechnenBtn.onclick = function(){

    if(spielNullBtn.checked){

        let ergebnis = reizwertNullBerechnen();
        document.getElementById("ergebnisText").textContent = String(ergebnis);

    }else{

        let spitzen = spitzenBerechnen();
        let gewinnstufe = gewinnstufeBerechnen();
        let grundwert = grundwertBerechnen();

        let ergebnis = (spitzen + gewinnstufe) * grundwert;

        if(ergebnis < 0){
            document.getElementById("ergebnisText").textContent = "-";
        }else{
            document.getElementById("ergebnisText").textContent = String(ergebnis);
        }

    }

}
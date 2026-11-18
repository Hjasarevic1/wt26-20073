function dodajDva(broj) {
    return broj + 2;
}

function jednom(callback) {
    let pozvano = false;
    let prviRezultat;
    return function (...argumenti) {
        if (!pozvano) {
            pozvano = true;
            prviRezultat = callback(...argumenti);
        }
        return prviRezultat;
    };
}

const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));    // treba ispisati 6
console.log(jednomFunkcija(10));   // treba ispisati 6
console.log(jednomFunkcija(9001)); // treba ispisati 6
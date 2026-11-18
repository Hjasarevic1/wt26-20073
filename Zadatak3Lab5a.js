function kreirajResurs(pocetnaKolicina) {
    if (typeof pocetnaKolicina !== "number" || isNaN(pocetnaKolicina) || pocetnaKolicina < 0) {
        throw new Error("Početna količina resursa mora biti nenegativan broj.");
    }
    let raspolozivo = pocetnaKolicina;
    return {
        potrosi: function (kolicina) {
            if (typeof kolicina !== "number" || isNaN(kolicina) || kolicina < 0 || kolicina > raspolozivo) {
                return false;
            }
            raspolozivo -= kolicina;
            return true;
        },
        preostalo: function () {
            return raspolozivo;
        }
    };
}
const minuteTP = kreirajResurs(120);
const minuteORM = kreirajResurs(90);

console.log("Ispit iz TP traje:", minuteTP.preostalo());
console.log("Ispit iz ORM traje:", minuteORM.preostalo());

console.log("Potrosili ste vrijeme zaTP: ", minuteTP.potrosi(40)); // true
console.log("Preostalo ispita TP: ", minuteTP.preostalo()); // 80
console.log("Potrosili ste vrijeme za TP: ", minuteTP.potrosi(-15)); // false
console.log("Potrosili ste vrijeme za TP: ", minuteTP.potrosi(105));   // false
console.log("Preostalo ispita TP: ", minuteTP.preostalo()); // 80
console.log("Preostalo ispita ORM: ", minuteORM.preostalo()); // 90
console.log("Potrosili ste vrijeme za ORM: ", minuteORM.potrosi(25)); // true
console.log("Preostalo ispita ORM: ", minuteORM.preostalo()); // 65
console.log("Preostalo ispita TP: ", minuteTP.preostalo()); // 80
console.log("Direktan pristup varijabli:", minuteKorisnik1.raspolozivo); // undefined
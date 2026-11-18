function napraviProfil() {
    let profil = { naziv: "Početni" };
    return {
        pregled: function () { return profil; },
        postaviNaziv: function (n) { profil.naziv = n; }
    };
}
const nesigurniProfil = napraviProfil();
let preuzetiObjekat = nesigurniProfil.pregled();
preuzetiObjekat.naziv = "Izmijenjeno izvana";
console.log("Nesigurni profil nakon vanjske izmjene:", nesigurniProfil.pregled()); //"Izmijenjeno izvana"

function napraviProfilSigurno() {
    let profil = {
        naziv: "Početni",
        uloga: "Student"
    };
    return {
        pregled: function () {
            return {
                naziv: profil.naziv,
                uloga: profil.uloga
            };
        },
        postaviNaziv: function (n) {
            profil.naziv = n;
        }
    };
}

const sigurniProfil = napraviProfilSigurno();
let kopijaProfila = sigurniProfil.pregled();
kopijaProfila.naziv = "Izmijenjeno izvana";
kopijaProfila.uloga = "Administrator";
console.log("Sigurni profil nakon vanjske izmjene kopije:", sigurniProfil.pregled()); // "Početni", "Student"
sigurniProfil.postaviNaziv("Novi naziv");
console.log("Sigurni profil nakon postaviNaziv:", sigurniProfil.pregled()); // "Novi naziv", "Student"

window.onload = function () {
    ucitajNacrt();

    document.getElementById('btnSacuvaj').addEventListener('click', sacuvajNacrt);
    document.getElementById('btnObrisi').addEventListener('click', obrisiNacrt);
};

function prikaziPoruku(tekst, jeGreska) {
    const statusEl = document.getElementById('status');
    statusEl.textContent = tekst;
    statusEl.style.color = jeGreska ? 'red' : 'green';
}

function ucitajNacrt() {
    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState === 4) {
            if (ajax.status === 200) {
                const data = JSON.parse(ajax.responseText);
                if (data.postoji && data.nacrt) {
                    document.getElementById('naslov').value = data.nacrt.naslov || '';
                    document.getElementById('opis').value = data.nacrt.opis || '';
                    document.getElementById('kategorija').value = data.nacrt.kategorija || '';
                    prikaziPoruku('Učitan prethodno sačuvani nacrt.', false);
                } else {
                    prikaziPoruku(data.poruka, false);
                }
            } else {
                prikaziPoruku('Greška pri dohvatanju nacrta.', true);
            }
        }
    };
    ajax.open('GET', '/nacrt', true);
    ajax.send();
}

function sacuvajNacrt() {
    const podaci = {
        naslov: document.getElementById('naslov').value,
        opis: document.getElementById('opis').value,
        kategorija: document.getElementById('kategorija').value
    };

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState === 4) {
            try {
                const odg = JSON.parse(ajax.responseText);
                if (ajax.status === 200) {
                    prikaziPoruku(odg.poruka, false);
                } else {
                    prikaziPoruku(odg.poruka || 'Greška pri čuvanju nacrta.', true);
                }
            } catch (e) {
                prikaziPoruku('Neispravan odgovor servera.', true);
            }
        }
    };
    ajax.open('POST', '/nacrt', true);
    ajax.setRequestHeader('Content-Type', 'application/json');
    ajax.send(JSON.stringify(podaci));
}

function obrisiNacrt() {
    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState === 4) {
            if (ajax.status === 200) {
                const odg = JSON.parse(ajax.responseText);
                document.getElementById('naslov').value = '';
                document.getElementById('opis').value = '';
                document.getElementById('kategorija').value = '';
                prikaziPoruku(odg.poruka, false);
            } else {
                prikaziPoruku('Greška pri brisanju nacrta.', true);
            }
        }
    };
    ajax.open('DELETE', '/nacrt', true);
    ajax.send();
}
/**
 * Maskira oznake u tekstu.
 * @param {string} tekst - Ulazni tekst
 * @param {string} nacin - 'sve' za [ABC-****] ili 'prveDvije' za [ABC-**34]
 * @returns {string} Maskirani tekst
 */
function maskirajOznake(tekst, nacin = 'prveDvije') {
    // Capturing grupe:
    // $1 -> ([A-Z]{3}-)  -> tri velika slova i crtica
    // $2 -> (\d{2})      -> prve dvije cifre
    // $3 -> (\d{2})      -> zadnje dvije cifre
    const regex = /\[([A-Z]{3}-)(\d{2})(\d{2})\]/g;
    if (nacin === 'sve') {
        return tekst.replace(regex, '[$1****]');
    } else if (nacin === 'prveDvije') {
        return tekst.replace(regex, '[$1**$3]');
    }
    return tekst;
}

const biljeska = "Narudžba [ABC-1234] je poslana. Referenca [XYZ-9876] čeka odobrenje. Neispravne oznake: [abc-1234], [AB-1234], [ABCD-123].";
console.log("Originalni tekst:");
console.log(biljeska);
console.log("\nMaskiranje prve dvije cifre:");
console.log(maskirajOznake(biljeska, 'prveDvije'));
console.log("\nMaskiranje svih cifara:");
console.log(maskirajOznake(biljeska, 'sve'));
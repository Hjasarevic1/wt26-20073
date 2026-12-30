// ^\d+_.{2,}$ -> jedna ili više cifara, '_', zatim 2 ili više bilo kojih znakova
const regexBrojItekst = /^\d+_.{2,}$/;

// 1b) Datum u formatu dd-mm-yyyy
const regexDatum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

//test
console.log("Test 1");
const test1a = ["123_ab", "5_test!", "0_a", "abc_12", "42__x"];
test1a.forEach(s => console.log(`"${s}" -> ${regexBrojItekst.test(s)}`));
console.log("\n=== Test 1b (datum dd-mm-yyyy) ===");
const test1b = ["25-12-2026", "01-01-2020", "32-05-2026", "12-13-2026", "5-5-2026", "29-02-2024"];
test1b.forEach(s => console.log(`"${s}" -> ${regexDatum.test(s)}`));
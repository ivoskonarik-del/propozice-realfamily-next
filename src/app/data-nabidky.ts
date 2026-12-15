/* Nabídky nemovitostí — GENEROVANÝ SOUBOR, needitovat ručně.
 *
 * Přepisuje ho `tools/obnov_nabidky.py`, který si sáhne pro aktuální nabídku
 * kanceláře na Sreality a Reality.iDNES. Přesně to si klientka přála:
 * nabídky se na web propisují ze zdroje, ne přepisováním stránek.
 *
 * POZOR na `src`: je tu ÚPLNÁ cesta včetně přípony, ne jen název souboru.
 * Deploy přepisuje cesty v JS jen tehdy, když jsou celé v jednom řetězci.
 * Kdyby se cesta skládala v komponentě (`/images/…/${x}`), zůstal by v JS
 * holý prefix, deploy by ho minul a po hydrataci by fotky zmizely.
 */

export type Foto = { src: string; sirka: number; vyska: number };

export type Nabidka = {
  kod: string;
  nazev: string;
  adresa: string;
  mesto: string;
  cena: string;
  druh: string;
  operace: string;
  plocha: string;
  energie: string;
  popis: string;
  fotekCelkem: number;
  zdroj: string;
  fotky: Foto[];
};

export const NABIDKY: Nabidka[] = [
  {
    kod: "3120914508",
    nazev: "Pronájem bytu 2+kk 62 m²",
    adresa: "Aloise Rašína, Olomouc - Řepčín",
    mesto: "Olomouc – Řepčín",
    cena: "16 000 Kč/měsíc",
    druh: "Byt",
    operace: "pronájem",
    plocha: "62 m²",
    energie: "Velmi úsporná",
    popis: "Nabízíme k pronájmu byt 2+kk v novostavbě v Olomouci v blízkosti Globusu, ul. Aloise Rašína. Byt o užitné ploše 62 m² se nachází v 7. patře cihlového domu s výtahem v žádané lokalitě a nabízí komfortní zázemí pro jednotlivce nebo pár.\nSoučástí bytu je terasa o výměře 7 m² s krásným výhledem do okolí, dále zděná zamykatelná komora (umístěná ve 4.NP domu) o ploše 3 m². Byt se pronajímá zařízený (viz foto), je ve velmi dobrém stavu, vymalovaný bílou barvou a čistě uklizený. Je v osobním vlastnictví a jeho energetická třída je B.\nMěsíční nájemné činí 16 000 Kč, k němu se hradí zálohy na bydlení ve výši 2 500 Kč a spotřeba elektřiny. Vratná kauce je stanovena na\n32 000 Kč a lze ji složit ve dvou splátkách. Provize činí 16 000 Kč. Nastěhování je možné od 1. 2. 2027. Pouze nekuřáci, zájemci bez zvířat a dluhů.\nPokud Vás byt zaujal, neváhejte nám napsat nebo zavolat a rádi se s vámi domluvíme na osobní prohlídce.",
    fotekCelkem: 13,
    zdroj: "https://www.sreality.cz/detail/pronajem/byt/2+kk/olomouc-repcin-aloise-rasina/3120914508",
    fotky: [
      { src: "/propozice-realfamily-next/images/nabidky/3120914508-01.jpg", sirka: 1200, vyska: 675 },
      { src: "/propozice-realfamily-next/images/nabidky/3120914508-02.jpg", sirka: 1200, vyska: 675 },
      { src: "/propozice-realfamily-next/images/nabidky/3120914508-03.jpg", sirka: 1200, vyska: 675 },
      { src: "/propozice-realfamily-next/images/nabidky/3120914508-04.jpg", sirka: 1200, vyska: 675 },
      { src: "/propozice-realfamily-next/images/nabidky/3120914508-05.jpg", sirka: 1200, vyska: 674 },
    ],
  },
  {
    kod: "2228940876",
    nazev: "Pronájem kanceláře 20 m²",
    adresa: "Holická, Olomouc",
    mesto: "Olomouc – obec Olomouc",
    cena: "7 000 Kč/měsíc (350 Kč/m²)",
    druh: "Komerční prostor",
    operace: "pronájem",
    plocha: "20 m²",
    energie: "",
    popis: "Pronájem nebytových prostor ul. Holická v Olomouci. Nabízíme nebytový prostor, který se nachází v 1.patře (2.NP) domu bez výtahu. Jedná se o pronájem jednotlivých kanceláři o výměře cca 20m2 (viz plánek) nebo také celého patra (s vlastním uzamykatelným vchodem ze schodiště). V nabídce je 12 samostaných kanceláří s internetem, kancelář naproti vstupním dveřím je vybavena videotelefonem, na patře kuchyňka, sklad, sprchy ženy , sprchy muži,WC ženy,Wc muži. Vytápění je zajištěno dvěma plnovými kotli, na patře jsou měřidla plynu, elektřiny a vody. Možnost využití cca 3 parkovacích míst (nebo dle dohody) na krytém parkovišti za poplatek 100 Kč/měs/místo. Volné ihned. Ostatní dle dohody s pronajímatelem. Prohlídky možné po dohodě.",
    fotekCelkem: 7,
    zdroj: "https://www.sreality.cz/detail/pronajem/komercni/kancelare/olomouc-olomouc-holicka/2228940876",
    fotky: [
      { src: "/propozice-realfamily-next/images/nabidky/2228940876-01.jpg", sirka: 1200, vyska: 900 },
      { src: "/propozice-realfamily-next/images/nabidky/2228940876-02.jpg", sirka: 1200, vyska: 673 },
      { src: "/propozice-realfamily-next/images/nabidky/2228940876-03.jpg", sirka: 1200, vyska: 673 },
      { src: "/propozice-realfamily-next/images/nabidky/2228940876-04.jpg", sirka: 754, vyska: 445 },
      { src: "/propozice-realfamily-next/images/nabidky/2228940876-05.jpg", sirka: 1200, vyska: 673 },
    ],
  },
];

export function obalka(n: Nabidka): Foto | undefined {
  return n.fotky.find((f) => f.sirka >= f.vyska) ?? n.fotky[0];
}

export const DRUHY = Array.from(new Set(NABIDKY.map((n) => n.druh)));

# Lauluviktoriin

Brauseris mängitav laulude äraarvamise mäng (kokku 120 laulu: Eesti laulud, välismaa hitid ja kombineeritud valik). Vali kategooria (Eesti laulud, välismaa laulud või kõik laulud) ning mängu pikkus. Iga loo puhul saad lugeda humoorikat kirjeldust, avada kuni kaks järk-järgult suunavat vihjet ning näidata eraldi artisti, pealkirja või kogu vastust. Mängu ja vihjete keelt saab vahetada eesti ja inglise keele vahel.

Kirjeldused on laulusõnade või loo sisu kuivalt naljakad ja kergelt iroonilised ümberjutustused, vältides laulusõnade otsetsitaate ja liiga ilmselgeid pealkirjasõnu. Esimene vihje annab uue konteksti või taustanurga, teine aga suunab juba selgemalt vastuse poole, ilma kirjeldust kordamata.

## Käivitamine

Mängu saab käivitada kahel viisil:

1. Ava [https://mrtsamma.github.io/WebGames/song-guessing/](https://mrtsamma.github.io/WebGames/song-guessing/).
2. Käivita mäng kohaliku veebiserveri kaudu. Kuna mäng laadib laulude JSON-failid `fetch`-iga, ei tööta `index.html`-faili otse failisüsteemist avamine. Liigu `song-guessing` kausta ja käivita server:

```sh
cd song-guessing
python -m http.server 8000
```

Seejärel ava brauseris [http://localhost:8000](http://localhost:8000).

## Laulude lisamine ja muutmine

Eesti laulud asuvad failis `songs_et.json` ja välismaa laulud failis `songs_int.json`. Mõlemad failid sisaldavad lauluobjektide massiivi järgmisel kujul:

```json
{
  "artist": "Esitaja",
  "title": "Laulu pealkiri",
  "description": {
    "et": "Laulu kirjeldus eesti keeles.",
    "en": "Song description in English."
  },
  "hints": {
    "et": ["Esimene vihje (kontekst või taust).", "Teine vihje (selgem suunaviit)."],
    "en": ["First hint (context or background).", "Second hint (clearer pointer)."]
  },
  "youtubeUrl": "[https://www.youtube.com/results?search_query=Esitaja+Pealkiri](https://www.youtube.com/results?search_query=Esitaja+Pealkiri)"
}
```

Hoia kirjeldused ja vihjed mõlemas keeles (`et` ja `en`) olemas ning lisa kummaski keeles täpselt kaks vihjet nii, et need ei kordaks põhikirjeldust. `youtubeUrl` kasutab praegu YouTube'i otsingutulemuste URL-i, et lingid ei läheks üksikute videote eemaldamisel katki.
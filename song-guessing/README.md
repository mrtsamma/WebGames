# Lauluviktoriin

Brauseris mängitav laulude äraarvamise mäng. Vali Eesti laulud, välismaa laulud või kõik laulud ning mängu pikkus. Iga loo puhul saad lugeda kirjeldust, avada kuni kaks vihjet ning näidata eraldi artisti, pealkirja või kogu vastust. Mängu ja vihjete keelt saab vahetada eesti ja inglise keele vahel. Kirjeldused on laulusõnade humoorikad ümberjutustused või tõlgendused, vahel ka otsetõlkelised.

## Käivitamine

Mängu saab käivitada kahel viisil:

1. Ava [https://mrtsamma.github.io/WebGames/song-guessing/](https://mrtsamma.github.io/WebGames/song-guessing/).
2. Käivita mäng kohaliku veebiserveri kaudu. Mäng kasutab laulude JSON-faile `fetch`-iga, seega ei piisa `index.html`-faili otse avamisest. Käivita projekti juurkaustas:

```sh
cd song-guessing
python -m http.server 8000
```

Seejärel ava brauseris [http://localhost:8000](http://localhost:8000).

## Laulude lisamine ja muutmine

Eesti laulud asuvad failis `songs_et.json` ja välismaa laulud failis `songs_int.json`. Mõlemad failid sisaldavad laulude massiivi. Iga laulu kirje kasutab järgmist kuju:

```json
{
  "artist": "Esitaja",
  "title": "Laulu pealkiri",
  "description": {
    "et": "Laulu kirjeldus eesti keeles.",
    "en": "Song description in English."
  },
  "hints": {
    "et": ["Esimene vihje.", "Teine vihje."],
    "en": ["First hint.", "Second hint."]
  },
  "youtubeUrl": "https://www.youtube.com/results?search_query=Esitaja+Pealkiri"
}
```

Hoia kirjeldused ja vihjed mõlemas keeles olemas ning lisa kummaski keeles täpselt kaks vihjet. `youtubeUrl` avab praegu YouTube'i otsingutulemused, mitte kindla video.

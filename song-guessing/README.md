# Lauluviktoriin (*Song Guessing Game*)

Brauseripõhine lauluviktoriin, kus mängija peab kirjelduse ja järkjärguliste vihjete põhjal ära arvama õige loo.

## Mängureeglid ja sisuloome põhimõtted

### 1. Kirjeldus (*description*)
* Ühendab kogu laulu/sõnade üldise sisu ja situatsiooni **kuiva, iroonilise ning sünonüümidega** esitatud refrääninurgaga.
* Annab mängijale esimese tervikliku pildi loo teemast ja meeleolust, ilma otsetsitaatide või liiga ilmselgete vihjeteta.

### 2. 1. vihje (*hint 1*)
* Tugineb **esimese salmi esimesele lausele/reale** (mitte sissejuhatusele ega refräänile, kui esimene salm algab mujalt).
* On ümber sõnastatud sünonüümide ning kuiva ja iroonilise keelega – ilma otsetsitaadita.

### 3. 2. vihje (*hint 2*)
* Annab konkreetsema kontekstuaalse suunaviida (nt ajastu, pealkirja kujund või iseloomulik detail).
* **Ei nimeta otse artisti ega bändiliikmete nimesid**, et pinge ja arvamisrõõm säiliksid.

## Andmefailid
* `songs_et.json` – eestikeelsete lugude andmestik.
* `songs_int.json` – rahvusvaheliste / ingliskeelsete lugude andmestik.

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
    "et": ["Esimene vihje", "Teine vihje"],
    "en": ["First hint", "Second hint"]
  },
  "youtubeUrl": "[https://www.youtube.com/results?search_query=Esitaja+Pealkiri](https://www.youtube.com/results?search_query=Esitaja+Pealkiri)"
}
```

Hoia kirjeldused ja vihjed mõlemas keeles (`et` ja `en`) olemas ning lisa kummaski keeles täpselt kaks vihjet nii, et need ei kordaks põhikirjeldust. `youtubeUrl` kasutab praegu YouTube'i otsingutulemuste URL-i, et lingid ei läheks üksikute videote eemaldamisel katki.
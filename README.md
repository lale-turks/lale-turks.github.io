# Lale Turks

Een cursus Turks voor Nederlandstaligen: van nul naar ERK A2 in 26 weken van ongeveer 4 uur.
Werkt als installeerbare web-app (iPhone, Android, laptop), ook offline. Inloggen en synchroniseren gaat via Supabase.

## Onderdelen

- `index.html`, `app.js`: de app
- `data.js`: alle lessen, woorden, dialogen en opdrachten
- `tr.js`: Turkse klankregels, vervoegingen, naamvallen en getallen
- `config.js`: Supabase-instellingen (Project URL en anon-sleutel)
- `supabase.sql`: de databasetabel met beveiliging per gebruiker
- `sw.js`, `manifest.webmanifest`, `icons/`: installeren en offline werken
- `vendor/supabase.js`: supabase-js 2.120.0 (UMD-build van npm)

## Supabase instellen (eenmalig)

1. Maak een gratis account en een nieuw project op supabase.com.
2. Ga naar **SQL Editor**, plak de inhoud van `supabase.sql` en klik op **Run**.
3. Ga naar **Authentication › URL Configuration** en zet de **Site URL** op het adres van de app
   (bijvoorbeeld `https://<gebruikersnaam>.github.io/lale-turks/`). Voeg hetzelfde adres toe bij **Redirect URLs**.
4. Ga naar **Project Settings › API** (of **Data API**) en kopieer de **Project URL** en de **anon public**-sleutel naar `config.js`.
   Gebruik nooit de `service_role`-sleutel in de app.

## Hosting

De map is een statische website. Op GitHub Pages: Settings › Pages › Deploy from branch › `main` / root.

## Tutor

De AI-tutor (rollenspel en schrijfopdrachten) werkt in de Claude-versie van de cursus. De app linkt daarnaartoe.

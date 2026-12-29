# Córdoba walking map

A two-day walking tour of Córdoba that finds the shortest route between 16 sights.

## Put it online

1. Upload every file here, including the `tiles` folder, to a GitHub repository.
2. Open Settings, then Pages. Under Branch choose `main` and `/ (root)`, then Save.
3. After a minute or two, open the address GitHub shows in Safari and allow location.
4. Tap Share, then Add to Home Screen.

Open it once with signal before you go. After that it also works offline with the saved map.

## Places and visited

Use the Places page in the app to add or remove stops. The route is worked out again each time. Visited places turn orange, and only when you mark them. Your choices are saved on your own phone.

## Food

The Food page shows about 450 places from OpenStreetMap, filtered by breakfast, lunch, dinner, snack, bar or grocery store. Go there now starts the walk. Adding a place to a day works out the shortest route again.

## Walking

Start walking draws a path from where you are to the next stop. It gets shorter as you walk and is worked out again if you take another street. Mark a stop as visited, or skip it, to move on. Keep the app open with the screen on.

## History

The History page lists everything added, visited or removed. Go back to here returns your places to how they were right after that change. Visited marks stay.

## Walking together

To share visited marks and places between phones, make a free Firebase Realtime Database (console.firebase.google.com), choose Locked mode, and publish these rules:

```json
{
  "rules": {
    "trips": {
      "$code": {
        ".read": "$code.length >= 20",
        ".write": "$code.length >= 20"
      }
    }
  }
}
```

Paste the database address in the app under Places, Walking together, then tap Invite. The address and the trip code stay out of this repository. Anyone with the invite link can see and change the trip, so send it only to your group.

## Settings

The gear button opens Settings: theme (Córdoba, Light or Dark) and language (English, Spanish, German, Russian or Mandarin). Both are saved on that phone only and never shared.

## Change it

- `places.js`: sights, opening hours, prices and tips
- `food.js`: places to eat, food shops, typical dishes and typical prices
- `info.js`: the Info tab about the city and region
- `CODE.md`: how the code works
- `MANUAL.md`: how everything works, and how to make this app for another city
- `routes.js`: walking distances and street paths
- `es.js`, `de.js`, `ru.js`, `zh.js`: texts in the other languages
- `themes.js`: paints the map for the Córdoba and Dark themes
- `city-theme.js`: the colours and the logo of the Córdoba theme
- `index.html`: the app

Map data © OpenStreetMap contributors (openstreetmap.org/copyright). Walking routes by routing.openstreetmap.de. Map code: Leaflet.

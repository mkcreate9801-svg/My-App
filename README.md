# Todo app — setup guide (no experience needed)

This gets your to-do list app running on your phone in about 15 minutes.
Tasks are saved on your device, so they're still there when you close and reopen the app.

## Step 1 — Install Node.js (on your computer)

1. Go to https://nodejs.org
2. Download the "LTS" version and run the installer (click Next through everything).
3. Check it worked: open a terminal (Command Prompt / Terminal / PowerShell) and type:
   ```
   node -v
   ```
   You should see something like `v20.x.x`.

## Step 2 — Install Expo Go on your phone

1. Open the **Play Store** (Android) or **App Store** (iPhone).
2. Search for **"Expo Go"** and install it.
3. Open it once — you'll land on a "scan QR code" screen. Leave it there for now.

## Step 3 — Create the app project

In your terminal, run:

```
npx create-expo-app todo-app
```

This creates a new folder called `todo-app` with a starter project inside it. Say yes to any prompts.

## Step 4 — Replace the code with your app

1. Open the `todo-app` folder that was just created (in File Explorer / Finder, or a code editor like VS Code).
2. Delete the `App.js` file inside it, and copy in the `App.js` file I gave you instead.
3. Open `package.json` inside that folder and copy in the `package.json` I gave you (it lists the extra library the app needs).

## Step 5 — Install the dependencies

Back in your terminal, move into the project folder and install everything:

```
cd todo-app
npm install
```

This may take a minute or two.

## Step 6 — Run it

```
npx expo start
```

A QR code will appear in your terminal.

- **Android**: open Expo Go, tap "Scan QR code," and scan it.
- **iPhone**: open your regular Camera app, point it at the QR code, then tap the banner that pops up.

The app will build and open on your phone. Any time you edit `App.js` and save, the app updates automatically on your phone — no need to rescan.

## Troubleshooting

- **"npm not found"** → Node.js didn't install correctly. Reinstall from step 1 and restart your terminal.
- **QR code won't scan** → make sure your phone and computer are on the same WiFi network.
- **Stuck on a loading screen** → shake your phone to open the developer menu, then tap "Reload."

## What's next

Once this is running, you could add: due dates, categories, reminders/notifications, or a dark mode. Just tell me which and I'll add it to `App.js`.

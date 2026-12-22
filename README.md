# Portfolio Admin

The admin panel for my portfolio. Content is saved in Firestore, and only one
Google account can change it. Images and the resume are uploaded to Cloudinary.

## First-time setup

Everything here is free. Stay on Firebase's **Spark** plan and don't add a card.
The same goes for Cloudinary's **Free** plan. Menus are sometimes renamed, so a
label may differ slightly.

### 1. Create the Firebase project

1. Go to https://console.firebase.google.com and create a project. Google
   Analytics isn't needed, so turn it off.
2. On the project's home page, add a **Web app** (the `</>` icon). Any name
   works. Don't tick Firebase Hosting.
3. Keep the `firebaseConfig` values it shows you open for step 4.

### 2. Turn on Google login

1. Open **Authentication** and click **Get started**.
2. Under **Sign-in method**, enable **Google**, choose a support email, and save.
3. Under **Settings > Authorized domains**, add `localhost` if it isn't listed.

### 3. Create the database

1. Open **Firestore Database** and click **Create database**.
2. If asked, choose the **Standard** edition and keep the ID `(default)`.
3. Choose the location, for example `asia-south1` (Mumbai). It can't be changed
   later.
4. Choose **production mode**, which starts with everything locked.

### 4. Connect the admin panel

1. Copy `.env.example` to a new file named `.env.local`.
2. Fill in the four `VITE_FIREBASE_...` values from step 1, without quotes.
   Leave `VITE_ADMIN_UID` empty for now.
3. Run `npm run dev`, open the address it shows, and log in with Google. The
   page says this account can't edit yet, and shows your **user ID**.

### 5. Make yourself the admin

1. Put your user ID in `.env.local` as `VITE_ADMIN_UID`.
2. In `firestore.rules`, replace `PASTE_YOUR_USER_ID_HERE` with the same ID.
3. In Firebase, open **Firestore Database > Rules**, replace what's there with
   the whole of `firestore.rules`, and click **Publish**.
4. Restart `npm run dev`, log in, and click **Import content**.

### 6. Turn on uploads

1. Create a free account at https://cloudinary.com.
2. Open **Settings > API Keys**. Copy the cloud name, API key and API secret into
   the three `CLOUDINARY_...` lines of `.env.local`.
3. Under **Settings > Security**, turn on **Allow delivery of PDF and ZIP files**.
   Without it, visitors can't open an uploaded resume.
4. Restart `npm run dev` and upload an image.

## Commands

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `npm run dev`     | Runs the admin panel locally   |
| `npm run build`   | Builds it into `dist`          |
| `npm run lint`    | Checks the code for mistakes   |

## Good to know

- The Cloudinary API secret stays on the server. The browser only gets a
  permission to upload, and only when the admin is logged in
  (`server/signUpload.js`).
- Replacing an image or PDF doesn't delete the old one from Cloudinary. You can
  delete it there, in the `portfolio` folder.
- `.env.local` is never committed. `.env.example` lists the names only.
- What protects the content is `firestore.rules`, not the login screen. If you
  change that file, publish it in Firebase again.

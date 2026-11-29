# MyAccount – Personal Account Portal

A beginner-friendly account portal built with HTML, CSS, vanilla JavaScript and LocalStorage. No build tools or backend needed.

## Run it in VS Code
1. **Extract the ZIP:** right-click `MyAccount.zip` → *Extract All* (Windows) or double-click it (Mac). You get a `MyAccount` folder.
2. **Open the folder:** start VS Code → *File → Open Folder…* → choose `MyAccount`.
3. **Install Live Server:** click the Extensions icon (or press `Ctrl+Shift+X`), search **Live Server** (by Ritwick Dey), click *Install*.
4. **Run:** right-click `index.html` → **Open with Live Server** (or click *Go Live* at the bottom right). The site opens in your browser.

## Test every feature
- **Register:** submit empty fields, a bad email (`abc`), a short password, mismatched passwords → each shows an error. Then register properly → success message.
- **Duplicate email:** register the same email again → error.
- **Login:** wrong password and unknown email show errors; correct details open the dashboard.
- **Dashboard:** shows your name, email and join date.
- **Edit Profile:** change name/email → *Save changes* → details update immediately.
- **Session:** refresh the page → you stay logged in.
- **Logout:** returns to Home; Dashboard is no longer reachable.
- **Show/Hide:** use the toggle next to any password field.
- **Mobile menu:** make the browser window narrow (or press `F12` → device toolbar) and use the ☰ button.

To reset all data: browser DevTools → *Application → Local Storage* → delete the `myaccount_*` keys.

## Upload to GitHub
1. Create a free account at github.com and sign in.
2. Click **+ → New repository**, name it `MyAccount`, keep it **Public**, click **Create repository**.
3. On the empty repo page click **uploading an existing file**, drag in `index.html`, `style.css`, `script.js` and `README.md` (the files, not the outer folder).
4. Write a message such as `Initial commit` and click **Commit changes**.
5. For later changes: open a file → pencil icon → edit → **Commit changes**.

## Publish with GitHub Pages
1. In your repository open **Settings → Pages**.
2. Under *Build and deployment* → *Source*, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then click **Save**.
4. Wait 1–2 minutes and refresh. Your link appears at the top: `https://YOUR-USERNAME.github.io/MyAccount/`

## Note
Passwords are stored as plain text in your browser for learning purposes only. Real websites must use a secure backend with password hashing.

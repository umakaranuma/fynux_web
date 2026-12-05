# Adding an app's privacy policy

Create one folder per app inside `public/`. The folder name becomes the URL.

```
public/
  sakina-swipe/
    privacy-policy.md      <- or privacy-policy.html   (required)
    terms.md               <- or terms.html            (optional)
    delete-account.md      <- or delete-account.html   (optional)
    app.json               <- display name             (optional)
```

`app.json`:

```json
{ "name": "Sakina Swipe", "description": "One short sentence about the app." }
```

Without `app.json`, the name is made from the folder name ("Sakina Swipe").

## URLs you get

| File | URL (use this in Play Console / App Store Connect) |
| --- | --- |
| `public/sakina-swipe/privacy-policy.*` | `/sakina-swipe/privacy-policy` |
| `public/sakina-swipe/terms.*` | `/sakina-swipe/terms` |
| `public/sakina-swipe/delete-account.*` | `/sakina-swipe/delete-account` |

Each app also gets an overview page at `/sakina-swipe` and is listed on `/legal`.

## Rules

- Folder names: lowercase words joined by hyphens (`sakina-swipe`). The build fails otherwise.
- `.md` files are shown in the website's design. `.html` files are served exactly as written.
- Accepted alternative names: `privacy.*` or `index.html` for the privacy policy,
  `terms-of-service.*`, `terms-and-conditions.*`, `data-deletion.*`.
- If both `.md` and `.html` exist for the same name, the `.md` file wins.
- Everything in `public/` is readable by anyone. Never put private files there.
- After adding an `.html` file while `npm run dev` is running, restart the dev server.

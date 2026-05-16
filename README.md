# Crete Family Vote Site

Static GitHub Pages page for voting on Chania/Crete activities and restaurants.

## Vote record

GitHub Pages is static and has no database. This site keeps votes in browser `localStorage`, and provides:

- WhatsApp share button for each person's votes
- CSV download
- JSON export/import text area so the family can keep/merge a record

For a true shared live database later, add a Google Apps Script or Firebase/Supabase backend.

## Deploy

```bash
gh repo create holiday-vote-site --public --source . --push
gh repo edit --enable-pages
```

Then enable Pages in GitHub settings: Deploy from branch `main`, folder `/root`.

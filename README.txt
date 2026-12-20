GHADA'S MAGICAL WORLD | OWL POST

1. Extract the whole ZIP. Open the ghada folder in VS Code.
2. Open index.html to preview the sender's website. Click the wax seal.
3. Open inbox.html to preview the private inbox.
4. For live letters, create a separate Supabase project for Ghada and enable its Data API. Run setup.sql once in that project's SQL Editor.
5. In config.js, fill in Ghada's project URL and its sb_publishable_ key. Never add credentials or secret keys.
6. Create separate approved accounts in Authentication. Ask for the SELECT policy using their UIDs before opening the inbox.
7. Upload the whole folder contents to a new GitHub repository and enable Pages.
8. Test sending a letter, authorized reading, and absence of access from unapproved accounts before sharing.
Optional: put a portrait image you have permission to use in this folder and set portrait in config.js.

The background is original generated artwork. This is an unofficial fan-inspired gift, not connected to the Harry Potter franchise. Email notifications and abuse prevention/rate limiting are not included yet. The sender will not claim successful delivery unless the database actually accepts the letter. The owner of the Supabase project can read letters in its dashboard.

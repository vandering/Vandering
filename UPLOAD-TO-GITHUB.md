# Finish uploading the VANDERING site

The complete updated website package is supplied separately as `VANDERING-GitHub-Project.zip`.

Extract the ZIP on your device, open the `vandering-project` folder, select all files and folders inside it, and upload them to the root of this repository. Do not upload the outer `vandering-project` folder itself. Keep `index.html` directly at the repository root.

Then enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/(root)`.

Before launch, follow `supabase/README.md` to apply the incremental migration, configure Google and Email Auth, deploy the Edge Functions, and set server-side secrets. Never put a service-role key or other secret in GitHub.
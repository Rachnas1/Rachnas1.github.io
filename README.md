# Rachana Sannidhi, portfolio

A one-page site built with React, TypeScript, Tailwind CSS and Vite. It is free to host on GitHub Pages.

## Before you publish

1. **Email.** Open `src/content.ts`, find `email: ""` and type your address between the quotes. Until then the contact section points to LinkedIn.
2. **Photo.** Your headshot is already in `public/portrait.jpg`. Replace that file to change it.
3. **Résumé.** Add your current résumé to the `public` folder, named `resume.pdf`. The download buttons appear by themselves.

You can also do these steps on GitHub after publishing. The site rebuilds each time you save a change.

## Publish on GitHub Pages (in the browser, no software to install)

1. Sign in to GitHub and create a new **public** repository named exactly `Rachnas1.github.io`. Leave the "Add README" option off.
2. On the new repository page, choose **uploading an existing file**. Drag in everything from inside this folder, not the folder itself, then press **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Source**, choose **GitHub Actions**.
4. Check whether the repository now has a `.github` folder. Computers often hide it, so it may not have uploaded. If it is missing, choose **Add file**, then **Create new file**, name it `.github/workflows/deploy.yml`, paste in the contents of `deploy-workflow.txt` and commit.
5. Open the **Actions** tab. When the run called "Publish site" turns green, the site is live at https://rachnas1.github.io.

If the first run failed because step 3 came later, open that run and choose **Re-run all jobs**.

Using a different repository name? Change `SITE_URL` in `vite.config.ts` to your new address so that link previews work.

## Change the content

All the text is in `src/content.ts`. To edit it on GitHub, open the file, press the pencil icon and commit.

Five extra projects are written there but hidden, each marked `published: false`. Change one to `true` after you have run that project and pushed it to GitHub at the address shown in its `href`.

## Run it on your computer (optional)

Install Node.js 22, then:

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`.

## Credits

- Typeface: Schibsted Grotesk, SIL Open Font License 1.1.
- The street illustration and icons are original drawings made for this site.
- The infrared figure is output from my own model, trained on [RoadScene](https://github.com/hanna-xu/RoadScene) (Xu et al., AAAI 2020). That repository has no license file, so its photos are not copied here.

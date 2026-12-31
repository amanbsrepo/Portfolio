# Portfolio

Personal site of Aman B, Generative AI Engineer. **Live: https://amanbport.vercel.app**

It is a static site with no framework and no packages to install. The page follows one day on one shore,
from a morning sea at the top to sunset at the contact section.

## Update the site

All text, links and scores are in [`content.mjs`](content.mjs). Edit that file, then run:

```bash
node build.mjs
```

This writes `index.html`. Do not edit `index.html` by hand.

- **Add a project:** copy one entry in `projects`. Put its screenshots in `assets/img` as `name-720.webp` and
  `name-<width>.webp`, and choose the `deep`, `mist` or `sand` theme.
- **Add a skill:** add it to a group in `skills` and list the projects that use it.
- **Add a certificate:** put the PDF in `certificates/` and add a line to `background.certificates`.
- **Change the resume:** replace `resume/Aman_B_Resume.pdf`. Leave the phone number out, because the file is public.

## Preview on your computer

```bash
python3 -m http.server 4321
```

Open http://localhost:4321.

## Files

```text
content.mjs         Text, links, projects, skills and scores
build.mjs           Turns content.mjs into index.html
assets/styles.css   Colours, type and layout
assets/main.js      Menu, sun progress line, screenshot tabs, copy email
assets/img/         Portrait, coast photos and project screenshots
certificates/       Certificates with verification links
resume/             Resume PDF
```

## Credits

- Coast photos, free under the [Unsplash License](https://unsplash.com/license):
  [Johan Mouchet](https://unsplash.com/photos/gentle-waves-on-a-beach-at-sunset-V2vmLOwcdvs) (hero),
  [Reinis Birznieks](https://unsplash.com/photos/aerial-shot-of-seawaves-lu5uhEAy2lI) (about),
  [Colin Maynard](https://unsplash.com/photos/sea-waves-under-sunset-CoB45gP32rc) (contact).
- Fonts, under the SIL Open Font License: Bricolage Grotesque and Instrument Sans.

## Certificates

Internship, skill test and course certificates, with links to verify them: [certificates](certificates/README.md)

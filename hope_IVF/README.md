# Hope IVF Centre website

The website for Hope International Fertility & IVF Centre, built with React and Vite and deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Clinic details, services, doctor profile, testimonials | `src/data/site.js` |
| Blog articles (one Markdown file per article) | `content/blog/*.md` |
| Photos uploaded through the admin | `public/uploads/` |
| Colours, fonts and layout | `src/styles/global.css` |
| Admin panel | `public/admin/` |
| Admin login (GitHub sign-in) | `api/auth.js`, `api/callback.js` |
| Redirects from the old WordPress URLs | `vercel.json` |

## Blog admin panel

Staff write and publish articles at **`/admin`** (for example `https://hopeivfclinic.com/admin`). The panel is [Decap CMS](https://decapcms.org). Every article is saved as a Markdown file in this repository, and Vercel rebuilds the site automatically after each publish, usually within a minute or two.

### One-time setup

1. **Create a GitHub OAuth app.** Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://hopeivfclinic.com`
   - Authorization callback URL: `https://hopeivfclinic.com/api/callback`

   Then generate a client secret.
2. **Add the keys to Vercel.** In the project's Settings → Environment Variables, add:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `GITHUB_OAUTH_SCOPE`: optional. Set it to `repo,user` if the repository is made private (the default, `public_repo,user`, only works for public repositories).

   Redeploy after adding them.
3. **Give each editor access.** Every editor needs a free GitHub account, added as a collaborator with **Write** access on `Mwai-jnr/hope_ivf`.

The login uses whatever domain the site is served from. To use the admin on a second domain (such as a `*.vercel.app` preview), that domain needs its own OAuth app, because GitHub allows only one callback URL per app.

### Publishing workflow

The admin uses an editorial workflow. Articles move through three columns under **Workflow**:

1. **Drafts**: write and save as often as you like. Nothing is public yet.
2. **In review**: ready for the doctor to check. Vercel builds a private preview link.
3. **Ready**: approved. Click **Publish** to put it on the live site.

### Writing tips

- **Heading 2** marks a main section. These appear in the article's "On this page" menu.
- A **Quote** block is shown as a highlighted "Good to know" tip. Start it with **Good to know:** in bold.
- **Cover photo** is optional. Without one, the article gets the illustrated cover for its topic. Only upload photos the clinic owns or has a licence for.
- Fill in **Medically reviewed by** only after the doctor has actually reviewed the article.
- **Feature at the top of the blog** puts the newest featured article in the large slot on `/blog`.

### Editing locally without logging in

```bash
# in the repository root (the folder that contains hope_IVF/)
npx decap-server
# in hope_IVF/
npm run dev
```

Then open <http://localhost:5173/admin/index.html>. Changes are written straight to the files on your computer. Local mode skips the review workflow and publishes immediately, but only to your local files.

## Photos

- `src/assets/clinic/` holds real photos of the clinic and Dr. Zahra, taken from the previous website.
- `src/assets/photos/` and `public/uploads/` hold stock photos of Somali and East African Muslim families from [Pexels](https://www.pexels.com), plus one (`consultation.jpg`) from [Unsplash](https://unsplash.com/photos/BsboLMESZg8). All are free for commercial use under the [Pexels License](https://www.pexels.com/license/) or the [Unsplash License](https://unsplash.com/license). Attribution isn't required, but the license forbids implying that the people shown endorse the clinic.

  Pexels photo IDs (view at `pexels.com/photo/<id>`): hero `26867652`, about `31584934`, how-it-works `33693450`, booking `13730172`, FAQ `32572413`, banner `34180481`, blog covers `33509302`, `35053570`, `33595941`, `17646968`, `6477856`.
- Stock photos show models, not Hope IVF patients or staff. Don't pair them with a named testimonial, and don't use a stock doctor where visitors could mistake them for the clinic's own staff.

## Conversion tracking

Phone taps, WhatsApp taps and booking requests are sent as events (`call_click`, `whatsapp_click` and `booking_submit`, each with a `placement`) to Google Analytics or Google Tag Manager once one of them is added to `index.html`. See `src/lib/track.js`.

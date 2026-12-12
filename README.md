# Translational Control Research Group Website

Website for the **Translational Control Research Group (TCRG)** at the School of Biological Sciences, NISER Bhubaneswar — built with plain HTML, CSS, and simple data files so any lab member can update content directly on **GitHub.com** without writing HTML.

Live GitHub Pages URL (once Pages is enabled on `main` / `/ (root)`):
`https://kritika-ch.github.io/TCRG_website/`

---

## How Lab Members Can Update the Website (No Coding Required)

Go to [`Kritika-Ch/TCRG_website`](https://github.com/Kritika-Ch/TCRG_website) on **github.com**, open the **`data/`** folder, click the file you want to edit, click the **Pencil icon (Edit this file)**, update the text, and click **Commit changes**. GitHub Pages republishes the live site automatically within 1–2 minutes.

| What you want to update | File to edit on GitHub.com | Pages updated automatically |
|---|---|---|
| Add/remove lab members or move someone to Alumni | `data/people.js` | People page, Alumni page |
| Add a new publication | `data/publications.js` | Home (Publications), Publications page |
| Post lab news or paper announcements | `data/news.js` | Home (News), News page |
| Update PostDoc / Ph.D. / M.Sc. openings | `data/positions.js` | Positions page |
| Update courses | `data/courses.js` | Courses page |

### Quick Tips for Editing `data/` Files
- **Formatting gene names or superscripts:**
  - Italics (gene or journal names): `[i]HIS4[/i]` → *HIS4*
  - Superscript (mutations): `eIF5[sup]G31R[/sup]` → eIF5<sup>G31R</sup>
  - Subscript: `Met-tRNA[sub]i[/sub][sup]Met[/sup]` → Met-tRNA<sub>i</sub><sup>Met</sup>
- **Adding a member photo:**
  1. Open `assets/images/` on GitHub.com → **Add file → Upload files** → upload `name.jpg`.
  2. In `data/people.js`, set `photo: "assets/images/name.jpg"`.
  3. If no photo is ready yet, leave `photo: ""` and the page displays their initials cleanly.
- **Syntax safety:** If you accidentally delete a quote `"` or comma `,` in GitHub's web editor, GitHub highlights the line in red before you commit. Every `data/` file has a copy-paste template at the top.

---

## Turning On GitHub Pages (One-Time Setup)
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, select **`main`** and **`/ (root)`**, then click **Save**.

---

## Folder Structure

```
├── index.html          # Home (Hero, About, Research overview, News, Publications, Contact)
├── research.html       # Full research themes and figures
├── people.html         # Current members & directory
├── alumni.html         # Alumni profiles & testimonials
├── publications.html   # Year-grouped bibliography
├── news.html           # News archive
├── courses.html        # Courses taught at NISER
├── positions.html      # Open positions and Ph.D. admission info
├── contact.html        # Address and NISER campus map
├── pi.html             # Principal Investigator CV & research experience
├── links.html          # Databases and protocol resources
├── .nojekyll           # Serves static files directly on GitHub Pages
├── data/               # Plain-text data files for non-coder updates
│   ├── people.js
│   ├── publications.js
│   ├── news.js
│   ├── positions.js
│   └── courses.js
└── assets/
    ├── css/
    ├── js/
    └── images/
```

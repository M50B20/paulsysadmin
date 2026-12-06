# Portfolio — Paul Pichon

Portfolio personnel fait avec **Astro 5** + **Tailwind CSS 3**,
design sombre tech/minimaliste avec accents violet/indigo/cyan.

## Lancement rapide

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # build SSG dans ./dist
npm run preview    # prévisualiser le build
```

## Déploiement

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir dist
```

### GitHub Pages (existant)
```bash
npm run build
npm run deploy   # gh-pages -d dist
'''

---

## Structure

```
src/
├── components/        # Un composant par section
│   ├── Nav.astro
│   ├── Hero.astro
│   ├── About.astro
│   ├── Skills.astro
│   ├── Projects.astro
│   ├── Timeline.astro
│   ├── Certifications.astro
│   ├── Contact.astro
│   └── Footer.astro
├── data/              # Contenu en TypeScript pur
│   ├── skills.ts
│   ├── certifications.ts
│   ├── projects.ts
│   └── timeline.ts
├── layouts/
│   └── Layout.astro   # Méta, fonts, ViewTransitions
├── pages/
│   └── index.astro    # Page unique — importe tous les composants
└── styles/
    └── globals.css    # @tailwind + CSS variables + utilities custom
```

## Mettre à jour le contenu

| Quoi                   | Fichier                        |
|------------------------|--------------------------------|
| Compétences            | `src/data/skills.ts`           |
| Certifications         | `src/data/certifications.ts`   |
| Projets / Home-lab     | `src/data/projects.ts`         |
| Parcours / Timeline    | `src/data/timeline.ts`         |
| Email / réseaux        | `src/components/Contact.astro` |
| Texte héro / accroche  | `src/components/Hero.astro`    |
| Texte "À propos"       | `src/components/About.astro`   |
| Schéma réseau home-lab | `src/components/Projects.astro` (SVG inline) |

## Licence

Code source MIT

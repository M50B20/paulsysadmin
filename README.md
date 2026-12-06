# paulsysadmin.fr

Portfolio de Paul PICHON — administrateur systèmes & réseaux.

Site statique en **Astro**, animations **GSAP** (ScrollTrigger) et défilement fluide **Lenis**. Français sur `/`, anglais sur `/en/`.

## Développement

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère ./dist
npm run preview   # sert ./dist
```

Node 22.12+ requis (Astro 7).

## Modifier le contenu

Tout le texte est dans `src/data/content.ts`, avec un bloc `fr` et un bloc `en`.

| Quoi | Où |
|---|---|
| Textes FR / EN | `src/data/content.ts` |
| Liens LinkedIn / GitHub | `links` en haut de `src/data/content.ts` |
| Schémas des projets (SVG) | `src/components/Diagram.astro` |
| Mise en page des sections | `src/components/Site.astro` |
| Animations | `src/scripts/main.ts` |
| Visuel 3D du haut de page | `src/scripts/cluster.ts` |
| Styles | `src/styles/global.css` |

## Déploiement

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages. Le domaine `paulsysadmin.fr` est défini par `public/CNAME`.

Réglage à faire une fois dans GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

## Accessibilité et performances

- Contenu lisible sans JavaScript ; les animations ne démarrent que si JS tourne.
- `prefers-reduced-motion` respecté : pas de défilement fluide, pas d'animation.
- Polices auto-hébergées, aucune requête vers un service tiers.

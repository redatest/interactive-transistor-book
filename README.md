# Interactive Transistor Book

Manuel d'électronique interactif (FR · AR · EN) : chaque chapitre associe un banc de simulation, une carte PCB animée, un schéma, une analogie, un catalogue de montages et des calculateurs.

Site publié : https://redatest.github.io/interactive-transistor-book/

## Filières

1. Résistances
2. Mailles, Nœuds & Thévenin
3. Condensateurs
4. Bobines & inductance
5. Diodes
6. Diodes Zener
7. Moteurs électriques
8. Transistors BJT
9. Transistors MOSFET
10. Thyristors, DIAC & TRIAC

## Développement

```bash
npm install
npm run dev            # http://localhost:3000
npm run lint           # vérification TypeScript
npm run check:physics  # contrôles numériques des modèles physiques
npm run build          # build statique dans dist/
```

## Structure

- `src/utils/*Physics.ts` — modèles de calcul de chaque filière
- `src/data/*Chapters.ts` — textes des chapitres et exemples (3 langues)
- `src/data/*Catalog.ts` — montages du catalogue et préréglages
- `src/components/` — vues (banc, PCB, schéma, analogie, outils), moteur PCB dans `pcb/`
- `scripts/check-physics.ts` — tests de cohérence des modèles
- `mockups/` — maquettes HTML autonomes, hors application

## Déploiement

Chaque push sur `main` déclenche `.github/workflows/deploy-pages.yml`, qui construit le site et le publie sur GitHub Pages. Le contenu de `public/` est copié tel quel dans le site publié.

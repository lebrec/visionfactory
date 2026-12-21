# Vision Factory

Site vitrine du studio de création visuelle **Vision Factory** — *beyond reality*.

Portfolio des savoir-faire du studio :

- **Réalisation** — portfolios vidéos (YouTube intégré)
- **Communication** — campagnes publicitaires
- **Visuel** — matte painting
- **Logos** — création de logos

## Stack

- **React + Vite** pour le site
- **Decap CMS** accessible sur `/admin` pour ajouter des vidéos YouTube et des images sans coder
- Hébergement prévu : **Netlify** (site + authentification des éditeurs via Netlify Identity / Git Gateway)

## Structure du contenu

Le contenu est stocké dans des fichiers JSON, modifiables depuis `/admin` :

- `content/portfolios.json` — titres et descriptions des 4 sections
- `content/projets/*.json` — les projets (vidéo YouTube ou image), un fichier par projet
- `public/images/uploads/` — images téléversées depuis l'admin

Pour une vidéo YouTube : choisir le type « Vidéo YouTube » et coller le lien
(il est lu directement dans le site). Pour une image : choisir le type « Image »
et téléverser le fichier.

## Développement local

```bash
npm install
npm run dev
```

Le site est sur `http://localhost:5173`, l'admin sur `http://localhost:5173/admin`
(l'admin en local nécessite `npx decap-server` en plus).

## Production

```bash
npm run build
npm run preview
```

## Déploiement sur Netlify

1. Pousser le code sur la branche `main` de GitHub
2. Sur [netlify.com](https://www.netlify.com) : **Add new site → Import an existing project → GitHub**, choisir `lebrec/visionfactory`
3. Réglages de build :
   - Build command : `npm run build`
   - Publish directory : `dist`
4. Déployer — le site est en ligne sur l'URL Netlify fournie
5. Activer l'administration :
   - **Site configuration → Identity → Enable Identity**
   - Dans les réglages Identity, mettre l'inscription en **Invite only**
   - **Identity → Services → Git Gateway → Enable**
   - **Identity → Invite users** : inviter votre e-mail
6. Ouvrir `https://<votre-site>.netlify.app/admin`, se connecter avec l'e-mail invité
7. Ajouter des projets : chaque sauvegarde commit sur `main` et Netlify redéploie automatiquement le site

Documentation Decap CMS : [decapcms.org](https://decapcms.org/docs/)

# Jonathan Rabemananoro — Portfolio & CV

Site personnel : **Directeur de projet · Architecte IA · Formateur · Expert certifié**.

🔗 En ligne : <https://jonathan-dady.github.io/cv_jonathan_rabemananoro/>

## Structure

```text
index.html              Page unique : rôles, méthode, réalisations, formations,
                        certifications, parcours, formation, compétences, contact
data/projects.json      Cas d'usage affichés dans « Réalisations »
assets/css/main.css     Styles (thème, responsive, impression A4)
assets/js/main.js       Navigation, filtres et recherche des projets
assets/img/favicon.svg  Favicon
profile_jonathan.jpg    Portrait du hero (et image de partage)
profile_jonathan.jpeg   Portrait de la section contact
portfolio/index.html    Redirige l'ancienne URL /portfolio/ vers #realisations
.nojekyll               Sert le site tel quel sur GitHub Pages
```

Site 100 % statique : HTML, CSS et JavaScript, sans build ni dépendance.

## Ajouter ou modifier un projet

Éditez `data/projects.json`. Chaque entrée :

| Champ         | Description |
|---------------|-------------|
| `id`          | Identifiant unique (kebab-case) |
| `titre`       | Nom du cas d'usage |
| `domaine`     | Petit libellé au-dessus du titre |
| `famille`     | Filtre de domaine : `relation-client`, `documents`, `rh`, `ecommerce`, `vision`, `plateformes` |
| `contexte`    | `Mission client`, `Projet pilote`, `R&D interne` ou `Transverse` |
| `roles`       | Liste parmi `direction`, `architecte`, `formateur` |
| `description` | Une ou deux phrases |
| `impact`      | Résultat ou KPI |
| `benchmark`   | `true` si l'impact est un chiffre de marché et non un résultat mesuré (affiche un badge) |
| `tags`        | Mots-clés (pris en compte par la recherche) |
| `featured`    | `true` pour afficher le projet dans les études de cas en tête de section |

Le nombre de cas d'usage affiché dans le hero se met à jour automatiquement.

## Prévisualiser en local

Les projets sont chargés via `fetch`, il faut donc un petit serveur web (ouvrir le fichier directement ne charge pas les projets) :

```bash
python -m http.server 8000
# puis ouvrir localhost:8000 dans le navigateur
```

## Publication (GitHub Pages)

Settings → Pages → *Deploy from a branch* → branche `main`, dossier `/ (root)`.
Chaque push sur `main` met le site à jour.

## PDF

Le bouton « Imprimer / enregistrer en PDF » du pied de page utilise une feuille de style d'impression A4.

## Contact

- Email : jonathanrabemananoro@gmail.com
- LinkedIn : [jonathan-rabemananoro](https://www.linkedin.com/in/jonathan-rabemananoro/)

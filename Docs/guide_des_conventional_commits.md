# Convention de Commits (Conventional Commits)

Ce document définit les règles de rédaction des messages de commit pour ce projet. Il s'appuie sur la spécification [Conventional Commits v1.0.0](https://www.conventionalcommits.org/fr/v1.0.0/).

L'objectif est de garder un historique Git **lisible**, **cohérent** à plusieurs, et de faciliter la génération automatique de notes de version (*changelogs*).

---

## Structure d'un message de commit

Chaque message de commit doit respecter le format suivant :

```text
<type>(<scope optionnel>): <description courte>

[corps optionnel]

[pied de page optionnel]
```

> **Note :** Seuls le `<type>` et la `<description courte>` sont obligatoires.

---

## Les types de commits

| Type | Usage | Impact sur la version (SemVer) |
| :--- | :--- | :--- |
| **`feat`** | Ajout d'une nouvelle fonctionnalité | `MINOR` (ex: `1.1.0` -> `1.2.0`) |
| **`fix`** | Correction d'un bug | `PATCH` (ex: `1.1.0` -> `1.1.1`) |
| **`docs`** | Ajout ou modification de documentation uniquement | Aucun |
| **`style`** | Changements de formatage sans impact sur le code (espaces, indentations, points-virgules) | Aucun |
| **`refactor`** | Modification du code qui ne corrige pas de bug et n'ajoute pas de fonctionnalité | Aucun |
| **`perf`** | Modification du code améliorant les performances | `PATCH` |
| **`test`** | Ajout ou correction de tests unitaires / d'intégration | Aucun |
| **`build`** | Changements affectant le système de build ou les dépendances externes (npm, pip, Docker...) | Aucun |
| **`ci`** | Modifications des fichiers et scripts d'intégration continue (GitHub Actions, GitLab CI...) | Aucun |
| **`chore`** | Tâches de maintenance diverses ne modifiant ni le code source ni les tests (ex: `.gitignore`) | Aucun |
| **`revert`** | Annulation d'un commit précédent | Selon le commit annulé |

---

## Le scope (portée)

Le **scope** est facultatif, mais fortement recommandé dans un projet découpé en plusieurs modules. Il se place entre parenthèses juste après le type et précise la partie du projet concernée.

**Exemples de scopes adaptés à un projet modulaire :**
* `module-1`, `module-2`, `module-3`, `module-4` (ou directement le nom métier : `auth`, `panier`, `catalogue`, `paiement`)
* `api`, `ui`, `db`, `config`, `router`

Exemple : `feat(auth): ajoute la connexion par jeton JWT`

---

## Règles de rédaction

1. **Langue et temps :** Utilisez l'impératif ou le présent de l'indicatif de manière uniforme dans tout le projet (ex: *"ajoute..."*, *"corrige..."* plutôt que *"ajouté"* ou *"j'ai corrigé"*).
2. **Minuscule au début :** Ne mettez pas de majuscule au premier mot de la description après les deux-points.
3. **Pas de point final :** Ne terminez pas la ligne de description par un point (`.`).
4. **Concision :** Gardez la première ligne en dessous de **72 caractères** (idéalement autour de 50).
5. **Un commit = une intention logique :** Évitez de mélanger une nouvelle fonctionnalité et une correction de bug non liée dans le même commit.

---

## Changements majeurs (Breaking Changes)

Un *Breaking Change* est une modification qui casse la rétrocompatibilité (changement de signature d'une fonction partagée, modification d'une route API, changement de schéma de base de données). Il déclenche une montée de version **`MAJOR`** (ex: `1.2.0` -> `2.0.0`).

Deux façons de le signaler (combinables) :

1. Ajouter un **`!`** juste avant les deux-points :
   ```text
   feat(api)!: remplace l'authentification par session par OAuth2
   ```

2. Ajouter un pied de page commençant par **`BREAKING CHANGE:`** :
   ```text
   refactor(module-2): change le format de retour du service utilisateur

   BREAKING CHANGE: la fonction getUser() retourne désormais un objet contenant
   les clés `id` et `profile` au lieu d'un tableau plat.
   ```

---

## Exemples concrets

### Commit simple
```text
fix: corrige la faute de frappe sur le bouton de validation
```

### Commit avec scope
```text
feat(module-1): ajoute le filtrage des résultats par date
```

### Commit complet (avec corps et référence d'issue)
```text
fix(module-3): empêche le double envoi du formulaire au clic rapide

Le bouton de soumission restait actif pendant la requête réseau, ce qui
provoquait la création d'entrées en double dans la base de données.
Le bouton est désormais désactivé jusqu'à réception de la réponse.

Closes #14
```

### Bonnes vs mauvaises pratiques

| À éviter | À privilégier |
| :--- | :--- |
| `update` | `feat(module-2): ajoute l'export des données au format CSV` |
| `fix bug` | `fix(auth): corrige l'expiration prématurée de la session` |
| `truc qui marche enfin` | `refactor(ui): simplifie la gestion de l'état de la modale` |
| `Ajout du readme.` | `docs: ajoute les instructions d'installation dans le README` |

---

## Mémo rapide

```bash
# Nouvelle fonctionnalité sur un module
git commit -m "feat(module-1): ajoute le formulaire d'inscription"

# Correction de bug
git commit -m "fix(module-2): corrige le calcul de la TVA"

# Mise à jour de documentation
git commit -m "docs: documente les variables d'environnement"

# Réorganisation du code sans changement de comportement
git commit -m "refactor(module-4): extrait la validation dans un utilitaire dédié"

# Changement majeur (Breaking Change)
git commit -m "feat(api)!: passe les endpoints en v2"
```

---

## Aller plus loin (optionnel)

Pour appliquer cette convention sans effort au quotidien :
* **Dans VS Code :** installez l'extension *Conventional Commits* pour générer vos messages via une interface guidée.
* **Automatisation (projets Node.js) :** combinez **Husky** et **Commitlint** pour bloquer automatiquement tout commit qui ne respecte pas ce format.
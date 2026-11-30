# Guide Git — Branches, Push et Fusion vers `main`

Ce guide rassemble les commandes essentielles pour collaborer efficacement à deux sur ce projet sans écraser le travail de l'autre.

> **Règle d'or :** on développe toujours sur une **branche dédiée** (une branche par module ou fonctionnalité) et on garde `main` propre et fonctionnelle. Pour rédiger vos messages de commit, référez-vous au fichier [`COMMIT_CONVENTIONS.md`](./COMMIT_CONVENTIONS.md).

---

## 1. Démarrer une nouvelle branche

Avant de créer une branche, repartez toujours d'un `main` à jour :

```bash
git switch main
git pull origin main
git switch -c feat/nom-du-module
```

> **Astuce :** pour voir les branches créées par votre binôme sur GitHub, récupérez d'abord les références distantes :
> ```bash
> git fetch origin
> git branch -a
> ```

---

## 2. Pousser (`push`) sur sa branche

### En ligne de commande (Terminal)

1. **Vérifier sur quelle branche vous êtes :**
   ```bash
   git status
   ```
   *(Si vous n'êtes pas sur la bonne branche, changez avec `git switch feat/nom-du-module`.)*

2. **Ajouter et enregistrer vos modifications (commit) :**
   ```bash
   git add .
   git commit -m "feat(module): description courte de la modification"
   ```

3. **Envoyer sur GitHub :**
   * **Premier push** d'une nouvelle branche (pour la publier sur GitHub) :
     ```bash
     git push -u origin feat/nom-du-module
     ```
   * **Pushs suivants** sur cette même branche :
     ```bash
     git push
     ```

### Dans VS Code

1. Vérifiez le nom de la branche active **en bas à gauche** de la fenêtre.
2. Ouvrez l'onglet **Contrôle de code source** (`Ctrl + Shift + G`).
3. Saisissez votre message de commit et cliquez sur **Valider (Commit)**.
4. Cliquez sur **Publier la branche (Publish Branch)** la première fois, puis sur **Synchroniser les modifications (Sync Changes)** les fois suivantes.

---

## 3. Récupérer les nouveautés de `main` dans sa branche

Si votre binôme a fusionné son module sur `main` pendant que vous travailliez, intégrez ses changements dans votre branche avant de demander une fusion :

```bash
git fetch origin
git merge origin/main
```

En cas de conflit, corrigez les fichiers signalés, puis validez la résolution :

```bash
git add .
git commit -m "chore: résout les conflits avec main"
git push
```

---

## 4. Envoyer son travail sur `main`

Une fois votre module terminé et poussé sur votre branche, deux méthodes permettent de l'intégrer à `main`.

### Méthode A : Via une Pull Request sur GitHub (recommandée)

C'est la méthode la plus sûre à deux : elle permet de relire les modifications avant la fusion.

1. Assurez-vous que votre branche est bien poussée (`git push`).
2. Sur GitHub, ouvrez l'onglet **Pull requests** puis cliquez sur **New pull request**.
3. Sélectionnez :
   * **base :** `main`
   * **compare :** `feat/nom-du-module`
4. Cliquez sur **Create pull request**, vérifiez les fichiers modifiés, puis cliquez sur **Merge pull request** → **Confirm merge**.
5. **Nettoyez votre copie locale** une fois la PR fusionnée :
   ```bash
   git switch main
   git pull origin main
   git branch -d feat/nom-du-module
   ```

### Méthode B : Fusion et push depuis le terminal

Si vous préférez fusionner directement depuis votre PC :

1. **Basculer sur `main` et mettre à jour :**
   ```bash
   git switch main
   git pull origin main
   ```

2. **Fusionner votre branche dans `main` :**
   ```bash
   git merge feat/nom-du-module
   ```

3. **Pousser `main` sur GitHub :**
   ```bash
   git push origin main
   ```

4. **Supprimer l'ancienne branche (optionnel, une fois terminée) :**
   ```bash
   git branch -d feat/nom-du-module
   git push origin --delete feat/nom-du-module
   ```

### Cas exceptionnel : modifier et pousser directement sur `main`

À réserver aux corrections mineures (ex. faute de frappe dans le `README.md`) :

```bash
git switch main
git pull origin main
git add .
git commit -m "docs: corrige une coquille dans le README"
git push origin main
```

---

## 5. Dépannage rapide

| Problème | Cause probable | Solution |
| :--- | :--- | :--- |
| **Ma branche est dans VS Code mais pas sur GitHub** | Elle n'existe encore qu'en local. | Lancer `git push -u origin HEAD` ou cliquer sur **Publier la branche** dans VS Code. |
| **Erreur `403` / Permission denied au push** | Le compte n'a pas les droits d'écriture sur le dépôt. | Ajouter le binôme dans *Settings → Collaborators* sur GitHub et accepter l'invitation. |
| **Erreur `rejected (non-fast-forward)` au push** | GitHub contient des commits que vous n'avez pas encore en local. | Lancer `git pull` avant de refaire `git push`. |
| **Je ne vois pas la branche de mon binôme** | Les références locales ne sont pas à jour. | Lancer `git fetch origin` puis `git branch -a`. |

---

## 6. Mémo des commandes essentielles

```bash
# Voir l'état actuel et la branche active
git status

# Changer de branche
git switch <nom-branche>

# Créer une nouvelle branche depuis main à jour
git switch main && git pull origin main && git switch -c feat/<module>

# Enregistrer et pousser sur sa branche
git add .
git commit -m "feat(<module>): <description>"
git push -u origin HEAD

# Mettre à jour sa branche avec le dernier main
git fetch origin && git merge origin/main

# Mettre à jour main après une fusion sur GitHub
git switch main && git pull origin main
```
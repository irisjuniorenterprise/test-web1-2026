# Session de test HTML / CSS / JS — Site IRIS Junior Entreprise (80 minutes)

**Consultants : Khaireddine, Firas, Nour, Emna, Ramy.** Lisez tout l'énoncé avant de commencer.

---


## 1. Contexte et durée

- **Public** : 5 consultants IT d'IRIS Junior Entreprise : **Khaireddine, Firas, Nour, Emna, Ramy**.
- **Durée totale** : **1 h 20 min (80 minutes)**, chrono compris, déroulé en section 7.
- **Règle de session** : **1 page par consultant**. Deux consultants ne travaillent jamais sur la
  même page.
- **Base pédagogique** : le support IRIS « HTML / CSS / JS » (sémantique HTML5, reset CSS,
  variables `:root`, Flexbox, media queries, `addEventListener`, `textContent`, `defer`).
- **Stack** : HTML5 + CSS3 + JavaScript vanilla. Aucun framework, aucun bundler.
- **Terminal** : **PowerShell** (Windows). Ouvrir le terminal intégré de VS Code (menu *Terminal → New Terminal*, qui lance PowerShell par défaut). Toutes les commandes de ce document sont écrites pour PowerShell.
- **Différences avec bash à connaître** :
  - Pour enchaîner deux commandes, utiliser `;` et non `&&`.
  - Créer un dossier : `New-Item -ItemType Directory nom-du-dossier` (ou `mkdir nom-du-dossier`, qui fonctionne aussi).
  - Changer de dossier : `Set-Location nom-du-dossier` (ou `cd nom-du-dossier`).
  - Les commandes `git` sont identiques sous PowerShell.

---

## 2. Principe d'isolation (pour éviter les conflits Git)

Chaque consultant ne modifie **que les fichiers de sa page** :

| Type de fichier | Propriétaire | Modifiable par le consultant ? |
|---|---|---|
| `styles/style.css` (base partagée) | Facilitateur | **Non** — figé, déjà complet |
| `images/logo-iris.png` | Facilitateur | Non |
| `<page>.html` | Consultant de la page | **Oui**, uniquement sa page |
| `styles/<slug>.css` | Consultant de la page | **Oui** |
| `js/<slug>.js` | Consultant de la page | **Oui** |

Conséquence : les 5 branches modifient des fichiers **différents**. Aucun conflit de merge n'est
attendu, quel que soit l'ordre de merge.

---

## 3. Contraintes globales

1. **HTML** : `<!DOCTYPE html>`, `<html lang="fr">`, `<meta charset="UTF-8">`,
   `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
   Balises sémantiques : `header`, `nav`, `main`, `section`, `footer`.
2. **Un seul `<h1>`** par page, pas de saut de niveau de titre.
3. **Aucun style inline** et **aucun `!important`**.
4. **Scripts** : toujours `defer`, dans le `<head>`.
5. **Chemins relatifs** uniquement.
6. **Couleurs** : uniquement via les variables `:root` (section 6, étape 2). Aucune couleur
   hexadécimale codée en dur dans les composants de la page.
7. **JavaScript simple** : `document.getElementById`, `addEventListener`, `textContent`,
   `function`, `if`. Pas de `fetch`, `localStorage`, `async`, classes ni modules.
8. **Accessibilité** : `alt` sur chaque image, textes de lien explicites, `rel="noopener noreferrer"`
   sur tout lien `target="_blank"`.
9. **Validation** : HTML sans erreur sur validator.w3.org.

---

## 4. Arborescence

```
test-web1-2026/
├── index.html              ← Accueil          (Khaireddine)
├── a-propos.html           ← À propos         (Firas)
├── competences.html        ← Compétences      (Nour)
├── projets.html            ← Projets          (Emna)
├── contact.html            ← Contact          (Ramy)
├── styles/
│   ├── style.css           ← base partagée, COMPLÈTE (facilitateur)
│   ├── accueil.css         ← Khaireddine
│   ├── a-propos.css        ← Firas
│   ├── competences.css     ← Nour
│   ├── projets.css         ← Emna
│   └── contact.css         ← Ramy
├── js/
│   ├── accueil.js          ← Khaireddine
│   ├── a-propos.js         ← Firas
│   ├── competences.js      ← Nour
│   ├── projets.js          ← Emna
│   └── contact.js          ← Ramy
├── images/
│   └── logo-iris.png       ← logo IRIS (à fournir)
├── .gitignore
└── README.md
```

---

## 5. Affectation : un consultant = une page = toutes les tâches de cette page

| Consultant | Page | Slug (fichiers) | `<h1>` | Libellé du bouton | Message affiché au clic |
|---|---|---|---|---|---|
| **Khaireddine** | `index.html` | `accueil` | Bienvenue chez IRIS Junior Entreprise | Dire bonjour | Bienvenue chez IRIS Junior Entreprise ! |
| **Firas** | `a-propos.html` | `a-propos` | À propos d'IRIS | Découvrir | Bienvenue sur la page À propos ! |
| **Nour** | `competences.html` | `competences` | Nos compétences | Afficher | Bienvenue sur la page Compétences ! |
| **Emna** | `projets.html` | `projets` | Nos projets | Voir | Bienvenue sur la page Projets ! |
| **Ramy** | `contact.html` | `contact` | Nous contacter | Envoyer un signal | Bienvenue sur la page Contact ! |

Les 5 tâches (T1 à T5) s'appliquent à **chaque** page, mais une seule personne les réalise sur sa page.

---

## 6. Squelette du projet (déjà présent dans le dépôt)

Le dépôt contient déjà ces fichiers. Ne les recréez pas : ils contiennent les `TODO` de votre page. Dans les gabarits ci-dessous, les valeurs entre `<...>` correspondent à votre ligne du tableau de la section 5.

### Étape 1 — Récupérer le dépôt

```powershell
git clone https://github.com/irisjuniorenterprise/test-web1-2026.git
Set-Location test-web1-2026
```

### Étape 2 — `styles/style.css` (fichier commun, ne pas modifier)

```css
/* ===== 1. RESET ===== */
* { margin: 0; padding: 0; box-sizing: border-box; }

/* ===== 2. VARIABLES (imposées, noms et valeurs fixes) ===== */
:root {
  --primary: #1a3969;
  --on-primary: #ffffff;
  --secondary: #ff6633;
  --on-secondary: #ffffff;
  --accent: #5ab8de;
  --on-accent: #ffffff;
}

/* ===== 3. BASE ===== */
body {
  font-family: 'Montserrat', Arial, sans-serif;
  line-height: 1.6;
  color: #1e293b;
  background: #f8fafc;
}

/* ===== 4. HEADER (disposition seulement, couleurs à définir par le consultant) ===== */
.site-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

/* ===== 5. NAVIGATION ===== */
.nav-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  list-style: none;
}
.nav-links a { text-decoration: none; font-weight: 700; }

/* ===== 6. CONTENU ===== */
main { max-width: 900px; margin: 0 auto; padding: 20px; }
section {
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* ===== 7. FOOTER (disposition seulement) ===== */
.site-footer { padding: 20px; text-align: center; }
.social-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  list-style: none;
  margin-top: 12px;
}

/* ===== 8. ACCESSIBILITÉ ===== */
:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }

/* ===== 9. DESKTOP (>= 768px) ===== */
@media (min-width: 768px) {
  .site-header { flex-direction: row; justify-content: space-between; }
  .nav-links { flex-direction: row; }
}
```

### Étape 3 — Les 5 pages (gabarit)

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><titre> | IRIS Junior Entreprise</title>
  <!-- TODO T1 : lier styles/style.css, styles/<slug>.css
       et js/<slug>.js (avec defer). -->
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <!-- TODO T2 : 5 liens <li><a> vers les 5 pages -->
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1><h1></h1>
      <p>Contenu de présentation de la page <titre>.</p>
      <button id="btn-action" type="button"><libellé du bouton></button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <!-- TODO T3 : réseaux sociaux dans la liste ci-dessous -->
    <ul class="social-links">
    </ul>
  </footer>
</body>
</html>
```

### Étape 4 — Vos fichiers (vides, avec leur TODO)

Vos fichiers sont présents dans le dépôt avec le commentaire suivant :

`styles/<slug>.css` :
```css
/* TODO T4 : appliquer les variables de couleur à la page <titre>. */
```

`js/<slug>.js` :
```javascript
// TODO T5 : écrire la fonction afficherMessage(texte)
// et brancher le bouton #btn-action (événement 'click').
```

### Étape 5 — Déjà réalisé par le facilitateur

Le commit initial sur `main` et la protection de la branche `main` sont faits avant la session. Vous ne commitez jamais sur `main`.

---

## 7. Déroulé chronométré (80 minutes)

| Minutes | Étape | Ce que fait le consultant |
|---|---|---|
| 00 – 05 | Mise en place | Cloner le dépôt, créer sa branche |
| 05 – 15 | **T1** Liaison CSS / JS | Lier les 3 fichiers dans le `<head>` de sa page, commit |
| 15 – 30 | **T2** Navigation | Compléter la liste des 5 liens + page active, commit |
| 30 – 40 | **T3** Réseaux sociaux | Compléter le footer, commit |
| 40 – 55 | **T4** Couleurs via variables | Styler header, liens, bouton, footer avec `var(--...)`, commit |
| 55 – 70 | **T5** Fonction JS | Écrire `afficherMessage` et brancher le bouton, commit |
| 70 – 78 | Publication | `git push`, ouvrir la Pull Request |
| 78 – 80 | Clôture | Le facilitateur valide et merge les PR |

Règle de temps : si un consultant n'a pas fini une tâche à la minute indiquée, il commit ce qui
fonctionne, passe à la tâche suivante et revient ensuite. Un commit partiel vaut mieux qu'aucun commit.

---

## 8. Tâches détaillées (à appliquer sur **sa** page)

Dans toutes les tâches : travailler uniquement dans le fichier HTML de la page, `styles/<slug>.css`
et `js/<slug>.js`.

### T1 — Lier HTML à CSS et JS externes (10 min)

- Dans le `<head>`, remplacer le bloc `TODO T1` par trois lignes :
  - `<link>` vers `styles/style.css` (base partagée, **avant**)
  - `<link>` vers `styles/<slug>.css`
  - `<script>` vers `js/<slug>.js` avec l'attribut `defer`
- Vérifier avec **F12 → Network** que les 3 fichiers répondent **200**.

```powershell
git checkout -b feature/<slug>-<prenom>
git add <page>.html
git commit -m "feat(html-assets) : add css and js links"
```

### T2 — Navigation du header (15 min)

- Dans `<ul class="nav-links">`, ajouter 5 éléments `<li>` avec un `<a href="...">` vers les 5 pages,
  dans l'ordre : Accueil, À propos, Compétences, Projets, Contact.
- Sur la page du consultant, le lien de la page courante porte `aria-current="page"`.
- Cliquer sur chaque lien : aucun lien cassé.

```powershell
git add <page>.html
git commit -m "feat(header-navigation) : add navigation links"
```

### T3 — Réseaux sociaux IRIS dans le footer (10 min)

Dans `<ul class="social-links">`, ajouter un `<li>` par réseau. **N'inventer aucune URL.**

| Réseau | Lien à utiliser |
|---|---|
| Email | `mailto:it.irisje@gmail.com` |
| GitHub | `https://github.com/irisjuniorenterprise` (+ `target="_blank"` et `rel="noopener noreferrer"`) |
| LinkedIn | URL fournie par le facilitateur ; sinon `href="#"` avec un commentaire `TODO` |
| Instagram | URL fournie par le facilitateur ; sinon `href="#"` avec un commentaire `TODO` |

Chaque lien a un `aria-label` explicite (ex. `aria-label="GitHub IRIS Junior Entreprise"`).

```powershell
git add <page>.html
git commit -m "feat(footer-social) : add social links"
```

### T4 — Couleurs via les variables CSS (15 min)

Dans `styles/<slug>.css`, utiliser **uniquement** les variables de `:root` :

- **Header** (`.site-header`) : fond `var(--primary)`, texte `var(--on-primary)`.
- **Liens de navigation** (`.nav-links a`) : texte `var(--on-primary)`, au survol (`:hover`) texte `var(--secondary)`.
- **Bouton** (`#btn-action`) : fond `var(--accent)`, texte `var(--on-accent)`, au survol fond `var(--secondary)`, texte `var(--on-secondary)`.
- **Footer** (`.site-footer`) : fond `var(--primary)`, texte `var(--on-primary)`.
- **Liens du footer** (`.social-links a`) : texte `var(--on-primary)`, sans soulignement.

Contrôles avant commit :
- Aucune couleur hexadécimale dans `styles/<slug>.css`.
- Contraste texte / fond au moins 4,5:1.
- Modifier `--primary` dans le `:root` de `style.css` en local doit changer le header et le footer (test rapide, ne pas commit ce test).

```powershell
git add styles/<slug>.css
git commit -m "style(header) : add style"
git add styles/<slug>.css
git commit -m "style(footer) : add style"
```

Si les deux styles sont faits dans le même fichier, deux commits séparés restent attendus : utiliser
`git add -p` pour ne sélectionner que les lignes du header, puis celles du footer.

### T5 — Une fonction JavaScript simple (15 min)

Dans `js/<slug>.js` :

- Écrire `function afficherMessage(texte)` qui remplace le contenu texte de `#message-zone`
  (utiliser `textContent`, **jamais** `innerHTML`).
- Écouter le clic sur `#btn-action` (`addEventListener('click', ...)`) et appeler
  `afficherMessage` avec le message de la table de la section 5.
- Le code doit fonctionner sans erreur console, même si l'élément n'existe pas : protéger
  l'écoute avec un `if`.

Test : un clic affiche le message. F12 → Console : aucune erreur rouge.

```powershell
git add js/<slug>.js
git commit -m "feat(js-welcome) : add welcome function"
```

### Publication (en fin de session, 70–78 min)

```powershell
git log --oneline
git status
git push -u origin feature/<slug>-<prenom>
```

Sur GitHub : **Compare & pull request**.
- Base : `main` — Compare : `feature/<slug>-<prenom>`.
- Titre : celui du premier commit de T1.
- Description : 2 lignes (page concernée, tâches faites).
- Aucune relecture croisée n'est demandée pendant la session : le facilitateur relit et merge.

---

## 9. Workflow Git (rappel)

### 9.1 Règles d'or

- **Jamais** de `git push` sur `main`. `main` est protégée.
- Une **branche par consultant** : `feature/<slug>-<prenom>`.
- Une **Pull Request** par branche, un **merge** par le facilitateur.

### 9.2 Format des messages de commit

| Type | Format | Exemple |
|---|---|---|
| Fonctionnalité | `feat(feature-name) : add feature` | `feat(header-navigation) : add navigation links` |
| Style | `style(component) : add style` | `style(footer) : add style` |

### 9.3 Commandes de référence

| Commande | Rôle |
|---|---|
| `git clone https://github.com/irisjuniorenterprise/test-web1-2026.git` | récupérer le dépôt |
| `git checkout -b feature/<slug>-<prenom>` | créer et prendre sa branche |
| `git status` | voir les fichiers modifiés |
| `git add <fichiers>` | préparer des fichiers précis |
| `git commit -m "type(nom) : add ..."` | enregistrer une étape |
| `git log --oneline` | vérifier l'historique |
| `git push -u origin <branche>` | publier la branche (1re fois) |
| `git push` | publier les commits suivants |

### 9.4 Si la branche `main` a changé pendant la session

```powershell
git checkout main
git pull origin main
git checkout feature/<slug>-<prenom>
git merge main
```

Les fichiers étant séparés par consultant, ce cas ne doit pas produire de conflit. Si un conflit
apparaît, le consultant le signale au facilitateur plutôt que de forcer.

---

## 10. Validation

### 10.1 Checklist par consultant (à cocher avant la PR)

- [ ] `<head>` : `style.css`, `<slug>.css` et `<slug>.js` (defer) chargés, réponse 200
- [ ] Header : 5 liens, `aria-current="page"` sur la page courante seulement
- [ ] Footer : 4 réseaux, liens externes avec `rel="noopener noreferrer"`
- [ ] Couleurs : uniquement via `var(--...)`, contraste ≥ 4,5:1
- [ ] Bouton : message affiché au clic, console sans erreur
- [ ] Un seul `<h1>`, HTML valide W3C
- [ ] Page lisible en mobile (réduire la fenêtre)
- [ ] `git log --oneline` : commits `feat(...)` et `style(...)` présents
- [ ] Branche poussée et PR ouverte


---

*L'artisanat se partage.*
— IRIS Junior Entreprise · Équipe IT · 2026 · #ToTheNEXTLevel

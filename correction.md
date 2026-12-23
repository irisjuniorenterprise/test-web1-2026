# Correction — Session de test HTML / CSS / JS (IRIS Junior Entreprise)

> Document de correction, à destination du facilitateur uniquement. Ne pas distribuer aux consultants
> avant la fin de la session.

## 1. Vue d'ensemble

| Consultant | Page | Fichiers corrigés |
|---|---|---|
| Khaireddine | `index.html` | `index.html`, `styles/accueil.css`, `js/accueil.js` |
| Firas | `a-propos.html` | `a-propos.html`, `styles/a-propos.css`, `js/a-propos.js` |
| Nour | `competences.html` | `competences.html`, `styles/competences.css`, `js/competences.js` |
| Emna | `projets.html` | `projets.html`, `styles/projets.css`, `js/projets.js` |
| Ramy | `contact.html` | `contact.html`, `styles/contact.css`, `js/contact.js` |

Le fichier `styles/style.css` (base partagée) n'est pas corrigé ici : il est fourni complet par le
facilitateur et contient uniquement le reset, les variables `:root`, la mise en page et le responsive.

Les variables imposées sont utilisées partout via `var(--...)` :

```css
:root {
  --primary: #1a3969;
  --on-primary: #ffffff;
  --secondary: #ff6633;
  --on-secondary: #ffffff;
  --accent: #5ab8de;
  --on-accent: #ffffff;
}
```

## 2. Correction par page

Chaque section contient le fichier HTML complet de la page, son fichier CSS propre et son fichier JS propre.

---

## 2.1 Khaireddine — `index.html`

### Fichier `index.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accueil | IRIS Junior Entreprise</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/accueil.css">
  <script src="js/accueil.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <li><a href="index.html" aria-current="page">Accueil</a></li>
        <li><a href="a-propos.html">À propos</a></li>
        <li><a href="competences.html">Compétences</a></li>
        <li><a href="projets.html">Projets</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1>Bienvenue chez IRIS Junior Entreprise</h1>
      <p>Contenu de présentation de la page Accueil.</p>
      <button id="btn-action" type="button">Dire bonjour</button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <ul class="social-links">
      <li><a href="mailto:it.irisje@gmail.com" aria-label="Envoyer un email à IRIS Junior Entreprise">Email</a></li>
      <li><a href="https://github.com/irisjuniorenterprise" target="_blank" rel="noopener noreferrer" aria-label="GitHub IRIS Junior Entreprise">GitHub</a></li>
      <!-- URL LinkedIn à fournir par le facilitateur -->
      <li><a href="#" aria-label="LinkedIn IRIS Junior Entreprise">LinkedIn</a></li>
      <!-- URL Instagram à fournir par le facilitateur -->
      <li><a href="#" aria-label="Instagram IRIS Junior Entreprise">Instagram</a></li>
    </ul>
  </footer>
</body>
</html>
```

### Fichier `styles/accueil.css`

```css
/* ===== Accueil : couleurs via les variables de :root ===== */

.site-header {
  background: var(--primary);
  color: var(--on-primary);
}

.nav-links a {
  color: var(--on-primary);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--secondary);
}

#btn-action {
  background: var(--accent);
  color: var(--on-accent);
  border: 0;
  padding: 10px 20px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

#btn-action:hover {
  background: var(--secondary);
  color: var(--on-secondary);
}

.site-footer {
  background: var(--primary);
  color: var(--on-primary);
}

.social-links a {
  color: var(--on-primary);
  text-decoration: none;
}
```

### Fichier `js/accueil.js`

```javascript
// Fonction : affiche un message dans la zone prévue à cet effet
function afficherMessage(texte) {
  document.getElementById('message-zone').textContent = texte;
}

// Écoute du clic sur le bouton (protégée : pas d'erreur si l'élément est absent)
const bouton = document.getElementById('btn-action');
if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue chez IRIS Junior Entreprise !');
  });
}
```

---

## 2.2 Firas — `a-propos.html`

### Fichier `a-propos.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>À propos | IRIS Junior Entreprise</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/a-propos.css">
  <script src="js/a-propos.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="a-propos.html" aria-current="page">À propos</a></li>
        <li><a href="competences.html">Compétences</a></li>
        <li><a href="projets.html">Projets</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1>À propos d'IRIS</h1>
      <p>Contenu de présentation de la page À propos.</p>
      <button id="btn-action" type="button">Découvrir</button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <ul class="social-links">
      <li><a href="mailto:it.irisje@gmail.com" aria-label="Envoyer un email à IRIS Junior Entreprise">Email</a></li>
      <li><a href="https://github.com/irisjuniorenterprise" target="_blank" rel="noopener noreferrer" aria-label="GitHub IRIS Junior Entreprise">GitHub</a></li>
      <!-- URL LinkedIn à fournir par le facilitateur -->
      <li><a href="#" aria-label="LinkedIn IRIS Junior Entreprise">LinkedIn</a></li>
      <!-- URL Instagram à fournir par le facilitateur -->
      <li><a href="#" aria-label="Instagram IRIS Junior Entreprise">Instagram</a></li>
    </ul>
  </footer>
</body>
</html>
```

### Fichier `styles/a-propos.css`

```css
/* ===== À propos : couleurs via les variables de :root ===== */

.site-header {
  background: var(--primary);
  color: var(--on-primary);
}

.nav-links a {
  color: var(--on-primary);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--secondary);
}

#btn-action {
  background: var(--accent);
  color: var(--on-accent);
  border: 0;
  padding: 10px 20px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

#btn-action:hover {
  background: var(--secondary);
  color: var(--on-secondary);
}

.site-footer {
  background: var(--primary);
  color: var(--on-primary);
}

.social-links a {
  color: var(--on-primary);
  text-decoration: none;
}
```

### Fichier `js/a-propos.js`

```javascript
// Fonction : affiche un message dans la zone prévue à cet effet
function afficherMessage(texte) {
  document.getElementById('message-zone').textContent = texte;
}

// Écoute du clic sur le bouton (protégée : pas d'erreur si l'élément est absent)
const bouton = document.getElementById('btn-action');
if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue sur la page À propos !');
  });
}
```

---

## 2.3 Nour — `competences.html`

### Fichier `competences.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Compétences | IRIS Junior Entreprise</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/competences.css">
  <script src="js/competences.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="a-propos.html">À propos</a></li>
        <li><a href="competences.html" aria-current="page">Compétences</a></li>
        <li><a href="projets.html">Projets</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1>Nos compétences</h1>
      <p>Contenu de présentation de la page Compétences.</p>
      <button id="btn-action" type="button">Afficher</button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <ul class="social-links">
      <li><a href="mailto:it.irisje@gmail.com" aria-label="Envoyer un email à IRIS Junior Entreprise">Email</a></li>
      <li><a href="https://github.com/irisjuniorenterprise" target="_blank" rel="noopener noreferrer" aria-label="GitHub IRIS Junior Entreprise">GitHub</a></li>
      <!-- URL LinkedIn à fournir par le facilitateur -->
      <li><a href="#" aria-label="LinkedIn IRIS Junior Entreprise">LinkedIn</a></li>
      <!-- URL Instagram à fournir par le facilitateur -->
      <li><a href="#" aria-label="Instagram IRIS Junior Entreprise">Instagram</a></li>
    </ul>
  </footer>
</body>
</html>
```

### Fichier `styles/competences.css`

```css
/* ===== Compétences : couleurs via les variables de :root ===== */

.site-header {
  background: var(--primary);
  color: var(--on-primary);
}

.nav-links a {
  color: var(--on-primary);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--secondary);
}

#btn-action {
  background: var(--accent);
  color: var(--on-accent);
  border: 0;
  padding: 10px 20px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

#btn-action:hover {
  background: var(--secondary);
  color: var(--on-secondary);
}

.site-footer {
  background: var(--primary);
  color: var(--on-primary);
}

.social-links a {
  color: var(--on-primary);
  text-decoration: none;
}
```

### Fichier `js/competences.js`

```javascript
// Fonction : affiche un message dans la zone prévue à cet effet
function afficherMessage(texte) {
  document.getElementById('message-zone').textContent = texte;
}

// Écoute du clic sur le bouton (protégée : pas d'erreur si l'élément est absent)
const bouton = document.getElementById('btn-action');
if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue sur la page Compétences !');
  });
}
```

---

## 2.4 Emna — `projets.html`

### Fichier `projets.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Projets | IRIS Junior Entreprise</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/projets.css">
  <script src="js/projets.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="a-propos.html">À propos</a></li>
        <li><a href="competences.html">Compétences</a></li>
        <li><a href="projets.html" aria-current="page">Projets</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1>Nos projets</h1>
      <p>Contenu de présentation de la page Projets.</p>
      <button id="btn-action" type="button">Voir</button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <ul class="social-links">
      <li><a href="mailto:it.irisje@gmail.com" aria-label="Envoyer un email à IRIS Junior Entreprise">Email</a></li>
      <li><a href="https://github.com/irisjuniorenterprise" target="_blank" rel="noopener noreferrer" aria-label="GitHub IRIS Junior Entreprise">GitHub</a></li>
      <!-- URL LinkedIn à fournir par le facilitateur -->
      <li><a href="#" aria-label="LinkedIn IRIS Junior Entreprise">LinkedIn</a></li>
      <!-- URL Instagram à fournir par le facilitateur -->
      <li><a href="#" aria-label="Instagram IRIS Junior Entreprise">Instagram</a></li>
    </ul>
  </footer>
</body>
</html>
```

### Fichier `styles/projets.css`

```css
/* ===== Projets : couleurs via les variables de :root ===== */

.site-header {
  background: var(--primary);
  color: var(--on-primary);
}

.nav-links a {
  color: var(--on-primary);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--secondary);
}

#btn-action {
  background: var(--accent);
  color: var(--on-accent);
  border: 0;
  padding: 10px 20px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

#btn-action:hover {
  background: var(--secondary);
  color: var(--on-secondary);
}

.site-footer {
  background: var(--primary);
  color: var(--on-primary);
}

.social-links a {
  color: var(--on-primary);
  text-decoration: none;
}
```

### Fichier `js/projets.js`

```javascript
// Fonction : affiche un message dans la zone prévue à cet effet
function afficherMessage(texte) {
  document.getElementById('message-zone').textContent = texte;
}

// Écoute du clic sur le bouton (protégée : pas d'erreur si l'élément est absent)
const bouton = document.getElementById('btn-action');
if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue sur la page Projets !');
  });
}
```

---

## 2.5 Ramy — `contact.html`

### Fichier `contact.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact | IRIS Junior Entreprise</title>
  <link rel="stylesheet" href="styles/style.css">
  <link rel="stylesheet" href="styles/contact.css">
  <script src="js/contact.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="logo" href="index.html">
      <img src="images/logo-iris.png" alt="Logo IRIS Junior Entreprise" width="60" height="60">
    </a>
    <nav class="site-nav" aria-label="Navigation principale">
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="a-propos.html">À propos</a></li>
        <li><a href="competences.html">Compétences</a></li>
        <li><a href="projets.html">Projets</a></li>
        <li><a href="contact.html" aria-current="page">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h1>Nous contacter</h1>
      <p>Contenu de présentation de la page Contact.</p>
      <button id="btn-action" type="button">Envoyer un signal</button>
      <p id="message-zone" role="status" aria-live="polite"></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 IRIS Junior Entreprise — #ToTheNEXTLevel</p>
    <ul class="social-links">
      <li><a href="mailto:it.irisje@gmail.com" aria-label="Envoyer un email à IRIS Junior Entreprise">Email</a></li>
      <li><a href="https://github.com/irisjuniorenterprise" target="_blank" rel="noopener noreferrer" aria-label="GitHub IRIS Junior Entreprise">GitHub</a></li>
      <!-- URL LinkedIn à fournir par le facilitateur -->
      <li><a href="#" aria-label="LinkedIn IRIS Junior Entreprise">LinkedIn</a></li>
      <!-- URL Instagram à fournir par le facilitateur -->
      <li><a href="#" aria-label="Instagram IRIS Junior Entreprise">Instagram</a></li>
    </ul>
  </footer>
</body>
</html>
```

### Fichier `styles/contact.css`

```css
/* ===== Contact : couleurs via les variables de :root ===== */

.site-header {
  background: var(--primary);
  color: var(--on-primary);
}

.nav-links a {
  color: var(--on-primary);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--secondary);
}

#btn-action {
  background: var(--accent);
  color: var(--on-accent);
  border: 0;
  padding: 10px 20px;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}

#btn-action:hover {
  background: var(--secondary);
  color: var(--on-secondary);
}

.site-footer {
  background: var(--primary);
  color: var(--on-primary);
}

.social-links a {
  color: var(--on-primary);
  text-decoration: none;
}
```

### Fichier `js/contact.js`

```javascript
// Fonction : affiche un message dans la zone prévue à cet effet
function afficherMessage(texte) {
  document.getElementById('message-zone').textContent = texte;
}

// Écoute du clic sur le bouton (protégée : pas d'erreur si l'élément est absent)
const bouton = document.getElementById('btn-action');
if (bouton) {
  bouton.addEventListener('click', function () {
    afficherMessage('Bienvenue sur la page Contact !');
  });
}
```

---

## 3. Points de correction par tâche

| Tâche | Points à vérifier | Erreur fréquente |
|---|---|---|
| **T1** Liaison CSS / JS | `style.css` avant `<slug>.css` ; `defer` sur le script ; Network en 200 | Oublier `defer`, chemin `../styles/` au lieu de `styles/` |
| **T2** Navigation | 5 `<li><a>` dans `.nav-links` ; un seul `aria-current="page"` par page | Mettre `aria-current` sur les 5 liens, liens vers `.html` absents |
| **T3** Réseaux sociaux | 4 liens dans `.social-links` ; `rel="noopener noreferrer"` sur les liens `_blank` | Inventer une URL LinkedIn ou Instagram |
| **T4** Couleurs | Uniquement `var(--...)` ; contraste ≥ 4,5:1 | Couleur hexadécimale codée en dur, texte blanc sur accent clair sans vérification |
| **T5** Fonction JS | `textContent` (pas `innerHTML`) ; `if (bouton)` ; message exact | Écrire le JS dans le `<head>` sans `defer` (`getElementById` renvoie `null`) |

## 4. Correction Git (PowerShell) — exemple pour un consultant

Exemple pour Khaireddine (page `index.html`). Adapter le nom de branche et de page pour les autres.

```powershell
git clone <url-du-depot>
Set-Location iris-site-test
git checkout -b feature/accueil-khaireddine

# T1
git add index.html
git commit -m "feat(html-assets) : add css and js links"

# T2
git add index.html
git commit -m "feat(header-navigation) : add navigation links"

# T3
git add index.html
git commit -m "feat(footer-social) : add social links"

# T4
git add styles/accueil.css
git commit -m "style(header) : add style"
git add styles/accueil.css
git commit -m "style(footer) : add style"

# T5
git add js/accueil.js
git commit -m "feat(js-welcome) : add welcome function"

# Vérification et publication
git log --oneline
git push -u origin feature/accueil-khaireddine
```

Résultat attendu dans `git log --oneline` (du plus récent au plus ancien) :

```
feat(js-welcome) : add welcome function
style(footer) : add style
style(header) : add style
feat(footer-social) : add social links
feat(header-navigation) : add navigation links
feat(html-assets) : add css and js links
feat(project-init) : add project skeleton
```

## 5. Grille d'évaluation rapide (facilitateur)

| Critère | Points |
|---|---|
| Liaison CSS / JS correcte (T1) | 10 |
| Navigation complète et page active (T2) | 15 |
| Footer réseaux sociaux (T3) | 10 |
| Couleurs uniquement via variables (T4) | 15 |
| Fonction JS fonctionnelle, console propre (T5) | 15 |
| HTML valide W3C, un seul `<h1>` | 10 |
| Historique Git propre, PR ouverte, aucun commit sur `main` | 15 |
| Responsive mobile / desktop | 10 |
| **Total** | **100** |

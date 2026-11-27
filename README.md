# 🚀 Architecture & Déploiement CI/CD — Vitrine Interactive

[![Verification de mon site](https://github.com)](https://github.com)
[![Deploiement du site](https://github.com)](https://github.com)
![GitHub Pages](https://shields.io)

Projet web interactif illustrant la mise en place complète d'une chaîne **d'Intégration Continue (CI)** et de **Déploiement Continu (CD)** avec **GitHub Actions**.

🔗 **Accéder au site déployé en direct :** [https://github.io](https://github.io)

---

## 🎯 Objectifs du projet

Ce projet a été conçu pour automatiser l'ensemble du cycle de vie d'une application web statique :
* **Contrôle de version (Git / GitHub) :** Structuration propre du dépôt et gestion des modifications sur la branche principale.
* **Intégration Continue (CI) :** Exécution automatique de vérifications sur un runner Ubuntu à chaque `push` (contrôle de l'existence des fichiers HTML/CSS/JS et vérification de l'intégrité des balises et liaisons).
* **Déploiement Continu (CD) :** Empaquetage automatique des fichiers sous forme d'artefact et mise en production instantanée sur **GitHub Pages** sans intervention manuelle.
* **Interface interactive :** Développement d'une vitrine moderne en thème sombre incluant un **simulateur de pipeline CI/CD** codé en JavaScript natif.

---

## ⚙️ Fonctionnement des Pipelines (GitHub Actions)

Le dépôt repose sur deux workflows YAML situés dans `.github/workflows/` :

| Workflow | Fichier | Rôle |
| :--- | :--- | :--- |
| **Verification de mon site (CI)** | `premier-test.yml` | Clone le dépôt (`actions/checkout@v4`), vérifie la présence de `index.html`, `style.css`, `script.js` et contrôle les liaisons internes. Bloque le statut en cas d'erreur. |
| **Deploiement du site (CD)** | `deploy.yml` | Prépare l'environnement GitHub Pages (`configure-pages`), génère l'artefact du site (`upload-pages-artifact`) et le publie en ligne (`deploy-pages`). |

---

## 🛠️ Technologies utilisées

* **Front-end :** HTML5, CSS3 (Variables CSS, Grid/Flexbox, Responsive Design), JavaScript (ES6+)
* **DevOps & Automatisation :** Git, GitHub Actions (YAML), GitHub Pages

---

## 📂 Structure du projet

```text
mon-premier-cicd/
├── .github/
│   └── workflows/
│       ├── premier-test.yml   # Pipeline de tests automatisés (CI)
│       └── deploy.yml         # Pipeline de publication continue (CD)
├── index.html                 # Page principale et structure du simulateur
├── style.css                  # Feuille de style (thème sombre DevOps)
├── script.js                  # Logique interactive du simulateur CI/CD
└── README.md                  # Documentation du projet
```

---

## 👤 Auteur

**TCHAPDA**  
* Étudiant en recherche de stage en développement web / DevOps  
* GitHub : [@TCHAPDA](https://github.com)

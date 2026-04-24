# 🌴 Mada Guide

> Votre guide touristique numérique de Madagascar — découvrez les sites incontournables, les régions, la culture et bien plus encore.

---

## 📖 À propos du projet

**Mada Guide** est une plateforme complète dédiée au tourisme à Madagascar. Elle permet aux voyageurs et aux locaux de découvrir les lieux d'intérêt, les régions, les activités et les conseils pratiques pour explorer la Grande Île.

Le projet repose sur une architecture moderne en trois parties :
- une **application mobile** (Ionic) pour une expérience optimale sur smartphone,
- une **application web** (Angular) accessible depuis n'importe quel navigateur,
- une **API backend** (Spring Boot) qui centralise et expose les données.

---

## 🛠️ Stack technique

| Couche | Technologie |
|---|---|
| Application mobile | [Ionic](https://ionicframework.com/) |
| Application web | [Angular](https://angular.io/) |
| Backend / API | [Spring Boot](https://spring.io/projects/spring-boot) |
| Langage backend | Java |
| Langage frontend | TypeScript |

---

## 📁 Structure du projet

```
Mada-Guide/
├── Ionic/       # Application mobile Ionic
├── Angular/     # Application web Angular
├── API/         # API REST Spring Boot
└── README.md
```

---

## 🚀 Démarrage rapide

### Prérequis

- **Node.js** v18+
- **npm** ou **yarn**
- **Java** 17+
- **Maven** 3.8+
- **Ionic CLI** : `npm install -g @ionic/cli`
- **Angular CLI** : `npm install -g @angular/cli`

---

### 1. Backend — API Spring Boot

```bash
cd mada-guide-api
mvn clean install
mvn spring-boot:run
```

L'API sera disponible sur : `http://localhost:8080`

---

### 2. Application Web — Angular

```bash
cd mada-guide-web
npm install
ng serve
```

L'application web sera disponible sur : `http://localhost:4200`

---

### 3. Application Mobile — Ionic

```bash
cd mada-guide-mobile
npm install
ionic serve
```

L'application mobile sera disponible sur : `http://localhost:8100`

Pour générer une version Android ou iOS :

```bash
ionic build
ionic cap add android   # ou ios
ionic cap open android  # ouvre Android Studio
```

---

## ✨ Fonctionnalités

- 📍 **Sites touristiques** — Découvrez les incontournables et les trésors cachés
- 📱 **Application mobile** — Accès hors ligne et expérience optimisée
- 🌐 **Application web** — Interface riche et responsive

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Forkez** le projet
2. Créez une branche : `git checkout -b feature/ma-fonctionnalite`
3. Committez vos changements : `git commit -m "feat: ajout de ma fonctionnalité"`
4. Poussez la branche : `git push origin feature/ma-fonctionnalite`
5. Ouvrez une **Pull Request**

Merci de suivre les conventions de commit [Conventional Commits](https://www.conventionalcommits.org/).

---

## 👨‍💻 Auteur

**LaithSama** — [@LaithSama](https://github.com/LaithSama)

---

<p align="center">
  Fait avec ❤️ pour la Grande Île 🇲🇬
</p>

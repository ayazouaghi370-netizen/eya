# 🛍️ LocalHub Tunisie — Plateforme E-Commerce Multi-Vendeurs Répartie

> **Projet Universitaire — Systèmes Répartis / Applications Distribuées**  
> **Thème :** *"Conception et implémentation d'une plateforme E-Commerce multi-vendeurs haute-disponibilité basée sur une architecture microservices répartie."*  
> **Auteur :** Aya Zouaghi  
> **Dépôt GitHub :** [https://github.com/ayazouaghi370-netizen/eya](https://github.com/ayazouaghi370-netizen/eya)

---

## 🏛️ 1. Architecture Répartie & Rôle des Microservices

Le système implémente le patron d'architecture **Microservices Répartis** avec un point d'accès unique (**API Gateway Pattern**). Chaque service métier est totalement découplé, autonome, s'exécute sur son propre port d'écoute et expose une API REST standardisée :

```
                        ┌─────────────────────────────────────────┐
                        │          Frontend React + Vite          │
                        │       (Port 5173 · Tailwind Mauve/DT)   │
                        └────────────────────┬────────────────────┘
                                             │ HTTP REST / JSON
                        ┌────────────────────▼────────────────────┐
                        │               API GATEWAY               │
                        │         (Port 8080 · Express Proxy)     │
                        └──────┬──────┬──────┬──────┬──────┬──────┘
                               │      │      │      │      │      │
            ┌──────────────────┘      │      │      │      │      └─────────────────┐
            ▼                         ▼      ▼      ▼      ▼                        ▼
     1. Auth Service            2. Store    3. Product  4. Order   5. Stock      6. Notification
       (Port 3001)             (Port 3002) (Port 3003) (Port 3004) (Port 3005)     (Port 3006)
            │                         │      │      │      │                        │
            └─────────────────────────┴──────┴──────┴──────┴────────────────────────┘
                                             │
                        ┌────────────────────▼────────────────────┐
                        │         PERSISTANCE HYBRIDE & RÉSILIENCE│
                        │  - MongoDB (NoSQL Collections)          │
                        │  - Modèle Relationnel SQL (schema.sql)  │
                        │  - Moteur Local JSON Résilient ACID     │
                        └─────────────────────────────────────────┘
```

---

## 🛠️ 2. Technologies & Stack Technique Utilisée

### 🖥️ Frontend (Interface Utilisateur & Expérience Client)
* **React 18** : Bibliothèque déclarative par composants réactifs.
* **Vite** : Bundler et environnement de développement moderne ultra-rapide.
* **Tailwind CSS** : Stylisation utility-first, thème moderne Lavande / Mauve (`#7c3aed`), responsive complet.
* **Lucide React** : Pack d'icônes vectorielles légères et modernes.
* **Canvas-Confetti** : Célébrations graphiques interactives lors du passage de commande.

### ⚙️ Backend & Systèmes Répartis
* **Node.js (v18+)** : Environnement d'exécution JavaScript asynchrone et événementiel.
* **Express.js** : Framework backend léger pour la création d'APIs REST.
* **http-proxy-middleware** : Routage transparent et reverse-proxy au niveau de l'API Gateway.
* **cors & express-rate-limit** : Sécurisation des accès cross-origin et protection contre les requêtes abusives.

### 🔐 Sécurité & Authentification (RBAC)
* **JSON Web Tokens (JWT)** : Signature cryptographique sécurisée des sessions utilisateurs.
* **Bcrypt.js** : Hachage salé unidirectionnel des mots de passe.
* **Contrôle d'accès basé sur les rôles (RBAC)** :
  * 👑 **Security Admin** : Supervision complète, modération, gestion des utilisateurs et métriques.
  * 🏪 **Vendeur / Artisan** : Gestion des ateliers, stocks, commandes et produits.
  * 👤 **Client** : Navigation, panier multi-boutiques, suivi des commandes et notifications.

### 💾 Persistance des Données (Stockage Hybride & Tolérance aux Pannes)
* **MongoDB (NoSQL)** : Collections distribuées (`users`, `stores`, `products`, `orders`, `stock`, `notifications`).
* **PostgreSQL / SQL** : Schéma relationnel complet modélisé avec contraintes ACID (`database/schema.sql`).
* **Stockage Résilient Intégré (JSON Engine)** : Moteur de persistance local transactionnel qui garantit un fonctionnement continu sans coupure en cas d'indisponibilité du serveur MongoDB externe.

### 🚢 DevOps, Conteneurisation & Déploiement
* **Docker & Docker Compose** : Déploiement multi-conteneurs orchestré de l'ensemble des 7 microservices + MongoDB.
* **Git & GitHub** : Gestion de versions et collaboration ([ayazouaghi370-netizen/eya](https://github.com/ayazouaghi370-netizen/eya)).
* **Vercel** : Déploiement continu (CI/CD) du frontend SPA avec réécritures d'URL (`vercel.json`).

---

## 📋 3. Détail des Microservices et Ports Réseau

| Service | Port | Description & Responsabilités |
| :--- | :---: | :--- |
| **API Gateway** | `8080` | **Point d'entrée unique**. Route les requêtes, masque la topologie interne, agrège les checks de santé (`/health`), applique les CORS et gère la tolérance aux pannes. |
| **Auth Service** | `3001` | **Gestion des Identités** : Inscription, connexion, génération des JWT, validation des privilèges RBAC (`admin`, `seller`, `customer`). |
| **Store Service** | `3002` | **Gestion des Boutiques** : Profils des ateliers tunisiens (Nabeul, Djerba, Tunis, etc.), modération et notation. |
| **Product Service** | `3003` | **Catalogue & Produits** : Recherche, filtres par métier d'art et catégories (Mode, Céramique, Décoration, Terroir, etc.). |
| **Order Service** | `3004` | **Commandes Multi-Vendeurs** : Calcul des totaux en Dinars Tunisiens (DT), orchestration de la réservation avec le Stock Service et déclenchement des alertes. |
| **Stock Service** | `3005` | **Gestion des Inventaires** : Contrôle atomique de la disponibilité, décrémentation temps-réel, et transaction de compensation (**Rollback**) si annulation. |
| **Notification Service** | `3006` | **Système d'Alertes** : Envoi de confirmations de commande, alertes vendeur et suivi d'acheminement. |

---

## 🚀 4. Installation & Démarrage Rapide

### Prérequis
- **Node.js** (version 18 ou supérieure)
- **Git**

### A. Cloner le Projet
```bash
git clone https://github.com/ayazouaghi370-netizen/eya.git
cd eya
```

### B. Installer les Dépendances
```bash
# Installation globale des dépendances pour tous les microservices et le frontend
npm run install:all
```

### C. Lancer l'Application

#### Option 1 : Lancement Complet (Recommandé)
Dans un terminal, démarrez l'ensemble des microservices et la passerelle :
```bash
node start-all.js
```
Dans un deuxième terminal, lancez l'interface Frontend :
```bash
npm run dev:frontend
```

Accédez à :
- **Frontend Web** : [http://localhost:5173](http://localhost:5173)
- **API Gateway & Health Check** : [http://localhost:8080/health](http://localhost:8080/health)

#### Option 2 : Lancement avec Docker Compose
```bash
docker-compose up --build
```

---

## 🔑 5. Comptes de Test & Démonstration

Des boutons **"1-Clic"** sont directement intégrés dans la boîte de connexion du site pour faciliter les tests :

| Rôle | Email | Mot de passe | Accès & Fonctionnalités |
| :--- | :--- | :--- | :--- |
| 👑 **Security Admin** | `ayazouaghi370@gmail.com` | `Ayouta#` | Dashboard Admin complet (`/admin`), gestion des comptes, métriques du système. |
| 🛡️ **Admin Standard** | `admin@localhub.tn` | `admin123` | Supervision des boutiques et statistiques. |
| 🏪 **Artisan / Vendeur** | `fekhar@nabeul.tn` | `password123` | Dashboard Vendeur (`/seller/dashboard`), gestion des stocks et commandes. |
| 👤 **Client Démo** | `client@tounes.tn` | `password123` | Navigation, panier multi-boutiques, suivi des commandes (`/orders`). |

---

## 🧪 6. Tests Automatisés de Bout-en-Bout (E2E)

Pour valider l'intégrité de la plateforme répartie et de tous les flux inter-services :

```bash
npm run test:e2e
```

**Couverture des Tests (13/13 Validés avec Succès) :**
- [x] Santé globale et routage via l'API Gateway (`/health`)
- [x] Inscription et authentification sécurisée (JWT & Bcrypt)
- [x] Récupération et filtrage des ateliers artisans
- [x] Consultation et publication de produits dans le catalogue
- [x] Initialisation et vérification atomique des stocks
- [x] Validation de commande multi-vendeurs avec calcul DT
- [x] Décrémentation automatique du stock en temps réel
- [x] Envoi événementiel de notification de commande
- [x] Annulation de commande avec compensation (**Rollback de Stock**)
- [x] Persistance permanente et résilience des données

---

## 🎯 7. Scénario de Présentation pour la Soutenance (Jury)

1. **Vérification de la Topologie Répartie** :
   - Ouvrez [http://localhost:8080/health](http://localhost:8080/health) pour montrer au jury l'état en direct des 6 microservices indépendants interrogés par la passerelle.
2. **Cycle d'Achat Client** :
   - Allez sur [http://localhost:5173](http://localhost:5173).
   - Parcourez les catégories et ajoutez des articles d'ateliers différents (ex: poterie de Nabeul + huile essentielle de Zaghouan).
   - Validez la commande en paiement à la livraison.
3. **Observation de la Communication Inter-Services** :
   - Montrez dans la console le flux distribué : `Order Service` $\rightarrow$ `Stock Service` (réservation) $\rightarrow$ `Notification Service` (alerte).
4. **Démonstration du Rollback (Pattern Saga)** :
   - Annulez la commande dans "Mes Commandes" : montrez que le `Stock Service` réincrémente automatiquement le stock sans intervention manuelle.
5. **Démonstration des Espaces Vendeur & Administrateur** :
   - Connectez-vous avec le compte **Security Admin** (`ayazouaghi370@gmail.com`) pour montrer la console de modération des boutiques et des utilisateurs.

---

## 📄 Licence
Projet académique développé dans le cadre du module **Systèmes Répartis**. Tous droits réservés.

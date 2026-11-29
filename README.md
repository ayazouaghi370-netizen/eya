# 🛍️ LocalHub — Plateforme E-Commerce Multi-Vendeurs Répartie

> **Projet Universitaire — Systèmes Répartis / Applications Réparties**  
> **Titre Académique :** *"Conception et développement d'une plateforme E-commerce multi-vendeurs basée sur une architecture distribuée."*  
> Développé avec **React + Vite**, **Node.js (Express)**, **Supabase PostgreSQL**, et **Docker Compose**.

---

## 🏛️ 1. Architecture Répartie & Rôle des Microservices

Le système applique une **architecture orientée microservices**. Chaque service métier est autonome, possède ses propres responsabilités, s'exécute sur un port distinct et communique via des **APIs REST HTTP** à travers une **Passerelle API (API Gateway)** :

```
                        ┌─────────────────────────────────────────┐
                        │          Frontend React + Vite          │
                        │       (Port 5173 · Thème Lavande/DT)    │
                        └────────────────────┬────────────────────┘
                                             │ HTTP REST
                        ┌────────────────────▼────────────────────┐
                        │               API GATEWAY               │
                        │           (Port 8080 / Express)         │
                        └──────┬──────┬──────┬──────┬──────┬──────┘
                               │      │      │      │      │      │
            ┌──────────────────┘      │      │      │      │      └─────────────────┐
            ▼                         ▼      ▼      ▼      ▼                        ▼
     1. Auth Service            2. Store    3. Product  4. Order   5. Stock      6. Notification
       (Port 3001)             (Port 3002) (Port 3003) (Port 3004) (Port 3005)     (Port 3006)
            │                         │      │      │      │                        │
            └─────────────────────────┴──────┴──────┴──────┴────────────────────────┘
                                             │
                                             ▼
                             Base PostgreSQL (Supabase)
                           + Persistance Répartie Locale
```

---

## 📋 2. Rôles et Responsabilités de chaque Service

| Service | Port | Rôle et Responsabilités (Explication pour le Jury) |
| :--- | :---: | :--- |
| **API Gateway** | `8080` | **Point d'entrée unique (Single Point of Contact)**. Il route les requêtes frontend vers les microservices sous-jacents, dissimule la topologie interne du réseau et implémente un mécanisme de tolérance aux pannes (Circuit Breaker / Dégradation gracieuse). |
| **Auth Service** | `3001` | **Gestion des Identités et Autorisations (RBAC)** : Inscription, connexion, génération de jetons **JWT** sécurisés, hachage des mots de passe avec **bcryptjs**, et contrôle des rôles (`customer`, `seller`, `admin`). |
| **Store Service** | `3002` | **Gestion des Boutiques et Ateliers** : Profils des vendeurs, logos, bannières, spécialités régionales (Nabeul, Djerba, Tunis, Zaghouan), coordonnées et évaluations des ateliers. |
| **Product Service** | `3003` | **Catalogue & Produits** : Recherche full-text, filtrage multicritères par catégorie et artisan, opérations CRUD pour les vendeurs. Appelle le Stock Service via REST lors de l'ajout d'une création. |
| **Order Service** | `3004` | **Commandes Multi-Vendeurs** : Gestion du panier, calcul automatique des totaux en Dinars Tunisiens (DT), frais de livraison (gratuit dès 80 DT) et timbre fiscal. Coordonne la réservation du stock avec le Stock Service et déclenche l'envoi des alertes via le Notification Service. |
| **Stock Service** | `3005` | **Gestion des Inventaires Répartis** : Contrôle atomique de la disponibilité, décrémentation lors de la commande pour empêcher le surbooking (overselling), et transaction de compensation (**Rollback**) en cas d'annulation. |
| **Notification Service** | `3006` | **Alertes et Suivi Événementiel** : Notification de confirmation de commande, mises à jour des états de livraison aux clients et artisans, alertes de seuil de stock bas. |

---

## 🗄️ 3. Base de Données — Supabase PostgreSQL

Le schéma de données complet se trouve dans [`database/schema.sql`](database/schema.sql). Il contient les **12 tables requises** :

1. `users` : Comptes utilisateurs avec hash bcrypt et rôles (`customer`, `seller`, `admin`).
2. `stores` : Ateliers et boutiques des vendeurs.
3. `categories` : Départements de produits (Fashion, Beauty, Electronics, Home & Decoration, Accessories, Sports, Céramique, Terroir).
4. `products` : Articles artisanaux avec prix en Dinars Tunisiens (DT).
5. `stock` : Quantités physiques en stock et seuils d'alerte de réapprovisionnement.
6. `carts` : Paniers persistants des utilisateurs.
7. `cart_items` : Lignes d'articles rattachées aux paniers.
8. `orders` : Commandes multi-vendeurs avec adresse de livraison et statut.
9. `order_items` : Lignes détaillées des commandes groupées par atelier artisan.
10. `notifications` : Journal des alertes et événements système.
11. `reviews` : Avis clients et notes étoilées par produit.
12. `wishlist` : Produits favoris sauvegardés par chaque utilisateur.

### Configuration Supabase :
1. Créez un compte et un projet sur [Supabase.com](https://supabase.com).
2. Rendez-vous dans l'onglet **SQL Editor**.
3. Copiez le contenu du fichier [`database/schema.sql`](database/schema.sql) et cliquez sur **Run**.
4. Récupérez vos identifiants dans **Project Settings > API** et renseignez-les dans le fichier `.env` :
   ```env
   SUPABASE_URL=https://votre-projet.supabase.co
   SUPABASE_ANON_KEY=votre_cle_anon_publique
   SUPABASE_SERVICE_ROLE_KEY=votre_cle_service_secrete
   ```

> 💡 **Mode Démo Tolérant aux Pannes** : Si Supabase n'est pas encore configuré ou en cas de coupure réseau, le backend bascule automatiquement sur la persistance JSON locale dans `database/data/`. L'application est donc **100% fonctionnelle immédiatement**.

---

## 💻 4. Installation et Démarrage

### Prérequis :
- **Node.js** (v18 ou supérieur recommandé)
- **npm** (inclus avec Node.js)
- **Docker & Docker Compose** (optionnel pour le mode conteneurisé)

### Étape 1 : Installation des dépendances
```powershell
npm run install:all
```
*(Cette commande installe les dépendances de l'API Gateway, des 6 microservices et du frontend en une seule fois).*

---

### Étape 2 : Lancement de l'application

#### Option A — Démarrage Local Express (Recommandé pour la soutenance) :

1. **Démarrer les 7 microservices backend en un clic :**
   ```powershell
   npm run dev:all
   ```
   *Tous les services démarrent en parallèle avec affichage de leur port respectif.*

2. **Démarrer le Frontend (dans un autre terminal) :**
   ```powershell
   npm run dev:frontend
   ```
   👉 Ouvrez votre navigateur sur : **`http://localhost:5173`**

---

#### Option B — Démarrage Conteneurisé avec Docker Compose :

```powershell
docker-compose up --build
```
Cette commande construit les images Docker et lance les 8 conteneurs dans le réseau virtuel `localhub-net`.

Pour arrêter les conteneurs :
```powershell
docker-compose down
```

---

## 🔌 5. Ports et Cartographie Réseau

| Service / Composant | Port | URL Principale |
| :--- | :---: | :--- |
| **Frontend Web** | `5173` | http://localhost:5173 |
| **API Gateway** | `8080` | http://localhost:8080 |
| **Auth Service** | `3001` | http://localhost:3001 |
| **Store Service** | `3002` | http://localhost:3002 |
| **Product Service** | `3003` | http://localhost:3003 |
| **Order Service** | `3004` | http://localhost:3004 |
| **Stock Service** | `3005` | http://localhost:3005 |
| **Notification Service** | `3006` | http://localhost:3006 |

---

## 🧪 6. Suite de Tests Automatisés

Le projet comprend une suite complète de tests d'intégration répartie validant les flux réels :
```powershell
npm run test:e2e
```

**Résultats validés (13/13 tests réussis) :**
- [x] Santé globale et routage via l'API Gateway (`/health`)
- [x] Inscription et connexion sécurisée par JWT et bcrypt
- [x] Récupération et filtrage des ateliers artisans
- [x] Consultation et publication de créations dans le catalogue
- [x] Initialisation atomique du stock par le Stock Service
- [x] Création d'une commande multi-vendeurs
- [x] Décrémentation du stock en temps réel
- [x] Envoi de notification de confirmation de commande
- [x] Annulation de commande et restauration automatique du stock (Rollback Saga)
- [x] Persistance permanente des données

---

## 🎯 7. Scénario de Démonstration pour la Soutenance (Jury)

Pour présenter ce projet devant le jury académique, suivez ce déroulé pas à pas :

### Étape 1 : Présentation de la Passerelle et des Microservices
1. Ouvrez `http://localhost:8080/health` dans le navigateur.
2. Montrez au jury que la **Passerelle API regroupe l'état de santé et la latence** de chacun des 6 microservices indépendants.

### Étape 2 : Parcours Client & Expérience d'Achat
1. Accédez à `http://localhost:5173/`.
2. Cliquez sur **"Boutique"** ou naviguez dans les filtres par métier d'art.
3. Cliquez sur un produit pour voir la fiche détaillée (`/product/:id`) avec sa galerie d'images, le stock disponible et les avis certifiés.
4. Ajoutez des produits d'artisans différents (ex: poterie de Nabeul + tapis de Djerba) au panier.
5. Ouvrez le panier : observez le **regroupement multi-vendeurs** des articles.
6. Entrez le code promo `TOUNES15` (-15%) et passez à la caisse (`/checkout`).
7. Choisissez **Paiement à la livraison** et confirmez la commande.

### Étape 3 : Démonstration de la Communication Inter-Services
1. Montrez dans les logs du terminal comment :
   - `Order Service` interroge `Stock Service` pour réserver le stock.
   - `Stock Service` décrémente la quantité physique en stock.
   - `Order Service` notifie `Notification Service`.
   - `Notification Service` envoie la confirmation visible dans l'onglet **Notifications**.

### Étape 4 : Démonstration du Rollback / Tolérance aux Pannes
1. Allez dans **"Mes Commandes"** (`/orders`).
2. Annulez la commande que vous venez de passer.
3. Montrez au jury que le `Stock Service` a **automatiquement restitué les unités en stock** (principe de compensation transactionnelle des systèmes distribués).

### Étape 5 : Tableaux de Bord Seller & Admin
1. Cliquez sur **Connexion > Accès Démo Rapide** :
   - Sélectionnez **Artisan / Vendeur** pour inspecter le **Seller Dashboard** (`/seller/dashboard`) : gestion des créations, commandes de l'atelier, mise à jour du statut (Confirmer, Préparer, Expédier) et alertes de stock.
   - Sélectionnez **Administrateur** pour inspecter l'**Admin Dashboard** (`/admin`) : supervision globale des utilisateurs, modération des vendeurs, chiffres d'affaires de la plateforme et monitoring des microservices.

---

## 🎓 8. Concepts Techniques Clés Expliqués Simplement

- **Système Réparti (Distributed System)** : Au lieu d'avoir un seul gros programme monolithique, l'application est découpée en services spécialisés. Si le service de notification rencontre un problème, les clients peuvent toujours acheter et payer sans interruption.
- **API Gateway Pattern** : La passerelle joue le rôle d'aiguilleur. Le client (frontend) n'a besoin de connaître qu'une seule adresse (`localhost:8080`), et la passerelle redirige intelligemment vers le bon service interne.
- **Pattern Saga & Compensation** : Dans une architecture sans transaction SQL globale partagée, si une commande est annulée, le système envoie une transaction compensatoire pour réapprovisionner le stock.
- **Sécurité RBAC (Role-Based Access Control)** : Les privilèges sont strictement vérifiés au niveau du backend grâce aux jetons JWT signés cryptographiquement. Un client ne peut pas exécuter d'actions réservées aux artisans ou à l'administrateur.

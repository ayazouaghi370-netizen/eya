# 🎓 Guide de Soutenance — Projet LocalHub
## *Conception et développement d'une plateforme E-commerce multi-vendeurs basée sur une architecture distribuée*

---

## 📌 1. Fiche d'Identité du Projet

- **Intitulé Académique :** *Conception et développement d'une plateforme E-commerce multi-vendeurs basée sur une architecture distribuée.*
- **Domaine d'Application :** Systèmes Répartis / Applications Distribuées (*Distributed Systems*).
- **Cas d'Usage Métier :** Marché numérique multi-artisans valorisant le patrimoine artisanal tunisien (Nabeul, Djerba, Tunis, Zaghouan), avec transactions en Dinars Tunisiens (DT).
- **Stack Technologique :**
  - **Frontend :** React 18, Vite, Tailwind CSS, Lucide Icons, Architecture SPA avec synchronisation d'état et routage URL.
  - **Passerelle & Microservices :** Node.js, Express.js, APIs REST HTTP.
  - **Base de Données :** PostgreSQL (Supabase) + Couche de persistance locale de secours.
  - **Conteneurisation :** Docker & Docker Compose.
  - **Sécurité :** JSON Web Tokens (JWT) signés et hachage cryptographique `bcryptjs` avec contrôle d'accès basé sur les rôles (RBAC).

---

## 🏛️ 2. Pourquoi une Architecture Répartie (Microservices) plutôt qu'un Monolithe ?

> 💬 **Phrase clé à dire au jury :**  
> *"Dans une application e-commerce multi-vendeurs, un monolithe traditionnel présente un risque de point unique de défaillance (Single Point of Failure). Si le module de notification ou de génération de rapports plante, tout le site s'arrête. Avec notre architecture distribuée en 7 microservices indépendants, chaque domaine métier évolue, se déploie et s'exécute de manière isolée."*

### Comparatif Didactique pour le Jury :

| Critère | Monolithe Traditionnel | Architecture Répartie LocalHub |
| :--- | :--- | :--- |
| **Couplage** | Fortement couplé dans une seule base de code. | Faiblement couplé (*Loose Coupling*) via des APIs REST standardisées. |
| **Résilience & Tolérance aux Pannes** | Un plantage bloque l'ensemble de la plateforme. | Dégradation gracieuse : si le Notification Service est arrêté, les commandes et paiements continuent de fonctionner. |
| **Scalabilité (Montée en Charge)** | On doit dupliquer l'intégralité du serveur. | On peut scaler uniquement le service sollicité (ex: multiplier les instances du Product Service lors des périodes de soldes). |
| **Indépendance des Équipes** | Risque de conflits lors des déploiements. | Chaque service peut être maintenu et mis à jour de façon autonome. |

---

## 🧩 3. Topologie et Responsabilités des 7 Microservices

```
                           ┌────────────────────────────────────────┐
                           │         Frontend React + Vite          │
                           │        (Port 5173 · UI Lavande)        │
                           └───────────────────┬────────────────────┘
                                               │ HTTP / REST
                           ┌───────────────────▼────────────────────┐
                           │              API GATEWAY               │
                           │          (Port 8080 · Express)         │
                           └──────┬──────┬──────┬──────┬──────┬─────┘
                                  │      │      │      │      │
            ┌─────────────────────┘      │      │      │      └────────────────────┐
            ▼                            ▼      ▼      ▼                           ▼
     1. Auth Service               2. Stores  3. Products  4. Orders             6. Notification
       (Port 3001)                (Port 3002) (Port 3003) (Port 3004)              (Port 3006)
            │                            │      │      │    ▲                      ▲
            │                            │      │      │    │ Inter-service REST   │
            │                            │      │      ▼    │                      │
            │                            │      │   5. Stock Service ──────────────┘
            │                            │      │     (Port 3005)
            └────────────────────────────┴──────┴──────────────────────────────────┘
```

1. **API Gateway (`:8080`)** : Point d'entrée unique. Il centralise le routage, masque les adresses IP et ports internes, et offre un endpoint agrégé de surveillance `/health`.
2. **Auth Service (`:3001`)** : Authentification JWT, hashage bcrypt (salt rounds = 10) et gestion des rôles (`customer`, `seller`, `admin`).
3. **Store Service (`:3002`)** : Référentiel des ateliers et boutiques (badges, coordonnées, délais de réponse).
4. **Product Service (`:3003`)** : Catalogue, moteur de recherche et filtrage par métiers d'art tunisiens. Communique avec le Stock Service lors de la publication d'une pièce.
5. **Order Service (`:3004`)** : Orchestration des paniers et commandes multi-vendeurs, calcul des montants en DT (frais de livraison et timbre fiscal).
6. **Stock Service (`:3005`)** : Contrôle atomique de la disponibilité, décrémentation des stocks et transaction de compensation (**Rollback**) en cas d'annulation.
7. **Notification Service (`:3006`)** : Envoi asynchrone des confirmations et mises à jour d'états d'acheminement.

---

## 🔄 4. Le Scénario Distribué Complet d'une Commande (Le Cœur du Projet)

Voici la séquence exacte des 10 étapes à décrire au jury :

1. **Le client valide son panier** sur le Frontend React (`/checkout`).
2. **L'API Gateway (`:8080`)** intercepte la requête `POST /api/orders` et la route vers le `Order Service`.
3. **L'Order Service (`:3004`)** réceptionne la commande et lance la phase de validation.
4. **Appel Inter-Service REST** : L'Order Service contacte le `Stock Service` via `POST http://localhost:3005/api/stock/reserve`.
5. **Le Stock Service (`:3005`)** inspecte atomiquement les quantités disponibles pour chaque article :
   - Si un article est en rupture $\rightarrow$ Rejet immédiat avec code HTTP `400`.
   - Si les quantités suffisent $\rightarrow$ Les stocks physiques sont décrémentés.
6. **L'Order Service** calcule les totaux en DT (sous-total, livraison gratuite $\ge 80$ DT ou 7 DT, timbre 1 DT).
7. **Enregistrement persistant** de la commande dans la base de données.
8. **Appel Inter-Service Asynchrone** : L'Order Service émet une requête `POST http://localhost:3006/api/notifications` vers le Notification Service.
9. **Le Frontend** reçoit la confirmation et affiche le numéro unique de commande (ex: `LH-TN-849201`).
10. **Suivi & Tracking** : Le client suit l'avancement dans `/orders` grâce au stepper visuel à 5 états (*En attente $\rightarrow$ Confirmée $\rightarrow$ En préparation $\rightarrow$ Expédiée $\rightarrow$ Livrée*).

---

## 🛡️ 5. La Tolérance aux Pannes & le Pattern Saga (Rollback de Stock)

> 💬 **Concept avancé très apprécié par le jury :**  
> *"Dans un système distribué, nous n'avons pas de transaction SQL `BEGIN TRANSACTION ... COMMIT` s'étendant sur plusieurs serveurs physiques. Pour garantir la cohérence finale, nous appliquons le **Pattern Saga** avec transaction compensatoire."*

### Que se passe-t-il si une commande est annulée ?
1. Le client ou l'artisan clique sur **"Annuler la commande"**.
2. L'Order Service passe le statut à `cancelled`.
3. L'Order Service déclenche immédiatement un appel HTTP vers le Stock Service :
   ```http
   POST /api/stock/release
   Body: { "orderId": "ord-1001", "items": [...] }
   ```
4. Le Stock Service réincrémente automatiquement les quantités physiques :
   $$\text{Stock}_{\text{final}} = \text{Stock}_{\text{actuel}} + \text{Quantité}_{\text{annulée}}$$
5. Le Notification Service avertit le client de l'annulation.

---

## 🔒 6. Sécurité & Contrôle d'Accès Basé sur les Rôles (RBAC)

- **Clients (`customer`)** : Peuvent consulter le catalogue, gérer leurs favoris, leur panier, passer commande et suivre leurs livraisons. L'accès à `/admin` et `/seller` leur est strictement interdit.
- **Vendeurs / Artisans (`seller`)** : Accèdent au **Seller Dashboard** (`/seller/dashboard`) pour gérer uniquement leur propre boutique, leurs créations, leurs stocks et leurs commandes.
- **Administrateurs (`admin`)** : Accèdent à l'**Admin Dashboard** (`/admin`) pour superviser les utilisateurs, modérer les ateliers, analyser les chiffres d'affaires et surveiller les microservices.

---

## ❓ 7. Questions Fréquentes du Jury & Réponses Types

### Q1 : *"Pourquoi avoir utilisé REST plutôt que gRPC ou un Message Broker comme RabbitMQ / Kafka ?"*
**Réponse :**  
REST sur HTTP/JSON est le standard universel du Web, transparent, lisible dans les logs et directement compatible avec notre API Gateway et notre Frontend React. Pour ce projet, les appels synchrones (comme la vérification de stock) nécessitent une réponse immédiate, ce que REST assure avec une latence inférieure à 10 ms.

### Q2 : *"Comment assurez-vous qu'un vendeur ne modifie pas les produits d'un autre vendeur ?"*
**Réponse :**  
Chaque produit et commande est associé à un `storeId` et `sellerId`. Dans le jeton JWT signé par l'Auth Service, l'identité du vendeur est encodée. Le backend vérifie systématiquement que l'identifiant du vendeur connecté correspond au propriétaire de la ressource.

### Q3 : *"Que se passe-t-il si la base Supabase est inaccessible ?"*
**Réponse :**  
Notre architecture intègre une couche de stockage résiliente (`database/storage.js`). Si Supabase est indisponible ou hors-ligne, les microservices basculent automatiquement sur des collections JSON persistantes locales (`database/data/`), garantissant une disponibilité de 100% lors des démonstrations.

### Q4 : *"Comment fonctionne le déploiement conteneurisé ?"*
**Réponse :**  
Grâce à notre fichier `docker-compose.yml`, une seule commande `docker-compose up --build` instancie les 8 conteneurs (Frontend, API Gateway et les 6 microservices) au sein d'un réseau bridge privé isolé nommé `localhub-net`.

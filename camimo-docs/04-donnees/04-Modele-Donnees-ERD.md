# MODELE DE DONNEES — CAMIMO.CM
**Version :** 1.0 | **Date :** 31 Mai 2026

---

## 1. DIAGRAMME ENTITE-RELATION

```
┌──────────────┐       ┌──────────────────┐       ┌──────────────┐
│    users     │       │     listings     │       │    cities    │
├──────────────┤       ├──────────────────┤       ├──────────────┤
│ id (PK)      │──┐    │ id (PK)          │       │ id (PK)      │
│ email        │  │    │ user_id (FK) ────┼──────►│ name         │
│ phone        │  │    │ title            │       │ region       │
│ password     │  │    │ transaction      │       │ neighborhoods│
│ name         │  │    │ city             │       └──────────────┘
│ role         │  │    │ neighborhood     │
│ status       │  │    │ price            │       ┌──────────────┐
│ kyc_status   │  │    │ status           │       │  favorites   │
│ avatar       │  │    │ images[]         │       ├──────────────┤
│ bio          │  │    │ equipments[]     │       │ user_id (FK) │
│ city         │  │    │ badges[]         │       │ listing_id   │
│ created_at   │  │    │ views            │       └──────────────┘
└──────────────┘  │    └──────────────────┘
     │  ▲         │           │  ▲
     │  │         │           │  │
     │  │    ┌────┘           │  │    ┌──────────────────┐
     │  │    │                │  └────┤  reservations    │
     │  │    │                │       ├──────────────────┤
     │  │    │                │       │ id (PK)          │
     │  │    │                │       │ listing_id (FK)  │
     │  │    │                │       │ client_id (FK)   │
     │  │    ▼                │       │ agent_id (FK)    │
     │  │ ┌──────────────┐   │       │ status           │
     │  │ │conversations │   │       │ expires_at       │
     │  │ ├──────────────┤   │       └──────────────────┘
     │  │ │ id (PK)      │   │
     │  │ │ listing_id   │───┘       ┌──────────────────┐
     │  │ │ client_id    │           │    payments      │
     │  │ │ agent_id     │           ├──────────────────┤
     │  │ └──────────────┘           │ id (PK)          │
     │  │                            │ user_id (FK) ────┼────┐
     │  │    ┌──────────────┐        │ type             │    │
     │  │    │   messages   │        │ amount           │    │
     │  │    ├──────────────┤        │ method           │    │
     │  │    │ id (PK)      │        │ status           │    │
     │  │    │ conv_id (FK) │        └──────────────────┘    │
     │  │    │ sender_id    │                                 │
     │  │    │ content      │        ┌──────────────────┐     │
     │  │    │ read         │        │  subscriptions   │     │
     │  │    └──────────────┘        ├──────────────────┤     │
     │  │                            │ id (PK)          │     │
     │  │    ┌──────────────┐        │ user_id (FK) ────┼─────┘
     │  │    │    reviews   │        │ plan             │
     │  │    ├──────────────┤        │ status           │
     │  │    │ id (PK)      │        │ ends_at          │
     │  │    │ listing_id   │        └──────────────────┘
     │  │    │ reviewer_id  │
     │  │    │ agent_id     │
     │  │    │ rating       │
     │  │    │ comment      │
     │  │    └──────────────┘
     │  │
     └──┼──────────────────────────────────┐
        │                                  │
   ┌────▼──────────────┐           ┌──────▼──────┐
   │  kyc_documents    │           │   activity  │
   ├───────────────────┤           ├─────────────┤
   │ id (PK)           │           │ id (PK)     │
   │ user_id (FK)      │           │ user_id (FK)│
   │ doc_type          │           │ type        │
   │ doc_front_url     │           │ description │
   │ doc_back_url      │           │ created_at  │
   │ selfie_url        │           └─────────────┘
   │ status            │
   │ verified_by       │
   └───────────────────┘
```

---

## 2. DETAIL DES TABLES

### 2.1 `users` — Utilisateurs

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| id | VARCHAR(36) | PK, UUID | Identifiant unique |
| email | VARCHAR(255) | UNIQUE, NULL | Email de connexion |
| phone | VARCHAR(20) | UNIQUE, NULL | Téléphone (+237...) |
| password_hash | VARCHAR(255) | NOT NULL | bcrypt(cost=12) |
| name | VARCHAR(100) | NOT NULL | Nom complet |
| avatar | VARCHAR(500) | NULL | URL image de profil |
| role | ENUM | DEFAULT 'client' | client/agent/agence/admin |
| status | ENUM | DEFAULT 'pending' | active/pending/suspended/deleted |
| kyc_status | ENUM | DEFAULT 'none' | none/pending/verified/rejected |
| bio | TEXT | NULL | Biographie |
| city | VARCHAR(50) | NULL | Ville |
| neighborhood | VARCHAR(50) | NULL | Quartier |
| languages | JSON | NULL | ["Francais", "Anglais"] |
| created_at | TIMESTAMP | DEFAULT NOW | Date d'inscription |
| updated_at | TIMESTAMP | DEFAULT NOW | Dernière modification |

### 2.2 `listings` — Annonces immobilières

| Champ | Type | Contrainte | Description |
|-------|------|------------|-------------|
| id | VARCHAR(36) | PK, UUID | Identifiant unique |
| user_id | VARCHAR(36) | FK → users | Auteur de l'annonce |
| title | VARCHAR(200) | NOT NULL | Titre de l'annonce |
| description | TEXT | NOT NULL | Description détaillée |
| transaction | ENUM | NOT NULL | rent (location) / sale (vente) |
| property_type | VARCHAR(50) | NOT NULL | chambre/studio/villa/etc |
| city | VARCHAR(50) | NOT NULL | Ville (ex: yaounde) |
| neighborhood | VARCHAR(100) | NOT NULL | Quartier |
| address | TEXT | NULL | Adresse précise |
| price | INT | NOT NULL | Prix en FCFA |
| price_type | ENUM | DEFAULT 'month' | month (mensuel) / total |
| negotiable | BOOLEAN | DEFAULT FALSE | Prix négociable |
| bedrooms | INT | DEFAULT 0 | Nombre de chambres |
| bathrooms | INT | DEFAULT 1 | Nombre de salles de bain |
| area | INT | NULL | Superficie en m² |
| floor | VARCHAR(20) | NULL | Étage (RDC, 1, 2, 3+) |
| standing | ENUM | DEFAULT 'standard' | standard/moyen/haut |
| advance_rent | VARCHAR(20) | NULL | Avance loyer demandée |
| equipments | JSON | NULL | ["ac","parking","wifi"] |
| images | JSON | NOT NULL | ["url1","url2","url3"] |
| badges | JSON | DEFAULT '[]' | ["nouveau","verifie","urgent"] |
| status | ENUM | DEFAULT 'pending' | active/pending/paused/reserved/sold/rejected |
| views | INT | DEFAULT 0 | Nombre de vues |
| favorites_count | INT | DEFAULT 0 | Nombre de favoris |
| boost_top | TIMESTAMP | NULL | Expiration "À la Une" |
| boost_urgent | TIMESTAMP | NULL | Expiration "Urgent" |
| created_at | TIMESTAMP | DEFAULT NOW | Date de création |
| updated_at | TIMESTAMP | DEFAULT NOW | Dernière modification |

### 2.3 `conversations` et `messages` — Messagerie

**conversations :**
| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| listing_id | FK | Annonce concernée |
| client_id | FK → users | Chercheur |
| agent_id | FK → users | Agent |
| created_at | TIMESTAMP | Date création |

**messages :**
| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| conversation_id | FK | Conversation parente |
| sender_id | FK → users | Émetteur |
| content | TEXT | Contenu du message |
| read | BOOLEAN | Lu ou non |
| created_at | TIMESTAMP | Date d'envoi |

### 2.4 `reservations` — Réservations 48h

| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| listing_id | FK | Bien réservé |
| client_id | FK | Demandeur |
| agent_id | FK | Propriétaire |
| status | ENUM | pending/confirmed/cancelled/expired |
| expires_at | TIMESTAMP | Date d'expiration (48h) |
| created_at | TIMESTAMP | Date de création |

### 2.5 `payments` — Paiements

| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| user_id | FK | Payeur |
| type | ENUM | subscription/boost_top/boost_urgent/reservation |
| amount | INT | Montant FCFA |
| method | ENUM | om/momo/card/paypal/transfer |
| status | ENUM | pending/completed/failed/refunded |
| reference | VARCHAR(100) | Référence externe |
| created_at | TIMESTAMP | Date de paiement |

### 2.6 `subscriptions` — Abonnements

| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| user_id | FK | Abonné |
| plan | ENUM | free/basic/standard/premium/diaspora |
| billing | ENUM | monthly/yearly |
| status | ENUM | active/cancelled/expired |
| starts_at | TIMESTAMP | Début |
| ends_at | TIMESTAMP | Fin |

### 2.7 `reviews` — Avis et notes

| Champ | Type | Description |
|-------|------|-------------|
| id | PK UUID | Identifiant |
| listing_id | FK | Annonce concernée |
| reviewer_id | FK | Auteur de l'avis |
| agent_id | FK | Agent évalué |
| rating | INT (1-5) | Note |
| comment | TEXT | Commentaire |
| created_at | TIMESTAMP | Date |

---

## 3. DONNEES DE REFERENCE

### 3.1 Villes du Cameroun (14 villes)

| ID | Nom | Région | Nb Quartiers |
|----|-----|--------|-------------|
| yaounde | Yaounde | Centre | 30+ |
| douala | Douala | Littoral | 30+ |
| bafoussam | Bafoussam | Ouest | 20+ |
| bamenda | Bamenda | Nord-Ouest | 20+ |
| buea | Buea | Sud-Ouest | 15+ |
| garoua | Garoua | Nord | 15+ |
| ngaoundere | Ngaoundere | Adamaoua | 15+ |
| maroua | Maroua | Extreme-Nord | 15+ |
| bertoua | Bertoua | Est | 12+ |
| ebolowa | Ebolowa | Sud | 10+ |
| limbe | Limbe | Sud-Ouest | 12+ |
| kribi | Kribi | Sud | 10+ |
| edea | Edéa | Littoral | 10+ |
| kumba | Kumba | Nord-Ouest | 12+ |

### 3.2 Types de biens

chambre, studio, 2_chambres, 3_chambres, 4_chambres_plus, villa, duplex, immeuble, boutique_bureau, terrain_habitation, terrain_commercial, concession

### 3.3 Equipements

ac, parking, gardien, groupe_electrogene, meubles, internet, eau_chaude, cuisine_equipee, balcon, jardin

---

## 4. REGLES METIER (Business Rules)

| Règle | Description |
|-------|-------------|
| BR-01 | Un utilisateur non connecté ne peut ni réserver ni contacter via messagerie |
| BR-02 | Une annonce reste en statut "pending" jusqu'à validation par un admin |
| BR-03 | Une réservation 48h expire automatiquement après 48 heures si non confirmée |
| BR-04 | Un agent non KYC-verifié est limité à 1 annonce active maximum |
| BR-05 | Un boost "À la Une" place l'annonce dans le top 3 résultats pendant 7 jours |
| BR-06 | Le changement de ville dans la recherche réinitialise le quartier sélectionné |
| BR-07 | Les annonces avec badge "verifie" apparaissent avant les non-vérifiées |
| BR-08 | Un avis ne peut être laissé que par un client ayant eu une réservation confirmée |
| BR-09 | Le forfait annuel offre 20% de réduction par rapport au mensuel |
| BR-10 | Les notifications sont envoyées par email, SMS et push selon les préférences |

---

*Schéma complet prêt pour l'implémentation Drizzle ORM.*

# DOCUMENTATION API — CAMIMO.CM
**Version :** 1.0 | **Base URL :** `https://api.camimo.cm/v1`

---

## AUTHENTIFICATION

Toutes les routes protégées nécessitent un header :
```
Authorization: Bearer <access_token>
```

---

## ENDPOINTS

### AUTHENTIFICATION

#### POST /auth/register
Créer un compte utilisateur.

**Body :**
```json
{
  "name": "Jean Dupont",
  "email": "jean@email.cm",
  "phone": "+237699123456",
  "password": "monMotDePasse123",
  "role": "client",
  "city": "yaounde"
}
```

**Response 201 :**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "accessToken": "eyJhbGci...",
    "refreshToken": "eyJhbGci...",
    "expiresIn": 900
  }
}
```

#### POST /auth/login
Connexion (email OU téléphone).

**Body :**
```json
{
  "identifier": "jean@email.cm",
  "password": "monMotDePasse123"
}
```

**Response 200 :**
```json
{
  "success": true,
  "data": {
    "user": { "id": "uuid", "name": "Jean", "role": "client" },
    "accessToken": "eyJhbGci...",
    "refreshToken": "eyJhbGci..."
  }
}
```

#### POST /auth/refresh
Renouveler le token d'accès.

**Body :**
```json
{ "refreshToken": "eyJhbGci..." }
```

---

### ANNONCES

#### GET /listings
Liste paginée avec filtres.

**Query params :**
| Param | Type | Description |
|-------|------|-------------|
| page | int | Numéro de page (défaut: 1) |
| limit | int | Résultats par page (défaut: 20, max: 50) |
| transaction | string | `rent` ou `sale` |
| city | string | ID ville (ex: `yaounde`) |
| neighborhood | string | Nom du quartier |
| propertyType | string | Type de bien |
| minPrice | int | Prix minimum |
| maxPrice | int | Prix maximum |
| bedrooms | int | Nombre de chambres |
| advance | string | Type d'avance |
| equipments | string[] | Équipements (array) |
| verifiedOnly | boolean | Uniquement vérifiées |
| sort | string | `relevance`, `price_asc`, `price_desc`, `recent`, `views` |

**Response 200 :**
```json
{
  "success": true,
  "data": {
    "listings": [
      {
        "id": "lst-001",
        "title": "Studio meublé — Bastos",
        "price": 250000,
        "priceType": "month",
        "city": "yaounde",
        "neighborhood": "Bastos",
        "bedrooms": 0,
        "bathrooms": 1,
        "area": 35,
        "images": ["/img1.jpg", "/img2.jpg"],
        "badges": ["verifie", "nouveau"],
        "agent": { "id": "a-1", "name": "Jean Kombou", "rating": 4.8 },
        "createdAt": "2026-05-28T10:00:00Z"
      }
    ],
    "pagination": { "page": 1, "totalPages": 5, "total": 92 }
  }
}
```

#### GET /listings/:id
Détail d'une annonce.

**Response 200 :**
```json
{
  "success": true,
  "data": {
    "id": "lst-001",
    "title": "Studio meublé — Bastos",
    "description": "Magnifique studio...",
    "price": 250000,
    "transaction": "rent",
    "propertyType": "studio",
    "city": "yaounde",
    "neighborhood": "Bastos",
    "address": "Rue 123, près de l'ambassade",
    "bedrooms": 0,
    "bathrooms": 1,
    "area": 35,
    "floor": "RDC",
    "standing": "haut",
    "advanceRent": "3",
    "equipments": ["ac", "meubles", "internet", "eau_chaude"],
    "negotiable": true,
    "images": ["/img1.jpg", "/img2.jpg", "/img3.jpg"],
    "badges": ["verifie", "nouveau"],
    "views": 234,
    "favoritesCount": 18,
    "agent": {
      "id": "agent-1",
      "name": "Jean Kombou",
      "phone": "+237695421837",
      "avatar": "/avatar.jpg",
      "rating": 4.8,
      "verified": true
    },
    "createdAt": "2026-05-28T10:00:00Z"
  }
}
```

#### POST /listings
Créer une annonce (auth requise).

**Body :**
```json
{
  "title": "Appartement 3 chambres — Bastos",
  "description": "Bel appartement spacieux...",
  "transaction": "rent",
  "propertyType": "3_chambres",
  "city": "yaounde",
  "neighborhood": "Bastos",
  "price": 450000,
  "bedrooms": 3,
  "bathrooms": 2,
  "area": 120,
  "equipments": ["ac", "parking", "gardien"],
  "images": ["uuid-img-1", "uuid-img-2"]
}
```

**Response 201 :** `{ "success": true, "data": { "id": "lst-xxx", "status": "pending" } }`

---

### AGENTS

#### GET /agents
Liste des agents publics.

**Query params :**
| Param | Description |
|-------|-------------|
| city | Filtrer par ville |
| type | `agent`, `agence`, `particulier` |
| search | Recherche nom/spécialité |
| sort | `rating`, `listings`, `views` |

#### GET /agents/:id
Profil public d'un agent.

**Response 200 :**
```json
{
  "success": true,
  "data": {
    "id": "agent-1",
    "name": "Jean-Pierre Kombou",
    "type": "agent",
    "city": "Yaounde",
    "rating": 4.8,
    "reviewCount": 32,
    "verified": true,
    "bio": "Agent immobilier professionnel...",
    "specialties": ["Haut standing", "Diaspora", "Villas"],
    "listings": 15,
    "totalViews": 12450,
    "totalClients": 89,
    "responseTime": "2h",
    "languages": ["Francais", "Anglais"],
    "memberSince": "2024"
  }
}
```

---

### FAVORIS

#### POST /me/favorites/:listingId
Ajouter aux favoris.

#### DELETE /me/favorites/:listingId
Retirer des favoris.

#### GET /me/favorites
Liste des favoris.

**Response :**
```json
{
  "success": true,
  "data": {
    "favorites": ["lst-001", "lst-005"],
    "listings": [ /* détail des annonces */ ]
  }
}
```

---

### MESSAGES

#### GET /conversations
Liste des conversations de l'utilisateur connecté.

**Response :**
```json
{
  "success": true,
  "data": [
    {
      "id": "conv-1",
      "listing": { "id": "lst-001", "title": "Studio Bastos" },
      "otherUser": { "id": "agent-1", "name": "Jean Kombou", "avatar": "..." },
      "lastMessage": { "content": "Bonjour, le studio est-il disponible ?", "timestamp": "..." },
      "unreadCount": 2
    }
  ]
}
```

#### GET /conversations/:id/messages
Messages d'une conversation.

#### POST /conversations/:id/messages
Envoyer un message.

**Body :** `{ "content": "Bonjour, je suis intéressé..." }`

---

### RESERVATIONS 48h

#### POST /listings/:id/reserve
Réserver un bien pour 48h.

**Response 201 :**
```json
{
  "success": true,
  "data": {
    "reservationId": "res-001",
    "status": "pending",
    "expiresAt": "2026-06-02T14:30:00Z"
  }
}
```

---

### CODE D'ERREUR

| Code | Description |
|------|-------------|
| 400 | Bad Request — Paramètres invalides |
| 401 | Unauthorized — Token manquant ou invalide |
| 403 | Forbidden — Permissions insuffisantes |
| 404 | Not Found — Ressource inexistante |
| 409 | Conflict — Conflit (ex: email déjà utilisé) |
| 422 | Unprocessable — Validation échouée |
| 429 | Too Many Requests — Rate limit atteint |
| 500 | Internal Server Error |

**Format d'erreur :**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Le champ 'price' est requis",
    "field": "price"
  }
}
```

---

*Collection Postman complète disponible sur demande.*

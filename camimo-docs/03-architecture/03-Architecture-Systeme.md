# ARCHITECTURE DU SYSTEME — CAMIMO.CM

**Version :** 1.0
**Date :** 31 Mai 2026

---

## 1. VUE D'ENSEMBLE

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────────┐  │
│  │  Web App │  │  Mobile  │  │  PWA (Service Worker)    │  │
│  │  React   │  │  React   │  │  Offline + Push Notif.   │  │
│  └────┬─────┘  └────┬─────┘  └────────────┬─────────────┘  │
└───────┼────────────┼────────────────────┼────────────────┘
        │            │                    │
        └────────────┴────────────────────┘
                     │ HTTPS
        ┌────────────▼────────────┐
        │     CLOUDFLARE CDN      │
        │  Cache + DDoS + SSL     │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │      API GATEWAY        │
        │   Rate Limit + Auth     │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │   APPLICATION LAYER     │
        │   Hono (Edge Runtime)   │
        │   tRPC / REST API       │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │      DATA LAYER         │
        │  ┌──────────────────┐   │
        │  │   Drizzle ORM    │   │
        │  └────────┬─────────┘   │
        └───────────┼─────────────┘
                    │
    ┌───────────────┼───────────────┐
    │               │               │
┌───▼────┐  ┌──────▼──────┐  ┌────▼────┐
│ MySQL  │  │    Redis    │  │   S3    │
│ (DB)   │  │   (Cache)   │  │(Images) │
└────────┘  └─────────────┘  └─────────┘
```

---

## 2. DIAGRAMME DES COMPOSANTS FRONTEND

```
App.tsx
 ├── I18nProvider (Context FR/EN)
 ├── AuthProvider (Context auth global)
 ├── Navbar (navigation + langue + auth)
 ├── Routes
 │   ├── / → HomePage (hero + search + listings + testimonials + diaspora)
 │   ├── /search → SearchPage (filtres + grille + carte)
 │   ├── /listing/:id → ListingDetailPage (photos + agent + réserver)
 │   ├── /agents → AgentsPage (annuaire agents public)
 │   ├── /agent/:id → AgentProfilePage (profil + annonces + avis)
 │   ├── /cities → CitiesPage (14 villes + quartiers)
 │   ├── /about → AboutPage (présentation CAMIMO)
 │   ├── /diaspora → DiasporaPage (pack spécifique)
 │   ├── /how-it-works → HowItWorksPage (process étape par étape)
 │   ├── /pricing → PricingPage (forfaits + paiement)
 │   ├── /publish → PublishPage (wizard 6 étapes)
 │   ├── /login → LoginPage (email/téléphone)
 │   ├── /register → RegisterPage (3 étapes + OTP)
 │   ├── /dashboard → DashboardPage (7 onglets agent)
 │   ├── /admin → AdminPage (7 onglets super admin)
 │   ├── /favorites → FavoritesPage (annonces sauvegardées)
 │   ├── /messages → MessagesPage (conversations temps réel)
 │   └── /profile → ProfilePage (infos + KYC + performance)
 └── Footer (navigation + contact + réseaux)
```

---

## 3. FLUX DE DONNEES

### 3.1 Publication d'une annonce

```
Utilisateur
    │
    ├──► PublishPage (wizard 6 étapes)
    │       ├── Validation frontend (required, format, taille)
    │       ├── Upload photos → S3 ( Cloudflare R2)
    │       └── Soumission
    │
    ├──► API POST /listings
    │       ├── Auth middleware (JWT verify)
    │       ├── Validation schema (Zod)
    │       ├── Drizzle ORM INSERT
    │       └── Réponse 201 { listingId, status: "pending" }
    │
    ├──► Notification
    │       ├── Email à l'agent (confirmation)
    │       └── Notification admin (nouvelle validation en attente)
    │
    └──► File de validation
            ├── Admin reçoit alerte
            ├── Validation manuelle sous 4h (SLA)
            └── Status → "active" (publiée)
```

### 3.2 Recherche d'annonce

```
Utilisateur
    │
    ├──► HomePage / SearchPage
    │       ├── Saisie filtres (ville, quartier, budget...)
    │       └── Requête API GET /listings?filters...
    │
    ├──► API Gateway
    │       ├── Rate limiting check
    │       ├── Cache Redis (requête identique < 5min)
    │       └── Si cache miss → DB query
    │
    ├──► Database
    │       ├── Index composite (city + status + transaction)
    │       ├── Full-text search (title + description)
    │       └── Return paginé (20 résultats/page)
    │
    └──► Frontend
            ├── Mise en cache SWR (stale-while-revalidate)
            ├── Rendu ListingCard[]
            └── URL search params synchronisés
```

### 3.3 Messagerie temps réel

```
Client A (Chercheur)          Serveur (WebSocket)          Client B (Agent)
       │                              │                           │
       │── POST /messages/conv-1 ────►│                           │
       │    { content: "Bonjour" }    │                           │
       │                            │── INSERT message            │
       │                            │── SELECT client_socket      │
       │                            │── WS emit "new_message" ───►│
       │                            │                             │──► Notification push
       │◄── 200 OK ────────────────│                             │
       │                            │                           │
       │◄── WS "new_message" ──────│◄──────────────────────────│── POST reply
```

---

## 4. ARCHITECTURE DE SECURITE

```
┌────────────────────────────────────────┐
│           PERIMETRE (Edge)             │
│  Cloudflare: DDoS + WAF + Bot Fight  │
└────────────────┬───────────────────────┘
                 │
┌────────────────▼───────────────────────┐
│         GATEWAY (Vercel Edge)          │
│  Rate Limiting: 100 req/min/IP       │
│  CORS: camimo.cm uniquement          │
│  Helmet: security headers            │
└────────────────┬───────────────────────┘
                 │
┌────────────────▼───────────────────────┐
│         AUTH (Middleware)              │
│  JWT verify (access token)             │
│  RBAC check (role permissions)         │
│  CSRF token validation                 │
└────────────────┬───────────────────────┘
                 │
┌────────────────▼───────────────────────┐
│         APPLICATION (Hono)             │
│  Input validation (Zod schemas)        │
│  Business logic                        │
│  Audit logging                         │
└────────────────┬───────────────────────┘
                 │
┌────────────────▼───────────────────────┐
│         DATA (Drizzle + MySQL)         │
│  Parameterized queries only            │
│  Row Level Security (RLS)              │
│  Encrypted fields (PII)                │
└────────────────────────────────────────┘
```

---

## 5. SCALABILITE

### Phase 1 — Lancement (0-10K users)
- Vercel Hobby (gratuit) + PlanetScale Hobby
- Cache Redis Upstash (10K req/jour gratuit)
- Suffisant pour le MVP et les premiers mois

### Phase 2 — Croissance (10K-100K users)
- Vercel Pro ($20/mois) + PlanetScale Pro
- Redis Upstash Pay-per-use
- Cloudflare Pro pour le CDN
- Autoscaling automatique

### Phase 3 — Maturité (100K+ users)
- Vercel Enterprise ou infrastructure dédiée (AWS/GCP)
- Read replicas MySQL
- Redis cluster
- Sharding par région géographique
- CDN multi-région

---

*Architecture modulaire permettant l'évolution sans réécriture majeure.*

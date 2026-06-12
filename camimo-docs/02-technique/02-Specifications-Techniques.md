# SPECIFICATIONS TECHNIQUES — CAMIMO.CM

**Version :** 1.0
**Date :** 31 Mai 2026
**Statut :** Technique

---

## 1. STACK TECHNIQUE COMPLET

### 1.1 Frontend

| Couche | Technologie | Version | Justification |
|---|---|---|---|
| Framework | React | 18.x | Composants réutilisables, écosystème riche |
| Langage | TypeScript | 5.x | Typage fort, maintenance facilitée |
| Bundler | Vite | 7.x | Build ultra-rapide, HMR instantané |
| Styling | Tailwind CSS | 3.4 | Utility-first, design system cohérent |
| Composants UI | shadcn/ui | latest | Composants accessibles, personnalisables |
| Animations | Framer Motion | 11.x | Animations fluides, gestes natifs |
| Graphiques | Recharts | 2.x | Graphiques React natifs, légers |
| Router | React Router | 7.x | SPA routing avec HashRouter (static hosting) |
| State local | React Hooks | natif | useState, useReducer, useContext |
| State global | React Context | natif | AuthContext, I18nContext |
| Build | Vite + Rollup | 7.x | Tree-shaking, code splitting, optimisation |

### 1.2 Backend (Phase 1 — à implémenter)

| Couche | Technologie | Justification |
|---|---|---|
| Runtime | Node.js 20 LTS | Performance, async/await natif |
| Framework | Hono (Edge) | Ultra-léger, compatibilité Cloudflare Workers/Vercel Edge |
| ORM | Drizzle ORM | Type-safe, migrations SQL pures |
| Base de données | MySQL 8.0 / PostgreSQL 15 | Relations complexes, transactions ACID |
| Cache | Redis (Upstash) | Sessions, rate limiting, cache API |
| Auth | OAuth 2.0 + JWT | Passport.js ou Lucia Auth |
| Upload | Cloudflare R2 / AWS S3 | Stockage images, CDN global |
| Email | Resend / SendGrid | Transactionnels, newsletters |
| SMS | Twilio / Africa's Talking | OTP, notifications (couverture Cameroun) |
| WhatsApp | WhatsApp Business API | Notifications, contacts agents |

### 1.3 Infrastructure

| Service | Solution | Justification |
|---|---|---|
| Hosting frontend | Vercel / Netlify | Edge CDN, déploiement automatique |
| Hosting backend | Vercel Functions / Railway | Serverless, scaling automatique |
| Base de données | PlanetScale (MySQL) / Supabase (PG) | Serverless, branching, scaling |
| Images | Cloudflare Images | Optimisation, WebP, responsive |
| DNS | Cloudflare | CDN, DDoS protection, SSL gratuit |
| Monitoring | Vercel Analytics + Sentry | Performance, erreurs en temps réel |
| CI/CD | GitHub Actions | Tests, build, déploiement automatique |

---

## 2. ARCHITECTURE FRONTEND

### 2.1 Structure des dossiers

```
src/
  components/
    ui/                    # Composants shadcn/ui (Button, Card, Dialog...)
    SearchableSelect.tsx   # Combobox ville/quartier
    ListingCard.tsx        # Carte d'annonce (grid/list)
    Navbar.tsx             # Barre de navigation
    Footer.tsx             # Pied de page
  pages/
    HomePage.tsx           # Page d'accueil
    SearchPage.tsx         # Recherche avec filtres
    ListingDetailPage.tsx  # Détail d'annonce
    LoginPage.tsx          # Connexion
    RegisterPage.tsx       # Inscription (3 étapes)
    DashboardPage.tsx      # Tableau de bord agent
    AdminPage.tsx          # Panel administrateur
    PricingPage.tsx        # Tarifs et abonnements
    PublishPage.tsx        # Publication assistée (6 étapes)
    FavoritesPage.tsx      # Favoris utilisateur
    MessagesPage.tsx       # Messagerie temps réel
    ProfilePage.tsx        # Profil utilisateur
    CitiesPage.tsx         # Annuaire des villes
    AgentsPage.tsx         # Annuaire des agents
    AgentProfilePage.tsx   # Profil public agent
    AboutPage.tsx          # À propos
    DiasporaPage.tsx       # Espace diaspora
    HowItWorksPage.tsx     # Comment ça marche
  context/
    AuthContext.tsx        # Authentification globale
    I18nContext.tsx        # Internationalisation FR/EN
  data/
    mockData.ts            # Données de test (14 villes, 12 agents, 20+ annonces)
  hooks/
    useAuth.ts             # Hook authentification
    useI18n.ts             # Hook traductions
  lib/
    utils.ts               # Fonctions utilitaires (cn, formatPrice...)
  types/
    index.ts               # Types TypeScript globaux
public/
  assets/                # Images, avatars, photos annonces
```

### 2.2 Composants clés

**SearchableSelect**
- Props : options[], value, onChange, placeholder, searchPlaceholder, emptyMessage, disabled
- Interne : Popover (shadcn) + Command (shadcn) avec input filtrant
- Utilisé sur : HomePage, SearchPage, PublishPage (ville + quartier)

**ListingCard**
- Props : listing (type Listing), layout ('grid' | 'list')
- Features : image, prix, badges, équipements icônes, bouton favori, lien détail
- Responsive : 1 colonne mobile, 2 tablette, 3-4 desktop

### 2.3 Système de traduction (i18n)

```typescript
// Architecture
I18nContext.tsx
  ├── fr : { nav, hero, search, auth, profile, dashboard, admin, ... }
  └── en : { nav, hero, search, auth, profile, dashboard, admin, ... }

// Utilisation
const { t, lang, toggleLang } = useI18n();
const label = t('nav.home'); // "Accueil" ou "Home"
```

**Couverture :** 100% des textes UI traduits (300+ clés par langue)
**Fallback :** Français si une clé manque en anglais

---

## 3. ARCHITECTURE BACKEND (API)

### 3.1 Structure API REST

Base URL : `https://api.camimo.cm/v1`

```
/auth
  POST /register          → Créer compte
  POST /login             → Connexion (email ou téléphone)
  POST /logout            → Déconnexion
  POST /refresh           → Renouveler token
  POST /otp/send          → Envoyer OTP
  POST /otp/verify        → Vérifier OTP
  POST /password/reset    → Réinitialiser mot de passe

/listings
  GET    /                → Liste avec filtres (paginée)
  GET    /:id             → Détail d'une annonce
  POST   /                → Créer une annonce
  PUT    /:id             → Modifier une annonce
  DELETE /:id             → Supprimer une annonce
  POST   /:id/boost       → Booster une annonce
  POST   /:id/reserve     → Réserver 48h

/agents
  GET    /                → Liste des agents (filtrable)
  GET    /:id             → Profil public agent
  GET    /:id/listings    → Annonces d'un agent

/users
  GET    /me              → Mon profil
  PUT    /me              → Modifier profil
  GET    /me/favorites    → Mes favoris
  POST   /me/favorites/:id → Ajouter aux favoris
  DELETE /me/favorites/:id → Retirer des favoris

/messages
  GET    /conversations   → Liste des conversations
  GET    /:convId         → Messages d'une conversation
  POST   /:convId         → Envoyer un message

/admin
  GET    /dashboard       → KPI globaux
  GET    /validation-queue → File d'attente validation
  POST   /validate/:id    → Valider une annonce
  POST   /reject/:id      → Rejeter une annonce
  GET    /users           → Liste utilisateurs
  PUT    /users/:id/status → Changer statut utilisateur
  GET    /payments        → Historique paiements
  GET    /reports         → Rapports analytics

/payments
  POST   /subscribe       → Souscrire un abonnement
  POST   /boost           → Acheter un boost
  GET    /history         → Historique de paiements
```

### 3.2 Authentification JWT

```
Client                     Serveur
  |                          |
  |── POST /auth/login ─────>| (email + password)
  |                          |  bcrypt.compare()
  |<── { accessToken,  } ────|  jwt.sign(access, 15min)
  |    { refreshToken }      |  jwt.sign(refresh, 7j)
  |                          |
  |── API call ─────────────>| Authorization: Bearer <accessToken>
  |                          |  jwt.verify()
  |<── 200 ─────────────────>|
  |                          |
  |── API call ─────────────>| (token expiré)
  |<── 401 ─────────────────>|
  |                          |
  |── POST /auth/refresh ──>| refreshToken (cookie httpOnly)
  |<── { accessToken } ─────|  jwt.verify(refresh)
  |                          |  jwt.sign(new access)
```

**Sécurité :**
- Access token : 15 minutes (localStorage)
- Refresh token : 7 jours (cookie httpOnly, secure, sameSite=strict)
- Rotation des refresh tokens à chaque usage
- Blacklist des refresh tokens à la déconnexion (Redis)

---

## 4. BASE DE DONNEES (Schéma)

### 4.1 Tables principales

```sql
-- Utilisateurs
CREATE TABLE users (
  id            VARCHAR(36) PRIMARY KEY,  -- UUID
  email         VARCHAR(255) UNIQUE,
  phone         VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,     -- bcrypt
  name          VARCHAR(100) NOT NULL,
  avatar        VARCHAR(500),
  role          ENUM('client','agent','agence','admin') DEFAULT 'client',
  status        ENUM('active','pending','suspended','deleted') DEFAULT 'pending',
  kyc_status    ENUM('none','pending','verified','rejected') DEFAULT 'none',
  kyc_doc_front VARCHAR(500),               -- URL CNI recto
  kyc_doc_back  VARCHAR(500),               -- URL CNI verso
  kyc_selfie    VARCHAR(500),               -- URL selfie
  city          VARCHAR(50),
  neighborhood  VARCHAR(50),
  bio           TEXT,
  language      ENUM('fr','en') DEFAULT 'fr',
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

-- Annonces
CREATE TABLE listings (
  id            VARCHAR(36) PRIMARY KEY,
  user_id       VARCHAR(36) NOT NULL REFERENCES users(id),
  title         VARCHAR(200) NOT NULL,
  description   TEXT NOT NULL,
  transaction   ENUM('rent','sale') NOT NULL,
  property_type VARCHAR(50) NOT NULL,
  city          VARCHAR(50) NOT NULL,
  neighborhood  VARCHAR(100) NOT NULL,
  address       TEXT,
  price         INT NOT NULL,
  price_type    ENUM('month','total') DEFAULT 'month',
  negotiable    BOOLEAN DEFAULT FALSE,
  bedrooms      INT DEFAULT 0,
  bathrooms     INT DEFAULT 1,
  area          INT,                       -- m²
  floor         VARCHAR(20),
  standing      ENUM('standard','moyen','haut') DEFAULT 'standard',
  advance_rent  VARCHAR(20),
  equipments    JSON,                      -- ["ac","parking",...]
  images        JSON NOT NULL,             -- ["url1","url2",...]
  badges        JSON DEFAULT '[]',         -- ["nouveau","verifie"]
  status        ENUM('active','pending','paused','reserved','sold','rejected') DEFAULT 'pending',
  views         INT DEFAULT 0,
  favorites_count INT DEFAULT 0,
  boost_top     TIMESTAMP NULL,            -- Date expiration À la Une
  boost_urgent  TIMESTAMP NULL,            -- Date expiration Urgent
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

-- Favoris
CREATE TABLE favorites (
  user_id     VARCHAR(36) NOT NULL REFERENCES users(id),
  listing_id  VARCHAR(36) NOT NULL REFERENCES listings(id),
  created_at  TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, listing_id)
);

-- Messages / Conversations
CREATE TABLE conversations (
  id          VARCHAR(36) PRIMARY KEY,
  listing_id  VARCHAR(36) NOT NULL REFERENCES listings(id),
  client_id   VARCHAR(36) NOT NULL REFERENCES users(id),
  agent_id    VARCHAR(36) NOT NULL REFERENCES users(id),
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
  id              VARCHAR(36) PRIMARY KEY,
  conversation_id VARCHAR(36) NOT NULL REFERENCES conversations(id),
  sender_id       VARCHAR(36) NOT NULL REFERENCES users(id),
  content         TEXT NOT NULL,
  read            BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMP DEFAULT NOW()
);

-- Réservations 48h
CREATE TABLE reservations (
  id          VARCHAR(36) PRIMARY KEY,
  listing_id  VARCHAR(36) NOT NULL REFERENCES listings(id),
  client_id   VARCHAR(36) NOT NULL REFERENCES users(id),
  agent_id    VARCHAR(36) NOT NULL REFERENCES users(id),
  status      ENUM('pending','confirmed','cancelled','expired') DEFAULT 'pending',
  expires_at  TIMESTAMP NOT NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Paiements
CREATE TABLE payments (
  id          VARCHAR(36) PRIMARY KEY,
  user_id     VARCHAR(36) NOT NULL REFERENCES users(id),
  type        ENUM('subscription','boost_top','boost_urgent','reservation') NOT NULL,
  amount      INT NOT NULL,                 -- FCFA
  method      ENUM('om','momo','card','paypal','transfer') NOT NULL,
  status      ENUM('pending','completed','failed','refunded') DEFAULT 'pending',
  reference   VARCHAR(100),                -- Référence externe (OM, MoMo...)
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Abonnements
CREATE TABLE subscriptions (
  id          VARCHAR(36) PRIMARY KEY,
  user_id     VARCHAR(36) NOT NULL REFERENCES users(id),
  plan        ENUM('free','basic','standard','premium','diaspora') NOT NULL,
  billing     ENUM('monthly','yearly') DEFAULT 'monthly',
  status      ENUM('active','cancelled','expired') DEFAULT 'active',
  starts_at   TIMESTAMP DEFAULT NOW(),
  ends_at     TIMESTAMP NOT NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Avis / Reviews
CREATE TABLE reviews (
  id          VARCHAR(36) PRIMARY KEY,
  listing_id  VARCHAR(36) NOT NULL REFERENCES listings(id),
  reviewer_id VARCHAR(36) NOT NULL REFERENCES users(id),
  agent_id    VARCHAR(36) NOT NULL REFERENCES users(id),
  rating      INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment     TEXT,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Villes et quartiers (données de référence)
CREATE TABLE cities (
  id            VARCHAR(36) PRIMARY KEY,
  name          VARCHAR(50) NOT NULL,
  name_en       VARCHAR(50),
  region        VARCHAR(50) NOT NULL,
  neighborhoods JSON NOT NULL
);
```

### 4.2 Index critiques

```sql
CREATE INDEX idx_listings_city ON listings(city);
CREATE INDEX idx_listings_neighborhood ON listings(neighborhood);
CREATE INDEX idx_listings_transaction ON listings(transaction);
CREATE INDEX idx_listings_status ON listings(status);
CREATE INDEX idx_listings_price ON listings(price);
CREATE INDEX idx_listings_boost ON listings(boost_top, boost_urgent);
CREATE INDEX idx_messages_conv ON messages(conversation_id, created_at);
CREATE INDEX idx_listings_user ON listings(user_id, status);
CREATE FULLTEXT INDEX idx_listings_search ON listings(title, description);
```

---

## 5. PERFORMANCE ET OPTIMISATION

### 5.1 Objectifs

| Métrique | Objectif | Méthode |
|---|---|---|
| First Contentful Paint | < 1.5s | SSR + préchargement |
| Time to Interactive | < 3.5s | Code splitting + lazy loading |
| Lighthouse Score | > 90 | Optimisations ci-dessous |
| API Response Time | < 200ms | Cache + indexation |

### 5.2 Techniques

- **Images :** WebP automatique, lazy loading, srcset responsive
- **Code splitting :** par route (React.lazy + Suspense)
- **Cache :** SWR/React Query pour les données API
- **Compression :** Brotli + Gzip côté serveur
- **CDN :** Cloudflare pour assets statiques
- **PWA :** Service worker pour offline, manifest.json
- **Préchargement :** `<link rel="preload">` pour fonts et CSS critiques

---

## 6. SECURITE TECHNIQUE

| Menace | Contre-mesure |
|---|---|
| Injection SQL | Requêtes paramétrées (Drizzle ORM) |
| XSS | Échappement automatique React + CSP headers |
| CSRF | Tokens CSRF sur mutations, SameSite cookies |
| Brute force | Rate limiting (5 tentatives/15min) + CAPTCHA |
| Upload malveillant | Validation type MIME, scan antivirus, sandbox |
| Session hijacking | HTTPOnly cookies, rotation refresh token |
| Man-in-the-middle | HTTPS forcé (HSTS), certificat valide |
| DDoS | Cloudflare Rate Limiting + Challenge pages |
| Data leak | Chiffrement AES-256 au repos, accès minimal (RBAC) |

---

## 7. INTEGRATIONS EXTERNES

| Service | Usage | Type d'intégration |
|---|---|---|
| Orange Money API | Paiements mobiles Cameroun | API REST |
| MTN MoMo API | Paiements mobiles Cameroun | API REST |
| Stripe | Cartes bancaires + PayPal | SDK JavaScript |
| Africa's Talking | SMS OTP | API REST |
| WhatsApp Business API | Notifications + contacts | API REST (Meta) |
| Google Maps API | Carte des annonces | JavaScript SDK |
| Cloudflare Images | Optimisation images | API REST |
| Sentry | Monitoring erreurs | SDK JavaScript |
| Resend | Emails transactionnels | API REST |

---

*Document référence pour toute l'équipe de développement.*

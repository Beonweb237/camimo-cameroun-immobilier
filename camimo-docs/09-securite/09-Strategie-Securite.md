# STRATEGIE DE SECURITE — CAMIMO.CM
**Version :** 1.0 | **Date :** 31 Mai 2026 | **Classification :** Confidentiel

---

## 1. POLITIQUE DE SECURITE

CAMIMO manipule des données sensibles (PII, documents KYC, transactions financières). Cette stratégie définit les mesures de protection à tous les niveaux.

---

## 2. MENACES IDENTIFIEES

| Menace | Impact | Probabilité | Niveau |
|--------|--------|-------------|--------|
| Faux profils / annonces frauduleuses | Perte de confiance utilisateurs | Élevée | CRITIQUE |
| Vol de données personnelles | Violation RGPD, sanctions | Moyenne | CRITIQUE |
| Piratage comptes (brute force) | Accès non autorisé, fraudes | Élevée | ÉLEVÉ |
| DDoS / indisponibilité | Perte de revenus | Moyenne | ÉLEVÉ |
| Injection SQL / XSS | Compromission base de données | Faible | CRITIQUE |
| Upload de fichiers malveillants | Infection serveur | Moyenne | ÉLEVÉ |
| Interception communications (MITM) | Vol credentials | Moyenne | ÉLEVÉ |
| Abus API (scraping) | Surcharge serveur | Élevée | MOYEN |

---

## 3. MESURES DE PROTECTION

### 3.1 Authentification et Autorisation

```
┌─────────────────────────────────────────┐
│           COUCHE AUTH                    │
├─────────────────────────────────────────┤
│  • JWT access token (15 min)            │
│  • JWT refresh token (7 jours, httpOnly)│
│  • Rotation refresh token à chaque usage│
│  • Blacklist refresh à déconnexion      │
│  • bcrypt cost=12 pour mots de passe    │
│  • Rate limiting : 5 tentatives/15 min  │
│  • Complexité MDP : 8+ chars, 1 maj, 1 chiffre │
│  • 2FA optionnel pour agents/agences    │
└─────────────────────────────────────────┘
```

### 3.2 Vérification KYC (Anti-fraude)

**Processus en 4 étapes :**
1. Upload CNI recto-verso (JPEG/PNG, max 10Mo)
2. Selfie en temps réel avec détection de vivacité (Liveness detection)
3. Comparaison faciale CNI ↔ Selfie (API de reconnaissance faciale)
4. Validation manuelle par opérateur CAMIMO sous 24h

**Score de confiance :**
- Document valide + correspondance faciale + validation manuelle = **VERIFIED**
- Document douteux = **PENDING** (demande de documents additionnels)
- Document frauduleux = **REJECTED** (compte suspendu)

### 3.3 Protection des données

| Type de donnée | Chiffrement | Stockage |
|----------------|-------------|----------|
| Mots de passe | bcrypt (irréversible) | DB |
| Documents KYC | AES-256 | S3 (bucket privé) |
| Tokens JWT | HS256 | Client localStorage + Cookie httpOnly |
| Données bancaires | AES-256 + clé HSM | S3 (bucket isolé) |
| Communications | TLS 1.3 | Transit uniquement |
| Données PII | AES-256 (champs sensibles) | DB |

### 3.4 Headers de sécurité HTTP

```
Strict-Transport-Security: max-age=63072000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https://images.camimo.cm data:; connect-src 'self' https://api.camimo.cm;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(self)
```

### 3.5 Rate Limiting

| Endpoint | Limite | Fenêtre |
|----------|--------|---------|
| /auth/login | 5 requêtes | 15 minutes |
| /auth/register | 3 requêtes | 1 heure |
| /auth/otp/send | 3 requêtes | 1 heure |
| API générale | 100 requêtes | 1 minute |
| Upload images | 10 requêtes | 5 minutes |

---

## 4. GESTION DES INCIDENTS

### 4.1 Classification des incidents

| Sévérité | Définition | Exemples | Temps de réponse |
|----------|-----------|----------|------------------|
| **P0 — Critique** | Service indisponible, données compromises | DB hack, DDoS majeur | 15 minutes |
| **P1 — Élevé** | Fonctionnalité critique impactée | Auth down, paiements KO | 1 heure |
| **P2 — Moyen** | Fonctionnalité non-critique impactée | Stats indisponibles | 4 heures |
| **P3 — Faible** | Bug mineur, amélioration | UI glitch | 24 heures |

### 4.2 Procédure d'incident

```
1. DETECTION  ──► Monitoring (Sentry + Vercel) ou signalement
       │
2. CONTAINMENT ──► Isoler le système affecté, bloquer les accès suspects
       │
3. ANALYSIS  ──► Identifier la cause racine, évaluer l'impact
       │
4. ERADICATION ──► Corriger la vulnérabilité, supprimer les menaces
       │
5. RECOVERY  ──► Restaurer les services, vérifier l'intégrité
       │
6. POST-MORTEM ──► Rapport d'incident, leçons apprises, actions correctives
```

---

## 5. CONFORMITE LEGALE

### 5.1 Protection des données (Cameroun)
- Consentement explicite pour la collecte de données
- Droit d'accès, de modification et de suppression
- Politique de confidentialité publique et accessible
- Conservation limitée (3 ans après suppression compte)

### 5.2 Transactions financières
- Conformité réglementaire Orange Money / MTN MoMo
- Traçabilité complète des transactions
- Archivage 5 ans (obligation légale)

### 5.3 Propriété intellectuelle
- Vérification des droits sur les photos uploadées
- DMCA takedown procedure pour contenu signalé

---

*Document confidentiel — Distribution limitée à l'équipe technique et la direction.*

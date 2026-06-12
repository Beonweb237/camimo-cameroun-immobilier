# PLAN DE DEVELOPPEMENT ET ROADMAP — CAMIMO.CM

**Version :** 1.0 | **Date :** 31 Mai 2026

---

## 1. ROADMAP GLOBALE

```
2026                    2027
|───────────────────────|───────────────────────|───────────────────────|
Juin   Juil   Aou   Sep   Oct   Nov   Dec   Jan   Fev   Mar   Avr   Mai
├──MVP──┤
        ├───Phase 1───┤
                      ├─────Phase 2─────┤
                                        ├──────Phase 3──────┤
```

---

## 2. MVP — MAQUETTE FONCTIONNELLE (Juin 2026)

**Durée :** 2-3 semaines
**Objectif :** Version démontrable avec données test, toutes les interfaces opérationnelles

### Livrables MVP

| # | Livrable | Détail | Statut |
|---|----------|--------|--------|
| 1 | Maquette web complète | 17 pages React fonctionnelles avec données test | ✅ FAIT |
| 2 | Système bilingue FR/EN | 300+ clés de traduction, toggle global | ✅ FAIT |
| 3 | 14 villes + quartiers | 14 villes camerounaises avec ~30 quartiers chacune | ✅ FAIT |
| 4 | 12 agents de test | Profils complets avec KYC, spécialités, stats | ✅ FAIT |
| 5 | 20+ annonces test | Variées par type, ville, prix, équipements | ✅ FAIT |
| 6 | Design system | Charte graphique, composants UI, animations | ✅ FAIT |
| 7 | Navigation complète | HashRouter, toutes les routes fonctionnelles | ✅ FAIT |
| 8 | Pages statiques | À propos, Comment ça marche, Diaspora, Villes | ✅ FAIT |

### Pages du MVP (17 pages)

1. ✅ **HomePage** — Hero recherche, villes populaires, annonces vedettes, témoignages, stats
2. ✅ **SearchPage** — Filtres complets, grille/liste/carte, tri, pagination
3. ✅ **ListingDetailPage** — Galerie photos, description, équipements, agent, réserver, signaler
4. ✅ **LoginPage** — Email/téléphone, connexion rapide démo (3 rôles)
5. ✅ **RegisterPage** — 3 étapes (type de compte → infos → OTP)
6. ✅ **DashboardPage** — 7 onglets (dashboard, annonces, réservations, messages, stats, profil, paramètres)
7. ✅ **AdminPage** — 7 onglets (KPI, utilisateurs, annonces, validation, paiements, rapports, config)
8. ✅ **PricingPage** — 5 forfaits + boosts, modal paiement
9. ✅ **PublishPage** — Wizard 6 étapes avec validation progressive
10. ✅ **FavoritesPage** — Grille des annonces sauvegardées
11. ✅ **MessagesPage** — 6 conversations temps réel
12. ✅ **ProfilePage** — Infos, KYC, performance, forfait
13. ✅ **CitiesPage** — 14 villes avec filtres par région et recherche
14. ✅ **AboutPage** — Mission, valeurs, équipe, stats
15. ✅ **DiasporaPage** — Pack diaspora, fonctionnalités, tarification
16. ✅ **HowItWorksPage** — Process étape par étape (chercheur/propriétaire), FAQ
17. ✅ **AgentsPage** — Annuaire 12 agents avec filtres et profils publics

### Stack MVP
- React 18 + TypeScript 5 + Vite 7
- Tailwind CSS 3 + shadcn/ui
- Framer Motion (animations)
- React Router (HashRouter)
- Données mockées en mémoire
- Hébergement statique (Vercel)

---

## 3. PHASE 1 — BACKEND + PRODUCTION (Juillet — Octobre 2026)

**Durée :** 4 mois
**Objectif :** Backend complet, base de données, API sécurisée, authentification réelle

### Sprint 1 (Juillet) — Fondations

| Tâche | Jours | Responsable |
|-------|-------|-------------|
| Setup infrastructure (Vercel + PlanetScale + Redis) | 2 | DevOps |
| Schéma base de données Drizzle + migrations | 3 | Backend |
| Authentification complète (register/login/JWT/refresh) | 5 | Backend |
| API CRUD utilisateurs | 3 | Backend |
| API CRUD annonces | 5 | Backend |
| Upload images (Cloudflare R2) | 2 | Backend |
| Tests unitaires API | 3 | QA |

**Livrable :** API fonctionnelle avec Postman collection

### Sprint 2 (Août) — Core Features

| Tâche | Jours | Responsable |
|-------|-------|-------------|
| Intégration frontend ↔ backend (Auth, Listings) | 5 | Fullstack |
| Système de recherche (filtres + full-text) | 4 | Backend |
| Favoris (backend + frontend) | 2 | Fullstack |
| Messagerie temps réel (WebSocket) | 5 | Backend |
| Système KYC (upload + validation admin) | 4 | Backend |
| Réservations 48h | 3 | Fullstack |

**Livrable :** Plateforme fonctionnelle avec données réelles

### Sprint 3 (Septembre) — Paiements + Abonnements

| Tâche | Jours | Responsable |
|-------|-------|-------------|
| Intégration Orange Money API | 4 | Backend |
| Intégration MTN MoMo API | 4 | Backend |
| Intégration Stripe (carte + PayPal) | 3 | Backend |
| Système d'abonnements | 4 | Fullstack |
| Système de boosts (À la Une + Urgent) | 3 | Fullstack |
| Webhook paiements + notifications | 3 | Backend |

**Livrable :** Système de paiement complet

### Sprint 4 (Octobre) — Admin + Polish

| Tâche | Jours | Responsable |
|-------|-------|-------------|
| Panel admin complet | 5 | Frontend |
| Analytics et rapports | 3 | Backend |
| Notifications (email + SMS + push) | 4 | Backend |
| SEO optimisation | 2 | Frontend |
| Tests E2E (Playwright) | 5 | QA |
| Performance optimisation | 3 | Fullstack |
| Documentation technique | 2 | Tech Lead |

**Livrable :** Version production v1.0

---

## 4. PHASE 2 — MOBILE + FEATURES AVANCEES (Nov 2026 — Fev 2027)

### Mobile App (React Native)

| Tâche | Durée |
|-------|-------|
| Setup React Native + navigation | 1 semaine |
| Écrans auth (login/register) | 1 semaine |
| Écran recherche + filtres | 2 semaines |
| Écran détail annonce | 1 semaine |
| Écran messagerie | 1 semaine |
| Écran profil + dashboard | 1 semaine |
| Push notifications | 1 semaine |
| Tests + déploiement stores | 1 semaine |

### Features avancées

| Feature | Description |
|---------|-------------|
| Carte interactive | Google Maps avec pins des annonces |
| Visites virtuelles 360° | Intégration Matterport |
| IA recommandation | Suggestions basées sur l'historique |
| Chatbot | Assistant virtuel pour la recherche |
| Video visites | Visites en direct pour la diaspora |
| API publique | Pour les agences partenaires |

---

## 5. PHASE 3 — ECOSYSTEME + CROISSANCE (Mar — Mai 2027)

| Initiative | Description |
|------------|-------------|
| Expansion régionale | Ouverture Côte d'Ivoire, Sénégal, Gabon |
| Programme partenaires | Commission pour agents apporteurs d'affaires |
| Assurance location | Partenariat avec assureur local |
| Crédit immobilier | Partenariat avec banques camerounaises |
| Marketplace services | Déménagement, rénovation, décoration |

---

## 6. REPARTITION EQUIPE

### Phase MVP (actuel)
- 1 Lead Dev Frontend (React/TypeScript)
- Maquettes fonctionnelles complètes ✅

### Phase 1 (Juillet — Octobre)
- 1 Lead Dev Frontend
- 1 Backend Developer (Node/Hono/Drizzle)
- 1 DevOps / Fullstack
- 1 UI/UX Designer
- 1 QA Engineer

### Phase 2+ (Novembre — )
- +1 Mobile Developer (React Native)
- +1 Backend Developer
- 1 Product Manager
- 1 Growth / Marketing

---

## 7. BUDGET ESTIME (Phase 1)

| Poste | Coût mensuel | Durée | Total |
|-------|-------------|-------|-------|
| Équipe technique (4 pers.) | 2 500 000 FCFA | 4 mois | 10 000 000 FCFA |
| Infrastructure (Vercel Pro + DB + Redis) | 200 000 FCFA | 4 mois | 800 000 FCFA |
| Services externes (SMS, Email, CDN) | 100 000 FCFA | 4 mois | 400 000 FCFA |
| Marketing lancement | — | — | 2 000 000 FCFA |
| **TOTAL PHASE 1** | | | **13 200 000 FCFA (~20 000 USD)** |

---

*Roadmap adaptable selon les retours utilisateurs et les ressources disponibles.*

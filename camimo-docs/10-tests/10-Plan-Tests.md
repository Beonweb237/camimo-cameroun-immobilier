# PLAN DE TESTS — CAMIMO.CM
**Version :** 1.0 | **Date :** 31 Mai 2026

---

## 1. STRATEGIE DE TEST

### 1.1 Types de tests

| Type | Outil | Couverture | Responsable |
|------|-------|-----------|-------------|
| **Tests unitaires** | Vitest | Fonctions utilitaires, hooks | Développeur |
| **Tests composants** | Testing Library + Vitest | Composants React isolés | Développeur |
| **Tests E2E** | Playwright | Parcours utilisateurs complets | QA Engineer |
| **Tests API** | Postman + Newman | Endpoints backend | Backend Dev |
| **Tests performance** | Lighthouse + k6 | Temps de chargement, charge | QA Engineer |
| **Tests sécurité** | OWASP ZAP | Vulnérabilités | Security Lead |
| **Tests accessibilité** | axe-core | WCAG 2.1 AA | QA Engineer |

### 1.2 Environnements

| Environnement | URL | Usage |
|---------------|-----|-------|
| Local | localhost:5173 | Développement |
| Preview | *.vercel.app | Pull requests |
| Staging | staging.camimo.cm | Tests pré-prod |
| Production | camimo.cm | Live |

---

## 2. SCENARIOS DE TEST E2E (Playwright)

### Parcours 1 : Inscription complète
```gherkin
Feature: Inscription d'un nouvel utilisateur
  Scenario: Inscription réussie comme particulier
    Given Je suis sur la page d'accueil
    When Je clique sur "S'inscrire"
    And Je sélectionne "Particulier"
    And Je remplis le formulaire avec des informations valides
    And Je clique sur "Continuer"
    And Je saisis le code OTP reçu
    Then Je suis connecté et redirigé vers la page d'accueil
    And Mon nom apparaît dans la navbar

  Scenario: Inscription avec email déjà utilisé
    Given Un compte existe avec l'email "test@email.cm"
    When Je tente de m'inscrire avec le même email
    Then Un message d'erreur s'affiche : "Cet email est déjà utilisé"
```

### Parcours 2 : Recherche et contact
```gherkin
Feature: Rechercher un logement et contacter l'agent
  Scenario: Recherche par ville et quartier
    Given Je suis sur la page d'accueil
    When Je sélectionne "Yaounde" comme ville
    And Je sélectionne "Bastos" comme quartier
    And Je clique sur "Rechercher"
    Then Je vois les annonces de Bastos, Yaounde
    And Les filtres latéraux sont disponibles

  Scenario: Contact WhatsApp depuis une annonce
    Given Je suis sur la page d'une annonce
    When Je clique sur le bouton "WhatsApp"
    Then Une conversation WhatsApp s'ouvre avec le message pré-rempli
```

### Parcours 3 : Publication d'annonce (Agent)
```gherkin
Feature: Publier une annonce immobilière
  Scenario: Publication complète avec validation
    Given Je suis connecté comme agent vérifié
    When Je vais sur "Nouvelle annonce"
    And Je complète les 6 étapes du wizard
    And Je soumets l'annonce
    Then L'annonce apparaît dans "Mes annonces" avec statut "En attente"
    And Je reçois un email de confirmation
```

### Parcours 4 : Réservation 48h
```gherkin
Feature: Réserver un bien pour 48h
  Scenario: Réservation réussie
    Given Je suis connecté comme client
    And Je suis sur une annonce active
    When Je clique sur "Réserver 48h"
    And Je confirme la réservation
    Then L'annonce affiche le statut "Réservée"
    And Le compte à rebours de 48h s'affiche
```

### Parcours 5 : KYC — Vérification agent
```gherkin
Feature: Vérification d'identité KYC
  Scenario: Agent upload ses documents KYC
    Given Je suis connecté comme agent
    When Je vais dans "Paramètres > Vérification"
    And J'upload ma CNI recto-verso
    And Je prends un selfie
    Then Le statut passe à "En cours de vérification"
    And L'admin reçoit une notification
```

### Parcours 6 : Admin — Validation d'annonce
```gherkin
Feature: Valider une annonce en attente
  Scenario: Admin valide une annonce
    Given Je suis connecté comme super admin
    And Une annonce est en attente de validation
    When Je vais dans "Validations"
    And Je clique sur "Valider"
    Then L'annonce passe au statut "Active"
    And L'agent reçoit une notification
```

### Parcours 7 : Paiement abonnement
```gherkin
Feature: Souscrire à un abonnement
  Scenario: Paiement Orange Money réussi
    Given Je suis connecté comme agent
    When Je vais sur "Tarifs"
    And Je choisis le forfait "Standard"
    And Je sélectionne "Orange Money" comme paiement
    And Je valide le paiement
    Then Mon abonnement est actif
    And Je peux publier jusqu'à 20 annonces
```

---

## 3. TESTS API (Postman)

### Collection : Auth
```javascript
// Test : Login réussi
pm.test("Status code is 200", () => pm.response.to.have.status(200));
pm.test("Returns access token", () => {
  const json = pm.response.json();
  pm.expect(json.data.accessToken).to.exist;
  pm.expect(json.data.refreshToken).to.exist;
});

// Test : Login échoué
pm.test("Status code is 401", () => pm.response.to.have.status(401));
pm.test("Returns error message", () => {
  const json = pm.response.json();
  pm.expect(json.error.code).to.eql("INVALID_CREDENTIALS");
});
```

### Collection : Listings
```javascript
// Test : Créer une annonce (auth requise)
pm.test("Status 201 when authenticated", () => pm.response.to.have.status(201));
pm.test("Returns listing id", () => {
  const json = pm.response.json();
  pm.expect(json.data.id).to.exist;
  pm.expect(json.data.status).to.eql("pending");
});

// Test : Recherche avec filtres
pm.test("Returns filtered results", () => {
  const json = pm.response.json();
  const allYaounde = json.data.listings.every(l => l.city === "yaounde");
  pm.expect(allYaounde).to.be.true;
});
```

---

## 4. TESTS PERFORMANCE

### 4.1 Lighthouse (par page)

| Page | Performance | Accessibilité | Best Practices | SEO | Objectif |
|------|-------------|---------------|----------------|-----|----------|
| Home | > 90 | 100 | 100 | 100 | Vert |
| Search | > 85 | 100 | 100 | 100 | Vert |
| Detail | > 90 | 100 | 100 | 100 | Vert |
| Dashboard | > 80 | 100 | 100 | 90 | Vert |

### 4.2 Load Testing (k6)

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 },   // Montée progressive
    { duration: '5m', target: 100 },   // Charge stable
    { duration: '2m', target: 200 },   // Pic de charge
    { duration: '2m', target: 0 },     // Descente
  ],
};

export default function () {
  const res = http.get('https://camimo.cm/api/listings?city=yaounde');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
  });
}
```

---

## 5. CALENDRIER DE TESTS

| Phase | Période | Tests |
|-------|---------|-------|
| **Sprint Test** | Chaque sprint (2 sem.) | Unit + Composant + Code Review |
| **Integration Test** | Fin Phase 1 | API + E2E critiques |
| **UAT** | Avant production | E2E complets + Beta testeurs |
| **Pen Test** | Avant production | OWASP ZAP + Audit sécurité |
| **Load Test** | Avant production | k6 (jusqu'à 1000 users concurrents) |
| **Regression** | Chaque release | Suite E2E complète (~30 min) |

---

*Plan de tests évolutif, à adapter selon les retours de la QA.*

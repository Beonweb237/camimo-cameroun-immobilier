# CAHIER DES CHARGES FONCTIONNEL — CAMIMO.CM

**Version :** 2.0
**Date :** 31 Mai 2026
**Projet :** CAMIMO — Plateforme Immobilière du Cameroun
**Statut :** Final

---

## 1. CONTEXTE ET PRESENTATION

### 1.1 Contexte
Le marché immobilier camerounais fait face à un problème majeur : le manque de transparence et la difficulté de trouver un logement en toute confiance. Entre les annonces frauduleuses, les agents indélicats, les prix non affichés et l'absence de vérification, la recherche immobilière au Cameroun reste un parcours du combattant pour des millions de Camerounais et de la diaspora.

CAMIMO (Cameroun Immobilier) est une plateforme web complète qui répond à ce besoin en offrant un service de mise en relation sécurisé, transparent et innovant entre propriétaires, agents immobiliers et locataires/acheteurs.

### 1.2 Objectifs
- **Centraliser** l'offre immobilière camerounaise sur une plateforme unique
- **Sécuriser** les transactions par un système de vérification KYC (Know Your Customer)
- **Accompagner** la diaspora camerounaise dans leurs projets immobiliers à distance
- **Professionnaliser** le métier d'agent immobilier au Cameroun
- **Couvrir** les 10 régions et 14 villes principales du Cameroun

### 1.3 Cibles
- **Chercheurs** : Particuliers, familles, étudiants, expatriés
- **Diaspora** : Camerounais résidant à l'étranger (France, Belgique, Canada, USA, etc.)
- **Annonceurs** : Agents immobiliers individuels, agences, particuliers propriétaires
- **Administrateurs** : Équipe CAMIMO (validation, support, finance)

---

## 2. FONCTIONNALITES PAR ACTEUR

### 2.1 VISITEUR (Non connecté)

| Fonctionnalité | Description | Priorité |
|---|---|---|
| F1.1 — Recherche géographique | Recherche par ville et quartier avec auto-complétion | Critique |
| F1.2 — Filtres avancés | Budget, type de bien, chambres, équipements, standing | Critique |
| F1.3 — Affichage annonces | Grille/liste avec photos, prix, badges (nouveau/vérifié/urgent) | Critique |
| F1.4 — Détail d'annonce | Galerie photos, description, équipements, localisation carte, agent | Critique |
| F1.5 — Contact agent | WhatsApp, téléphone, messagerie (redirection login si non connecté) | Critique |
| F1.6 — Partage annonce | Partage WhatsApp, copie lien, réseaux sociaux | Moyenne |
| F1.7 — Signalement | Signaler une annonce suspecte avec motif | Moyenne |
| F1.8 — Consulter agents | Voir l'annuaire des agents et leurs profils publics | Moyenne |
| F1.9 — Pages informatives | Villes, Comment ça marche, À propos, Diaspora, Tarifs | Critique |
| F1.10 — Bascule langue | FR / EN sur toute l'interface | Critique |

### 2.2 UTILISATEUR CONNECTÉ (Chercheur)

| Fonctionnalité | Description | Priorité |
|---|---|---|
| F2.1 — Inscription | Email/téléphone + mot de passe, OTP de vérification | Critique |
| F2.2 — Connexion | Email ou téléphone + mot de passe, "Se souvenir de moi" | Critique |
| F2.3 — Mot de passe oublié | Réinitialisation par email ou SMS | Moyenne |
| F2.4 — Favoris | Ajouter/retirer des annonces aux favoris | Critique |
| F2.5 — Messagerie interne | Conversations temps réel avec agents, historique | Critique |
| F2.6 — Réservation 48h | Bloquer un bien pendant 48h pour visiter | Forte |
| F2.7 — Profil utilisateur | Informations personnelles, photo, préférences | Forte |
| F2.8 — Alertes | Notification quand un bien correspondant est publié | Moyenne |
| F2.9 — Avis | Laisser un avis et une note après transaction | Moyenne |
| F2.10 — Export données | Téléchargement RGPD de ses données | Faible |

### 2.3 ANNONCEUR (Agent / Agence / Particulier)

| Fonctionnalité | Description | Priorité |
|---|---|---|
| F3.1 — Publication assistée | Wizard 6 étapes : Type → Localisation → Caractéristiques → Photos → Prix → Confirmation | Critique |
| F3.2 — Gestion annonces | CRUD complet, mise en pause, suppression, duplication | Critique |
| F3.3 — Dashboard agent | KPI : annonces actives, vues, contacts, favoris | Critique |
| F3.4 — Statistiques | Graphiques vues/contacts/favoris sur 14 jours, 30 jours, 1 an | Forte |
| F3.5 — Messagerie | Recevoir et répondre aux messages des clients | Critique |
| F3.6 — Réservations 48h | Accepter/refuser les demandes de réservation | Forte |
| F3.7 — Boost annonces | "À la Une" (5 000 F / 7j) et "Urgent" (3 000 F / 7j) | Forte |
| F3.8 — Profil public agent | Page publique avec bio, spécialités, annonces, avis | Forte |
| F3.9 — KYC / Vérification | Upload pièce d'identité, selfie, vérification manuelle | Critique |
| F3.10 — Abonnements | Gratuit / Basique (2 000 F) / Standard (5 000 F) / Premium (10 000 F) / Diaspora (25 000 F) | Critique |

### 2.4 ADMINISTRATEUR (Super Admin)

| Fonctionnalité | Description | Priorité |
|---|---|---|
| F4.1 — Tableau de bord | KPI globaux : utilisateurs, annonces, revenus, alertes | Critique |
| F4.2 — Validation annonces | File d'attente avec code couleur SLA (<1h vert, 1-2h orange, >2h rouge) | Critique |
| F4.3 — Gestion utilisateurs | Liste, suspension, réactivation, recherche, filtres par rôle | Critique |
| F4.4 — Gestion annonces | Liste complète, suppression, modification de statut | Critique |
| F4.5 — Gestion paiements | Historique, statuts (réussi/en attente/échoué), remboursements | Forte |
| F4.6 — Rapports et analytics | Inscriptions par mois, annonces par ville, taux de conversion | Forte |
| F4.7 — Configuration système | Validation auto, mode maintenance, tarification, emails | Forte |
| F4.8 — Alertes système | Validation >20 annonces, connexions suspectes, croissance | Moyenne |

### 2.5 DIASPORA (Pack spécifique)

| Fonctionnalité | Description | Priorité |
|---|---|---|
| F5.1 — Visites vidéo en direct | Visite guidée par un agent CAMIMO depuis l'étranger | Critique |
| F5.2 — Gestion documentaire | Contrats, signatures électroniques, actes notariés | Critique |
| F5.3 — Conseiller dédié | Agent francophone/anglophone assigné | Critique |
| F5.4 — Sécurité juridique | Vérification contrats par équipe juridique CAMIMO | Forte |
| F5.5 — Paiement international | Carte bancaire, PayPal, virement SWIFT | Critique |
| F5.6 — Photos/vidéos HD | Qualité professionnelle garantie pour chaque bien | Forte |
| F5.7 — Support 24/7 | Disponibilité adaptée aux fuseaux horaires | Forte |

---

## 3. DESCRIPTION DETAILLEE DES FONCTIONNALITES CLES

### 3.1 Moteur de recherche (F1.1 — F1.2)

**Champs de recherche :**
- Ville : dropdown searchable avec 14 villes (Yaoundé, Douala, Garoua, Bamenda, Bafoussam, Ngaoundéré, Maroua, Bertoua, Ebolowa, Buéa, Limbé, Kribi, Edéa, Kumba)
- Quartier : auto-population dynamique selon la ville sélectionnée (~30 quartiers par ville)
- Type de transaction : Location / Vente
- Type de bien : Chambre, Studio, 2 chambres, 3 chambres, Villa, Duplex, Boutique/Bureau, Terrain habitation, Terrain commercial, Immeuble, Concession
- Budget max : slider 0 — 2 000 000 FCFA
- Chambres : 0, 1, 2, 3, 4+
- Salles de bain : 1+, 2+, 3+
- Superficie : 10 — 1000 m²
- Avance loyer : Pas d'avance, 3 mois, 4 mois, 5 mois, 6 mois, Plus de 6 mois
- Équipements : Climatisation, Parking, Gardien, Groupe électrogène, Meubles, Internet/WiFi, Eau chaude, Cuisine équipée, Balcon/Terrasse, Jardin
- Annonces vérifiées uniquement : checkbox

**Tri des résultats :** Pertinence, Prix croissant, Prix décroissant, Plus récent, Plus vu
**Modes d'affichage :** Grille (par défaut), Liste, Carte

### 3.2 Système KYC — Vérification d'identité (F3.9)

**Processus :**
1. Upload CNI recto-verso (image ou PDF)
2. Selfie en temps réel avec détection de vivacité (pas de photo d'écran)
3. Vérification manuelle par équipe CAMIMO sous 24h
4. Badge "Vérifié" vert affiché sur le profil public
5. Agents non vérifiés : limite 1 annonce, pas de badge, moins de visibilité

### 3.3 Système de réservation 48h (F2.6)

**Processus :**
1. Client clique "Réserver 48h" sur une annonce
2. Paiement de frais de réservation (gratuit pour les membres Premium)
3. L'annonce est bloquée et marquée "Réservée" pendant 48h
4. L'agent est notifié et organise la visite
5. Si confirmation : réservation transformée en location/vente
6. Si refus ou dépassement : annonce réactivée, client remboursé

### 3.4 Système de paiement

**Méthodes acceptées :**
- Orange Money (Cameroun)
- MTN Mobile Money (Cameroun)
- Carte bancaire Visa/Mastercard
- PayPal (diaspora)
- Virement bancaire (diaspora)

**Types de paiement :**
- Abonnements (mensuel/annuel avec -20%)
- Boosts d'annonces (À la Une, Urgent)
- Réservations 48h
- Forfait Diaspora

---

## 4. CONTRAINTES ET EXIGENCES

### 4.1 Contraintes techniques
- Responsive : Mobile-first (60% du trafic camerounais est mobile)
- Temps de chargement : < 3s sur connexion 3G
- Disponibilité : 99.9% (moins de 8h d'indisponibilité/an)
- Bilingue : Français / Anglais intégral
- SEO optimisé pour le marché camerounais

### 4.2 Contraintes légales
- Conformité OHADA (droit des affaires en Afrique francophone)
- Protection des données personnelles (loi camerounaise)
- CGU et Politique de confidentialité obligatoires
- Mentions légales avec RCCM

### 4.3 Exigences de sécurité
- Authentification JWT avec refresh token
- Hashage bcrypt des mots de passe (coût 12)
- HTTPS obligatoire (Let's Encrypt)
- Protection CSRF + XSS + SQL injection
- Rate limiting : 100 req/min par IP, 5 tentatives de connexion
- RGPD-compliant pour les exports de données

---

## 5. LIVRABLES ATTENDUS

| Livrable | Description | Deadline |
|---|---|---|
| L1 — Maquette fonctionnelle | Version complète avec données test | MVP |
| L2 — Backend API | API REST sécurisée avec base de données | Phase 1 |
| L3 — Application web | Frontend production-ready | Phase 1 |
| L4 — Application mobile | React Native iOS/Android | Phase 2 |
| L5 — Documentation technique | API, architecture, déploiement | Phase 1 |
| L6 — Manuel utilisateur | Guide pour tous les acteurs | Phase 1 |

---

## 6. INDICATEURS DE SUCCES (KPI)

| KPI | Objectif 6 mois | Objectif 1 an |
|---|---|---|
| Annonces actives | 2 000 | 10 000 |
| Utilisateurs inscrits | 5 000 | 25 000 |
| Agents vérifiés | 100 | 500 |
| Réservations 48h | 200 | 1 000 |
| Revenus mensuels | 2M FCFA | 10M FCFA |
| Taux de conversion | 5% | 8% |
| Note moyenne app | 4.5/5 | 4.7/5 |

---

## 7. GLOSSAIRE

| Terme | Définition |
|---|---|
| **KYC** | Know Your Customer — Vérification d'identité |
| **SLA** | Service Level Agreement — Délais de service garantis |
| **MVP** | Minimum Viable Product — Version minimale fonctionnelle |
| **OTP** | One Time Password — Code de vérification unique |
| **RGPD** | Règlement Général sur la Protection des Données |
| **CRUD** | Create, Read, Update, Delete — Opérations de base |
| **Badge** | Indicateur visuel (Nouveau, Vérifié, Urgent, À la Une) |
| **Boost** | Mise en avant payante d'une annonce |
| **Diaspora** | Camerounais résidant à l'étranger |

---

**Signatures :**

| Rôle | Nom | Date | Signature |
|---|---|---|---|
| Client / MOA | | | |
| Chef de projet | | | |
| Lead technique | | | |

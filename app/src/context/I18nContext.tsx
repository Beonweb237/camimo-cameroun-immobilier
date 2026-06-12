import React, { createContext, useContext, useState, useCallback } from 'react';

type Lang = 'fr' | 'en';

interface Translations {
  [key: string]: string | string[] | Translations;
}

const translations: Record<Lang, Translations> = {
  fr: {
    // Nav
    nav: {
      home: 'Accueil', rent: 'Louer', buy: 'Acheter', cities: 'Villes', howItWorks: 'Comment ca marche',
      pricing: 'Tarifs', publish: 'Publier une annonce', login: 'Se connecter', register: 'S\'inscrire',
      logout: 'Deconnexion', dashboard: 'Tableau de bord', favorites: 'Mes favoris', messages: 'Messages',
      profile: 'Mon profil', admin: 'Panel Admin',
    },
    // Hero
    hero: {
      title: 'Trouvez votre logement ideal au Cameroun',
      subtitle: 'Plus de 15,000 annonces verifiees. Louez, achetez ou investissez en toute confiance.',
      allCities: 'Toutes les villes', allNeighborhoods: 'Tous les quartiers', chooseCityFirst: 'Choisir une ville d\'abord',
      propertyType: 'Type de bien', maxBudget: 'Max:', search: 'Rechercher',
      stats: { listings: 'annonces', clients: 'clients satisfaits', reviews: 'avis verifies' },
      transaction: { rent: 'Location', sale: 'Vente' },
    },
    // Cities
    cities: { title: 'Explorer par ville', seeAll: 'Voir toutes', listings: 'annonces' },
    // Recent Listings
    listings: {
      title: 'Annonces recentes', all: 'Tout', furnished: 'Meuble', negotiable: 'Negociable',
      bedrooms: 'ch.', bathrooms: 'SDB', area: 'm²', seeAll: 'Voir toutes les annonces',
    },
    // How it works
    how: {
      title: '3 etapes pour trouver votre logement', subtitle: 'CAMIMO simplifie votre recherche immobiliere au Cameroun',
      step1: { title: 'Recherchez', desc: 'Filtrez par ville, budget, type de bien et trouvez votre match parfait.' },
      step2: { title: 'Visitez', desc: 'Reservez une visite en 48h. Notre agent vous accompagne sur place.' },
      step3: { title: 'Emmenagez', desc: 'Signez votre bail en toute securite. Pas d\'avance abusive.' },
    },
    // Testimonials
    testimonials: { title: 'Ils nous font confiance', verified: 'Annonces verifiees', secure: 'Paiement securise', support: 'Support 24/7' },
    // Diaspora
    diaspora: {
      overline: 'POUR LA DIASPORA', title: 'Investissez au Cameroun depuis l\'etranger',
      desc: 'Representant local dedie, visites video en direct, assistance juridique complete.',
      features: ['Visite video HD en temps reel', 'Contrat prepaye et securise', 'Representant CAMIMO sur place', 'Paiement international (Stripe)', 'Assistance juridique complete'],
      cta: 'Decouvrir le forfait Diaspora',
    },
    // Footer
    footer: {
      rent: 'Louer', buy: 'Acheter', company: 'Entreprise', about: 'A propos', careers: 'Carrieres',
      press: 'Presse', contact: 'Contact', blog: 'Blog', copyright: 'Tous droits reserves.',
      tagline: 'La plateforme immobiliere de reference au Cameroun. Trouvez, louez et achetez en toute confiance.',
      room: 'Chambre', apt2: 'Appartement 2 chambres', apt3: 'Appartement 3 chambres',
      shopOffice: 'Boutique/Bureau', landRes: 'Terrain habitation', landCom: 'Terrain commercial',
      building: 'Immeuble', concession: 'Concession', allProperties: 'Tous les biens',
      pricing: 'Tarifs et abonnements', diaspora: 'Espace Diaspora',
      terms: 'CGU', privacy: 'Politique de confidentialite', cookies: 'Cookies',
    },
    // Search
    search: {
      resultsFound: 'annonces trouvees', filters: 'Filtres', reset: 'Reinitialiser',
      transaction: 'Transaction', propertyType: 'Type de bien', city: 'Ville', neighborhood: 'Quartier',
      priceRange: 'Budget max:', bedrooms: 'Chambres', bathrooms: 'Salles de bain', area: 'Superficie',
      advanceRent: 'Avance loyer', equipments: 'Equipements', verifiedOnly: 'Annonces verifiees uniquement',
      sort: { relevance: 'Pertinence', priceAsc: 'Prix croissant', priceDesc: 'Prix decroissant', recent: 'Plus recent', views: 'Plus vu' },
      noResults: 'Aucune annonce trouvee',
    },
    // Listing Detail
    detail: {
      description: 'Description', equipments: 'Equipements', location: 'Localisation',
      reserve48h: 'Reserver ce bien 48h', whatsapp: 'WhatsApp', call: 'Appeler', contact: 'Contacter',
      similar: 'Annonces similaires', verified: 'Annonce verifiee par CAMIMO', share: 'Partager', report: 'Signaler',
      noEngagement: 'Sans engagement', freeCancel: 'Annulation gratuite', accompanied: 'Visite accompagnee',
      reportTitle: 'Signaler cette annonce',
    },
    // Auth
    auth: {
      welcome: 'Bienvenue sur CAMIMO', welcomeDesc: 'La plateforme immobiliere de reference au Cameroun.',
      loginTitle: 'Se connecter', loginSubtitle: 'Accedez a votre compte CAMIMO',
      registerTitle: 'Creer un compte', registerSubtitle: 'Rejoignez CAMIMO',
      email: 'Email', phone: 'Telephone', password: 'Mot de passe', name: 'Nom complet',
      rememberMe: 'Se souvenir de moi', forgotPassword: 'Mot de passe oublie ?',
      noAccount: 'Pas encore de compte ?', hasAccount: 'Deja un compte ?',
      quickLogin: 'Demo - Connexion rapide', back: 'Retour', continue: 'Continuer',
      creating: 'Creation...', verify: 'Verifier et continuer', yourInfo: 'Vos informations',
      fillDetails: 'Remplissez vos coordonnees', verifiedAds: 'Annonces verifiees par nos experts',
      secureTrans: 'Transactions 100% securisees', support24: 'Support client 24h/24',
      step: 'Etape', accountType: 'Choisissez votre profil',
      types: { client: 'Particulier', agent: 'Agent', agency: 'Agence' },
      typeDesc: { client: 'Je cherche un logement', agent: 'Je publie des annonces', agency: 'Je gere plusieurs biens' },
      otpTitle: 'Compte cree !', otpDesc: 'Un code de verification a ete envoye.',
    },
    // Publish
    publish: {
      title: 'Publier une annonce', step1: 'Type', step2: 'Localisation', step3: 'Caracteristiques',
      step4: 'Photos', step5: 'Prix', step6: 'Confirmation',
      chooseCity: 'Selectionnez une ville', chooseNeighborhood: 'Selectionnez un quartier', other: 'Autre (preciser)',
      enterNeighborhood: 'Precisez le quartier...', minPhotos: 'Min 1 photo pour MVP, 3 pour V1. Max 10Mo/photo.',
      dropPhotos: 'Glissez vos photos ici', browse: 'Parcourir', photosCount: 'photo(s)', mainPhoto: 'Principale',
      deleteAll: 'Tout supprimer', priceLabel: 'Prix (FCFA)', negotiable: 'Prix negociable',
      descriptionLabel: 'Description', minChars: 'caracteres minimum', preview: 'Apercu',
      confirmTitle: 'Confirmation', confirmDesc: 'Je certifie que les informations fournies sont exactes.',
      submit: 'Publier l\'annonce', saveDraft: 'Sauvegarder brouillon',
      successTitle: 'Annonce soumise !', successDesc: 'Votre annonce sera publiee apres validation.',
      avgDelay: 'Delai moyen : sous 4h',
    },
    // Pricing
    pricing: {
      title: 'Choisissez votre forfait', subtitle: 'Des solutions adaptees a chaque besoin.',
      monthly: 'Mensuel', yearly: 'Annuel', yearlyDiscount: '-20%', popular: 'Populaire',
      boosts: { title: 'Options de boost', top: 'A la Une', urgent: 'Urgent' },
      diasporaCta: 'Vous etes de la diaspora ?', diasporaDesc: 'Notre forfait Diaspora vous offre un accompagnement complet.',
      discover: 'Decouvrir le forfait Diaspora',
      choose: 'Choisir', free: 'Gratuit', perMonth: '/mois', perYear: '/an', payment: 'Paiement',
      selectedPlan: 'Forfait selectionne', paymentMethod: 'Mode de paiement',
      confirmPayment: 'Confirmer le paiement', om: 'Orange Money', momo: 'MTN MoMo', card: 'Carte bancaire',
      mobilePay: 'Paiement mobile', visaMaster: 'Visa, Mastercard',
    },
    // Equipment & advance labels
    equipments: {
      ac: 'Climatisation', parking: 'Parking', gardien: 'Gardien',
      groupe_electrogene: 'Groupe electrogene', meubles: 'Meubles',
      internet: 'Internet/WiFi', eau_chaude: 'Eau chaude',
      cuisine_equipee: 'Cuisine equipee', balcon: 'Balcon/Terasse', jardin: 'Jardin',
    },
    advanceRent: {
      none: 'Pas d\'avance', '3': '3 mois', '4': '4 mois', '5': '5 mois',
      '6': '6 mois', plus_6: 'Plus de 6 mois',
    },
    status: {
      active: 'Active', pending: 'En attente', paused: 'En pause', reserved: 'Reservee',
      sold: 'Vendue', all: 'Toutes', confirmed: 'Confirmee', cancelled: 'Annulee',
      expired: 'Expiree', verified: 'Verifie', rejected: 'Rejetee',
    },
    actions: {
      back: 'Retour', continue: 'Continuer', cancel: 'Annuler', save: 'Enregistrer',
      delete: 'Supprimer', modify: 'Modifier', confirm: 'Confirmer', close: 'Fermer',
      search: 'Rechercher', filter: 'Filtrer', reset: 'Reinitialiser',
      preview: 'Apercu', next: 'Suivant', previous: 'Precedent',
      publish: 'Publier', boost: 'Booster', edit: 'Modifier',
      view: 'Voir', pause: 'Mettre en pause', unpause: 'Reactiver',
      buy: 'Acheter', seeAll: 'Voir tout',
    },
    // Messages
    messages: {
      title: 'Messages', search: 'Rechercher...', send: 'Envoyer',
      placeholder: 'Ecrivez votre message...', today: "Aujourd'hui",
      selectConv: 'Selectionnez une conversation', about: 'A propos de',
      online: 'En ligne', loginRequired: 'Connectez-vous pour acceder a vos messages',
      login: 'Se connecter', newMessage: 'Nouveau message',
    },
    // Profile
    profile: {
      about: 'A propos', personalInfo: 'Informations personnelles',
      kyc: 'Verification d\'identite (KYC)', kycVerified: 'Identite verifiee',
      kycDesc: 'Votre compte est pleinement verifie',
      security: 'Securite', password: 'Mot de passe', lastChange: 'Dernier changement il y a 3 mois',
      exportData: 'Telecharger mes donnees', exportDesc: 'Export RGPD de vos donnees',
      performance: 'Performance', plan: 'Forfait actuel', renewal: 'Renouvellement le',
      changePlan: 'Changer de forfait', reputation: 'Reputation',
      basedOn: 'Base sur 32 avis verifies', memberSince: 'Membre depuis',
      listings: 'Annonces', views: 'Vues', contacts: 'Contacts', favorites: 'Favoris',
      edit: 'Modifier', save: 'Enregistrer', cancel: 'Annuler', bio: 'Bio',
      loginRequired: 'Connectez-vous pour voir votre profil',
      verified: 'Verifie', showDetails: 'Voir details', hideDetails: 'Masquer',
      deleteAccount: 'Supprimer mon compte', deleteWarning: 'La suppression est irreversible',
    },
    // Favorites
    favorites: {
      title: 'Mes favoris', saved: 'annonce sauvegardee', savedPlural: 'annonces sauvegardees',
      empty: 'Aucun favori', emptyDesc: 'Parcourez les annonces et ajoutez-les a vos favoris',
      explore: 'Explorer les annonces', loginRequired: 'Connectez-vous pour voir vos favoris',
    },
    // Dashboard
    dashboard: {
      stats: { activeListings: 'Annonces actives', totalViews: 'Vues totales', contacts: 'Contacts', favorites: 'Favoris' },
      recentActivity: 'Activite recente', quickActions: 'Actions rapides', newListing: 'Nouvelle annonce',
      boost: 'Booster', myListings: 'Mes annonces', active: 'Actives', pending: 'En attente', paused: 'En pause', all: 'Toutes',
      reservations: 'Reservations 48h', statistics: 'Statistiques', settings: 'Parametres', notifications: 'Notifications',
      security: 'Securite', password: 'Mot de passe', kyc: 'Verification KYC', exportData: 'Telecharger mes donnees',
      performance: 'Performance', reputation: 'Reputation', currentPlan: 'Forfait actuel', changePlan: 'Changer de forfait',
      deleteAccount: 'Supprimer mon compte',
      viewsAndContacts: 'Vues et contacts (14 derniers jours)',
      receivedMessages: 'Messages recus', deleteConfirm: 'Supprimer l\'annonce ?',
      deleteWarning: 'Cette action est irreversible.', boostTitle: 'Booster votre annonce',
      newContact: 'Nouveau contact', newReservation: 'Nouvelle reservation',
      listingViewed: 'a consulte votre annonce', messageReceived: 'vous a envoye un message',
      reservationConfirmed: 'Reservation confirmee', days: 'jours',
    },
    // Admin
    admin: {
      users: 'Utilisateurs', listings: 'Annonces', validation: 'Validations',
      payments: 'Paiements', reports: 'Rapports', settings: 'Configuration',
      dashboard: 'Dashboard', queue: "File d'attente validation",
      alerts: 'Alertes systeme', revenue: 'Revenus mensuels',
      subscriptions: 'Repartition abonnements',
      registrations: 'Inscriptions par mois', listingsByCity: 'Annonces par ville',
      conversionRate: 'Taux de conversion', satisfaction: 'Satisfaction client',
      avgValidation: 'Delai moyen validation', subscriptionsLabel: 'Abonnements',
      boostsLabel: 'Boosts', completed: 'Reussis', failed: 'Echoues',
      allUsers: 'Tous', search: 'Rechercher...', logout: 'Deconnexion',
      superAdmin: 'Super Admin', confirmAction: 'Confirmer cette action',
      config: 'Configuration generale', pricing: 'Tarification',
    },
    common: {
      yes: 'Oui', no: 'Non', ok: 'OK', loading: 'Chargement...', error: 'Erreur',
      notFound: 'Non trouve', unknown: 'Inconnu', none: 'Aucun',
    },
  },
  en: {
    // Nav
    nav: {
      home: 'Home', rent: 'Rent', buy: 'Buy', cities: 'Cities', howItWorks: 'How it works',
      pricing: 'Pricing', publish: 'Publish listing', login: 'Login', register: 'Register',
      logout: 'Logout', dashboard: 'Dashboard', favorites: 'My favorites', messages: 'Messages',
      profile: 'My profile', admin: 'Admin Panel',
    },
    // Hero
    hero: {
      title: 'Find your ideal home in Cameroon',
      subtitle: 'Over 15,000 verified listings. Rent, buy or invest with confidence.',
      allCities: 'All cities', allNeighborhoods: 'All neighborhoods', chooseCityFirst: 'Choose a city first',
      propertyType: 'Property type', maxBudget: 'Max:', search: 'Search',
      stats: { listings: 'listings', clients: 'satisfied clients', reviews: 'verified reviews' },
      transaction: { rent: 'Rent', sale: 'Buy' },
    },
    // Cities
    cities: { title: 'Browse by city', seeAll: 'See all', listings: 'listings' },
    // Listings
    listings: {
      title: 'Recent listings', all: 'All', furnished: 'Furnished', negotiable: 'Negotiable',
      bedrooms: 'bd.', bathrooms: 'bath', area: 'sqm', seeAll: 'See all listings',
    },
    // How it works
    how: {
      title: '3 steps to find your home', subtitle: 'CAMIMO simplifies your real estate search in Cameroon',
      step1: { title: 'Search', desc: 'Filter by city, budget, property type and find your perfect match.' },
      step2: { title: 'Visit', desc: 'Book a visit in 48h. Our agent accompanies you on site.' },
      step3: { title: 'Move in', desc: 'Sign your lease in complete security. No abusive deposit.' },
    },
    // Testimonials
    testimonials: { title: 'They trust us', verified: 'Verified listings', secure: 'Secure payment', support: '24/7 Support' },
    // Diaspora
    diaspora: {
      overline: 'FOR THE DIASPORA', title: 'Invest in Cameroon from abroad',
      desc: 'Dedicated local representative, live video visits, complete legal assistance.',
      features: ['HD live video visit', 'Prepaid secure contract', 'CAMIMO representative on site', 'International payment (Stripe)', 'Complete legal assistance'],
      cta: 'Discover the Diaspora plan',
    },
    // Footer
    footer: {
      rent: 'Rent', buy: 'Buy', company: 'Company', about: 'About', careers: 'Careers',
      press: 'Press', contact: 'Contact', blog: 'Blog', copyright: 'All rights reserved.',
      tagline: 'The leading real estate platform in Cameroon. Find, rent and buy with confidence.',
      room: 'Room', apt2: '2 Bedroom Apartment', apt3: '3 Bedroom Apartment',
      shopOffice: 'Shop/Office', landRes: 'Residential Land', landCom: 'Commercial Land',
      building: 'Building', concession: 'Concession', allProperties: 'All properties',
      pricing: 'Pricing and subscriptions', diaspora: 'Diaspora Space',
      terms: 'Terms', privacy: 'Privacy Policy', cookies: 'Cookies',
    },
    // Search
    search: {
      resultsFound: 'listings found', filters: 'Filters', reset: 'Reset',
      transaction: 'Transaction', propertyType: 'Property type', city: 'City', neighborhood: 'Neighborhood',
      priceRange: 'Max budget:', bedrooms: 'Bedrooms', bathrooms: 'Bathrooms', area: 'Area',
      advanceRent: 'Deposit', equipments: 'Amenities', verifiedOnly: 'Verified only',
      sort: { relevance: 'Relevance', priceAsc: 'Price: low to high', priceDesc: 'Price: high to low', recent: 'Newest', views: 'Most viewed' },
      noResults: 'No listings found',
    },
    // Detail
    detail: {
      description: 'Description', equipments: 'Amenities', location: 'Location',
      reserve48h: 'Reserve 48h', whatsapp: 'WhatsApp', call: 'Call', contact: 'Contact',
      similar: 'Similar listings', verified: 'Verified by CAMIMO', share: 'Share', report: 'Report',
      noEngagement: 'No commitment', freeCancel: 'Free cancellation', accompanied: 'Accompanied visit',
      reportTitle: 'Report this listing',
    },
    // Auth
    auth: {
      welcome: 'Welcome to CAMIMO', welcomeDesc: 'The leading real estate platform in Cameroon.',
      loginTitle: 'Login', loginSubtitle: 'Access your CAMIMO account',
      registerTitle: 'Create account', registerSubtitle: 'Join CAMIMO',
      email: 'Email', phone: 'Phone', password: 'Password', name: 'Full name',
      rememberMe: 'Remember me', forgotPassword: 'Forgot password?',
      noAccount: 'No account yet?', hasAccount: 'Already have an account?',
      quickLogin: 'Demo - Quick login', back: 'Back', continue: 'Continue',
      creating: 'Creating...', verify: 'Verify and continue', yourInfo: 'Your information',
      fillDetails: 'Fill in your details', verifiedAds: 'Ads verified by our experts',
      secureTrans: '100% secure transactions', support24: '24/7 customer support',
      step: 'Step', accountType: 'Choose your profile',
      types: { client: 'Individual', agent: 'Agent', agency: 'Agency' },
      typeDesc: { client: 'I am looking for housing', agent: 'I publish listings', agency: 'I manage multiple properties' },
      otpTitle: 'Account created!', otpDesc: 'A verification code has been sent.',
    },
    // Publish
    publish: {
      title: 'Publish a listing', step1: 'Type', step2: 'Location', step3: 'Features',
      step4: 'Photos', step5: 'Price', step6: 'Confirm',
      chooseCity: 'Select a city', chooseNeighborhood: 'Select a neighborhood', other: 'Other (specify)',
      enterNeighborhood: 'Specify the neighborhood...', minPhotos: 'Min 1 photo. Max 10MB/photo.',
      dropPhotos: 'Drop your photos here', browse: 'Browse', photosCount: 'photo(s)', mainPhoto: 'Main',
      deleteAll: 'Delete all', priceLabel: 'Price (FCFA)', negotiable: 'Negotiable price',
      descriptionLabel: 'Description', minChars: 'chars minimum', preview: 'Preview',
      confirmTitle: 'Confirmation', confirmDesc: 'I certify that the information provided is accurate.',
      submit: 'Publish listing', saveDraft: 'Save draft',
      successTitle: 'Listing submitted!', successDesc: 'Your listing will be published after validation.',
      avgDelay: 'Average delay: within 4h',
    },
    // Pricing
    pricing: {
      title: 'Choose your plan', subtitle: 'Solutions for every need.',
      monthly: 'Monthly', yearly: 'Yearly', yearlyDiscount: '-20%', popular: 'Popular',
      boosts: { title: 'Boost options', top: 'Featured', urgent: 'Urgent' },
      diasporaCta: 'Are you from the diaspora?', diasporaDesc: 'Our Diaspora plan offers complete support.',
      discover: 'Discover the Diaspora plan',
      choose: 'Choose', free: 'Free', perMonth: '/month', perYear: '/year', payment: 'Payment',
      selectedPlan: 'Selected plan', paymentMethod: 'Payment method',
      confirmPayment: 'Confirm payment', om: 'Orange Money', momo: 'MTN MoMo', card: 'Credit card',
      mobilePay: 'Mobile payment', visaMaster: 'Visa, Mastercard',
    },
    // Equipment & advance labels
    equipments: {
      ac: 'Air conditioning', parking: 'Parking', gardien: 'Security guard',
      groupe_electrogene: 'Generator', meubles: 'Furniture',
      internet: 'Internet/WiFi', eau_chaude: 'Hot water',
      cuisine_equipee: 'Equipped kitchen', balcon: 'Balcony/Terrace', jardin: 'Garden',
    },
    advanceRent: {
      none: 'No advance', '3': '3 months', '4': '4 months', '5': '5 months',
      '6': '6 months', plus_6: 'More than 6 months',
    },
    status: {
      active: 'Active', pending: 'Pending', paused: 'Paused', reserved: 'Reserved',
      sold: 'Sold', all: 'All', confirmed: 'Confirmed', cancelled: 'Cancelled',
      expired: 'Expired', verified: 'Verified', rejected: 'Rejected',
    },
    actions: {
      back: 'Back', continue: 'Continue', cancel: 'Cancel', save: 'Save',
      delete: 'Delete', modify: 'Modify', confirm: 'Confirm', close: 'Close',
      search: 'Search', filter: 'Filter', reset: 'Reset',
      preview: 'Preview', next: 'Next', previous: 'Previous',
      publish: 'Publish', boost: 'Boost', edit: 'Edit',
      view: 'View', pause: 'Pause', unpause: 'Reactivate',
      buy: 'Buy', seeAll: 'See all',
    },
    // Messages
    messages: {
      title: 'Messages', search: 'Search...', send: 'Send',
      placeholder: 'Type your message...', today: 'Today',
      selectConv: 'Select a conversation', about: 'About',
      online: 'Online', loginRequired: 'Login to access your messages',
      login: 'Login', newMessage: 'New message',
    },
    // Profile
    profile: {
      about: 'About', personalInfo: 'Personal information',
      kyc: 'Identity verification (KYC)', kycVerified: 'Identity verified',
      kycDesc: 'Your account is fully verified',
      security: 'Security', password: 'Password', lastChange: 'Last changed 3 months ago',
      exportData: 'Download my data', exportDesc: 'GDPR export of your data',
      performance: 'Performance', plan: 'Current plan', renewal: 'Renews on',
      changePlan: 'Change plan', reputation: 'Reputation',
      basedOn: 'Based on 32 verified reviews', memberSince: 'Member since',
      listings: 'Listings', views: 'Views', contacts: 'Contacts', favorites: 'Favorites',
      edit: 'Edit', save: 'Save', cancel: 'Cancel', bio: 'Bio',
      loginRequired: 'Login to view your profile',
      verified: 'Verified', showDetails: 'Show details', hideDetails: 'Hide',
      deleteAccount: 'Delete account', deleteWarning: 'This action is irreversible',
    },
    // Favorites
    favorites: {
      title: 'My favorites', saved: 'saved listing', savedPlural: 'saved listings',
      empty: 'No favorites', emptyDesc: 'Browse listings and add them to your favorites',
      explore: 'Explore listings', loginRequired: 'Login to view your favorites',
    },
    // Dashboard
    dashboard: {
      stats: { activeListings: 'Active listings', totalViews: 'Total views', contacts: 'Contacts', favorites: 'Favorites' },
      recentActivity: 'Recent activity', quickActions: 'Quick actions', newListing: 'New listing',
      boost: 'Boost', myListings: 'My listings', active: 'Active', pending: 'Pending', paused: 'Paused', all: 'All',
      reservations: '48h Reservations', statistics: 'Statistics', settings: 'Settings', notifications: 'Notifications',
      security: 'Security', password: 'Password', kyc: 'KYC Verification', exportData: 'Download my data',
      performance: 'Performance', reputation: 'Reputation', currentPlan: 'Current plan', changePlan: 'Change plan',
      deleteAccount: 'Delete account',
      viewsAndContacts: 'Views and contacts (last 14 days)',
      receivedMessages: 'Received messages', deleteConfirm: 'Delete listing?',
      deleteWarning: 'This action cannot be undone.', boostTitle: 'Boost your listing',
      newContact: 'New contact', newReservation: 'New reservation',
      listingViewed: 'viewed your listing', messageReceived: 'sent you a message',
      reservationConfirmed: 'Reservation confirmed', days: 'days',
    },
    // Admin
    admin: {
      users: 'Users', listings: 'Listings', validation: 'Validations',
      payments: 'Payments', reports: 'Reports', settings: 'Settings',
      dashboard: 'Dashboard', queue: 'Validation queue',
      alerts: 'System alerts', revenue: 'Monthly revenue',
      subscriptions: 'Subscription distribution',
      registrations: 'Monthly registrations', listingsByCity: 'Listings by city',
      conversionRate: 'Conversion rate', satisfaction: 'Customer satisfaction',
      avgValidation: 'Avg. validation time', subscriptionsLabel: 'Subscriptions',
      boostsLabel: 'Boosts', completed: 'Completed', failed: 'Failed',
      allUsers: 'All', search: 'Search...', logout: 'Logout',
      superAdmin: 'Super Admin', confirmAction: 'Confirm this action',
      config: 'General configuration', pricing: 'Pricing',
    },
    common: {
      yes: 'Yes', no: 'No', ok: 'OK', loading: 'Loading...', error: 'Error',
      notFound: 'Not found', unknown: 'Unknown', none: 'None',
    },
  },
};

// Flatten helper
function getNestedValue(obj: Translations, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path; // fallback to key path
    }
  }
  return current;
}

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (key: string) => any;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const t = useCallback((key: string): any => {
    const value = getNestedValue(translations[lang], key);
    if (value === key && lang !== 'fr') {
      // Fallback to French
      return getNestedValue(translations.fr, key);
    }
    return value;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'fr' ? 'en' : 'fr');
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}

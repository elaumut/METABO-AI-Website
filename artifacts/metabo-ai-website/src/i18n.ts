export type Lang = "fr" | "en";

export function detectLang(): Lang {
  const nav = typeof navigator !== "undefined" ? navigator.language || "" : "";
  return nav.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export const translations = {
  fr: {
    nav: {
      features: "Fonctionnalités",
      howItWorks: "Comment ça marche",
      premium: "METABO+",
      privacy: "Confidentialité",
      download: "Télécharger",
    },
    hero: {
      tagline: "Tes données de santé, enfin lisibles.",
      sub: "METABO AI transforme les chiffres bruts d'Apple Santé en un tableau de bord clair — pour que tu comprennes ton corps d'un seul coup d'œil, chaque matin.",
      cta: "Télécharger sur l'App Store",
      secondaryCta: "Voir comment ça marche",
      badge: "Disponible sur iPhone",
      mockup: {
        today: "Aujourd'hui",
        scoreLabel: "Metaboscore",
        optimal: "Optimal",
        sleep: "Sommeil",
        hrv: "VFC",
        trend: "Tendance",
      },
    },
    features: {
      title: "Ce que METABO AI fait pour toi",
      subtitle: "Trois outils pensés pour être lus en quelques secondes.",
      items: [
        {
          name: "Metaboscore",
          desc: "Un score sur 100 chaque matin, calculé depuis ton sommeil, ta récupération cardiaque et ta charge physique. Tu comprends ton corps en un coup d'œil.",
        },
        {
          name: "MetaboCoach",
          desc: "Des conseils adaptés à ton état physiologique du jour. Un focus clair et des actions recommandées — pour savoir exactement quoi faire.",
        },
        {
          name: "Analyses & Historique",
          desc: "À la première synchronisation, METABO AI peut importer jusqu’à 30 jours de données Santé. Les tendances apparaissent quand les mesures sont suffisantes.",
        },
      ],
    },
    whatsNew: {
      title: "Nouveautés",
      subtitle: "Trois ajouts récents pour aller plus loin avec METABO AI.",
      items: [
        {
          name: "Âge physiologique",
          tag: "METABO+",
          desc: "Une estimation de ton âge biologique à partir des signaux Apple Santé, accompagnée d'un indicateur de fiabilité.",
          disclaimer: "Estimation indicative — non médicale, non clinique.",
        },
        {
          name: "Widgets iPhone",
          desc: "Trois widgets pour ton écran d'accueil : score de récupération, sommeil et tendance sur 7 jours.",
        },
        {
          name: "Partage de cartes",
          desc: "Partage ta récupération du jour sous la forme d'une carte visuelle, en un geste.",
        },
      ],
    },
    howItWorks: {
      title: "Simple. Automatique. Lisible.",
      subtitle: "Trois étapes pour que tes données de santé aient enfin du sens.",
      steps: [
        {
          num: "1",
          title: "Connecte Apple Santé",
          desc: "En quelques secondes, aucun compte requis.",
        },
        {
          num: "2",
          title: "METABO AI analyse",
          desc: "L'app lit, interprète et synthétise tes données chaque matin.",
        },
        {
          num: "3",
          title: "Tu comprends, tu décides",
          desc: "Un coup d'œil suffit. Des indications claires, sans jargon.",
        },
      ],
    },
    premium: {
      title: "METABO+",
      subtitle: "Pour aller plus loin dans la lecture de tes données.",
      monthly: "Mensuel",
      annual: "Annuel",
      annualSave: "Économise 33%",
      monthlyPrice: "€4,99",
      annualPrice: "€39,99",
      perMonth: "/ mois",
      perYear: "/ an",
      billedMonthly: "Facturé mensuellement",
      billedAnnually: "Facturé annuellement",
      cta: "Découvrir METABO+",
      freeLabel: "Gratuit",
      premiumLabel: "METABO+",
      seeAll: "Voir toutes les fonctionnalités",
      seeLess: "Réduire",
      comparison: [
        { feature: "Score de récupération quotidien", free: true, premium: true },
        { feature: "Analyse du sommeil", free: true, premium: true },
        { feature: "Historique des scores sur 14 jours", free: true, premium: true },
        { feature: "Analyse des habitudes sur 30 jours", free: false, premium: true },
        { feature: "Rapport hebdomadaire détaillé", free: false, premium: true },
        { feature: "Âge physiologique", free: false, premium: true },
        { feature: "Notifications sur tes signaux", free: true, premium: true },
        { feature: "Graphiques détaillés", free: false, premium: true },
      ],
    },
    privacy: {
      title: "Tes mesures Santé sont analysées sur ton iPhone",
      subtitle: "Aucun compte METABO requis.",
      body: "Tes mesures Santé ne sont pas transmises aux services de publicité ou de gestion des achats. Les anciennes versions avec publicité peuvent afficher des annonces Google. Notre politique explique les données techniques et les informations d’abonnement traitées par nos prestataires.",
      link: "Lire la politique de confidentialité",
    },
    footer: {
      tagline: "Tes données de santé, enfin faciles à lire.",
      contact: "support@metabo-ai.com",
      contactLabel: "Contact",
      support: "Support",
      legal: "Légal",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      legalNotice: "Mentions légales",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      features: "Features",
      howItWorks: "How it works",
      premium: "METABO+",
      privacy: "Privacy",
      download: "Download",
    },
    hero: {
      tagline: "Your health data, finally easy to read.",
      sub: "METABO AI turns raw Apple Health numbers into a clear dashboard — so you understand your body at a glance, every morning.",
      cta: "Download on the App Store",
      secondaryCta: "See how it works",
      badge: "Available on iPhone",
      mockup: {
        today: "Today",
        scoreLabel: "Metaboscore",
        optimal: "Optimal",
        sleep: "Sleep",
        hrv: "HRV",
        trend: "Trend",
      },
    },
    features: {
      title: "What METABO AI does for you",
      subtitle: "Three tools designed to be read in seconds.",
      items: [
        {
          name: "Metaboscore",
          desc: "A score out of 100 every morning, calculated from your sleep, cardiac recovery, and physical load. Understand your body at a glance.",
        },
        {
          name: "MetaboCoach",
          desc: "Advice tailored to your physiological state each day. A clear focus, recommended actions — so you know exactly what to do.",
        },
        {
          name: "Analyses & History",
          desc: "METABO AI can import up to 30 days of Health data on first sync. Trends appear once enough measurements are available.",
        },
      ],
    },
    whatsNew: {
      title: "What's new",
      subtitle: "Three recent additions to go further with METABO AI.",
      items: [
        {
          name: "Physiological age",
          tag: "METABO+",
          desc: "An estimate of your biological age from Apple Health signals, with a reliability indicator.",
          disclaimer: "Indicative estimate — not medical, not clinical.",
        },
        {
          name: "iPhone widgets",
          desc: "Three home screen widgets: recovery score, sleep, and 7-day trend.",
        },
        {
          name: "Share cards",
          desc: "Share your daily recovery as a visual card, in a single tap.",
        },
      ],
    },
    howItWorks: {
      title: "Simple. Automatic. Readable.",
      subtitle: "Three steps to make your health data finally make sense.",
      steps: [
        {
          num: "1",
          title: "Connect Apple Health",
          desc: "In seconds, no account required.",
        },
        {
          num: "2",
          title: "METABO AI analyzes",
          desc: "The app reads, interprets, and synthesizes your data every morning.",
        },
        {
          num: "3",
          title: "You understand, you decide",
          desc: "At a glance. Clear indications, no jargon.",
        },
      ],
    },
    premium: {
      title: "METABO+",
      subtitle: "Go further in understanding your data.",
      monthly: "Monthly",
      annual: "Annual",
      annualSave: "Save 33%",
      monthlyPrice: "€4.99",
      annualPrice: "€39.99",
      perMonth: "/ month",
      perYear: "/ year",
      billedMonthly: "Billed monthly",
      billedAnnually: "Billed annually",
      cta: "Explore METABO+",
      freeLabel: "Free",
      premiumLabel: "METABO+",
      seeAll: "See all features",
      seeLess: "Show less",
      comparison: [
        { feature: "Daily recovery score", free: true, premium: true },
        { feature: "Sleep analysis", free: true, premium: true },
        { feature: "14-day score history", free: true, premium: true },
        { feature: "30-day personal patterns", free: false, premium: true },
        { feature: "Detailed weekly report", free: false, premium: true },
        { feature: "Physiological age", free: false, premium: true },
        { feature: "Signal notifications", free: true, premium: true },
        { feature: "Detailed charts", free: false, premium: true },
      ],
    },
    privacy: {
      title: "Health measurements are analyzed on your iPhone",
      subtitle: "No METABO account required.",
      body: "Your Health measurements are not shared with advertising or purchase services. Older ad-supported versions may show Google ads. Our policy explains how providers process technical and subscription information.",
      link: "Read the privacy policy",
    },
    footer: {
      tagline: "Your health data, finally easy to read.",
      contact: "support@metabo-ai.com",
      contactLabel: "Contact",
      support: "Support",
      legal: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      legalNotice: "Legal Notice",
      rights: "All rights reserved.",
    },
  },
};

export type Translations = typeof translations.fr;

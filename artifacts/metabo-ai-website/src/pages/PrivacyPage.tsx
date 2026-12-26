import { Helmet } from "react-helmet-async";
import { type Lang } from "../i18n";
import LegalLayout from "./LegalLayout";

const pageMeta = {
  fr: {
    title: "Politique de confidentialité — METABO AI",
    description: "Analyse locale des mesures Santé, gestion des achats, assistance et exercice de vos droits sur le site et dans METABO AI.",
    canonical: "https://metabo-ai.com/privacy",
  },
  en: {
    title: "Privacy Policy — METABO AI",
    description: "On-device Health analysis, purchase management, support and your privacy rights on the website and in METABO AI.",
    canonical: "https://metabo-ai.com/privacy",
  },
};

interface PrivacyPageProps {
  lang: Lang;
  toggleLang: () => void;
}

const content = {
  fr: {
    eyebrow: "METABO AI",
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 26 décembre 2026",
    sections: [
      {
        "heading": "Qui traite vos données ?",
        "body": "Umut ELA EI, 23 boulevard Charles Gautier, 44800 Saint-Herblain, France, est responsable des traitements décrits ici pour METABO AI, le site et l’assistance. L’application s’adresse aux personnes de 17 ans et plus. La classification de contenu affichée par le magasin peut varier selon le pays et le système."
      },
      {
        "heading": "Apple Santé et analyses locales",
        "body": "Avec votre consentement explicite et selon les catégories autorisées, METABO AI lit le sommeil, l’activité, la fréquence et la variabilité cardiaques et d’autres mesures disponibles. Ces données servent à calculer sur votre appareil vos scores, tendances et conseils de bien-être. Les renseignements facultatifs comme l’année de naissance, vos horaires et votre ressenti servent à personnaliser les analyses. Aucun résultat ne décide de vos droits. Vous pouvez refuser l’accès ou le retirer dans les réglages de partage de l’app Santé, sans effet rétroactif. Les analyses concernées seront alors limitées."
      },
      {
        "heading": "Conservation et effacement sur votre appareil",
        "body": "Les scores et les mesures sont conservés localement selon l’historique disponible. Certaines comparaisons utilisent jusqu’à 90 jours. Les réglages, journaux et caches peuvent subsister jusqu’à leur suppression. Dans les réglages de METABO AI, effacer l’historique des scores ne supprime pas tout. Si votre version propose « Effacer les données locales », confirmez puis laissez l’app redémarrer. Sur les anciennes versions, supprimez l’app et ses données plutôt que de la décharger. Retirez aussi l’accès à Santé pour éviter une réimportation. Ces actions ne suppriment ni les originaux dans Santé, ni les copies partagées, ni les données d’achat et ne résilient pas METABO+."
      },
      {
        "heading": "Partage et affichage",
        "body": "Vous décidez d’exporter vos données ou de partager une carte. Vérifiez le contenu et le destinataire. Vos copies dépendent ensuite du service choisi. Les widgets et notifications peuvent rendre des informations visibles sur l’écran de votre appareil. Vous pouvez les retirer ou les désactiver dans iOS."
      },
      {
        "heading": "Achats et abonnements",
        "body": "Apple gère la facturation selon ses propres conditions. Pour exécuter le contrat, RevenueCat gère les droits METABO+ et la restauration des achats à l’aide d’un identifiant pseudonyme de l’app, des transactions et de données techniques. Les statistiques d’abonnement nous aident à suivre le fonctionnement de l’offre, sur la base de notre intérêt légitime. Les informations nécessaires sont conservées pour gérer et restaurer vos droits puis, si nécessaire, pour les obligations légales ou un litige. METABO AI ne reçoit pas vos coordonnées bancaires et ne transmet pas vos mesures Santé à RevenueCat."
      },
      {
        "heading": "Versions comportant des publicités",
        "body": "Certaines versions gratuites déjà distribuées intègrent Google AdMob et son outil de choix publicitaires. Google peut traiter adresse IP, identifiants, diagnostics et interactions pour diffuser et mesurer les annonces. Les traceurs non essentiels et la personnalisation nécessitent votre consentement lorsqu’il est requis. Pour modifier ce choix, utilisez les options de confidentialité proposées dans les réglages de ces versions ou contactez-nous. Vos mesures Santé ne sont pas utilisées pour le ciblage. Les versions sans AdMob ne demandent aucune annonce à Google."
      },
      {
        "heading": "Site et hébergement",
        "body": "Vercel reçoit les requêtes nécessaires à l’affichage et à la sécurité du site, notamment adresse IP, page demandée, date et données du navigateur. Notre intérêt légitime est de rendre le site disponible et de prévenir les abus. Les journaux techniques sont conservés le temps de l’exploitation et du traitement des incidents selon la configuration de l’hébergeur. Les polices sont fournies par ce site. Ces pages ne chargent ni script de mesure d’audience ni pixel publicitaire."
      },
      {
        "heading": "Assistance",
        "body": "Pour répondre à vos demandes, nous traitons vos coordonnées et le contenu du message dans le cadre du service ou de notre intérêt légitime à vous assister. Seuls l’éditeur et les prestataires de messagerie concernés y accèdent pour cette finalité. Ne joignez pas de données de santé. La règle de conservation prévoit la suppression des échanges à la clôture du dossier sauf pièces nécessaires à une obligation légale ou à la défense d’un droit, conservées pour la durée correspondante. Aucun usage commercial de ces demandes."
      },
      {
        "heading": "Transferts internationaux",
        "body": "Les prestataires techniques peuvent intervenir hors de l’Espace économique européen, notamment aux États-Unis. Selon le prestataire, les transferts relèvent d’une décision d’adéquation applicable ou de garanties telles que les clauses contractuelles types de la Commission européenne. Contactez-nous pour obtenir les garanties applicables et connaître les règles de conservation des prestataires."
      },
      {
        "heading": "Vos droits",
        "body": "Vous pouvez demander l’accès, la rectification, l’effacement, la limitation et, lorsque les conditions sont réunies, la portabilité de vos données. Vous pouvez vous opposer aux traitements fondés sur l’intérêt légitime et retirer votre consentement à tout moment. Indiquez la version de l’app et l’objet de votre demande sans communiquer de mesures Santé. Nous ne pouvons pas lire ou effacer à distance vos données purement locales. Vous pouvez saisir la CNIL ou votre autorité de contrôle."
      },
      {
        "heading": "Contact",
        "body": null,
        "contact": "support@metabo-ai.com",
        "contactPre": ""
      }
    ],
  },
  en: {
    eyebrow: "METABO AI",
    title: "Privacy Policy",
    updated: "Last updated: December 26, 2026",
    sections: [
      {
        "heading": "Who is responsible?",
        "body": "Umut ELA EI, 23 boulevard Charles Gautier, 44800 Saint-Herblain, France, controls the processing described here for METABO AI, its website and support. The app is intended for ages 17 and over. Store content ratings may vary by country and operating system."
      },
      {
        "heading": "Apple Health and local analysis",
        "body": "With your explicit consent, METABO AI reads the categories you authorize, including sleep, activity, heart rate and heart rate variability. Scores, trends and wellness suggestions are computed on your device. Optional birth year, schedule and self-reported energy help personalize results. No result determines your rights. You can decline or withdraw access in Health sharing settings without affecting past processing. This limits the relevant analyses."
      },
      {
        "heading": "Local retention and erasure",
        "body": "Scores and measurements are stored on your device according to available history. Some comparisons use up to 90 days. Preferences, journals and caches can remain until deleted. Clearing score history alone does not erase everything. If available, select “Erase local data” in METABO AI settings, confirm and let the app restart. In older versions delete the app and its data instead of offloading. Revoke Health access to prevent reimport. These actions do not delete Health originals, shared copies or purchase records, and do not cancel METABO+."
      },
      {
        "heading": "Sharing and display",
        "body": "You decide whether to export records or share cards. Check the content and destination first. The selected service then manages its copies. Widgets and notifications can display information on your device screen. Remove or disable them in iOS settings."
      },
      {
        "heading": "Purchases and subscriptions",
        "body": "Apple handles billing under its own terms. To perform our contract, RevenueCat processes a pseudonymous app identifier, transactions and technical information to manage and restore access to METABO+. We use subscription statistics for our legitimate interest in monitoring the service. Necessary records are kept for managing and restoring access and, where required, for legal obligations or disputes. METABO AI receives no bank details and sends no Health measurements to RevenueCat."
      },
      {
        "heading": "Ad-supported versions",
        "body": "Some previously distributed free versions use Google AdMob and its privacy controls. Google may process IP addresses, identifiers, diagnostics and interactions to serve and measure ads. Non-essential tracking and personalization require consent where applicable. Use the privacy options in those versions’ settings or contact us to change your choices. Health measurements are not used to target ads. AdMob-free versions request no Google ads."
      },
      {
        "heading": "Website and hosting",
        "body": "Vercel receives technical requests including IP address, requested page, time and browser data to serve and secure the website. We have a legitimate interest in maintaining availability and preventing abuse. Technical logs are retained for operations and incident handling according to hosting settings. Fonts are served locally. These pages load no audience measurement script or advertising pixel."
      },
      {
        "heading": "Support",
        "body": "We use contact details and message contents to provide the service or for our legitimate interest in responding to requests. Only the publisher and relevant email providers access them for that purpose. Do not send health information. Our retention rule is to delete correspondence at closure except records needed for legal obligations or claims, kept for the relevant period. We do not use support requests for marketing."
      },
      {
        "heading": "International transfers",
        "body": "Providers may process data outside the European Economic Area, including in the United States. Depending on the provider, transfers rely on an applicable adequacy decision or safeguards such as EU standard contractual clauses. Contact us for the relevant safeguards and provider retention rules."
      },
      {
        "heading": "Your rights",
        "body": "You may request access, correction, erasure, restriction and, where applicable, portability. You may object to processing based on legitimate interests and withdraw consent at any time. Include your app version and request type, without Health measurements. We cannot remotely access or delete purely local records. You may lodge a complaint with the French CNIL or your local supervisory authority."
      },
      {
        "heading": "Contact",
        "body": null,
        "contact": "support@metabo-ai.com",
        "contactPre": ""
      }
    ],
  },
};

export default function PrivacyPage({ lang, toggleLang }: PrivacyPageProps) {
  const c = content[lang];
  const meta = pageMeta[lang];

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={meta.canonical} />
      </Helmet>
      <LegalLayout lang={lang} toggleLang={toggleLang}>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px 100px" }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", color: "#5B7C99", textTransform: "uppercase", marginBottom: 16 }}>
          {c.eyebrow}
        </p>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 700, letterSpacing: "-0.02em", color: "hsl(215 25% 12%)", marginBottom: 12, lineHeight: 1.2 }}>
          {c.title}
        </h1>
        <p style={{ fontSize: 14, color: "hsl(215 15% 55%)", marginBottom: 52 }}>
          {c.updated}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {c.sections.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2 style={{ fontSize: 17, fontWeight: 700, color: "hsl(215 25% 18%)", marginBottom: 10, letterSpacing: "-0.01em" }}>
                  {section.heading}
                </h2>
              )}
              {section.body && (
                <p style={{ fontSize: 15, color: "hsl(215 15% 40%)", lineHeight: 1.75 }}>
                  {section.body}
                </p>
              )}
              {section.contact && (
                <p style={{ fontSize: 15, color: "hsl(215 15% 40%)", lineHeight: 1.75 }}>
                  {section.contactPre}
                  <a href={`mailto:${section.contact}`} style={{ color: "#5B7C99", textDecoration: "none", fontWeight: 500 }}>
                    {section.contact}
                  </a>
                  <span style={{display:"flex", gap:16, flexWrap:"wrap", marginTop:16}}>
                    <a href="https://www.cnil.fr/fr/plaintes">CNIL</a>
                    <a href="https://apps.apple.com/account/subscriptions">{lang === "fr" ? "Gérer ou résilier METABO+" : "Manage or cancel METABO+"}</a>
                    <a href="https://vercel.com/legal/privacy-notice">Vercel</a>
                    <a href="https://www.revenuecat.com/privacy/">RevenueCat</a>
                    <a href="https://policies.google.com/privacy">Google</a>
                    <a href="https://www.apple.com/privacy/">Apple</a>
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      </LegalLayout>
    </>
  );
}

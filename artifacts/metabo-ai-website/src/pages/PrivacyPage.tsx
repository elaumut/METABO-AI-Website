import { Helmet } from "react-helmet-async";
import { type Lang } from "../i18n";
import LegalLayout from "./LegalLayout";

const pageMeta = {
  fr: {
    title: "Politique de confidentialité — METABO AI",
    description: "METABO AI ne collecte aucune donnée de santé. Toutes les données Apple Santé sont traitées localement sur votre iPhone, sans serveur.",
    canonical: "https://metabo-ai.com/privacy",
  },
  en: {
    title: "Privacy Policy — METABO AI",
    description: "METABO AI collects no health data. All Apple Health data is processed locally on your iPhone, with no server involved.",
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
    updated: "Dernière mise à jour : 25 décembre 2026",
    sections: [
      {
        heading: null,
        body: "METABO AI s'engage à protéger votre vie privée. Cette politique décrit comment l'application traite vos données dans le cadre de son fonctionnement sur iPhone.",
      },
      {
        heading: "1. Données traitées",
        body: "METABO AI accède, avec votre autorisation explicite, aux données de santé issues d'Apple Santé : sommeil, fréquence cardiaque, variabilité de la fréquence cardiaque (VFC), activité physique et autres indicateurs de bien-être que vous choisissez de partager.",
      },
      {
        heading: "2. Analyse locale et partage volontaire",
        body: "L’app calcule vos indicateurs sur votre iPhone et y conserve un historique local. La vue des scores couvre 14 jours. Les comparaisons personnelles portent sur 30 jours et certaines références utilisent jusqu’à 90 jours de mesures disponibles. Si vous choisissez d’exporter ou de partager un bilan, vérifiez son contenu et sa destination avant de confirmer. Les widgets peuvent afficher des indicateurs sur votre écran d’accueil.",
      },
      {
        heading: "3. Publicité et préférences",
        body: "La version gratuite peut afficher des annonces Google AdMob. Selon la configuration et vos choix, Google peut traiter des informations techniques comme l’adresse IP, des identifiants de l’appareil, des diagnostics et des interactions avec les annonces pour diffuser et mesurer la publicité. METABO AI ne transmet pas vos mesures Apple Santé à AdMob. Lorsque Google propose de modifier vos choix, ouvrez les options de confidentialité dans les réglages de METABO AI.",
      },
      {
        heading: "4. Permissions demandées",
        body: "L'application vous demande l'accès à Apple Santé uniquement pour afficher vos indicateurs dans l'interface METABO AI. Vous pouvez à tout moment modifier ou révoquer ces permissions depuis les Réglages de votre iPhone.",
      },
      {
        heading: "5. Abonnements et achats",
        body: "Apple traite les paiements sur l’App Store. RevenueCat utilise un identifiant d’application pseudonyme et l’historique des achats pour vérifier, activer et restaurer les droits METABO+. METABO AI ne reçoit pas vos coordonnées bancaires et ne transmet pas vos mesures Santé à RevenueCat.",
      },
      {
        heading: "6. Mineurs",
        body: "METABO AI n'est pas destiné aux personnes de moins de 17 ans. Si vous êtes parent ou tuteur et pensez qu'un mineur utilise l'application, veuillez contacter support@metabo-ai.com.",
      },
      {
        heading: "7. Modifications",
        body: "Cette politique peut être mise à jour pour refléter les évolutions du service ou de la réglementation. La version applicable est celle publiée sur le site à la date de consultation.",
      },
      {
        heading: "8. Éditeur responsable du traitement",
        body: "ELA UMUT — 23 boulevard Charles Gautier — 44800 Saint-Herblain — France",
      },
      {
        heading: "9. Contact",
        body: null,
        contact: "support@metabo-ai.com",
        contactPre: "Pour toute question relative à cette politique, vous pouvez nous contacter à : ",
      },
    ],
  },
  en: {
    eyebrow: "METABO AI",
    title: "Privacy Policy",
    updated: "Last updated: December 25, 2026",
    sections: [
      {
        heading: null,
        body: "METABO AI is committed to protecting your privacy. This policy describes how the app handles your data as part of its operation on iPhone.",
      },
      {
        heading: "1. Data accessed",
        body: "METABO AI accesses, with your explicit permission, health data from Apple Health: sleep, heart rate, heart rate variability (HRV), physical activity, and other wellness indicators you choose to share.",
      },
      {
        heading: "2. Local analysis and sharing",
        body: "The app calculates your metrics on your iPhone and stores local history. The score view covers 14 days. Personal comparisons cover 30 days and some baselines use up to 90 days of available measurements. If you choose to export or share a report, review the content and destination before confirming. Widgets can display metrics on your Home Screen.",
      },
      {
        heading: "3. Ads and preferences",
        body: "The free version may show Google AdMob ads. Depending on configuration and your choices, Google may process technical information such as IP addresses, device identifiers, diagnostics and ad interactions to serve and measure ads. METABO AI does not send Apple Health measurements to AdMob. When Google offers a way to update your choices, open the privacy options in METABO AI settings.",
      },
      {
        heading: "4. Permissions requested",
        body: "The app requests access to Apple Health solely to display your metrics in the METABO AI interface. You can modify or revoke these permissions at any time from your iPhone Settings.",
      },
      {
        heading: "5. Subscriptions and purchases",
        body: "Apple handles App Store payments. RevenueCat uses a pseudonymous app user ID and purchase history to verify, activate and restore METABO+ access. METABO AI does not receive your bank details or send your Health measurements to RevenueCat.",
      },
      {
        heading: "6. Minors",
        body: "METABO AI is not intended for persons under 17 years of age. If you are a parent or guardian and believe a minor is using the app, please contact support@metabo-ai.com.",
      },
      {
        heading: "7. Changes",
        body: "This policy may be updated to reflect changes in the service or regulations. The applicable version is the one published on the site at the time of consultation.",
      },
      {
        heading: "8. Data controller",
        body: "ELA UMUT — 23 boulevard Charles Gautier — 44800 Saint-Herblain — France",
      },
      {
        heading: "9. Contact",
        body: null,
        contact: "support@metabo-ai.com",
        contactPre: "For any questions regarding this policy, you can reach us at: ",
      },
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

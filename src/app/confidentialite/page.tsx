import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";

export const metadata = {
  title: "Politique de Confidentialité | Calculateur Crédit Immo",
  description: "Politique de gestion des données personnelles et utilisation des cookies sur notre site.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <PageHeader title="Politique de Confidentialité" />
      <ArticleLayout>
        <h2>Collecte des données personnelles</h2>
        <p>
          La protection de votre vie privée est notre priorité. 
          <strong>Calculateur Crédit Immo</strong> est conçu pour être utilisé de manière totalement anonyme.
        </p>
        <ul>
          <li>Nous ne vous demandons pas de créer de compte.</li>
          <li>Les données financières que vous saisissez dans nos simulateurs (revenus, montants d'emprunt, taux) sont traitées <strong>localement sur votre navigateur (côté client)</strong>.</li>
          <li>Nous ne stockons et ne transmettons aucune donnée financière personnelle sur nos serveurs.</li>
        </ul>

        <h2>Formulaire de contact</h2>
        <p>
          Si vous utilisez notre formulaire de contact, nous collectons uniquement votre nom et votre adresse e-mail dans le seul but de pouvoir vous répondre. Ces informations ne sont jamais partagées, vendues ou louées à des tiers.
        </p>

        <h2>Cookies et traceurs (Google Ads & Analytics)</h2>
        <p>
          Pour financer et améliorer le site, nous utilisons des services tiers (comme Google Analytics et potentiellement Google AdSense) qui peuvent utiliser des cookies.
        </p>
        <ul>
          <li>Ces cookies servent à analyser le trafic (pages les plus visitées, temps passé).</li>
          <li>Ils peuvent servir à afficher des annonces pertinentes (Ciblage publicitaire).</li>
        </ul>
        <p>
          Vous pouvez à tout moment configurer votre navigateur pour bloquer ces cookies, l'utilisation de nos simulateurs ne sera pas affectée.
        </p>

        <h2>Vos droits (Loi 09-08)</h2>
        <p>
          Conformément à la loi marocaine 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition sur vos données. Pour exercer ce droit, veuillez nous contacter via la page Contact.
        </p>
      </ArticleLayout>
    </>
  );
}

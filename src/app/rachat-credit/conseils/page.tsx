import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Conseils sur le Rachat de Crédit | Calculateur Crédit Immo",
  description: "Faut-il faire racheter son crédit immobilier au Maroc ? Conseils, astuces et moments idéaux pour sauter le pas.",
};

export default function RachatConseilsPage() {
  return (
    <>
      <PageHeader 
        title="Conseils : Faut-il racheter son crédit ?" 
        description="Le rachat de crédit peut vous faire économiser des dizaines de milliers de dirhams, à condition de le faire au bon moment."
      />
      <ArticleLayout>
        <h2>Pourquoi faire racheter son crédit ?</h2>
        <p>
          Au Maroc, les taux immobiliers fluctuent. Si vous avez emprunté il y a 5 ou 10 ans à un taux de 5.5% et que le marché propose aujourd'hui 4.2%, la différence sur un capital restant de 1 million de MAD est colossale.
        </p>
        <p>Le rachat de crédit vous permet de :</p>
        <ul>
          <li><strong>Baisser vos mensualités :</strong> pour retrouver du pouvoir d'achat quotidien.</li>
          <li><strong>Réduire la durée de votre prêt :</strong> en gardant la même mensualité, mais en terminant de payer plus tôt.</li>
          <li><strong>Regrouper vos crédits :</strong> inclure un crédit consommation (voiture, équipement) dans votre nouveau prêt immobilier pour n'avoir qu'une seule traite allégée.</li>
        </ul>

        <h2>Quand le rachat est-il vraiment rentable ?</h2>
        <p>
          Racheter un crédit engendre des frais (frais de dossier, pénalités de remboursement anticipé, nouveaux frais de garantie). Il faut que le gain sur les intérêts compense ces frais.
        </p>
        <p>Les 3 règles d'or pour un rachat réussi au Maroc :</p>
        <ol>
          <li>Il faut une <strong>différence de taux d'au moins 0.8% à 1%</strong> entre votre taux actuel et le nouveau taux.</li>
          <li>Il faut être dans le <strong>premier tiers de la durée</strong> de votre prêt. (C'est là que vous payez le plus d'intérêts dans le tableau d'amortissement).</li>
          <li>Le <strong>capital restant dû</strong> doit être encore important (généralement supérieur à 400 000 MAD).</li>
        </ol>

        <h2>La pénalité de remboursement anticipé</h2>
        <p>
          Au Maroc, la réglementation bancaire limite les pénalités de remboursement anticipé. En général, elles s'élèvent à un maximum de 1 mois ou 2 mois d'intérêts, voire à un petit pourcentage du capital restant. Négociez avec votre nouvelle banque pour qu'elle prenne en charge ces pénalités dans le nouveau montage financier !
        </p>

        <CallToAction 
          title="Simulez le gain de votre rachat"
          description="Utilisez notre simulateur pour comparer le coût de votre crédit actuel avec ce que vous coûterait un nouveau crédit au taux d'aujourd'hui."
          href="/rachat-credit/calculateur"
          buttonText="Simuler mon rachat"
        />
      </ArticleLayout>
    </>
  );
}

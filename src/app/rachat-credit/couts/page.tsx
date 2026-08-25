import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Les Coûts d'un Rachat de Crédit au Maroc | Calculateur Crédit Immo",
  description: "Découvrez tous les frais cachés et visibles liés au rachat d'un prêt immobilier au Maroc (pénalités, notaire, mainlevée).",
};

export default function RachatCoutsPage() {
  return (
    <>
      <PageHeader 
        title="Quels sont les coûts d'un rachat de crédit ?" 
        description="Un rachat n'est jamais gratuit. Voici le détail des frais à prévoir pour calculer votre vraie rentabilité."
      />
      <ArticleLayout>
        <h2>1. Les indemnités de remboursement anticipé (IRA)</h2>
        <p>
          Pour quitter votre banque actuelle, vous devez solder votre prêt par anticipation. La banque va donc vous réclamer des pénalités (IRA). Au Maroc, ces pénalités sont encadrées et négociées lors du contrat initial. Souvent, elles s'élèvent à un ou plusieurs mois d'intérêts, mais elles peuvent parfois être nulles si cela a été bien négocié.
        </p>

        <h2>2. Les nouveaux frais de dossier</h2>
        <p>
          La nouvelle banque qui rachète votre crédit va traiter un nouveau dossier. Les frais de dossier classiques tournent souvent autour de 0.1% du capital emprunté, plafonnés à un certain montant (ex: 3 000 ou 5 000 MAD HT). <strong>C'est le poste le plus facile à négocier !</strong> Beaucoup de banques les offrent pour capter un nouveau client.
        </p>

        <h2>3. Les frais de garantie et de notaire (La Mainlevée)</h2>
        <p>
          Votre ancienne banque détient une hypothèque sur votre bien. Pour racheter le crédit, la nouvelle banque va vouloir inscrire sa propre hypothèque. Il faut donc faire une <strong>mainlevée</strong> de l'ancienne hypothèque, ce qui passe par le notaire et la conservation foncière (frais d'enregistrement et honoraires).
        </p>
        <p>
          Ensuite, il faut payer pour la nouvelle garantie (hypothèque ou caution). Ces frais de garantie peuvent représenter entre 1% et 1.5% du montant emprunté.
        </p>

        <h2>4. L'assurance emprunteur</h2>
        <p>
          Un nouveau crédit signifie une nouvelle assurance décès-invalidité. Si vous avez pris de l'âge depuis votre premier crédit, la prime d'assurance risque d'être plus élevée. Il faut impérativement inclure cette nouvelle prime dans votre calcul de rentabilité global (le TAEG).
        </p>

        <CallToAction 
          title="Faites le calcul global"
          description="Avant de signer, additionnez ces 4 postes de coûts. Si la somme est inférieure aux intérêts que vous allez économiser sur la durée restante, le rachat est rentable !"
          href="/rachat-credit/calculateur"
          buttonText="Faire le calcul de rentabilité"
        />
      </ArticleLayout>
    </>
  );
}

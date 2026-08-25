import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Crédit Relais et Prêt In Fine | Crédit Immobilier Maroc",
  description: "Explications et fonctionnement du crédit relais pour faire la jonction entre l'achat d'un nouveau bien et la revente de l'ancien au Maroc.",
};

export default function CreditRelaisInFinePage() {
  return (
    <>
      <PageHeader 
        title="Crédit Relais et Prêt In Fine" 
        description="Les solutions bancaires pour acheter un nouveau bien avant d'avoir vendu l'ancien."
      />
      <ArticleLayout>
        <h2>Le dilemme du secundo-accédant</h2>
        <p>
          Vous êtes déjà propriétaire de votre appartement, mais la famille s'agrandit et vous avez trouvé la maison de vos rêves. Problème : vous devez payer la maison maintenant, mais vous n'avez pas encore trouvé d'acheteur pour votre appartement. Le <strong>crédit relais</strong> est fait pour cette situation.
        </p>

        <h2>Comment fonctionne le Crédit Relais au Maroc ?</h2>
        <p>
          La banque vous avance une partie de l'argent provenant de la future vente de votre appartement actuel. 
          En règle générale, elle vous prête <strong>entre 60% et 70% de la valeur estimée</strong> de votre bien actuel (pour se protéger d'une baisse des prix ou d'une revente difficile).
        </p>
        <ul>
          <li><strong>Durée :</strong> Le relais est un crédit à très court terme (maximum 1 à 2 ans).</li>
          <li><strong>Mensualités :</strong> Pendant que vous cherchez un acheteur, vous ne remboursez que les intérêts du relais (et votre ancien crédit s'il n'est pas soldé). On appelle cela un différé de capital.</li>
          <li><strong>Remboursement :</strong> Le jour où l'appartement est vendu chez le notaire, l'argent de la vente sert à rembourser intégralement et d'un seul coup le capital du crédit relais à la banque.</li>
        </ul>

        <h2>Le Prêt "In Fine" : Un montage similaire</h2>
        <p>
          Le fonctionnement du crédit relais est très proche d'un prêt "In Fine" (qui se rembourse à la fin). Dans un crédit classique ("amortissable"), chaque mensualité rembourse un peu de capital et un peu d'intérêts. 
        </p>
        <p>
          Dans un crédit "In Fine", vous payez uniquement les intérêts tous les mois. Le capital (l'argent prêté) reste intact. Ce n'est qu'à la dernière échéance du prêt que vous remboursez 100% du capital en une seule fois. Ce type de prêt est souvent réservé aux investissements locatifs avec de forts avantages fiscaux (plus rares au Maroc pour les particuliers) ou aux montages relais.
        </p>

        <h2>Les risques du Relais</h2>
        <p>
          Si vous ne vendez pas votre bien dans les 2 ans impartis, la banque exigera le remboursement du prêt relais. Si vous n'avez pas les fonds, vous risquez une saisie ou serez contraint de brader votre appartement actuel pour vendre rapidement. Soyez extrêmement réaliste sur l'estimation du prix de vente de votre bien actuel !
        </p>

        <CallToAction 
          title="Préparez votre nouveau financement"
          description="Une fois l'ancien bien vendu et le relais soldé, il vous restera probablement un crédit classique à payer pour votre nouvelle maison. Simulez ses mensualités !"
        />
      </ArticleLayout>
    </>
  );
}

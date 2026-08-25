import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Calcul du TAEG (Taux Annuel Effectif Global) | Maroc",
  description: "Comprenez l'importance du TAEG pour comparer les vraies offres de crédit immobilier au Maroc (intérêts + frais + assurance).",
};

export default function TaegReelPage() {
  return (
    <>
      <PageHeader 
        title="Comprendre le TAEG (Taux Annuel Effectif Global)" 
        description="Le seul et unique indicateur légal pour comparer deux offres de prêt."
      />
      <ArticleLayout>
        <h2>Le Taux Nominal n'est qu'une illusion</h2>
        <p>
          Lorsque vous faites le tour des banques marocaines, la Banque A vous propose un taux de <strong>4.2%</strong> et la Banque B un taux de <strong>4.5%</strong>. La Banque A semble meilleure. 
          Mais ce "taux nominal" ne représente que le coût de l'argent. Il ne prend pas en compte les frais imposés par la banque.
        </p>

        <h2>Qu'est-ce qui compose le TAEG ?</h2>
        <p>
          La loi marocaine sur la protection du consommateur oblige les banques à afficher le <strong>TAEG</strong>. Ce taux englobe absolument tous les frais liés à l'obtention du crédit :
        </p>
        <ul>
          <li><strong>Le taux nominal</strong> (les intérêts bancaires purs).</li>
          <li><strong>Les frais de dossier</strong> (qui peuvent varier de 0 MAD à 5 000 MAD).</li>
          <li><strong>Les primes d'assurance décès-invalidité</strong> (souvent très chères et variables selon l'âge et la compagnie d'assurance).</li>
          <li><strong>Les frais de garantie</strong> (hypothèque, cautionnement, constitution de dossier notarié).</li>
          <li><strong>L'assurance incendie / multirisque habitation</strong> (si elle est exigée pour l'octroi du prêt).</li>
        </ul>

        <h2>Pourquoi la Banque A peut être plus chère que la Banque B ?</h2>
        <p>
          Reprenons notre exemple.
        </p>
        <p>
          La <strong>Banque A (4.2%)</strong> exige une prime d'assurance très coûteuse (0.6% du capital emprunté) et 5 000 MAD de frais de dossier. Son TAEG final ressort à <strong>5.1%</strong>.
        </p>
        <p>
          La <strong>Banque B (4.5%)</strong> a un partenariat avec une assurance moins chère (0.3% du capital emprunté) et vous offre les frais de dossier. Son TAEG final ressort à <strong>4.9%</strong>.
        </p>
        <p>
          <strong>Résultat : L'offre de la Banque B (4.5%) vous coûtera moins cher que l'offre de la Banque A (4.2%).</strong> C'est pour cela qu'il faut toujours exiger le TAEG de votre conseiller clientèle.
        </p>

        <CallToAction 
          title="Faites vos propres calculs"
          description="Dans notre simulateur principal, n'oubliez pas de modifier la case 'Assurance Emprunteur' pour voir l'impact direct des frais annexes sur votre mensualité globale."
        />
      </ArticleLayout>
    </>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { BorrowingPowerForm } from "@/components/calculator/BorrowingPowerForm";

export const metadata = {
  title: "Calculateur de Capacité d'Emprunt | Crédit Immobilier Maroc",
  description: "Calculez le montant maximum que vous pouvez emprunter au Maroc en fonction de vos revenus et de vos crédits en cours.",
};

export default function CapaciteEmpruntPage() {
  return (
    <>
      <PageHeader 
        title="Simulateur : Capacité d'Emprunt" 
        description="Découvrez quel budget vous pouvez consacrer à votre achat immobilier."
      />
      <div className="container mx-auto px-4 max-w-6xl mb-12">
        <BorrowingPowerForm />
      </div>

      <ArticleLayout>
        <h2>Comment est calculée la capacité d'emprunt au Maroc ?</h2>
        <p>
          Pour déterminer combien vous pouvez emprunter, les banques marocaines se basent sur votre <strong>taux d'endettement</strong>. C'est le ratio entre l'ensemble de vos charges financières mensuelles et vos revenus nets.
        </p>
        <p>
          La règle générale fixée par Bank Al-Maghrib et appliquée par la majorité des banques est de ne pas dépasser un taux d'endettement de :
        </p>
        <ul>
          <li><strong>30% à 40%</strong> pour les revenus modestes à moyens.</li>
          <li><strong>Jusqu'à 45% voire 50%</strong> pour les hauts revenus (qui disposent d'un reste à vivre très confortable).</li>
        </ul>

        <h2>Qu'est-ce que le "Reste à vivre" ?</h2>
        <p>
          Même si le taux d'endettement est respecté, la banque s'assurera que la somme qu'il vous reste chaque mois après avoir payé toutes vos mensualités (le reste à vivre) est suffisante pour couvrir les dépenses courantes de votre foyer (nourriture, éducation, transport).
        </p>

        <h2>Comment augmenter votre capacité d'emprunt ?</h2>
        <ul>
          <li><strong>Rembourser vos crédits consommation</strong> avant de demander un crédit immobilier.</li>
          <li><strong>Augmenter la durée du prêt</strong> (passer de 15 ans à 20 ou 25 ans permet d'emprunter une somme plus importante avec la même mensualité).</li>
          <li><strong>Ajouter un co-emprunteur</strong> (votre conjoint) pour fusionner vos revenus nets.</li>
        </ul>
      </ArticleLayout>
    </>
  );
}

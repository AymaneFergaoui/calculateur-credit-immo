import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Taux Immobiliers Actuels au Maroc | Calculateur Crédit Immo",
  description: "Consultez les taux d'intérêts pratiqués par les banques marocaines (Fixe, Variable) pour votre crédit immobilier en 2026.",
};

export default function TauxPage() {
  return (
    <>
      <PageHeader 
        title="Taux Immobiliers au Maroc" 
        description="Baromètre des taux d'intérêt pratiqués par les principales banques marocaines pour vous aider à comparer."
      />
      <ArticleLayout>
        <h2>Comment sont fixés les taux immobiliers au Maroc ?</h2>
        <p>
          Au Maroc, les taux d'intérêt des crédits immobiliers dépendent principalement du taux directeur fixé par <strong>Bank Al-Maghrib (BAM)</strong>. À ce taux de base, les banques commerciales ajoutent leur propre marge commerciale, qui varie selon :
        </p>
        <ul>
          <li><strong>Votre profil emprunteur</strong> : revenus réguliers, stabilité professionnelle, âge.</li>
          <li><strong>Le montant de votre apport personnel</strong> : un apport de plus de 20% permet de négocier de meilleurs taux.</li>
          <li><strong>La durée du prêt</strong> : plus la durée est courte, plus le taux appliqué est bas. Un crédit sur 15 ans sera toujours moins cher (en taux et en coût total) qu'un crédit sur 25 ans.</li>
        </ul>

        <h2>Taux Fixe vs Taux Variable</h2>
        <p>Les banques marocaines proposent généralement deux types de taux :</p>
        
        <h3>Le Taux Fixe</h3>
        <p>
          Il est bloqué à la signature du contrat. Votre mensualité ne changera <strong>jamais</strong> pendant toute la durée du crédit. C'est la solution la plus sécurisante, choisie par la majorité des acquéreurs marocains (environ 80%).
        </p>

        <h3>Le Taux Variable (ou Révisable)</h3>
        <p>
          Il est généralement indexé sur le taux moyen pondéré (TMP) du marché interbancaire ou sur les bons du trésor. Il est révisé périodiquement (tous les ans, ou tous les 3, 5 ans). Il est souvent plus bas au départ que le taux fixe, mais comporte un risque d'augmentation en cours de prêt.
        </p>

        <CallToAction 
          title="Comparez l'impact du taux sur votre mensualité"
          description="Utilisez notre simulateur pour voir la différence de coût total entre un taux à 4.2% et 4.7% sur 20 ans."
          buttonText="Simuler avec différents taux"
        />
      </ArticleLayout>
    </>
  );
}

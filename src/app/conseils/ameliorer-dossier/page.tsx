import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Améliorer son Dossier de Crédit | Conseils Immobilier Maroc",
  description: "Découvrez les astuces pour présenter un dossier solide à la banque et obtenir le meilleur taux pour votre prêt immobilier.",
};

export default function AmeliorerDossierPage() {
  return (
    <>
      <PageHeader 
        title="Conseils : Comment bétonner votre dossier de crédit ?" 
        description="Les clés pour séduire le banquier, obtenir un accord rapide et négocier le meilleur taux."
      />
      <ArticleLayout>
        <h2>L'importance du profil emprunteur</h2>
        <p>
          La décision d'accorder un crédit (et surtout le taux qui vous sera proposé) dépend entièrement de la façon dont la banque perçoit votre risque. Plus votre dossier est rassurant, plus vous êtes en position de force pour négocier.
        </p>

        <h2>1. Nettoyez vos relevés de compte</h2>
        <p>
          Le banquier vous demandera généralement vos 3 derniers relevés bancaires (voire 6 pour certaines professions libérales). Pendant cette période, votre compte doit être irréprochable :
        </p>
        <ul>
          <li><strong>Aucun découvert</strong> (même autorisé).</li>
          <li><strong>Aucun incident de paiement</strong>, agios ou rejets de prélèvement.</li>
          <li><strong>Évitez les dépenses compulsives :</strong> montrez que vous savez épargner régulièrement.</li>
        </ul>

        <h2>2. Maximisez votre apport personnel</h2>
        <p>
          L'apport personnel est la somme d'argent que vous injectez vous-même dans l'opération sans l'emprunter.
        </p>
        <p>
          Au Maroc, les banques demandent classiquement <strong>au moins 10% d'apport</strong> (pour couvrir au minimum les frais de notaire et d'enregistrement). Mais si vous pouvez apporter <strong>20% ou 30%</strong>, vous devenez un "client premium". Le risque pour la banque baisse drastiquement, ce qui vous donne le droit d'exiger un taux d'intérêt très bas.
        </p>

        <h2>3. Solder les petits crédits</h2>
        <p>
          Si vous remboursez un crédit voiture ou un prêt à la consommation (même pour un petit montant), la banque le déduira de votre capacité d'endettement. Il est souvent stratégique d'utiliser une partie de son épargne pour solder ces petits crédits avant d'aller demander un prêt immobilier de plusieurs millions de dirhams.
        </p>

        <h2>4. L'ancienneté professionnelle</h2>
        <p>
          La stabilité rassure. Si vous êtes salarié en CDI depuis plus d'un an, votre dossier passera facilement. Si vous êtes entrepreneur ou en profession libérale, il vous faudra justifier d'au moins 2 à 3 ans de bilans comptables réguliers et positifs.
        </p>

        <CallToAction 
          title="Votre dossier est prêt ?"
          description="Maintenant que vous connaissez les astuces, simulez votre capacité d'achat maximale avec un taux d'endettement idéal."
          href="/calculateur/capacite-emprunt"
          buttonText="Calculer ma capacité d'emprunt"
        />
      </ArticleLayout>
    </>
  );
}

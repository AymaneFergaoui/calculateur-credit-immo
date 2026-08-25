import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Programme Damane Assakane | Calculateur Crédit Immo",
  description: "Tout savoir sur le fonds de garantie Damane Assakane pour faciliter l'accès au financement immobilier au Maroc.",
};

export default function DamaneAssakanePage() {
  return (
    <>
      <PageHeader 
        title="Programme Damane Assakane" 
        description="Le fonds de garantie de l'État pour faciliter votre accès au logement."
      />
      <ArticleLayout>
        <h2>Qu'est-ce que Damane Assakane ?</h2>
        <p>
          Géré par la Caisse Centrale de Garantie (CCG, aujourd'hui Tamwilcom), <strong>Damane Assakane</strong> est un programme de l'État marocain destiné à garantir les prêts immobiliers accordés par les banques aux citoyens qui acquièrent ou construisent leur logement principal.
        </p>
        <p>
          Ce fonds permet de rassurer les banques, puisqu'en cas de défaut de paiement de l'emprunteur, l'État prend en charge une partie importante de la perte. Cela permet à une large tranche de la population d'accéder au crédit bancaire avec de meilleures conditions.
        </p>

        <h2>Les sous-produits de la garantie</h2>
        <p>Le programme se décline principalement en deux fonds de garantie bien connus :</p>
        
        <h3>1. Fogarim (Fonds de Garantie pour les Revenus Irréguliers ou Modestes)</h3>
        <p>
          Destiné aux ménages à revenus modestes ou irréguliers (artisans, chauffeurs de taxi, commerçants ambulants, employés non déclarés à la CNSS). 
        </p>
        <ul>
          <li><strong>Avantage :</strong> Exonération de la justification de revenus (fiches de paie non requises).</li>
          <li><strong>Plafond du bien :</strong> Le prix du logement ne doit pas dépasser 250 000 MAD.</li>
          <li><strong>Mensualité max :</strong> Limitée à un plafond défini par l'État (généralement 1500 à 1750 MAD/mois).</li>
        </ul>

        <h3>2. Fogaloge (Fonds de Garantie pour le Logement)</h3>
        <p>
          Destiné aux salariés de la classe moyenne (public ou privé), ainsi qu'aux professions libérales et MRE (Marocains Résidant à l'Étranger).
        </p>
        <ul>
          <li><strong>Avantage :</strong> Permet d'emprunter jusqu'à 100% de la valeur du bien (pas d'apport obligatoire).</li>
          <li><strong>Plafond du prêt :</strong> Le crédit est garanti jusqu'à un million de MAD.</li>
          <li><strong>Condition :</strong> Le logement acquis doit servir d'habitation principale.</li>
        </ul>

        <h2>Comment en bénéficier ?</h2>
        <p>
          Vous n'avez pas besoin de contacter Tamwilcom (ex-CCG) directement. La démarche se fait entièrement auprès de votre agence bancaire. Lors du montage de votre dossier de crédit, le conseiller bancaire soumettra la demande de garantie à Tamwilcom en votre nom.
        </p>

        <CallToAction 
          title="Estimez votre capacité d'emprunt avec Damane Assakane"
          description="Découvrez combien vous pouvez emprunter sans apport, et simulez les mensualités de votre futur logement."
        />
      </ArticleLayout>
    </>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Fogarim & Fogaloge | Crédit Immobilier Maroc",
  description: "Détails sur les garanties Fogarim pour les revenus modestes et irréguliers, et Fogaloge pour la classe moyenne au Maroc.",
};

export default function FogarimFogalogePage() {
  return (
    <>
      <PageHeader 
        title="Garanties Fogarim et Fogaloge" 
        description="Des solutions pour contourner le manque d'apport ou l'irrégularité des revenus."
      />
      <ArticleLayout>
        <h2>Le Fogarim : Pour les revenus irréguliers ou modestes</h2>
        <p>
          Lancé pour aider les populations à revenus modestes ou ne disposant pas de justificatifs de revenus réguliers (comme les artisans, chauffeurs de taxi, petits commerçants, etc.), le <strong>Fogarim</strong> est une véritable bouée de sauvetage.
        </p>
        <p>
          Il garantit à hauteur de 70% les prêts accordés par les banques. Cela signifie que la banque prend très peu de risques en vous prêtant de l'argent.
        </p>
        <ul>
          <li><strong>Valeur maximale du bien immobilier (TTC) :</strong> 250 000 MAD.</li>
          <li><strong>Mensualité :</strong> Elle est calculée pour être supportable (souvent autour de 1 500 MAD), en étalant la durée de remboursement jusqu'à 25 ans.</li>
        </ul>

        <h2>Le Fogaloge : Pour la classe moyenne</h2>
        <p>
          Le <strong>Fogaloge</strong> s'adresse aux fonctionnaires, employés du secteur privé, et MRE (Marocains Résidant à l'Étranger) qui souhaitent acquérir un logement principal mais qui n'ont pas ou très peu d'apport initial.
        </p>
        <ul>
          <li><strong>Garantie :</strong> Couvre 50% du prêt principal.</li>
          <li><strong>Plafond du crédit :</strong> 1 000 000 MAD (1 million de dirhams). L'État permet ainsi d'emprunter parfois jusqu'à 100% du prix du logement.</li>
          <li><strong>Cible :</strong> Classe moyenne, primo-accédants.</li>
        </ul>

        <h2>Lequel choisir ?</h2>
        <p>
          Vous n'avez pas à "choisir" au sens strict. C'est votre profil (montant de l'achat, justificatifs de revenus, catégorie socio-professionnelle) qui orientera automatiquement votre banquier vers l'un ou l'autre des fonds de Damane Assakane. 
        </p>
        <p>
          <em>À noter :</em> Ces prêts sont destinés à l'achat ou la construction du logement principal, pas à l'investissement locatif ou aux résidences secondaires.
        </p>

        <CallToAction 
          title="Faites une simulation"
          description="Vous visez un bien à 250 000 MAD ? Simulez vos mensualités sur 25 ans pour voir si elles correspondent au plafond Fogarim."
        />
      </ArticleLayout>
    </>
  );
}

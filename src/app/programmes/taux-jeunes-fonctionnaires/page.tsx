import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Taux Jeunes Fonctionnaires | Calculateur Crédit Immo",
  description: "Détails sur la convention de la Fondation Hassan II (FM6) pour les enseignants et jeunes fonctionnaires de l'État marocain.",
};

export default function JeunesFonctionnairesPage() {
  return (
    <>
      <PageHeader 
        title="Taux Subventionnés : Convention Fonctionnaires" 
        description="Les avantages exclusifs pour les adhérents de la Fondation Hassan II (FM6) et autres conventions d'État."
      />
      <ArticleLayout>
        <h2>La convention FM6 pour l'éducation-formation</h2>
        <p>
          Au Maroc, les enseignants et le personnel du Ministère de l'Éducation Nationale bénéficient d'avantages massifs grâce à la <strong>Fondation Mohammed VI (FM6)</strong> de promotion des œuvres sociales de l'éducation-formation.
        </p>
        <p>
          Le programme phare de cette fondation pour l'accès au logement s'appelle traditionnellement le programme <strong>FOGALEF</strong>, qui a évolué au fil des ans vers les subventions directes (Imtilak).
        </p>

        <h2>Le mécanisme de subvention "Imtilak"</h2>
        <p>
          Si vous êtes adhérent à la fondation et que vous achetez votre résidence principale (neuf ou ancien), la fondation subventionne (paie à votre place) une partie des intérêts de votre crédit bancaire classique ou de la marge bénéficiaire de votre financement participatif (Mourabaha).
        </p>
        <ul>
          <li><strong>Baisse radicale du taux :</strong> Grâce à la subvention de la fondation, le taux d'intérêt réellement supporté par le fonctionnaire peut descendre <strong>jusqu'à 2% ou 2.5%</strong>.</li>
          <li><strong>Aide forfaitaire :</strong> Pour certains profils ou certains montants, la fondation peut accorder une aide directe forfaitaire de 40 000 MAD ou 50 000 MAD au lieu de la subvention sur le taux.</li>
        </ul>

        <h2>Autres conventions Jeunes Fonctionnaires</h2>
        <p>
          Outre l'enseignement, d'autres secteurs publics (Santé, Justice, Intérieur, OCP, RAM...) ont leurs propres œuvres sociales ou mutuelles qui ont signé des conventions avec les grandes banques de la place (Banque Populaire, Attijariwafa bank, BMCE...).
        </p>
        <p>Ces conventions garantissent à tout fonctionnaire (même jeune recrue) :</p>
        <ol>
          <li><strong>Une réduction automatique du taux d'intérêt</strong> (généralement -0.5% par rapport au taux public).</li>
          <li><strong>Une réduction (voire la gratuité) des frais de dossier.</strong></li>
          <li><strong>Un taux d'assurance décès-invalidité préférentiel.</strong></li>
        </ol>

        <CallToAction 
          title="Simulez avec votre taux conventionné"
          description="Dans le simulateur, entrez directement le taux final (par exemple 2.5%) pour découvrir votre future mensualité."
        />
      </ArticleLayout>
    </>
  );
}

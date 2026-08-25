import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";

export const metadata = {
  title: "Mentions Légales | Calculateur Crédit Immo",
  description: "Mentions légales et informations éditoriales de Calculateur Crédit Immo Maroc.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader title="Mentions Légales" />
      <ArticleLayout>
        <h2>Éditeur du site</h2>
        <p>
          Le site <strong>Calculateur Crédit Immo</strong> est un portail d'information et de simulation financière indépendant, destiné aux internautes marocains.
        </p>

        <h2>Hébergement</h2>
        <p>
          Ce site est hébergé par Vercel Inc.<br />
          Adresse : 340 S Lemon Ave #4133 Walnut, CA 91789, USA.
        </p>

        <h2>Non-responsabilité et valeur indicative</h2>
        <p>
          Les résultats fournis par nos simulateurs (mensualités, capacité d'emprunt, tableau d'amortissement, rachat de crédit) sont fournis à <strong>titre strictement informatif et indicatif</strong>.
        </p>
        <p>
          Ces calculs se basent sur des formules mathématiques standards et sur les données que vous saisissez. Ils ne tiennent pas compte de votre situation personnelle globale, ni des éventuels frais annexes spécifiques à chaque établissement bancaire (frais de tenue de compte, assurances spécifiques, etc.).
        </p>
        <p>
          <strong>Calculateur Crédit Immo n'est pas un établissement de crédit, ni un courtier.</strong> L'utilisation de nos outils ne vaut en aucun cas une offre de financement ou un accord préalable de crédit. Seule votre banque ou votre organisme de financement est habilité à vous fournir une proposition contractuelle.
        </p>

        <h2>Propriété Intellectuelle</h2>
        <p>
          L'ensemble du contenu (textes, interfaces, calculs) de ce site est protégé par les droits de propriété intellectuelle. Toute reproduction non autorisée est strictement interdite.
        </p>
      </ArticleLayout>
    </>
  );
}

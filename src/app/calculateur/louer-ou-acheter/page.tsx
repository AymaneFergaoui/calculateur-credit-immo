import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Louer ou Acheter au Maroc ? Simulateur et Conseils",
  description: "Faut-il continuer à payer un loyer ou sauter le pas et acheter son bien immobilier au Maroc ? Analyse financière et facteurs de décision.",
};

export default function LouerOuAcheterPage() {
  return (
    <>
      <PageHeader 
        title="Dilemme : Louer ou Acheter au Maroc ?" 
        description="L'achat n'est pas toujours le meilleur choix financier à court terme. Voici comment trancher la question."
      />
      <ArticleLayout>
        <h2>Le Mythe : "Louer, c'est jeter de l'argent par les fenêtres"</h2>
        <p>
          Au Maroc, la culture de la propriété est très forte. On considère souvent qu'il vaut mieux payer une traite à la banque pour "quelque chose qui nous appartient" plutôt qu'un loyer à un propriétaire. Sur le long terme (20 ans), c'est mathématiquement vrai. Mais sur le court ou moyen terme (moins de 5 à 7 ans), <strong>c'est faux</strong>.
        </p>

        <h2>Pourquoi l'achat coûte cher au début ?</h2>
        <p>
          Quand vous achetez un bien au Maroc, vous devez débourser des sommes importantes qui ne vont pas dans le capital de votre maison :
        </p>
        <ul>
          <li><strong>Les frais de notaire et d'enregistrement :</strong> Environ 6% à 7% de la valeur du bien. Pour un bien de 1 MDH, c'est 70 000 MAD qui "partent en fumée".</li>
          <li><strong>Les frais de dossier bancaire et de garantie :</strong> Environ 1.5%.</li>
          <li><strong>Les intérêts bancaires :</strong> Lors des premières années d'un crédit, votre mensualité rembourse majoritairement des intérêts à la banque, et très peu de capital.</li>
        </ul>

        <h2>La règle des 7 ans</h2>
        <p>
          En règle générale, il faut conserver le bien immobilier <strong>au moins 7 ans</strong> pour que l'achat devienne plus rentable que la location. Si vous prévoyez de déménager (mutation professionnelle, agrandissement de la famille) dans 3 ou 4 ans, restez locataire ! Les frais d'acquisition et les intérêts bancaires engloutiront toute éventuelle plus-value à la revente.
        </p>

        <h2>Le coût d'opportunité de l'apport</h2>
        <p>
          Si vous avez 300 000 MAD d'apport, vous pouvez les utiliser pour acheter. Mais si vous louez, vous pouvez placer ces 300 000 MAD dans des comptes à terme, des OPCVM ou un autre business qui génère un rendement. Le simulateur "Louer ou Acheter" compare la valeur de votre patrimoine net dans ces deux scénarios.
        </p>

        <CallToAction 
          title="Comparez la mensualité au loyer"
          description="Simulez le crédit pour un bien qui vous plaît. Si la mensualité est proche de ce que vous payeriez en loyer pour le même bien, l'achat (à long terme) est une excellente affaire."
        />
      </ArticleLayout>
    </>
  );
}

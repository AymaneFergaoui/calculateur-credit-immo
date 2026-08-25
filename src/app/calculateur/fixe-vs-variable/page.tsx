import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { CallToAction } from "@/components/content/CallToAction";

export const metadata = {
  title: "Taux Fixe ou Variable (1-3-5 ans) ? | Calculateur Crédit Immo",
  description: "Tout savoir sur les taux variables (capés, non capés) et les taux mixtes révisables tous les 1, 3 ou 5 ans au Maroc.",
};

export default function FixeVsVariablePage() {
  return (
    <>
      <PageHeader 
        title="Simulateur : Taux Fixe vs Taux Variable" 
        description="Comprendre les risques et les opportunités des taux révisables au Maroc."
      />
      <ArticleLayout>
        <h2>Comment fonctionne le taux variable au Maroc ?</h2>
        <p>
          Contrairement au taux fixe qui garantit une mensualité identique du premier au dernier jour de votre crédit, le <strong>taux variable</strong> (ou révisable) est indexé sur un indice de référence (souvent le taux directeur de Bank Al-Maghrib ou le TMP). 
        </p>
        <p>
          Si cet indice baisse, votre mensualité ou la durée de votre crédit baisse. S'il augmente, vous payez plus cher.
        </p>

        <h2>Les durées de révision : 1, 3, 5 ans ou Mixte</h2>
        <p>
          Les banques marocaines ne modifient pas votre taux tous les mois. Vous avez le choix entre plusieurs formules :
        </p>
        <ul>
          <li><strong>Révision annuelle (1 an) :</strong> Le taux est recalculé à chaque date d'anniversaire de votre crédit.</li>
          <li><strong>Révision triennale ou quinquennale (3 ans ou 5 ans) :</strong> Le taux reste fixe pendant 3 ou 5 ans, puis il est mis à jour pour la période suivante. C'est ce qu'on appelle souvent un <strong>Taux Mixte</strong>.</li>
        </ul>

        <h2>Taux variable "Capé"</h2>
        <p>
          Pour vous protéger contre une explosion des taux (comme on a pu le voir lors des crises inflationnistes), vous devez absolument demander un taux variable <strong>CAPÉ</strong>.
        </p>
        <p>
          Un taux capé à "+1 / -1" signifie que même si les taux du marché montent de 3%, votre taux à vous ne pourra jamais augmenter de plus de 1% par rapport à votre taux initial.
        </p>

        <h2>Faut-il choisir le variable aujourd'hui ?</h2>
        <p>
          Le taux variable est historiquement intéressant lorsque les taux fixes sont très élevés. Au Maroc, ces dernières années, les taux fixes étaient tellement bas (autour de 4.2% - 4.5%) que le risque d'opter pour un taux variable n'en valait pas la peine pour une différence souvent minime (ex: 3.9% en variable). La <strong>sérénité du taux fixe reste le choix n°1</strong>.
        </p>

        <CallToAction 
          title="Comparez le pire des scénarios"
          description="Simulez un crédit avec un taux fixe à 4.5%, puis refaites la simulation avec un taux à 5.5% (si votre variable capé augmentait au maximum) pour voir si vous pourriez toujours payer la mensualité."
        />
      </ArticleLayout>
    </>
  );
}

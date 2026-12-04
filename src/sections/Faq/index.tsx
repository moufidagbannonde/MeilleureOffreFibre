import { FaqItem } from "./components/FaqItem";

const faqItems = [
  {
    question: "Ce service est-il vraiment gratuit ?",
    answer: "Oui, à 100 %. Nous sommes rémunérés par les opérateurs sous forme de commission si vous souscrivez une offre. Vous ne payez rien.",
  },
  {
    question: "Pourquoi un conseiller me rappelle plutôt qu'un email ?",
    answer: "Les offres fibre sont nombreuses et leurs conditions varient beaucoup. Un conseiller peut répondre à vos questions en temps réel et s'assurer que l'offre choisie est vraiment adaptée à votre situation.",
  },
  {
    question: "Quel est le meilleur Wi-Fi ?",
    answer: "Le Wi-Fi 7 est la toute dernière génération de Wi-Fi. Comme chaque génération, le Wi-Fi 7 apporte des améliorations en matière de vitesse et d'efficacité. En agrégeant les bandes de fréquence, le Wi-Fi 7 apporte une meilleure performance en ce qui concerne les débits. Enfin grâce au Wi-Fi 7, bénéficiez d'une latence réduite, ce qui est idéal pour le gaming par exemple, mais également d'un Wi-Fi plus intelligent permettant des économies d'énergie grâce à une gestion électrique optimisée des bandes Wi-Fi.",
  },
  {
    question: "Ai-je droit à un Bon Plan ?",
    answer: "Jusqu'à 100 € remboursés sur les frais de résiliation de votre ancien opérateur.",
  },
  {
    question: "Raccordement fibre inclus : notre technicien raccorde la fibre jusqu'à votre domicile.",
    answer: "Votre raccordement à la fibre Si votre logement est éligible à la Fibre mais pas encore raccordé, un expert installera une prise Fibre (frais d'accès au réseau inclus). Vous finalisez l'installation en branchant vos équipements personnels.",
  },
  {
    question: "Et pour appeler sur les mobiles, comment ça se passe ?",
    answer: "Appels illimités vers les mobiles : Tous opérateurs téléphoniques en France et DOM. Appelez sans compter en France métropolitaine et DOM. Profitez d'appels illimités depuis votre ligne téléphonique par Internet vers tous les numéros mobiles de tous les opérateurs en France métropolitaine et zone DOM Outre mer.",
  },
  {
    question: "Quel débit choisir pour mon offre fibre ?",
    answer: "Le choix du débit dépend de votre usage et du nombre de personnes dans votre foyer. Pour une famille de 2 à 3 personnes, une vitesse de 1 Gb/s sera largement suffisante. Pour les usages plus gourmands comme le jeu en ligne et simultanés, un débit de 2 Gb/s sera confortable. Pour les plus exigeants, la fibre à 8 Gb/s sera le summum technologique.",
  },
  {
    question: "Que se passe-t-il si je suis encore engagé ?",
    answer: "Notre conseiller calcule avec vous le coût de résiliation anticipée et vérifie si l'économie réalisée compense. Dans la plupart des cas, le changement reste rentable dès le premier mois.",
  },
  {
    question: "Gérez-vous la résiliation de mon ancien contrat ?",
    answer: "Oui. Si vous souscrivez via notre service, nous gérons toutes les démarches de résiliation auprès de votre ancien opérateur. Vous n'avez absolument rien à faire.",
  },
];

export const Faq = () => {
  return (
    <section className="bg-blue-950 box-border min-h-[auto] min-w-[auto] w-full py-14">
      <div className="box-border max-w-screen-md w-full mx-auto px-4 md:px-6">
        <h2 className="text-white text-2xl font-extrabold leading-8 text-center md:text-3xl md:leading-9">
          {"Questions fréquentes"}
        </h2>
        <div className="gap-3 flex flex-col mt-8">
          {faqItems.map((item) => (
            <FaqItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

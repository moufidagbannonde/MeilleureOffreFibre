import { DesktopOffers } from "./DesktopOffers";

export const HeroIntro = () => {
  return (
    <div className="box-border caret-transparent min-h-80 min-w-[auto] outline-[3px] relative no-underline overflow-hidden rounded-none md:min-h-0 md:rounded-2xl">
      <picture className="box-border caret-transparent outline-[3px] no-underline">
        <img
          src="/images/family-fibre.jpeg"
          alt="Famille profitant de sa box internet"
          className="box-border caret-transparent h-full max-w-full object-cover outline-[3px] absolute no-underline w-full inset-0"
        />
      </picture>
      <div className="bg-[linear-gradient(to_top,rgba(0,0,0,0.7),rgba(0,0,0,0.6),rgba(0,0,0,0.3))] box-border caret-transparent outline-[3px] absolute no-underline inset-0"></div>
      <div className="box-border caret-transparent gap-x-4 flex flex-col h-full justify-end outline-[3px] relative gap-y-4 no-underline p-6 md:gap-x-8 md:gap-y-8 md:p-8">
        <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline">
          <h1 className="box-border caret-transparent text-white text-3xl font-bold leading-9 outline-[3px] text-center no-underline md:text-4xl md:leading-10 md:text-left">
            {"Économisez "}
            <span className="box-border caret-transparent text-orange-500 text-3xl leading-9 outline-[3px] no-underline md:text-4xl md:leading-10 md:text-left">
              {"jusqu'à 370€"}
            </span>
            {" sur vos abonnements"}
          </h1>
          <p className="box-border caret-transparent text-white/90 text-lg leading-7 outline-[3px] text-center no-underline mt-4 md:text-base md:leading-6 md:text-left">
            {"Demande rapide et sans engagement"}
          </p>
          <div className="items-center box-border caret-transparent gap-x-2 flex justify-center outline-[3px] gap-y-2 no-underline mt-5 md:hidden md:justify-start">
            {["✓ Gratuit", "✓ 2 min", "✓ Conseiller dédié"].map((item) => (
              <span key={item} className="backdrop-blur-sm bg-white/20 box-border caret-transparent text-white block text-sm font-bold leading-5 min-h-[auto] min-w-[auto] outline-[3px] no-underline px-4 py-1.5 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
        <DesktopOffers />
      </div>
    </div>
  );
};


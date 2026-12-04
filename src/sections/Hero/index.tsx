import { HeroIntro } from "./components/HeroIntro";
import { BoxSelector } from "./components/BoxSelector";
import { MobileOffers } from "./components/MobileOffers";

export const Hero = () => {
  return (
    <main className="items-start box-border caret-transparent flex basis-[0%] grow justify-center min-h-[auto] min-w-[auto] outline-[3px] no-underline pt-0 pb-10 px-0 md:pt-12 md:px-6">
      <div className="box-border caret-transparent gap-x-[normal] grid grid-cols-[repeat(1,minmax(0px,1fr))] max-w-6xl min-h-0 min-w-0 outline-[3px] gap-y-[normal] no-underline w-full md:gap-x-8 md:grid-cols-[repeat(2,minmax(0px,1fr))] md:gap-y-8">
        <HeroIntro />
        <BoxSelector />
        <MobileOffers />
      </div>
    </main>
  );
};

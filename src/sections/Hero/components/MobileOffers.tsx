export const MobileOffers = () => {
  return (
    <div className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] text-left no-underline mt-4 mx-4 py-4 md:hidden md:min-h-0 md:min-w-0">
      <p className="box-border caret-transparent text-slate-700 font-semibold text-xs leading-5 tracking-[0.4px] outline-[3px] text-center no-underline">
        {"Profitez des meilleurs deals sur les box internet"}
      </p>
      <div className="items-center box-border caret-transparent gap-x-1.5 flex outline-[3px] gap-y-1.5 no-underline mt-4">
        <button type="button" aria-label="Voir les offres" className="items-center bg-transparent caret-transparent text-slate-600 flex shrink-0 h-12 justify-center min-h-0 min-w-0 outline-[3px] text-center no-underline w-7 p-0 rounded-lg md:min-h-0 md:min-w-0 hover:bg-slate-200">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div className="items-center box-border caret-transparent gap-x-1.5 flex basis-[0%] grow min-h-0 min-w-0 outline-[3px] gap-y-1.5 no-underline overflow-auto md:min-h-0 md:min-w-0">
          <button type="button" className="items-center bg-slate-100 caret-transparent flex shrink-0 h-12 justify-center min-h-0 min-w-0 outline-[3px] text-center no-underline w-20 border border-gray-200 px-2 py-0 rounded-lg md:min-h-0 md:min-w-0">
            <img src="/images/free.png" alt="Free" className="box-border caret-transparent max-h-6 max-w-full min-h-0 min-w-0 object-contain outline-[3px] no-underline md:min-h-0 md:min-w-0" />
          </button>
          <button type="button" className="items-center bg-slate-100 caret-transparent flex shrink-0 h-12 justify-center min-h-0 min-w-0 outline-[3px] text-center no-underline w-20 border border-gray-200 px-2 py-0 rounded-lg md:min-h-0 md:min-w-0">
            <img src="/images/bouygues.png" alt="Bouygues Telecom" className="box-border caret-transparent max-h-6 max-w-full min-h-0 min-w-0 object-contain outline-[3px] no-underline md:min-h-0 md:min-w-0" />
          </button>
          <button type="button" className="items-center bg-slate-100 caret-transparent flex shrink-0 h-12 justify-center min-h-0 min-w-0 outline-[3px] text-center no-underline w-20 border border-gray-200 px-2 py-0 rounded-lg md:min-h-0 md:min-w-0">
            <img src="/images/sfr.png" alt="SFR" className="box-border caret-transparent max-h-7 max-w-full min-h-0 min-w-0 object-contain outline-[3px] no-underline md:min-h-0 md:min-w-0" />
          </button>
          <span className="box-border caret-transparent text-slate-500 block shrink-0 text-sm font-semibold leading-5 min-h-0 min-w-0 outline-[3px] no-underline text-nowrap md:min-h-0 md:min-w-0">{"+ d'autres"}</span>
        </div>
        <button type="button" aria-label="Voir les offres" className="items-center bg-transparent caret-transparent text-slate-600 flex shrink-0 h-12 justify-center min-h-0 min-w-0 outline-[3px] text-center no-underline w-7 p-0 rounded-lg md:min-h-0 md:min-w-0 hover:bg-slate-200">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <div className="items-center box-border caret-transparent text-blue-950 gap-x-4 flex text-[13px] justify-center leading-[19.5px] outline-[3px] gap-y-4 no-underline border-gray-300 mt-4 pt-3 border-t border-solid">
        <span className="box-border caret-transparent block font-bold min-h-0 min-w-0 outline-[3px] no-underline md:min-h-0 md:min-w-0">{"✓ Gratuit"}</span>
        <span className="box-border caret-transparent text-gray-400 block min-h-0 min-w-0 outline-[3px] no-underline md:min-h-0 md:min-w-0">{"/"}</span>
        <span className="box-border caret-transparent block font-bold min-h-0 min-w-0 outline-[3px] no-underline md:min-h-0 md:min-w-0">{"✓ 2 minutes"}</span>
        <span className="box-border caret-transparent text-gray-400 block min-h-0 min-w-0 outline-[3px] no-underline md:min-h-0 md:min-w-0">{"/"}</span>
        <span className="box-border caret-transparent block font-bold min-h-0 min-w-0 outline-[3px] no-underline md:min-h-0 md:min-w-0">{"✓ Conseiller dédié"}</span>
      </div>
    </div>
  );
};



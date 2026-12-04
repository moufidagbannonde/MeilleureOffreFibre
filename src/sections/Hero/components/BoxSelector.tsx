import { BoxOption } from "./BoxOption";

export const BoxSelector = () => {
  return (
    <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent block flex-row justify-normal min-h-[auto] min-w-[auto] outline-[3px] relative rounded-3xl rounded-b-none md:flex md:flex-col md:justify-center md:mt-0 md:p-8 md:rounded-2xl">
      <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] text-center no-underline md:min-h-[auto] md:min-w-[auto]">
        <h2 className="box-border caret-transparent text-blue-950 text-2xl font-medium leading-9 outline-[3px] text-left no-underline mb-6 md:text-[28px] md:leading-[42px]">
          {"Quelle box cherchez-vous ?"}
        </h2>
        <div className="box-border caret-transparent max-w-none outline-[3px] no-underline mx-auto md:max-w-[600px]">
          <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(2,minmax(0,1fr))] outline-[3px] gap-y-2 no-underline md:gap-x-3 md:gap-y-3">
            <BoxOption icon="fibre" label="Une offre fibre" />
            <BoxOption icon="tv" label="Une box avec TV" />
            <BoxOption icon="mobile" label="Une box + forfait mobile" />
            <BoxOption icon="tv-plus" label="Box + TV + Canal+" />
            <BoxOption icon="budget" label="Une box pas chère" />
            <BoxOption icon="wifi" label="Une box 5G" />
          </div>
        </div>
        <div className="items-center box-border caret-transparent gap-x-4 flex outline-[3px] gap-y-4 no-underline mt-4 mx-auto">
          <button type="button" className="items-center bg-orange-500 caret-transparent text-white gap-x-2 flex basis-[0%] grow text-lg font-bold justify-center leading-7 min-h-[auto] min-w-[auto] outline-[3px] gap-y-2 no-underline px-8 py-4 rounded-lg md:text-base md:leading-6">
            {"Calculer mes économies"}
          </button>
        </div>
      </div>
    </div>
  );
};

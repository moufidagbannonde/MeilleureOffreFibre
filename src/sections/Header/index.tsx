export const Header = () => {
  return (
    <header className="bg-white box-border min-h-[auto] min-w-[auto] w-full">
      <div className="items-center box-border flex justify-between px-5 py-3 md:px-8">
        <div className="items-center gap-x-2.5 flex min-h-[auto] min-w-[auto]">
          <img
            src="https://meilleure-offre-fibre.fr/fibre.svg"
            alt="Fibre Promo"
            className="h-8 w-8 object-contain"
          />
          <span className="text-blue-950/80 hidden text-sm font-medium tracking-[-0.35px] leading-5 md:block">
            {"Offres fibre, forfait mobile et streaming"}
          </span>
        </div>
        <span className="bg-orange-500/10 text-orange-500 block text-xs tabular-nums font-bold leading-4 px-3 py-1 rounded-full">
          {"10 %"}
        </span>
      </div>
      <div className="bg-gray-200 h-[3px] w-full">
        <div className="bg-orange-500 h-full w-[10%]"></div>
      </div>
    </header>
  );
};

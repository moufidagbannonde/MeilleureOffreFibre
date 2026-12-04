export const Footer = () => {
  return (
    <footer className="bg-gray-50 box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] text-center no-underline border-gray-200 py-5 border-t border-solid">
      <p className="box-border caret-transparent text-slate-500 text-xs leading-4 outline-[3px] no-underline">
        <span className="box-border caret-transparent outline-[3px] no-underline">
          <a href="/gestion_des_cookies" className="box-border caret-transparent outline-[3px] no-underline hover:text-blue-950 hover:underline">
            {"Gestion des cookies"}
          </a>
          <span className="box-border caret-transparent outline-[3px] no-underline mx-2">{"·"}</span>
        </span>
        <span className="box-border caret-transparent outline-[3px] no-underline">
          <a href="/politique_de_confidentialite" className="box-border caret-transparent outline-[3px] no-underline hover:text-blue-950 hover:underline">
            {"Politique de confidentialité"}
          </a>
          <span className="box-border caret-transparent outline-[3px] no-underline mx-2">{"·"}</span>
        </span>
        <span className="box-border caret-transparent outline-[3px] no-underline">
          <a href="/conditions_generales_utilisation" className="box-border caret-transparent outline-[3px] no-underline hover:text-blue-950 hover:underline">
            {"Conditions générales d'utilisation"}
          </a>
        </span>
      </p>
    </footer>
  );
};

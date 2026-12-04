import { useState } from "react";

export const CookieConsent = () => {
  const [visible, setVisible] = useState(true);
  const closeConsent = () => setVisible(false);

  return (
    <>
      {visible && (
        <>
          <div className="fixed inset-0 z-40 bg-black/35" aria-hidden="true" />
          <section
            aria-label="Préférences de cookies"
            role="dialog"
            aria-modal="true"
            className="fixed inset-x-0 bottom-0 z-50 box-border w-full border-t border-gray-200 bg-white px-5 py-4 text-gray-700 shadow-[0_-4px_18px_rgba(0,0,0,0.15)] md:px-8"
          >
            <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 md:justify-start">
                  <h2 className="text-sm font-bold leading-5 text-orange-500">{"Nous respectons votre vie privée 🍪"}</h2>
                  <button type="button" onClick={closeConsent} className="text-xs text-gray-600 hover:underline md:ml-auto md:mr-3">
                    {"Continuer sans accepter >"}
                  </button>
                </div>
                <p className="text-xs leading-5 text-gray-700">
                  <strong>{"Afin de rendre votre expérience sur notre site unique et agréable,"}</strong>{" "}
                  {"nous devons suivre son fonctionnement et en mesurer l'audience via des cookies techniques et statistiques. Grâce à votre accord en cliquant sur \"Accepter\", nous pouvons suivre les visites sur le site et vous proposer éventuellement des publicités ciblées."}
                </p>
                <p className="mt-1 text-xs leading-5 text-gray-700">
                  {"Vous pouvez gérer vos préférences en cliquant sur "}
                  <button type="button" className="font-medium text-orange-500 hover:underline">{"« Paramètres des cookies »"}</button>
                  {", et modifier votre choix, à tout moment."}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:items-center">
                <button type="button" className="h-12 rounded-md border border-orange-500 bg-white px-6 text-sm font-semibold uppercase text-orange-500 hover:bg-orange-50">{"Paramétrer"}</button>
                <button type="button" onClick={closeConsent} className="h-12 rounded-md bg-orange-500 px-6 text-sm font-bold uppercase text-white hover:bg-orange-600">{"Accepter & Fermer"}</button>
              </div>
            </div>
          </section>
        </>
      )}
      <button
        type="button"
        aria-label="Gérer les cookies"
        title="Gérer les cookies"
        onClick={() => setVisible(true)}
        className="fixed bottom-4 left-4 z-[60] flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-xl shadow-md hover:bg-orange-600"
      >
        <span aria-hidden="true">🍪</span>
      </button>
    </>
  );
};

import type { ReactNode } from "react";

export type BenefitIcon = "speed" | "mobile" | "tv";

export type BenefitCardProps = {
  icon: BenefitIcon;
  title: string;
  description: string;
  firstBenefit: string;
  secondBenefit: string;
  thirdBenefit: string;
};

const cardIcons: Record<BenefitIcon, ReactNode> = {
  speed: <>
    <path d="M8 44a24 24 0 0 1 48 0" stroke="#f5821f" strokeWidth="4" strokeLinecap="round" />
    <path d="M16 44a16 16 0 0 1 32 0" stroke="#132c4e" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 44V28" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" transform="rotate(45 32 44)" />
    <circle cx="32" cy="44" r="3" fill="#132c4e" />
    <rect x="6" y="46" width="52" height="6" rx="3" fill="#f5821f" opacity=".15" />
  </>,
  mobile: <>
    <rect x="18" y="6" width="28" height="52" rx="5" stroke="#132c4e" strokeWidth="3" fill="#eaf0f8" />
    <rect x="24" y="16" width="7" height="7" rx="1.5" fill="#f5821f" />
    <rect x="33" y="16" width="7" height="7" rx="1.5" fill="#3b82f6" />
    <rect x="24" y="26" width="7" height="7" rx="1.5" fill="#22c55e" />
    <rect x="33" y="26" width="7" height="7" rx="1.5" fill="#eab308" />
    <circle cx="32" cy="50" r="3" stroke="#132c4e" strokeWidth="2" />
  </>,
  tv: <>
    <rect x="8" y="16" width="48" height="34" rx="4" stroke="#132c4e" strokeWidth="3" fill="#eaf0f8" />
    <rect x="14" y="22" width="36" height="22" rx="2" fill="#f5821f" opacity=".18" />
    <path d="M24 56h16" stroke="#132c4e" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 6l-4 10M28 6l4 10" stroke="#e74c3c" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="44" cy="12" r="3" fill="#f5821f" />
    <path d="M43 11l2 1-2 1z" fill="white" />
  </>,
};

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4 shrink-0 text-orange-500">
    <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BenefitCard = (props: BenefitCardProps) => {
  return (
    <div className="items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.05)_0px_1px_2px_0px] box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] text-center no-underline border border-gray-200 rounded-xl p-6">
      <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline mb-4">
        <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16" aria-hidden="true">
          {cardIcons[props.icon]}
        </svg>
      </div>
      <h3 className="box-border caret-transparent text-blue-950 text-lg font-bold leading-7 min-h-[auto] min-w-[auto] outline-[3px] no-underline">
        {props.title}
      </h3>
      <p className="box-border caret-transparent text-gray-600 text-base leading-6 min-h-[auto] min-w-[auto] outline-[3px] no-underline mt-1 md:text-sm md:leading-5">
        {props.description}
      </p>
      <ul className="items-center box-border caret-transparent gap-x-1.5 flex flex-col list-none min-h-[auto] min-w-[auto] outline-[3px] gap-y-1.5 no-underline mt-4 pl-0">
        <li className="items-center box-border caret-transparent text-gray-800 gap-x-2 flex text-base leading-6 min-h-[auto] min-w-[auto] outline-[3px] gap-y-2 no-underline md:text-sm md:leading-5"><CheckIcon />{props.firstBenefit}</li>
        <li className="items-center box-border caret-transparent text-gray-800 gap-x-2 flex text-base leading-6 min-h-[auto] min-w-[auto] outline-[3px] gap-y-2 no-underline md:text-sm md:leading-5"><CheckIcon />{props.secondBenefit}</li>
        <li className="items-center box-border caret-transparent text-gray-800 gap-x-2 flex text-base leading-6 min-h-[auto] min-w-[auto] outline-[3px] gap-y-2 no-underline md:text-sm md:leading-5"><CheckIcon />{props.thirdBenefit}</li>
      </ul>
      <button className="bg-orange-500 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] caret-transparent text-white block text-lg font-semibold leading-7 min-h-[auto] min-w-[auto] outline-[3px] no-underline w-full rounded-lg px-4 py-3 mt-5">
        {"En savoir plus"}
      </button>
    </div>
  );
};

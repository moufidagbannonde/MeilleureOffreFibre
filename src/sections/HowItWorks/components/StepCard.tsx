export type StepCardIcon = "form" | "advisor" | "offer";

export type StepCardProps = {
  stepNumber: string;
  icon: StepCardIcon;
  title: string;
  description: string;
};

const StepIcon = ({ icon }: { icon: StepCardIcon }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 text-orange-500"
    aria-hidden="true"
  >
    {icon === "form" ? (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="13" y2="16" />
      </>
    ) : icon === "advisor" ? (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-3.87 3.58-7 8-7s8 3.13 8 7" />
      </>
    ) : (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16.5 9" />
      </>
    )}
  </svg>
);

export const StepCard = (props: StepCardProps) => {
  return (
    <article className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_4px_6px_-1px,rgba(0,0,0,0.1)_0px_2px_4px_-2px] box-border caret-transparent gap-x-5 flex flex-col min-h-[auto] min-w-[auto] outline-[3px] relative gap-y-5 text-center no-underline border border-gray-100 px-7 py-10 rounded-2xl border-solid">
      <span className="box-border caret-transparent text-orange-300 text-sm font-bold tracking-[1.3px] leading-[19.5px] outline-[3px] absolute no-underline right-4 top-4">
        {props.stepNumber}
      </span>
      <div className="items-center box-border caret-transparent bg-gray-100 flex h-16 justify-center min-h-[auto] min-w-[auto] outline-[3px] no-underline w-16 rounded-full mx-auto">
        <StepIcon icon={props.icon} />
      </div>
      <h3 className="box-border caret-transparent text-blue-950 text-lg font-bold leading-7 min-h-[auto] min-w-[auto] outline-[3px] no-underline md:text-[15px] md:leading-[24.375px]">
        {props.title}
      </h3>
      <p className="box-border caret-transparent text-gray-600 text-sm leading-6 min-h-[auto] min-w-[auto] outline-[3px] no-underline">
        {props.description}
      </p>
    </article>
  );
};

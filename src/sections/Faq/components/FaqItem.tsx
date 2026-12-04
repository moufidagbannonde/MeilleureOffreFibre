import { useState } from "react";

export type FaqItemProps = {
  question: string;
  answer: string;
};

export const FaqItem = ({ question, answer }: FaqItemProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.05)_0px_1px_2px_0px] box-border min-h-[auto] min-w-[auto] rounded-xl">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="items-center bg-transparent gap-x-4 flex text-lg font-medium justify-between leading-[27px] gap-y-4 text-left w-full px-5 py-4 md:text-[17px] md:leading-[25.5px]"
      >
        <span>{question}</span>
        <span className="items-center text-orange-500 flex shrink-0 text-xl font-medium h-6 justify-center leading-8 w-6 rounded-full">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5 text-base leading-7 text-blue-950/80">
          {answer}
        </div>
      )}
    </div>
  );
};

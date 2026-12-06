import type { FaqItem } from "@/types/common";
import { Icon } from "@/components/ui/Icon";

/**
 * Accessible accordion built on native <details>/<summary>:
 * keyboard, screen-reader and no-JS support come for free.
 */
export function Accordion({ items, name }: { items: FaqItem[]; name?: string }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          name={name}
          className="group rounded-2xl border border-[#E8EAF0]/10 bg-[#171B26]/70 px-5 transition-colors duration-200 hover:border-[#555BFF]/40 open:border-[#65D9E8]/40 open:bg-[#171B26] sm:px-6"
        >
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 text-left text-[16px] font-medium text-[#E8EAF0] transition-colors group-hover:text-white sm:text-[17px]">
            <span>{item.question}</span>
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full border border-[#E8EAF0]/15 bg-[#080A0F] text-[#E8EAF0]/70 transition-[transform,background-color,border-color,color] duration-300 ease-soft group-open:rotate-45 group-open:border-[#555BFF] group-open:bg-[#555BFF] group-open:text-white"
            >
              <Icon name="plus" size={16} />
            </span>
          </summary>
          <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-[#E8EAF0]/75">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

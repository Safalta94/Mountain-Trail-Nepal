import Image from "next/image";
import { cn } from "@/lib/utils";
import { RotatingPlaceholder } from "@/components/ui/rotating-placeholder";

type SearchFormProps = {
  /** Static fallback, also used as the accessible label */
  placeholder: string;
  /** Phrases to rotate through. Falls back to `placeholder` if omitted. */
  placeholders?: string[];
  /** Seconds each phrase owns (fade in + hold + fade out). */
  interval?: number;
  action?: string;
  name?: string;
  className?: string;
};

export function SearchForm({
  placeholder,
  placeholders,
  interval = 3,
  action = "/experiences",
  name = "q",
  className,
}: SearchFormProps) {
  const items = placeholders?.length ? placeholders : [placeholder];

  return (
    <form
      action={action}
      method="get"
      role="search"
      className={cn(
        "flex h-[51px] w-full items-center rounded-[61px] bg-white/10 px-[18px] backdrop-blur-[12px] shadow-[inset_1px_1px_0_rgba(255,255,255,0.55),inset_-1px_-1px_0_rgba(255,255,255,0.2)] mx-auto mt-10 max-w-[598px]",
        className,
      )}
    >
      <div className="relative h-full min-w-0 flex-1">
        <input
          type="search"
          name={name}
          aria-label={placeholder}
          placeholder=" "
          autoComplete="off"
          className="peer h-full w-full min-w-0 appearance-none bg-transparent text-left font-primary text-base font-medium leading-4 tracking-[-0.32px] text-white outline-none max-[459px]:text-xs [&::-webkit-search-cancel-button]:hidden"
        />

        {/* Must come after the input so `peer-*` works */}
        <RotatingPlaceholder
          items={items}
          interval={interval}
          className="left-0 right-0 font-primary text-base font-medium tracking-[-0.32px] text-white max-[459px]:text-xs peer-focus:opacity-0 peer-not-placeholder-shown:opacity-0"
        />
      </div>

      <button
        type="submit"
        aria-label="Search"
        className="flex shrink-0 cursor-pointer items-center justify-center"
      >
        <Image src="/images/search.svg" alt="" width={20} height={20} />
      </button>
    </form>
  );
}
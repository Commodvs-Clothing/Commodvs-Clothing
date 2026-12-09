// Temporary text-based wordmark. Swap this component's contents for the official Trajan Pro artwork when supplied.
export function Logo({ inverted = false, size = "md" }: { inverted?: boolean; size?: "sm" | "md" }) {
  const big = size === "md" ? "text-2xl md:text-[1.9rem]" : "text-xl";
  return (
    <span className={`house-logo inline-flex flex-col items-center leading-none transition-colors duration-500 ${inverted ? "text-paper" : "text-ink"}`}>
      <span className={`font-logo ${big} font-semibold tracking-[0.2em] pl-[0.2em]`}>COMMODVS</span>
      <span className="mt-1.5 text-[0.5rem] tracking-[0.42em] pl-[0.42em] font-sans font-normal">EST. MMXXIII</span>
    </span>
  );
}

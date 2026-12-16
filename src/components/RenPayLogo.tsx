/**
 * RenPay wordmark ideas, drawn locally as inline SVG (no raster, no
 * external asset, not a copy of any existing mark).
 *
 * Custom R shapes for the house to choose between. Checkout currently
 * shows idea 3 (Folded) at the top and idea 4 (Negative space) at the
 * bottom; the other ideas are retained here for later. The R does not have
 * to be a literal letter, just a shape that reads as one: thick strokes,
 * round caps, orange, paired with "enPay" in Poppins semibold (the site's
 * geometric sans) so each lockup stays legible at checkout size. Whether
 * only the R or the first three letters end up orange is decided later;
 * for comparison every idea keeps the R orange and "enPay" ink.
 *
 * 1 Loop: continuous ribbon loop for the bowl, leg kicks out.
 * 2 Arch: lowercase arch with a diagonal leg cut across it.
 * 3 Folded: angular ribbon that folds at the top and waist.
 * 4 Negative space: solid rounded arch with the R cut out of it.
 * 5 Lowercase r: simple rounded r, oversized shoulder, swoop leg.
 * 6 Knot: interlaced loop, the leg woven over the bowl.
 */
const ORANGE = "#ff6a00";
const INK = "#171717";

export const RENPAY_R_IDEAS = [
  { id: 1, name: "Loop" },
  { id: 2, name: "Arch" },
  { id: 3, name: "Folded" },
  { id: 4, name: "Negative space" },
  { id: 5, name: "Lowercase r" },
  { id: 6, name: "Knot" },
] as const;

export type RenPayRIdea = (typeof RENPAY_R_IDEAS)[number]["id"];

function RMark({ idea }: { idea: RenPayRIdea }) {
  switch (idea) {
    case 1:
      return (
        <g fill="none" stroke={ORANGE} strokeWidth={5.2} strokeLinecap="round">
          <path d="M6.5 29 V14 C6.5 7 11 4.5 16 5.5 C22 6.7 24 12 20.5 16 C17.5 19.5 11 19 7.8 16.2" />
          <path d="M14 18.2 C17 21.8 20.5 25.4 24.5 29" />
        </g>
      );
    case 2:
      return (
        <g fill="none" stroke={ORANGE} strokeWidth={5.6} strokeLinecap="round">
          <path d="M6.5 29 V15.5 C6.5 9.2 10.2 5.2 14.8 5.2 C19.4 5.2 23 9.2 23 15.5 V18.5" />
          <path d="M11.5 19.8 L26 29" />
        </g>
      );
    case 3:
      return (
        <>
          <mask id="renpay-fold-cuts">
            <rect x={0} y={0} width={34} height={34} fill="white" />
            <path d="M4.6 10 L9.4 5" stroke="black" strokeWidth={1.7} />
            <path d="M15.5 20.5 L19.5 24.5" stroke="black" strokeWidth={1.7} />
          </mask>
          <g
            fill="none"
            stroke={ORANGE}
            strokeWidth={5.6}
            strokeLinecap="round"
            strokeLinejoin="miter"
            mask="url(#renpay-fold-cuts)"
          >
            <path d="M7 29 V6.5 H16.5 L23 11.5 L19.5 17.5 H11 L23.5 29" />
          </g>
        </>
      );
    case 4:
      return (
        <>
          <mask id="renpay-negative-r">
            <rect x={0} y={0} width={34} height={34} fill="white" />
            <g fill="none" stroke="black" strokeWidth={3.1} strokeLinecap="round">
              <path d="M10.5 24.5 V10.5 H15 C18.8 10.5 20.6 12.4 20.1 15 C19.6 17.6 16.4 18.4 12.8 18" />
              <path d="M15.2 18 L21 24.5" />
            </g>
          </mask>
          <path
            d="M4.5 29 V15 C4.5 8.5 9 4.5 15 4.5 C21 4.5 25.5 8.5 25.5 15 V29 Z"
            fill={ORANGE}
            mask="url(#renpay-negative-r)"
          />
        </>
      );
    case 5:
      return (
        <g fill="none" stroke={ORANGE} strokeWidth={5.6} strokeLinecap="round">
          <path d="M7 29 V12.5" />
          <path d="M7 17 C7 11 12 8.8 16.5 10.2 C20.2 11.4 21.8 14.4 20.6 18" />
          <path d="M15.5 19.5 C18 22.5 20.5 25.8 23.5 29" />
        </g>
      );
    case 6:
      return (
        <>
          <mask id="renpay-knot-weave">
            <rect x={0} y={0} width={34} height={34} fill="white" />
            <path
              d="M12 16 C16 20 20 24.5 24.5 29"
              fill="none"
              stroke="black"
              strokeWidth={8.2}
              strokeLinecap="round"
            />
          </mask>
          <path
            d="M7 29 V15 C7 8 12 4.8 17.5 6 C23 7.2 24.5 13 20.5 17 C17 20.5 10.5 20 7.5 17"
            fill="none"
            stroke={ORANGE}
            strokeWidth={5.2}
            strokeLinecap="round"
            mask="url(#renpay-knot-weave)"
          />
          <path
            d="M12 16 C16 20 20 24.5 24.5 29"
            fill="none"
            stroke={ORANGE}
            strokeWidth={5.2}
            strokeLinecap="round"
          />
        </>
      );
  }
}

export function RenPayLogo({
  idea = 1,
  className,
  label,
}: {
  idea?: RenPayRIdea;
  className?: string;
  label?: string;
}) {
  const name = RENPAY_R_IDEAS.find((i) => i.id === idea)?.name;
  return (
    <svg
      viewBox="0 0 108 34"
      className={className}
      role="img"
      aria-label={label ?? `RenPay logo idea ${idea}: ${name} R`}
    >
      <RMark idea={idea} />
      <text
        x={29}
        y={28.5}
        fill={INK}
        fontFamily="'Poppins', Arial, Helvetica, sans-serif"
        fontSize={25}
        // 600 is the heaviest Poppins weight the site loads; asking for 700
        // would invite synthetic bolding that varies by browser.
        fontWeight={600}
        letterSpacing={-0.6}
      >
        enPay
      </text>
    </svg>
  );
}

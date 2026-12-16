/**
 * RenPay wordmark, drawn locally as inline SVG (no raster, no external asset).
 *
 * The first R is a custom rounded geometric mark: a thick round-capped stem,
 * a looping bowl that does not quite close, and a swooping leg, in the spirit
 * of the rounded reference the house supplied. The rest of the wordmark is
 * Poppins bold, the site's geometric sans, so the lockup stays legible at
 * checkout size.
 *
 * Two variants for the house to choose between:
 * - "r":   only the artsy R is orange, "enPay" is ink.
 * - "ren": the artsy R plus "en" are orange, "Pay" is ink.
 */
const ORANGE = "#ff6a00";
const INK = "#171717";

function ArtsyR() {
  return (
    <g fill="none" stroke={ORANGE} strokeWidth={5.4} strokeLinecap="round" strokeLinejoin="round">
      {/* Stem rising into the looping bowl, left open at the waist. */}
      <path d="M9 28.5 V9.5 C9 6.2 11.4 4.6 15 4.9 C20.6 5.3 24.2 8.6 23.7 13.2 C23.2 17.8 19 20.4 13.6 20.1" />
      {/* Swooping leg. */}
      <path d="M16.2 19.6 C18.8 22.4 21.4 25.4 25 28.5" />
    </g>
  );
}

export function RenPayLogo({
  variant = "r",
  className,
  label,
}: {
  variant?: "r" | "ren";
  className?: string;
  label?: string;
}) {
  const textProps = {
    fontFamily: "'Poppins', Arial, Helvetica, sans-serif",
    fontSize: 25,
    // 600 is the heaviest Poppins weight the site loads; asking for 700
    // would invite synthetic bolding that varies by browser.
    fontWeight: 600,
    letterSpacing: -0.6,
  } as const;
  return (
    <svg viewBox="0 0 108 34" className={className} role="img" aria-label={label ?? "RenPay"}>
      <ArtsyR />
      {variant === "r" ? (
        <text x={28.5} y={28.5} fill={INK} {...textProps}>
          enPay
        </text>
      ) : (
        <>
          <text x={28.5} y={28.5} fill={ORANGE} {...textProps}>
            en
          </text>
          <text x={59} y={28.5} fill={INK} {...textProps}>
            Pay
          </text>
        </>
      )}
    </svg>
  );
}

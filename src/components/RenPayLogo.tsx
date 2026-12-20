/**
 * RenPay logo, official from 2026-12-16, colour finalised 2026-12-20: Option A in Satoshi.
 * Satoshi Bold (700), self-hosted in styles.css, as shown on the
 * comparison sheet (Black 900 read too thick live). "Ren" in burnt
 * orange #C2410C, "Pay" in ink, with a burnt orange smile arc under "Ren" only.
 * No trailing dot and no arrowhead: the arc underlines the name
 * rather than sweeping the whole word, which keeps it clear of
 * Amazon's smile. Short form / favicon is A6, the smile alone on
 * an ink tile (RenPayMark below, also public/renpay-mark.svg).
 * The COMMODVS site favicon stays CMDS; A6 is RenPay's own mark.
 */
export function RenPayLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="RenPay"
      className={className}
      style={{
        position: "relative",
        display: "inline-block",
        fontFamily: "'Satoshi', 'Poppins', Arial, Helvetica, sans-serif",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        paddingBottom: "0.24em",
      }}
    >
      <span style={{ color: "#C2410C" }}>Ren</span>
      <span style={{ color: "#171717" }}>Pay</span>
      <svg
        aria-hidden
        viewBox="0 0 200 34"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: 0,
          bottom: "-0.04em",
          width: "52%",
          height: "0.32em",
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <path
          d="M6 4 Q52 30 98 4"
          fill="none"
          stroke="#C2410C"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/** A6 short form: the smile alone on an ink tile. */
export function RenPayMark({ size = 32 }: { size?: number }) {
  return (
    <span
      role="img"
      aria-label="RenPay"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        background: "#171717",
        borderRadius: size * 0.22,
      }}
    >
      <svg
        aria-hidden
        viewBox="0 0 200 80"
        style={{ width: size * 0.74, height: size * 0.74 * 0.42, overflow: "visible" }}
      >
        <path
          d="M14 14 Q100 84 186 14"
          fill="none"
          stroke="#C2410C"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

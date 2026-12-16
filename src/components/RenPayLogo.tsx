/**
 * RenPay logo: the word written out in a very rounded bold font
 * (Nunito Black, loaded in __root), "Ren" in RenPay orange, "Pay" in
 * ink, finished with a round orange dot. Direction set by the house
 * 2026-12-15, replacing the R-mark comparison ideas (kept in git
 * history); Fredoka and Baloo 2 were tried and rejected the same day.
 */
export function RenPayLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="RenPay"
      className={className}
      style={{
        fontFamily: "'Nunito', 'Poppins', Arial, Helvetica, sans-serif",
        fontWeight: 900,
        letterSpacing: "-0.02em",
      }}
    >
      <span style={{ color: "#ff6a00" }}>Ren</span>
      <span style={{ color: "#171717" }}>Pay</span>
      <span
        aria-hidden="true"
        style={{
          display: "inline-block",
          width: "0.24em",
          height: "0.24em",
          marginLeft: "0.05em",
          borderRadius: "50%",
          backgroundColor: "#ff6a00",
        }}
      />
    </span>
  );
}

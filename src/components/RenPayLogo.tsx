/**
 * RenPay logo: the word written out in a very rounded bold font
 * (Fredoka SemiBold, loaded in __root), "Ren" in RenPay orange and
 * "Pay" in ink. Direction set by the house 2026-12-15, replacing the
 * R-mark comparison ideas (kept in git history).
 */
export function RenPayLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="RenPay"
      className={className}
      style={{
        fontFamily: "'Fredoka', 'Poppins', Arial, Helvetica, sans-serif",
        fontWeight: 600,
        letterSpacing: "-0.01em",
      }}
    >
      <span style={{ color: "#ff6a00" }}>Ren</span>
      <span style={{ color: "#171717" }}>Pay</span>
    </span>
  );
}

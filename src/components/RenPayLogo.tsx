/**
 * RenPay logo: the word written out in Outfit Bold (loaded in
 * __root), chosen by the house 2026-12-15 from a 24-option sheet
 * (option 18) after Fredoka, Baloo 2 and Nunito Black were tried
 * and rejected the same day. "Ren" in RenPay orange, "Pay" in ink,
 * no trailing dot (removed 2026-12-15).
 */
export function RenPayLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="RenPay"
      className={className}
      style={{
        fontFamily: "'Outfit', 'Poppins', Arial, Helvetica, sans-serif",
        fontWeight: 700,
        letterSpacing: "-0.02em",
      }}
    >
      <span style={{ color: "#ff6a00" }}>Ren</span>
      <span style={{ color: "#171717" }}>Pay</span>
    </span>
  );
}

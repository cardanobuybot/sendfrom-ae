import AffiliateButton from "./AffiliateButton";

export default function RevolutCTA({
  label = "Open a Revolut account",
}: {
  label?: string;
}) {
  return (
    <aside className="card p-4 my-6">
      <AffiliateButton slug="revolut">{label}</AffiliateButton>
      <p className="muted text-xs mt-2">
        Referral link — we may earn a reward if you sign up. Availability and
        bonuses depend on your country of residence.
      </p>
    </aside>
  );
}

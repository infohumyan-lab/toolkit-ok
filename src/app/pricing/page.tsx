import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Current free access and proposed USToolkit Pro features.",
};

export default function Pricing() {
  return (
    <main className="container section">
      <div className="pricing-heading">
        <div className="eyebrow">SIMPLE PRICING</div>
        <h1>Free to use. More features planned.</h1>
        <p className="muted">
          The tools listed as available are free to use. A paid plan is not
          currently offered.
        </p>
      </div>
      <div className="two-col pricing-grid">
        <section className="glass tool-panel pricing-card">
          <h2>Free tools</h2>
          <div className="pricing-amount">$0</div>
          <p className="muted">Available now</p>
          <ul className="muted">
            <li>Included writing, PDF, image and developer tools</li>
            <li>Browser-based processing where supported</li>
            <li>No account required for the listed tools</li>
          </ul>
        </section>
        <section className="glass tool-panel pricing-card pricing-pro-card">
          <div className="eyebrow">PLANNED · NOT AVAILABLE</div>
          <h2>Pro</h2>
          <div className="pricing-amount">$5.99<span>/month proposed</span></div>
          <p className="muted">The price and features are not final.</p>
          <ul className="muted">
            <li>Batch processing workflows</li>
            <li>Expanded temporary inbox options</li>
            <li>Additional customization features</li>
          </ul>
          <button className="btn" disabled>Not available yet</button>
        </section>
      </div>
      <p className="pricing-note">
        Checkout, subscription management and billing are not connected.
        No paid plan is currently available on USToolkit.
      </p>
    </main>
  );
}

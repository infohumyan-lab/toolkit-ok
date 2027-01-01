import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using USToolkit online tools and editorial guides.",
};

export default function Terms() {
  return (
    <main className="container section">
      <article className="glass tool-panel policy-page">
        <div className="eyebrow">LEGAL</div>
        <h1>Terms of Use</h1>
        <p>Last updated: January 1, 2027</p>

        <h2>Use of the site</h2>
        <p className="muted">
          You may use USToolkit for lawful personal or business tasks. Do not
          use the site to violate another person’s rights, distribute harmful
          material, interfere with the service or evade a third-party service’s
          rules. You are responsible for checking that your use is permitted.
        </p>

        <h2>Results and responsibility</h2>
        <p className="muted">
          Tools and guides provide general-purpose outputs and information.
          Review results for accuracy, suitability and sensitive information
          before relying on or sharing them. Keep backups of important source
          files. USToolkit does not provide legal, financial, medical or other
          professional advice.
        </p>

        <h2>Availability and third-party services</h2>
        <p className="muted">
          The site is provided on an as-available basis and may change or become
          unavailable. Temporary Email depends on an external provider and is
          not a permanent or confidential mailbox. Third-party services are
          subject to their own terms and availability.
        </p>

        <h2>Paid features</h2>
        <p className="muted">
          Any Pro pricing or feature descriptions are proposals until a working
          checkout and subscription service is provided. No paid subscription
          is currently available through this site.
        </p>

        <h2>Contact</h2>
        <p className="muted">
          Questions about these terms can be sent to{" "}
          <a href="mailto:support@ustoolkit.com">support@ustoolkit.com</a>.
        </p>
      </article>
    </main>
  );
}

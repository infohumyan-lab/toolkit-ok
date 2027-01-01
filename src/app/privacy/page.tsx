import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How USToolkit tools handle browser-based processing, temporary email and support enquiries.",
};

export default function Privacy() {
  return (
    <main className="container section">
      <article className="glass tool-panel policy-page">
        <div className="eyebrow">LEGAL</div>
        <h1>Privacy Policy</h1>
        <p>Last updated: January 1, 2027</p>

        <h2>Information processed by the tools</h2>
        <p className="muted">
          Most USToolkit utilities process the text or files you select in your
          browser. The PDF and image tools create their results locally; those
          files are not sent to USToolkit by the processing code. Do not use a
          shared or untrusted device for confidential files.
        </p>

        <h2>Temporary Email and external services</h2>
        <p className="muted">
          Temporary Email communicates with an external temporary-mail provider
          to create an inbox and retrieve messages. The provider receives the
          mailbox address and access token, and handles messages delivered to
          that address under its own terms and privacy practices. USToolkit does
          not control the provider’s retention or availability. Do not use
          disposable email for sensitive, financial, health or account-recovery
          communications.
        </p>

        <h2>Hosting and support</h2>
        <p className="muted">
          The hosting infrastructure may process technical information such as
          IP address, request time, browser details and error diagnostics to
          deliver, protect and troubleshoot the site. If you email support, we
          receive the address and information you include so we can respond.
          Avoid sending passwords or private documents.
        </p>

        <h2>Cookies, analytics and advertising</h2>
        <p className="muted">
          USToolkit currently has no advertising placements or analytics scripts
          in the site source. If third-party advertising or analytics is added
          later, this policy and any required consent controls will be updated
          to describe the services and data use before they are enabled.
        </p>
        <p className="muted">
          The site loads its typefaces from Google Fonts. Your browser requests
          those font files from Google, which may receive technical request
          information such as your IP address and browser details.
        </p>

        <h2>Your choices and contact</h2>
        <p className="muted">
          You can avoid entering sensitive information into tools, close the
          page to clear its in-memory state, and choose not to use Temporary
          Email. For privacy questions, contact{" "}
          <a href="mailto:support@ustoolkit.com">support@ustoolkit.com</a>.
        </p>
      </article>
    </main>
  );
}

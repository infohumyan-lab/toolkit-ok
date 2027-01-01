import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact USToolkit support with questions, feedback or tool issues.",
};

export default function Contact() {
  return (
    <main className="container section">
      <div className="glass tool-panel">
        <div className="eyebrow">CONTACT</div>
        <h1>Contact USToolkit</h1>
        <p>
          Need help with a tool, have feedback, or want to report a problem?
          Email our support team and include the tool name and a clear description
          of what happened.
        </p>
        <p>
          <a className="gradient-text" href="mailto:support@ustoolkit.com">
            support@ustoolkit.com
          </a>
        </p>
        <p className="muted">
          Please do not include passwords, private documents or other sensitive
          information in support messages.
        </p>
      </div>
    </main>
  );
}

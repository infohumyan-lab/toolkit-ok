"use client";

import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Globe2,
  Mail,
  RotateCw,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Tag,
  Trash2,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;
type EmailType =
  | "Business Proposal"
  | "Meeting Request"
  | "Follow-up"
  | "Thank You"
  | "Job Application"
  | "Project Update"
  | "Apology"
  | "Introduction"
  | "Other";
type EmailTone = "Professional" | "Friendly" | "Formal" | "Casual";
type EmailLength = "Short" | "Medium" | "Detailed";
type EmailLanguage = "English" | "Bangla";

type EmailForm = {
  emailType: EmailType;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  position: string;
  subject: string;
  purpose: string;
  tone: EmailTone;
  length: EmailLength;
  language: EmailLanguage;
};

type GeneratedEmail = {
  subject: string;
  body: string;
};

const sampleForm: EmailForm = {
  emailType: "Project Update",
  recipientName: "John Smith",
  recipientEmail: "john@example.com",
  senderName: "Your Full Name",
  position: "Manager, ABC Company",
  subject: "Project Update",
  purpose:
    "The initial development phase is complete, and we are moving into testing.",
  tone: "Professional",
  length: "Medium",
  language: "English",
};

const emptyForm: EmailForm = {
  ...sampleForm,
  recipientName: "",
  recipientEmail: "",
  senderName: "",
  position: "",
  subject: "",
  purpose: "",
};

const emailTypes: EmailType[] = [
  "Business Proposal",
  "Meeting Request",
  "Follow-up",
  "Thank You",
  "Job Application",
  "Project Update",
  "Apology",
  "Introduction",
  "Other",
];

const intros: Record<EmailLanguage, Record<EmailType, string>> = {
  English: {
    "Business Proposal": "I would like to share a business proposal.",
    "Meeting Request": "I would like to arrange a meeting.",
    "Follow-up": "I am following up regarding this matter.",
    "Thank You": "I am writing to thank you.",
    "Job Application": "I am writing to express my interest in this opportunity.",
    "Project Update": "I am writing to share the latest project update.",
    Apology: "I would like to offer my sincere apology.",
    Introduction: "I would like to introduce myself.",
    Other: "I am writing regarding this matter.",
  },
  Bangla: {
    "Business Proposal": "একটি ব্যবসায়িক প্রস্তাব জানাতে লিখছি।",
    "Meeting Request": "আমি একটি মিটিং আয়োজনের অনুরোধ জানাচ্ছি।",
    "Follow-up": "বিষয়টি নিয়ে খোঁজ নিতে লিখছি।",
    "Thank You": "আপনাকে ধন্যবাদ জানাতে লিখছি।",
    "Job Application": "এই পদে আমার আগ্রহ জানাতে লিখছি।",
    "Project Update": "প্রকল্পের সর্বশেষ অগ্রগতি জানাতে লিখছি।",
    Apology: "বিষয়টির জন্য আন্তরিকভাবে দুঃখ প্রকাশ করছি।",
    Introduction: "নিজের পরিচয় দিতে লিখছি।",
    Other: "বিষয়টি নিয়ে লিখছি।",
  },
};

const greetings: Record<EmailLanguage, Record<EmailTone, string[]>> = {
  English: {
    Professional: ["Dear", "Hello"],
    Friendly: ["Hi", "Hello"],
    Formal: ["Dear", "Dear"],
    Casual: ["Hi", "Hey"],
  },
  Bangla: {
    Professional: ["প্রিয়", "শুভেচ্ছা"],
    Friendly: ["প্রিয়", "হ্যালো"],
    Formal: ["জনাব/জনাবা", "প্রিয়"],
    Casual: ["হাই", "প্রিয়"],
  },
};

const openers: Record<EmailLanguage, string[]> = {
  English: [
    "I hope this email finds you well.",
    "I hope you are doing well.",
    "I hope your week is going smoothly.",
  ],
  Bangla: [
    "আশা করি আপনি ভালো আছেন।",
    "আশা করি আপনার দিনটি ভালো কাটছে।",
    "আপনার সুস্বাস্থ্য ও সাফল্য কামনা করছি।",
  ],
};

const followUps: Record<EmailLanguage, string[]> = {
  English: [
    "Please let me know if you have any questions or need further information.",
    "I would be happy to provide any additional details you may need.",
    "Please feel free to share your thoughts or any questions.",
  ],
  Bangla: [
    "আপনার কোনো প্রশ্ন থাকলে বা আরও তথ্য প্রয়োজন হলে জানাবেন।",
    "প্রয়োজনে আমি অতিরিক্ত তথ্য দিতে আগ্রহী।",
    "আপনার মতামত বা প্রশ্ন জানাতে দ্বিধা করবেন না।",
  ],
};

const thanks: Record<EmailLanguage, Record<EmailTone, string[]>> = {
  English: {
    Professional: ["Thank you for your time and consideration.", "Thank you for your attention.", "Thank you for your continued support."],
    Friendly: ["Thanks so much for your time.", "Thanks for your help.", "I really appreciate your support."],
    Formal: ["Thank you for your consideration.", "I appreciate your kind attention.", "Thank you for your valued time."],
    Casual: ["Thanks for taking a look.", "Thanks, and talk soon.", "I appreciate it."],
  },
  Bangla: {
    Professional: ["আপনার সময় ও বিবেচনার জন্য ধন্যবাদ।", "আপনার মনোযোগের জন্য ধন্যবাদ।", "আপনার সহযোগিতার জন্য ধন্যবাদ।"],
    Friendly: ["আপনার সময় দেওয়ার জন্য অনেক ধন্যবাদ।", "আপনার সাহায্যের জন্য কৃতজ্ঞ।", "আপনার সহযোগিতা সত্যিই প্রশংসনীয়।"],
    Formal: ["আপনার সদয় বিবেচনার জন্য ধন্যবাদ।", "আপনার মূল্যবান সময়ের জন্য কৃতজ্ঞতা।", "আপনার মনোযোগ কামনা করছি।"],
    Casual: ["সময় দেওয়ার জন্য ধন্যবাদ।", "আবার কথা হবে, ধন্যবাদ।", "আপনার সহযোগিতার জন্য কৃতজ্ঞ।"],
  },
};

const signOffs: Record<EmailLanguage, Record<EmailTone, string>> = {
  English: {
    Professional: "Best regards",
    Friendly: "Warm regards",
    Formal: "Sincerely",
    Casual: "Thanks",
  },
  Bangla: {
    Professional: "শুভেচ্ছান্তে",
    Friendly: "অনেক শুভেচ্ছা",
    Formal: "বিনীত",
    Casual: "ধন্যবাদান্তে",
  },
};

export default function EmailTemplateWorkspace({ tool }: { tool: ToolItem }) {
  const [form, setForm] = useState<EmailForm>(sampleForm);
  const [generated, setGenerated] = useState<GeneratedEmail | null>(() =>
    buildEmail(sampleForm, 0),
  );
  const [variant, setVariant] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const updateForm = <K extends keyof EmailForm>(key: K, value: EmailForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
    setNotice("");
  };

  const generate = (nextVariant: number) => {
    setNotice("");

    if (
      !form.recipientName.trim() ||
      !form.senderName.trim() ||
      !form.subject.trim() ||
      !form.purpose.trim()
    ) {
      setError("Fill in the required fields before generating your email.");
      return;
    }

    if (
      form.recipientEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.recipientEmail.trim())
    ) {
      setError("Enter a valid recipient email address or leave it blank.");
      return;
    }

    setGenerated(buildEmail(form, nextVariant));
    setVariant(nextVariant);
    setError("");
    setNotice("Your email is ready. Edit the details and generate again anytime.");
  };

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(`${label} copied to clipboard.`);
    } catch {
      setNotice("Clipboard access is unavailable. Select and copy the text instead.");
    }
  };

  const downloadEmail = () => {
    if (!generated) return;
    const content = `To: ${form.recipientEmail}\nSubject: ${generated.subject}\n\n${generated.body}`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "email-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const openEmail = () => {
    if (!generated) return;
    const recipient = form.recipientEmail.trim();
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(generated.subject)}&body=${encodeURIComponent(generated.body)}`;
    window.location.href = mailto;
  };

  const clear = () => {
    setForm(emptyForm);
    setGenerated(null);
    setVariant(0);
    setError("");
    setNotice("Form cleared. Add your details to create a new email.");
  };

  const emailText = generated
    ? `Subject: ${generated.subject}\n\n${generated.body}`
    : "";
  const wordCount = generated
    ? generated.body.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <section className="email-writer">
      <div className="email-writer-heading">
        <div className="email-heading-copy">
          <div className="email-app-icon">
            <Mail size={32} />
          </div>
          <div>
            <div className="eyebrow">FREE ONLINE TOOL · {tool.category.toUpperCase()}</div>
            <h1>Email <span>Template Writer</span></h1>
            <p>{tool.description}</p>
          </div>
        </div>
        <div className="email-highlights" aria-label="Tool features">
          <div><Zap size={19} /><b>Instant<br />Generate</b></div>
          <div><ShieldCheck size={20} /><b>No AI<br />or API</b></div>
          <div><Star size={19} /><b>Ready-made<br />Templates</b></div>
        </div>
      </div>

      <div className="email-workspace-grid">
        <section className="email-card email-form-card" aria-labelledby="email-details-heading">
          <div className="email-card-heading">
            <span className="email-card-icon"><Briefcase size={20} /></span>
            <div>
              <h2 id="email-details-heading">Email Details</h2>
              <p>Fill in the information below to create your email.</p>
            </div>
          </div>

          <div className="email-form-grid">
            <label className="email-form-field">
              <span>Email Type <b>*</b></span>
              <select
                className="field email-control"
                value={form.emailType}
                onChange={(event) => updateForm("emailType", event.target.value as EmailType)}
              >
                {emailTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
              <small>Business, job, office, communication and more.</small>
            </label>

            <TextField
              id="recipient-name"
              label="Recipient Name"
              required
              icon={UserRound}
              value={form.recipientName}
              placeholder="e.g. John Smith"
              onChange={(value) => updateForm("recipientName", value)}
            />
            <TextField
              id="recipient-email"
              label="Recipient Email"
              icon={Mail}
              value={form.recipientEmail}
              placeholder="name@example.com"
              type="email"
              onChange={(value) => updateForm("recipientEmail", value)}
            />
            <TextField
              id="sender-name"
              label="Your Name"
              required
              icon={UserRound}
              value={form.senderName}
              placeholder="Your full name"
              onChange={(value) => updateForm("senderName", value)}
            />
            <TextField
              id="sender-position"
              label="Your Position / Company"
              icon={Building2}
              value={form.position}
              placeholder="e.g. Manager, ABC Company"
              onChange={(value) => updateForm("position", value)}
            />
            <TextField
              id="email-subject"
              label="Email Subject"
              required
              icon={Tag}
              value={form.subject}
              placeholder="Add a clear subject"
              onChange={(value) => updateForm("subject", value)}
            />

            <label className="email-form-field email-purpose-field">
              <span>Email Purpose / Details <b>*</b></span>
              <textarea
                className="field email-control email-purpose"
                value={form.purpose}
                onChange={(event) => updateForm("purpose", event.target.value)}
                placeholder="Explain what you want to communicate..."
                rows={3}
              />
            </label>

            <label className="email-form-field">
              <span>Tone</span>
              <select
                className="field email-control"
                value={form.tone}
                onChange={(event) => updateForm("tone", event.target.value as EmailTone)}
              >
                <option>Professional</option>
                <option>Friendly</option>
                <option>Formal</option>
                <option>Casual</option>
              </select>
            </label>

            <div className="email-form-field">
              <span>Email Length</span>
              <div className="email-segmented" role="group" aria-label="Email length">
                {(["Short", "Medium", "Detailed"] as EmailLength[]).map((length) => (
                  <button
                    className={form.length === length ? "selected" : ""}
                    key={length}
                    onClick={() => updateForm("length", length)}
                    type="button"
                  >
                    {length}
                  </button>
                ))}
              </div>
            </div>

            <label className="email-form-field">
              <span>Language</span>
              <select
                className="field email-control"
                value={form.language}
                onChange={(event) => updateForm("language", event.target.value as EmailLanguage)}
              >
                <option>English</option>
                <option>Bangla</option>
              </select>
            </label>

            <div className="email-tip">
              <Sparkles size={18} />
              <span>Uses built-in templates. Your details stay in this browser.</span>
            </div>
          </div>

          {error && <p className="email-message error" role="alert">{error}</p>}
          <button className="email-generate-button" onClick={() => generate(0)} type="button">
            <Sparkles size={19} /> Generate Email <ArrowRight size={19} />
          </button>
        </section>

        <section className="email-card email-result-card" aria-labelledby="email-preview-heading">
          <div className="email-result-heading">
            <CheckCircle2 size={32} />
            <div>
              <h2 id="email-preview-heading">
                {generated ? "Your Email Template Ready!" : "Your email preview"}
              </h2>
              <p>
                {generated
                  ? "Review the draft, then copy, download, or open it in your email app."
                  : "Complete the details and generate your email."}
              </p>
            </div>
            <span className="email-tone-badge"><Smile size={15} /> {form.tone}</span>
          </div>

          <div className="email-preview-sheet">
            {generated ? (
              <>
                <div className="email-subject-preview">
                  <Mail size={16} />
                  <b>Subject:</b>
                  <span>{generated.subject}</span>
                </div>
                <div className="email-body-preview">
                  {generated.body.split("\n\n").map((paragraph, index) => (
                    <p key={`${index}-${paragraph.slice(0, 16)}`}>{paragraph}</p>
                  ))}
                </div>
              </>
            ) : (
              <div className="email-empty-preview">
                <FileText size={38} />
                <p>Your generated email will appear here.</p>
              </div>
            )}
          </div>

          <div className="email-action-row">
            <button
              className="email-action-button copy"
              disabled={!generated}
              onClick={() => void copyText(generated?.subject ?? "", "Subject")}
              type="button"
            >
              <Copy size={16} /> Copy Subject
            </button>
            <button
              className="email-action-button copy"
              disabled={!generated}
              onClick={() => void copyText(emailText, "Email")}
              type="button"
            >
              <Copy size={16} /> Copy Email
            </button>
            <button
              className="email-action-button regenerate"
              disabled={!generated}
              onClick={() => generate((variant + 1) % openers[form.language].length)}
              type="button"
            >
              <RotateCw size={16} /> Regenerate
            </button>
            <button className="email-action-button clear" onClick={clear} type="button">
              <Trash2 size={16} /> Clear
            </button>
          </div>

          <div className="email-result-footer">
            <div><FileText size={20} /><span>Email Length<b>~ {wordCount} words</b></span></div>
            <div><Globe2 size={20} /><span>Language<b>{form.language}</b></span></div>
            <button
              className="email-download-button"
              disabled={!generated}
              onClick={downloadEmail}
              type="button"
            >
              <Download size={21} /><span>Download as<b>TXT</b></span>
            </button>
          </div>

          <button
            className="email-open-button"
            disabled={!generated}
            onClick={openEmail}
            type="button"
          >
            <Send size={17} /> Open in Email <ArrowRight size={17} />
          </button>
          {notice && <p className="email-message" role="status">{notice}</p>}
        </section>
      </div>
    </section>
  );
}

function TextField({
  id,
  label,
  required = false,
  icon: Icon,
  value,
  placeholder,
  type = "text",
  onChange,
}: {
  id: string;
  label: string;
  required?: boolean;
  icon: LucideIcon;
  value: string;
  placeholder: string;
  type?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="email-form-field" htmlFor={id}>
      <span>{label}{required && <> <b>*</b></>}</span>
      <span className="email-input-wrap">
        <Icon size={15} aria-hidden="true" />
        <input
          className="field email-control"
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </span>
    </label>
  );
}

function buildEmail(form: EmailForm, variant: number): GeneratedEmail {
  const index = variant % openers[form.language].length;
  const recipient = form.recipientName.trim() || "there";
  const sender = form.senderName.trim() || "Your Name";
  const purpose = form.purpose.trim() || "[Add the details you want to communicate]";
  const greeting = greetings[form.language][form.tone][index % 2];
  const intro = intros[form.language][form.emailType];
  const opener = openers[form.language][index];
  const followUp = followUps[form.language][index];
  const thankYou = thanks[form.language][form.tone][index];
  const signOff = signOffs[form.language][form.tone];
  const signature = [sender, form.position.trim()].filter(Boolean).join("\n");

  const body =
    form.language === "Bangla"
      ? [
          `${greeting} ${recipient},`,
          ...(form.length === "Short" ? [] : [opener]),
          intro,
          purpose,
          ...(form.length === "Detailed"
            ? ["প্রয়োজনে বিষয়টির আরও বিস্তারিত জানাতে পারি।", followUp]
            : form.length === "Medium"
              ? [followUp]
              : []),
          ...(form.length === "Short" ? [] : [thankYou]),
          `${signOff},\n${signature}`,
        ].join("\n\n")
      : [
          `${greeting} ${recipient},`,
          ...(form.length === "Short" ? [] : [opener]),
          intro,
          purpose,
          ...(form.length === "Detailed"
            ? ["I would be glad to provide more context or discuss the next steps.", followUp]
            : form.length === "Medium"
              ? [followUp]
              : []),
          ...(form.length === "Short" ? [] : [thankYou]),
          `${signOff},\n${signature}`,
        ].join("\n\n");

  return { subject: form.subject.trim() || "Email subject", body };
}

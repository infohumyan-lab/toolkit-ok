"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Crown, Inbox, RefreshCw, Trash2, MailOpen } from "lucide-react";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category">;
type MailMessage = {
  id: string;
  from: string;
  subject: string;
  date: string;
  text: string;
};

const API = "https://api.internal.temp-mail.io/api/v3";

export default function TempMailWorkspace({ tool }: { tool: ToolItem }) {
  const [address, setAddress] = useState("");
  const [token, setToken] = useState("");
  const [proUnlocked, setProUnlocked] = useState(true);
  const [customName, setCustomName] = useState("");
  const [domainMode, setDomainMode] = useState<"premium" | "own">("premium");
  const [premiumDomain, setPremiumDomain] = useState("tanpony.com");
  const [ownDomain, setOwnDomain] = useState("");
  const [inboxes, setInboxes] = useState<string[]>([]);
  const [messages, setMessages] = useState<MailMessage[]>([]);
  const [selected, setSelected] = useState<MailMessage | null>(null);
  const [status, setStatus] = useState("Create an address to start.");
  const [loading, setLoading] = useState(false);
  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const normalizeMessages = (data: unknown): MailMessage[] => {
    const source = typeof data === "object" && data !== null
      ? ((data as { value?: unknown }).value ?? data)
      : data;
    if (!Array.isArray(source)) return [];

    return source.map((item: Record<string, unknown>, index) => {
      const from = item.from as { address?: string; name?: string } | string | undefined;
      const body = item.body_text ?? item.text ?? item.body ?? "";
      return {
        id: String(item.id ?? item._id ?? item.message_id ?? index),
        from: typeof from === "string"
          ? from
          : from?.name && from?.address
            ? `${from.name} <${from.address}>`
            : from?.address ?? "",
        subject: String(item.subject ?? "(No subject)"),
        date: String(item.created_at ?? item.date ?? item.received_at ?? ""),
        text: typeof body === "string" ? body : "",
      };
    });
  };

  const refreshInbox = useCallback(async (email = address, mailboxToken = token) => {
    if (!email || !mailboxToken) return;
    try {
      const response = await fetch(`${API}/email/${encodeURIComponent(email)}/messages`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${mailboxToken}` },
      });
      if (!response.ok) throw new Error("Inbox request failed");
      const inbox = normalizeMessages(await response.json());
      setMessages(inbox);
      setStatus(inbox.length ? `${inbox.length} message${inbox.length === 1 ? "" : "s"} received` : "Inbox is empty");
    } catch {
      setStatus("Could not refresh. The temporary mail service may be temporarily unavailable.");
    }
  }, [address, token]);

  const createMailbox = useCallback(async () => {
    setLoading(true);
    setSelected(null);
    setMessages([]);
    setStatus("Creating a temporary address...");
    try {
      const response = await fetch(`${API}/email/new`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ min_name_length: 10, max_name_length: 10 }),
      });
      if (!response.ok) throw new Error("Mailbox creation failed");
      const mailbox = await response.json() as { email?: string; token?: string };
      if (!mailbox.email || !mailbox.token) throw new Error("Mailbox response was incomplete");
      const generatedEmail = mailbox.email;
      setAddress(generatedEmail);
      setToken(mailbox.token);
      if (proUnlocked) {
        setInboxes(previous => previous.includes(generatedEmail) ? previous : [...previous, generatedEmail].slice(-5));
      }
      setStatus("Address created. Waiting for incoming mail.");
      await refreshInbox(mailbox.email, mailbox.token);
    } catch {
      setStatus("Could not create an address. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [refreshInbox, proUnlocked]);

  useEffect(() => {
    if (!address || !token) return;
    if (pollTimer.current) clearInterval(pollTimer.current);
    pollTimer.current = setInterval(() => void refreshInbox(), 15000);
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
    };
  }, [address, token, refreshInbox]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Address copied to clipboard.");
    } catch {
      setStatus("Could not copy automatically. Select the address and copy it.");
    }
  };

  const deleteMailbox = () => {
    setAddress("");
    setToken("");
    setMessages([]);
    setSelected(null);
    setStatus("Mailbox deleted.");
  };

  return (
    <section className="temp-mail-workspace">
      <div className="eyebrow"><MailOpen size={14}/> FREE DISPOSABLE INBOX · {tool.category.toUpperCase()}</div>
      <div className="temp-mail-heading">
        <div>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
        </div>
        <button className="btn secondary" type="button" onClick={() => void createMailbox()} disabled={loading}>
          <RefreshCw size={15} className={loading ? "spin" : ""}/> New address
        </button>
      </div>

      <div className="temp-mail-tier-grid">
        <div className="temp-mail-tier active">
          <span>FREE</span>
          <b>Random disposable address</b>
          <p>Generate inboxes, refresh and read incoming mail.</p>
        </div>
        <div className="temp-mail-tier premium">
          <span><Crown size={13}/> PRO · {proUnlocked ? "DEMO UNLOCKED" : "PLANNED"}</span>
          <b>Custom Temp Mail address</b>
          <ul>
            <li>Choose a custom email name</li>
            <li>Use a premium or own custom domain</li>
            <li>Longer inbox lifetime and multiple inboxes</li>
            <li>Ad-free premium inbox</li>
          </ul>
          {proUnlocked ? (
            <button className="temp-mail-premium-link" type="button" onClick={() => setProUnlocked(false)}>Lock Pro demo</button>
          ) : (
            <button className="temp-mail-premium-link" type="button" onClick={() => setProUnlocked(true)}>Unlock for testing</button>
          )}
        </div>
      </div>

      {proUnlocked && (
        <div className="temp-mail-pro-controls">
          <div className="temp-mail-pro-heading">
            <div>
              <b>Premium Temp Mail demo</b>
              <p>Test custom naming, domains and multiple inboxes.</p>
            </div>
            <span>{inboxes.length}/5 inboxes</span>
          </div>
          <div className="temp-mail-pro-fields">
            <label>
              <span>Email name</span>
              <input
                className="field"
                value={customName}
                onChange={event => setCustomName(event.target.value.toLowerCase().replace(/[^a-z0-9._-]/g,""))}
                placeholder="yourname"
                maxLength={40}
              />
            </label>
            <label>
              <span>Domain type</span>
              <select className="field" value={domainMode} onChange={event => setDomainMode(event.target.value as "premium" | "own")}>
                <option value="premium">USToolkit premium domain</option>
                <option value="own">Own custom domain</option>
              </select>
            </label>
            {domainMode === "premium" ? (
              <label>
                <span>Premium domain</span>
                <select className="field" value={premiumDomain} onChange={event => setPremiumDomain(event.target.value)}>
                  <option value="tanpony.com">tanpony.com</option>
                  <option value="ustoolkit.com">ustoolkit.com</option>
                </select>
              </label>
            ) : (
              <label>
                <span>Own domain</span>
                <input className="field" value={ownDomain} onChange={event => setOwnDomain(event.target.value)} placeholder="mail.yourdomain.com"/>
              </label>
            )}
          </div>
          {customName && (
            <p className="temp-mail-address-preview">
              Preview address: <strong>{customName}@{domainMode === "premium" ? premiumDomain : (ownDomain || "your-domain.com")}</strong>
            </p>
          )}
          <p className="temp-mail-pro-note">
            Demo preview: custom addresses and own-domain routing are not connected to live mail delivery yet.
          </p>
        </div>
      )}

      <div className="temp-mail-address">
        <div>
          <span>Temporary email address</span>
          <strong>{address || "No address created"}</strong>
        </div>
        {address && (
          <div className="temp-mail-actions">
            <button className="icon-button" type="button" onClick={() => void copyAddress()} aria-label="Copy email address"><Copy size={17}/></button>
            <button className="icon-button danger" type="button" onClick={deleteMailbox} aria-label="Delete mailbox"><Trash2 size={17}/></button>
          </div>
        )}
      </div>

      {!address ? (
        <div className="temp-mail-empty">
          <Inbox size={35}/>
          <h2>Create your disposable inbox</h2>
          <p>Use it for a short registration or verification. Do not use it for important accounts.</p>
          <button className="btn" type="button" onClick={() => void createMailbox()} disabled={loading}>
            <MailOpen size={16}/> Create temporary email
          </button>
        </div>
      ) : (
        <div className="temp-mail-grid">
          <div className="temp-mail-inbox">
            <div className="temp-mail-list-heading">
              <b>Inbox</b>
              <button type="button" onClick={() => void refreshInbox()}><RefreshCw size={13}/> Refresh</button>
            </div>
            {messages.length ? messages.map(message => (
              <button className={`temp-mail-message ${selected?.id === message.id ? "selected" : ""}`} type="button" key={message.id} onClick={() => setSelected(message)}>
                <strong>{message.subject}</strong>
                <span>{message.from}</span>
                <small>{message.date}</small>
              </button>
            )) : (
              <div className="temp-mail-empty compact"><Inbox size={24}/><p>Waiting for incoming mail...</p></div>
            )}
          </div>
          <div className="temp-mail-reader">
            {selected ? (
              <>
                <h2>{selected.subject}</h2>
                <p className="temp-mail-meta">From: {selected.from}<br/>Date: {selected.date}</p>
                <div className="temp-mail-body">{selected.text || "This message has no plain-text content."}</div>
              </>
            ) : (
              <div className="temp-mail-empty compact"><MailOpen size={28}/><p>Select a message to read it.</p></div>
            )}
          </div>
        </div>
      )}
      <p className="temp-mail-status" role="status">{status}</p>
      <div className="ad-slot">ADVERTISEMENT PLACEHOLDER · Add approved AdSense code only after approval</div>
    </section>
  );
}

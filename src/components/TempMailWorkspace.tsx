"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Inbox, RefreshCw, Trash2, MailOpen } from "lucide-react";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category">;
type MailSummary = { id: number; from: string; subject: string; date: string };
type MailMessage = {
  id: number;
  from: string;
  subject: string;
  date: string;
  textBody?: string;
  htmlBody?: string[];
};

const API = "https://www.1secmail.com/api/v1/";
const FALLBACK_DOMAINS = ["1secmail.com", "1secmail.org", "1secmail.net"];

export default function TempMailWorkspace({ tool }: { tool: ToolItem }) {
  const [login, setLogin] = useState("");
  const [domain, setDomain] = useState("");
  const [messages, setMessages] = useState<MailSummary[]>([]);
  const [selected, setSelected] = useState<MailMessage | null>(null);
  const [status, setStatus] = useState("Create an address to start.");
  const [loading, setLoading] = useState(false);
  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const address = login && domain ? `${login}@${domain}` : "";

  const refreshInbox = useCallback(async (name = login, host = domain) => {
    if (!name || !host) return;
    try {
      const response = await fetch(`${API}?action=getMessages&login=${encodeURIComponent(name)}&domain=${encodeURIComponent(host)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Inbox request failed");
      const inbox = await response.json() as MailSummary[];
      setMessages(Array.isArray(inbox) ? inbox : []);
      setStatus(Array.isArray(inbox) && inbox.length ? `${inbox.length} message${inbox.length === 1 ? "" : "s"} received` : "Inbox is empty");
    } catch {
      setStatus("Could not refresh. The temporary mail service may be temporarily unavailable.");
    }
  }, [login, domain]);

  const createMailbox = useCallback(async () => {
    setLoading(true);
    setSelected(null);
    setMessages([]);
    setStatus("Creating a temporary address...");
    try {
      let domains = FALLBACK_DOMAINS;
      try {
        const response = await fetch(`${API}?action=getDomainList`, { cache: "no-store" });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length) domains = data;
        }
      } catch {}
      const bytes = new Uint32Array(5);
      crypto.getRandomValues(bytes);
      const name = `ust${Array.from(bytes, value => value.toString(36)).join("").slice(0, 10)}`;
      const host = domains[Math.floor(Math.random() * domains.length)];
      setLogin(name);
      setDomain(host);
      setStatus("Address created. Waiting for incoming mail.");
      await refreshInbox(name, host);
    } catch {
      setStatus("Could not create an address. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [refreshInbox]);

  useEffect(() => {
    if (!login || !domain) return;
    if (pollTimer.current) clearInterval(pollTimer.current);
    pollTimer.current = setInterval(() => void refreshInbox(), 15000);
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
    };
  }, [login, domain, refreshInbox]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Address copied to clipboard.");
    } catch {
      setStatus("Could not copy automatically. Select the address and copy it.");
    }
  };

  const openMessage = async (message: MailSummary) => {
    if (!login || !domain) return;
    setLoading(true);
    setStatus("Opening message...");
    try {
      const response = await fetch(`${API}?action=readMessage&login=${encodeURIComponent(login)}&domain=${encodeURIComponent(domain)}&id=${message.id}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Message request failed");
      setSelected(await response.json() as MailMessage);
      setStatus("Message loaded.");
    } catch {
      setStatus("Could not open this message.");
    } finally {
      setLoading(false);
    }
  };

  const deleteMailbox = async () => {
    if (!login || !domain) return;
    try {
      await fetch(`${API}?action=deleteMailbox&login=${encodeURIComponent(login)}&domain=${encodeURIComponent(domain)}`, { cache: "no-store" });
    } catch {}
    setLogin("");
    setDomain("");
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

      <div className="temp-mail-address">
        <div>
          <span>Temporary email address</span>
          <strong>{address || "No address created"}</strong>
        </div>
        {address && (
          <div className="temp-mail-actions">
            <button className="icon-button" type="button" onClick={() => void copyAddress()} aria-label="Copy email address"><Copy size={17}/></button>
            <button className="icon-button danger" type="button" onClick={() => void deleteMailbox()} aria-label="Delete mailbox"><Trash2 size={17}/></button>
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
              <button className={`temp-mail-message ${selected?.id === message.id ? "selected" : ""}`} type="button" key={message.id} onClick={() => void openMessage(message)}>
                <strong>{message.subject || "(No subject)"}</strong>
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
                <h2>{selected.subject || "(No subject)"}</h2>
                <p className="temp-mail-meta">From: {selected.from}<br/>Date: {selected.date}</p>
                <div className="temp-mail-body">{selected.textBody || "This message has no plain-text content."}</div>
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

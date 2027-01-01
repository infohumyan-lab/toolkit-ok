"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Files,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { PDFDocument } from "pdf-lib";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function PdfSplitWorkspace({ tool }: { tool: ToolItem }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [range, setRange] = useState("1");
  const [output, setOutput] = useState<Blob | null>(null);
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const selectFile = async (selectedFile?: File) => {
    setMessage("");
    setOutput(null);
    if (!selectedFile) return;
    setFile(null);
    setPageCount(0);
    setRange("1");

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setMessage("Choose a PDF file to continue.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setMessage("The maximum PDF file size is 50 MB.");
      return;
    }

    try {
      const document = await PDFDocument.load(await selectedFile.arrayBuffer());
      setFile(selectedFile);
      setPageCount(document.getPageCount());
      setRange(`1-${document.getPageCount()}`);
    } catch (error) {
      setFile(null);
      setPageCount(0);
      setMessage(
        error instanceof Error
          ? "This PDF could not be opened. Use a valid, unencrypted PDF file."
          : "Could not read this PDF file.",
      );
    }
  };

  const clearFile = () => {
    setFile(null);
    setPageCount(0);
    setRange("1");
    setOutput(null);
    setMessage("");
  };

  const splitPdf = async () => {
    setMessage("");
    setOutput(null);
    if (!file) {
      setMessage("Choose a PDF file before splitting.");
      return;
    }

    const parts = range.split("-").map((part) => Number(part.trim()));
    const firstPage = parts[0];
    const lastPage = parts[1] ?? parts[0];
    if (
      !/^\s*\d+\s*(?:-\s*\d+\s*)?$/.test(range) ||
      !Number.isInteger(firstPage) ||
      !Number.isInteger(lastPage) ||
      firstPage < 1 ||
      lastPage < firstPage ||
      lastPage > pageCount
    ) {
      setMessage(`Enter a page range between 1 and ${pageCount}, like 2-5.`);
      return;
    }

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const destination = await PDFDocument.create();
      const indices = Array.from(
        { length: lastPage - firstPage + 1 },
        (_, index) => firstPage - 1 + index,
      );
      const pages = await destination.copyPages(source, indices);
      pages.forEach((page) => destination.addPage(page));
      setOutput(
        new Blob([await destination.save() as BlobPart], {
          type: "application/pdf",
        }),
      );
      setMessage(
        `Pages ${firstPage}-${lastPage} are ready. Download your split PDF below.`,
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not split this PDF. Try another file.",
      );
    }
  };

  const downloadPdf = () => {
    if (!output) return;
    const [firstPage, lastPage] = range.split("-").map((part) => part.trim());
    const url = URL.createObjectURL(output);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pages-${firstPage}-${lastPage || firstPage}.pdf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="pdf-split-workspace">
      <div className="pdf-split-heading">
        <div className="pdf-split-app-icon">
          <FileText size={34} />
        </div>
        <div className="pdf-split-title">
          <div className="eyebrow">
            <Sparkles size={13} /> FREE ONLINE TOOL · {tool.category.toUpperCase()}
          </div>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
        </div>
        <div className="pdf-split-highlights">
          <div><ArrowDown size={19} /><b>Easy<br />Extract</b></div>
          <div><ShieldCheck size={20} /><b>Files Stay Local</b></div>
          <div><Check size={20} /><b>High Quality</b></div>
        </div>
      </div>

      <div className="pdf-split-grid">
        <section className="pdf-split-card" aria-label="PDF split controls">
          <div className="pdf-split-card-heading">
            <UploadCloud size={23} />
            <div>
              <h2>Upload PDF File</h2>
              <p>Select one PDF file to extract pages from.</p>
            </div>
          </div>

          <label
            className={`pdf-split-dropzone${isDragging ? " is-dragging" : ""}`}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              void selectFile(event.dataTransfer.files[0]);
            }}
          >
            <UploadCloud size={48} />
            <strong>Drag &amp; Drop PDF File Here</strong>
            <span>or</span>
            <span className="pdf-split-choose"><FileText size={17} /> Choose PDF File</span>
            <small>Supports PDF files only&nbsp; | &nbsp;Max file size: 50 MB</small>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={(event) => {
                void selectFile(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
            />
          </label>

          {file ? (
            <>
              <div className="pdf-split-list-heading">
                <span><Files size={18} /> Selected File</span>
                <button type="button" onClick={clearFile}><X size={14} /> Clear</button>
              </div>
              <div className="pdf-split-file">
                <span className="pdf-split-file-icon"><FileText size={21} /></span>
                <div className="pdf-split-file-details">
                  <strong title={file.name}>{file.name}</strong>
                  <small>{(file.size / (1024 * 1024)).toFixed(2)} MB · {pageCount} pages</small>
                </div>
                <button
                  type="button"
                  className="pdf-split-remove"
                  aria-label="Remove selected PDF"
                  onClick={clearFile}
                ><X size={17} /></button>
              </div>

              <label className="pdf-split-range-label" htmlFor="pdf-split-range">
                Pages to extract
              </label>
              <div className="pdf-split-range-control">
                <input
                  id="pdf-split-range"
                  className="field"
                  value={range}
                  onChange={(event) => {
                    setRange(event.target.value);
                    setOutput(null);
                    setMessage("");
                  }}
                  placeholder="e.g. 2-5 or 3"
                  aria-describedby="pdf-split-range-help"
                />
                <span>of {pageCount}</span>
              </div>
              <p className="pdf-split-help" id="pdf-split-range-help">
                Enter a single page (3) or a page range (2-5).
              </p>
            </>
          ) : (
            <div className="pdf-split-empty-list">
              <Files size={19} />
              <span>Your selected PDF will appear here</span>
            </div>
          )}

          <button
            className="pdf-split-action"
            type="button"
            onClick={() => void splitPdf()}
            disabled={!file}
          >
            <Files size={20} /> Split PDF <ChevronRight size={21} />
          </button>
          {message && (
            <p className="pdf-split-message" role="status">{message}</p>
          )}
          {output && (
            <button
              className="pdf-split-download"
              type="button"
              onClick={downloadPdf}
            ><Download size={18} /> Download Split PDF</button>
          )}
        </section>

        <section className="pdf-split-card pdf-split-preview-card" aria-label="PDF preview">
          <div className="pdf-split-preview-heading">
            <div className="pdf-split-success-icon"><Check size={23} /></div>
            <div>
              <h2>{output ? "Split PDF Ready!" : file ? "PDF Preview" : "Ready to Split PDF"}</h2>
              <p>
                {output
                  ? "Your selected pages have been extracted successfully."
                  : file
                    ? `${pageCount} pages available in your document.`
                    : "Your document preview will appear here after upload."}
              </p>
            </div>
            {file && (
              <div className="pdf-split-total-pages">
                <FileText size={20} />
                <span>Total Pages<strong>{pageCount}</strong></span>
              </div>
            )}
          </div>

          <div className="pdf-split-viewer-toolbar">
            <span><FileText size={17} /> {file ? `1 / ${pageCount}` : "PDF Preview"}</span>
            <i />
            <span className="pdf-split-zoom">−&nbsp; 100% &nbsp;+</span>
            <i />
            <span><ChevronLeft size={17} /><ChevronRight size={17} /></span>
          </div>
          <div className="pdf-split-viewer">
            {previewUrl ? (
              <iframe
                src={`${previewUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                title={`Preview of ${file?.name ?? "uploaded PDF"}`}
              />
            ) : (
              <div className="pdf-split-preview-empty">
                <div><FileText size={42} /></div>
                <strong>Your PDF preview</strong>
                <span>Upload a document to preview its pages here.</span>
              </div>
            )}
          </div>
          <div className="pdf-split-preview-footer">
            <span><ShieldCheck size={17} /> Files are processed locally in your browser</span>
            {file && <span><ArrowUp size={16} /> {file.name}</span>}
          </div>
        </section>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FilePlus2,
  FileText,
  Files,
  Printer,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { PDFDocument } from "pdf-lib";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;
type PdfFile = { file: File; pages: number };

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function PdfMergeWorkspace({ tool }: { tool: ToolItem }) {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [previewUrl, setPreviewUrl] = useState("");
  const [output, setOutput] = useState<Blob | null>(null);
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [previewPage, setPreviewPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const previewFrame = useRef<HTMLIFrameElement>(null);

  const totalPages = files.reduce((total, item) => total + item.pages, 0);
  const previewPageCount = output ? totalPages : files[0]?.pages ?? 0;
  const previewFile = output ?? files[0]?.file ?? null;

  useEffect(() => {
    if (!previewFile) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(previewFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [previewFile]);

  const addFiles = async (selectedFiles: File[]) => {
    setMessage("");
    setOutput(null);
    setPreviewPage(1);
    const additions: PdfFile[] = [];
    const errors: string[] = [];

    for (const file of selectedFiles) {
      if (
        file.type !== "application/pdf" &&
        !file.name.toLowerCase().endsWith(".pdf")
      ) {
        errors.push(`${file.name}: choose a PDF file.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: maximum size is 50 MB.`);
        continue;
      }

      try {
        const document = await PDFDocument.load(await file.arrayBuffer());
        const pages = document.getPageCount();
        if (!pages) {
          errors.push(`${file.name}: this PDF has no pages.`);
          continue;
        }
        additions.push({ file, pages });
      } catch {
        errors.push(`${file.name}: could not open this PDF.`);
      }
    }

    if (additions.length) {
      setFiles((current) => {
        const existing = new Set(
          current.map(({ file }) => `${file.name}:${file.size}:${file.lastModified}`),
        );
        return [
          ...current,
          ...additions.filter(
            ({ file }) =>
              !existing.has(`${file.name}:${file.size}:${file.lastModified}`),
          ),
        ];
      });
    }
    setMessage(errors.join(" "));
  };

  const clearFiles = () => {
    setFiles([]);
    setOutput(null);
    setPreviewPage(1);
    setMessage("");
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
    setOutput(null);
    setPreviewPage(1);
    setMessage("");
  };

  const moveFile = (index: number, offset: -1 | 1) => {
    setFiles((current) => {
      const nextIndex = index + offset;
      if (nextIndex < 0 || nextIndex >= current.length) return current;
      const reordered = [...current];
      [reordered[index], reordered[nextIndex]] = [
        reordered[nextIndex],
        reordered[index],
      ];
      return reordered;
    });
    setOutput(null);
    setPreviewPage(1);
    setMessage("");
  };

  const mergePdfs = async () => {
    setMessage("");
    setOutput(null);
    if (files.length < 2) {
      setMessage("Choose at least two PDF files to merge.");
      return;
    }

    try {
      const merged = await PDFDocument.create();
      for (const { file } of files) {
        const source = await PDFDocument.load(await file.arrayBuffer());
        const pages = await merged.copyPages(source, source.getPageIndices());
        pages.forEach((page) => merged.addPage(page));
      }
      setOutput(
        new Blob([await merged.save() as BlobPart], { type: "application/pdf" }),
      );
      setPreviewPage(1);
      setMessage(
        `Merged ${files.length} PDF files successfully. Your PDF is ready to download.`,
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not merge these PDFs. Try valid, unencrypted files.",
      );
    }
  };

  const downloadPdf = () => {
    if (!output) return;
    const url = URL.createObjectURL(output);
    const link = document.createElement("a");
    link.href = url;
    link.download = "merged.pdf";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="pdf-merge-workspace">
      <div className="pdf-split-heading">
        <div className="pdf-split-app-icon">
          <FilePlus2 size={34} />
        </div>
        <div className="pdf-split-title">
          <div className="eyebrow">
            <Sparkles size={13} /> FREE ONLINE TOOL · {tool.category.toUpperCase()}
          </div>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
        </div>
        <div className="pdf-split-highlights">
          <div><ArrowDown size={19} /><b>Fast<br />Merge</b></div>
          <div><ShieldCheck size={20} /><b>Files Stay Local</b></div>
          <div><Check size={20} /><b>High Quality</b></div>
        </div>
      </div>

      <div className="pdf-split-grid">
        <section className="pdf-split-card" aria-label="PDF merge controls">
          <div className="pdf-split-card-heading">
            <UploadCloud size={23} />
            <div>
              <h2>Upload PDF Files</h2>
              <p>Select multiple PDF files or drag and drop them here.</p>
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
              void addFiles(Array.from(event.dataTransfer.files));
            }}
          >
            <UploadCloud size={48} />
            <strong>Drag &amp; Drop PDF Files Here</strong>
            <span>or</span>
            <span className="pdf-split-choose"><Files size={17} /> Choose PDF Files</span>
            <small>Supports PDF files only&nbsp; | &nbsp;Max file size: 50 MB each</small>
            <input
              type="file"
              accept="application/pdf,.pdf"
              multiple
              onChange={(event) => {
                void addFiles(Array.from(event.currentTarget.files ?? []));
                event.currentTarget.value = "";
              }}
            />
          </label>

          <div className="pdf-split-list-heading">
            <span><Files size={18} /> Selected Files <small>(Use arrows to reorder)</small></span>
            {files.length > 0 && (
              <button type="button" onClick={clearFiles}><X size={14} /> Clear All</button>
            )}
          </div>

          {files.length > 0 ? (
            <div className="pdf-merge-file-list">
              {files.map(({ file, pages }, index) => (
                <div className="pdf-merge-file" key={`${file.name}-${file.lastModified}-${index}`}>
                  <span className="pdf-split-file-icon"><FileText size={21} /></span>
                  <div className="pdf-split-file-details">
                    <strong title={file.name}>{file.name}</strong>
                    <small>{(file.size / (1024 * 1024)).toFixed(2)} MB · {pages} pages</small>
                  </div>
                  <div className="pdf-merge-file-controls">
                    <button
                      type="button"
                      aria-label={`Move ${file.name} up`}
                      disabled={index === 0}
                      onClick={() => moveFile(index, -1)}
                    ><ArrowUp size={17} /></button>
                    <button
                      type="button"
                      aria-label={`Move ${file.name} down`}
                      disabled={index === files.length - 1}
                      onClick={() => moveFile(index, 1)}
                    ><ArrowDown size={17} /></button>
                    <button
                      type="button"
                      className="pdf-split-remove"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => removeFile(index)}
                    ><X size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="pdf-split-empty-list">
              <Files size={19} />
              <span>Your selected PDFs will appear here</span>
            </div>
          )}

          <button
            className="pdf-split-action"
            type="button"
            onClick={() => void mergePdfs()}
            disabled={files.length < 2}
          >
            <Files size={20} /> Merge PDF <ChevronRight size={21} />
          </button>
          {message && <p className="pdf-split-message" role="status">{message}</p>}
          {output && (
            <button className="pdf-split-download" type="button" onClick={downloadPdf}>
              <Download size={18} /> Download Merged PDF
            </button>
          )}
        </section>

        <section className="pdf-split-card pdf-split-preview-card" aria-label="Merged PDF preview">
          <div className="pdf-split-preview-heading">
            <div className="pdf-split-success-icon"><Check size={23} /></div>
            <div>
              <h2>{output ? "Merged PDF Ready!" : "Ready to Merge PDFs"}</h2>
              <p>
                {output
                  ? "Your PDF files have been merged successfully."
                  : files.length
                    ? `${files.length} PDF files selected and ready to merge.`
                    : "Your merged PDF preview will appear here."}
              </p>
            </div>
            {files.length > 0 && (
              <div className="pdf-split-total-pages">
                <FileText size={20} />
                <span>Total Pages<strong>{totalPages}</strong></span>
              </div>
            )}
          </div>

          <div className="pdf-split-viewer-toolbar">
            <span><FileText size={17} /> {previewUrl ? `${previewPage} / ${previewPageCount}` : "PDF Preview"}</span>
            <i />
            <span className="pdf-merge-zoom">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= 50}
                onClick={() => setZoom((current) => Math.max(50, current - 10))}
              >−</button>
              {zoom}%
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= 150}
                onClick={() => setZoom((current) => Math.min(150, current + 10))}
              >+</button>
            </span>
            <i />
            <span>
              <button
                type="button"
                aria-label="Previous page"
                disabled={previewPage <= 1}
                onClick={() => setPreviewPage((current) => Math.max(1, current - 1))}
              ><ChevronLeft size={17} /></button>
              <button
                type="button"
                aria-label="Next page"
                disabled={previewPage >= previewPageCount}
                onClick={() => setPreviewPage((current) => Math.min(previewPageCount, current + 1))}
              ><ChevronRight size={17} /></button>
            </span>
          </div>
          <div className="pdf-split-viewer">
            {previewUrl ? (
              <iframe
                ref={previewFrame}
                src={`${previewUrl}#page=${previewPage}&zoom=${zoom}&toolbar=0&navpanes=0&scrollbar=1`}
                title={output ? "Merged PDF preview" : "Selected PDF preview"}
              />
            ) : (
              <div className="pdf-split-preview-empty">
                <div><FileText size={42} /></div>
                <strong>Your merged PDF preview</strong>
                <span>Upload PDF files and merge them to preview the result here.</span>
              </div>
            )}
          </div>
          <div className="pdf-merge-preview-actions">
            <span><ShieldCheck size={17} /> Files are processed locally in your browser</span>
            {output && (
              <div>
                <button type="button" className="pdf-merge-print" onClick={() => previewFrame.current?.contentWindow?.print()}>
                  <Printer size={16} /> Print
                </button>
                <button type="button" className="pdf-split-download" onClick={downloadPdf}>
                  <Download size={16} /> Download PDF
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}

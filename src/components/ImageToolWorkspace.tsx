"use client";

import { useEffect, useState } from "react";
import { Download, Upload, WandSparkles } from "lucide-react";
import type { ToolItem as ToolDefinition } from "@/data/tools";

type ToolItem = Pick<ToolDefinition, "name" | "description" | "category" | "mode">;

const aspectRatios = [
  { value: "original", label: "Original" },
  { value: "1:1", label: "Square (1:1)" },
  { value: "4:3", label: "Landscape (4:3)" },
  { value: "3:2", label: "Photo (3:2)" },
  { value: "16:9", label: "Wide (16:9)" },
  { value: "3:4", label: "Portrait (3:4)" },
  { value: "9:16", label: "Story (9:16)" },
];

export default function ImageToolWorkspace({ tool }: { tool: ToolItem }) {
  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputSize, setOutputSize] = useState("");
  const [message, setMessage] = useState("");
  const [quality, setQuality] = useState(0.75);
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("600");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [cornerRadius, setCornerRadius] = useState(0);

  useEffect(() => {
    if (!file) {
      setSourceUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setSourceUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!outputBlob) {
      setOutputUrl("");
      return;
    }

    const url = URL.createObjectURL(outputBlob);
    setOutputUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [outputBlob]);

  const clearOutput = () => {
    setOutputBlob(null);
    setOutputSize("");
    setMessage("");
  };

  const chooseFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFile(event.target.files?.[0] ?? null);
    event.currentTarget.value = "";
    clearOutput();
  };

  const createPreview = async () => {
    clearOutput();

    if (!file) {
      setMessage("Choose an image before creating a preview.");
      return;
    }

    let targetWidth = 0;
    let targetHeight = 0;
    if (tool.mode === "resize") {
      targetWidth = Number(width);
      targetHeight = Number(height);
      if (
        !Number.isInteger(targetWidth) ||
        !Number.isInteger(targetHeight) ||
        targetWidth < 1 ||
        targetHeight < 1 ||
        targetWidth > 12000 ||
        targetHeight > 12000
      ) {
        setMessage("Enter image dimensions between 1 and 12000 pixels.");
        return;
      }
    }

    try {
      const bitmap = await createImageBitmap(file);
      try {
        let sourceX = 0;
        let sourceY = 0;
        let sourceWidth = bitmap.width;
        let sourceHeight = bitmap.height;

        if (tool.mode === "crop") {
          const [ratioWidth, ratioHeight] =
            aspectRatio === "original"
              ? [bitmap.width, bitmap.height]
              : aspectRatio.split(":").map(Number);
          const targetRatio = ratioWidth / ratioHeight;
          const sourceRatio = bitmap.width / bitmap.height;

          if (sourceRatio > targetRatio) {
            sourceWidth = bitmap.height * targetRatio;
            sourceX = (bitmap.width - sourceWidth) / 2;
          } else {
            sourceHeight = bitmap.width / targetRatio;
            sourceY = (bitmap.height - sourceHeight) / 2;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width =
          tool.mode === "resize"
            ? targetWidth
            : Math.max(1, Math.round(sourceWidth));
        canvas.height =
          tool.mode === "resize"
            ? targetHeight
            : Math.max(1, Math.round(sourceHeight));

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Your browser could not prepare the image preview.");
        }

        const isCrop = tool.mode === "crop";
        const mimeType =
          isCrop ? "image/png" : tool.mode === "webp" ? "image/webp" : "image/jpeg";

        if (mimeType === "image/jpeg") {
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
        }

        if (isCrop && cornerRadius > 0) {
          const radius =
            (Math.min(canvas.width, canvas.height) * cornerRadius) / 100;
          clipRoundedCorners(context, canvas.width, canvas.height, radius);
        }

        context.drawImage(
          bitmap,
          sourceX,
          sourceY,
          sourceWidth,
          sourceHeight,
          0,
          0,
          canvas.width,
          canvas.height,
        );

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (result) => {
              if (result) {
                resolve(result);
              } else {
                reject(new Error("The image preview could not be generated."));
              }
            },
            mimeType,
            mimeType === "image/png" ? undefined : quality,
          );
        });

        setOutputBlob(blob);
        setOutputSize(`${canvas.width} × ${canvas.height} px`);
        setMessage("Preview ready. Check the result below, then download it.");
      } finally {
        bitmap.close();
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not process this image. Try another image file.",
      );
    }
  };

  const downloadImage = () => {
    if (!outputBlob) return;

    const extension =
      outputBlob.type === "image/png"
        ? "png"
        : outputBlob.type === "image/webp"
          ? "webp"
          : "jpg";
    const filename =
      tool.mode === "crop"
        ? "cropped-image"
        : tool.mode === "resize"
          ? "resized-image"
          : tool.mode === "compress"
            ? "compressed-image"
            : "converted-image";
    const url = URL.createObjectURL(outputBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.${extension}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="glass tool-panel">
      <div className="eyebrow">
        <WandSparkles size={14} /> FREE ONLINE TOOL · {tool.category.toUpperCase()}
      </div>
      <h1>{tool.name}</h1>
      <p>{tool.description}</p>

      <label className="label" htmlFor="image-file">
        Choose an image
      </label>
      <label className="field image-upload">
        <Upload size={18} />
        {file ? file.name : "Select an image to preview"}
        <input
          id="image-file"
          type="file"
          accept="image/*"
          onChange={chooseFile}
          className="image-file-input"
        />
      </label>

      {tool.mode === "resize" && (
        <div className="two-col">
          <div>
            <label className="label" htmlFor="resize-width">
              Width (px)
            </label>
            <input
              id="resize-width"
              className="field"
              type="number"
              min="1"
              max="12000"
              value={width}
              onChange={(event) => {
                setWidth(event.target.value);
                clearOutput();
              }}
            />
          </div>
          <div>
            <label className="label" htmlFor="resize-height">
              Height (px)
            </label>
            <input
              id="resize-height"
              className="field"
              type="number"
              min="1"
              max="12000"
              value={height}
              onChange={(event) => {
                setHeight(event.target.value);
                clearOutput();
              }}
            />
          </div>
        </div>
      )}

      {tool.mode === "crop" && (
        <>
          <label className="label" htmlFor="crop-aspect">
            Aspect ratio
          </label>
          <select
            id="crop-aspect"
            className="field"
            value={aspectRatio}
            onChange={(event) => {
              setAspectRatio(event.target.value);
              clearOutput();
            }}
          >
            {aspectRatios.map((ratio) => (
              <option key={ratio.value} value={ratio.value}>
                {ratio.label}
              </option>
            ))}
          </select>
          <label className="label" htmlFor="crop-corners">
            Rounded corners: {cornerRadius}%
          </label>
          <input
            id="crop-corners"
            type="range"
            min="0"
            max="50"
            step="1"
            value={cornerRadius}
            onChange={(event) => {
              setCornerRadius(Number(event.target.value));
              clearOutput();
            }}
            className="image-quality"
          />
          <p className="muted image-help">
            The crop is centered. Rounded corners are transparent in the PNG.
          </p>
        </>
      )}

      {(tool.mode === "compress" ||
        tool.mode === "resize" ||
        tool.mode === "webp") && (
        <>
          <label className="label" htmlFor="image-quality">
            Output quality: {Math.round(quality * 100)}%
          </label>
          <input
            id="image-quality"
            type="range"
            min="0.3"
            max="0.95"
            step="0.05"
            value={quality}
            onChange={(event) => {
              setQuality(Number(event.target.value));
              clearOutput();
            }}
            className="image-quality"
          />
        </>
      )}

      <button
        className="btn"
        style={{ marginTop: 20 }}
        onClick={() => void createPreview()}
        disabled={!file}
      >
        <WandSparkles size={16} /> Preview image
      </button>

      {file && sourceUrl && (
        <div className="image-preview-grid">
          <div>
            <label className="label">Original image</label>
            <div className="image-preview-frame">
              <img src={sourceUrl} alt={`Original ${file.name}`} />
            </div>
            <p className="muted image-help">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>

          {outputBlob && outputUrl && (
            <div>
              <label className="label">Processed preview</label>
              <div className="image-preview-frame">
                <img src={outputUrl} alt={`${tool.name} preview`} />
              </div>
              <p className="muted image-help">
                {outputSize} · {(outputBlob.size / 1024).toFixed(1)} KB
              </p>
              <button className="btn secondary" onClick={downloadImage}>
                <Download size={15} /> Download image
              </button>
            </div>
          )}
        </div>
      )}

      {message && (
        <p className="muted image-status" role="status">
          {message}
        </p>
      )}
      <div className="ad-slot" style={{ marginTop: 30 }}>
        ADVERTISEMENT PLACEHOLDER · Add approved AdSense code only after approval
      </div>
    </section>
  );
}

function clipRoundedCorners(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(radius, 0);
  context.lineTo(width - radius, 0);
  context.quadraticCurveTo(width, 0, width, radius);
  context.lineTo(width, height - radius);
  context.quadraticCurveTo(width, height, width - radius, height);
  context.lineTo(radius, height);
  context.quadraticCurveTo(0, height, 0, height - radius);
  context.lineTo(0, radius);
  context.quadraticCurveTo(0, 0, radius, 0);
  context.closePath();
  context.clip();
}

import React from "react";

type DiffChunk = { text: string; deleted?: boolean; inserted?: boolean };

type TextAreaProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  showDiff?: boolean;
  diffChunks?: DiffChunk[];
  diffMode?: "A" | "B";
};

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  placeholder,
  value,
  onChange,
  rows = 8,
  showDiff = false,
  diffChunks = [],
  diffMode = "A",
}) => {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      {showDiff && diffChunks.length > 0 ? (
        <div className="diff-textarea">
          {diffChunks.map((chunk, index) => (
            <span
              key={index}
              className={
                diffMode === "A"
                  ? chunk.deleted
                    ? "diff-deleted"
                    : ""
                  : chunk.inserted
                  ? "diff-inserted"
                  : ""
              }
            >
              {chunk.text}
            </span>
          ))}
        </div>
      ) : (
        <textarea
          className="field-textarea"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
        />
      )}
    </div>
  );
};

export default TextArea;

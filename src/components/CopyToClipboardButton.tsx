import { useState } from "react";

const CopyToClipboardButton = ({ text, disabled }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2s
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <button
      onClick={handleCopy}
      disabled={disabled}
      className="cursor-pointer disabled:cursor-no-drop py-2 px-4 text-center font-bold text-stone-600 bg-slate-200 rounded-md border border-stone-700 shadow-md transition hover:bg-white"
    >
      {copied ? "Copied!" : "Copy game code"}
    </button>
  );
};

export default CopyToClipboardButton;

import { useState } from "react";
import { toast } from "react-toastify";

const useCopyToClipboard = (text: string) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Copied!");
      //   setTimeout(() => setCopied(false), 2000); // Reset after 2s
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  handleCopy();
};

export default useCopyToClipboard;

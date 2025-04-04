import { toast } from "sonner";
import { ONE_HOUR_IN_SECONDS, RAMDOM_USERNAMES } from "./constants";

// Function to extract the error message from a JSONRPC error object
export const extractErrorMessageFromJSONRPCError = (errorStr: string) => {
  try {
    // Parse the JSON string into an object
    const errorObj = JSON.parse(errorStr);

    // Access the execution error message
    const executionError = errorObj?.baseError?.data?.execution_error;
    if (!executionError) return null;

    // Extract the message inside single quotes using regex
    const match = executionError.match(/'(.*?)'/);
    return match ? match[1] : null;
  } catch (e) {
    return null;
  }
};

export function truncateAddress(address: string, length: number = 4): string {
  if (!address || address.length < 10) return address;

  const prefix = address.slice(0, 2 + length);
  const suffix = address.slice(-length);
  return `${prefix}...${suffix}`;
}

export function getRandomUsername(): string {
  const randomIndex = Math.floor(Math.random() * RAMDOM_USERNAMES.length);
  return RAMDOM_USERNAMES[randomIndex];
}

export async function delay(ms: number) {
  if (!ms) return;
  return await new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatTime(seconds: number) {
  if (seconds > ONE_HOUR_IN_SECONDS) {
    throw new Error(`Seconds cannot exceed ${ONE_HOUR_IN_SECONDS}`);
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function getEmittedEventModel(data: any) {
  return data?.eventMessageUpdated?.models["0"]?.__typename?.split("_")[2];
}

export function getEmittedEventKeys(data: any) {
  return data?.eventMessageUpdated?.keys;
}

export function getModelFromModelMapping(modelMapping: any) {
  return modelMapping?.split("-")[1];
}

export async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copied!");
  } catch (error) {
    console.error("Failed to copy:", error);
  }
}

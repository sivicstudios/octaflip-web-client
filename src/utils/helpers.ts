import { toast } from "sonner";
import {
  ONE_HOUR_IN_SECONDS,
  RAMDOM_USERNAMES,
  TRANSACTION_EXECUTION_ERROR,
} from "./constants";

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

export function parseError(error: any) {
  if (!error) return "Unknown error";

  if (error?.execution_status == "REVERTED" && error?.revert_reason) {
    let errorMessage: string;
    for (const [key, value] of Object.entries(TRANSACTION_EXECUTION_ERROR)) {
      if (error.revert_reason.includes(key)) {
        errorMessage = value;
        break;
      }
    }

    if (errorMessage) return errorMessage;
  }

  if (error?.baseError?.message !== "Transaction execution error") {
    console.log(error);
    return;
  }

  let errorMessage: string;
  for (const [key, value] of Object.entries(TRANSACTION_EXECUTION_ERROR)) {
    if (error.baseError.data.execution_error.includes(key)) {
      errorMessage = value;
      break;
    }
  }

  if (errorMessage) return errorMessage;

  return error?.message;
}

export function rankPlayersByScore(players) {
  return players
    .map((player) => ({
      ...player,
      score:
        player.number_of_games_won * 3 +
        Math.floor(player.number_of_tiles_claimed / 10),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score; // Primary: score (desc)
      } else if (b.number_of_tiles_claimed !== a.number_of_tiles_claimed) {
        return b.number_of_tiles_claimed - a.number_of_tiles_claimed;
      } else {
        return a.birthed_at - b.birthed_at; // Secondary: earlier birthed_at wins (asc)
      }
    });
}

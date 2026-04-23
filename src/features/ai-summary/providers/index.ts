import { localProvider } from "./local.provider";
import { remoteProvider } from "./remote.provider";
import type { AiSummaryProvider } from "./types";

export function selectProvider(): AiSummaryProvider {
  const flag = process.env.NEXT_PUBLIC_AI_PROVIDER;
  return flag === "remote" ? remoteProvider : localProvider;
}

export type { AiSummaryProvider };

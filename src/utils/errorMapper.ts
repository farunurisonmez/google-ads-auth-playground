import { HttpError } from "../lib/HttpClient";
import type { MessageTranslations } from "../types/i18n";

export interface ErrorMapperDeps {
  format(template: string, variables: Record<string, string | number>): string;
}

export function resolveLocalizedError(
  error: unknown,
  messages: MessageTranslations,
  deps: ErrorMapperDeps,
): string {
  if (error instanceof HttpError) {
    return error.message || messages.errorUnknown;
  }

  if (error instanceof Error) {
    const message = error.message;

    if (message.includes("Google Identity Services script is not available")) {
      return messages.errorOauthScriptUnavailable;
    }
    if (message.includes("OAuth access token could not be received")) {
      return messages.errorOauthTokenMissing;
    }
    if (message.includes("OAuth popup flow failed")) {
      return messages.errorOauthPopupFailed;
    }
    if (message.startsWith("OAuth error:")) {
      return deps.format(messages.errorOauthWithReason, {
        reason: message.replace("OAuth error:", "").trim(),
      });
    }
    if (message.startsWith("OAuth revoke error:")) {
      return deps.format(messages.errorOauthWithReason, {
        reason: message.replace("OAuth revoke error:", "").trim(),
      });
    }

    return message || messages.errorUnknown;
  }

  return messages.errorUnknown;
}

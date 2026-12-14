export function getSiteOrigin() {
  const apiUrl = import.meta.env.VITE_API_URL || "";
  return apiUrl.replace(/\/api\/?$/i, "").replace(/\/+$/, "");
}

export function resolveMediaUrl(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const origin = getSiteOrigin();
  const cleanPath = trimmed.replace(/^\/+/, "");
  return origin ? `${origin}/${cleanPath}` : `/${cleanPath}`;
}

export function parseAttachments(attachmentValue) {
  if (!attachmentValue) {
    return [];
  }

  try {
    const parsed =
      typeof attachmentValue === "string"
        ? JSON.parse(attachmentValue)
        : attachmentValue;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((path) => resolveMediaUrl(path)).filter(Boolean);
  } catch {
    return [];
  }
}

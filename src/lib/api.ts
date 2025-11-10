import { useAuthStore } from "@/store/authStore";

type SerializableBody = Record<string, unknown> | Array<unknown>;

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: SerializableBody | BodyInit | null;
  auth?: boolean;
};

export async function api<T = unknown>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API no configurado");
  }

  const { body, headers, auth = true, ...rest } = options;
  const token = auth ? useAuthStore.getState().token : undefined;

  const requestHeaders = new Headers(headers);

  const shouldSerializeBody =
    body !== undefined &&
    body !== null &&
    typeof body === "object" &&
    !(body instanceof FormData) &&
    !(body instanceof Blob) &&
    !(body instanceof ArrayBuffer) &&
    !ArrayBuffer.isView(body) &&
    !(body instanceof URLSearchParams);

  let resolvedBody: BodyInit | undefined;

  if (body === undefined || body === null) {
    resolvedBody = undefined;
  } else if (shouldSerializeBody) {
    resolvedBody = JSON.stringify(body);
    if (!requestHeaders.has("Content-Type")) {
      requestHeaders.set("Content-Type", "application/json");
    }
  } else {
    resolvedBody = body as BodyInit;
  }

  if (auth && token && !requestHeaders.has("Authorization")) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${baseUrl}${path}`, {
    cache: rest.cache ?? "no-store",
    ...rest,
    headers: requestHeaders,
    body: resolvedBody,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const rawPayload = await response.text();

  if (!response.ok) {
    throw new Error(rawPayload || `Request failed with ${response.status}`);
  }

  if (!rawPayload) {
    return undefined as T;
  }

  const isJson = contentType.includes("application/json");
  return (isJson ? JSON.parse(rawPayload) : rawPayload) as T;
}

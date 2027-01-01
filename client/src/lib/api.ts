// Small wrapper for API calls. The login cookie is sent with every request.

export type ApiErrorShape = {
  status: number;
  code?: string;
  field?: string;
  fields?: Record<string, string>;
  message: string;
};

export class ApiError extends Error {
  status: number;
  code?: string;
  field?: string;
  fields?: Record<string, string>;

  constructor(shape: ApiErrorShape) {
    super(shape.message);
    this.name = "ApiError";
    this.status = shape.status;
    this.code = shape.code;
    this.field = shape.field;
    this.fields = shape.fields;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(path, {
      method: options.method ?? (options.body === undefined ? "GET" : "POST"),
      credentials: "include",
      headers: options.body === undefined ? undefined : { "Content-Type": "application/json" },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError({
      status: 0,
      code: "NETWORK",
      message: "Cannot reach the server. Check that the backend is running.",
    });
  }

  // 204 No Content (for example logout) has no body.
  if (response.status === 204) {
    return undefined as T;
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // Not JSON. Handled below.
  }

  if (!response.ok) {
    const body = (data ?? {}) as {
      error?: string;
      code?: string;
      field?: string;
      fields?: Record<string, string>;
    };
    throw new ApiError({
      status: response.status,
      code: body.code,
      field: body.field,
      fields: body.fields,
      message: body.error ?? `Request failed (${response.status})`,
    });
  }

  return data as T;
}

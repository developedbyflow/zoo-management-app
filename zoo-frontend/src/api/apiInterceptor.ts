import { BASE_URLS } from "./apiConstants";

class ApiInterceptor {
  token: string | null = null;

  setAuthToken(token: string | null) {
    this.token = token;
  }

  async request<T>(
    service: keyof typeof BASE_URLS,
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const baseUrl = BASE_URLS[service] || "";
    const fullUrl = `${baseUrl}${path}`;

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
      ...options.headers,
    };

    // Don't set Content-Type for FormData
    if (options.body instanceof FormData) {
      const headersObj = headers as Record<string, string>;
      delete headersObj["Content-Type"];
    }

    try {
      const response = await fetch(fullUrl, {
        ...options,
        headers,
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.setAuthToken(null);
          const isReadOperation = options.method === "GET" || !options.method;
          if (!isReadOperation) {
            window.location.href = "/login";
          }
        }

        const errorData = await response.json().catch(() => ({ message: "Unknown error" }));
        const errorMessage =
          errorData.message ||
          `API error: ${response.status} ${response.statusText}`;
        throw new Error(errorMessage);
      }

      // Check if this is a file download request
      const acceptHeader = (options.headers as Record<string, string>)?.Accept;
      const contentType = response.headers.get("content-type");

      // Handle file downloads (CSV, XML, DOC)
      if (
        acceptHeader?.includes("text/csv") ||
        acceptHeader?.includes("application/xml") ||
        acceptHeader?.includes("application/vnd.openxmlformats") ||
        acceptHeader?.includes("application/octet-stream") ||
        contentType?.includes("application/octet-stream")
      ) {
        return response.blob() as Promise<T>;
      }

      // Handle JSON export (convert to blob for download)
      if (acceptHeader?.includes("application/json") && path.includes("/export/")) {
        return response.blob() as Promise<T>;
      }

      // Handle regular JSON responses
      if (contentType?.includes("application/json")) {
        return response.json();
      }

      // Handle text responses
      if (contentType?.includes("text/")) {
        return response.text() as Promise<T>;
      }

      // Empty responses (DELETE)
      return null as T;
    } catch (error) {
      if (
        error instanceof TypeError &&
        error.message.includes("Failed to fetch")
      ) {
        throw new Error(
          "Unable to connect to the server. Please check your internet connection."
        );
      }
      throw error;
    }
  }

  get<T>(service: keyof typeof BASE_URLS, path: string) {
    return this.request<T>(service, path, { method: "GET" });
  }

  post<T>(service: keyof typeof BASE_URLS, path: string, body: object | FormData) {
    return this.request<T>(service, path, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  put<T>(service: keyof typeof BASE_URLS, path: string, body: object | FormData) {
    return this.request<T>(service, path, {
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  delete<T>(service: keyof typeof BASE_URLS, path: string) {
    return this.request<T>(service, path, { method: "DELETE" });
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  async downloadFile(
    service: keyof typeof BASE_URLS,
    path: string,
    mimeType: string
  ): Promise<Blob> {
    return this.request<Blob>(service, path, {
      method: "GET",
      headers: {
        Accept: mimeType,
      },
    });
  }
}

export const apiInterceptor = new ApiInterceptor();

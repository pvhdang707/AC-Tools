const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const REQUET_TIMEOUT = 10000; //10s

//JWTtoken
const TOKEN_KEY = "token";
function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
function setToken(token: string): void {
  return localStorage.setItem(TOKEN_KEY, token);
}
function removeToken(): void {
  return localStorage.removeItem(TOKEN_KEY);
}

// request function
interface RequestOptions extends RequestInit {
  requireAuth?: boolean;
  isFormData?: boolean;
  timeout?: number;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T | null | undefined | any> {
  const {
    requireAuth = true,
    isFormData = false,
    timeout = REQUET_TIMEOUT,
    headers = {},
    ...restOptions
  } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  const requestHeaders: HeadersInit = {};

  if (requireAuth) {
    const token = getToken();
    if (token) {
      requestHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  if (!isFormData) {
    requestHeaders["Content-Type"] = "application/json";
  }

  // merge requestHeaders wwith headers in options
  Object.assign(requestHeaders, headers);

  // handle
  try {
    const response = await fetch(url, {
      ...restOptions,
      headers: requestHeaders,
    });

    //handle response
    if (!response.ok) {
      // redirect to connectwallet page if user is not authenticated
      if (response.status === 401) {
        removeToken();
        window.location.href = "/connectwallet";
        throw new Error("Unauthorized");
      }

      // handle error
      let errorMessage = "An error occurred";
      if (isJsonResponse(response)) {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } else {
        errorMessage = await response.text();
      }
      throw new Error(errorMessage);
    }

    if (response.status === 204) {
      return null;
    }

    if (isJsonResponse(response)) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (error) {
    console.error(error);
    throw new Error(
      `${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

function isJsonResponse(response: Response) {
  const contentType = response.headers.get("content-type");
  return contentType && contentType.includes("application/json");
}

//GET
export async function get<T>(
  endpoint: string,
  options?: Omit<RequestOptions, "method" | "body">
): Promise<T | null | undefined | any> {
  return request<T>(endpoint, {
    ...options,
    method: "GET",
  });
}

//POST
export async function post<T>(
  endpoint: string,
  data?: unknown,
  options?: Omit<RequestOptions, "method" | "body">
): Promise<T | null | undefined | any> {
  return request<T>(endpoint, {
    ...options,
    method: "POST",
    body: data instanceof FormData ? data : JSON.stringify(data),
    isFormData: data instanceof FormData,
  });
}

//PUT
export async function put<T>(
  endpoint: string,
  data?: unknown,
  options?: Omit<RequestOptions, "method" | "body">
): Promise<T | null | undefined | any> {
  return request<T>(endpoint, {
    ...options,
    method: "PUT",
    body: data instanceof FormData ? data : JSON.stringify(data),
    isFormData: data instanceof FormData,
  });
}

//DELETE
export async function del<T>(
  endpoint: string,
  options?: Omit<RequestOptions, "method" | "body">
): Promise<T | null | undefined | any> {
  return request<T>(endpoint, {
    ...options,
    method: "DELETE",
  });
}

export const api = {
  get,
  post,
  put,
  del,
  getToken,
  setToken,
  removeToken,
};

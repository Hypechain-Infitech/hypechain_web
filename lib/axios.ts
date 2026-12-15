import axios from "axios";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8002";

/**
 * Create axios instance with default configuration
 */
export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    // pass hearder with interceptor
    Accept: "application/json",
    // "Content-Type": "application/json",
  },
  timeout: 10000,
  //   withCredentials: true,
});

// ── Request interceptor: attach Bearer token from store
api.interceptors.request.use(
  (config) => {
    // config how header request are passed
    return config;
  },
  (error) => {
    // erro given during the passing
    return Promise.reject(error);
  },
);

// ── Response interceptor: handle expired / invalid access
api.interceptors.response.use(
  (response) => {
    // you can detect the HTTP status and handle the error centrally
    return response;
  },
  (error) => {
    const status = error.response?.status;

    switch (status) {
      case 400:
        //Show validation or request error
        // toast.error(apiMessage || "Bad request. Please check your input.");
        break;

      case 401:
        // Handle expired authentication and refresh
        break;

      case 403:
        // Show access denied
        break;

      case 404:
        // Show resource not found
        break;

      case 408:
        // Request timeout - Offer retry
        break;

      case 409:
        // Conflict	Explain the conflict
        break;

      case 422:
        // Unprocessable entity -	Show validation errors
        break;

      case 429:
        // Show rate limit warning
        break;

      case 500:
        // 	Internal server error -	Show general server error
        break;

      case 502:
        // Bad gateway - Show temporary service error
        break;

      case 503:
        // Show service unavailable
        break;

      case 504:
        // Gateway timeout	Offer safe retry
        break;

      default:
        // Handle unexpected API errors
        if (error.code === "ECONNABORTED") {
          // software caused connection abort
        } else if (error.code === "ERR_NETWORK" || !error.response) {
          // HTTP request failed
          if (typeof window !== "undefined") {
            window.location.assign("/errors/network");
          }
        } else {
          // An unexpected error occurred.
        }
        break;
    }

    return Promise.reject(error);
  },
);

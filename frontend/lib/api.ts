"use client";

import { getAccessToken, getRefreshToken, setAuthTokens, clearAuth } from "./auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

async function refreshTokenIfNeeded() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error("No refresh token");

  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });

  if (!res.ok) {
    clearAuth();
    throw new Error("Unable to refresh token");
  }

  const data = await res.json();
  setAuthTokens(data.accessToken, data.refreshToken);
  return data.accessToken as string;
}

export async function apiFetch(
  path: string,
  options: RequestInit = {},
  useAuth = true
) {
  let token = getAccessToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (useAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (res.status === 401 && useAuth) {
    // Try refresh once
    try {
      token = await refreshTokenIfNeeded();
      const retryHeaders: HeadersInit = {
        ...headers,
        Authorization: `Bearer ${token}`
      };
      const retryRes = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: retryHeaders
      });
      return retryRes;
    } catch {
      throw new Error("Unauthorized");
    }
  }

  return res;
}

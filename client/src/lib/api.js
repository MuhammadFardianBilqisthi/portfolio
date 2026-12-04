export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export class ApiError extends Error {
  constructor(message, status, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

// Pembungkus fetch: mengembalikan isi "data" dari respons, atau melempar ApiError
export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Unable to connect to the server. Please check your internet connection.', 0);
  }

  if (response.status === 204) return null;

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      payload?.error?.message || `Something went wrong (HTTP ${response.status}), please try again later.`,
      response.status,
      payload?.error?.details
    );
  }
  return payload.data;
}

// Ubah details dari server menjadi { namaField: pesan } untuk ditampilkan di form
export function fieldErrors(error) {
  return Object.fromEntries((error.details || []).map((detail) => [detail.field, detail.message]));
}

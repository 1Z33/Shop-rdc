"use client";

export type SectorRequestStatus = "Nouvelle" | "Acceptée" | "En cours" | "Terminée" | "Refusée";
export type SectorRequest = {
  id: string;
  createdAt: string;
  sector: string;
  offerId: string;
  offerTitle: string;
  price: number;
  requestType: string;
  customer: { name: string; phone: string; city: string; preferredDate: string; details: string };
  status: SectorRequestStatus;
};

const KEY = "shop-rdc-sector-requests";
const EVENT = "shop-rdc-sector-requests-updated";

export function readSectorRequests(): SectorRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
export function saveSectorRequest(request: SectorRequest) {
  localStorage.setItem(KEY, JSON.stringify([request, ...readSectorRequests()]));
  window.dispatchEvent(new Event(EVENT));
}
export function updateSectorRequest(id: string, status: SectorRequestStatus) {
  const next = readSectorRequests().map((request) => request.id === id ? { ...request, status } : request);
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}
export const sectorRequestEvent = EVENT;

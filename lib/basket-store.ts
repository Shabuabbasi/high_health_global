"use client";

import { useSyncExternalStore } from "react";

export type BasketItem = {
  sku: string;
  slug: string;
  title: string;
  department: string; // slug
  quantity: number;
  notes: string;
};

export type BasketState = {
  items: BasketItem[];
  drawerOpen: boolean;
  hydrated: boolean;
};

const STORAGE_KEY = "hhg.rfq.basket.v1";
const MAX_QTY = 1_000_000;

const EMPTY: BasketState = { items: [], drawerOpen: false, hydrated: false };
let state: BasketState = EMPTY;
const listeners = new Set<() => void>();
let started = false;

function emit() {
  for (const l of listeners) l();
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  } catch {
    /* storage unavailable (private mode / quota); basket stays in memory */
  }
}

function parse(raw: string | null): BasketItem[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (i) =>
          i &&
          typeof i.sku === "string" &&
          typeof i.title === "string" &&
          typeof i.slug === "string",
      )
      .map((i) => ({
        sku: i.sku,
        slug: i.slug,
        title: i.title,
        department: typeof i.department === "string" ? i.department : "",
        quantity: clampQty(Number(i.quantity)),
        notes: typeof i.notes === "string" ? i.notes.slice(0, 500) : "",
      }))
      .slice(0, 100);
  } catch {
    return [];
  }
}

function clampQty(n: number) {
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(Math.floor(n), MAX_QTY);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  state = {
    ...state,
    hydrated: true,
    items: parse(localStorage.getItem(STORAGE_KEY)),
  };
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      state = { ...state, items: parse(e.newValue) };
      emit();
    }
  });
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Defer so React finishes hydration before we publish stored data.
  queueMicrotask(start);
  return () => {
    listeners.delete(listener);
  };
}

function set(next: Partial<BasketState>, save = false) {
  state = { ...state, ...next };
  if (save) persist();
  emit();
}

export const basket = {
  add(item: Omit<BasketItem, "quantity" | "notes">, quantity = 1) {
    start();
    const existing = state.items.find((i) => i.sku === item.sku);
    const items = existing
      ? state.items.map((i) =>
          i.sku === item.sku
            ? { ...i, quantity: clampQty(i.quantity + quantity) }
            : i,
        )
      : [...state.items, { ...item, quantity: clampQty(quantity), notes: "" }];
    set({ items }, true);
  },
  setQuantity(sku: string, quantity: number) {
    set(
      {
        items: state.items.map((i) =>
          i.sku === sku ? { ...i, quantity: clampQty(quantity) } : i,
        ),
      },
      true,
    );
  },
  setNotes(sku: string, notes: string) {
    set(
      {
        items: state.items.map((i) =>
          i.sku === sku ? { ...i, notes: notes.slice(0, 500) } : i,
        ),
      },
      true,
    );
  },
  remove(sku: string) {
    set({ items: state.items.filter((i) => i.sku !== sku) }, true);
  },
  clear() {
    set({ items: [] }, true);
  },
  openDrawer() {
    set({ drawerOpen: true });
  },
  closeDrawer() {
    set({ drawerOpen: false });
  },
};

export function useBasket(): BasketState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );
}

export function useBasketCount() {
  const { items } = useBasket();
  return items.length;
}

"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Check, Minus, Plus } from "lucide-react";
import { basket, useBasket } from "@/lib/basket-store";
import { buttonClass } from "@/components/ui/button";
import { duration, ease, spring } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

type ProductRef = {
  sku: string;
  slug: string;
  title: string;
  department: string;
};

export function AddToRfqButton({
  product,
  size = "sm",
  quantity = 1,
  className,
  full,
}: {
  product: ProductRef;
  size?: "sm" | "md" | "lg";
  quantity?: number;
  className?: string;
  full?: boolean;
}) {
  const { items } = useBasket();
  const inBasket = items.some((i) => i.sku === product.sku);

  return (
    <button
      type="button"
      onClick={() => basket.add(product, quantity)}
      aria-label={
        inBasket
          ? `${product.title} is in your RFQ basket. Add another`
          : `Add ${product.title} to RFQ basket`
      }
      className={cn(
        buttonClass(inBasket ? "outline" : "primary", size),
        full && "w-full",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={inBasket ? "in" : "out"}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: duration.micro, ease: ease.out }}
        >
          {inBasket ? (
            <>
              <Check className="h-4 w-4 text-teal-700" aria-hidden="true" />
              In RFQ basket
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add to RFQ
            </>
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}

/** Quantity selector + Add to RFQ for the product detail page. */
export function ProductRfqPanel({ product }: { product: ProductRef }) {
  const [qty, setQty] = useState(1);
  const { items } = useBasket();
  const inBasket = items.some((i) => i.sku === product.sku);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label
            htmlFor="pdp-qty"
            className="mb-1.5 block text-sm font-semibold text-navy"
          >
            Quantity (pieces)
          </label>
          <div className="flex h-11 items-stretch overflow-hidden rounded-md border border-line bg-white">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-3 text-navy transition-colors hover:bg-surface"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="pdp-qty"
              type="number"
              inputMode="numeric"
              min={1}
              max={1000000}
              value={qty}
              onChange={(e) => {
                const n = parseInt(e.target.value, 10);
                setQty(Number.isFinite(n) && n > 0 ? Math.min(n, 1_000_000) : 1);
              }}
              className="field-focus w-20 border-x border-line text-center text-[0.9375rem] font-semibold tabular-nums outline-none focus:bg-teal-50"
            />
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(1_000_000, q + 1))}
              className="px-3 text-navy transition-colors hover:bg-surface"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => basket.add(product, qty)}
          className={buttonClass("primary", "lg")}
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
          {inBasket ? "Add more to RFQ basket" : "Add to RFQ basket"}
        </button>
      </div>
      <p aria-live="polite" className="min-h-5 text-sm text-teal-700">
        <AnimatePresence>
          {inBasket ? (
            <m.span
              key="in-basket"
              className="inline-flex items-center"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ ...spring.pop }}
            >
              <Check className="mr-1 inline h-4 w-4" aria-hidden="true" />
              In your RFQ basket.{" "}
              <button
                type="button"
                onClick={() => basket.openDrawer()}
                className="ml-1 font-semibold underline underline-offset-2"
              >
                Review basket
              </button>
            </m.span>
          ) : null}
        </AnimatePresence>
      </p>
    </div>
  );
}

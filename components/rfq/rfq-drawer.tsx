"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { AnimatePresence, LayoutGroup } from "motion/react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { basket, useBasket } from "@/lib/basket-store";
import { buttonClass } from "@/components/ui/button";
import { duration, ease, spring } from "@/components/motion/tokens";

export function RfqDrawer() {
  const { items, drawerOpen } = useBasket();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (drawerOpen && !dlg.open) {
      dlg.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!drawerOpen && dlg.open) {
      dlg.close();
    }
    if (!drawerOpen) document.documentElement.style.overflow = "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="rfq-drawer-title"
      onClose={() => basket.closeDrawer()}
      onClick={(e) => {
        // Backdrop click closes the drawer
        if (e.target === ref.current) basket.closeDrawer();
      }}
      className="drawer-slide fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full max-w-md overflow-hidden bg-white p-0 text-ink shadow-2xl backdrop:bg-navy/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 id="rfq-drawer-title" className="text-lg">
              RFQ Basket
            </h2>
            <p className="text-sm text-muted">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => basket.closeDrawer()}
            aria-label="Close RFQ basket"
            className="rounded-md p-2 text-navy transition-[background-color,scale] duration-150 hover:bg-surface motion-safe:active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-semibold text-navy">Your RFQ basket is empty</p>
            <p className="mt-2 text-sm text-muted">
              Browse the catalogue and add instruments to request a bulk
              quotation.
            </p>
            <Link
              href="/products"
              onClick={() => basket.closeDrawer()}
              className={buttonClass("primary", "md", "mt-5")}
            >
              Explore Catalogue
            </Link>
          </div>
        ) : (
          <>
            <LayoutGroup>
              <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <m.li
                      key={item.sku}
                      layout
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        x: 24,
                        transition: { duration: duration.fast, ease: ease.in },
                      }}
                      transition={{ ...spring.soft }}
                      className="py-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.department}/${item.slug}`}
                            onClick={() => basket.closeDrawer()}
                            className="block font-semibold text-navy hover:underline"
                          >
                            {item.title}
                          </Link>
                          <p className="sku text-xs text-muted">{item.sku}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => basket.remove(item.sku)}
                          aria-label={`Remove ${item.title}`}
                          className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex h-9 items-stretch overflow-hidden rounded-md border border-line">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.title}`}
                            onClick={() =>
                              basket.setQuantity(item.sku, item.quantity - 1)
                            }
                            className="px-2.5 transition-colors hover:bg-surface"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            aria-label={`Quantity of ${item.title}`}
                            value={item.quantity}
                            onChange={(e) =>
                              basket.setQuantity(
                                item.sku,
                                parseInt(e.target.value, 10),
                              )
                            }
                            className="field-focus w-16 border-x border-line text-center text-sm font-semibold tabular-nums outline-none focus:bg-teal-50"
                          />
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.title}`}
                            onClick={() =>
                              basket.setQuantity(item.sku, item.quantity + 1)
                            }
                            className="px-2.5 transition-colors hover:bg-surface"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-muted">pieces</span>
                      </div>
                      <input
                        type="text"
                        value={item.notes}
                        maxLength={500}
                        onChange={(e) =>
                          basket.setNotes(item.sku, e.target.value)
                        }
                        placeholder="Item notes: size, finish, laser logo"
                        aria-label={`Notes for ${item.title}`}
                        className="field-focus mt-3 h-9 w-full rounded-md border border-line px-3 text-sm outline-none placeholder:text-slate-400"
                      />
                    </m.li>
                  ))}
                </AnimatePresence>
              </ul>
            </LayoutGroup>
            <div className="space-y-3 border-t border-line bg-surface px-5 py-4">
              <Link
                href="/rfq"
                onClick={() => basket.closeDrawer()}
                className={buttonClass("primary", "lg", "w-full")}
              >
                Review &amp; Submit RFQ
              </Link>
              <button
                type="button"
                onClick={() => basket.clear()}
                className="w-full text-center text-sm font-medium text-muted transition-colors hover:text-danger"
              >
                Clear basket
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

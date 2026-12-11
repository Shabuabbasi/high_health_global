import { BUYER_TYPES } from "@/lib/site";

export function buyerTypeLabel(v: string) {
  return BUYER_TYPES.find((b) => b.value === v)?.label ?? v;
}

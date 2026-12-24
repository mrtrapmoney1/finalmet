import { useSyncExternalStore } from "react";
import { isOpenNow, type ShopHours } from "@/lib/shop-hours";

const MINUTE_MS = 60_000;
const everyMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, MINUTE_MS);
  return () => window.clearInterval(id);
};

/** True during regular hours, rechecked every minute. The server render assumes open. */
export const useShopOpen = (shop: ShopHours) =>
  useSyncExternalStore(everyMinute, () => isOpenNow(shop), () => true);

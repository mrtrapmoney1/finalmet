import { servicesMenu } from "@/lib/services-menu";
import { HeaderBar } from "./HeaderBar";

// Built once per build: the menu data is static.
const MENU = servicesMenu();

/**
 * Site header. A server component, so the symptom and glossary data behind
 * the Services menu is resolved here and only the strings the menu shows
 * reach the client `HeaderBar`.
 */
export function Header() {
  return <HeaderBar menu={MENU} />;
}

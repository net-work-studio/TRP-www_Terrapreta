"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, useEffect, useState } from "react";
import Logotype from "@/components/brand/logotype";
import { buttonVariants } from "@/components/ui/button-variants";
import NavigationDesktop from "./navigation/navigation-desktop";

const MOBILE_MENU_QUERY = "(max-width: 767px)";

const loadMobileMenu = () => import("./navigation/mobile-menu");

// Warming is best effort: if it fails, opening the menu retries the load.
function preloadMobileMenu() {
  loadMobileMenu().catch(() => undefined);
}

// Stand-in for the dialog trigger until the menu code has loaded.
function MobileMenuButton(props: ComponentProps<"button">) {
  return (
    <button
      aria-expanded={false}
      aria-haspopup="dialog"
      aria-label="Open mobile menu"
      className={buttonVariants({ size: "icon", variant: "ghost" })}
      type="button"
      {...props}
    >
      <Menu aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}

// If the menu code cannot load (offline, or a tab opened before a new deploy
// removed the chunk), keep a working button that reloads the page rather than
// letting the error reach the route error boundary.
function MobileMenuReload() {
  return <MobileMenuButton onClick={() => window.location.reload()} />;
}

const MobileMenu = dynamic(
  () => loadMobileMenu().catch(() => ({ default: MobileMenuReload })),
  {
    loading: () => <MobileMenuButton aria-busy="true" />,
    ssr: false,
  }
);

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileMenuMounted, setIsMobileMenuMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Warm the menu code on small screens once the page is idle, so the
    // first tap opens it without a network round trip.
    if (!window.matchMedia(MOBILE_MENU_QUERY).matches) {
      return;
    }
    if (typeof window.requestIdleCallback !== "function") {
      const timeout = window.setTimeout(preloadMobileMenu, 1500);
      return () => window.clearTimeout(timeout);
    }
    const idleCallback = window.requestIdleCallback(preloadMobileMenu, {
      timeout: 3000,
    });
    return () => window.cancelIdleCallback(idleCallback);
  }, []);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia("(min-width: 768px)");
    const closeMenuOnDesktop = () => {
      if (desktopBreakpoint.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    closeMenuOnDesktop();
    desktopBreakpoint.addEventListener("change", closeMenuOnDesktop);

    return () => {
      desktopBreakpoint.removeEventListener("change", closeMenuOnDesktop);
    };
  }, []);

  return (
    <div
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-center py-4 transition-all duration-100 ${
        isScrolled
          ? "border-stone-800 border-b bg-stone-950"
          : "bg-stone-950/40"
      }`}
    >
      <header className="container-site z-20 flex w-full items-center justify-between">
        <Link className="h-7 w-fit pt-1" href="/">
          <Logotype />
        </Link>
        <NavigationDesktop pathname={pathname} />
        <div className="flex items-center gap-4 md:hidden">
          {isMobileMenuMounted ? (
            <MobileMenu
              onOpenChange={setIsMobileMenuOpen}
              open={isMobileMenuOpen}
              pathname={pathname}
            />
          ) : (
            <MobileMenuButton
              onClick={() => {
                setIsMobileMenuMounted(true);
                setIsMobileMenuOpen(true);
              }}
              onFocus={preloadMobileMenu}
              onPointerEnter={preloadMobileMenu}
            />
          )}
        </div>
      </header>
    </div>
  );
}

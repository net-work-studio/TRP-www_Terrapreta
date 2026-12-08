"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import Logotype from "@/components/brand/logotype";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import NavigationMobile from "./navigation-mobile";

interface MobileMenuProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
  pathname: string;
}

// Loaded on demand by the header so the dialog library stays out of the
// initial bundle on every page.
export default function MobileMenu({
  onOpenChange,
  open,
  pathname,
}: MobileMenuProps) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger
        aria-label="Open mobile menu"
        className={buttonVariants({ size: "icon", variant: "ghost" })}
      >
        <Menu aria-hidden="true" className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent
        className="inset-0 h-dvh max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-stone-950 p-5 pt-24 shadow-none transition-opacity data-ending-style:scale-100 data-starting-style:scale-100 sm:max-w-none md:hidden"
        overlayClassName="md:hidden"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Mobile menu</DialogTitle>
        <div className="container-site absolute inset-x-0 top-4 flex items-center justify-between">
          <Link
            className="h-7 w-fit pt-1"
            href="/"
            onClick={() => onOpenChange(false)}
          >
            <Logotype />
          </Link>
          <DialogClose
            className={buttonVariants({ size: "icon", variant: "ghost" })}
          >
            <X aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">Close mobile menu</span>
          </DialogClose>
        </div>
        <NavigationMobile
          onLinkClick={() => onOpenChange(false)}
          pathname={pathname}
        />
      </DialogContent>
    </Dialog>
  );
}

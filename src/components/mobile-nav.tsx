import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme-toggle";

type Props = {
  items: NavItem[];
};

const MobileNav = ({ items }: Props) => {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the dialog is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={cn(
            "inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md",
            "border border-border text-muted-foreground",
            "hover:text-primary hover:border-primary/60 transition-colors",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          )}
        >
          <Menu className="h-4 w-4" aria-hidden />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-border bg-background p-6 shadow-xl data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
        >
          <div className="flex items-center justify-between mb-8">
            <Dialog.Title className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              sm ~/portfolio
            </Dialog.Title>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <nav aria-label="Primary">
            <ul className="flex flex-col gap-1">
              {items.map((item, idx) => (
                <li key={item.href}>
                  <Dialog.Close asChild>
                    <a
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-md px-3 py-3",
                        "font-mono text-sm text-foreground",
                        "border border-transparent hover:border-primary/40 hover:text-primary transition-colors",
                      )}
                    >
                      <span>
                        <span className="mr-3 text-primary">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </span>
                      <span aria-hidden className="text-muted-foreground">→</span>
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          {/* <p className="mt-10 font-mono text-xs text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-primary animate-blink mr-2" />
            available for worldwide remote
          </p> */}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default MobileNav;
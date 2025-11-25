import * as React from "react";
import { PanelLeft, LogOut } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "./button";

// --- Context ---
const SidebarContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
} | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

// --- Provider ---
export function SidebarProvider({
  children,
  defaultOpen = true,
}: {
  children?: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const [isMobile, setIsMobile] = React.useState(false);

  // Simplified mobile detection for demo
  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const toggleSidebar = React.useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  return (
    <SidebarContext.Provider value={{ open, setOpen, isMobile, toggleSidebar }}>
      <div className="group/sidebar-wrapper flex h-full w-full has-[[data-variant=inset]]:bg-sidebar text-gray-900">
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

// --- Sidebar Root ---
export function Sidebar({ className, children }: { className?: string; children?: React.ReactNode }) {
  const { open, isMobile } = useSidebar();

  if (isMobile) {
      // Mobile simplistic implementation for this demo
      return (
        <div className={cn("fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-2xl transition-transform duration-300 ease-in-out border-r border-gray-200", open ? "translate-x-0" : "-translate-x-full", className)}>
             {children}
        </div>
      )
  }

  return (
    <div
      className={cn(
        "group/sidebar relative hidden md:flex h-full flex-col border-r border-gray-200 bg-white transition-[width] duration-300 ease-in-out",
        open ? "w-64" : "w-[4.5rem]", // Collapsed width
        className
      )}
    >
      {children}
    </div>
  );
}

// --- Header ---
export function SidebarHeader({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <div className={cn("flex flex-col p-4", className)}>{children}</div>;
}

// --- Content ---
export function SidebarContent({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto px-4 group-data-[collapsible=icon]:overflow-hidden scrollbar-thin scrollbar-thumb-gray-200", className)}>
      {children}
    </div>
  );
}

// --- Footer ---
export function SidebarFooter({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <div className={cn("flex flex-col p-4", className)}>{children}</div>;
}

// --- Components ---
export function SidebarTrigger({ className }: { className?: string }) {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-7 w-7", className)}
      onClick={toggleSidebar}
    >
      <PanelLeft className="h-4 w-4" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

export function SidebarGroup({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <div className={cn("flex flex-col gap-2 py-2", className)}>{children}</div>;
}

export function SidebarGroupLabel({ className, children }: { className?: string; children?: React.ReactNode }) {
    const { open } = useSidebar();
    if (!open) return <div className="h-4" /> // Spacer when collapsed
    return <div className={cn("px-2 text-xs font-bold text-gray-400 uppercase tracking-widest font-sans", className)}>{children}</div>;
}

export function SidebarMenu({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <ul className={cn("flex flex-col gap-1", className)}>{children}</ul>;
}

export function SidebarMenuItem({ className, children }: { className?: string; children?: React.ReactNode }) {
  return <li className={cn("relative", className)}>{children}</li>;
}

export function SidebarMenuButton({
  className,
  children,
  isActive,
  icon: Icon,
  asChild = false,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
  icon?: React.ElementType;
  asChild?: boolean;
}) {
  const { open } = useSidebar();

  return (
    <button
      className={cn(
        "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]",
        // Hover state
        "hover:bg-gray-50 hover:text-gray-900",
        // Active state: Gradient wash instead of flat grey
        isActive ? "bg-gradient-to-r from-red-50 to-white text-[#B91C1C] font-bold shadow-sm border-l-2 border-[#B91C1C]" : "text-gray-600 border-l-2 border-transparent",
        !open && "justify-center px-0 border-l-0",
        className
      )}
      {...props}
    >
      {Icon && <Icon className={cn("h-4 w-4 shrink-0 transition-colors", isActive ? "text-[#B91C1C]" : "text-gray-400 group-hover:text-gray-600")} />}
      <span className={cn("truncate transition-all", !open && "hidden")}>
        {children}
      </span>
    </button>
  );
}
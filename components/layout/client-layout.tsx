"use client";

import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { AppSidebar } from "@/components/layout/app-sidebar";

// The draw canvas wants the full viewport with no chrome, so it keeps its own
// floating sidebar trigger instead of the standard top navbar.
function LayoutContent({
    children,
    isImmersivePage,
}: {
    children: React.ReactNode;
    isImmersivePage: boolean;
}) {
    // On immersive pages the open sidebar renders its own logo/close button in
    // this same top-left corner, on top of this floating trigger (higher
    // z-index) — leaving it visible underneath intercepts the very next click,
    // which looks like the button "doesn't move back" when trying to close it.
    const { open } = useSidebar();

    return (
        <div className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden bg-background">
            {isImmersivePage ? (
                !open && (
                    <div className="fixed top-4 left-4 z-40">
                        <SidebarTrigger className="size-10 rounded-xl border bg-background/80 shadow-md backdrop-blur" />
                    </div>
                )
            ) : (
                <Navbar />
            )}

            <div className={`flex flex-1 overflow-hidden w-full ${isImmersivePage ? "pt-0" : "pt-16"}`}>
                <div className="relative flex h-full flex-1 flex-col min-h-0 overflow-hidden">
                    <div id="main-content" tabIndex={-1} className="relative flex-1 min-h-0 h-full flex flex-col overflow-hidden outline-none">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isImmersivePage = pathname.startsWith("/draw");

    return (
        <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <LayoutContent isImmersivePage={isImmersivePage}>
                {children}
            </LayoutContent>
        </SidebarProvider>
    );
}

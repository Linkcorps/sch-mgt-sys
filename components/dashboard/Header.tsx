"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

export default function AdminHeader({ title, onToggleSidebar }: { title: string; onToggleSidebar(): void }) {
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/80 backdrop-blur px-4">
            <button
                onClick={onToggleSidebar}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 lg:hidden"
                aria-label="Toggle sidebar"
            >
                <Menu className="h-5 w-5" />
            </button>
            <div className="text-sky-700 font-semibold">{title}</div>
            <div className="ml-auto text-sm text-slate-500">Signed in</div>
        </header>
    );
}

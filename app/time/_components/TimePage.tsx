"use client";

import dynamic from "next/dynamic";

const EpochConverter = dynamic(
    () => import("./epoch-converter").then((mod) => mod.EpochConverter),
    { loading: () => <div className="h-full w-full" aria-busy="true" /> },
);

export function TimePage() {
    return (
        <main className="w-full h-full overflow-auto custom-scrollbar">
            <EpochConverter />
        </main>
    );
}

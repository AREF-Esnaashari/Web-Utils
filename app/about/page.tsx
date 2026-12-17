import React from 'react';
import Link from "next/link";
import Footer from "@/components/common/Footer";

import type { Metadata } from "next";
import { metadataAlternates } from "@/lib/locale-url";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the mission, features, and privacy-first architecture behind Web Utils.",
  keywords: ["about us", "mission", "web utils team", "developer tools history", "privacy first", "client side architecture"],
  openGraph: {
    title: "About Web Utils",
    description: "Learn about the mission, features, and privacy-first architecture behind Web Utils.",
    url: "https://webutils.site/about",
  },
  alternates: metadataAlternates("/about")
};

export default function AboutPage() {
    return (
        <main className="h-full overflow-auto bg-background custom-scrollbar flex flex-col">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "AboutPage",
                        "name": "About Web Utils",
                        "url": "https://webutils.site/about"
                    })
                }}
            />
            <div className="max-w-4xl mx-auto space-y-8 flex-1 w-full p-6 py-12">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">About Web Utils</h1>
                
                <div className="space-y-6 text-foreground/80 leading-relaxed mt-8">
                    <section>
                        <h2 className="text-xl font-semibold text-foreground mb-3">What Web Utils is</h2>
                        <p>Web Utils is a free collection of browser-based tools for developers, students and anyone who works with files and data. You can format JSON, preview HTML and React, merge or split PDFs, sketch system designs, simulate circuits, generate QR codes, test APIs and more, without installing anything or creating an account.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-foreground mb-3">Who builds it</h2>
                        <p>
                            Web Utils is an independent, open-source project. The full source code is public on{" "}
                            <a href="https://github.com/nishanth-kj/Web-Utils" className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">GitHub</a>,
                            where anyone can read how each tool works, report a bug or suggest a tool. The people who have contributed are listed on the{" "}
                            <Link href="/contributors" className="text-primary underline underline-offset-4">contributors page</Link>.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-foreground mb-3">How the tools work</h2>
                        <p>Almost every tool runs entirely in your browser. Files you open and text you paste are processed on your own device with JavaScript and WebAssembly and are not uploaded to our servers. The exceptions are stated on each tool&apos;s page. For example, the API Client sends your request directly to the API you choose, because that is its job.</p>
                        <p className="mt-3">Each tool page explains what the tool does, how to use it, common errors and its limits, so you know what to expect before you rely on it. Tools that are still being built are marked as coming soon and are kept out of search results until they work properly.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-foreground mb-3">How it is funded</h2>
                        <p>
                            Web Utils is free to use. To pay for hosting and development, some pages show ads from Google AdSense. Ads load only after you accept cookies, are clearly labelled, and are placed away from tool controls so they never get in the way of your work. Details are in the{" "}
                            <Link href="/privacy" className="text-primary underline underline-offset-4">privacy policy</Link>.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-foreground mb-3">Contact</h2>
                        <p>
                            Found a bug, a wrong result or a missing feature? Email{" "}
                            <a href="mailto:support@webutils.site" className="text-primary underline underline-offset-4">support@webutils.site</a>,
                            use the <Link href="/contact" className="text-primary underline underline-offset-4">contact page</Link>, or open an issue on GitHub.
                        </p>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    );
}

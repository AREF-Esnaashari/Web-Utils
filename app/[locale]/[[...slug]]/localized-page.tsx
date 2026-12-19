import type { Locale } from "@/lib/i18n";
import { absoluteUrl, pathForLocale } from "@/lib/locale-url";
import { pageSeo } from "@/lib/page-seo";
import { FormatToolPage } from "@/components/view/format-tool";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { EditorTool } from "@/components/workspace/editor-tool";
import { DrawPage } from "@/components/draw/draw-page";
import { TimePage } from "@/components/time";
import { UuidPage } from "@/components/crypto/uuid-page";
import { PasswordPage } from "@/components/password/password-page";
import { DummyFilePage } from "@/components/dummy/dummy-page";
import { SqlVisuPage } from "@/components/sql-visu/sql-visu-page";
import { UmlPage } from "@/components/uml/uml-page";
import { CircuitPage } from "@/components/circuit/circuit-page";
import { CodeVideoPage } from "@/components/code-video/code-video-page";
import { CodeVisualizerContainer } from "@/components/code-visualizer/code-visualizer-container";
import { VideoEditorPage } from "@/components/video-editor/video-editor-page";
import { ImageEditorPage } from "@/components/image-editor/image-editor-page";
import { QrCodePage } from "@/components/qr-code/qr-code-page";
import { ApiClientPage } from "@/components/api-client/api-client-page";
import { SignaturePage } from "@/components/signature/signature-page";
import { AiImageCheckerPage } from "@/components/ai-image-checker/ai-image-checker-page";
import { SystemDesignPage } from "@/components/system-design/system-design-page";
import { DocsPage } from "@/components/docs";
import ToolsListingPageClient from "@/app/page-client";
import AboutPage from "@/app/about/page";
import { ContributorsPage } from "@/components/contributors/contributors-page";
import FAQPage from "@/app/faq/page";
import ContactPage from "@/app/contact/page";
import PrivacyPolicyPage from "@/app/privacy/page";
import TermsOfServicePage from "@/app/terms/page";
import SettingsPage from "@/app/settings/page";
import DocumentationPage from "@/app/documentation/page";
import IdePage from "@/app/ide/page";
import type { Format } from "@/lib/formats";

function tool(title: string, slot: React.ReactNode) {
    return (
        <ToolPageShell
            toolSlot={
                <>
                    <h1 className="sr-only">{title}</h1>
                    {slot}
                </>
            }
        />
    );
}

export function LocalizedJsonLd({ path, locale }: { path: string; locale: Locale }) {
    const seo = pageSeo(path, locale);
    const url = absoluteUrl(pathForLocale(locale, path));
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: `${seo.title} | Web Utils`,
        description: seo.description,
        url,
        inLanguage: locale === "zh" ? "zh-Hans" : locale,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    };
    return (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    );
}

export function renderLocalizedPage(path: string, locale: Locale): React.ReactNode {
    const title = pageSeo(path, locale).title;
    const formats: Record<string, Format> = {
        "/html-preview": "html",
        "/json-formatter": "json",
        "/yaml-formatter": "yaml",
        "/react-preview": "react",
        "/markdown-preview": "markdown",
        "/xml-formatter": "xml",
        "/svg-viewer": "svg",
        "/csv-viewer": "csv",
        "/android-xml-viewer": "android-xml",
    };
    if (formats[path]) {
        return <FormatToolPage format={formats[path]} heading={title} />;
    }

    switch (path) {
        case "/":
            return <ToolsListingPageClient />;
        case "/editor":
            return tool(title, <EditorTool />);
        case "/draw":
            return tool(title, <DrawPage />);
        case "/time":
            return tool(title, <TimePage />);
        case "/crypto":
            return tool(title, <UuidPage />);
        case "/password":
            return tool(title, <PasswordPage />);
        case "/dummy":
            return tool(title, <DummyFilePage />);
        case "/sql-visualization":
            return tool(title, <SqlVisuPage />);
        case "/uml":
            return tool(title, <UmlPage />);
        case "/circuit":
            return tool(title, <CircuitPage />);
        case "/code-video":
            return tool(title, <CodeVideoPage />);
        case "/code-visualizer":
            return tool(title, <CodeVisualizerContainer />);
        case "/video-editor":
            return tool(title, <VideoEditorPage />);
        case "/image-editor":
            return tool(title, <ImageEditorPage />);
        case "/qr":
            return tool(title, <QrCodePage />);
        case "/api-client":
            return tool(title, <ApiClientPage />);
        case "/signature":
            return tool(title, <SignaturePage />);
        case "/ai-image-checker":
            return tool(title, <AiImageCheckerPage />);
        case "/system-design":
            return tool(title, <SystemDesignPage />);
        case "/docs":
            return <DocsPage />;
        case "/about":
            return <AboutPage />;
        case "/contributors":
            return <ContributorsPage />;
        case "/faq":
            return <FAQPage />;
        case "/contact":
            return <ContactPage />;
        case "/privacy":
            return <PrivacyPolicyPage />;
        case "/terms":
            return <TermsOfServicePage />;
        case "/settings":
            return <SettingsPage />;
        case "/documentation":
            return <DocumentationPage />;
        case "/ide":
            return <IdePage />;
        default:
            return null;
    }
}

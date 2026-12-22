"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { viewFeed } from "@/lib/text-utilities";

const FIELDS: FormToolField[] = [
    {
        "id": "xml",
        "label": "Feed XML",
        "type": "textarea",
        "defaultValue": "",
        "placeholder": "Paste the feed XML (open the feed URL and copy the page source)."
    }
];

export function RssFeedViewerPage() {
    return <FormTool name="RSS Feed Viewer" description="Read RSS and Atom feeds as a clean list of titles, dates and links." fields={FIELDS} calculate={(fields) => viewFeed(fields)} />;
}

"use client";

import { FileTool } from "@/components/tools/_file-tool";
import { profilePictureMaker } from "@/lib/tools/image";

export function ProfilePictureMakerPage() {
    return (
        <FileTool
            name="Profile Picture Maker"
            description="Profile Picture Maker builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => profilePictureMaker(files, fields, text)}
        />
    );
}

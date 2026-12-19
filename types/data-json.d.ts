declare module "@/data/toolbox-catalog.json" {
    const data: Array<{
        slug: string;
        name: string;
        description: string;
        category: "pdf" | "images" | "audio" | "developer" | "data" | "text" | "design" | "calc" | "security" | "business" | "social" | "files";
    }>;
    export default data;
}

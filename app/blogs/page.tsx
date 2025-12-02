import { getSortedContent } from "@/lib/content";
import { BlogsClient } from "./blogs-client";

export default async function BlogsPage() {
    const blogs = getSortedContent("blogs");

    return <BlogsClient blogs={blogs} />;
}

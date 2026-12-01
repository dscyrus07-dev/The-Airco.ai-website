import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { buildContactPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = constructMetadata({
    title: "Contact AiRCO | Let's Talk About Your Data",
    description:
        "Whether you're exploring a single solution or looking to bring multiple data streams into one intelligence layer, get in touch with AiRCO in Mumbai, India.",
    path: "/contact/",
});

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <JsonLd data={buildContactPageSchema()} />
            {children}
        </>
    );
}

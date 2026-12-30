import type { Metadata } from "next";
import { site } from "@/lib/site";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Shunwo — WeChat Mini Programs for global brands.",
};

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const socialTitle = absolute || title.includes("Shunwo") ? title : `${title} | Shunwo`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: site.name,
      title: socialTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og.png"],
    },
  };
}

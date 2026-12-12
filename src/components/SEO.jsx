
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.lknzmzd.com";

const DEFAULT_TITLE =
  "LKNZMZD — Robotics, AI & Engineering Systems";

const DEFAULT_DESCRIPTION =
  "LKNZMZD is an independent engineering initiative by Ilkin Azimzade, exploring robotics, industrial automation, artificial intelligence, software platforms and experimental engineering systems.";

const DEFAULT_IMAGE = "/img/og-cover.png";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  canonicalPath,
  noIndex = false,
  type = "website",
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = title
      ? `${title} | LKNZMZD`
      : DEFAULT_TITLE;

    const path =
      (canonicalPath || pathname).replace(/\/+$/, "") || "/";

    const canonical = new URL(path, SITE_URL).href;
    const imageUrl = new URL(image, SITE_URL).href;

    document.title = pageTitle;

    // Canonical URL
    let canonicalElement = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonicalElement) {
      canonicalElement = document.createElement("link");
      canonicalElement.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalElement);
    }

    canonicalElement.setAttribute("href", canonical);

    // Primary SEO
    setMeta("name", "description", description);

    setMeta(
      "name",
      "robots",
      noIndex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large"
    );

    // Open Graph
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", "LKNZMZD");
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:locale", "en_US");

    // Twitter / X
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
  }, [
    title,
    description,
    image,
    canonicalPath,
    pathname,
    noIndex,
    type,
  ]);

  return null;
};

export default SEO;

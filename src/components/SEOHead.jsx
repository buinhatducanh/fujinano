import { useEffect } from "react";

/**
 * Component quản lý Meta Tags, Open Graph, Twitter Cards và JSON-LD Schema chuẩn SEO
 */
export default function SEOHead({
  title,
  description,
  keywords,
  canonical,
  ogType = "website",
  ogImage,
  schema,
  noindex = false,
}) {
  useEffect(() => {
    // 1. Cập nhật Title
    const originalTitle = document.title;
    if (title) {
      document.title = title;
    }

    // Helper thiết lập hoặc cập nhật meta tag
    const setMeta = (attr, val, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${val}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, val);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const currentUrl = canonical || window.location.href;
    const defaultImg = `${window.location.origin}/images/products/fn-epoxy-18l.jpg`;
    const finalImg = ogImage
      ? ogImage.startsWith("http")
        ? ogImage
        : `${window.location.origin}${ogImage.startsWith("/") ? "" : "/"}${ogImage}`
      : defaultImg;

    // 2. Robots Meta Tag
    setMeta(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // 3. Description & Keywords
    if (description) {
      setMeta("name", "description", description);
    }
    if (keywords) {
      setMeta("name", "keywords", keywords);
    }

    // 4. Canonical Link
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", currentUrl);

    // 5. OpenGraph Tags
    if (title) setMeta("property", "og:title", title);
    if (description) setMeta("property", "og:description", description);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:url", currentUrl);
    setMeta("property", "og:image", finalImg);
    setMeta("property", "og:site_name", "FUJINANO VIỆT NAM");
    setMeta("property", "og:locale", "vi_VN");

    // 6. Twitter Card Tags
    setMeta("name", "twitter:card", "summary_large_image");
    if (title) setMeta("name", "twitter:title", title);
    if (description) setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", finalImg);

    // 7. Schema JSON-LD Structured Data
    const scriptId = "dynamic-seo-jsonld";
    let scriptEl = document.getElementById(scriptId);
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = scriptId;
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      // Dọn dẹp schema khi chuyển trang
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
      if (originalTitle) document.title = originalTitle;
    };
  }, [title, description, keywords, canonical, ogType, ogImage, schema, noindex]);

  return null;
}

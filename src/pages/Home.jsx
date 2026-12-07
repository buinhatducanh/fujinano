import React, { useState, useRef, useEffect, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  ArrowRight,
  ArrowUpRight,
  X,
  Building2,
  Layers,
  Award,
  Droplets,
  Flame,
  Activity,
  Sparkles,
  Leaf,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Play,
  Film,
  Eye,
} from "lucide-react";
import { categories } from "../data/products";
import { projects } from "../data/projects";
import ProductCard from "../components/ProductCard";
import CustomerReviewsSection from "../components/CustomerReviewsSection";
import SEOHead from "../components/SEOHead";
import { useAppContext } from "../context/AppContext";

const sectionPad = "clamp(16px, 4vw, 64px)";

const certifications = [
  {
    img: "/assets/iso_9001.png",
    alt: "ISO 9001",
    title: "ISO 9001",
    sub: "Tiêu chuẩn quản lý chất lượng",
  },
  {
    img: "/assets/fire_safety.png",
    alt: "PCCC",
    title: "Hồ Sơ PCCC",
    sub: "Vật liệu sơn chống cháy kết cấu",
  },
  {
    img: "/assets/kcc_auth.png",
    alt: "KCC",
    title: "KCC KOREA",
    sub: "Đối tác vật tư công nghiệp",
  },
  {
    img: "/assets/jotun_auth.png",
    alt: "Jotun",
    title: "JOTUN PAINTS",
    sub: "Đối tác phân phối sơn",
  },
];

const qualityPillars = [
  {
    icon: ShieldCheck,
    color: "#34d399",
    title: "Sản Phẩm Chính Hãng",
    sub: "Nguồn gốc rõ ràng, ổn định chất lượng",
  },
  {
    icon: Truck,
    color: "#38bdf8",
    title: "Giao Hàng Toàn Quốc",
    sub: "Hỗ trợ vận chuyển tận công trình",
  },
  {
    icon: RotateCcw,
    color: "#fbbf24",
    title: "Định Mức Minh Bạch",
    sub: "Tư vấn vật tư đúng nhu cầu thực tế",
  },
  {
    icon: Headphones,
    color: "#f87171",
    title: "Hỗ Trợ Kỹ Thuật",
    sub: "Đồng hành hướng dẫn quy trình thi công",
  },
];

const paintFeatures = [
  {
    code: "01",
    icon: ShieldCheck,
    color: "#38bdf8",
    metric: "Chịu Tải Trọng",
    title: "Chịu Lực & Chống Mài Mòn",
    desc: "Màng sơn Epoxy bám dính chắc, hạn chế trầy xước và phát sinh bụi trong quá trình vận hành.",
  },
  {
    code: "02",
    icon: Droplets,
    color: "#34d399",
    metric: "Chống Thấm",
    title: "Kháng Hóa Chất & Ngăn Ẩm",
    desc: "Hạn chế dầu mỡ, dung môi nhẹ và hơi ẩm thấm ngược từ nền bê tông.",
  },
  {
    code: "03",
    icon: Flame,
    color: "#f97316",
    metric: "Chống Cháy",
    title: "Bảo Vệ Kết Cấu Thép",
    desc: "Hệ sơn trương nở hỗ trợ cách nhiệt bề mặt thép, giảm tốc độ lan nhiệt khi có sự cố.",
  },
  {
    code: "04",
    icon: Activity,
    color: "#a78bfa",
    metric: "Đàn Hồi Cao",
    title: "Co Giãn & Che Vết Nứt Nhỏ",
    desc: "Dòng Polyurethane (PU) thích ứng tốt với co giãn nhiệt trên sàn mái và sân thượng.",
  },
  {
    code: "05",
    icon: Sparkles,
    color: "#fbbf24",
    metric: "Dễ Vệ Sinh",
    title: "Bề Mặt Liền Mạch, Sạch Sẽ",
    desc: "Hạn chế bám bẩn, dễ lau chùi cho kho xưởng, khu chế biến và không gian công nghiệp.",
  },
  {
    code: "06",
    icon: Leaf,
    color: "#2dd4bf",
    metric: "Bền Màu UV",
    title: "Ít Mùi & Thích Hợp Ngoài Trời",
    desc: "Công thức ít mùi, giữ màu ổn định dưới nắng mưa cho sân thể thao và công trình ngoài trời.",
  },
];

export default function Home({ onOpenOrderModal }) {
  const { products, siteSettings, videos } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  const [searchInput, setSearchInput] = useState(queryParam);
  const [activeCategory, setActiveCategory] = useState("all");
  const [slideTagFilter, setSlideTagFilter] = useState("all");
  const [videoTypeFilter, setVideoTypeFilter] = useState("all");
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [sliderScrollState, setSliderScrollState] = useState({ canLeft: false, canRight: true });
  const sliderRef = useRef(null);

  const featuredVideos = (videos || [])
    .filter((v) => videoTypeFilter === "all" || v.type === videoTypeFilter)
    .slice(0, 3);

  const updateSliderScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const canLeft = el.scrollLeft > 4;
    const canRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setSliderScrollState((prev) =>
      prev.canLeft === canLeft && prev.canRight === canRight ? prev : { canLeft, canRight }
    );
  }, []);

  const scrollSlider = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Sản phẩm sắp xếp theo độ ưu tiên Admin cấu hình (số nhỏ hơn đứng trước)
  const sortedPriorityProducts = [...products].sort(
    (a, b) => (a.priority ?? 99) - (b.priority ?? 99)
  );
  const slideTagCounts = {
    all: sortedPriorityProducts.length,
    "Bán Chạy": sortedPriorityProducts.filter(
      (p) => (p.promoTag || (p.flashSale ? "Bán Chạy" : "")) === "Bán Chạy"
    ).length,
    "Đang Cần Bán": sortedPriorityProducts.filter(
      (p) => (p.promoTag || (p.flashSale ? "Bán Chạy" : "")) === "Đang Cần Bán"
    ).length,
  };
  const prioritizedProducts = sortedPriorityProducts.filter((p) => {
    if (slideTagFilter === "all") return true;
    const tag = p.promoTag || (p.flashSale ? "Bán Chạy" : "");
    return tag === slideTagFilter;
  });

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
    const raf = requestAnimationFrame(updateSliderScrollState);
    window.addEventListener("resize", updateSliderScrollState);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateSliderScrollState);
    };
  }, [slideTagFilter, prioritizedProducts.length, updateSliderScrollState]);

  const panelImage = siteSettings?.heroPanelImage || "/images/slider/epoxy_floor.png";
  const panelMobileImage = siteSettings?.heroPanelMobileImage || panelImage;
  const panelAlt = siteSettings?.heroPanelAlt || "Sơn Công Nghiệp FUJINANO - Panel Trang Chủ";
  const panelLink = siteSettings?.heroPanelLink || "";

  const panelImgElement = (
    <picture style={{ display: "block", width: "100%", height: "100%" }}>
      <source media="(max-width: 767px)" srcSet={panelMobileImage} />
      <img
        src={panelImage}
        alt={panelAlt}
        loading="eager"
        fetchPriority="high"
        style={{
          width: "100%",
          height: "calc(100svh - 70px)",
          minHeight: "480px",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
        }}
      />
    </picture>
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    } else {
      setSearchParams({});
    }
  };

  // Lọc sản phẩm
  const filteredProducts = products.filter((p) => {
    const matchCategory = activeCategory === "all" || p.category === activeCategory;
    const matchQuery =
      !queryParam ||
      p.name.toLowerCase().includes(queryParam.toLowerCase()) ||
      p.shortName.toLowerCase().includes(queryParam.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(queryParam.toLowerCase());
    return matchCategory && matchQuery;
  });

  const featuredProjects = projects.slice(0, 3);

  return (
    <div style={{ minHeight: "100vh", width: "100%", paddingTop: "70px", position: "relative", zIndex: 1 }}>
      <SEOHead
        title="FUJINANO - Sơn Sàn Epoxy, Sơn Chống Thấm & Sơn Chống Cháy Nhật Bản"
        description="FUJINANO cung cấp sỉ và thi công trọn gói sơn sàn Epoxy tự phẳng, sơn chống thấm Polyurethane, sơn chống cháy kết cấu thép chuẩn ISO. Hotline: 0947.707.616."
        keywords="sơn epoxy, sơn sàn công nghiệp, sơn chống thấm, sơn chống cháy, fujinano cần thơ, bảng giá sơn epoxy"
        canonical={typeof window !== "undefined" ? window.location.origin : "https://fujinano.vn"}
        ogImage="/images/products/fn-epoxy-18l.jpg"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "FUJINANO VIỆT NAM",
          url: "https://fujinano.vn",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://fujinano.vn/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />

      {/* ======================================================== */}
      {/* 1. ẢNH PANEL TOP NGAY DƯỚI MENU (FULL-WIDTH CLOUDINARY)   */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          position: "relative",
          background: "#020b22",
          borderBottom: "1px solid rgba(56, 189, 248, 0.22)",
          overflow: "hidden",
        }}
      >
        {panelLink ? (
          panelLink.startsWith("http") ? (
            <a href={panelLink} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%" }}>
              {panelImgElement}
            </a>
          ) : (
            <Link to={panelLink} style={{ display: "block", width: "100%" }}>
              {panelImgElement}
            </Link>
          )
        ) : (
          panelImgElement
        )}
      </section>

      {/* ======================================================== */}
      {/* 2. TÍNH NĂNG NỔI TRỘI (BỐ CỤC LƯỚI KIẾN TRÚC TỐI GIẢN)  */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `52px ${sectionPad}`,
          background: "rgba(34, 108, 214, 0.5)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.16)",
        }}
      >
        {/* Header tối giản */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11.5px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "#93c5fd",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              Đặc Tính Vật Liệu
            </div>
            <h2
              style={{
                fontSize: "clamp(22px, 2.3vw, 30px)",
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
                letterSpacing: "-0.015em",
              }}
            >
              Tính Năng Nổi Trội Của Sơn FUJINANO
            </h2>
          </div>

          {onOpenOrderModal && (
            <button
              type="button"
              onClick={() => onOpenOrderModal()}
              style={{
                background: "transparent",
                color: "#ffffff",
                border: "1px solid rgba(147, 197, 253, 0.35)",
                borderRadius: "6px",
                padding: "9px 16px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <span>Tư Vấn Kỹ Thuật</span>
              <ArrowUpRight size={14} color="#93c5fd" />
            </button>
          )}
        </div>

        {/* Lưới 3x2 kiến trúc đơn sắc (Hairline Matrix) */}
        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "rgba(147, 197, 253, 0.16)",
            border: "1px solid rgba(147, 197, 253, 0.18)",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {paintFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.code}
                style={{
                  background: "rgba(24, 82, 174, 0.84)",
                  padding: "26px 26px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(16, 56, 118, 0.98)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(11, 41, 89, 0.94)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "rgba(147, 197, 253, 0.65)",
                      fontFamily: "monospace",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {feat.code} — {feat.metric.toUpperCase()}
                  </span>
                  <Icon size={18} color="#93c5fd" strokeWidth={1.75} />
                </div>

                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#ffffff",
                    margin: 0,
                    lineHeight: 1.35,
                  }}
                >
                  {feat.title}
                </h3>

                <p style={{ fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.6, margin: 0 }}>
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. SLIDE SẢN PHẨM BÁN CHẠY & ĐANG CẦN BÁN (THEO ƯU TIÊN) */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `52px ${sectionPad}`,
          background: "rgba(34, 108, 214, 0.48)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#f59e0b",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              Sản Phẩm Ưu Tiên • Bán Chạy &amp; Đang Cần Bán
            </div>
            <h2
              style={{
                fontSize: "clamp(22px, 2.4vw, 30px)",
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
              }}
            >
              Sản Phẩm Bán Chạy &amp; Đang Cần Bán
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            {/* Bộ lọc nhanh trên Slide */}
            {["all", "Bán Chạy", "Đang Cần Bán"].map((tag) => {
              const active = slideTagFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSlideTagFilter(tag)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "6px",
                    fontSize: "12.5px",
                    fontWeight: active ? 700 : 500,
                    cursor: "pointer",
                    border: active ? "1px solid #f59e0b" : "1px solid rgba(255,255,255,0.14)",
                    background: active ? "rgba(245, 158, 11, 0.22)" : "rgba(22, 74, 160, 0.72)",
                    color: active ? "#fbbf24" : "#cbd5e1",
                  }}
                >
                  {tag === "all" ? "Tất Cả Ưu Tiên" : tag}
                </button>
              );
            })}

            {/* Nút điều hướng Slide */}
            <div style={{ display: "inline-flex", gap: "6px", marginLeft: "4px" }}>
              <button
                type="button"
                onClick={() => scrollSlider(-1)}
                aria-label="Slide trước"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(22, 74, 160, 0.78)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(1)}
                aria-label="Slide tiếp theo"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(22, 74, 160, 0.78)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Track Slide ngang */}
        <div
          ref={sliderRef}
          style={{
            display: "flex",
            gap: "18px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingBottom: "8px",
            scrollbarWidth: "thin",
          }}
        >
          {prioritizedProducts.map((prod, idx) => {
            const tag = prod.promoTag || (prod.flashSale ? "Bán Chạy" : "Ưu Tiên");
            const isNeedSell = tag === "Đang Cần Bán";
            return (
              <div
                key={prod.id}
                style={{
                  flex: "0 0 clamp(265px, 23vw, 320px)",
                  scrollSnapAlign: "start",
                  background: "rgba(22, 74, 160, 0.76)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "10px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Link to={`/san-pham/${prod.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <div style={{ position: "relative", width: "100%", paddingTop: "85%", background: "#ffffff", overflow: "hidden" }}>
                    <img
                      src={prod.images?.[0] || "/images/slider/epoxy_floor.png"}
                      alt={prod.shortName || prod.name}
                      loading="lazy"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        padding: "10px",
                      }}
                    />

                    {/* Badge ưu tiên & Nhãn */}
                    <div style={{ position: "absolute", top: "10px", left: "10px", display: "flex", gap: "6px", alignItems: "center" }}>
                      <span
                        style={{
                          background: "rgba(2, 10, 28, 0.88)",
                          color: "#38bdf8",
                          fontSize: "11px",
                          fontWeight: 800,
                          padding: "3px 7px",
                          borderRadius: "4px",
                          fontFamily: "monospace",
                        }}
                      >
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      {tag && (
                        <span
                          style={{
                            background: isNeedSell ? "#ea580c" : "#dc2626",
                            color: "#ffffff",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "3px 8px",
                            borderRadius: "4px",
                          }}
                        >
                          {tag}
                        </span>
                      )}
                    </div>

                    {prod.discount > 0 ? (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          right: "10px",
                          background: "#dc2626",
                          color: "#ffffff",
                          padding: "3px 7px",
                          fontSize: "11px",
                          fontWeight: 800,
                          borderRadius: "4px",
                        }}
                      >
                        -{prod.discount}%
                      </div>
                    ) : (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          right: "10px",
                          background: "rgba(15, 23, 42, 0.88)",
                          border: "1px solid rgba(56, 189, 248, 0.4)",
                          color: "#38bdf8",
                          padding: "3px 8px",
                          fontSize: "10.5px",
                          fontWeight: 700,
                          borderRadius: "4px",
                        }}
                      >
                        Giá Sỉ Gốc
                      </div>
                    )}
                  </div>

                  <div style={{ padding: "14px 16px 10px" }}>
                    <div style={{ fontSize: "11px", color: "#38bdf8", fontWeight: 600, marginBottom: "4px" }}>
                      {prod.categoryName}
                    </div>
                    <h3
                      style={{
                        fontSize: "14.5px",
                        fontWeight: 700,
                        color: "#ffffff",
                        margin: "0 0 8px",
                        lineHeight: 1.35,
                        height: "40px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {prod.shortName || prod.name}
                    </h3>

                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "17px", fontWeight: 800, color: prod.discount > 0 ? "#f87171" : "#38bdf8" }}>
                        {prod.price.toLocaleString("vi-VN")} ₫
                      </span>
                      {prod.discount > 0 && prod.originalPrice > prod.price ? (
                        <span style={{ fontSize: "12px", color: "#64748b", textDecoration: "line-through" }}>
                          {prod.originalPrice.toLocaleString("vi-VN")} ₫
                        </span>
                      ) : (
                        <span
                          style={{
                            fontSize: "10.5px",
                            color: "#34d399",
                            background: "rgba(16, 185, 129, 0.14)",
                            padding: "1px 6px",
                            borderRadius: "4px",
                            fontWeight: 600,
                          }}
                        >
                          Giá Xuất Xưởng
                        </span>
                      )}
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11.5px", color: "#94a3b8" }}>
                      <span>Đã bán: {prod.soldCount || "100+"}</span>
                      <span>Kho: {prod.stock} thùng</span>
                    </div>
                  </div>
                </Link>

                <div style={{ padding: "0 16px 14px", display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => onOpenOrderModal && onOpenOrderModal(prod)}
                    style={{
                      flex: 1,
                      background: "#dc2626",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "9px 12px",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                    }}
                  >
                    <ShoppingCart size={14} />
                    <span>Đặt Nhanh</span>
                  </button>
                  <Link
                    to={`/san-pham/${prod.slug}`}
                    style={{
                      padding: "9px 12px",
                      borderRadius: "6px",
                      border: "1px solid rgba(255,255,255,0.16)",
                      background: "rgba(255,255,255,0.04)",
                      color: "#cbd5e1",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Chi Tiết
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. VIDEO YOUTUBE THI CÔNG & QUẢNG CÁO (3 CỘT PC / TIKTOK) */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `52px ${sectionPad}`,
          background: "linear-gradient(180deg, rgba(30, 96, 196, 0.56) 0%, rgba(37, 110, 212, 0.5) 100%)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.16)",
        }}
      >
        <style>{`
          .video-sec4-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
          .video-sec4-media {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 9;
            background: #020817;
            overflow: hidden;
          }
          .video-sec4-media.is-short-pc {
            background: radial-gradient(circle at center, #0f172a 0%, #020817 100%);
          }
          @media (max-width: 767px) {
            .video-sec4-grid {
              display: flex;
              overflow-x: auto;
              scroll-snap-type: x mandatory;
              gap: 14px;
              padding-bottom: 10px;
            }
            .video-sec4-card {
              flex: 0 0 80vw;
              max-width: 340px;
              scroll-snap-align: center;
            }
            .video-sec4-media {
              aspect-ratio: 9 / 14;
            }
          }
        `}</style>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: "6px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Film size={13} />
              <span>Video Thực Tế Thi Công &amp; Quảng Cáo</span>
            </div>
            <h2
              style={{
                fontSize: "clamp(22px, 2.4vw, 30px)",
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
              }}
            >
              Video Thi Công &amp; Thử Nghiệm Sơn
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {[
              { id: "all", label: "Nổi Bật (3)" },
              { id: "horizontal", label: "Video Ngang" },
              { id: "short", label: "Shorts / TikTok" },
            ].map((tab) => {
              const active = videoTypeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setVideoTypeFilter(tab.id);
                    setPlayingVideoId(null);
                  }}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "6px",
                    fontSize: "12.5px",
                    fontWeight: active ? 700 : 500,
                    cursor: "pointer",
                    border: active ? "1px solid #38bdf8" : "1px solid rgba(255,255,255,0.14)",
                    background: active ? "rgba(56, 189, 248, 0.22)" : "rgba(22, 74, 160, 0.72)",
                    color: active ? "#38bdf8" : "#cbd5e1",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}

            <Link
              to="/video"
              style={{
                color: "#38bdf8",
                fontSize: "12.5px",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                padding: "7px 12px",
                borderRadius: "6px",
                border: "1px solid rgba(56, 189, 248, 0.28)",
                background: "rgba(56, 189, 248, 0.08)",
              }}
            >
              <span>Tất Cả Video</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="video-sec4-grid">
          {featuredVideos.map((vid) => {
            const isShort = vid.type === "short";
            const isPlaying = playingVideoId === vid.id;
            return (
              <div
                key={vid.id}
                className="video-sec4-card"
                style={{
                  background: "rgba(22, 74, 160, 0.76)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div className={`video-sec4-media ${isShort ? "is-short-pc" : ""}`}>
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1&rel=0`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                        display: "block",
                      }}
                    />
                  ) : (
                    <div
                      onClick={() => setPlayingVideoId(vid.id)}
                      style={{ width: "100%", height: "100%", position: "relative", cursor: "pointer" }}
                    >
                      <img
                        src={vid.thumbnail || `https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                        alt={vid.title}
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: isShort ? "contain" : "cover",
                          display: "block",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(180deg, rgba(2,10,28,0.15) 0%, rgba(2,10,28,0.72) 100%)",
                        }}
                      />

                      {/* Badge Short / YouTube & Duration */}
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          display: "flex",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            background: isShort ? "#ec4899" : "#dc2626",
                            color: "#ffffff",
                            fontSize: "10.5px",
                            fontWeight: 800,
                            padding: "3px 8px",
                            borderRadius: "4px",
                            textTransform: "uppercase",
                          }}
                        >
                          {isShort ? "Shorts • 9:16" : "YouTube"}
                        </span>
                        <span
                          style={{
                            background: "rgba(2, 10, 28, 0.8)",
                            color: "#cbd5e1",
                            fontSize: "10.5px",
                            fontWeight: 700,
                            padding: "3px 8px",
                            borderRadius: "4px",
                          }}
                        >
                          {vid.category}
                        </span>
                      </div>

                      {vid.duration && (
                        <span
                          style={{
                            position: "absolute",
                            bottom: "10px",
                            right: "10px",
                            background: "rgba(0, 0, 0, 0.78)",
                            color: "#ffffff",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "2px 7px",
                            borderRadius: "4px",
                          }}
                        >
                          {vid.duration}
                        </span>
                      )}

                      {/* Nút Play trung tâm */}
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "54px",
                          height: "54px",
                          borderRadius: "50%",
                          background: "rgba(220, 38, 38, 0.92)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.45)",
                          border: "2px solid rgba(255, 255, 255, 0.35)",
                        }}
                      >
                        <Play size={22} fill="#ffffff" color="#ffffff" style={{ marginLeft: "2px" }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Thông tin Video */}
                <div style={{ padding: "16px 18px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "10px" }}>
                  <Link to={`/video/${vid.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#ffffff",
                        margin: "0 0 6px",
                        lineHeight: 1.4,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {vid.title}
                    </h3>
                  </Link>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "12px",
                      color: "#94a3b8",
                      paddingTop: "10px",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                      <Eye size={13} color="#38bdf8" />
                      {vid.views || "10K"} lượt xem
                    </span>
                    <Link
                      to={`/video/${vid.slug}`}
                      style={{
                        color: "#38bdf8",
                        fontWeight: 700,
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span>Xem chi tiết</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. CÔNG TRÌNH NỔI BẬT (ARCHITECTURAL SHOWCASE)           */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `52px ${sectionPad}`,
          background: "rgba(34, 108, 214, 0.46)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: "6px",
              }}
            >
              Dự Án Đã Nghiệm Thu Thực Tế
            </div>
            <h2 style={{ fontSize: "clamp(22px, 2.4vw, 30px)", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Công Trình Nổi Bật
            </h2>
          </div>
          <Link
            to="/du-an"
            style={{
              color: "#38bdf8",
              fontSize: "13px",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 14px",
              borderRadius: "6px",
              background: "rgba(56, 189, 248, 0.08)",
              border: "1px solid rgba(56, 189, 248, 0.25)",
            }}
          >
            <span>Xem Tất Cả Công Trình</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "22px",
          }}
        >
          {featuredProjects.map((p, idx) => (
            <Link
              key={p.slug}
              to={`/du-an/${p.slug}`}
              style={{
                background: "rgba(22, 74, 160, 0.76)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                overflow: "hidden",
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "rgba(56, 189, 248, 0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.12)";
              }}
            >
              <div style={{ position: "relative", height: "230px", width: "100%", background: "#030c22", overflow: "hidden" }}>
                <img src={p.img} alt={p.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(2,10,28,0) 45%, rgba(2,10,28,0.85) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    background: "rgba(2, 10, 28, 0.78)",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    color: "#38bdf8",
                    fontSize: "11px",
                    fontWeight: 800,
                    padding: "4px 9px",
                    borderRadius: "4px",
                    fontFamily: "monospace",
                  }}
                >
                  0{idx + 1}
                </div>
                {p.area && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      right: "12px",
                      background: "rgba(220, 38, 38, 0.9)",
                      color: "#ffffff",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "4px",
                    }}
                  >
                    {p.area}
                  </div>
                )}
              </div>

              <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "11.5px",
                      color: "#38bdf8",
                      fontWeight: 700,
                      marginBottom: "6px",
                    }}
                  >
                    <Building2 size={13} />
                    <span>{p.client}</span>
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 8px", lineHeight: 1.4 }}>
                    {p.title}
                  </h3>
                </div>
                <div
                  style={{
                    paddingTop: "12px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "12.5px",
                    color: "#94a3b8",
                  }}
                >
                  <span>{p.service}</span>
                  <ArrowUpRight size={15} color="#38bdf8" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. THANH TÌM KIẾM NHANH & BÁO GIÁ (GỌN & THÔNG MINH)     */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `28px ${sectionPad}`,
          background: "linear-gradient(135deg, rgba(38, 118, 228, 0.72) 0%, rgba(28, 92, 188, 0.78) 100%)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "18px",
          }}
        >
          {/* Tiêu đề gọn */}
          <div style={{ flex: "1 1 260px" }}>
            <h2
              style={{
                fontSize: "clamp(20px, 2vw, 26px)",
                fontWeight: 800,
                color: "#ffffff",
                margin: "0 0 4px",
              }}
            >
              Tìm Nhanh Dòng Sơn FUJINANO
            </h2>
            <p style={{ fontSize: "13.5px", color: "#cbd5e1", margin: 0 }}>
              Sơn sàn Epoxy, chống thấm PU, chống cháy &amp; sân thể thao.
            </p>
          </div>

          {/* Ô tìm kiếm + Nút báo giá trên 1 hàng gọn */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              alignItems: "center",
              flex: "2 1 420px",
              justifyContent: "flex-end",
            }}
          >
            <form
              onSubmit={handleSearchSubmit}
              style={{
                display: "flex",
                alignItems: "center",
                background: "#ffffff",
                borderRadius: "8px",
                padding: "3px 4px 3px 12px",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.22)",
                flex: "1 1 300px",
                maxWidth: "480px",
              }}
            >
              <Search size={16} color="#64748b" style={{ flexShrink: 0 }} />
              <input
                id="home-search-input"
                name="q"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Tìm sơn Epoxy, PU, chống cháy..."
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "8px 10px",
                  fontSize: "13.5px",
                  color: "#0f172a",
                  background: "transparent",
                  minWidth: 0,
                }}
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setSearchParams({});
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#94a3b8",
                    padding: "4px 6px",
                  }}
                >
                  <X size={14} />
                </button>
              )}
              <button
                type="submit"
                style={{
                  background: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Tìm Kiếm
              </button>
            </form>

            {onOpenOrderModal && (
              <button
                type="button"
                onClick={() => onOpenOrderModal()}
                style={{
                  background: "rgba(56, 189, 248, 0.14)",
                  color: "#38bdf8",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  borderRadius: "8px",
                  padding: "10px 16px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  whiteSpace: "nowrap",
                }}
              >
                <span>Nhận Báo Giá</span>
                <ArrowUpRight size={14} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. KHU VỰC SẢN PHẨM THÙNG SƠN (FULL-WIDTH)                */}
      {/* ======================================================== */}
      <section
        id="products"
        style={{
          width: "100%",
          padding: `48px ${sectionPad}`,
          background: "rgba(34, 108, 214, 0.4)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.12)",
        }}
      >
        {/* Header Kiến Trúc & Thanh lọc */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "22px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              01 / Danh Mục Vật Tư
            </div>
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Sản Phẩm Thùng Sơn
            </h2>
          </div>

          {/* Thanh lọc danh mục (Pills) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              overflowX: "auto",
              paddingBottom: "4px",
              whiteSpace: "nowrap",
              maxWidth: "100%",
            }}
          >
            <button
              onClick={() => {
                setActiveCategory("all");
                if (queryParam) setSearchParams({});
              }}
              style={{
                background: activeCategory === "all" && !queryParam ? "#dc2626" : "rgba(22, 74, 160, 0.72)",
                color: "#ffffff",
                border:
                  activeCategory === "all" && !queryParam
                    ? "1px solid #dc2626"
                    : "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "6px",
                padding: "7px 16px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s ease",
                flexShrink: 0,
              }}
            >
              Tất Cả ({products.length})
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(isSelected ? "all" : cat.id);
                    if (queryParam) setSearchParams({});
                  }}
                  style={{
                    background: isSelected ? "#dc2626" : "rgba(22, 74, 160, 0.72)",
                    color: isSelected ? "#ffffff" : "#cbd5e1",
                    border: isSelected ? "1px solid #dc2626" : "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: "6px",
                    padding: "7px 16px",
                    fontSize: "13px",
                    fontWeight: isSelected ? 700 : 500,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    flexShrink: 0,
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trạng thái tìm kiếm (nếu có) */}
        {queryParam && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(22, 74, 160, 0.72)",
              border: "1px solid rgba(59, 130, 246, 0.3)",
              borderRadius: "8px",
              padding: "10px 16px",
              marginBottom: "18px",
              fontSize: "13px",
              color: "#94a3b8",
            }}
          >
            <div>
              Kết quả cho: <strong style={{ color: "#ffffff" }}>"{queryParam}"</strong> ({filteredProducts.length} sản phẩm)
            </div>
            <button
              onClick={() => setSearchParams({})}
              style={{
                background: "transparent",
                border: "none",
                color: "#38bdf8",
                cursor: "pointer",
                fontSize: "12.5px",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <X size={13} /> Xóa tìm kiếm
            </button>
          </div>
        )}

        {/* Lưới Thùng Sơn Full-Width */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: "rgba(22, 74, 160, 0.76)",
              borderRadius: "10px",
              padding: "54px 20px",
              textAlign: "center",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <p style={{ fontSize: "14px", color: "#94a3b8", marginBottom: "14px" }}>
              Không tìm thấy sản phẩm phù hợp với "{queryParam}".
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchParams({});
              }}
              style={{
                background: "#dc2626",
                color: "#fff",
                border: "none",
                padding: "9px 20px",
                borderRadius: "6px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Xem tất cả
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(255px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onOpenOrder={onOpenOrderModal} />
            ))}
          </div>
        )}
      </section>

      {/* ======================================================== */}
      {/* 3. CHỨNG NHẬN & ĐỐI TÁC (FULL-BLEED BAND)                */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `42px ${sectionPad}`,
          background: "rgba(34, 108, 214, 0.48)",
          borderBottom: "1px solid rgba(147, 197, 253, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "22px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              02 / Tiêu Chuẩn &amp; Đối Tác
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Chứng Nhận Chất Lượng &amp; Đối Tác Chiến Lược
            </h3>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12.5px", color: "#94a3b8" }}>
            <Award size={15} color="#38bdf8" />
            <span>Đạt chuẩn kiểm định công trình công nghiệp</span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {certifications.map((cert) => (
            <div
              key={cert.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                background: "rgba(2, 10, 28, 0.65)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                padding: "16px 18px",
                borderRadius: "10px",
              }}
            >
              <img
                src={cert.img}
                alt={cert.alt}
                style={{ height: "44px", width: "44px", objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <div style={{ fontSize: "14px", fontWeight: 800, color: "#ffffff" }}>{cert.title}</div>
                <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>{cert.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. ĐÁNH GIÁ CỦA KHÁCH HÀNG & NHÀ THẦU (FULL-WIDTH)       */}
      {/* ======================================================== */}
      <CustomerReviewsSection />

      {/* ======================================================== */}
      {/* 6. CAM KẾT CHẤT LƯỢNG (FULL-BLEED ARCHITECTURAL BAR)     */}
      {/* ======================================================== */}
      <section
        style={{
          width: "100%",
          padding: `36px ${sectionPad}`,
          background: "rgba(28, 92, 188, 0.65)",
          borderTop: "1px solid rgba(147, 197, 253, 0.14)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}
      >
        {qualityPillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "14px 16px",
                borderRadius: "8px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: "rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={20} color={pillar.color} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "13.5px", color: "#ffffff" }}>{pillar.title}</div>
                <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>{pillar.sub}</div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

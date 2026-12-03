import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Phone, Send } from "lucide-react";
import { products as defaultProducts } from "../data/products";
import { useAppContext } from "../context/AppContext";

const fieldLabelStyle = {
  display: "block",
  fontSize: "14px",
  fontWeight: 700,
  color: "#1e293b",
  marginBottom: "5px",
};

const fieldInputStyle = {
  width: "100%",
  padding: "10px 13px",
  borderRadius: "8px",
  background: "#ffffff",
  border: "1.5px solid #cbd5e1",
  color: "#0f172a",
  fontSize: "15px",
  outline: "none",
};

export default function OrderModal({ isOpen, onClose, product, initialVariant, initialColor, initialQuantity = 1 }) {
  const { addInquiry, siteSettings, products } = useAppContext();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
    website_trap: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const productList = products?.length ? products : defaultProducts;
  const currentProduct = product || productList[0];
  const selectedVolume = initialVariant || currentProduct.volumes?.[0]?.name || "Thùng 18 Lít";
  const selectedColor = initialColor || currentProduct.colors?.[0]?.name || "Tiêu chuẩn";
  const selectedPrice = initialVariant
    ? currentProduct.volumes?.find((v) => v.name === initialVariant)?.price || currentProduct.price
    : currentProduct.price;

  const totalPrice = selectedPrice * initialQuantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (addInquiry) {
      addInquiry({
        name: formData.name,
        phone: formData.phone,
        product: currentProduct.shortName || currentProduct.name,
        quantity: initialQuantity,
        topic: `Đặt mua: ${selectedVolume} - Màu: ${selectedColor}`,
        notes: `Địa chỉ: ${formData.address || "Chưa có"}. Ghi chú: ${formData.note || "Không có"}. Tổng tiền ước tính: ${totalPrice.toLocaleString("vi-VN")} ₫`,
        website_trap: formData.website_trap || undefined,
      });
    }
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(15, 23, 42, 0.72)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px",
      }}
      onClick={handleClose}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "14px",
          width: "100%",
          maxWidth: "560px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
          position: "relative",
          color: "#0f172a",
          border: "1px solid #e2e8f0",
          fontFamily: "'DM Sans', sans-serif",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header trắng sạch, gọn gàng */}
        <div
          style={{
            padding: "14px 20px",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#f8fafc",
          }}
        >
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: 800, margin: 0, color: "#0f172a" }}>
              Đặt Hàng &amp; Nhận Báo Giá
            </h3>
            <p style={{ fontSize: "13px", color: "#475569", margin: "2px 0 0" }}>
              Để lại số điện thoại, nhân viên sẽ gọi lại ngay.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng"
            style={{
              background: "#e2e8f0",
              border: "none",
              borderRadius: "50%",
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#334155",
              flexShrink: 0,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {isSuccess ? (
          <div style={{ padding: "32px 24px", textAlign: "center" }}>
            <CheckCircle2 size={52} color="#16a34a" style={{ margin: "0 auto 12px" }} />
            <h4 style={{ fontSize: "19px", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>
              Đã Gửi Thành Công!
            </h4>
            <p style={{ fontSize: "15px", color: "#334155", lineHeight: 1.55, marginBottom: "20px" }}>
              Cảm ơn <strong>{formData.name}</strong>. Chúng tôi sẽ gọi vào số{" "}
              <strong style={{ color: "#dc2626" }}>{formData.phone}</strong> ngay để báo giá.
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href={`tel:${siteSettings?.hotlineRaw || "0947707616"}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "11px 18px",
                  background: "#dc2626",
                  color: "#ffffff",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: "14.5px",
                }}
              >
                <Phone size={16} /> Gọi Ngay: {siteSettings?.hotline || "0947.707.616"}
              </a>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  padding: "11px 20px",
                  background: "#f1f5f9",
                  color: "#0f172a",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  fontWeight: 700,
                  fontSize: "14.5px",
                  cursor: "pointer",
                }}
              >
                Đóng
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: "16px 20px 18px" }}>
            {/* Tóm tắt sản phẩm 1 dòng gọn */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                padding: "10px 12px",
                background: "#f8fafc",
                borderRadius: "8px",
                marginBottom: "14px",
                border: "1px solid #e2e8f0",
                alignItems: "center",
              }}
            >
              <img
                src={currentProduct.images?.[0] || "/images/slider/epoxy_floor.png"}
                alt={currentProduct.shortName || currentProduct.name}
                style={{
                  width: "48px",
                  height: "48px",
                  objectFit: "contain",
                  background: "#ffffff",
                  padding: "3px",
                  borderRadius: "6px",
                  border: "1px solid #e2e8f0",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "14.5px", fontWeight: 700, color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {currentProduct.shortName || currentProduct.name}
                </div>
                <div style={{ fontSize: "12.5px", color: "#475569" }}>
                  {selectedVolume} • SL: {initialQuantity} thùng
                </div>
              </div>
              <div style={{ fontSize: "16px", fontWeight: 800, color: "#dc2626", whiteSpace: "nowrap" }}>
                {totalPrice.toLocaleString("vi-VN")} ₫
              </div>
            </div>

            {/* Form 2 cột trên desktop giúp vừa 1 màn hình không bị scroll dọc */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="text"
                name="website_trap"
                value={formData.website_trap}
                onChange={(e) => setFormData({ ...formData, website_trap: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none", position: "absolute", left: "-9999px", opacity: 0 }}
                aria-hidden="true"
              />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }} className="grid-2">
                <div>
                  <label htmlFor="order-name" style={fieldLabelStyle}>Tên của anh / chị *</label>
                  <input
                    id="order-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Ví dụ: Anh Hùng"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={fieldInputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#1d4ed8")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" style={fieldLabelStyle}>Số điện thoại *</label>
                  <input
                    id="order-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="0912 345 678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={fieldInputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#1d4ed8")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="order-address" style={fieldLabelStyle}>Địa chỉ nhận hàng (nếu có)</label>
                <input
                  id="order-address"
                  name="address"
                  type="text"
                  placeholder="Ví dụ: Cần Thơ hoặc TP.HCM"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  style={fieldInputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#1d4ed8")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                />
              </div>

              <div>
                <label htmlFor="order-note" style={fieldLabelStyle}>Ghi chú thêm (không bắt buộc)</label>
                <input
                  id="order-note"
                  name="note"
                  type="text"
                  placeholder="Ví dụ: Diện tích cần sơn hoặc thời gian giao..."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  style={fieldInputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#1d4ed8")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#cbd5e1")}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "13px",
                  background: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "15.5px",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "2px",
                }}
              >
                <Send size={17} />
                <span>GỬI YÊU CẦU NGAY</span>
              </button>

              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: "13.5px", color: "#475569" }}>
                  Cần gấp? Gọi ngay:{" "}
                  <a
                    href={`tel:${siteSettings?.hotlineRaw || "0947707616"}`}
                    style={{ color: "#1d4ed8", fontWeight: 800, textDecoration: "underline" }}
                  >
                    {siteSettings?.hotline || "0947.707.616"}
                  </a>
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

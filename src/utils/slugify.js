/**
 * Chuyển đổi chuỗi tiếng Việt thành slug chuẩn SEO (URL-friendly)
 * - Tự động xóa bỏ toàn bộ dấu thanh tiếng Việt
 * - Chuyển đ, Đ -> d
 * - Loại bỏ ký tự đặc biệt không hợp lệ trong URL
 * - Rút gọn khoảng trắng và dấu gạch nối liên tiếp
 */
export function slugifyVietnamese(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Xóa dấu tiếng Việt
    .replace(/[đĐ]/g, "d")           // Thay đ, Đ thành d
    .replace(/[^a-z0-9\s-]/g, "")    // Xóa ký tự đặc biệt
    .trim()
    .replace(/\s+/g, "-")            // Thay khoảng trắng bằng gạch ngang
    .replace(/-+/g, "-");            // Xóa các dấu gạch ngang liên tiếp
}

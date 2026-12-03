import crypto from "crypto";
import { verifyAdminAuth, parseBody, logAudit } from "../_lib.js";

function sanitizeText(str, maxLen = 120) {
  if (typeof str !== "string") return "";
  return str.replace(/<[^>]*>/g, "").trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ success: false, error: "Phương thức không được hỗ trợ" });
    return;
  }

  const authUser = verifyAdminAuth(req);
  if (!authUser) {
    res.status(401).json({ success: false, error: "Yêu cầu quyền quản trị viên" });
    return;
  }

  try {
    const parsed = parseBody(req);
    const cloudName = sanitizeText(parsed.cloudName || process.env.CLOUDINARY_CLOUD_NAME || "fujinano", 100);
    const apiKey = sanitizeText(parsed.apiKey || process.env.CLOUDINARY_API_KEY || "818646938471346", 100);
    const apiSecret = (parsed.apiSecret || process.env.CLOUDINARY_API_SECRET || "").trim();
    const folder = sanitizeText(parsed.folder || "fujinano/panels", 120);

    if (!cloudName || !apiKey || !apiSecret) {
      res.status(400).json({
        success: false,
        error: "Thiếu API Secret Cloudinary. Vui lòng nhập API Secret trong Admin hoặc cấu hình CLOUDINARY_API_SECRET.",
      });
      return;
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

    await logAudit("CLOUDINARY_SIGN", authUser.username, req, { cloudName, folder });

    res.status(200).json({
      success: true,
      signature,
      timestamp,
      apiKey,
      cloudName,
      folder,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

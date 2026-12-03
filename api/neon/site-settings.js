import { sql, verifyAdminAuth, parseBody, logAudit } from "../_lib.js";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method === "GET") {
    try {
      await sql`
        CREATE TABLE IF NOT EXISTS app_site_settings (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        )
      `;
      const rows = await sql`SELECT data FROM app_site_settings WHERE id = 'main' LIMIT 1`;
      res.status(200).json({ success: true, data: rows[0]?.data || null });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
    return;
  }

  if (req.method === "POST") {
    const authUser = verifyAdminAuth(req);
    if (!authUser) {
      res.status(401).json({ success: false, error: "Yêu cầu quyền quản trị viên" });
      return;
    }

    try {
      const parsed = parseBody(req);
      const { cloudinaryApiSecret, ...safeSettings } = parsed;

      await sql`
        CREATE TABLE IF NOT EXISTS app_site_settings (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        )
      `;
      await sql`
        INSERT INTO app_site_settings (id, data, updated_at)
        VALUES ('main', ${JSON.stringify(safeSettings)}::jsonb, NOW())
        ON CONFLICT (id) DO UPDATE SET
          data = EXCLUDED.data,
          updated_at = NOW()
      `;

      await logAudit("UPDATE_SITE_SETTINGS", authUser.username, req, {
        heroPanelImage: safeSettings.heroPanelImage || null,
      });

      res.status(200).json({ success: true });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
    return;
  }

  res.status(405).json({ success: false, error: "Phương thức không được hỗ trợ" });
}

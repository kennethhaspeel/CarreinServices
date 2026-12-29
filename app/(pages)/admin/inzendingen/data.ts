import "server-only";

import { auth, currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { z } from "zod";

const d1ResponseSchema = z.object({
  success: z.boolean(),
  errors: z.array(z.object({ message: z.string() })),
  result: z.array(
    z.object({
      success: z.boolean(),
      results: z.array(z.unknown()),
    }),
  ),
});

async function query(sql: string, params: (string | number)[] = []) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !databaseId || !apiToken) {
    throw new Error("Cloudflare D1-configuratie ontbreekt");
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sql, params }),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`D1-aanvraag mislukt: HTTP ${response.status}`);
  }

  const data = d1ResponseSchema.parse(await response.json());
  if (!data.success || data.result.length !== 1 || !data.result[0].success) {
    throw new Error(`D1-query mislukt: ${data.errors.map((e) => e.message).join(", ")}`);
  }
  return data.result[0].results;
}

export async function requireAdmin() {
  const session = await auth();
  if (!session.userId) {
    return session.redirectToSignIn();
  }
  const user = await currentUser();
  if (!user || user.publicMetadata.role !== "admin") {
    notFound();
  }
}

const submissionSchema = z.object({
  id: z.number().int().positive(),
  naam: z.string(),
  email: z.string(),
  datum: z.iso.datetime(),
  aantal_fotos: z.number().int().nonnegative(),
  ouder_dan_30_dagen: z.union([z.literal(0), z.literal(1)]),
});

export async function getInzendingen() {
  await requireAdmin();
  const rows = await query(`
    SELECT c.id, c.naam, c.email,
      strftime('%Y-%m-%dT%H:%M:%fZ', c.created_at) AS datum,
      (SELECT COUNT(*) FROM fotos f WHERE f.contact_id = c.id) AS aantal_fotos,
      CASE WHEN datetime(c.created_at) < datetime('now', '-30 days')
        THEN 1 ELSE 0 END AS ouder_dan_30_dagen
    FROM contacts c
    ORDER BY datetime(c.created_at) DESC, c.id DESC
  `);
  return z.array(submissionSchema).parse(rows);
}

const detailSchema = z.object({
  id: z.number().int().positive(),
  naam: z.string(),
  email: z.string(),
  telefoonnummer: z.string(),
  locatie: z.string().nullable(),
  bericht: z.string(),
  datum: z.iso.datetime(),
});

const fotoSchema = z.object({
  id: z.number().int().positive(),
  imagekit_url: z.url({ protocol: /^https$/ }),
});

export async function getInzending(id: number) {
  await requireAdmin();
  const rows = await query(
    `SELECT id, naam, email, telefoonnummer, locatie, bericht,
      strftime('%Y-%m-%dT%H:%M:%fZ', created_at) AS datum
    FROM contacts WHERE id = ?`,
    [id],
  );
  if (rows.length === 0) return null;
  const inzending = detailSchema.parse(rows[0]);
  const fotos = z.array(fotoSchema).parse(
    await query(
      "SELECT id, imagekit_url FROM fotos WHERE contact_id = ? ORDER BY id",
      [id],
    ),
  );
  return { ...inzending, fotos };
}

export async function verwijderInzending(id: number) {
  await requireAdmin();
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) throw new Error("ImageKit-configuratie ontbreekt");

  const claimed = await query(
    `UPDATE contacts
    SET bijlage_id = CASE WHEN bijlage_id LIKE 'deleting:%'
      THEN bijlage_id ELSE 'deleting:' || bijlage_id END
    WHERE id = ?
    RETURNING id`,
    [id],
  );
  if (claimed.length !== 1) {
    throw new Error("Inzending bestaat niet");
  }

  const fotos = z.array(z.object({
    id: z.number().int().positive(),
    imagekit_file_id: z.string().min(1),
  })).parse(
    await query("SELECT id, imagekit_file_id FROM fotos WHERE contact_id = ?", [id]),
  );

  for (const foto of fotos) {
    const response = await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(foto.imagekit_file_id)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`,
        },
        cache: "no-store",
      },
    );
    if (!response.ok && response.status !== 404) {
      throw new Error(`Foto verwijderen uit ImageKit mislukt: HTTP ${response.status}`);
    }
    await query("DELETE FROM fotos WHERE id = ? AND contact_id = ?", [foto.id, id]);
  }

  const deleted = await query(
    `DELETE FROM contacts WHERE id = ?
      AND NOT EXISTS (SELECT 1 FROM fotos WHERE contact_id = contacts.id)
    RETURNING id`,
    [id],
  );
  if (deleted.length !== 1) {
    throw new Error("Inzending kon niet volledig worden verwijderd");
  }
}

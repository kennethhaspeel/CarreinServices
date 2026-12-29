"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin, verwijderInzending } from "./data";

export type VerwijderStatus = { error: string } | null;

export async function verwijderActie(
  id: number,
  previousState: VerwijderStatus,
): Promise<VerwijderStatus> {
  void previousState;
  await requireAdmin();
  const geldigId = z.number().int().positive().safeParse(id);
  if (!geldigId.success) {
    return { error: "Ongeldige inzending." };
  }

  try {
    await verwijderInzending(geldigId.data);
  } catch (error) {
    console.error("Inzending verwijderen mislukt:", error);
    revalidatePath("/admin/inzendingen");
    return {
      error: "Verwijderen is niet voltooid. Controleer de inzending en probeer opnieuw.",
    };
  }
  revalidatePath("/admin/inzendingen");
  return null;
}

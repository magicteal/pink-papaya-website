import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getSession } from "@/lib/auth";
import connectToDatabase from "@/lib/mongodb";
import { Lead } from "@/lib/models/Lead";
import { BrochureLead } from "@/lib/models/BrochureLead";
import getLogger from "@/lib/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const logger = getLogger("API:leads");

export type LeadRow = {
  id: string;
  source: "lead" | "legacy-brochure";
  formType: string;
  name: string;
  email: string;
  phone: string;
  data: Record<string, string>;
  read: boolean;
  createdAt: string;
};

/** All form submissions, newest first. Brochure leads saved before the Leads page existed are included. */
export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await connectToDatabase();
    const [leads, legacy] = await Promise.all([
      Lead.find().sort({ createdAt: -1 }).limit(5000).lean(),
      BrochureLead.find().sort({ createdAt: -1 }).limit(5000).lean(),
    ]);
    const rows: LeadRow[] = [
      ...leads.map((l: any) => ({
        id: String(l._id),
        source: "lead" as const,
        formType: l.formType,
        name: l.name,
        email: l.email,
        phone: l.phone || "",
        data: l.data || {},
        read: !!l.read,
        createdAt: new Date(l.createdAt).toISOString(),
      })),
      ...legacy.map((b: any) => ({
        id: String(b._id),
        source: "legacy-brochure" as const,
        formType: "brochure",
        name: b.name,
        email: b.email,
        phone: b.phone || "",
        data: Object.fromEntries(
          Object.entries({
            stayTitle: b.stayTitle,
            stayId: b.stayId,
            location: b.location,
            travelDates: b.travelDates,
            message: b.message,
          }).filter(([, v]) => v)
        ) as Record<string, string>,
        read: true,
        createdAt: new Date(b.createdAt).toISOString(),
      })),
    ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json({ leads: rows });
  } catch (e: any) {
    logger.error("List leads error", { error: e?.message });
    return NextResponse.json({ error: "Failed to load leads" }, { status: 500 });
  }
}

/** Mark leads read or unread: { ids: string[], read: boolean }. */
export async function PATCH(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const ids = (Array.isArray(body.ids) ? body.ids : []).filter((id: unknown) =>
      mongoose.isValidObjectId(id)
    );
    if (!ids.length) return NextResponse.json({ error: "No leads given" }, { status: 400 });
    await connectToDatabase();
    await Lead.updateMany({ _id: { $in: ids } }, { $set: { read: !!body.read } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    logger.error("Update leads error", { error: e?.message });
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

/** Delete one lead: { id, source }. */
export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Lead ID required" }, { status: 400 });
    await connectToDatabase();
    const model: mongoose.Model<any> = body.source === "legacy-brochure" ? BrochureLead : Lead;
    await model.deleteOne({ _id: id });
    logger.info("Lead deleted", { id, by: session.username });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    logger.error("Delete lead error", { error: e?.message });
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}

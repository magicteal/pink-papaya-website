import mongoose, { Schema, Document } from "mongoose";

/** Every website form submission (contact, partner, interior, brochure), kept for the admin Leads page. */
export interface ILead extends Document {
  formType: "contact" | "partner" | "interior" | "brochure";
  name: string;
  email: string;
  phone?: string;
  /** Every field the visitor filled in, as sent by the form. */
  data: Record<string, string>;
  read: boolean;
  createdAt: Date;
}

const LeadSchema = new Schema<ILead>({
  formType: { type: String, required: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  data: { type: Schema.Types.Mixed, default: {} },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now, index: true },
});

export const Lead =
  (mongoose.models.Lead as mongoose.Model<ILead>) || mongoose.model<ILead>("Lead", LeadSchema);

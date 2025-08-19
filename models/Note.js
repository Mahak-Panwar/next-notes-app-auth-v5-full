import mongoose, { Schema } from "mongoose";

const NoteSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true, required: true },
    title: { type: String, required: true },
    content: { type: String, default: "" },
    category: { type: String, default: "" },
    tags: { type: [String], default: [] },
    pinned: { type: Boolean, default: false },
    archived: { type: Boolean, default: false }
  },
  { timestamps: true }
);

NoteSchema.index({ title: "text", content: "text" });

export default mongoose.models.Note || mongoose.model("Note", NoteSchema);

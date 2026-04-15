import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    course: { type: String, required: true, index: true },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    points: { type: Number, default: 0 },
    dueDate: { type: String, default: "" },
    availableFromDate: { type: String, default: "" },
    availableUntilDate: { type: String, default: "" },
  },
  { collection: "assignments" },
);

export default assignmentSchema;

import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function AssignmentsDao() {
  async function findAssignmentsForCourse(courseId) {
    return model.find({ course: courseId }).sort({ title: 1 }).lean();
  }

  async function findAssignmentById(assignmentId) {
    return model.findById(assignmentId).lean();
  }

  async function createAssignmentForCourse(courseId, body) {
    const newDoc = {
      _id: uuidv4(),
      course: courseId,
      title: body.title ?? "New Assignment",
      description: body.description ?? "",
      points:
        typeof body.points === "number"
          ? body.points
          : Number(body.points) || 0,
      dueDate: body.dueDate ?? "",
      availableFromDate: body.availableFromDate ?? "",
      availableUntilDate: body.availableUntilDate ?? "",
    };
    const created = await model.create(newDoc);
    return created.toObject();
  }

  async function updateAssignment(assignmentId, updates) {
    const { _id, ...rest } = updates;
    const updated = await model
      .findOneAndUpdate({ _id: assignmentId }, { $set: rest }, { new: true })
      .lean();
    return updated;
  }

  async function deleteAssignment(assignmentId) {
    const result = await model.deleteOne({ _id: assignmentId });
    return result.deletedCount > 0;
  }

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignmentForCourse,
    updateAssignment,
    deleteAssignment,
  };
}

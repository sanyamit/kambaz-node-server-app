import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db) {
  function findAssignmentsForCourse(courseId) {
    const { assignments } = db;
    return assignments.filter((assignment) => assignment.course === courseId);
  }

  function findAssignmentById(assignmentId) {
    const { assignments } = db;
    return assignments.find((assignment) => assignment._id === assignmentId);
  }

  function createAssignmentForCourse(courseId, assignment) {
    const { assignments } = db;
    const newAssignment = {
      ...assignment,
      course: courseId,
      _id: uuidv4(),
    };
    db.assignments = [...assignments, newAssignment];
    return newAssignment;
  }

  function updateAssignment(assignmentId, assignmentUpdates) {
    const { assignments } = db;
    const assignment = assignments.find((a) => a._id === assignmentId);
    if (!assignment) {
      return undefined;
    }
    Object.assign(assignment, assignmentUpdates);
    return assignment;
  }

  function deleteAssignment(assignmentId) {
    const { assignments } = db;
    const initialLength = assignments.length;
    db.assignments = assignments.filter((a) => a._id !== assignmentId);
    return db.assignments.length !== initialLength;
  }

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignmentForCourse,
    updateAssignment,
    deleteAssignment,
  };
}


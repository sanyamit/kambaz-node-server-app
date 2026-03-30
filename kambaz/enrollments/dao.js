import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function findEnrollment(userId, courseId) {
    const { enrollments } = db;
    return enrollments.find(
      (enrollment) => enrollment.user === userId && enrollment.course === courseId,
    );
  }

  function findEnrollmentsForCourse(courseId) {
    const { enrollments } = db;
    return enrollments.filter((enrollment) => enrollment.course === courseId);
  }

  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    const existingEnrollment = findEnrollment(userId, courseId);
    if (existingEnrollment) {
      return existingEnrollment;
    }
    const newEnrollment = { _id: uuidv4(), user: userId, course: courseId };
    enrollments.push(newEnrollment);
    return newEnrollment;
  }

  function unenrollUserFromCourse(userId, courseId) {
    const { enrollments } = db;
    const initialLength = enrollments.length;
    db.enrollments = enrollments.filter(
      (enrollment) => !(enrollment.user === userId && enrollment.course === courseId),
    );
    return db.enrollments.length !== initialLength;
  }

  return { findEnrollment, findEnrollmentsForCourse, enrollUserInCourse, unenrollUserFromCourse };
}

import EnrollmentsDao from "./dao.js";

export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  const ensureCurrentUser = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser;
  };

  const findEnrollmentsForCourse = (req, res) => {
    const { courseId } = req.params;
    const enrollments = dao.findEnrollmentsForCourse(courseId);
    res.json(enrollments);
  };

  const enroll = (req, res) => {
    const { courseId } = req.params;
    const currentUser = ensureCurrentUser(req, res);
    if (!currentUser) return;

    const enrollment = dao.enrollUserInCourse(currentUser._id, courseId);
    res.json(enrollment);
  };

  const unenroll = (req, res) => {
    const { courseId } = req.params;
    const currentUser = ensureCurrentUser(req, res);
    if (!currentUser) return;

    const status = dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.send(status);
  };

  app.get("/api/courses/:courseId/enrollments", findEnrollmentsForCourse);
  app.post("/api/courses/:courseId/enrollments", enroll);
  app.delete("/api/courses/:courseId/enrollments", unenroll);
}


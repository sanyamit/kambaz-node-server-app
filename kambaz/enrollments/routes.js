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

  const findEnrollmentsForCourse = async (req, res) => {
    const { courseId } = req.params;
    const enrollments = await dao.findEnrollmentsForCourse(courseId);
    res.json(enrollments);
  };

  const enroll = async (req, res) => {
    const { courseId } = req.params;
    const currentUser = ensureCurrentUser(req, res);
    if (!currentUser) return;

    const enrollment = await dao.enrollUserInCourse(currentUser._id, courseId);
    res.json(enrollment);
  };

  const unenroll = async (req, res) => {
    const { courseId } = req.params;
    const currentUser = ensureCurrentUser(req, res);
    if (!currentUser) return;

    const status = await dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.send(status);
  };

  app.get("/api/courses/:courseId/enrollments", findEnrollmentsForCourse);
  app.post("/api/courses/:courseId/enrollments", enroll);
  app.delete("/api/courses/:courseId/enrollments", unenroll);
}


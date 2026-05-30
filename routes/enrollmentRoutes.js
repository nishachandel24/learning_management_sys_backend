const express = require("express");

const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {

    enrollCourse,
    getMyEnrollments,
    cancelEnrollment

} = require(
    "../controllers/enrollmentController"
);


router.post(
    "/:courseId",
    protect,
    enrollCourse
);

router.get(
    "/my-courses",
    protect,
    getMyEnrollments
);

router.delete(
    "/:courseId",
    protect,
    cancelEnrollment
);

module.exports = router;
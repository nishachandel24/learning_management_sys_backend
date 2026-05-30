const express = require("express");

const router = express.Router();

const protect =
require("../middleware/authMiddleware");

const {

    createCourse,
    getCourses,
    getCourse,
    updateCourse,
    deleteCourse

} = require("../controllers/courseController");


// Create Course
router.post(
    "/",
    protect,
    createCourse
);

// Get All Courses
router.get(
    "/",
    getCourses
);

// Get Single Course
router.get(
    "/:id",
    getCourse
);

// Update Course
router.put(
    "/:id",
    protect,
    updateCourse
);

// Delete Course
router.delete(
    "/:id",
    protect,
    deleteCourse
);

module.exports = router;
const Enrollment =
require("../models/Enrollment");

const Course =
require("../models/Course");


// ENROLL COURSE
const enrollCourse = async (req, res) => {

    try {

        const course =
            await Course.findById(
                req.params.courseId
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        const existingEnrollment =
            await Enrollment.findOne({
                user: req.user,
                course: req.params.courseId
            });

        if (existingEnrollment) {

            return res.status(400).json({
                success: false,
                message:
                "Already enrolled"
            });

        }

        const enrollment =
            await Enrollment.create({

                user: req.user,
                course: req.params.courseId

            });

        res.status(201).json({
            success: true,
            message:
            "Enrolled successfully",
            enrollment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// MY ENROLLMENTS
const getMyEnrollments =
async (req, res) => {

    try {

        const enrollments =
            await Enrollment.find({
                user: req.user
            }).populate("course");

        res.status(200).json({
            success: true,
            enrollments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// CANCEL ENROLLMENT
const cancelEnrollment =
async (req, res) => {

    try {

        const enrollment =
            await Enrollment.findOne({
                user: req.user,
                course: req.params.courseId
            });

        if (!enrollment) {

            return res.status(404).json({
                success: false,
                message:
                "Enrollment not found"
            });

        }

        await enrollment.deleteOne();

        res.status(200).json({
            success: true,
            message:
            "Enrollment cancelled"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    enrollCourse,
    getMyEnrollments,
    cancelEnrollment
};
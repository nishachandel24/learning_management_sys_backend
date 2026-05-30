const Course =
require("../models/Course");


// CREATE COURSE
const createCourse = async (req, res) => {

    try {

        const {
            courseName,
            description,
            instructor,
            duration
        } = req.body;

        const course =
            await Course.create({

                courseName,
                description,
                instructor,
                duration,
                createdBy: req.user

            });

        res.status(201).json({
            success: true,
            message: "Course created",
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET ALL COURSES
const getCourses = async (req, res) => {

    try {

        const courses =
            await Course.find();

        res.status(200).json({
            success: true,
            courses
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// GET SINGLE COURSE
const getCourse = async (req, res) => {

    try {

        const course =
            await Course.findById(
                req.params.id
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        res.status(200).json({
            success: true,
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// UPDATE COURSE
const updateCourse = async (req, res) => {

    try {

        const course =
            await Course.findById(
                req.params.id
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        const updatedCourse =
            await Course.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true
                }
            );

        res.status(200).json({
            success: true,
            message: "Course updated",
            updatedCourse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// DELETE COURSE
const deleteCourse = async (req, res) => {

    try {

        const course =
            await Course.findById(
                req.params.id
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        await course.deleteOne();

        res.status(200).json({
            success: true,
            message: "Course deleted"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


module.exports = {

    createCourse,
    getCourses,
    getCourse,
    updateCourse,
    deleteCourse

};
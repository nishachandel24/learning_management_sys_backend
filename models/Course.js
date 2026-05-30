const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
    {

        courseName: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        instructor: {
            type: String,
            required: true
        },

        duration: {
            type: String,
            required: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }

    },
    {
        timestamps: true
    }
);

module.exports =
mongoose.model(
    "Course",
    courseSchema
);
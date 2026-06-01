const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const courseRoutes = require("./routes/courseRoutes");

const enrollmentRoutes = require("./routes/enrollmentRoutes");

const logger = require("./middleware/loggerMiddleware");

const {
    notFound,
    errorHandler
} = require(
    "./middleware/errorMiddleware"
);

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(logger);

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/courses",
    courseRoutes
);

app.use(
    "/api/enrollments",
    enrollmentRoutes
);

app.get("/", (req, res) => {

    res.json({
        message: "LMS API Running Successfully"
    });

});

app.use(notFound);

app.use(errorHandler); 

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});

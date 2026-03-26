import mongoose from "mongoose";

const connectDB = (url) => {
    return mongoose.connect(url);
};

export default connectDB;
// joshibharat3010_db_user
// vJhDbd2XjyFJuTfF
// mongodb+srv://joshibharat3010_db_user:a0oVjuFA2twJPx3G@cluster0.iou4u70.mongodb.net/?appName=Cluster0
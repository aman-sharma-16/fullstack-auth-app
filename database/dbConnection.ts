import { connect, disconnect, connection } from "mongoose";

export const connectDB = async () => {
  try {
    if (connection.readyState === 1) {
      console.log("MongoDb is already connected");
      return false;
    } else {
      await connect(process.env.MONGODB_URL || "");
      connection.on("connected", () =>
        console.log("MongoDB connected successfully...")
      );
      return true;
    }
  } catch (error: any) {
    if (error instanceof Error) {
      console.log("Not connected to DB");
      console.log(error.message);
    }
    return false
  }
};

export const disconnectDB = async () => {
  try {
    if (connection.readyState === 0) {
      console.log("MongoDb is already disconnected");
      return false;
    } else {
      await disconnect();
      connection.on("disconnected", () => {
        console.log("Database connection closed!");
      });
      return true;
    }
  } catch (error) {
    if (error instanceof Error) {
      console.log("Unable to disconnected to DB");
      console.log(error.message);
    }
    return false;
  }
};

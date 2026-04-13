import mongoose from "mongoose";
const DB_URL = process.env.DB_URL;
if (!DB_URL) {
  throw new Error("DB_URL not founded");
}

let isConnected = false;
export async function connect() {
  if (isConnected) return;
  try {
    const DB = await mongoose.connect(DB_URL);
    isConnected = DB.connections[0].readyState;
    console.log("connected to db successfully ");
  } catch (error) {
    console.log("unable to connect", error);
  }
}

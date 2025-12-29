// updatepassword.js
require('dotenv').config(); // bắt buộc nếu dùng .env

const bcrypt = require('bcryptjs');
const { MongoClient, ObjectId } = require('mongodb');

console.log("DEBUG: process.env.MONGODB_URI =", !!process.env.MONGODB_URI); // xem có hay không
console.log("DEBUG: process.env.pass =", !!process.env.pass);

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("ERROR: MONGODB_URI is not set. Please set it in your .env or pass it via environment.");
  process.exit(1);
}

const client = new MongoClient(uri, { useUnifiedTopology: true });

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("neurolearn");
    const users = db.collection("users");

    const userId = "687e3f3cf657c0ab1575b5eb";
    const plain = process.env.pass;
    if (!plain) {
      console.error("ERROR: pass is not set in env.");
      process.exit(1);
    }

    const saltRounds = 12;
    const hash = await bcrypt.hash(plain, saltRounds);

    const res = await users.updateOne(
      { _id: new ObjectId(userId) },
      { $set: { password: hash } }
    );
    console.log("matched:", res.matchedCount, "modified:", res.modifiedCount);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

run();

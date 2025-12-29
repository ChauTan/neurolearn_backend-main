// updateAvatar.js
require('dotenv').config();

const { MongoClient, ObjectId } = require('mongodb');

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("ERROR: MONGODB_URI is not set");
  process.exit(1);
}

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("neurolearn");
    const users = db.collection("users");

    const userId = "68357eb49f5d7d3ae7029405"; // 🔁 thay bằng _id user của bạn

    // ✅ AVATAR MỚI (HARDCODE)
    const newAvatar = {
      public_id: "avatars/default-avatar",
      url: "https://res.cloudinary.com/dt8smdrzu/image/upload/v1765378447/download_be2n3h.png"
    };

    const res = await users.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          avatar: newAvatar
        }
      }
    );

    console.log("matched:", res.matchedCount);
    console.log("modified:", res.modifiedCount);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

run();

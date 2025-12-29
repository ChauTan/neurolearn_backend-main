// updateCourseThumbnail.js
require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("neurolearn");
    const courses = db.collection("courses");

    // 1. Update 1 course cụ thể
    const courseId = "68a89356c33d4392ae31ae05"; // Introduction to CSS

    const newThumb = {
      public_id: "courses/default-thumbnail",
      url: "https://res.cloudinary.com/dt8smdrzu/image/upload/v1765379615/Gemini_Generated_Image_vlpwucvlpwucvlpw_cogvq7.png",
    };

    const res1 = await courses.updateOne(
      { _id: new ObjectId(courseId) },
      { $set: { thumbnail: newThumb } }
    );
    console.log("CSS matched:", res1.matchedCount, "modified:", res1.modifiedCount);

    // 2. Hoặc update hàng loạt các course thiếu thumbnail.url
    const res2 = await courses.updateMany(
      {
        $or: [
          { "thumbnail.url": { $exists: false } },
          { "thumbnail.url": "" },
        ],
      },
      {
        $set: {
          "thumbnail.public_id": "courses/default-thumbnail",
          "thumbnail.url": "https://your-cdn-or-cloudinary/default-course.png",
        },
      }
    );
    console.log("bulk matched:", res2.matchedCount, "modified:", res2.modifiedCount);
  } finally {
    await client.close();
  }
}

run().catch(console.error);

// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs"

// const uploadOnCloudinary = async (filePath) => {
//   // Configuration
//   cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET,
//   });

//   try {
//     const uploadResult = await cloudinary.uploader.upload(filePath);
//     fs.unlinkSync(filePath);

//     return uploadResult.secure_url;
//   } catch (error) {
//     console.log(error);
//     fs.unlinkSync(filePath);

//     return resizeBy.status(500).json({
//         message : "cloudinary error"
//     })
//   }
// };


// export default uploadOnCloudinary;


import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (filePath) => {
  try {
    const uploadResult = await cloudinary.uploader.upload(filePath);

    // delete local file after upload
    fs.unlinkSync(filePath);

    return uploadResult.secure_url; // return image URL
  } catch (error) {
    console.log("Cloudinary Error:", error);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return null;
  }
};

export default uploadOnCloudinary;

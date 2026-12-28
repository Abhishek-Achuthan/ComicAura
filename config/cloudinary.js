const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});


const uploadBufferToCloudinary = (buffer, folder = "comicaura/products") => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder, resource_type: "image" },
            (error, result) => {
                if (error) return reject(error);
                resolve(result.secure_url);
            }
        );
        stream.end(buffer);
    });
};


const extractPublicId = (imageUrl) => {
    const uploadMarker = "/upload/";
    const markerIndex = imageUrl.indexOf(uploadMarker);
    if (markerIndex === -1) return null;

    let publicPath = imageUrl.slice(markerIndex + uploadMarker.length);
    publicPath = publicPath.replace(/^v\d+\//, "");
    publicPath = publicPath.replace(/\.[^/.]+$/, "");
    return decodeURIComponent(publicPath);
};


const deleteImage = async (imageUrl) => {
    if (!imageUrl) return;

    if (imageUrl.includes("res.cloudinary.com")) {
        const publicId = extractPublicId(imageUrl);
        if (publicId) {
            await cloudinary.uploader.destroy(publicId);
        }
        return;
    }

    const relativePath = imageUrl.replace(/^\/+/, "");
    const localPath = path.join(__dirname, "../public", relativePath);
    if (fs.existsSync(localPath)) {
        fs.unlinkSync(localPath);
    }
};

module.exports = {
    cloudinary,
    uploadBufferToCloudinary,
    deleteImage,
};

const ImageKit = require("@imagekit/nodejs");


const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(buffer){
    console.log(buffer); // This will log the file buffer that we get from multer
    const reuslt = await imagekit.files.upload({
        file: buffer.toString('base64'), // This is the file buffer that we get from multer
        fileName: "uploaded_image.jpg", // You can give any name to the uploaded file
    })
    return reuslt;
}


module.exports = uploadFile;
const mongoose = require("mongoose");
const { GridFSBucket } = require("mongodb");

let bucket;

mongoose.connection.once("open", () => {
  bucket = new GridFSBucket(mongoose.connection.db, {
    bucketName: "uploads"
  });
});

// UPLOAD
exports.uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const uploadStream = bucket.openUploadStream(req.file.originalname, {
    contentType: req.file.mimetype
  });

  uploadStream.end(req.file.buffer);

  uploadStream.on("finish", () => {
    res.status(201).json({
      message: "File uploaded successfully",
      filename: req.file.originalname
    });
  });

  uploadStream.on("error", (err) => {
    res.status(500).json({ error: err.message });
  });
};

// GET ALL FILES
exports.getAllFiles = async (req, res) => {
  const files = await bucket.find().toArray();
  res.json(files);
};

// GET SINGLE FILE
exports.getFile = async (req, res) => {
  const files = await bucket.find({ filename: req.params.filename }).toArray();
  if (!files.length) {
    return res.status(404).json({ message: "File not found" });
  }

  bucket.openDownloadStreamByName(req.params.filename).pipe(res);
};

// DELETE FILE
exports.deleteFile = async (req, res) => {
  const files = await bucket.find({ filename: req.params.filename }).toArray();
  if (!files.length) {
    return res.status(404).json({ message: "File not found" });
  }

  await bucket.delete(files[0]._id);
  res.json({ message: "File deleted successfully" });
};



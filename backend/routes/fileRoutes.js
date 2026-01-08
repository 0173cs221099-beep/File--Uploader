const express = require("express");
const multer = require("multer");
const {
  uploadFile,
  getAllFiles,
  getFile,
  deleteFile
} = require("../controllers/fileController");

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("file"), uploadFile);
router.get("/", getAllFiles);
router.get("/:filename", getFile);
router.delete("/:filename", deleteFile);

module.exports = router;


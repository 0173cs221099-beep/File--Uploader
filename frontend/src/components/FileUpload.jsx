import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/files";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchFiles = async () => {
    const res = await axios.get(API);
    setFiles(res.data);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const uploadHandler = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API}/upload`, formData);
      setMsg(res.data.message);
      setFile(null);
      fetchFiles();
    } catch {
      setMsg("Upload failed");
    }
  };

  const deleteFile = async (filename) => {
    await axios.delete(`${API}/${filename}`);
    fetchFiles();
  };

  return (
    <div className="card">
      <h2>📁 File Uploader</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadHandler}>Upload</button>
      <p className="msg">{msg}</p>

      <div className="file-list">
        {files.length === 0 && <p>No files uploaded</p>}
        {files.map((f) => (
          <div className="file-item" key={f._id}>
            <span>{f.filename}</span>
            <div>
              <a href={`${API}/${f.filename}`} target="_blank" rel="noreferrer">
                View
              </a>
              <button onClick={() => deleteFile(f.filename)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;


## 🚀 Features

- Upload files using Multer
- Store files in MongoDB using GridFS
- View uploaded files
- Delete uploaded files
- Clean and simple UI
- Backend + Frontend separation
- 
🛠 Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- GridFS
- Multer

- 
## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder:

```env
MONGO_URL=mongodb://127.0.0.1:27017/fileUploader
PORT=5000
```

---

## ▶️ Run Project Locally

### 1️⃣ Start MongoDB

```bash
mongod
```

or open **MongoDB Compass**.

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:
```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:
```
http://localhost:3000
```

---

## 🧪 API Endpoints

### Upload File
```
POST /api/files/upload
```

### Get All Files
```
GET /api/files
```

### View File
```
GET /api/files/:filename
```

### Delete File
```
DELETE /api/files/:filename
```

---

## 🗄 MongoDB Compass (GridFS)

Uploaded files are stored in:

```
fileUploader
 ├── uploads.files
 └── uploads.chunks
```

---

- 

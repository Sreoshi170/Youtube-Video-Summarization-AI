

# 🎥 YouTube Summarization AI 🤖

An AI-powered web application that generates concise summaries of YouTube videos using **Google Gemini AI**. This project combines a **FastAPI backend** with a **React (Vite) frontend** to deliver fast and intelligent video insights.

---

## 🚀 Features

* 🔗 Input any YouTube video URL
* 🤖 AI-generated summaries using Gemini API
* ⚡ Fast and responsive UI with React + Vite
* 🌐 REST API built with FastAPI
* 🔒 Environment-based API key handling

---

## 🛠️ Tech Stack

### Frontend

* React 19
* Vite
* Axios
* CSS

### Backend

* FastAPI
* Python
* Google Generative AI (Gemini API)
* Pydantic
* dotenv

---

## 📁 Project Structure

```
Youtube Summarization AI/
│
├── frontend/          # React frontend (Vite)
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── backend/          # FastAPI backend
│   ├── app.py
│   ├── requirement.txt
│   └── .env
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/youtube-summarization-ai.git
cd youtube-summarization-ai
```

---

### 2️⃣ Backend Setup (FastAPI)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate environment
# Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirement.txt
```

#### 🔑 Create `.env` file

```env
GOOGLE_API_KEY=your_gemini_api_key_here
```

---

### 3️⃣ Run Backend Server

```bash
uvicorn app:app --reload
```

👉 Backend runs on: `http://127.0.0.1:8000`

---

### 4️⃣ Frontend Setup (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

👉 Frontend runs on: `http://localhost:5173`

---

## 📡 API Endpoints

### 🔹 GET `/`

Check if backend is running

```json
{
  "message": "YouTube Summarizer Backend is running"
}
```

---

### 🔹 POST `/summarize`

#### Request:

```json
{
  "url": "https://www.youtube.com/watch?v=example"
}
```

#### Response:

```json
{
  "summary": "AI-generated summary..."
}
```

---

## 💡 How It Works

1. User enters a YouTube URL in the frontend
2. Request is sent to FastAPI backend
3. Backend sends prompt to Gemini AI
4. AI generates summary
5. Summary is returned and displayed

---

## 📸 Demo

👉 (Add your demo video or screenshots here — e.g., `Outcome.mov`)

---

## 🔐 Environment Variables

| Variable       | Description    |
| -------------- | -------------- |
| GOOGLE_API_KEY | Gemini API key |

---

## 🚧 Future Improvements

* 🎯 Extract actual video transcript instead of URL prompt
* 🌍 Multi-language summaries
* 📊 Key points & bullet summaries
* 🧠 Sentiment analysis of video content
* 🎙️ Voice-based summarization

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙌 Acknowledgements

* Google Generative AI (Gemini)
* FastAPI
* React + Vite


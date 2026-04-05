from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

app = FastAPI()

# CORS Middleware for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, set to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body model
class VideoRequest(BaseModel):
    url: str

@app.get("/")
def read_root():
    return {"message": "YouTube Summarizer Backend is running"}

@app.post("/summarize")
def summarize_video(data: VideoRequest):
    try:
        video_url = data.url

        # Send prompt to Gemini
        prompt = f"Please summarize the main points of the following YouTube video: {video_url}"
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)

        return {"summary": response.text}
    except Exception as e:
        return {"error": f"Something went wrong: {str(e)}"}


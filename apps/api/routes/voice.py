"""
Voice endpoint - Speech-to-text transcription
"""
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from apps.api.models import VoiceTranscribeResponse
import base64
import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

# Lazy client initialization
_client = None

def get_client():
    global _client
    if _client is None:
        # Support both direct OpenAI API and NeuralDeep Hub
        api_key = os.getenv("OPENAI_API_KEY") or os.getenv("NEURALDEEP_API_KEY")
        base_url = os.getenv("NEURALDEEP_BASE_URL")  # Optional
        
        if base_url:
            _client = OpenAI(api_key=api_key, base_url=base_url)
        else:
            _client = OpenAI(api_key=api_key)
    return _client

@router.post("/voice_transcribe", response_model=VoiceTranscribeResponse)
async def voice_transcribe(file: UploadFile = File(...)):
    """
    Transcribe voice audio using Whisper-1
    """
    try:
        # Read audio file
        audio_content = await file.read()
        
        # Save temporarily (Windows compatible)
        import tempfile
        temp_fd, temp_path = tempfile.mkstemp(suffix=f"_{file.filename}")
        with os.fdopen(temp_fd, "wb") as f:
            f.write(audio_content)
        
        # Transcribe with Whisper
        client = get_client()
        with open(temp_path, "rb") as audio_file:
            transcription = client.audio.transcriptions.create(
                model="whisper-1",
                file=audio_file
            )
        
        # Clean up
        os.remove(temp_path)
        
        return VoiceTranscribeResponse(
            text=transcription.text,
            confidence=None
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transcription error: {str(e)}")

@router.post("/voice_synthesize")
async def voice_synthesize(text: str = Form(...)):
    """
    Synthesize text to speech (placeholder for TTS)
    """
    try:
        # TTS implementation would go here
        return {
            "message": "TTS not yet implemented",
            "text": text
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"TTS error: {str(e)}")


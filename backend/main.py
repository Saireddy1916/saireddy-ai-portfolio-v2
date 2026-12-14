from pathlib import Path
from contextlib import asynccontextmanager
from functools import lru_cache

import faiss
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sentence_transformers import SentenceTransformer
import requests


BASE_DIR = Path(__file__).resolve().parent
KNOWLEDGE_FILE = BASE_DIR / "knowledge.txt"

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

documents = []
index = None
model = None


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=500)


class ChatResponse(BaseModel):
    answer: str
    sources: list[str]


def load_knowledge():
    if not KNOWLEDGE_FILE.exists():
        raise FileNotFoundError("knowledge.txt not found")

    text = KNOWLEDGE_FILE.read_text(encoding="utf-8")

    chunks = [
        chunk.strip()
        for chunk in text.split("\n\n")
        if chunk.strip()
    ]

    if not chunks:
        raise ValueError("Knowledge base is empty")

    return chunks


def initialize_rag():
    global documents, index, model

    documents = load_knowledge()

    print("Loading embedding model...")
    model = SentenceTransformer(MODEL_NAME)

    print("Generating document embeddings...")
    embeddings = model.encode(
        documents,
        convert_to_numpy=True,
        normalize_embeddings=True,
    ).astype("float32")

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatIP(dimension)
    index.add(embeddings)

    print(f"RAG retrieval ready with {len(documents)} knowledge chunks")


@asynccontextmanager
async def lifespan(app: FastAPI):
    initialize_rag()
    yield


app = FastAPI(
    title="Sai Reddy Portfolio RAG API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def home():
    return {
        "status": "running",
        "message": "Sai Reddy Portfolio RAG API",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "documents": len(documents),
        "retrieval_ready": index is not None,
    }


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    if index is None or model is None:
        raise HTTPException(
            status_code=503,
            detail="RAG system is not initialized",
        )

    # STEP 1: Convert the user's question into an embedding
    query_embedding = model.encode(
        [request.message],
        convert_to_numpy=True,
        normalize_embeddings=True,
    ).astype("float32")

    # STEP 2: Retrieve the most relevant knowledge
    scores, indices = index.search(
        query_embedding,
        k=min(3, len(documents)),
    )

    relevant = [
        documents[int(i)]
        for i, score in zip(indices[0], scores[0])
        if i >= 0 and float(score) >= 0.30
    ]

    if not relevant:
        return ChatResponse(
            answer=(
                "I couldn't find reliable information about that "
                "in Sai's portfolio knowledge base."
            ),
            sources=[],
        )

    # STEP 3: Build context from retrieved information
    context = "\n\n".join(relevant)

    prompt = f"""
You are Ask Sai AI, the professional portfolio assistant for Sai Reddy.

Answer the user's question using ONLY the context provided below.

Rules:
- Be professional, friendly, and concise.
- Do not invent projects, achievements, or experience.
- If the context doesn't contain the answer, say you don't know.
- Keep answers clear and easy to understand.

CONTEXT:
{context}

USER QUESTION:
{request.message}

ANSWER:
"""

    # STEP 4: Generate an answer using local Ollama
    try:
        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "qwen2.5:1.5b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.2,
                    "num_predict": 250,
                },
            },
            timeout=120,
        )

        response.raise_for_status()
        result = response.json()

        answer = result.get("response", "").strip()

        if not answer:
            raise ValueError("Ollama returned an empty response")

        return ChatResponse(
            answer=answer,
            sources=["knowledge.txt"],
        )

    except requests.RequestException as error:
        print("Ollama connection error:", error)

        raise HTTPException(
            status_code=503,
            detail=(
                "Ollama is unavailable. Make sure Ollama is running "
                "and qwen2.5:1.5b is installed."
            ),
        )

    except ValueError as error:
        raise HTTPException(
            status_code=502,
            detail=str(error),
        )
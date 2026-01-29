FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

# Build deps for llama-cpp-python (it compiles from source).
RUN apt-get update && apt-get install -y --no-install-recommends \
        build-essential cmake curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Distilled GGUF model is mounted at runtime, not baked into the image.
ENV LLAMA_MODEL_PATH=/models/distilled.gguf

EXPOSE 8082

# Server entrypoint TBD — pending distillation pipeline output.
CMD ["python", "-c", "print('local-model: llama.cpp service - awaiting distilled model')"]

#!/bin/bash

# Check if Ollama is running
if ! curl -s http://localhost:11434/api/version > /dev/null; then
  echo "⚠️  Ollama is not running. Starting Ollama..."
  
  # Try to start Ollama
  if command -v ollama &> /dev/null; then
    ollama serve &
    OLLAMA_PID=$!
    echo "Started Ollama (PID: $OLLAMA_PID)"
    
    # Wait for Ollama to start
    echo "Waiting for Ollama to start..."
    for i in {1..10}; do
      if curl -s http://localhost:11434/api/version > /dev/null; then
        echo "Ollama is now running!"
        break
      fi
      sleep 1
      echo -n "."
    done
    
    if ! curl -s http://localhost:11434/api/version > /dev/null; then
      echo "Failed to start Ollama. Please start it manually with 'ollama serve'"
      exit 1
    fi
  else
    echo "Ollama is not installed or not in PATH. Please install Ollama from https://ollama.com/"
    exit 1
  fi
fi

# Check if gemma3 model is available
if ! curl -s -X POST http://localhost:11434/api/tags | grep -q "gemma3"; then
  echo "⚠️  gemma3 model not found. Pulling model..."
  ollama pull gemma3
fi

# Run GPTLint with the specified arguments
echo "🔍 Running GPTLint with Gemma 3..."
pnpm gptlint "$@"

# If we started Ollama, stop it
if [ -n "$OLLAMA_PID" ]; then
  echo "Stopping Ollama (PID: $OLLAMA_PID)"
  kill $OLLAMA_PID
fi

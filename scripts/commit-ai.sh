#!/bin/bash

# Check if there are staged changes
if [ -z "$(git diff --cached)" ]; then
  echo "No staged changes found. Please stage your changes with 'git add' first."
  exit 1
fi

# Temporarily disable lefthook
export LEFTHOOK=0

# Run the Node.js script to generate the commit message
node "$(dirname "$0")/generate-commit-message.js"

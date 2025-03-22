#!/bin/bash

# Check if there are staged changes
if [ -z "$(git diff --cached)" ]; then
  echo "No staged changes found. Please stage your changes with 'git add' first."
  exit 1
fi

# Temporarily disable lefthook
export LEFTHOOK=0

# Display commit types
echo "Select the type of change:"
echo "1. feat:     ✨  A new feature"
echo "2. fix:      🐛  A bug fix"
echo "3. docs:     📝  Documentation only changes"
echo "4. style:    💄  Changes that do not affect the meaning of the code"
echo "5. refactor: ♻️   A code change that neither fixes a bug nor adds a feature"
echo "6. perf:     ⚡️  A code change that improves performance"
echo "7. test:     ✅  Adding missing tests or correcting existing tests"
echo "8. build:    📦️  Changes that affect the build system or external dependencies"
echo "9. ci:       🎡  Changes to our CI configuration files and scripts"
echo "10. chore:    🔨  Other changes that don't modify src or test files"
echo "11. revert:   ⏪️  Reverts a previous commit"

# Get user selection
read -p "Enter the number of your choice: " selection

# Map selection to commit type
case $selection in
  1) type="feat" ;;
  2) type="fix" ;;
  3) type="docs" ;;
  4) type="style" ;;
  5) type="refactor" ;;
  6) type="perf" ;;
  7) type="test" ;;
  8) type="build" ;;
  9) type="ci" ;;
  10) type="chore" ;;
  11) type="revert" ;;
  *) 
    echo "Invalid selection"
    exit 1
    ;;
esac

# Run the Node.js script to generate the commit message
node "$(dirname "$0")/generate-commit-message.js" "$type"

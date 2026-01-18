#!/bin/bash
echo "=========================================="
echo "Starting Any Loans Local Setup..."
echo "=========================================="
echo ""

# Check for node_modules
if [ ! -d "node_modules" ]; then
    echo "1. Installing libraries..."
    npm install
else
    echo "1. Libraries already installed."
fi

echo ""
echo "2. Launching Application..."
npm start
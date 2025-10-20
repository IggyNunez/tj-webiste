#!/bin/bash

echo "========================================"
echo " Lovely Dark & Deep - Firebase Deploy"
echo "========================================"
echo ""

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "Firebase CLI not found!"
    echo ""
    echo "Installing Firebase CLI..."
    npm install -g firebase-tools
    echo ""
fi

# Check if logged in
echo "Checking Firebase login status..."
if ! firebase projects:list &> /dev/null; then
    echo ""
    echo "Please login to Firebase..."
    firebase login
fi

echo ""
echo "========================================"
echo " Deploying to Firebase..."
echo "========================================"
echo ""

firebase deploy --only hosting

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo " SUCCESS! Your site is now live!"
    echo "========================================"
    echo ""
    echo "Check your Firebase Console for the URL"
    echo ""
else
    echo ""
    echo "========================================"
    echo " Deployment failed!"
    echo "========================================"
    echo ""
    echo "Please check the error messages above"
    echo "and ensure you've configured .firebaserc"
    echo "with your project ID."
    echo ""
fi

@echo off
echo Adding all files to git...
git add .

echo Committing changes...
git commit -m "Add hero video, local images, and deployment configuration"

echo Pushing to GitHub...
git push origin main

echo Done!
pause


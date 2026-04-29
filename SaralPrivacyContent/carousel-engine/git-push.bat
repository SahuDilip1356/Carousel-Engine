@echo off
cd /d "c:\Users\dilip\OneDrive\Desktop\Product Dev\DPDP\Branding\SaralPrivacyContent"
echo === Adding carousel-engine directory ===
git add carousel-engine
echo.
echo === Git status ===
git status --short carousel-engine
echo.
echo === Committing ===
git commit -m "Add SaralPrivacy Carousel Engine - 8-slide Instagram carousel generator with brand compliance"
echo.
echo === Pushing to origin ===
git push origin main
echo.
echo === Done ===
pause

# Sprachwerk
A German self-study studio with 36 lessons across A1–C2. Each lesson combines German audio, listening comprehension, dictation and an open speaking prompt. Phrases enter a spaced-repetition deck. Progress and written notes are saved in this browser. Microphone practice uses temporary recordings. Voice availability depends on the operating system and browser.
## GitHub Pages
The project site URL is https://akkaguwy.github.io/sprachwerk/.
In Settings → Pages select GitHub Actions. Run the Publish German studio workflow from Actions, or push another commit to main. The workflow publishes the contents of dist. HTTPS enables microphone recording where supported.
## Local use
Run python -m http.server 8000 --directory dist and open http://localhost:8000.
## Course content
Edit dist/course.js to add lessons. Each level has a title and lessons. Each lesson has a title, goal, tip, bilingual pairs, speaking challenge and model answer. Preserve existing level and lesson order when updating an active course because progress is keyed by lesson position.

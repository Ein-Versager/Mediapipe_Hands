# Rock, Paper, Scissors with MediaPipe
A Rock, Paper, Scissors game played in a web browser, where you compete against the computer by showing hand gestures to your camera. This program was created for educational purposes.

### What does it contain?
- Hand tracking via MediaPipe Hand Landmarker
- Score counter
- Translations in Russian, German, Polish and English

### Running
You need a camera and an internet connection (MediaPipe is loaded online).

Download the files into a single directory, then start a local server in that directory (e.g., by running `python3 -m http.server 8000` in your terminal). To open the game, enter `http://localhost:8000/template.html` into your web browser. The page will ask for access to your camera, which it needs to work correctly.

### Limits

-  Hand Landmarker works best when the hand faces the camera directly/vertically in good lighting. Lag or missed detections can occur at steep angles or in low light.
-  You may occasionally see `CORS / SOP block: file:/// accessing http://localhost:8000` in the console. It usually does not break site and can be safely ignored, if something looks stuck, try a hard refresh (`Ctrl+Shift+R`).

Non-blocking quirks may be cleaned up in a future update.
  
### Learning
Built over about a month while learning how to integrate camera input, gesture detection, and documentation research. Along the way, I also wrote roughly 200 lines of notes and practice files covering arrow functions, promises, method chaining and more.

### AI
I used the Claude Sonnet 5.6 model to help create CSS styles, handle translations and debug more complex code.
The code responsible for hand tracking and gesture recognition is my own work, based on documentation and projects by other creators. I plan to add translations to my other websites too, as this was one of the more challenging things to figure out.

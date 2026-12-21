# MediaPipe_Hands

This is a small extracurricular project based on MediaPipe Hand Landmarker, powered by machine learning, featuring a basic Rock-Paper-Scissors game against a random computer choice. It was created solely for personal educational purposes and is still in slow, ongoing development.

## What's next?

Planned features:
- Adding website styling.
- Adding English language support.
- Improving gesture detection so it is smoother.
- Adjusting the on-screen label so it does not cover half of the camera view.

## Download

Download the four core files into a single directory, start a local server (for example, `python3 -m http.server 8000` in your terminal), and open the project in a browser. A local server is required because some browsers block files loaded directly from disk due to Same-Origin Policy / CORS restrictions. After opening `template.html`, the page will ask for camera access. The app keeps track of the last detected gesture and can sometimes get stuck on it, which I plan to fix later.

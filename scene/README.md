# The Phở Shop Across the Street

[![A desk by a rainy window with a phở shop across the street](../assets/rain.webp)](rain.js)

Open `index.html` in a browser to watch the animation. It runs without any dependencies. Add `?still` to the URL to pause on frame 15.

The scene loops every eight seconds. Each of the 96 frames starts on a 320 × 112 canvas and scales up to four times its original size. Four functions in [rain.js](rain.js) draw the scene.

- `skyline` draws the street, the phở sign and the falling rain.
- `room` adds the room, the window frame and the drops on the glass.
- `furniture` draws the desk lamp, CRT monitor and cup of noodles.
- `listener` draws the person at the desk.

Each frame starts with the same random seed so the buildings and wires stay put as the rain falls. To see the scene four seconds into the loop, open the still version and run `paint(0.5)` in the browser console.

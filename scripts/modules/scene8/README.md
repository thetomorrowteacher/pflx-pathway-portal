# The scene in "Game Scene in 8 Steps"

`scene8.js` draws the street scene in the lesson page "One scene, 8 steps". `set(0)` is plain blocks. `set(1)` to `set(8)` add one layer each. All of it is made in code with three.js 0.169.0.

To rebuild `modules/core/scene8.js` after an edit, work in an empty folder:

    npm i three@0.169.0 esbuild
    cp <repo>/scripts/modules/scene8/scene8.js .
    npx esbuild scene8.js --bundle --minify --format=iife --global-name=PFLX_SCENE8 --outfile=<repo>/modules/core/scene8.js

`modules/core/assets/scene8-0.jpg` to `scene8-8.jpg` are stills of each step. Students see them while the scene loads, and on a device with no 3D. Take them again if the scene changes.

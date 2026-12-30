# Portfolio — 2D canvas platformer

A portfolio built as a side-scroller on Canvas 2D (plain JS + webpack).

## Getting started

    npm install
    npm start        # dev server
    npm run build    # build into build/

## Structure

    src/
      index.js    entry point
      game.js     main loop, game lifecycle
      config.js   settings + all texts (Msgs)
      assets.js   png/mp3 preloading
      level.js    parallax background (12 layers)
      me.js       character and controls (A/D, touch)
      texts.js    project texts, navigation
      visuals.js  project diagrams and mockups drawn on the canvas
      case.js     the STAR case tooltip
      sprite.js, frames.js   sprites and animation
      sounds.js, fps.js, utils.js, shared.js
      css/index.css
      index.html  page template
    img/          sprites and background layers
    sound/        forest.mp3

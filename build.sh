#!/bin/bash

npx google-closure-compiler \
--language_in ECMASCRIPT5_STRICT \
--language_out ECMASCRIPT5_STRICT \
--warning_level VERBOSE \
--compilation_level SIMPLE_OPTIMIZATIONS \
--js "src/js/Dice.js" \
--js "src/js/DiceApp.js" \
--js "src/js/Desktop.js" \
--js_output_file "src/js/log.js" && echo "OK";
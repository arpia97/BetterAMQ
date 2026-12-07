# BetterAMQ

BetterAMQ is a userscript for Anime Music Quiz. It redesigns the home screen, lobbies, gameplay, chat and Song Library, with a compact standings table and shared hearts for team Lives games.

## Install

Open the install link with a userscript manager such as Tampermonkey, confirm the installation, then reload AMQ. [Install BetterAMQ](https://raw.githubusercontent.com/arpia97/BetterAMQ/main/BetterAMQ.user.js)

If you used **AMQ Main Screen**, disable that script when you switch to BetterAMQ. BetterAMQ starts at version 1.0.0 and uses the existing browser preferences.

## Updates

With automatic updates enabled, your userscript manager checks this repository on its usual schedule. You can also run the manager's update check manually.

To publish an update, edit `BetterAMQ.user.js` on `main`. GitHub Actions checks the JavaScript, increments the patch version if needed, and publishes the matching update metadata. To choose a major or minor release, set a higher `@version` in the script before pushing.

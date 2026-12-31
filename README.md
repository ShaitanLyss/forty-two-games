# Forty-two games to find your main

A League of Legends plan in one page: five champions, three roles, seven blocks of six games. Each game is scored from its match data, and the averages show which role suits you.

**[Open the page](https://shaitanlyss.github.io/forty-two-games/)**

The art, colours, particles and minimap follow the role and champion you're reading about. Scores come from `src/results.json` and the stories in `src/games.mjs`.

## Build

Needs Node, no dependencies.

```bash
cd src && node build.mjs
```

This writes a single offline file, `forty-two-games.html`. Every push to `main` builds and deploys the page with GitHub Actions.

- `src/content.mjs`: champion guides
- `src/build.mjs`: page structure and everything else you read
- `src/style.css`, `src/page.js`: look and scroll themes
- `src/rules.mjs`: the four scoring rules
- `src/results.json`: points and comparisons. A local script (`src/research`, not in this repo) writes it from match timelines
- `src/games.mjs`: the story of each game

To add a game: regenerate `results.json`, write the story for the new entry in `games.mjs`, then build. The build stops if a story is missing or a headline no longer fits the data.

## Credits

Guides that informed the advice are linked at the bottom of the page. Fonts are Marcellus and Alegreya Sans, under the SIL Open Font License.

Forty-two games isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc. Champion art and icons are Riot's, and no licence to them is given here.

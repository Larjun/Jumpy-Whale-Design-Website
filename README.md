# Jumpy Whale Design

The livery gallery at [design.jumpywhale.com](https://design.jumpywhale.com). Built with React, Vite
and Tailwind. Photos live on ImageKit.

## Run it

```sh
npm install
npm run dev      # local site
npm run build    # production build in dist/
npm run lint
npm run format
```

`.env` holds the ImageKit address. Vercel deploys every push to `main`.

## Add a livery

1. Upload the photos to the `liveries` folder on ImageKit, named `<photoName>_1.jpg`,
   `<photoName>_2.jpg` and so on, with no gaps.
2. Add a line to `src/livery_list.csv`. Don't use commas inside a name.

| Column         | What it is                                                     |
| -------------- | -------------------------------------------------------------- |
| `id`           | The next number. It is also the address, such as `/livery/54`. |
| `team`, `game` | A code from `src/data/names.json`                              |
| `isItasha`     | `TRUE` or `FALSE`                                              |
| `photoCount`   | How many photos there are                                      |
| `link`         | Download page. Leave it empty if there isn't one.              |
| `thumbnailImg` | Number of the photo to show first                              |
| `isFeatured`   | `TRUE` shows it on the home page                               |

For a new team, add its code and name to `src/data/names.json`. Add it under `filters` too if it
should have its own page.

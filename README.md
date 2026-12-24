# Jumpy Whale Design

The livery gallery at [design.jumpywhale.com](https://design.jumpywhale.com). Built with React and
Vite. Photos live on ImageKit.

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
| `class`        | `HYPER` (Hypercar or GTP), `LMP3` or `GT3`                     |
| `isItasha`     | `TRUE` or `FALSE`                                              |
| `photoCount`   | How many photos there are                                      |
| `link`         | Download page. Leave it empty if there isn't one.              |
| `thumbnailImg` | Number of the photo to show first                              |
| `isFeatured`   | `TRUE` shows it in the carousel on the home page               |

The livery count, filters, tags and "More liveries" all update from this list.

For a new team or class, add its code and name to `src/data/names.json`, and an address for it under
`filters`.

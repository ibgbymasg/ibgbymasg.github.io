// Games with "show": true in games.json. Used to build /games/<slug>/ pages.
import { readFileSync } from "node:fs";
const games = JSON.parse(readFileSync(new URL("./games.json", import.meta.url)));
export default games.filter((g) => g.show);

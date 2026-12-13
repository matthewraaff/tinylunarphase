# tinyLunarPhase
A _very_ minimal Javascript library for working out the current lunar phase.

## Examples
To get started, you can either directly import lunar.js to your HTML file or use a package manager like Deno or npm.

```js
import { getMoonPhase } from './src/lunar.js';

const date = new Date('2024-02-28');
const moonPhase = getMoonPhase(date);
// { text: 'Waning Gibbous', emoji: '🌖' }
```

You can find a better example in [the examples folder](demos/index.html)

## Contributions
I accept contributions. This project is quite minimal, and I would like to keep it that way for now, but bug-fixes, documentation and smaller new features are great.

## License
BSD 3-Clause - Check [LICENSE](LICENSE) for more details.
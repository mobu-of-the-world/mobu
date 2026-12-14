# Welcome all of your contribution!

## How to start development

### `npm start`

Runs the app in the development mode.<br />
Open [http://localhost:5173/](http://localhost:5173/) to view it in your browser.

The page will reload when you make changes.

### `npm run lint`

Checks JavaScript and TypeScript files with oxlint. Run `npm run format:check` to check formatting with dprint.

### `npm test`

Launches the test runner.\
See the section about [Test runner](https://nodejs.org/docs/latest-v26.x/api/test.html) for more information.

### `npm run test:e2e`

Run the Chromium smoke tests against a production build. Install Chromium first with `npx playwright install chromium`.

### `npm run build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

## How to run repl

```js
❯ node
> const { shuffleArray } = await import('./src/common/listHelpers.ts');
undefined
> shuffleArray([1, 2, 3, 4, 5]);
[ 4, 2, 1, 3, 5 ]
> shuffleArray([1, 2, 3, 4, 5]);
[ 3, 2, 1, 4, 5 ]
```

## How to update contributors list

Members will update the list with this command after merging your PR.

```bash
npx all-contributors add YOUR_NAME code,YOUR_TOPIC
npx all-contributors generate
```

See the detail at https://allcontributors.org/docs/en/emoji-key

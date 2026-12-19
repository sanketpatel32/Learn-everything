# Data structures and system design roadmaps

This Next.js app has 53 data structures and algorithms lessons, 32 system design lessons and 20 worked examples. Pick a track, expand a category and open a lesson. Use Tab to move between entries, Enter or Space to open one and Escape to close a lesson.

## Run locally

Use Node.js 24 and npm. From the project root, run the following commands and open [localhost:3000](http://localhost:3000).

```sh
npm ci
npm run dev
```

The lesson text and diagrams live in the repository. Video links open external sites. No database or login is required.

## Check a change

```sh
npm test
npm run typecheck
npm run lint
npm run build -- --webpack
npm start
```

The tests walk all three roadmaps, reject duplicate IDs and check that every published lesson can be opened from a leaf. They also check that the [video index](src/data/topicVideoLinks.ts) uses HTTPS and refers to existing lessons. They do not contact the video provider.

## Add a lesson

1. Follow the [topic guide](AGENT.md) and add a typed module in [topics](src/data/topics/).
2. Import the module into [topicContent.ts](src/data/topicContent.ts) and register it under a unique ID.
3. Add a leaf with the same ID in [roadmap.ts](src/data/roadmap.ts). Parent entries expand their children. Give an overview lesson a separate leaf, as in Arrays & Strings.
4. Add a video link if available and run the checks above. Only use reviewed, trusted diagram markup because the detail view renders SVG directly.

# Dog Breeds App

A Vue learning project for browsing dog breeds and viewing breed details.

The interface includes a searchable breed list, detail routes, random images from the [Dog API](https://dog.ceo/dog-api/), and descriptions requested from Wikipedia. It includes loading, error and empty states.

## Status

The current dependency manifest lists Vue but omits packages imported by the application: Vue Router, TanStack Vue Query and Naive UI. A fresh install therefore cannot build the current source until the dependency versions are restored and verified. Wikipedia descriptions may fall back to generic text when a request fails.

## Development

The project uses Vite. Once the missing dependencies are resolved, use `npm install`, `npm run dev`, and `npm run build`. No live demo is linked in the repository.

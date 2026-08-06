# Content images

Screenshots and the headshot live here so they sit next to the data that
references them, and so Next.js can optimise them via static `import`.

## Add a project screenshot

1. Drop the file in this folder, e.g. `getfives.png`.
2. In `content/projects.ts`, import it and set it as the project's `image`:

   ```ts
   import getfivesShot from "./images/getfives.png";
   // ...
   image: getfivesShot,
   ```

## Add the headshot

1. Drop the file here, e.g. `headshot.jpg`.
2. In `content/profile.ts`:

   ```ts
   import headshot from "./images/headshot.jpg";
   export const photo: StaticImageData | null = headshot;
   ```

Next.js reads the intrinsic width/height from the static import and generates a
blur-up placeholder automatically — no manual dimensions needed.

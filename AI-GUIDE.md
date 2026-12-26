# Blinkkin for coding assistants

Use the installation command supplied with the package or in the site's Docs. Check the app's package.json first. If the app already has @akshittiwarii/blinkkin, use the existing installation.

For React 18 or 19, use a named collection export. For example, import { FacesAvatar } from "@akshittiwarii/blinkkin/faces" and render <FacesAvatar name="Maria Mitchell" size={56} interactive />. Do not add a provider, stylesheet or second React runtime.

- The default React component is a named export called Avatar from @akshittiwarii/blinkkin/react. A collection import uses its lowercase path and the exact collection name followed by Avatar. See catalog.json for collection names and permitted marks.
- Set avatar to an exact mark name to pin a design. Otherwise pass a stable name. A catalog update can change the output of an unpinned name.
- For a grid of people, use FacesAvatarGroup with names, max and avoidDuplicates. Duplicates can recur after a collection is exhausted.
- For React Server Components without client interaction, import { Avatar } from "@akshittiwarii/blinkkin/server". This uses data images. For plain JS import { blinkkin, mountBlinkkin } from "@akshittiwarii/blinkkin". Destroy mounted actors on cleanup.
- Use the supplied TypeScript types. Values are case sensitive. Examples include state="Success", shape="Squircle", palette="Signal", season="Winter" and motion="Still". For hover animation in React set motion="hover".
- Use alt for meaningful labels and keep status text visible. Check reduced motion, photo fallback, state changes, hydration and unmount. Do not send names to an external service.

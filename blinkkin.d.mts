export type Mark = "Pivot" | "Ribbon" | "Tandem" | "Echo" | "Facet" | "Ping" | "Aside" | "Relay" | "Keep" | "Cheer" | "Tempo" | "Scout" | "Bravo" | "Drift" | "Detour" | "Query" | "Bang" | "Join" | "Count" | "Mention" | "Pause" | "Split" | "Note" | "Quote" | "Stack" | "Ratio" | "Equal" | "Insert" | "Dash" | "More" | "Nib" | "Roller" | "Vector" | "Swatch" | "Crop" | "Frame" | "Measure" | "Chisel" | "Pinch" | "Flash" | "Curve" | "Mist" | "Cut" | "Wash" | "Loom" | "Hush" | "Loop" | "Groove" | "Booth" | "Beat" | "Amp" | "Solo" | "Reel" | "Fader" | "Take" | "Keys" | "Crate" | "Wave" | "Cue" | "Broadcast" | "Dotcom" | "Pocket" | "Arcade" | "Click" | "Shift" | "Cache" | "Chip" | "Cable" | "Beam" | "Battery" | "Rack" | "Lens" | "Print" | "Pad" | "Signal" | "Folio" | "Index" | "Letter" | "Scribe" | "Edition" | "Spine" | "Leaflet" | "Tab" | "Scroll" | "Date" | "Clip" | "Copy" | "Memo" | "Box" | "Draft" | "North" | "Route" | "Marker" | "Home" | "Portal" | "Turn" | "Rise" | "Fetch" | "Fork" | "Flag" | "Globe" | "Sweep" | "Ladder" | "Bridge" | "Exit" | "Muse" | "Page" | "Pilot" | "Vibe" | "Noon" | "Pixel" | "Nova" | "Lux" | "Pace" | "Mira" | "Rue" | "Lark" | "Tess" | "Ivy" | "Neo" | "Iris" | "Orbit" | "Plex" | "Spool" | "Grid" | "Fuse" | "Knot" | "Prism" | "Ripple" | "Twist" | "Plume" | "Mosaic" | "Vault" | "Crest" | "Bloom" | "Laurel" | "Seal" | "Prize" | "Crown" | "Medal" | "Bolt" | "Spark" | "Token" | "Pass" | "Gift" | "Tag" | "Bag" | "Cart" | "Tip" | "Rocket" | "Hello" | "Glee" | "Hmm" | "Blush" | "Wow" | "Phew" | "Ouch" | "Quirk" | "Sleepy" | "Hooray" | "Chill" | "Doubt" | "Gasp" | "Lucky" | "Flushed" | "Focus" | "Cheers" | "Giggle" | "Mellow" | "Puzzled" | "Shell" | "Volt" | "Duet" | "Ticker" | "Meter" | "Codec" | "Bot" | "Core" | "Router" | "Modem" | "Badge" | "Deck" | "Dial" | "Switch" | "Drive" | "Inbox" | "Patch" | "Pointer" | "Channel" | "Dock" | "Byte" | "Wizard" | "Quest" | "Bop" | "Shade" | "King" | "Hood" | "Coder" | "Ranger" | "Brush" | "Gamer" | "Trek" | "Junior" | "Chief" | "Cloud" | "Sail" | "Glitch" | "Latch" | "Bento" | "Comet" | "Rotor" | "Offset" | "Synapse" | "Helix" | "Fold" | "Quilt" | "Vortex" | "Optic" | "Nest" | "Chime" | "Knurl" | "Delta" | "Woven" | "Burst" | "Halo" | "Strata" | "Lattice" | "Pillar" | "Turbine" | "Petal" | "Branch" | "Terminal" | "Braces" | "Beacon" | "Database" | "Timer" | "Shield" | "Key" | "Lock" | "Tools" | "Cube" | "Link" | "Chart" | "Ticket" | "Compass" | "Wallet" | "Bell" | "Filter" | "Bin" | "Mug" | "Satin" | "Fluorite" | "Flux" | "Ion" | "Sonar" | "Reef" | "Vinyl" | "Trefoil" | "Lumen" | "Eddy" | "Silk" | "Tidal" | "Aster" | "Axon" | "Glint" | "Phase" | "Caldera" | "Orbitals" | "Hertz" | "Velvet" | "Command" | "Return" | "Eject" | "ShiftKey" | "Spacebar" | "Tabulate" | "Escape" | "Option" | "Erase" | "Caps" | "Hotkey" | "Unmute" | "Rewind" | "Capture" | "Compose" | "Beaconhill" | "Summit" | "Mirage" | "Fjord" | "Metro" | "Oasis" | "Liftoff" | "Tundra" | "Mesa" | "Crossing" | "Breeze" | "Haven" | "BlueMoon" | "Highlands" | "Sundown"
export type State = 'Idle' | 'Loading' | 'Success' | 'Error' | 'Empty' | 'Offline' | 'Searching' | 'Uploading' | 'Locked' | 'Lost' | 'Maintenance' | 'New message'
export type Shape = 'Native' | 'Circle' | 'Squircle' | 'Square'
export type Palette = 'Original' | 'Signal' | 'Porcelain' | 'Arcade' | 'Espresso' | 'Cherry' | 'Alpine' | 'Mauve' | 'Sherbet' | 'Print' | 'Meadow' | 'Clay' | 'Rouge' | 'Citrus' | 'Mint' | 'Graphite'
export type Collection = "Identity" | "Actions" | "Feedback" | "Type" | "Studio" | "Sound" | "Hardware" | "Paper" | "Directions" | "Faces" | "Emblems" | "Rewards" | "Reactions" | "Modules" | "Bitmaps" | "Patterns" | "Workspace" | "Prisms" | "Keycaps" | "Postcards"
export interface Options {
  shape?: Shape
  palette?: Palette
  size?: number
  speed?: number
  accent?: string
  eyes?: string
  marks?: 'Auto' | 'Always' | 'Never'
  mirror?: 'On' | 'Off'
  season?: 'Auto' | 'None' | 'Spring' | 'Summer' | 'Autumn' | 'Winter'
  motion?: 'Animated' | 'Still'
}
export interface InteractiveOptions extends Options { area?: Element; interactive?: boolean }
export interface Actor {
  setState(state: State | number): void
  run<T>(task: () => Promise<T> | T, options?: {pending?: State; isEmpty?: (value: T) => boolean}): Promise<T>
  destroy(): void
}
export declare const states: readonly State[]
export declare const regions: readonly Collection[]
export declare const cards: ReadonlyArray<{name: Mark; r: number; use: string; color: string; story: string}>
export declare function getBlinkkin(seed: string, collection?: Collection): number
/** Create an animated SVG avatar from a seed and a state.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export declare function blinkkin(seed: Mark | string, state?: State | number, options?: Options): string
export declare function trackBlinkkin(root: SVGSVGElement, area?: Element): () => void
/** Mount an interactive SVG avatar in a host element.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export declare function mountBlinkkin(el: Element, seed: Mark | string, state?: State | number, options?: InteractiveOptions): Actor

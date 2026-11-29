// The list of achievements (ADR 0019). Client-safe: no server imports.
// Hidden achievements show as "???" until earned. Adding one is a code change only;
// ids must match the shape checked in supabase/migrations/010_achievements.sql.

export const EXPO_67_ID = "expo-67";

export const ACHIEVEMENTS = [
  { id: "bird-whisperer", icon: "🐦", title: "Bird whisperer", description: "Hovered over a martlet until it spoke.", hidden: true },
  { id: "chatterbox", icon: "🗣️", title: "Chatterbox", description: "Heard 10 different martlet quotes.", hidden: true },
  { id: "fruit-inspector", icon: "🍎", title: "Fruit inspector", description: "Checked out a photo hanging on your tree.", hidden: true },
  { id: "time-traveller", icon: "⏳", title: "Time traveller", description: "Previewed your tree at another growth stage.", hidden: true },
  { id: "new-angle", icon: "🧭", title: "New angle", description: "Tilted or rotated the campus map.", hidden: true },
  { id: "night-owl", icon: "🦉", title: "Night owl", description: "Opened Martlet between 2 and 5 a.m. Go to sleep.", hidden: true },
  { id: "old-school", icon: "🎮", title: "Old school", description: "Entered ↑ ↑ ↓ ↓ ← → ← → B A.", hidden: true },
  { id: "field-trip", icon: "🚌", title: "Field trip", description: "Visit an off-campus landmark on the map.", hidden: false },
  { id: "tourist", icon: "🗺️", title: "Tourist", description: "Explore every landmark on the map.", hidden: false },
  { id: "red-pocket", icon: "🧧", title: "Lucky red pocket", description: "Opened a pile of red pockets in the Chinese New Year theme.", hidden: true },
  { id: "shake-it-off", icon: "📳", title: "Shake it off", description: "Shook loose the photos other students shared at a landmark.", hidden: true },
  { id: "enhance", icon: "🔍", title: "Enhance!", description: "Zoomed all the way into a landmark photo.", hidden: true },
  { id: "high-flyer", icon: "🪽", title: "High flyer", description: "Scored 10 in Martlet Flight.", hidden: true },
  { id: "birds-eye-view", icon: "🦅", title: "Bird’s-eye view", description: "Visited every landmark from the air in Martlet Skies.", hidden: true },
  { id: "through-the-gates", icon: "🏛️", title: "Through the gates", description: "Flew low over the Roddick Gates in Martlet Skies.", hidden: true },
  { id: "cloud-nine", icon: "☁️", title: "Cloud nine", description: "Climbed as high as Martlet Skies goes.", hidden: true },
  { id: "heritage-tour", icon: "🗺️", title: "Heritage tour", description: "Flew past all four landmarks in one Martlet Flight run.", hidden: true },
  { id: "round-the-block", icon: "🏁", title: "Round the block", description: "Drove a full lap of Sherbrooke, University, Pine and McTavish in Martlet Drift.", hidden: true },
  { id: "sideways-society", icon: "🔥", title: "Sideways society", description: "Reached a ×5 drift combo.", hidden: true },
  { id: "natural", icon: "🃏", title: "Natural", description: "Was dealt a blackjack.", hidden: true },
  { id: "secret-word", icon: "🪶", title: "Secret word", description: "Typed the magic word. Feathers everywhere.", hidden: true },
  { id: "mcgill-birthday", icon: "🎂", title: "Happy birthday, McGill", description: "Opened Martlet on March 31, the day McGill got its charter in 1821.", hidden: true },
  { id: "chameleon", icon: "🎨", title: "Chameleon", description: "Tried three different themes.", hidden: true },
  { id: "lights-out", icon: "🌙", title: "Lights out", description: "Switched Martlet to dark mode.", hidden: true },
  { id: "leaf-blower", icon: "🍂", title: "Leaf blower", description: "Swept away a leaf pile in the Fall theme.", hidden: true },
  { id: "snow-day", icon: "⛄", title: "Snow day", description: "Melted a snowman in the Winter theme.", hidden: true },
  { id: "rubber-ducky", icon: "🦆", title: "Rubber ducky", description: "Popped a rubber duck in the Summer theme.", hidden: true },
  { id: EXPO_67_ID, icon: "67", title: "67", description: "Upload a challenge photo at the Expo 67 Biosphère.", hidden: false },
  // Discoveries around the newer features (ADR 0061).
  { id: "fashionably-late", icon: "⌚", title: "Fashionably late", description: "Joined a meetup that was already happening.", hidden: true },
  { id: "memory-lane", icon: "📸", title: "Memory lane", description: "Looked back at past meetups.", hidden: true },
  { id: "guided-tour", icon: "🐦", title: "Show me around", description: "Finished Marty’s tour.", hidden: true },
  { id: "pin-point", icon: "📍", title: "Pin-point", description: "Picked a meetup spot on the map.", hidden: true },
  { id: "campus-cruiser", icon: "🏫", title: "Campus cruiser", description: "Drove a full lap of the campus track in Martlet Drift.", hidden: true },
  { id: "ghost-buster", icon: "👻", title: "Ghost buster", description: "Beat the ghost you were racing in Martlet Drift.", hidden: true },
  { id: "photo-finish", icon: "🏆", title: "Photo finish", description: "Won a live Drift race against friends.", hidden: true },
  { id: "extra-gravy", icon: "🍟", title: "Extra gravy", description: "Typed the city’s favourite dish. Poutine everywhere.", hidden: true },
  { id: "dizzy-marty", icon: "😵‍💫", title: "Dizzy Marty", description: "Tapped Marty so fast he did a barrel roll.", hidden: true },
  { id: "marathon", icon: "🏃", title: "Marathon session", description: "Host a meetup that lasts 6 hours or more.", hidden: false },
  { id: "regular-spot", icon: "📌", title: "Regular spot", description: "Host a meetup at one of the Places.", hidden: false },

  // Activity ladders (ADR 0020): earned server-side from real activity counts
  // (see lib/activity-achievements.ts), not from browser triggers.
  { id: "nest-builder", icon: "🪺", title: "Nest builder", description: "Host your first meetup.", hidden: false },
  { id: "flock-leader", icon: "🎤", title: "Flock leader", description: "Host 5 meetups.", hidden: false },
  { id: "first-flight", icon: "🐣", title: "First flight", description: "Peck (join) your first meetup.", hidden: false },
  { id: "flock-regular", icon: "🤝", title: "Flock regular", description: "Peck 10 meetups.", hidden: false },
  { id: "cheerful-martlet", icon: "👏", title: "Cheerful martlet", description: "Flap your first meetup.", hidden: false },
  { id: "standing-ovation", icon: "🎉", title: "Standing ovation", description: "Flap 25 meetups.", hidden: false },
  { id: "campus-explorer", icon: "📍", title: "Campus explorer", description: "Unlock 3 landmarks.", hidden: false },
  { id: "full-bloom", icon: "🌸", title: "Full bloom", description: "Unlock every landmark.", hidden: false },
  { id: "trendsetter", icon: "🔥", title: "Trendsetter", description: "Share your first trend.", hidden: false },
  { id: "campus-taste", icon: "🏆", title: "Campus taste", description: "Collect 10 likes on trends you shared.", hidden: false },
  { id: "open-studio", icon: "🎨", title: "Open studio", description: "Make your creator profile.", hidden: false },
  { id: "gallery", icon: "🖼️", title: "Gallery", description: "Add 3 works to your creator portfolio.", hidden: false },
  { id: "patron", icon: "💌", title: "Patron of the arts", description: "Send your first commission request.", hidden: false },
  { id: "commissioned", icon: "🤝", title: "Commissioned", description: "Accept a request as a creator.", hidden: false },
  { id: "market-day", icon: "🛍️", title: "Market day", description: "Post your first marketplace listing.", hidden: false },
  { id: "sold", icon: "💰", title: "Sold!", description: "Mark a listing as sold.", hidden: false },
  { id: "island-hopper", icon: "🎡", title: "Island hopper", description: "Unlock La Ronde, the Casino and the Expo 67 Biosphère on Parc Jean-Drapeau.", hidden: false },
  { id: "old-port-regular", icon: "⚓", title: "Old Port regular", description: "Unlock the Old Port, its Clock Tower and the Grande Roue.", hidden: false },
  { id: "over-the-mountain", icon: "🎓", title: "Over the mountain", description: "Unlock Université de Montréal and Polytechnique, our neighbours across Mount Royal.", hidden: false },
  { id: "ring-bearer", icon: "💍", title: "Ring bearer", description: "Unlock The Ring at Place Ville Marie.", hidden: false },
  { id: "foodie", icon: "🍜", title: "Foodie", description: "Favourite 5 food spots in Places.", hidden: false },
  { id: "cafe-crawler", icon: "☕", title: "Café crawler", description: "Favourite 3 cafés in Places.", hidden: false },
  { id: "scout", icon: "🧭", title: "Scout", description: "Get a place you suggested onto the map.", hidden: false },
  { id: "cartographer", icon: "🗺️", title: "Cartographer", description: "Get 3 places you suggested onto the map.", hidden: false },
] as const;

export type Achievement = (typeof ACHIEVEMENTS)[number];
export type AchievementId = Achievement["id"];

const BY_ID = new Map<string, Achievement>(ACHIEVEMENTS.map((a) => [a.id, a]));

export function isAchievementId(value: unknown): value is AchievementId {
  return typeof value === "string" && BY_ID.has(value);
}

export function getAchievement(id: AchievementId): Achievement {
  return BY_ID.get(id)!;
}

/** Result of trying to earn an achievement. "guest" = not saved to an account (signed out or demo mode). */
export type EarnResult = "new" | "already" | "guest" | "invalid" | "error";

/** Earned achievement ids mapped to when they were earned (ISO date). */
export type EarnedMap = Partial<Record<AchievementId, string>>;

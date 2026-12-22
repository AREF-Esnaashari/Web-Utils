/**
 * Emoji Picker: a bundled, offline emoji list with names and search keywords,
 * plus search, code point and skin-tone helpers. DOM-free.
 */

export interface EmojiEntry {
    emoji: string;
    name: string;
    keywords: string[];
    category: EmojiCategoryId;
    /** Supports Fitzpatrick skin-tone modifiers. */
    tone: boolean;
}

export type EmojiCategoryId = "smileys" | "people" | "animals" | "food" | "travel" | "activities" | "objects" | "symbols" | "flags";

export const EMOJI_CATEGORIES: readonly { id: EmojiCategoryId; name: string }[] = [
    { id: "smileys", name: "Smileys & Emotion" },
    { id: "people", name: "People & Body" },
    { id: "animals", name: "Animals & Nature" },
    { id: "food", name: "Food & Drink" },
    { id: "travel", name: "Travel & Places" },
    { id: "activities", name: "Activities" },
    { id: "objects", name: "Objects" },
    { id: "symbols", name: "Symbols" },
    { id: "flags", name: "Flags" },
];

export const SKIN_TONES = [
    { id: "default", name: "Default", modifier: "" },
    { id: "light", name: "Light", modifier: "\u{1F3FB}" },
    { id: "medium-light", name: "Medium-light", modifier: "\u{1F3FC}" },
    { id: "medium", name: "Medium", modifier: "\u{1F3FD}" },
    { id: "medium-dark", name: "Medium-dark", modifier: "\u{1F3FE}" },
    { id: "dark", name: "Dark", modifier: "\u{1F3FF}" },
] as const;

export type SkinToneId = (typeof SKIN_TONES)[number]["id"];

// "emoji|name|keywords" — a leading "*" marks skin-tone support.
const RAW: Record<EmojiCategoryId, string[]> = {
    smileys: [
        "😀|grinning face|smile happy", "😃|grinning face with big eyes|smile happy joy", "😄|grinning face with smiling eyes|smile happy laugh",
        "😁|beaming face|grin teeth happy", "😆|grinning squinting face|laugh lol", "😅|grinning face with sweat|relief nervous",
        "🤣|rolling on the floor laughing|rofl lol", "😂|face with tears of joy|laugh lol crying", "🙂|slightly smiling face|smile",
        "🙃|upside-down face|silly sarcasm", "😉|winking face|wink flirt", "😊|smiling face with smiling eyes|blush happy",
        "😇|smiling face with halo|angel innocent", "🥰|smiling face with hearts|love adore", "😍|smiling face with heart-eyes|love crush",
        "🤩|star-struck|wow amazing", "😘|face blowing a kiss|kiss love", "😋|face savoring food|yum tasty delicious",
        "😛|face with tongue|tongue playful", "😜|winking face with tongue|crazy joke", "🤪|zany face|crazy goofy",
        "🤑|money-mouth face|rich money", "🤗|hugging face|hug", "🤭|face with hand over mouth|oops giggle",
        "🤫|shushing face|quiet secret", "🤔|thinking face|think hmm", "🤐|zipper-mouth face|secret quiet",
        "🤨|face with raised eyebrow|skeptical suspicious", "😐|neutral face|meh", "😑|expressionless face|blank",
        "😶|face without mouth|silent", "😏|smirking face|smirk smug", "😒|unamused face|meh annoyed",
        "🙄|face with rolling eyes|eyeroll whatever", "😬|grimacing face|awkward", "😌|relieved face|calm relief",
        "😔|pensive face|sad thoughtful", "😪|sleepy face|tired", "😴|sleeping face|sleep zzz",
        "😷|face with medical mask|sick mask", "🤒|face with thermometer|sick ill", "🤢|nauseated face|sick gross",
        "🤮|face vomiting|sick gross", "🥵|hot face|heat sweat", "🥶|cold face|freezing", "🥴|woozy face|dizzy drunk",
        "🤯|exploding head|mind blown shocked", "🤠|cowboy hat face|cowboy", "🥳|partying face|party celebrate birthday",
        "😎|smiling face with sunglasses|cool", "🤓|nerd face|geek", "🧐|face with monocle|curious inspect",
        "😕|confused face|confused", "😟|worried face|worry", "🙁|slightly frowning face|sad", "😮|face with open mouth|surprised wow",
        "😲|astonished face|shocked", "😳|flushed face|embarrassed blush", "🥺|pleading face|puppy eyes please",
        "😢|crying face|sad tear", "😭|loudly crying face|sob sad", "😱|face screaming in fear|scared shock",
        "😤|face with steam from nose|frustrated", "😡|enraged face|angry mad", "🤬|face with symbols on mouth|swear angry",
        "😈|smiling face with horns|devil evil", "💀|skull|dead lol", "💩|pile of poo|poop", "🤡|clown face|clown",
        "👻|ghost|halloween spooky", "👽|alien|ufo space", "🤖|robot|bot ai", "😺|grinning cat|cat happy",
        "❤️|red heart|love", "🧡|orange heart|love", "💛|yellow heart|love", "💚|green heart|love", "💙|blue heart|love",
        "💜|purple heart|love", "🖤|black heart|love", "🤍|white heart|love", "💔|broken heart|heartbreak sad",
        "💕|two hearts|love", "💖|sparkling heart|love", "💯|hundred points|100 perfect score", "💥|collision|boom",
        "💫|dizzy|star", "💬|speech balloon|chat comment", "💭|thought balloon|think", "💤|zzz|sleep",
    ],
    people: [
        "*👋|waving hand|hello hi bye wave", "*🤚|raised back of hand|hand", "*✋|raised hand|high five stop", "*🖖|vulcan salute|spock",
        "*👌|ok hand|okay perfect", "*🤌|pinched fingers|italian", "*✌️|victory hand|peace", "*🤞|crossed fingers|luck hope",
        "*🤟|love-you gesture|love", "*🤘|sign of the horns|rock metal", "*🤙|call me hand|shaka call", "*👈|backhand index pointing left|left",
        "*👉|backhand index pointing right|right", "*👆|backhand index pointing up|up", "*👇|backhand index pointing down|down",
        "*☝️|index pointing up|one up", "*👍|thumbs up|like yes approve", "*👎|thumbs down|dislike no", "*✊|raised fist|power",
        "*👊|oncoming fist|punch fist bump", "*👏|clapping hands|clap applause bravo", "*🙌|raising hands|celebrate hooray",
        "*👐|open hands|hug", "*🤲|palms up together|pray", "🤝|handshake|deal agreement", "*🙏|folded hands|please thanks pray",
        "*✍️|writing hand|write", "*💪|flexed biceps|strong muscle gym", "🧠|brain|smart mind", "👀|eyes|look watch",
        "*👶|baby|child", "*🧒|child|kid", "*👦|boy|kid", "*👧|girl|kid", "*🧑|person|adult", "*👨|man|adult", "*👩|woman|adult",
        "*🧓|older person|elderly", "*👮|police officer|cop", "*👷|construction worker|builder", "*🧑‍💻|technologist|developer coder computer",
        "*🧑‍🍳|cook|chef", "*🧑‍🎨|artist|painter", "*🧑‍🚀|astronaut|space", "*🏃|person running|run exercise",
        "*💃|woman dancing|dance party", "*🕺|man dancing|dance party", "*🧘|person in lotus position|yoga meditate",
        "*🤷|person shrugging|shrug idk", "*🤦|person facepalming|facepalm", "*🙋|person raising hand|question volunteer",
        "👪|family|parents kids", "💑|couple with heart|love couple",
    ],
    animals: [
        "🐶|dog face|puppy pet", "🐱|cat face|kitten pet", "🐭|mouse face|mouse", "🐹|hamster|pet", "🐰|rabbit face|bunny",
        "🦊|fox|animal", "🐻|bear|animal", "🐼|panda|animal", "🐨|koala|animal", "🐯|tiger face|animal", "🦁|lion|animal king",
        "🐮|cow face|animal", "🐷|pig face|animal", "🐸|frog|animal", "🐵|monkey face|animal", "🙈|see-no-evil monkey|oops shy",
        "🐔|chicken|bird", "🐧|penguin|bird", "🐦|bird|tweet", "🦄|unicorn|magic", "🐝|honeybee|bee", "🦋|butterfly|insect",
        "🐢|turtle|slow", "🐍|snake|python", "🐙|octopus|sea", "🐬|dolphin|sea", "🐳|spouting whale|sea", "🦈|shark|sea",
        "🌸|cherry blossom|flower spring", "🌹|rose|flower love", "🌻|sunflower|flower summer", "🌷|tulip|flower spring",
        "🌱|seedling|plant grow", "🌲|evergreen tree|tree forest", "🌴|palm tree|beach tropical", "🍀|four leaf clover|luck",
        "🍁|maple leaf|autumn fall canada", "🍂|fallen leaf|autumn", "🌵|cactus|desert", "🌍|globe showing europe-africa|earth world",
        "🌙|crescent moon|night", "⭐|star|favorite", "🌟|glowing star|sparkle", "☀️|sun|sunny weather", "🌈|rainbow|pride",
        "☁️|cloud|weather", "⛈️|cloud with lightning and rain|storm", "❄️|snowflake|winter cold", "🔥|fire|lit hot trending",
        "💧|droplet|water", "🌊|water wave|ocean sea surf",
    ],
    food: [
        "🍎|red apple|fruit", "🍊|tangerine|orange fruit", "🍋|lemon|fruit sour", "🍌|banana|fruit", "🍉|watermelon|fruit summer",
        "🍇|grapes|fruit", "🍓|strawberry|fruit", "🫐|blueberries|fruit", "🍒|cherries|fruit", "🍑|peach|fruit", "🥭|mango|fruit",
        "🍍|pineapple|fruit", "🥥|coconut|fruit", "🥑|avocado|fruit", "🍅|tomato|vegetable", "🥕|carrot|vegetable", "🌽|ear of corn|vegetable",
        "🌶️|hot pepper|spicy chili", "🥦|broccoli|vegetable", "🍞|bread|bakery", "🥐|croissant|bakery breakfast", "🧀|cheese wedge|cheese",
        "🥚|egg|breakfast", "🍳|cooking|fried egg breakfast", "🥞|pancakes|breakfast", "🥓|bacon|breakfast", "🍔|hamburger|burger",
        "🍟|french fries|fries", "🍕|pizza|slice", "🌭|hot dog|food", "🌮|taco|mexican", "🌯|burrito|mexican", "🥗|green salad|healthy",
        "🍝|spaghetti|pasta italian", "🍜|steaming bowl|ramen noodles", "🍣|sushi|japanese", "🍦|soft ice cream|dessert",
        "🍩|doughnut|donut dessert", "🍪|cookie|dessert", "🎂|birthday cake|cake party", "🍰|shortcake|cake dessert",
        "🍫|chocolate bar|sweet", "🍿|popcorn|movie", "☕|hot beverage|coffee tea", "🍵|teacup without handle|tea matcha",
        "🧋|bubble tea|boba", "🥤|cup with straw|soda drink", "🍺|beer mug|beer drink", "🍷|wine glass|wine drink", "🍾|bottle with popping cork|champagne celebrate",
        "🥂|clinking glasses|cheers toast",
    ],
    travel: [
        "🚗|automobile|car", "🚕|taxi|cab", "🚌|bus|transport", "🚲|bicycle|bike cycling", "🛵|motor scooter|scooter",
        "🚂|locomotive|train", "✈️|airplane|flight travel", "🚀|rocket|launch space startup", "🛸|flying saucer|ufo", "🚢|ship|cruise",
        "⛵|sailboat|boat", "🗺️|world map|map travel", "🏔️|snow-capped mountain|mountain", "🏕️|camping|tent outdoors",
        "🏖️|beach with umbrella|beach vacation", "🏝️|desert island|island vacation", "🏠|house|home", "🏢|office building|work",
        "🏥|hospital|health", "🏫|school|education", "🗽|statue of liberty|new york", "🗼|tokyo tower|japan", "🏰|castle|kingdom",
        "🎡|ferris wheel|fair", "🌆|cityscape at dusk|city", "🌃|night with stars|city night", "⛽|fuel pump|gas", "🚦|vertical traffic light|traffic",
        "⏰|alarm clock|time wake", "⌛|hourglass done|time wait",
    ],
    activities: [
        "⚽|soccer ball|football sport", "🏀|basketball|sport", "🏈|american football|sport", "⚾|baseball|sport", "🎾|tennis|sport",
        "🏐|volleyball|sport", "🏓|ping pong|table tennis", "⛳|flag in hole|golf", "🎣|fishing pole|fishing", "🥊|boxing glove|boxing",
        "🏆|trophy|win award champion", "🥇|1st place medal|gold winner", "🥈|2nd place medal|silver", "🥉|3rd place medal|bronze",
        "🎯|bullseye|target goal", "🎮|video game|gaming controller", "🎲|game die|dice", "🧩|puzzle piece|puzzle", "🎨|artist palette|art paint",
        "🎬|clapper board|movie film", "🎤|microphone|sing karaoke", "🎧|headphone|music listen", "🎸|guitar|music rock", "🎹|musical keyboard|piano music",
        "🎉|party popper|party celebrate tada", "🎊|confetti ball|celebrate", "🎁|wrapped gift|present birthday", "🎈|balloon|party birthday",
        "🎄|christmas tree|christmas holiday", "🎃|jack-o-lantern|halloween pumpkin", "🎆|fireworks|celebrate new year",
    ],
    objects: [
        "📱|mobile phone|phone smartphone", "💻|laptop|computer work", "⌨️|keyboard|type", "🖥️|desktop computer|computer", "🖨️|printer|print",
        "📷|camera|photo", "🎥|movie camera|video film", "📺|television|tv", "🔋|battery|power", "🔌|electric plug|power",
        "💡|light bulb|idea tip", "🔦|flashlight|light", "📚|books|read study", "📖|open book|read", "📝|memo|note write",
        "✏️|pencil|write edit", "📌|pushpin|pin location", "📎|paperclip|attach", "✂️|scissors|cut", "📅|calendar|date schedule",
        "📈|chart increasing|growth up stats", "📉|chart decreasing|down loss", "📊|bar chart|stats data", "📋|clipboard|list",
        "📦|package|box shipping delivery", "✉️|envelope|email mail letter", "📧|e-mail|email", "📣|megaphone|announce", "🔔|bell|notification",
        "🔒|locked|secure lock private", "🔓|unlocked|open", "🔑|key|password access", "🛠️|hammer and wrench|tools build", "⚙️|gear|settings",
        "🧪|test tube|science experiment", "🔬|microscope|science", "💊|pill|medicine health", "💰|money bag|money rich", "💵|dollar banknote|money cash",
        "💳|credit card|payment", "🛒|shopping cart|shop buy", "🏷️|label|tag price", "👕|t-shirt|clothes", "👟|running shoe|sneaker",
        "👑|crown|king queen", "💎|gem stone|diamond", "⌚|watch|time",
    ],
    symbols: [
        "✅|check mark button|done yes complete", "☑️|check box with check|done", "✔️|check mark|done", "❌|cross mark|no wrong delete",
        "❎|cross mark button|no", "➕|plus|add", "➖|minus|subtract", "❓|red question mark|question", "❗|red exclamation mark|important alert",
        "⚠️|warning|caution alert", "🚫|prohibited|forbidden no", "⛔|no entry|stop", "♻️|recycling symbol|recycle green", "✨|sparkles|new shiny magic",
        "⚡|high voltage|lightning fast power", "💲|heavy dollar sign|money", "©️|copyright|legal", "®️|registered|trademark", "™️|trade mark|trademark",
        "🔴|red circle|record", "🟢|green circle|online go", "🔵|blue circle|circle", "⚫|black circle|circle", "⚪|white circle|circle",
        "🟥|red square|square", "🟩|green square|square", "⬆️|up arrow|up", "⬇️|down arrow|down", "➡️|right arrow|next", "⬅️|left arrow|back",
        "🔄|counterclockwise arrows button|refresh repeat", "🔁|repeat button|loop", "▶️|play button|play start", "⏸️|pause button|pause",
        "⏹️|stop button|stop", "🔊|speaker high volume|sound loud", "🔇|muted speaker|mute", "🆕|new button|new", "🆓|free button|free",
        "🆗|ok button|okay", "🔝|top arrow|top", "#️⃣|keycap number sign|hashtag", "1️⃣|keycap 1|one number", "🔟|keycap 10|ten number",
        "♾️|infinity|forever", "☮️|peace symbol|peace", "☯️|yin yang|balance", "♈|aries|zodiac",
    ],
    flags: [
        "🏁|chequered flag|race finish", "🚩|triangular flag|red flag warning", "🏳️|white flag|surrender", "🏴|black flag|flag",
        "🏳️‍🌈|rainbow flag|pride lgbtq", "🏳️‍⚧️|transgender flag|trans pride", "🇺🇸|flag: united states|usa america", "🇬🇧|flag: united kingdom|uk britain",
        "🇨🇦|flag: canada|canada", "🇦🇺|flag: australia|australia", "🇮🇳|flag: india|india", "🇩🇪|flag: germany|germany deutschland",
        "🇫🇷|flag: france|france", "🇪🇸|flag: spain|spain españa", "🇮🇹|flag: italy|italy", "🇧🇷|flag: brazil|brazil brasil",
        "🇲🇽|flag: mexico|mexico", "🇯🇵|flag: japan|japan", "🇰🇷|flag: south korea|korea", "🇨🇳|flag: china|china",
        "🇳🇱|flag: netherlands|holland", "🇸🇪|flag: sweden|sweden", "🇳🇬|flag: nigeria|nigeria", "🇿🇦|flag: south africa|south africa",
        "🇪🇺|flag: european union|eu europe", "🇺🇳|flag: united nations|un",
    ],
};

export const EMOJIS: readonly EmojiEntry[] = (Object.keys(RAW) as EmojiCategoryId[]).flatMap((category) =>
    RAW[category].map((line) => {
        const tone = line.startsWith("*");
        const [emoji, name, keywords] = (tone ? line.slice(1) : line).split("|");
        return { emoji, name, keywords: keywords.split(" ").filter(Boolean), category, tone };
    }),
);

export const EMOJI_SEARCH_MAX_LENGTH = 100;

/**
 * Filter emoji by a free-text query (all words must match the name or a
 * keyword prefix) and an optional category. Results keep catalogue order,
 * with exact name matches first.
 */
export function searchEmojis(query: string, category: EmojiCategoryId | "all" = "all"): EmojiEntry[] {
    if (typeof query !== "string") throw new Error("Search must be text.");
    if (query.length > EMOJI_SEARCH_MAX_LENGTH) throw new Error(`Keep the search under ${EMOJI_SEARCH_MAX_LENGTH} characters.`);
    if (category !== "all" && !EMOJI_CATEGORIES.some((c) => c.id === category)) throw new Error("Choose a valid category.");
    const pool = category === "all" ? EMOJIS : EMOJIS.filter((e) => e.category === category);
    const q = query.trim().toLowerCase().replace(/^:|:$/g, "");
    if (!q) return [...pool];
    // Searching by the emoji character itself.
    const direct = pool.filter((e) => e.emoji === query.trim());
    if (direct.length) return direct;
    const terms = q.split(/[\s_-]+/).filter(Boolean);
    const matches = pool.filter((e) => {
        const words = [...e.name.toLowerCase().split(/[\s:,-]+/), ...e.keywords];
        return terms.every((t) => words.some((w) => w.startsWith(t)));
    });
    return matches.sort((a, b) => Number(b.name.toLowerCase() === q) - Number(a.name.toLowerCase() === q));
}

/** Apply a skin tone to an emoji that supports it (inserted after the first code point). */
export function applySkinTone(entry: EmojiEntry, tone: SkinToneId): string {
    const spec = SKIN_TONES.find((t) => t.id === tone);
    if (!spec) throw new Error("Choose a valid skin tone.");
    if (!entry.tone || !spec.modifier) return entry.emoji;
    const cps = [...entry.emoji];
    // Drop a trailing variation selector on the base, then add the modifier.
    const rest = cps.slice(1).filter((c, i) => !(i === 0 && c === "\uFE0F"));
    return cps[0] + spec.modifier + rest.join("");
}

/** "U+1F44D U+1F3FD" style code point list. */
export function codePoints(emoji: string): string {
    return [...emoji].map((c) => `U+${(c.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, "0")}`).join(" ");
}

/** HTML numeric character references, e.g. "&#x1F600;". */
export function htmlEntity(emoji: string): string {
    return [...emoji].map((c) => `&#x${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()};`).join("");
}

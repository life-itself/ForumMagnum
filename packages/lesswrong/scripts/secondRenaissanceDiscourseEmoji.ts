import emojiList from "@/components/lexical/utils/emoji-list";

/**
 * Discourse emoji codes (":wave:") as Unicode emoji, for the Second
 * Renaissance Discourse import. Discourse renders them as images in post HTML
 * and leaves them as codes in topic titles.
 */

// Discourse emoji names that aren't gemoji aliases, including the Unicode names it uses
const EXTRA_EMOJI: Record<string, string> = {
  artist_palette: "🎨",
  astonished_face: "😲",
  backhand_index_pointing_down: "👇",
  backhand_index_pointing_left: "👈",
  backhand_index_pointing_right: "👉",
  chart_decreasing: "📉",
  chart_increasing: "📈",
  china: "🇨🇳",
  counterclockwise_arrows_button: "🔄",
  cross_mark: "❌",
  eight_pointed_star: "✴️",
  face_with_hand_over_mouth: "🤭",
  face_with_monocle: "🧐",
  face_with_peeking_eye: "🫣",
  face_with_raised_eyebrow: "🤨",
  flexed_biceps: "💪",
  folded_hands: "🙏",
  four_o_clock: "🕓",
  gem_stone: "💎",
  globe_showing_americas: "🌎",
  globe_showing_europe_africa: "🌍",
  graduation_cap: "🎓",
  grinning_face: "😀",
  grinning_face_with_smiling_eyes: "😄",
  heart_hands: "🫶",
  high_voltage: "⚡",
  hourglass_not_done: "⏳",
  input_symbols: "🔣",
  light_bulb: "💡",
  locked_with_key: "🔐",
  lotus: "🪷",
  magnifying_glass_tilted_left: "🔍",
  magnifying_glass_tilted_right: "🔎",
  man_bowing: "🙇‍♂️",
  man_in_lotus_position: "🧘‍♂️",
  man_s_shoe: "👞",
  megaphone: "📣",
  moai: "🗿",
  money_bag: "💰",
  musical_notes: "🎶",
  nerd: "🤓",
  person_climbing: "🧗",
  person_in_lotus_position: "🧘",
  puzzle_piece: "🧩",
  raised_fist: "✊",
  raising_hands: "🙌",
  red_question_mark: "❓",
  relieved_face: "😌",
  repeat_button: "🔁",
  right_arrow: "➡️",
  sheaf_of_rice: "🌾",
  six_o_clock: "🕕",
  sleepy_face: "😪",
  slight_smile: "🙂",
  smiling_face: "☺️",
  smiling_face_with_sunglasses: "😎",
  snow_capped_mountain: "🏔️",
  sos_button: "🆘",
  speaker_high_volume: "🔊",
  spiral_shell: "🐚",
  squinting_face_with_tongue: "😝",
  sun: "☀️",
  tear_off_calendar: "📆",
  television: "📺",
  triangular_flag: "🚩",
  united_kingdom: "🇬🇧",
  united_states: "🇺🇸",
  up_right_arrow: "↗️",
  victory_hand: "✌️",
  waving_hand: "👋",
  winking_face_with_tongue: "😜",
  woman_climbing: "🧗‍♀️",
  woman_mage: "🧙‍♀️",
  woman_surfing: "🏄‍♀️",
};

const EMOJI_BY_NAME = new Map<string, string>([
  ...emojiList.flatMap(e => e.aliases.map((alias): [string, string] => [alias, e.emoji])),
  ...Object.entries(EXTRA_EMOJI),
]);

/** ":thumbsup:" or ":thumbsup:t2:" (skin tone) -> "👍"; unknown names keep their text */
export function emojiForDiscourseName(alt: string): string {
  const name = alt.replace(/^:|:$/g, "").replace(/:t\d$/, "");
  return EMOJI_BY_NAME.get(name) ?? alt;
}

const EMOJI_CODE = /:([a-z0-9_+-]+)(?::t\d)?:/g;

/** Replaces the emoji codes in plain text, such as a topic title; unknown codes stay as they are */
export function replaceEmojiCodes(text: string): string {
  return text.replace(EMOJI_CODE, code => emojiForDiscourseName(code));
}

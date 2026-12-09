import { createAvatar } from "@dicebear/core";
import {
  adventurer,
  bottts,
  funEmoji,
  lorelei,
  micah,
  notionists,
  personas,
  thumbs,
} from "@dicebear/collection";

const avatarStyles = [
  adventurer,
  bottts,
  funEmoji,
  lorelei,
  micah,
  notionists,
  personas,
  thumbs,
];

const hashName = (value) => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const getCuteAvatar = (author) => {
  const seed = String(author || "CodeRoutine").trim() || "CodeRoutine";
  const avatarStyle = avatarStyles[hashName(seed) % avatarStyles.length];
  return createAvatar(avatarStyle, { seed, size: 128 }).toDataUri();
};

export default getCuteAvatar;

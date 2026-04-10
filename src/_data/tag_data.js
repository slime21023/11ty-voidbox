const eyebrow = "Tag";
const postPathPattern = /(^|[\\/])src[\\/]posts[\\/]/;

export function getTagTitle(tag) {
  return `#${tag}`;
}

export function getTagDescription(tag) {
  return `Browse every post tagged ${tag}.`;
}

export function getTagPosts(collections, tag) {
  return (collections[tag] || [])
    .filter((entry) => entry.url && postPathPattern.test(entry.inputPath))
    .sort((left, right) => right.date - left.date);
}

export default {
  eyebrow,
  getTagTitle,
  getTagDescription,
  getTagPosts
};
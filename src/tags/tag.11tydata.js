import tagData, {
  getTagDescription,
  getTagPosts,
  getTagTitle
} from "../_data/tag_data.js";

export default {
  layout: "layouts/base.webc",
  pagination: {
    data: "collections.tagList",
    size: 1,
    alias: "tag"
  },
  permalink: ({ tag }) => `/tags/${encodeURIComponent(tag)}/`,
  eleventyComputed: {
    eyebrow: () => tagData.eyebrow,
    title: ({ tag }) => getTagTitle(tag),
    description: ({ tag }) => getTagDescription(tag),
    tagPosts: ({ collections, tag }) => getTagPosts(collections, tag)
  }
};

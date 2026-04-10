import EleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import pluginWebc from "@11ty/eleventy-plugin-webc";
import tailwindcss from "@tailwindcss/vite";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addCollection("tagList", (collectionApi) => {
    const tags = new Set();

    for (const item of collectionApi.getAll()) {
      for (const tag of item.data.tags || []) {
        if (tag !== "all") {
          tags.add(tag);
        }
      }
    }

    return [...tags].sort((left, right) => left.localeCompare(right, "zh-Hant"));
  });

  eleventyConfig.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      configFile: false,
      plugins: [tailwindcss()]
    }
  });
  eleventyConfig.addPlugin(pluginWebc, {
    components: "src/_includes/components/**/*.webc"
  });
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site"
  },
  templateFormats: ["md", "webc"]
};


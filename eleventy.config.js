// IBG Studios website — Eleventy config.
// Source pages live in src/. Files in root/ are copied as-is to the site root
// (app-ads.txt, CNAME, robots.txt). The built site goes to _site/.
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ root: "/" });

  // Games that are switched on in games.json, in list order.
  eleventyConfig.addFilter("shown", (games) => games.filter((g) => g.show));
  eleventyConfig.addFilter("bySlug", (games, slug) => games.find((g) => g.slug === slug));
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
  };
}

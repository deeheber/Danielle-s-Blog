import rss from "@astrojs/rss"
import { getCollection } from "astro:content"
import MarkdownIt from "markdown-it"
import sanitizeHtml from "sanitize-html"

import { SITE } from "@config"
import getSortedBlog from "@utils/getSortedBlogPosts"

export async function GET() {
  const blog = await getCollection("blog")
  const sortedblog = getSortedBlog(blog)
  const parser = new MarkdownIt({ html: true })

  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    items: sortedblog.map(({ body, data, id }) => ({
      ...data,
      content: sanitizeHtml(parser.render(body ?? ""), {
        allowedTags: [...sanitizeHtml.defaults.allowedTags, "img"],
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          a: ["href", "name", "target", "rel"],
        },
      }),
      link: `blog/${id}/`,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
  })
}

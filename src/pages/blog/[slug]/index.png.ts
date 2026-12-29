import type { APIRoute } from "astro"
import { getCollection, type CollectionEntry } from "astro:content"
import { generateOgImageForPost } from "@utils/generateOgImages"
import postFilter from "@utils/postFilter"
import { slugifyStr } from "@utils/slugify"

export async function getStaticPaths() {
  const blog = await getCollection("blog").then((p) =>
    p.filter((post) => postFilter(post) && !post.data.ogImage),
  )

  return blog.map((post) => ({
    params: { slug: slugifyStr(post.data.title) },
    props: post,
  }))
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await generateOgImageForPost(props as CollectionEntry<"blog">), {
    headers: { "Content-Type": "image/png" },
  })

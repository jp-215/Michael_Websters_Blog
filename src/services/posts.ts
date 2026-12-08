// BaseHub blog queries. All CMS access for the posts route lives here;
// the fragments defining each component's data shape stay with the
// components that render them.

import { basehub } from "basehub"
import { PostFragment } from "@/components/blog/post"
import { PostMetaFragment } from "@/components/blog/hero-post"

/** Metadata-sized post lookup, used by generateMetadata. */
export async function getPostMeta(slug: string) {
  const data = await basehub().query({
    meta: {
      title: true,
    },
    blog: {
      posts: {
        __args: { first: 1, filter: { _sys_slug: { eq: slug } } },
        items: PostMetaFragment,
      },
    },
  })
  return {
    post: data.blog.posts.items[0] ?? null,
    siteTitle: data.meta?.title || "BaseHub x v0 Example",
  }
}

/** Full post body plus the "more stories" list, fetched in parallel. */
export async function getPostWithMore(slug: string) {
  const [postData, morePostsData] = await Promise.all([
    basehub().query({
      blog: {
        morePosts: true,
        posts: {
          __args: { first: 1, filter: { _sys_slug: { eq: slug } } },
          items: PostFragment,
        },
      },
    }),
    basehub().query({
      blog: {
        posts: {
          __args: {
            filter: { _sys_slug: { notEq: slug } },
            first: 8,
            orderBy: "date__DESC",
          },
          items: PostMetaFragment,
        },
      },
    }),
  ])

  return {
    post: postData.blog.posts.items[0] ?? null,
    morePostsTitle: postData.blog.morePosts,
    morePosts: morePostsData.blog.posts.items,
  }
}

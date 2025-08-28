import BlogView from '@/components/Home-pages/media-events/blog/BlogView';
import { stringToNumber } from '@/constants/utils';

export async function generateMetadata({ params }) {
  const slug = params.title;

  const blogId = slug?.substring(slug.lastIndexOf('-') + 1);
  const intID = stringToNumber(blogId);

  let blog = null;

  function stripHtml(html) {
    return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/getBlogById/${intID}`;
    const res = await fetch(apiUrl, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Failed to fetch blog metadata: ${res.status}`);
    }

    const data = await res.json();
    blog = data?.data;
  } catch (err) {
    console.error("Metadata fetch failed:", err);
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const currentUrl = `${siteUrl}/mediaevents/blog/${slug}`;

  const plainDescription = stripHtml(blog.content || "").slice(0, 160);

  if (!blog) {
    return {
      title: "Blog not found",
      description: "This blog does not exist",
    };
  }

  return {
    title: blog?.title,
    description: plainDescription || "Read this blog",
    openGraph: {
      title: blog?.title,
      description: plainDescription,
      url: currentUrl,
      type: "article",
      images: blog?.thumbnail_url
        ? [
          {
            url: blog.thumbnail_url,
            width: 1200,
            height: 630,
            alt: blog.title,
          },
        ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: blog?.title,
      description: plainDescription,
      images: blog?.thumbnail_url
    },
  };
}

export default function Page() {
  return <BlogView />;
}

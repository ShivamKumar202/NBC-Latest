import BlogView from '@/components/Home-pages/media-events/blog/BlogView'
import { getBlogById } from '@/Slice/blogs'; // adjust if this is only client-side

// 👇 this function runs on the server before rendering
export async function generateMetadata({ params }) {
  const slug = params.title;
  const blogId = slug?.substring(slug.lastIndexOf('-') + 1);

  // ⚠️ if getBlogById is Redux-only, you may need a direct fetch here instead
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${blogId}`);
  const blog = await res.json();

  return {
    title: blog.title,
    description: blog.excerpt || blog.title,
    openGraph: {
      title: blog.title,
      description: blog.excerpt || blog.title,
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${slug}`,
      type: 'article',
      images: [
        {
          url: blog.thumbnail_url,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt || blog.title,
      images: [blog.thumbnail_url],
    },
  };
}

export default function Page() {
  return <BlogView />;
}

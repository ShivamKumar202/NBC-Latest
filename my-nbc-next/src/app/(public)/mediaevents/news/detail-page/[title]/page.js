
import NewsView from '@/components/Home-pages/media-events/news/NewsView'
import { stringToNumber } from '@/constants/utils';

export async function generateMetadata({ params }) {
    const slug = params.title;

    const newsId = slug?.substring(slug.lastIndexOf('-') + 1);
    const intID = stringToNumber(newsId);

    let news = null;

    function stripHtml(html) {
        return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    }

    try {
        const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/getNewsById/${intID}`;
        const res = await fetch(apiUrl, { cache: "no-store" });

        if (!res.ok) {
            throw new Error(`Failed to fetch news metadata: ${res.status}`);
        }

        const data = await res.json();
        news = data?.data;
        console.log(news)
    } catch (err) {
        console.error("Metadata fetch failed:", err);
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const currentUrl = `${siteUrl}/mediaevents/news/detail-page/${slug}`;

    const plainDescription = stripHtml(news.content || "").slice(0, 160);

    if (!news) {
        return {
            title: "news not found",
            description: "This news does not exist",
        };
    }

    return {
        title: news?.title,
        description: plainDescription || "Read this news",
        openGraph: {
            title: news?.title,
            description: plainDescription,
            url: currentUrl,
            type: "article",
            images: news?.thumbnail_url
                ? [
                    {
                        url: news.thumbnail_url,
                        width: 1200,
                        height: 630,
                        alt: news.title,
                    },
                ]
                : [],
        },
        twitter: {
            card: "summary_large_image",
            title: news?.title,
            description: plainDescription,
            images: news?.thumbnail_url
        },
    };
}

export default function Page() {
    return <NewsView />;
}

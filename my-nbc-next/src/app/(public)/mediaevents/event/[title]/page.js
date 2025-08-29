import EventView from '@/components/Home-pages/media-events/event/EventView';
import { stringToNumber } from '@/constants/utils';

export async function generateMetadata({ params }) {
  const slug = params?.title;

  const eventId = slug?.substring(slug.lastIndexOf('-') + 1);
  const intID = stringToNumber(eventId);

  let event = null;

  function stripHtml(html) {
    return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/event/${intID}`;
    console.log("Fetching metadata from:", apiUrl);

    const res = await fetch(apiUrl, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Failed to fetch event metadata: ${res.status}`);
    }

    const data = await res.json();
    event = data; 
  } catch (err) {
    console.error("Metadata fetch failed:", err);
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const currentUrl = `${siteUrl}/mediaevents/event/${slug}`;

  const plainDescription = stripHtml(event?.description || "").slice(0, 160);

  if (!event) {
    return {
      title: "Event not found",
      description: "This event does not exist",
    };
  }

  return {
    title: event?.title,
    description: plainDescription || "Read this event",
    openGraph: {
      title: event?.title,
      description: plainDescription,
      url: currentUrl,
      type: "article",
      images: event?.imageUrl
        ? [
            {
              url: event.imageUrl,
              width: 1200,
              height: 630,
              alt: event.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: event?.title,
      description: plainDescription,
      images: event?.imageUrl,
    },
  };
}

export default function Page() {
  return <EventView />;
}

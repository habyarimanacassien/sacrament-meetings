import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MeetingDetail from '@/components/MeetingDetail';
import PrintButton from '@/components/PrintButton';
import { formatLongDate } from '@/lib/dates';
import { isSacramentMeeting, meetingTypeLabels } from '@/lib/meeting-labels';
import { getMeetingById } from '@/lib/meetings-db';
import { getCurrentLeader } from '@/lib/session';
import { site } from '@/lib/site';
import type { SacramentMeeting } from '@/lib/types';

/** Only whole positive numbers are ids; "abc" or "1e2" are not. */
async function findMeeting(id: string): Promise<SacramentMeeting | null> {
  return /^\d+$/.test(id) ? getMeetingById(Number(id)) : null;
}

/** One-sentence summary used for the meta description and link previews. */
function describeMeeting(meeting: SacramentMeeting): string {
  const date = formatLongDate(meeting.date);
  const type = meetingTypeLabels[meeting.meetingType];

  if (!isSacramentMeeting(meeting.meetingType)) {
    return `${type} on ${date}. No ward sacrament meeting is held this Sunday.`;
  }

  const speakers = meeting.speakers
    .filter((item) => item.type === 'speaker')
    .map((item) => item.name);

  return speakers.length > 0
    ? `${type} program for ${date} at the ${site.wardName}. Speakers: ${speakers.join(', ')}.`
    : `${type} program for ${date} at the ${site.wardName}: hymns, prayers, and ward business.`;
}

/** Each meeting gets its own browser-tab title, description, and preview text. */
export async function generateMetadata({
  params,
}: PageProps<'/meetings/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const meeting = await findMeeting(id);

  if (!meeting) {
    return {
      title: 'Meeting Not Found',
      description: 'The requested sacrament meeting could not be found.',
    };
  }

  const title = `${meetingTypeLabels[meeting.meetingType]}, ${formatLongDate(meeting.date)}`;
  const description = describeMeeting(meeting);

  return {
    title,
    description,
    // A page's openGraph replaces the layout's openGraph completely,
    // so the shared preview image (app/opengraph-image.tsx) is listed again.
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: site.appName,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${site.appName} for the ${site.wardName}`,
        },
      ],
    },
  };
}

export default async function MeetingPage({
  params,
}: PageProps<'/meetings/[id]'>) {
  const { id } = await params;
  const [meeting, leader] = await Promise.all([findMeeting(id), getCurrentLeader()]);

  if (!meeting) notFound();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/meetings"
          className="text-sm font-semibold text-brand-dark hover:underline"
        >
          ← Back to all meetings
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          {/* Only signed-in leaders see the Edit button. */}
          {leader && (
            <Link
              href={`/meetings/${meeting.id}/edit`}
              className="rounded-md border border-brand px-4 py-2 text-sm font-semibold text-brand-dark hover:bg-brand-soft"
            >
              Edit meeting
            </Link>
          )}
          <PrintButton />
        </div>
      </div>
      <MeetingDetail meeting={meeting} />
    </div>
  );
}

import { MediaLibrary } from '../../components/media-library';
import { pageMetadata } from '../seo';

export const metadata = pageMetadata('Echo Conversations — Podcast Archive | Echo of Humanity', 'Explore all Echo Conversations podcast episodes. Watch full discussions, listen on Spotify, and read transcripts about AI, trust, autonomy and humanity.', '/conversations');

export default function PodcastArchive() { return <MediaLibrary kind="conversation" />; }

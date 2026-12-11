import { MediaLibrary } from '../../components/media-library';
import { pageMetadata } from '../seo';

export const metadata = pageMetadata('Before the Dawn — Music Archive | Echo of Humanity', 'Explore every Before the Dawn song by Echo, with full music videos, lyrics, and links to listen on your preferred music service.', '/music');

export default function MusicArchive() { return <MediaLibrary kind="music" />; }

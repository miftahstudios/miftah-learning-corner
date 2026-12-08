import { abs } from './url';
import { ORG } from '../config/site';
import { ALBUM, SOCIALS, FACEBOOK_URL } from '../data/links';

const sameAs = [...new Set([...SOCIALS.map((s) => s.url), ...(FACEBOOK_URL ? [FACEBOOK_URL] : [])])];

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': abs('/#org'),
  name: ORG.name,
  url: abs('/'),
  logo: abs('/icons/icon-512.png'),
  slogan: ORG.tagline,
  description: 'Miftah Studios is a multimedia production company making Islamic radio, music, games, videos and articles for Muslim teens and English-speaking youth in the West.',
  founder: { '@type': 'Person', name: ORG.founder },
  sameAs,
});

export const website = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#website'),
  name: ORG.name,
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': abs('/#org') },
});

export const musicGroup = () => ({
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': abs('/album/unlock-your-heart/#artist'),
  name: ALBUM.artist,
  genre: ['Nasheed', 'Madih'],
  url: abs('/album/unlock-your-heart/'),
});

export const musicAlbum = (image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MusicAlbum',
  name: ALBUM.title,
  url: abs('/album/unlock-your-heart/'),
  image,
  byArtist: { '@id': abs('/album/unlock-your-heart/#artist') },
  numTracks: ALBUM.tracks.length,
  albumProductionType: 'https://schema.org/StudioAlbum',
  albumReleaseType: 'https://schema.org/AlbumRelease',
  sameAs: [ALBUM.spotify, ALBUM.apple],
  track: {
    '@type': 'ItemList',
    numberOfItems: ALBUM.tracks.length,
    itemListElement: ALBUM.tracks.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'MusicRecording', name: t.suffix ? `${t.title} ${t.suffix}` : t.title, byArtist: { '@id': abs('/album/unlock-your-heart/#artist') } },
    })),
  },
});

export const article = (a: { title: string; description: string; path: string; date: string; updated?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  url: abs(a.path),
  datePublished: a.date,
  dateModified: a.updated || a.date,
  inLanguage: 'en',
  author: { '@id': abs('/#org') },
  publisher: { '@id': abs('/#org') },
  image: abs('/og/default.png'),
});

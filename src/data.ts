/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Genre, Song, LanguagePack } from "./types";

export const GENRES: Genre[] = [
  {
    id: "afro-pop",
    nameEn: "Afro-Pop & Local Pop",
    nameCh: "Afro-Pop ndi Nyimbo Zamakono",
    description: "Modern Malawian rhythmic sounds blending Afrobeat, Amapiano, and traditional pop.",
    color: "from-amber-500 to-red-600",
  },
  {
    id: "local-folk",
    nameEn: "Traditional & Local Folk",
    nameCh: "Zasolo ndi Nyimbo Zachikhalidwe",
    description: "Authentic Malawian acoustic storytelling featuring traditional guitar riffs, Valimba, and banjos.",
    color: "from-emerald-500 to-teal-700",
  },
  {
    id: "gospel",
    nameEn: "Gospel & Praise",
    nameCh: "Zaulerendi ndi Nyimbo Zamulungu",
    description: "Uplifting spiritual and choral music that unites hearts across the warm heart of Africa.",
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: "hip-hop",
    nameEn: "Malawian Hip-Hop",
    nameCh: "Hip-Hop ndi Urban Hits",
    description: "Powerful poetry, street stories, and rhythms from rappers in Lilongwe, Blantyre, and Zomba.",
    color: "from-cyan-500 to-purple-700",
  },
  {
    id: "dancehall",
    nameEn: "Reggae & Dancehall",
    nameCh: "Ras ndi Reggae ya Chimalawi",
    description: "Deep heavy basslines and conscious lyrics inspired by Malawian reggae pioneers.",
    color: "from-yellow-500 via-red-500 to-green-600",
  }
];

export const CONTROLS_L10N: Record<"en" | "ch", LanguagePack> = {
  en: {
    brand: "TIVELE MUSIC.COM",
    slogan: "The Warm Heart of Malawian Music Streaming & Downloads",
    searchPlaceholder: "Search songs, artists, or genres...",
    allSongs: "All Malawian Melodies",
    trending: "Trending Hits in Malawi",
    genres: "Explore Genres",
    uploadSongs: "Upload a Dynamic Track",
    download: "Download",
    stream: "Play Stream",
    uploadTitle: "Upload a New Malawian Song",
    addTrack: "Publish to Tivele Music Catalog",
    songTitle: "Song Title",
    artistName: "Artist / Band Name",
    durationSec: "Estimated Duration (seconds)",
    genreLabel: "Select Genre Category",
    coverImage: "Cover Art URL (optional)",
    audioFile: "Audio Source (.mp3, .wav)",
    uploadBtn: "Upload & Broadcast Now",
    dragDropText: "Drag and drop your audio file here, or click to browse",
    successUpload: "Song uploaded successfully to your local store!",
    chichewa: "Chichewa (CH)",
    english: "English (EN)",
    nowPlaying: "Now Playing",
    lyrics: "Song Lyrics & Chichewa Verse",
    comments: "Listener Reviews & Comments",
    writeComment: "Write a kind comment as a listener...",
    postComment: "Send Review",
    noComments: "Be the first listener to comment on this song!",
    popularHits: "Popular Tracks",
    statistics: "App Statistics"
  },
  ch: {
    brand: "TIVELE MUSIC.COM",
    slogan: "Nyimbo Zamadzulo ndi Zatsopano m'Mutima mwa Africa",
    searchPlaceholder: "Fufuzani nyimbo, oyimba, kapena mtundu...",
    allSongs: "Nyimbo Zonse Zachimalawi",
    trending: "Zomwe Zikutentha Kwambiri",
    genres: "Mitundu ya Nyimbo",
    uploadSongs: "Kwezani Nyimbo Yatsopano",
    download: "Tsititsani",
    stream: "Sera / Replay",
    uploadTitle: "Kwezani Nyimbo Pachipangizo Chanu",
    addTrack: "Lalikirani Nyimbo pa Tivele Music",
    songTitle: "Dzina la Nyimbo",
    artistName: "Dzina la Oyimba / Gulu",
    durationSec: "Nthawi yakuyimba (masekondi)",
    genreLabel: "Sankhani Mtundu wa Nyimbo",
    coverImage: "Chithunzi cha Nyimbo (optional)",
    audioFile: "Fayilo ya Nyimbo (.mp3, .wav)",
    uploadBtn: "Kwezani Fayilo Mwamsanga",
    dragDropText: "Kokani fayilo ya nyimboyi mulowetse muno, kapena dinani kuti mufufuze",
    successUpload: "Mwakwezza nyimbo yanu bwinobwino!",
    chichewa: "Chichewa (CH)",
    english: "English (EN)",
    nowPlaying: "Zikuyimba Panopo",
    lyrics: "Mawu a Nyimbo / Chimasulidwe",
    comments: "Ndemanga za Otetsera",
    writeComment: "Lembani maganizo anu okoma pankhaniyi...",
    postComment: "Tumizani Ndemanga",
    noComments: "Khalani oyamba kulemba ndemanga panyimboyi!",
    popularHits: "Nyimbo Zodziwika Nazo",
    statistics: "Zowerengera za Tsambali"
  }
};

export const DEFAULT_SONGS: Song[] = [
  {
    id: "seed-1",
    title: "Chitsulo Chonama",
    artist: "Eli Njuchi ft. Driemo",
    genre: "afro-pop",
    duration: 215,
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    uploadedBy: "Admin",
    uploadedAt: "2026-06-01",
    downloadsCount: 1450,
    playsCount: 3820,
    likesCount: 512,
    fileSize: "4.9 MB",
    lyrics: `[Chichewa - Verse 1]
Mtsikana uyu ali ngati chitsulo chonama,
Anandiuza kuti mudzi wathu upitilira,
Nchifukwa chiyani undisiya pakati pamsewu?
Olo anthu andiona akumaseka ine.

[Chorus]
Chikondi ndichotsitba ngati nyanja ya Malawi,
Olo undizondetse, mtima wanga udzadikira,
Tivele nyimbo iyi mwachimwemwe fumu yanga,
Zonsezi zidzatha, ife tili limodzi!

[Verse 2]
Kodi lero ndi lero sitinagawane chimwemwe?
Kuchokera ku Lilongwe mpaka Blantyre tonse,
Chitsulo chimenechi sichingathyoke chabe,
Tidzagwirana manja mpaka mapeto.`
  },
  {
    id: "seed-2",
    title: "Zeze wa ku Muzi",
    artist: "Giddes Chalamanda Tribute Band",
    genre: "local-folk",
    duration: 178,
    coverUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    uploadedBy: "Tradition Records",
    uploadedAt: "2026-05-25",
    downloadsCount: 930,
    playsCount: 2100,
    likesCount: 380,
    fileSize: "3.2 MB",
    lyrics: `[Chichewa - Verse 1]
Zeze wanga wakale ndi wokoma kukoma,
Ndikamuliza kumudzi, agogo amaseka,
Mtsinje wa Shire ukuyenda mwakachetechete,
Tikuphika mtedza ndi m'mawa wachisangalalo.

[Chorus]
Ayi zeze, liza nyimbo zathu!
Zeze wachikhalidwe wa ku nyanja ya kwathu,
Tivele tonse phokoso lomaliza la banja ndakatulo,
Zeze wathu amamveka ngati mitsinje ya phiri la Mulanje.

[Verse 2]
Ife azibambo achichewa timasunga mbiri,
Moti achinyamata asamaiwale chiyambi,
Kankhani fumbi sayenera kudandaula mudzi!`
  },
  {
    id: "seed-3",
    title: "Mulungu Ali Limodzi",
    artist: "Blantyre Community Worship Project",
    genre: "gospel",
    duration: 312,
    coverUrl: "https://images.unsplash.com/photo-1442504028989-ab58b5f29a4a?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    uploadedBy: "Grace Choral",
    uploadedAt: "2026-06-03",
    downloadsCount: 1980,
    playsCount: 4725,
    likesCount: 889,
    fileSize: "7.1 MB",
    lyrics: `[Chichewa - Chorus]
Mulungu ali limodzi nafe nthawi zonse,
Pazovuta zonse za m'moyo uno watipatsa,
Khulupirirani dzuwa lidzatuluka mawa,
Mulungu akudalitseni m'dziko la Malawi!

[Verse 1]
Kuyambira kumpoto kwa Karonga ndi Mzuzu,
Mpaka kummwera ku Nsanje ndi Thyolo,
Mawu a Chikhulupiriro adzayenda bwinobwino,
Gogodani chipata chidzatsegulidwa panopa.

[Bridge]
Tizitokoza dzina lake lopatulika kwambiri,
Wachisangalalo ali naye madalitso akumwamba!`
  },
  {
    id: "seed-4",
    title: "Lilongwe Street Anthem",
    artist: "Phyzix ft. Suffix (Urban Heat)",
    genre: "hip-hop",
    duration: 195,
    coverUrl: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    uploadedBy: "Capital Beats",
    uploadedAt: "2026-06-05",
    downloadsCount: 1210,
    playsCount: 3100,
    likesCount: 425,
    fileSize: "4.5 MB",
    lyrics: `[English & Chichewa - Verse 1]
Representing Area 25 right down to 18,
Lilongwe city bright, you know what I mean?
Kuvina pansi pano ndi mafunde odabwitsa,
Ife sitigona ndipo zonsezi tizitha.
Hip-hop achinyamata tili m'gulu limodzi,
Lota loto lanu m'mutima lero osadodoma.

[Chorus]
Lilongwe, Blantyre, Zomba titsatireni!
Tsambali ndi lathu la TIVELE limbikitsani!
No fake vibes here, we only rock the local scene,
Titsitse nyimbo, kwezani yanu munsika wathu.`
  },
  {
    id: "seed-5",
    title: "Zonse Zili Bwino (Reggae Dub)",
    artist: "The Shire Valley Reggae Band",
    genre: "dancehall",
    duration: 254,
    coverUrl: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    uploadedBy: "Jah Movement MV",
    uploadedAt: "2026-05-30",
    downloadsCount: 810,
    playsCount: 1950,
    likesCount: 310,
    fileSize: "5.8 MB",
    lyrics: `[Chichewa - Verse 1]
Amunandale akunena kuti zinthu ndizoyipa,
Koma iye Jah amatiphunzitsa kumwetulira,
Bzalani mbewu ya chikondi padziko lapansi,
Lekani nkhondo ndi tsankho, tiziyenda chimodzi.

[Chorus]
Zonse zili bwino, zonse zili bwino!
Olo mphenzi igwere pansi tikukondwerera lero,
Reggae ifike kutali ngati utawaleza wa chiyembekezo,
Titsitse chisoni, tivele nyimbo, timve chisangalalo!`
  }
];

const photo = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const categories = ['For you', 'Live', 'Gaming', 'Music', 'Technology', 'Design', 'Travel', 'Education', 'Sports', 'Podcasts'];

export const videos = [
  { id: 'aurora', title: 'I spent 48 hours under the northern lights', creator: 'Maya Chen', handle: '@mayainmotion', avatar: 'MC', color: '#bf8bfa', views: '1.2M', age: '2 hours ago', duration: '18:42', category: 'Travel', live: false, image: photo('photo-1470770841072-f978cf4d019e'), description: 'A quiet trip into the Arctic circle to watch the sky put on a show.' },
  { id: 'desk-setup', title: 'The calmest desk setup I have ever built', creator: 'Noah Williams', handle: '@noahmakes', avatar: 'NW', color: '#5ba7ff', views: '284K', age: '5 hours ago', duration: '12:08', category: 'Design', live: false, image: photo('photo-1498050108023-c5249f4df085'), description: 'A tour of the little details that make a workspace feel like yours.' },
  { id: 'synth', title: 'Making a beat from sounds in my kitchen', creator: 'Lena Park', handle: '@lenaloops', avatar: 'LP', color: '#fa8b83', views: '68K', age: '1 day ago', duration: '09:34', category: 'Music', live: false, image: photo('photo-1511379938547-c1f69419868d'), description: 'Can a kettle, a mug, and a chopping board become a whole track?' },
  { id: 'summit', title: 'A sunrise summit with no one else around', creator: 'Rohan Mehta', handle: '@roamswithro', avatar: 'RM', color: '#66c69a', views: '92K', age: '1 day ago', duration: '24:16', category: 'Travel', live: false, image: photo('photo-1464822759023-fed622ff2c3b'), description: 'An early start, a long trail, and a view worth every step.' },
  { id: 'indie-game', title: 'Building a tiny game live — cozy game dev', creator: 'Pixel Garden', handle: '@pixelgarden', avatar: 'PG', color: '#f4bd55', views: 'Live', age: '2.4K watching', duration: '', category: 'Gaming', live: true, image: photo('photo-1511512578047-dfb367046420'), description: 'Come hang out while we build a small game from scratch.' },
  { id: 'ceramics', title: 'Making a mug from a lumpy ball of clay', creator: 'Aisha Bello', handle: '@handsandclay', avatar: 'AB', color: '#d789c9', views: '410K', age: '3 days ago', duration: '15:51', category: 'Design', live: false, image: photo('photo-1565193298595-6e4a54a3d1d2'), description: 'A beginner-friendly pottery session, with all the wobbly bits left in.' },
  { id: 'deep-ocean', title: 'What we found 3,000 meters below the ocean', creator: 'Field Notes', handle: '@fieldnotes', avatar: 'FN', color: '#62c7de', views: '732K', age: '4 days ago', duration: '21:06', category: 'Education', live: false, image: photo('photo-1518837695005-2083093ee35b'), description: 'A field guide to a world most of us will never see in person.' },
  { id: 'studio-session', title: 'Sunday studio session — ask me anything', creator: 'Lena Park', handle: '@lenaloops', avatar: 'LP', color: '#fa8b83', views: 'Live', age: '816 watching', duration: '', category: 'Music', live: true, image: photo('photo-1516280440614-37939bbacd81'), description: 'Writing, recording, and answering your questions live.' },
  { id: 'coffee', title: 'A slow morning in Kyoto, filmed on 35mm', creator: 'Maya Chen', handle: '@mayainmotion', avatar: 'MC', color: '#bf8bfa', views: '950K', age: '1 week ago', duration: '11:20', category: 'Travel', live: false, image: photo('photo-1493976040374-85c8e12f0c0e'), description: 'A few favorite corners from an unhurried morning in the city.' },
  { id: 'web-design', title: 'How I design a landing page in one sitting', creator: 'Noah Williams', handle: '@noahmakes', avatar: 'NW', color: '#5ba7ff', views: '156K', age: '1 week ago', duration: '32:10', category: 'Technology', live: false, image: photo('photo-1558655146-9f40138edfeb'), description: 'From a blank canvas to a finished page, with the decisions explained.' },
  { id: 'basketball', title: 'One week of training for my first 3v3', creator: 'Court Side', handle: '@courtside', avatar: 'CS', color: '#f28f47', views: '321K', age: '2 weeks ago', duration: '14:48', category: 'Sports', live: false, image: photo('photo-1546519638-68e109498ffc'), description: 'A week of practice, small improvements, and a lot of missed shots.' },
  { id: 'reading', title: 'A gentle guide to reading more this year', creator: 'Jules Martin', handle: '@julesturns', avatar: 'JM', color: '#86bb7b', views: '81K', age: '2 weeks ago', duration: '08:52', category: 'Education', live: false, image: photo('photo-1507842217343-583bb7270b66'), description: 'Simple ways to make room for books without turning reading into homework.' },
];

export const comments = [
  { id: 1, name: 'Aria', time: '1 hour ago', text: 'The light at 12:40 is unreal. Saving this for a future trip.', likes: 284, avatar: 'AR' },
  { id: 2, name: 'Theo', time: '48 minutes ago', text: 'You made the cold look completely worth it ☃️', likes: 97, avatar: 'TH' },
  { id: 3, name: 'Samira', time: '20 minutes ago', text: 'More of these slow travel films please!', likes: 42, avatar: 'SA' },
];

export const chatSeed = [
  { id: 1, name: 'orbiting', color: '#b793fa', text: 'that color palette is so good 🌱' },
  { id: 2, name: 'lilacday', color: '#f18a9d', text: 'just joined, what are we making?' },
  { id: 3, name: 'mossy', color: '#69ca9c', text: 'a tiny cozy game! the little lamp ✨' },
  { id: 4, name: 'daybreak', color: '#f6be5b', text: 'the room is coming together' },
  { id: 5, name: 'cloud.wav', color: '#70b7ef', text: 'hi from singapore 👋' },
  { id: 6, name: 'fernfriend', color: '#d48be4', text: 'we need a cat wandering through' },
];

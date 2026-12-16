import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { categories, chatSeed, comments, videos } from './data';
import { useAppStore } from './store';
import './styles.css';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 60_000 } } });
const fetchVideos = async () => videos;

function Icon({ name, size = 20 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/></>,
    live: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/><path d="M7 2v3m10-3v3"/></>,
    studio: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8M8 13h5M8 17h3"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    play: <path d="m8 5 12 7-12 7z"/>, pause: <><path d="M8 5h3v14H8zM15 5h3v14h-3z"/></>,
    volume: <><path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/></>,
    expand: <><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/></>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"/>,
    save: <><path d="M6 3h12v18l-6-4-6 4z"/></>,
    share: <><path d="M12 16V3m-5 5 5-5 5 5"/><path d="M5 13v7h14v-7"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    filter: <><path d="M4 7h16M7 12h10m-7 5h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.more}</svg>;
}

function Avatar({ initials, color = '#8174f2', size = 'md' }) {
  return <span className={`avatar avatar-${size}`} style={{ '--avatar': color }} aria-label={initials}>{initials}</span>;
}

function AppShell() {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const submitSearch = (e) => { e.preventDefault(); navigate(`/?q=${encodeURIComponent(search)}`); setSearchOpen(false); };
  const navs = [
    { to: '/', icon: 'home', label: 'Home' },
    { to: '/?category=Live', icon: 'live', label: 'Live now' },
    { to: '/?category=For%20you', icon: 'compass', label: 'Explore' },
    { to: '/studio', icon: 'studio', label: 'Creator studio' },
  ];
  return <div className="app-shell">
    <header className="topbar">
      <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setDrawer(true)}><Icon name="menu" /></button>
      <Link to="/" className="brand"><span className="brand-mark">s<span>v</span></span><span>stream<span className="brand-light">vibe</span></span></Link>
      <form className={`top-search ${searchOpen ? 'search-expanded' : ''}`} onSubmit={submitSearch}>
        <Icon name="search" size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} onFocus={() => setSearchOpen(true)} placeholder="Search videos, creators..." aria-label="Search videos and creators" />
        {search && <button type="button" className="search-clear" onClick={() => setSearch('')} aria-label="Clear search"><Icon name="close" size={16}/></button>}
        <kbd>⌘ K</kbd>
      </form>
      <div className="top-actions">
        <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
        <button className="icon-button notifications" aria-label="Notifications"><span className="notification-dot"/><Icon name="bell" /></button>
        <button className="profile-button" aria-label="Your profile"><Avatar initials="DS" color="#e98964" /></button>
      </div>
    </header>
    <div className="app-body">
      <aside className={`sidebar ${drawer ? 'sidebar-open' : ''}`}>
        <div className="sidebar-head"><span>MENU</span><button className="icon-button sidebar-close" onClick={() => setDrawer(false)} aria-label="Close navigation"><Icon name="close" /></button></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navs.map((item, i) => <NavLink key={item.label} to={item.to} end={i === 0} onClick={() => setDrawer(false)} className={({ isActive }) => `side-link ${isActive && (i !== 1 && i !== 2 || window.location.search === '') ? 'active' : ''}`}><Icon name={item.icon}/><span>{item.label}</span>{item.label === 'Live now' && <i className="live-indicator"/>}</NavLink>)}
        </nav>
        <div className="sidebar-rule"/>
        <div className="sidebar-head"><span>YOUR CHANNELS</span><button className="icon-button tiny" aria-label="Add channel"><Icon name="plus" size={16}/></button></div>
        <div className="channel-list">
          <Link to="/watch/aurora" className="channel-link"><Avatar initials="MC" color="#bf8bfa"/><span>Maya Chen</span><i/></Link>
          <Link to="/watch/desk-setup" className="channel-link"><Avatar initials="NW" color="#5ba7ff"/><span>Noah Williams</span></Link>
          <Link to="/watch/synth" className="channel-link"><Avatar initials="LP" color="#fa8b83"/><span>Lena Park</span><i/></Link>
          <Link to="/watch/indie-game" className="channel-link"><Avatar initials="PG" color="#f4bd55"/><span>Pixel Garden</span><i/></Link>
        </div>
        <div className="sidebar-rule"/>
        <div className="sidebar-note"><span className="note-spark">✳</span><strong>Your next favorite is out there.</strong><span>Find a corner of StreamVibe that feels like yours.</span><Link to="/?category=For%20you">Explore creators <Icon name="arrow" size={15}/></Link></div>
        <div className="sidebar-footer">About <span>·</span> Help <span>·</span> Terms<br/>© 2026 StreamVibe</div>
      </aside>
      {drawer && <button className="drawer-scrim" onClick={() => setDrawer(false)} aria-label="Close navigation overlay"/>}
      <main className="main-content" onClick={() => searchOpen && setSearchOpen(false)}><Routes>
        <Route path="/" element={<HomePage/>}/><Route path="/watch/:id" element={<WatchPage/>}/><Route path="/live" element={<LivePage/>}/><Route path="/studio" element={<StudioPage/>}/><Route path="*" element={<NotFound/>}/>
      </Routes><footer className="mobile-footer">Made for the moments that move you <span>✳</span></footer></main>
    </div>
  </div>;
}

function HomePage() {
  const [params, setParams] = useSearchParams();
  const selected = params.get('category') || 'For you';
  const search = params.get('q') || '';
  const { data = [], isLoading } = useQuery({ queryKey: ['videos'], queryFn: fetchVideos });
  const [count, setCount] = useState(8);
  const filtered = useMemo(() => data.filter((v) => {
    const matchesCategory = selected === 'For you' || v.category === selected || (selected === 'Live' && v.live);
    const haystack = `${v.title} ${v.creator} ${v.category}`.toLowerCase();
    return matchesCategory && haystack.includes(search.toLowerCase());
  }), [data, selected, search]);
  const setCategory = (value) => { setCount(8); setParams((p) => { const next = new URLSearchParams(p); value === 'For you' ? next.delete('category') : next.set('category', value); return next; }); };
  const lead = data[0];
  const visible = filtered.slice(0, count);
  const loadMore = () => setCount((n) => Math.min(n + 4, filtered.length));
  return <div className="page-wrap home-page">
    <div className="welcome-row"><div><p className="eyebrow"><span className="eyebrow-dot"/> MONDAY, DECEMBER 7</p><h1>Find your <em>next thing.</em></h1><p className="welcome-copy">Good stories, kind communities, and a little inspiration for your day.</p></div><button className="soft-button" onClick={() => setCategory('Live')}><span className="pulse-dot"/> See what's live <Icon name="arrow" size={17}/></button></div>
    {!search && selected === 'For you' && lead && <section className="hero-feature" style={{ '--hero-image': `url("${lead.image}")` }}>
      <div className="hero-image"/><div className="hero-gradient"/><div className="hero-copy"><span className="hero-kicker"><span className="kicker-dash"/> TODAY'S PICK</span><h2>A little wonder<br/>goes a long way.</h2><p>Join Maya on a quiet journey into the Arctic night.</p><div className="hero-actions"><Link className="primary-button" to={`/watch/${lead.id}`}><Icon name="play" size={17}/> Watch the story</Link><span className="hero-meta">18 min <span>·</span> Travel</span></div></div><span className="hero-count">01 <i/> 04</span>
    </section>}
    <div className="section-heading"><div><p className="eyebrow">A GOOD PLACE TO START</p><h2>Made for <em>your mood.</em></h2></div><button className="plain-button filter-button"><Icon name="filter" size={17}/> Filters</button></div>
    <div className="category-row" role="tablist" aria-label="Video categories">{categories.map((c) => <button key={c} role="tab" aria-selected={selected === c} className={`category-chip ${selected === c ? 'selected' : ''}`} onClick={() => setCategory(c)}>{c === 'Live' && <i className="live-indicator"/>}{c}</button>)}</div>
    <div className="feed-title"><div><h2>{search ? `Results for “${search}”` : selected === 'For you' ? 'Picked for you' : selected === 'Live' ? 'Happening now' : `${selected}, your way`}</h2><span>{filtered.length} good things to watch</span></div><button className="plain-button" onClick={() => setCount(filtered.length)}>View all <Icon name="arrow" size={16}/></button></div>
    {isLoading ? <div className="video-grid">{[1,2,3,4].map((n) => <div className="skeleton-card" key={n}><div/><i/><b/></div>)}</div> : visible.length ? <div className="video-grid">{visible.map((video, i) => <VideoCard key={`${video.id}-${i}`} video={video}/>)}</div> : <div className="empty-state"><span>✳</span><h3>No videos found just yet</h3><p>Try another search or pick a different mood.</p><button className="plain-button" onClick={() => { setCategory('For you'); setParams({}); }}>Clear filters</button></div>}
    {visible.length < filtered.length && <div className="load-row"><button className="soft-button" onClick={loadMore}>Show me more <Icon name="arrow" size={16}/></button></div>}
    <section className="creator-promo"><div className="promo-icon">✳</div><div><span className="eyebrow">A SPACE FOR YOUR IDEAS</span><h3>Have something to share?</h3><p>Your studio is ready when you are. Start with a video, a thought, or just a hello.</p></div><Link to="/studio" className="outline-button">Open creator studio <Icon name="arrow" size={16}/></Link><span className="promo-glow"/></section>
  </div>;
}

function VideoCard({ video }) {
  const saved = useAppStore((s) => s.saved.includes(video.id));
  const toggleSaved = useAppStore((s) => s.toggleSaved);
  return <article className="video-card">
    <Link to={video.live ? `/watch/${video.id}` : `/watch/${video.id}`} className="thumb-link" aria-label={`Watch ${video.title}`}>
      <div className="video-thumb" style={{ backgroundImage: `url("${video.image}")` }}><div className="thumb-overlay"/>{video.live ? <span className="live-badge"><i/> LIVE</span> : <span className="duration-badge">{video.duration}</span>}<span className="thumb-play"><Icon name="play" size={21}/></span><span className="thumb-watch">{video.live ? video.views : 'Watch now'}</span></div>
    </Link>
    <div className="card-info"><Avatar initials={video.avatar} color={video.color}/><div className="card-copy"><Link to={`/watch/${video.id}`} className="card-title">{video.title}</Link><div className="creator-line"><span>{video.creator}</span><span className="verified">✓</span></div><div className="video-meta">{video.views} views <span>·</span> {video.age}</div></div><button className={`icon-button card-more ${saved ? 'saved' : ''}`} onClick={() => toggleSaved(video.id)} aria-label={saved ? 'Remove from saved videos' : 'Save video'} title="Save video"><Icon name="save" size={18}/></button></div>
  </article>;
}

export function VideoPlayer({ video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [quality, setQuality] = useState('1080p');
  const toggle = async () => { if (!ref.current) return; if (ref.current.paused) { try { await ref.current.play(); setPlaying(true); } catch { setPlaying(false); } } else { ref.current.pause(); setPlaying(false); } };
  useEffect(() => { const el = ref.current; if (!el) return; const update = () => setProgress(el.duration ? el.currentTime / el.duration * 100 : 0); el.addEventListener('timeupdate', update); return () => el.removeEventListener('timeupdate', update); }, [video.id]);
  const seek = (e) => { if (!ref.current || !ref.current.duration) return; const next = Number(e.target.value); ref.current.currentTime = ref.current.duration * next / 100; setProgress(next); };
  const setVol = (e) => { const val = Number(e.target.value); setVolume(val); if (ref.current) ref.current.volume = val; };
  const fullscreen = () => { const el = ref.current?.parentElement; if (el?.requestFullscreen) el.requestFullscreen(); };
  return <div className="player-frame" style={{ '--player-image': `url("${video.image}")` }}>
    <video ref={ref} className="player-video" poster={video.image} playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}><source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4"/>Your browser does not support HTML5 video.</video>
    {!playing && <button className="big-play" onClick={toggle} aria-label="Start playback"><span><Icon name="play" size={30}/></span></button>}
    <div className="player-top"><span className="player-quality-note">{video.live ? 'LIVE STREAM' : 'STREAMVIBE ORIGINAL'}</span><button className="player-top-save" aria-label="Save video"><Icon name="more"/></button></div>
    <div className="player-controls"><div className="seek-line"><input type="range" aria-label="Video progress" min="0" max="100" value={progress} onChange={seek} style={{ '--progress': `${progress}%` }}/></div><div className="controls-row"><button className="player-control" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}><Icon name={playing ? 'pause' : 'play'} size={20}/></button><button className="player-control" aria-label="Volume"><Icon name="volume" size={19}/></button><input className="volume-range" type="range" min="0" max="1" step="0.05" value={volume} aria-label="Volume" onChange={setVol}/><span className="player-time">{ref.current && Number.isFinite(ref.current.currentTime) ? formatTime(ref.current.currentTime) : '00:00'} <i>/</i> {video.duration || 'LIVE'}</span><span className="controls-spacer"/><label className="quality-select"><span className="sr-only">Playback quality</span><select value={quality} onChange={(e) => setQuality(e.target.value)}><option>1080p</option><option>720p</option><option>480p</option></select></label><button className="player-control" onClick={fullscreen} aria-label="Enter fullscreen"><Icon name="expand" size={18}/></button></div></div>
  </div>;
}
function formatTime(n) { const m = Math.floor(n / 60).toString().padStart(2, '0'); const s = Math.floor(n % 60).toString().padStart(2, '0'); return `${m}:${s}`; }

export function ChatPanel({ title = 'Live chat', compact = false }) {
  const [messages, setMessages] = useState(chatSeed);
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);
  useEffect(() => { const timer = setInterval(() => { const next = chatSeed[Math.floor(Math.random() * chatSeed.length)]; setMessages((m) => [...m, { ...next, id: Date.now(), text: ['this is so cozy ✨', 'just found this stream, hi!', 'the little details 💛', 'sending good vibes 🌿'][Math.floor(Math.random() * 4)] }].slice(-30)); }, 9500); return () => clearInterval(timer); }, []);
  useEffect(() => { if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight; }, [messages]);
  const send = (e) => { e.preventDefault(); const text = draft.trim(); if (!text) return; setMessages((m) => [...m, { id: Date.now(), name: 'you', color: '#a899f7', text }].slice(-30)); setDraft(''); };
  return <section className={`chat-panel ${compact ? 'chat-compact' : ''}`}>
    <div className="chat-heading"><div><h3>{title}</h3><span><i className="pulse-dot"/> 2,418 here with you</span></div><button className="icon-button tiny" aria-label="More chat options"><Icon name="more" size={18}/></button></div>
    <div className="chat-welcome"><span>✳</span><p>Be kind, be curious, and make room for everyone.</p><button aria-label="Dismiss chat reminder" onClick={(e) => e.currentTarget.parentElement.remove()}><Icon name="close" size={14}/></button></div>
    <div className="chat-messages" ref={listRef} aria-live="polite">{messages.map((m) => <p className="chat-message" key={m.id}><strong style={{ color: m.color }}>{m.name}</strong><span>{m.text}</span></p>)}</div>
    <form className="chat-form" onSubmit={send}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Say something kind..." maxLength={180} aria-label="Chat message"/><button type="submit" disabled={!draft.trim()} aria-label="Send message"><Icon name="arrow" size={17}/></button></form><div className="chat-footnote">Chat is a friendly simulation for this demo.</div>
  </section>;
}

function WatchPage() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === id) || videos[0];
  const saved = useAppStore((s) => s.saved.includes(video.id));
  const liked = useAppStore((s) => s.liked.includes(video.id));
  const toggleSaved = useAppStore((s) => s.toggleSaved);
  const toggleLiked = useAppStore((s) => s.toggleLiked);
  const [replyTo, setReplyTo] = useState(null);
  const [commentDraft, setCommentDraft] = useState('');
  const [localComments, setLocalComments] = useState(comments);
  return <div className="page-wrap watch-page"><div className="watch-layout"><div className="watch-main"><div className="watch-breadcrumb"><Link to="/">Home</Link><span>/</span><span>{video.category}</span></div><VideoPlayer video={video}/>
    <div className="watch-title-row"><div><div className="watch-live-label">{video.live ? <><span className="live-badge"><i/> LIVE</span><span className="watching-now">{video.views} watching</span></> : <span className="watch-category-tag">{video.category.toUpperCase()} <span>·</span> FEATURED</span>}</div><h1>{video.title}</h1><p>{video.views} views <span>·</span> {video.age}</p></div><div className="watch-actions"><button onClick={() => toggleLiked(video.id)} className={liked ? 'is-liked' : ''}><Icon name="heart" size={17}/><span>{liked ? 'Liked' : 'Like'}</span></button><button onClick={() => toggleSaved(video.id)} className={saved ? 'is-saved' : ''}><Icon name="save" size={17}/><span>{saved ? 'Saved' : 'Save'}</span></button><button onClick={() => navigator.clipboard?.writeText(window.location.href)}><Icon name="share" size={17}/><span>Share</span></button></div></div>
    <div className="creator-strip"><div className="creator-ident"><Avatar initials={video.avatar} color={video.color} size="lg"/><div><strong>{video.creator} <span className="verified">✓</span></strong><small>{video.handle} <span>·</span> 82.4K friends</small></div></div><button className="follow-button" onClick={(e) => { e.currentTarget.classList.toggle('following'); e.currentTarget.textContent = e.currentTarget.classList.contains('following') ? 'Following ✓' : 'Follow creator'; }}>Follow creator</button></div>
    <div className="video-description"><p>{video.description}</p><button className="description-more" onClick={(e) => e.currentTarget.previousElementSibling.classList.toggle('expanded')}>More about this video <span>⌄</span></button></div>
    <section className="comments-section"><div className="comments-heading"><h2>Join the conversation <span>{localComments.length + 126}</span></h2><button className="plain-button">Top comments⌄</button></div><form className="comment-composer" onSubmit={(e) => { e.preventDefault(); if (!commentDraft.trim()) return; setLocalComments((c) => [{ id: Date.now(), name: 'You', time: 'just now', text: commentDraft.trim(), likes: 0, avatar: 'DS' }, ...c]); setCommentDraft(''); }}><Avatar initials="DS" color="#e98964"/><div><input value={commentDraft} onChange={(e) => setCommentDraft(e.target.value)} placeholder="Share a thought..." aria-label="Write a comment"/><button disabled={!commentDraft.trim()}>Comment</button></div></form>
    {localComments.map((c) => <article className="comment" key={c.id}><Avatar initials={c.avatar} color="#7772cf"/><div className="comment-body"><div className="comment-author"><strong>{c.name}</strong><span>{c.time}</span></div><p>{c.text}</p><div className="comment-actions"><button onClick={(e) => { e.currentTarget.classList.toggle('is-liked'); const n = e.currentTarget.querySelector('b'); n.textContent = Number(n.textContent) + (e.currentTarget.classList.contains('is-liked') ? 1 : -1); }}>♥ <b>{c.likes}</b></button><button onClick={() => setReplyTo(replyTo === c.id ? null : c.id)}>Reply</button></div>{replyTo === c.id && <form className="reply-form" onSubmit={(e) => { e.preventDefault(); setReplyTo(null); }}><input placeholder={`Reply to ${c.name}...`} aria-label={`Reply to ${c.name}`}/><button>Reply</button></form>}</div></article>)}
    <button className="soft-button comments-more">Show more comments <Icon name="arrow" size={16}/></button></section></div>
    <aside className="watch-rail"><ChatPanel compact/><div className="up-next"><div className="rail-heading"><div><span className="eyebrow">A FEW MORE GOOD ONES</span><h3>Up next</h3></div><button className="plain-button">Autoplay <span className="toggle-on">●</span></button></div>{videos.filter((v) => v.id !== video.id).slice(0, 4).map((v) => <Link key={v.id} to={`/watch/${v.id}`} className="up-next-card"><span className="up-next-thumb" style={{ backgroundImage: `url("${v.image}")` }}>{v.live && <i className="live-indicator"/>}</span><span><strong>{v.title}</strong><small>{v.creator}</small><small>{v.views} views <i>·</i> {v.age}</small></span></Link>)}</div></aside>
  </div></div>;
}

function LivePage() {
  const liveVideos = videos.filter((v) => v.live);
  const [active, setActive] = useState(liveVideos[0]);
  return <div className="page-wrap live-page"><p className="eyebrow"><span className="pulse-dot"/> LIVE, RIGHT NOW</p><div className="section-heading live-heading"><div><h1>Come hang <em>out.</em></h1><p>Real people, making things, sharing a moment.</p></div><span className="live-total"><i/> 3,216 people watching</span></div><div className="live-layout"><div className="live-main"><VideoPlayer video={active}/><div className="live-stream-title"><div className="live-title-left"><Avatar initials={active.avatar} color={active.color} size="lg"/><div><h2>{active.title}</h2><p>{active.creator} <span>·</span> {active.category}</p></div></div><button className="follow-button" onClick={(e) => { e.currentTarget.classList.toggle('following'); e.currentTarget.textContent = e.currentTarget.classList.contains('following') ? 'Following ✓' : 'Follow'; }}>Follow</button></div></div><ChatPanel/></div><section className="live-list"><div className="feed-title"><div><h2>More streams to drop into</h2><span>Find a room that feels like yours.</span></div></div><div className="video-grid">{liveVideos.map((v) => <article key={v.id} className={`live-select-card ${active.id === v.id ? 'active' : ''}`} tabIndex="0" aria-label={`Select ${v.title}`} onClick={() => setActive(v)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(v); } }}><VideoCard video={v}/></article>)}</div></section></div>;
}

function StudioPage() {
  const [library, setLibrary] = useState(() => { try { return JSON.parse(localStorage.getItem('streamvibe-library')) || videos.slice(0, 4).map((v) => ({ ...v, status: 'Published' })); } catch { return videos.slice(0, 4).map((v) => ({ ...v, status: 'Published' })); } });
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState('');
  const fileRef = useRef(null);
  useEffect(() => { localStorage.setItem('streamvibe-library', JSON.stringify(library)); }, [library]);
  const publish = (e) => { e.preventDefault(); if (!title.trim() || !selectedFile) { setToast('Add a title and choose a video file first.'); setTimeout(() => setToast(''), 2800); return; } setUploading(true); setProgress(0); let nextProgress = 0; const timer = setInterval(() => { nextProgress = Math.min(100, nextProgress + 10); setProgress(nextProgress); if (nextProgress >= 100) { clearInterval(timer); setUploading(false); setLibrary((rows) => [{ id: `upload-${Date.now()}`, title: title.trim(), creator: 'You', category: 'New upload', views: '0', age: 'Just now', duration: '—', avatar: 'DS', color: '#e98964', image: videos[0].image, status: 'Draft' }, ...rows]); setTitle(''); setSelectedFile(null); if (fileRef.current) fileRef.current.value = ''; setToast('Your video is ready in drafts.'); setTimeout(() => setToast(''), 3000); } }, 140); };
  const deleteRow = (id) => setLibrary((rows) => rows.filter((r) => r.id !== id));
  const editRow = (row) => { const next = window.prompt('Update video title', row.title); if (next?.trim()) setLibrary((rows) => rows.map((r) => r.id === row.id ? { ...r, title: next.trim() } : r)); };
  return <div className="page-wrap studio-page"><div className="studio-welcome"><div><p className="eyebrow">YOUR CREATOR SPACE <span>✳</span></p><h1>Make room for <em>your ideas.</em></h1><p>Everything you need to share a little piece of what you love.</p></div><button className="primary-button" onClick={() => document.getElementById('upload-card')?.scrollIntoView({ behavior: 'smooth' })}><Icon name="plus" size={17}/> New video</button></div>
    <div className="stats-grid"><StatCard icon="play" label="Total views" value="28.4K" note="↗ 12% this month"/><StatCard icon="heart" label="Friends reached" value="1,204" note="↗ 8% this month"/><StatCard icon="live" label="Watch time" value="642 hrs" note="↗ 18% this month"/><StatCard icon="studio" label="Your videos" value={String(library.length).padStart(2,'0')} note="A little collection"/></div>
    <div className="studio-grid"><section id="upload-card" className="studio-card upload-card"><div className="studio-card-heading"><div><span className="eyebrow">SHARE SOMETHING</span><h2>Upload a video</h2></div><span className="step-label">01 <i/> 02</span></div><form onSubmit={publish}><label className={`drop-zone ${selectedFile ? 'file-picked' : ''}`}><input ref={fileRef} type="file" accept="video/*" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}/><span className="upload-icon"><Icon name={selectedFile ? 'check' : 'plus'} size={23}/></span><strong>{selectedFile ? selectedFile.name : 'Choose a video to share'}</strong><small>{selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(1)} MB · Ready to upload` : 'MP4, MOV, or WebM · up to 2 GB'}</small><span className="browse-link">Browse files</span></label><label className="field-label">Give it a title<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Something people will want to watch" maxLength={100}/></label><label className="field-label">Add a little context <span className="optional">OPTIONAL</span><textarea rows="3" placeholder="What is this video about?"/></label>{uploading && <div className="upload-progress"><div><span>Getting your video ready...</span><b>{progress}%</b></div><i><span style={{ width: `${progress}%` }}/></i></div>}<button className="primary-button publish-button" disabled={uploading}>{uploading ? 'Preparing your video...' : 'Add to drafts'} <Icon name="arrow" size={16}/></button></form></section>
      <section className="studio-card quick-tips"><span className="eyebrow">A FEW LITTLE TIPS</span><h2>Good things travel.</h2><p>Small touches can help your video find its people.</p><div className="tip-row"><span>01</span><div><strong>Choose a clear title</strong><small>Give people a kind hint of what's inside.</small></div></div><div className="tip-row"><span>02</span><div><strong>Make your thumbnail count</strong><small>Pick a frame that feels like the story.</small></div></div><div className="tip-row"><span>03</span><div><strong>Be yourself in the details</strong><small>A little context brings viewers closer.</small></div></div><div className="tip-note"><span>✳</span><p>Your videos are kept in this browser for this demo. Uploads are simulated; files are not sent to a server.</p></div></section></div>
    <section className="studio-card library-card"><div className="studio-card-heading"><div><span className="eyebrow">YOUR LITTLE LIBRARY</span><h2>Videos & drafts <span className="library-count">{library.length}</span></h2></div><button className="plain-button"><Icon name="filter" size={16}/> All videos</button></div><div className="library-table-wrap"><table className="library-table"><thead><tr><th>VIDEO</th><th>STATUS</th><th>VIEWS</th><th>UPDATED</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{library.map((row) => <tr key={row.id}><td><div className="table-video"><img src={row.image} alt=""/><span><strong>{row.title}</strong><small>{row.category} · {row.duration}</small></span></div></td><td><span className={`status-pill ${row.status.toLowerCase()}`}>{row.status === 'Published' && <i/>}{row.status}</span></td><td>{row.views}</td><td>{row.age}</td><td><div className="table-actions"><button onClick={() => editRow(row)} aria-label={`Edit ${row.title}`}>Edit</button><button onClick={() => deleteRow(row.id)} aria-label={`Delete ${row.title}`}>Delete</button><button className="icon-button tiny" aria-label="More actions"><Icon name="more" size={16}/></button></div></td></tr>)}</tbody></table></div><div className="table-footer">Showing {library.length} of {library.length} videos <button className="plain-button" onClick={() => document.getElementById('upload-card')?.scrollIntoView({ behavior: 'smooth' })}>Add another <Icon name="arrow" size={15}/></button></div></section>
    <section className="analytics-note"><div className="analytics-spark">✳</div><div><span className="eyebrow">A GENTLE REMINDER</span><p>Numbers tell one part of the story. The other part is the person who felt a little less alone after watching.</p></div><span className="analytics-mark">s<span>v</span></span></section>
    {toast && <div className="toast-message" role="status">{toast}</div>}
  </div>;
}
function StatCard({ icon, label, value, note }) { return <div className="stat-card"><span className="stat-icon"><Icon name={icon} size={18}/></span><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></div>; }

function NotFound() { return <div className="empty-state not-found"><span>✳</span><h1>That page wandered off.</h1><p>Let's find something good to watch instead.</p><Link to="/" className="primary-button">Back to home <Icon name="arrow" size={16}/></Link></div>; }

function Root() { return <BrowserRouter basename={import.meta.env.BASE_URL}><QueryClientProvider client={queryClient}><AppShell/></QueryClientProvider></BrowserRouter>; }

const rootElement = document.getElementById('root');
if (rootElement) createRoot(rootElement).render(<React.StrictMode><Root/></React.StrictMode>);

import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, BookOpen, ExternalLink } from 'lucide-react';
import './BlogJournal.css';

// User's specific Substack publications
const SUBSTACK_POSTS = [
    {
        id: 'substack-1',
        title: "Why Our New Website Banned the Tech Industry’s Favorite Words",
        excerpt: "Today, we officially unveiled the new travelvrse.com alongside our latest platform video. If you browse the site, you won't see words like 'metaverse' or 'web3'. Here is why.",
        date: "Jun 2026",
        image: "https://substackcdn.com/image/fetch/$s_!2DLT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa024ec02-d5db-49a4-8222-22439d56887e_1885x901.png",
        link: "https://travelvrse.substack.com/p/why-our-new-website-banned-the-tech",
        readTime: "4 min read"
    },
    {
        id: 'substack-2',
        title: "Why Next-Gen Travelers Hunt for \"Vibe\" Over Location",
        excerpt: "The way people plan travel has fundamentally broken. Next-Gen travelers are actively looking for specific cultural experiences and micro-vibes before they ever select a hotel.",
        date: "May 2026",
        image: "https://substackcdn.com/image/fetch/$s_!k-xU!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3ff25769-b76f-49dc-99a8-4e491814f90c_2938x1440.png",
        link: "https://travelvrse.substack.com/p/why-next-gen-travelers-hunt-for-vibe",
        readTime: "5 min read"
    }
];

const BlogJournal = () => {
    const [posts, setPosts] = useState(SUBSTACK_POSTS);

    useEffect(() => {
        const fetchSubstack = async () => {
            try {
                // Attempt fetching live RSS with fallback CORS proxy
                const response = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent('https://travelvrse.substack.com/feed'));
                if (!response.ok) return;
                const xmlText = await response.text();
                const parser = new DOMParser();
                const xml = parser.parseFromString(xmlText, 'text/xml');
                const items = Array.from(xml.querySelectorAll('item'));

                if (items && items.length > 0) {
                    const parsedPosts = items.slice(0, 3).map((item, index) => {
                        const title = item.querySelector('title')?.textContent || '';
                        const link = item.querySelector('link')?.textContent || 'https://travelvrse.substack.com';
                        const pubDateStr = item.querySelector('pubDate')?.textContent;
                        const date = pubDateStr 
                            ? new Date(pubDateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                            : '2026';
                        
                        const desc = item.querySelector('description')?.textContent || '';
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = desc;
                        const cleanText = (tempDiv.textContent || tempDiv.innerText || '').trim();
                        const excerpt = cleanText.length > 150 ? cleanText.substring(0, 150) + '...' : cleanText;

                        const enclosure = item.querySelector('enclosure')?.getAttribute('url');
                        const imgInContent = desc.match(/src="([^">]+)"/);
                        const image = enclosure || (imgInContent ? imgInContent[1] : SUBSTACK_POSTS[index % SUBSTACK_POSTS.length].image);

                        return {
                            id: `live-${index}`,
                            title,
                            excerpt: excerpt || SUBSTACK_POSTS[index % SUBSTACK_POSTS.length].excerpt,
                            date,
                            image,
                            link,
                            readTime: `${Math.max(3, Math.min(7, Math.ceil(cleanText.length / 500)))} min read`
                        };
                    });

                    if (parsedPosts.length > 0) {
                        setPosts(parsedPosts);
                    }
                }
            } catch (err) {
                // Silently keep the curated SUBSTACK_POSTS
                console.log('Using verified Substack posts cache');
            }
        };

        fetchSubstack();
    }, []);

    return (
        <section id="journal" className="journal-section section-padding" style={{ background: '#FAF9F6', color: '#111318' }}>
            <div className="container">
                <div className="section-header animate-fade-up" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>

                    <h2 className="journal-title" style={{ 
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', 
                        fontWeight: '600', 
                        lineHeight: '1.15',
                        letterSpacing: '-0.02em',
                        color: '#111318',
                        marginBottom: '1rem'
                    }}>
                        Our <span style={{ color: '#4F46E5' }}>Journal</span>
                    </h2>

                    <p className="subtitle" style={{ 
                        fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)', 
                        color: '#374151', 
                        maxWidth: '720px', 
                        margin: '0 auto',
                        lineHeight: '1.6'
                    }}>
                        Direct analysis on why next-gen travellers hunt for vibe, the disintermediation of legacy OTAs, and the trillion-dollar experience economy.
                    </p>
                </div>

                <div className="journal-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                    gap: '2rem', 
                    maxWidth: '1100px', 
                    margin: '0 auto 3.5rem' 
                }}>
                    {posts.map((post, index) => (
                        <a 
                            key={post.id} 
                            href={post.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={`journal-card animate-fade-up delay-${index + 1}`}
                            style={{ 
                                textDecoration: 'none', 
                                color: '#111318',
                                borderRadius: '20px',
                                border: '1px solid rgba(17, 19, 24, 0.08)',
                                background: '#FFFFFF',
                                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)',
                                display: 'flex',
                                flexDirection: 'column',
                                overflow: 'hidden',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                            }}
                        >
                            <div className="card-image-container" style={{ position: 'relative', height: '220px', overflow: 'hidden', background: '#E5E7EB' }}>
                                <img src={post.image} alt={post.title} className="card-image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div className="card-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(17, 19, 24, 0.42) 0%, transparent 55%)' }}></div>
                                <span style={{
                                    position: 'absolute',
                                    top: '16px',
                                    right: '16px',
                                    background: 'rgba(255, 255, 255, 0.94)',
                                    border: '1px solid #C7D2FE',
                                    color: '#4F46E5',
                                    fontSize: '0.7rem',
                                    fontWeight: '800',
                                    padding: '4px 10px',
                                    borderRadius: '999px',
                                    letterSpacing: '0.05em'
                                }}>
                                    SUBSTACK
                                </span>
                            </div>

                            <div className="card-content" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                <div className="card-meta" style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', fontSize: '0.82rem', color: '#4F46E5', fontWeight: 600 }}>
                                    <span className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={13} /> {post.date}</span>
                                    <span className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><BookOpen size={13} /> {post.readTime}</span>
                                </div>

                                <h3 className="card-title" style={{ 
                                    fontFamily: "'Playfair Display', Georgia, serif",
                                    fontSize: '1.3rem', 
                                    fontWeight: '600', 
                                    lineHeight: '1.3', 
                                    marginBottom: '0.75rem', 
                                    color: '#111318' 
                                }}>
                                    {post.title}
                                </h3>

                                <p className="card-excerpt" style={{ 
                                    fontSize: '0.92rem', 
                                    color: '#4B5563', 
                                    lineHeight: '1.55', 
                                    marginBottom: '1.5rem',
                                    flex: 1 
                                }}>
                                    {post.excerpt}
                                </p>

                                <div className="btn-text" style={{ 
                                    display: 'inline-flex', 
                                    alignItems: 'center', 
                                    gap: '6px', 
                                    color: '#E11D74', 
                                    fontSize: '0.84rem', 
                                    fontWeight: '700', 
                                    letterSpacing: '0.04em',
                                    textTransform: 'uppercase' 
                                }}>
                                    Read on Substack <ExternalLink size={14} />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                    <a 
                        href="https://travelvrse.substack.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                            color: '#FFFFFF',
                            padding: '14px 26px',
                            borderRadius: '999px',
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                        }}
                    >
                        <span>Subscribe &amp; Read All Articles</span>
                        <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default BlogJournal;

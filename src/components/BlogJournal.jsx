import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, BookOpen, ExternalLink } from 'lucide-react';
import '../pages/PartnerPage.css';
import './BlogJournal.css';

// Curated fallback Substack publications
const SUBSTACK_POSTS = [
  {
    id: 'substack-1',
    title: 'Why Our New Website Banned the Tech Industry’s Favorite Words',
    excerpt: "Today, we officially unveiled the new travelvrse.com alongside our latest platform video. If you browse the site, you won't see words like 'metaverse' or 'web3'. Here is why.",
    date: 'Jun 2026',
    image: 'https://substackcdn.com/image/fetch/$s_!2DLT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa024ec02-d5db-49a4-8222-22439d56887e_1885x901.png',
    link: 'https://travelvrse.substack.com/p/why-our-new-website-banned-the-tech',
    readTime: '4 min read'
  },
  {
    id: 'substack-2',
    title: 'Why Next-Gen Travelers Hunt for "Vibe" Over Location',
    excerpt: 'The way people plan travel has fundamentally broken. Next-Gen travelers are actively looking for specific cultural experiences and micro-vibes before they ever select a hotel.',
    date: 'May 2026',
    image: 'https://substackcdn.com/image/fetch/$s_!k-xU!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3ff25769-b76f-49dc-99a8-4e491814f90c_2938x1440.png',
    link: 'https://travelvrse.substack.com/p/why-next-gen-travelers-hunt-for-vibe',
    readTime: '5 min read'
  }
];

const BlogJournal = () => {
  const [posts, setPosts] = useState(SUBSTACK_POSTS);

  useEffect(() => {
    const fetchSubstack = async () => {
      try {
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
      } catch {
        // Silently keep curated SUBSTACK_POSTS fallback
      }
    };

    fetchSubstack();
  }, []);

  return (
    <section id="journal" className="journal-section">
      <div className="journal-inner">
        <div className="journal-header">
          <div style={{ maxWidth: '680px' }}>
            <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
              Vibe Insights Journal
            </div>
            <h2 className="prtn-h2">
              Research &amp; dispatches on vibe-first travel
            </h2>
            <p className="prtn-lead">
              Direct analysis on why next-gen travellers hunt for vibe, the disintermediation of legacy OTAs, and the experience economy.
            </p>
          </div>

          <a
            href="https://travelvrse.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="prtn-btn-secondary"
          >
            <span>All articles on Substack</span>
            <ExternalLink size={15} />
          </a>
        </div>

        <div className="journal-grid">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="journal-card"
            >
              <div className="journal-media">
                <img src={post.image} alt={post.title} />
              </div>

              <div className="journal-body">
                <div className="journal-meta">
                  <span className="journal-source-pill">Substack</span>
                  <span className="journal-meta-item">
                    <Calendar size={13} />
                    <span>{post.date}</span>
                  </span>
                  <span className="journal-meta-item">
                    <BookOpen size={13} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="journal-card-title">{post.title}</h3>
                <p className="journal-excerpt">{post.excerpt}</p>

                <span className="journal-read-more">
                  <span>Read on Substack</span>
                  <ExternalLink size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div>
          <a
            href="https://travelvrse.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="prtn-btn-primary"
          >
            <span>Subscribe &amp; Read All Articles</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogJournal;

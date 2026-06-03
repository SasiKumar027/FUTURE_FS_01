import useReveal from "./useReveal";

const posts = [
  {
    date: "APRIL 2026 · Dev Journal",
    title: "Building My First Full-Stack App: Lessons Learned",
    excerpt: "The journey of building the Student Work-Study Management System taught me more than any tutorial — here's what I wish I knew before starting.",
  },
  {
    date: "MAY 2026 · Python",
    title: "Why Python is Perfect for Backend Beginners",
    excerpt: "Python's simplicity and rich ecosystem make it the ideal starting point for anyone looking to explore backend development and APIs.",
  },
  {
    date: "MARCH 2026 · Tools",
    title: "How Postman Changed the Way I Test APIs",
    excerpt: "From manually writing curl commands to a visual, interactive API testing workspace — Postman was a total game changer for my workflow.",
  },
];

function BlogCard({ post, delay }) {
  const ref = useReveal();
  return (
    <div className={`blog-card reveal reveal-delay-${delay}`} ref={ref}>
      <div className="blog-date">{post.date}</div>
      <div className="blog-title">{post.title}</div>
      <p className="blog-excerpt">{post.excerpt}</p>
      <a href="#" className="blog-read-more">Read More →</a>
    </div>
  );
}

export default function Blog() {
  const h = useReveal();
  return (
    <section id="blog" className="blog-section" style={{ padding: "6rem 4rem" }}>
      <div className="section-header reveal" ref={h}>
        <span className="section-num">05 /</span>
        <h2 className="section-title">BLOG</h2>
        <div className="section-line" />
      </div>
      <div className="blog-grid">
        {posts.map((p, i) => <BlogCard key={i} post={p} delay={(i % 3) + 1} />)}
      </div>
    </section>
  );
}

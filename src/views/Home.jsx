import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CTA from '../components/CTA';
import Clients from '../components/Clients';
import Link from 'next/link';


const Home = ({ posts, postsError, clients, caseStudies }) => {

  return (
    <main>
      <Hero />
      <Services />
      <Clients clients={clients} />
      <WhyChooseUs />
      <Process />
      <section className="section-padding">
        <div className="container">
          {caseStudies?.length ? (
            <div className="home-featured-case">
              <p className="section-eyebrow">Featured case study</p>
              <h2><Link href={`/case-studies/${caseStudies[0].slug}`}>{caseStudies[0].title}</Link></h2>
              <p>{caseStudies[0].summary}</p>
              <Link href="/case-studies">View case studies</Link>
            </div>
          ) : (
            <div className="home-featured-case">
              <p className="section-eyebrow">Featured case study</p>
              <h2>Project details pending confirmation</h2>
              <p>[ADD REAL DATA] Add an approved client name, problem, solution, and verifiable outcomes before publishing.</p>
              <Link href="/case-studies">View case studies</Link>
            </div>
          )}
        </div>
      </section>
      <section className="section-padding home-latest-posts">
        <div className="container">
          <p className="section-eyebrow">From the blog</p>
          <h2>Practical notes on software and product building</h2>
          {postsError ? (
            <p role="status">Recent posts are temporarily unavailable: {postsError}</p>
          ) : posts.length ? (
            <div className="service-overview-grid">
              {posts.map((post) => (
                <article key={post.slug} className="service-overview-card">
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </div>
          ) : (
            <p>New articles will appear here as they are published.</p>
          )}
          <p><Link href="/blog">Browse the blog</Link></p>
        </div>
      </section>
      <CTA />
    </main>
  );
};

export default Home;

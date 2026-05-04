import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Link } from "wouter";
import { CalendarDays, User, ArrowRight } from "lucide-react";

export const blogPosts = [
  {
    slug: "complete-guide-fullstack",
    title: "The Complete Guide to Full Stack Web Development",
    snippet: "A comprehensive walkthrough of modern full-stack development practices, tools, and patterns for building production-ready web applications.",
    category: "Tutorials",
    author: "Janette Lynch",
    publishDate: "November 8, 2022",
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?&fit=crop&w=800&h=600",
    imageAlt: "Code on a computer screen showing full stack web development",
  },
  {
    slug: "essential-data-structures",
    title: "Essential Data Structures and Algorithms",
    snippet: "Master the fundamental data structures and algorithms every developer needs to know for technical interviews and real-world problem solving.",
    category: "Technology",
    author: "Marcell Ziemann",
    publishDate: "November 5, 2022",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?&fit=crop&w=800&h=600",
    imageAlt: "Abstract data visualization representing algorithms",
  },
  {
    slug: "how-to-become-frontend-master",
    title: "How to Become a Frontend Master",
    snippet: "Your roadmap to becoming a world-class frontend developer — from core HTML/CSS/JS fundamentals to advanced React patterns and performance optimization.",
    category: "Tutorials",
    author: "Robert Palmer",
    publishDate: "November 3, 2022",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?&fit=crop&w=800&h=600",
    imageAlt: "Developer working on frontend code in a dark IDE",
  },
];

export default function Blog() {
  return (
    <Layout>
      {/* Page header */}
      <div className="bg-[#0d0d0d] border-b border-white/10">
        <Container className="py-10">
          <div className="inline-block border border-white/15 px-3 py-1 mb-3">
            <span className="t-body text-xs font-semibold uppercase tracking-widest">Latest Articles</span>
          </div>
          <h1 className="text-4xl font-bold text-white">Our Blog</h1>
          <p className="mt-2 t-sub text-base">We write about building startups and thoughts going on our mind.</p>
        </Container>
      </div>

      <div className="bg-[#121212]">
        <Container className="py-10">
          <main className="pb-16">
            <ul className="space-y-0 max-w-4xl mx-auto border-t border-white/10" aria-label="Blog posts">
              {blogPosts.map((post, index) => (
                <li key={post.slug} data-testid={`card-blog-${post.slug}`}>
                  <Link href={`/blog/${post.slug}`}>
                    <article className="group grid md:grid-cols-2 gap-6 md:gap-10 items-center py-10 hover:bg-white/3 px-4 -mx-4 transition-colors cursor-pointer">
                      <div className="overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors">
                        <img
                          src={post.image}
                          alt={post.imageAlt}
                          className="w-full aspect-video object-cover object-center group-hover:scale-105 transition-transform duration-300 opacity-80 group-hover:opacity-100"
                          loading={index <= 1 ? "eager" : "lazy"}
                        />
                      </div>
                      <div>
                        <span
                          className="text-xs font-semibold uppercase tracking-widest t-sub border border-white/10 px-3 py-1"
                          data-testid={`badge-category-${post.slug}`}
                        >
                          {post.category}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight mt-3 group-hover:text-[#f0f0f0] transition-colors">
                          {post.title}
                        </h2>
                        <p className="t-sub mt-3 leading-relaxed text-sm md:text-base line-clamp-3">
                          {post.snippet}
                        </p>
                        <div className="flex items-center gap-4 mt-4 text-sm t-muted">
                          <span className="flex items-center gap-1.5" data-testid={`text-author-${post.slug}`}>
                            <User className="w-3.5 h-3.5" aria-hidden="true" />
                            {post.author}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time className="flex items-center gap-1.5" dateTime={post.publishDate} data-testid={`text-date-${post.slug}`}>
                            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                            {post.publishDate}
                          </time>
                        </div>
                        <div className="flex items-center gap-1 mt-4 t-body text-sm font-semibold group-hover:gap-2 transition-all">
                          Read article
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </div>
                      </div>
                    </article>
                  </Link>
                  {index < blogPosts.length - 1 && <div className="border-t border-white/10" />}
                </li>
              ))}
            </ul>
          </main>
        </Container>
      </div>
    </Layout>
  );
}

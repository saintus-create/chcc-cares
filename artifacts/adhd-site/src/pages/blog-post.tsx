import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Link, useParams } from "wouter";
import { ArrowLeft, CalendarDays, User, Clock, Info } from "lucide-react";
import { blogPosts } from "@/pages/blog";

const postContent: Record<string, string> = {
  "complete-guide-fullstack": `
Full stack development requires mastery of both frontend and backend technologies. In this guide, we'll walk through everything you need to know to build production-ready applications.

## What is Full Stack Development?

Full stack development refers to the ability to work on both the front end (client-side) and back end (server-side) of an application. A full stack developer is comfortable with user interface design as well as server-side programming, databases, and APIs.

## Frontend Technologies

The frontend is what users see and interact with. Modern frontend development centers around three core technologies:

- **HTML** — Structure and semantic markup
- **CSS** — Styling, layout, and visual design
- **JavaScript** — Interactivity and dynamic behavior

Frameworks like React, Vue, and Svelte build on these foundations to enable faster, more maintainable development.

## Backend Technologies

The backend handles data processing, business logic, and database operations. Common backend technologies include:

- **Node.js** — JavaScript runtime for server-side code
- **PostgreSQL / MySQL** — Relational databases
- **REST APIs and GraphQL** — Communication patterns between client and server
- **Authentication** — JWT, OAuth, session management

## Building Your First Full Stack App

Start with a well-defined data model. Know what entities your application needs, their relationships, and what operations users will perform on them. From there, design your API contract before writing a single line of frontend code.

## Deployment and DevOps

Modern full stack developers are also expected to understand deployment pipelines. Platforms like Vercel, Railway, and Render have made deployment accessible to all developers without deep DevOps expertise.

## Conclusion

Full stack development is a broad discipline that rewards curiosity and continuous learning. Start with the fundamentals, build real projects, and never stop exploring new tools and techniques.
  `,
  "essential-data-structures": `
Data structures and algorithms form the bedrock of computer science. Understanding them deeply will make you a better developer and help you ace technical interviews.

## Why Data Structures Matter

Every application you build relies on data structures, whether you realize it or not. Arrays, hash maps, queues, and trees all serve specific purposes and have different performance characteristics.

## Core Data Structures

### Arrays
The simplest data structure — a contiguous block of memory holding elements of the same type. O(1) random access, O(n) insertion/deletion.

### Hash Maps
Key-value stores with O(1) average-case lookups. The foundation of caches, counters, and frequency maps.

### Linked Lists
Dynamic size with O(1) insertion at head/tail. Used in queues, stacks, and as building blocks for more complex structures.

### Trees
Hierarchical structures with O(log n) operations when balanced. Binary search trees, heaps, and tries each serve unique use cases.

### Graphs
The most general structure — any node connected to any other node. Used for social networks, routing, and dependency resolution.

## Essential Algorithms

- **Binary Search** — O(log n) search in sorted arrays
- **Merge Sort / Quick Sort** — O(n log n) comparison-based sorting
- **BFS / DFS** — Graph and tree traversal
- **Dynamic Programming** — Optimization through memoization

## Practice Makes Perfect

The best way to internalize these concepts is through deliberate practice. Platforms like LeetCode and HackerRank provide thousands of problems organized by topic and difficulty.
  `,
  "how-to-become-frontend-master": `
Becoming a world-class frontend developer takes dedication, but the path is clearer than you might think. Here's your complete roadmap.

## Start with the Fundamentals

No framework knowledge will save you if your fundamentals are weak. Before learning React or Vue, invest serious time in:

- **Semantic HTML** — Know every element and when to use it
- **CSS fundamentals** — Flexbox, Grid, the cascade, specificity
- **Vanilla JavaScript** — DOM manipulation, events, async/await, ES6+

## Learn a Modern Framework

React currently dominates the job market. Start there. Understand components, state, props, hooks, and the component lifecycle.

## Master the Developer Experience

Professional frontend development involves much more than writing components:

- **TypeScript** — Type safety at scale
- **Testing** — Unit tests with Vitest, integration tests with Testing Library
- **Build tools** — Vite, webpack, and bundler concepts
- **Version control** — Git workflows, pull requests, code review

## Performance is a Feature

Great frontend developers obsess over performance. Learn:

- Core Web Vitals (LCP, CLS, FID)
- Code splitting and lazy loading
- Image optimization
- Caching strategies

## Accessibility is Non-Negotiable

Every frontend developer must understand WCAG guidelines and build accessible interfaces. Screen reader testing, keyboard navigation, and color contrast are not optional.

## Build in Public

The fastest way to grow is to build real projects and share them. Write blog posts, contribute to open source, and engage with the frontend community on platforms like Twitter and GitHub.
  `,
};

const categoryColors: Record<string, string> = {
  Tutorials: "bg-white/5 t-body border-white/10",
  Technology: "bg-white/5 t-body border-white/10",
};

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <Container className="py-20 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Post not found</h1>
          <p className="text-muted-foreground mb-8">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/blog" className="text-primary font-semibold underline hover:no-underline">
            Back to Blog
          </Link>
        </Container>
      </Layout>
    );
  }

  const content = postContent[slug] ?? "";
  const readTime = Math.ceil(content.split(/\s+/).length / 200);

  return (
    <Layout>
      <Container>
        {/* Breadcrumb */}
        <div className="py-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" data-testid="breadcrumb-home" className="text-primary hover:underline text-sm">
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/blog" data-testid="breadcrumb-blog" className="text-primary hover:underline text-sm">
                    Blog
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-sm text-muted-foreground line-clamp-1">
                  {post.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="max-w-3xl mx-auto pb-20">
          {/* Category */}
          <Badge
            className={`text-xs font-semibold uppercase tracking-widest border px-3 py-1 ${categoryColors[post.category] ?? "bg-secondary text-secondary-foreground border-border"}`}
            data-testid="badge-category"
          >
            {post.category}
          </Badge>

          {/* Title */}
          <h1
            className="text-3xl md:text-4xl font-bold text-foreground leading-tight mt-4 mb-6"
            data-testid="heading-post-title"
          >
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1.5" data-testid="text-author">
              <User className="w-4 h-4" aria-hidden="true" />
              {post.author}
            </span>
            <span aria-hidden="true">·</span>
            <time className="flex items-center gap-1.5" dateTime={post.publishDate} data-testid="text-date">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              {post.publishDate}
            </time>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5" data-testid="text-read-time">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {readTime} min read
            </span>
          </div>

          {/* Hero image */}
          <div className="border border-white/10 mb-8 overflow-hidden">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="w-full aspect-video object-cover"
              loading="eager"
            />
          </div>

          {/* USWDS callout */}
          <Alert className="border-l-4 border-l-[#005ea2] bg-[#1a1a1a] border-white/10 mb-8">
            <Info className="w-4 h-4 t-sub" />
            <AlertDescription className="text-sm t-body">
              This article is part of our ongoing series on web development best practices and modern tooling.
            </AlertDescription>
          </Alert>

          {/* Content */}
          <div className="prose prose-slate max-w-none">
            {content.trim().split("\n\n").map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold text-foreground mt-8 mb-3 pb-2 border-b-2 border-border">
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              if (block.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-lg font-semibold text-foreground mt-6 mb-2">
                    {block.replace("### ", "")}
                  </h3>
                );
              }
              if (block.startsWith("- ")) {
                const items = block.split("\n").filter((l) => l.startsWith("- "));
                return (
                  <ul key={i} className="list-disc list-inside space-y-2 my-4">
                    {items.map((item, j) => (
                      <li key={j} className="text-muted-foreground leading-relaxed">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: item
                              .replace("- ", "")
                              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p
                  key={i}
                  className="text-muted-foreground leading-relaxed my-4"
                  dangerouslySetInnerHTML={{
                    __html: block.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                  }}
                />
              );
            })}
          </div>

          <Separator className="my-10" />

          {/* Back link */}
          <Link
            href="/blog"
            data-testid="link-back-to-blog"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline focus:outline-2 focus:outline-offset-2 focus:outline-ring"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to all articles
          </Link>
        </div>
      </Container>
    </Layout>
  );
}

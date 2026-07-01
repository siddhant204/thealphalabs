import { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogList } from "./BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on software development, automation, AI, and tech strategy from The Alpha Labs team.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-alpha-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-alpha-ink mb-6">
            Blog
          </h1>
          <p className="text-lg text-alpha-muted">
            Thoughts on building software, automating workflows, and leveraging
            technology for business growth.
          </p>
        </div>

        {/* Blog Posts */}
        <BlogList posts={posts} />
      </div>
    </section>
  );
}

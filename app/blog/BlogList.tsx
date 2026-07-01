"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { BlogPostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

interface BlogListProps {
  posts: BlogPostMeta[];
}

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-alpha-muted text-lg mb-4">No posts yet.</p>
        <p className="text-alpha-muted">
          Check back soon for insights on development, automation, and tech
          strategy.
        </p>
      </div>
    );
  }

  const [featured, ...rest] = posts;

  return (
    <div className="space-y-12">
      {/* Featured Post */}
      {featured && (
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="group"
        >
          <Link href={`/blog/${featured.slug}`}>
            <div className="p-8 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50 hover:border-alpha-orange/30 transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 text-xs font-medium bg-alpha-orange/20 text-alpha-orange rounded-sm">
                  Featured
                </span>
                <div className="flex items-center gap-4 text-sm text-alpha-muted">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(featured.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featured.readingTime}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-alpha-ink mb-4 group-hover:text-alpha-orange transition-colors">
                {featured.title}
              </h2>

              <p className="text-alpha-muted leading-relaxed mb-6 max-w-3xl">
                {featured.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {featured.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-alpha-graphite text-alpha-muted rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="flex items-center gap-2 text-alpha-orange opacity-0 group-hover:opacity-100 transition-opacity">
                  Read article
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      )}

      {/* Rest of Posts */}
      {rest.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="h-full p-6 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50 hover:border-alpha-orange/30 transition-all duration-300">
                  <div className="flex items-center gap-3 text-sm text-alpha-muted mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.date)}
                    </span>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-alpha-ink mb-3 group-hover:text-alpha-orange transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-alpha-muted text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-alpha-graphite text-alpha-muted rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}

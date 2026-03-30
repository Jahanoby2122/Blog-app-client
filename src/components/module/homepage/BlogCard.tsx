import { BlogPost } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
        {post.thumbnail ? (
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-sm font-medium text-gray-500">
            No Thumbnail
          </div>
        )}

        {post.isFeature && (
          <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white">
            Featured
          </span>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="rounded-full bg-green-100 px-2.5 py-1 font-medium text-green-700">
            {post.status}
          </span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>

        <div>
          <h2 className="line-clamp-2 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
            {post.content}
          </p>
        </div>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>👁 {post.views}</span>
            <span>💬 {post._count?.comments || 0}</span>
          </div>

          <Link
            href={`/blogs/${post.id}`}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
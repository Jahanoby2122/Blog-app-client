import { env } from "@/env";
import { revalidateTag, updateTag } from "next/cache";
import { cookies } from "next/headers";
import React from "react";
import { toast } from "sonner";

const CreateBlogFormServer = () => {

    const API_URL = env.API_URL;

  const serverBlog = async (formData: FormData) => {
    "use server";

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const tags = formData.get("tags") as string;

    // Convert tags string → array
    const tagArray = tags.split(",").map(tag => tag.trim()).filter((item): item is string => !!item);

    console.log({
      title,
      content,
      tags: tagArray,
    });


    const cookieStore = cookies()

    const  res = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "cookie": (await cookieStore).toString()
      },
      body: JSON.stringify({
        title,
        content,
        tags: tagArray,
      }),
    });

    console.log(res)


    if(res.ok){
      // revalidateTag("blog-posts", "max");
      updateTag("blog-posts");

      
    }




  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 
    bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg 
      bg-white dark:bg-gray-800 transition-colors duration-300">
        
        <h1 className="text-2xl font-bold text-center mb-2 
        text-gray-800 dark:text-white">
          Create Blog
        </h1>

        <p className="text-sm text-center mb-6 
        text-gray-500 dark:text-gray-400">
          Write your blog and submit it
        </p>

        <form action={serverBlog} className="space-y-4">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2 
            text-gray-700 dark:text-gray-300">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter blog title"
              required
              className="w-full px-4 py-3 rounded-xl border outline-none transition
              bg-white dark:bg-gray-700
              text-gray-800 dark:text-white
              border-gray-300 dark:border-gray-600
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium mb-2 
            text-gray-700 dark:text-gray-300">
              Content
            </label>

            <textarea
              name="content"
              rows={4}
              placeholder="Write your blog content..."
              required
              className="w-full px-4 py-3 rounded-xl border outline-none transition
              bg-white dark:bg-gray-700
              text-gray-800 dark:text-white
              border-gray-300 dark:border-gray-600
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-2 
            text-gray-700 dark:text-gray-300">
              Tags (comma separated)
            </label>

            <input
              type="text"
              name="tags"
              placeholder="e.g. react, nextjs, coding"
              className="w-full px-4 py-3 rounded-xl border outline-none transition
              bg-white dark:bg-gray-700
              text-gray-800 dark:text-white
              border-gray-300 dark:border-gray-600
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-medium transition
            bg-blue-600 hover:bg-blue-700
            text-white"
          >
            Create Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlogFormServer;
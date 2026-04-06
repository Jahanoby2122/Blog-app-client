import { env } from "@/env"
import { BlogData } from "@/types"
import { cookies } from "next/headers"
import { object } from "zod"

const API_URL = env.API_URL

interface serviceOptions {
  cache?: RequestCache
  revalidate?: number
}

interface getBlogParams {
  isFeatured?: boolean
  search?: string
}


export const blogService = {
  getBlogPost: async (params?: getBlogParams, options?: serviceOptions) => {

    try {

      const url = new URL(`${API_URL}/posts`)





      if (params) {

        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined) {
            url.searchParams.append(key, value)
          }

        });
      }



      const config: RequestInit = {}

      if (options?.cache) {
        config.cache = options.cache

      }

      if (options?.revalidate) {
        config.next = { revalidate: options.revalidate }

      }


      console.log(url.toString())


      config.next = { ...config.next, tags: ["blog-posts"] }



      const res = await fetch(url.toString(), config)
      const data = await res.json()
      return { data, error: null }

    } catch (error) {
      console.error("Failed to fetch blog posts:", error);
      return { data: null, error: "Failed to fetch blog posts" };
    }


  },
  getBlogPostById: async (id: string) => {
    try {
      const url = `${API_URL}/posts/${id}`
      const res = await fetch(url)
      const data = await res.json()
      return { data, error: null }

    }
    catch (eror) {
      console.error(`Failed to fetch blog post with id ${id}:`, eror);
      return { data: null, error: `Failed to fetch blog post with id ${id}` };

    }
  },
  createBlogPost: async (blogData: BlogData) => {
    try {
      const cookieStore = cookies()

          const  res = await fetch(`${API_URL}/posts`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "cookie": (await cookieStore).toString()
            },
            body: JSON.stringify(blogData)
          });

          

          const data = await res.json()

          if(data.error){
              return {data: null, error: {message: data.error || "Failed to create blog post"}};
            }
          return {data: data, error: null}

    }catch(error){
      return { success: false, error: "Failed to create blog post" };

    }

  }

}
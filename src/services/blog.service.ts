import { env } from "@/env"

const API_URL = env.API_URL

export const blogService= {
    getBlogPost: async()=>{

       try{
         const res = await fetch(`${API_URL}/posts`, { cache: "no-store" })
         const data = await res.json()
         return {data, error: null}

       }catch(error){
        console.error("Failed to fetch blog posts:", error);
        return { data: null, error: "Failed to fetch blog posts" };
       }
       

    }

}
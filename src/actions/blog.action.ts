"use server";

import { blogService } from "@/services/blog.service"
import { BlogData } from "@/types";
import { updateTag } from "next/cache";

export const getBlogsActions= async ()=>{
    return await blogService.getBlogPost()
}


export const CreateBlogPost = async (data: BlogData)=>{

    const res = await blogService.createBlogPost(data)
     updateTag("blog-posts");

    return res; 

}
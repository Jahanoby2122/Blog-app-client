"use server";

import { blogService } from "@/services/blog.service"

export const getBlogsActions= async ()=>{
    return await blogService.getBlogPost()
}
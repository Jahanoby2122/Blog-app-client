import BlogCard from "@/components/module/homepage/BlogCard";
import { blogService } from "@/services/blog.service";
import { userService } from "@/services/user.service";
import { BlogPost } from "@/types";

const HomePage = async () => {

  const {data}= await blogService.getBlogPost()
  console.log(data)




  return (
   <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-1">
  {data?.data?.map((post: BlogPost) => (
    <BlogCard key={post.id} post={post} />
  ))}
</div>
  );
};

export default HomePage;
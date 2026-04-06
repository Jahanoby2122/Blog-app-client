import AthleticStats from "@/components/module/homepage/AthleticStats";
import { Banner } from "@/components/module/homepage/Banner";
import BlogCard from "@/components/module/homepage/BlogCard";
import HowItWorks from "@/components/module/homepage/HowItWorks";
import PopularSports from "@/components/module/homepage/PopularSports";
import Sports from "@/components/module/homepage/Sports";
import Testimonials from "@/components/module/homepage/Testimonials";
import { blogService } from "@/services/blog.service";
import { BlogPost } from "@/types";

const HomePage = async () => {

  const {data}= await blogService.getBlogPost({
    isFeatured: false,
    search: ""

  }, { cache: "no-store" })
  console.log(data)




  return (
   <div >
    <div>
      <Banner></Banner>
      
    </div>
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto ">
    {data?.data?.map((post: BlogPost) => (
    <BlogCard key={post.id} post={post} />
   
  ))}
  </div>

   <Sports></Sports>
   <PopularSports></PopularSports>
   <AthleticStats></AthleticStats>
   <HowItWorks></HowItWorks>
   <Testimonials></Testimonials>
</div>
  );
};

export default HomePage;
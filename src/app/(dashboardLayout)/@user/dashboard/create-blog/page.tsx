import CreateBlogFormServer from '@/components/module/user/createBlog/CreateBlogFormServer'
import CreateBlogFromClient from '@/components/module/user/createBlog/CreateBlogFromClient'
import { blogService } from '@/services/blog.service'
import React from 'react'

const CreateBlog = async() => {

  const {data} = await blogService.getBlogPost()




  return (
    <div className='grid grid-cols-4 gap-20'>
     <div>
       {/* <CreateBlogFormServer></CreateBlogFormServer> */}
       <CreateBlogFromClient></CreateBlogFromClient>
     </div>
    <div>
        {
        data.data?.map((item: any) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <h1>{item.length}</h1>

          </div>
        )) 
      }
    </div>
    </div>
  )
}

export default CreateBlog
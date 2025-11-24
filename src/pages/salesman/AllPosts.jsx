import React, { useEffect } from 'react'
import PostCard from "../../component/PostCard"
import { getAllPost } from '../../services/salesmanService';

const AllPosts = () => {

const [posts, setPosts] = React.useState([]);

useEffect(()=>{
  const fetchData = async () => {
    try {
      const response = await getAllPost();
      console.log(response);
      setPosts(response.data.posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  fetchData();
},[])




  return (
    <div className='flex flex-row gap-4 p-4 flex-wrap'>
      {posts.map(post => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  )
}

export default AllPosts


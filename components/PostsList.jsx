'use client';
import React, { useState, useEffect } from "react";
import { getPosts } from "../services/api";  
import PostItem from "./PostItem";


export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try{

        const data = await getPosts();
        setPosts(data);

      }catch(err){
        setError(err.message);

      }finally{

        setLoading(false);
      }

    }

    loadPosts();
  }, []);
  

    
    

  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          {loading && <p>Loading posts...</p>}
          {error && <p className="text-red-500">Error: {error}</p>}

        {posts.map( (post) => <PostItem key={post.id} post={post} />)}
        
    </div>
  );
}
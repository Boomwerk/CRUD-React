'use client';
import React, { useState, useEffect } from "react";
import { getPosts, getUserById } from "../services/api";  
import PostItem from "./PostItem";


export default function PostsList() {
  const [user, setUser] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const loadPosts = async () => {
      
      try{
        const postsData = await getPosts();

        const postsWithUser = await Promise.all(
          postsData.map(async(post) => {
            const user = await getUserById(post.userId);
            return {...post,user}

          })
        )

        setPosts(postsWithUser);

      }catch(err){
        setError(err.message);

      }finally{
        setLoading(false);
      }

    }

    loadPosts();
  }, []);
  

    
    

  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black pt-10">
      {loading && <p>Loading posts...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}


      {posts.map( (post) => {
          return <PostItem key={post.id} post={post} user={post.user} />;
        }
      )}
        
    </div>
  );
}
import react from "react";


export default function PostItem({post}) {

    return(
        <div className="flex flex-col justify-center items-center w-3.5/4 bg-white rounded-lg shadow-md p-6 mb-6">
          <h1>{post.title}</h1>
          <p>{post.body}</p>
          <p>Author: {post.userId}</p>
          <a href="" className="bg-blue-500 hover:bg-blue-400 text-white p-2 rounded-md">Voir Plus</a>
        </div>
    );
}
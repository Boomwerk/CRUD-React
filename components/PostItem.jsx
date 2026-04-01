import react from "react";


export default function PostItem({post, user}) {

    return(
        <div className="flex flex-col justify-center w-3.5/4 bg-white rounded-lg shadow-md p-6 mb-6 w-1/2">
            <h1 className="text-xl font-bold mb-4">{post.title.toUpperCase()}</h1>
            <p className="text-gray-700 mb-2">{post.body}</p>
            <p className="text-sm text-black-50 font-bold mb-5">Author: {user.username}</p>
            <a href={`/post/${post.id}`} className="bg-blue-500 hover:bg-blue-400 text-white p-2 rounded-md text-center">Voir Plus</a>
        </div>
    );
}
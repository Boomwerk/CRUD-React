const URI_BASE = "https://jsonplaceholder.typicode.com";

export async function getPosts(limit = 10){
    const res =  await fetch(`${URI_BASE}/posts?_limit=${limit}`);
    if(!res.ok){
        throw new Error("Failed to fetch posts");
    }

    const data = await res.json();

    return data.slice(0, limit);
}

export async function getUserById(id){
    const res =  await fetch(`${URI_BASE}/users/${id}`);
    
    if(!res.ok){
        throw new Error("Failed to fetch user");
    }

    const data = await res.json();

    return data;


}   

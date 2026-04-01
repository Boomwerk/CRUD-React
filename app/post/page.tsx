import Navbar from "../../components/Navbar";
import Posts from "../../components/PostsList";

export default function Home() {
  return (
    <>
      <Navbar/>
      <main className="flex flex-col items-center justify-between p-24">
        <Posts/>
      </main>
    </>
      
      
  );
}

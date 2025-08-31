import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";
import Masonry from "@/components/macro-components/server/Masonry";


export default function Home() {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-cyan-600 via-green-500 to-cyan-800 overflow-y-scroll">
      <HomeNav showLoginBtn />
      <Masonry />
    </div>
  );
}

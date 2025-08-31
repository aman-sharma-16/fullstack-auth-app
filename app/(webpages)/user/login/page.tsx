import Login from "@/components/macro-components/client/LoginComponent/Login";
import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";

export default function Home() {
  return (
    <>
      <HomeNav showLoginBtn={false} />
      <Login />
    </>
  );
}

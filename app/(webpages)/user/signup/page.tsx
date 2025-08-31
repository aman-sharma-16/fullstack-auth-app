import SignUp from "@/components/macro-components/client/SignUpComponent/SignUp";
import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";

export default function Home() {
  return (
    <>
      <HomeNav showLoginBtn={false} />
      <SignUp />
    </>
  );
}

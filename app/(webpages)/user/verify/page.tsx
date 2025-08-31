import OtpBox from "@/components/macro-components/client/OtpBoxComponent/OtpBox";
import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";

export default function Home() {
  return (
    <>
      <HomeNav showLoginBtn={false} />
      <OtpBox />
    </>
  );
}

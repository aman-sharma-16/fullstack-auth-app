import ForgotPasswordVerifyOtpBox from "@/components/macro-components/client/ForgotPasswordComponents/ForgotPasswordVerifyOtpBox";
import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";

export default function Home() {
  return (
    <>
      <HomeNav showLoginBtn={false} />
      <ForgotPasswordVerifyOtpBox />
    </>
  );
}

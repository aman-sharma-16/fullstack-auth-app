import ForgotPasswordOtpRequestBox from "@/components/macro-components/client/ForgotPasswordComponents/ForgotPasswordOtpRequestBox";
import HomeNav from "@/components/macro-components/server/HomeNavComponent/HomeNav";

export default function Home() {
  return (
    <>
      <HomeNav showLoginBtn={false} />
      <ForgotPasswordOtpRequestBox />
    </>
  );
}

import CreateDialogBoxMobile from "@/components/macro-components/client/CreateDialogComponents/CreateDialogBoxMobile";
import OverviewBox from "@/components/macro-components/server/OverviewBox";
import RecentWorkContainer from "@/components/macro-components/server/RecentWorkContainer";

export default function Home() {
  return (
    <>
      <RecentWorkContainer />
      <OverviewBox />
      <CreateDialogBoxMobile />
    </>
  );
}

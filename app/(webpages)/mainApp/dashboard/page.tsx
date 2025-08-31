import UserTable from "@/components/macro-components/client/UserTable";
import StatsContainer from "@/components/macro-components/server/StatsContainer";

const page = () => {
  return (
    <>
      <StatsContainer />
      <UserTable />
    </>
  );
};

export default page;

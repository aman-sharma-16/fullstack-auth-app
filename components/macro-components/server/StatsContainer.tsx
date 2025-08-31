import React from "react";
import StatsBox from "./StatsBox";
import { InfoOutlined } from "@mui/icons-material";
import { IconProperties } from "@/utilities/designUtils/IconAndIconButtonDesign";

const StatsContainer = () => {
  // TODO : The data is coming from the database server
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 md:gap-8 md:p-6 gap-3 p-3 w-full min-h-52 max-h-[400px] relative">
      <StatsBox
        title="User Sessions"
        value={"78"}
        description="All time platform visits"
        shadowColor="blue"
        icon={<InfoOutlined className="text-black" sx={IconProperties} />}
      />
      <StatsBox
        title="Products sold"
        value={"78"}
        description="All time product purchases"
        shadowColor="yellow"
        icon={
          <InfoOutlined
            className="text-black ml-3 md:ml-0"
            sx={IconProperties}
          />
        }
      />
      <StatsBox
        title="Purchase Rate"
        value={"78 %"}
        description="Visits that result in purchase"
        shadowColor="rgb(0,200,0)"
        icon={<InfoOutlined className="text-black" sx={IconProperties} />}
      />
      <StatsBox
        title="Bounce Rate"
        value={"78 %"}
        description="Visits that leaves without purchase"
        shadowColor="red"
        icon={<InfoOutlined className="text-black" sx={IconProperties} />}
      />
    </div>
  );
};

export default StatsContainer;

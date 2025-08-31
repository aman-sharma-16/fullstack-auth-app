"use client";

import { useState } from "react";
import ProjectListBtn from "@/components/buttons/ProjectListBtn";
import CreateDialogBox from "../CreateDialogComponents/CreateDialogBox";
import { ProjectItem, ProjectItemPublic } from "../../server/ProjectItem";

const ProjectList = () => {
  const [showPrivateList, setShowPrivateList] = useState(true);
  return (
    <>
      <ProjectListBtn
        showPrivateList={showPrivateList}
        setShowPrivateList={setShowPrivateList}
      />
      <div className="w-[inherit] md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-4">
        <CreateDialogBox />
        {showPrivateList ? <ProjectItem /> : <ProjectItemPublic />}
      </div>
    </>
  );
};

export default ProjectList;

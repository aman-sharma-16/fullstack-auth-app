import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import localDatabase from "@/db";
import Link from "next/link";

const arr = [1, 2, 3, 4, 5, 6];

const ProjectItem = () => {
  return localDatabase.todoTable.map((item) => (
    <Link
      href={frontendRoutePath.mainApp.dashboard}
      key={item.todo_id}
      className="w-max md:h-36 h-10 my-2 rounded-lg"
    >
      <div className="bg-white/30 md:w-56 lg:w-64 md:h-36 h-10 py-[0.55rem] w-[inherit] pl-5 md:p-0 shadow-sm rounded-lg text-[0.9rem] font-semibold hover:bg-white/60 transition-all delay-100 duration-300 md:hover:scale-105">
        <p className=" h-9 md:flex items-center md:justify-center md:bg-gradient-to-b md:from-white/30 md:via-white/10 md:to-white/5 md:rounded-t-[inherit]">
          {item.title}
        </p>
        <div className="h-16 bg-pink-800 hidden md:block"></div>
        <div className="h-11 bg-blue-800 rounded-b-[inherit] hidden md:block"></div>
      </div>
    </Link>
  ));
};

const ProjectItemPublic = () => {
  return arr.map((item) => (
    <Link
      href={frontendRoutePath.mainApp.dashboard}
      key={item}
      className="w-[95.5dvw] md:w-auto"
    >
      <div className="bg-white/30 md:w-56 lg:w-64 md:h-36 h-10 py-[0.55rem] w-[inherit] pl-5 md:p-0 my-2 shadow-sm rounded-lg text-[0.9rem] font-semibold hover:bg-white/60 transition-all delay-100 duration-300 md:hover:scale-105">
        <p className=" h-9 md:flex items-center md:justify-center md:bg-gradient-to-b md:from-white/30 md:via-white/10 md:to-white/5 md:rounded-t-[inherit]">
          {item}
        </p>
        <div className="h-16 bg-pink-800 hidden md:block"></div>
        <div className="h-11 bg-blue-800 rounded-b-[inherit] hidden md:block"></div>
      </div>
    </Link>
  ));
};

export { ProjectItem, ProjectItemPublic };

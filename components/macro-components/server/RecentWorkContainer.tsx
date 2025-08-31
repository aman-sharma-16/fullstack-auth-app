import RecentWorkBtn from "@/components/buttons/RecentWorkBtn";
import localDatabase from "@/db";

const arr = [1, 2, 3, 4, 5, 6];

const RecentWorkContainer = () => {
  return (
    <>
      <p className="relative top-4 left-3 md:left-6 my-2 w-24 text-[0.75rem] rounded-sm text-center border-[1.2px] border-black h-5 ">
        Recent work
      </p>
      <div className="h-36 md:h-44 w-full relative flex px-2 md:px-5 overflow-x-scroll whitespace-nowrap overflow-y-clip">
        {localDatabase.todoTable.map((item) => (
          <RecentWorkBtn key={item.todo_id} title={item.title} />
        ))}
      </div>
    </>
  );
};

export default RecentWorkContainer;

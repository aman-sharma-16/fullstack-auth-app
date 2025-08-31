import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatsBoxProps = {
  title: string;
  value: string;
  description: string;
  shadowColor: string;
  icon: ReactNode;
};

const StatsBox = ({
  title,
  value,
  description,
  shadowColor,
  icon,
}: StatsBoxProps) => {
  return (
    <Card
      className=" bg-white/30 text-black h-32 md:h-36 shadow-lg"
      style={{
        border: `1px ${shadowColor} solid`,
      }}
    >
      <CardHeader className="md:pb-3 h-12 py-3  md:p-6">
        <CardTitle className="flex flex-row justify-between md:items-center text-[0.9rem]">
          {title}
          {icon}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-2xl md:text-[1.6rem] font-semibold md:py-4 md:pb-2 h-8 md:h-14">
        {value}
      </CardContent>
      <CardFooter>
        <CardDescription className="md:text-xs text-black/80 my-2 md:my-0 text-[0.7rem]">
          {description}
        </CardDescription>
      </CardFooter>
    </Card>
  );
};

export default StatsBox;

"use client";
import { useEffect, useState } from "react";

const CountDown = ({ seconds }: { seconds: number }) => {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const formattedMinute = `${Math.floor(timeLeft / 60)}`.padStart(2, "0");
  const formattedSecond = `${timeLeft % 60}`.padStart(2, "0");

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }
    const timeId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timeId);
  }, [timeLeft]);

  return (
    <div>
      <p className="text-black font-semibold text-[13px] mt-2 md:mt-0 md:text-sm md:mr-4 tabular-nums">
        New otp will be available after {formattedMinute} : {formattedSecond}{" "}
        min.
      </p>
    </div>
  );
};

export default CountDown;

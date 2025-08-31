"use client";

import { useSearchParams } from "next/navigation";

const NewInputForm = () => {
  const searchParams = useSearchParams();
  return (
    <>
      <p>{searchParams.get("projectName")}</p>
      <p>{searchParams.get("title")}</p>
    </>
  );
};

export default NewInputForm;

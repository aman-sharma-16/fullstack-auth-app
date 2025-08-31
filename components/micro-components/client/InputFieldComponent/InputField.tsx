"use client";

import "./InputField.css";
import { IconButtonProperties } from "@/utilities/designUtils/IconAndIconButtonDesign";
import { IconButton } from "@mui/material";
import { ReactNode, useState } from "react";

type InputFieldProps = {
  inputName: string;
  required: boolean;
  Label: string;
  inputValue: {
    email: string;
  };
  setValue: Function;
  type: "email" | "text";
  icon: ReactNode;
};

const InputField = ({
  inputName,
  required,
  Label,
  inputValue,
  setValue,
  type,
  icon,
}: InputFieldProps) => {
  const [shiftYLabel, setShiftYLabel] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue({ ...inputValue, [inputName]: event.target.value });
  };

  return (
    <div className="InputBox">
      <label
        htmlFor={`${inputName}InputTag`}
        className="inputLable"
        style={{ ...shiftYLabel }}
      >
        {Label}
      </label>
      <br />
      <div
        style={{
          display: "flex",
          borderBottom: "2px solid white",
          height: "24px",
        }}
      >
        <input
          type={type}
          id={`${inputName}InputTag`}
          className="inputTag md:h-7 h-6 flex md:border-b-2 border-white border-b"
          required={required}
          value={inputValue[inputName as keyof typeof inputValue]}
          onFocus={() => {
            setShiftYLabel({
              transform: "translateY(-8px) scale(0.9)",
            });
          }}
          onChange={handleInputChange}
          onBlur={() => {
            inputValue[inputName as keyof typeof inputValue] === "" &&
              setShiftYLabel({ transform: "translateY(0px) scale(1)" });
          }}
        />
        <IconButton sx={IconButtonProperties} className="bottom-2 md:bottom-1">
          {icon}
        </IconButton>
      </div>
    </div>
  );
};

export default InputField;

"use client";

import "./PasswordField.css";
import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { IconButton } from "@mui/material";
import { Dispatch, SetStateAction, useState } from "react";

type InputPasswordFieldProps = {
  inputName: string;
  required: boolean;
  Label: string;
  inputValue: {
    newPassword: string;
    confirmPassword: string;
  };
  setValue: Dispatch<
    SetStateAction<{
      newPassword: string;
      confirmPassword: string;
    }>
  >;
};

const PasswordField = ({
  inputName,
  required,
  Label,
  inputValue,
  setValue,
}: InputPasswordFieldProps) => {
  const [shiftYLabel, setShiftYLabel] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [passwordVisible, setPasswordVisible] = useState(false);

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
        className="bottom-2 md:bottom-1"
      >
        <input
          type={passwordVisible ? "text" : "password"}
          id={`${inputName}InputTag`}
          className="inputTag"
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
        <IconButton
          onClick={() => {
            setPasswordVisible(!passwordVisible);
          }}
          sx={{ ...IconButtonProperties, bottom: "6px" }}
        >
          {passwordVisible ? (
            <VisibilityOffOutlinedIcon sx={IconProperties} />
          ) : (
            <VisibilityOutlinedIcon sx={IconProperties} />
          )}
        </IconButton>
      </div>
    </div>
  );
};

export default PasswordField;

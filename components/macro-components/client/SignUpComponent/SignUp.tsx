"use client";

import "./SignUp.css";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { IconButton } from "@mui/material";
import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import SignupSubmitBtn from "@/components/buttons/SignupSubmitBtn";
import GoogleIconBtnSignup from "@/components/icons/signup/GoogleIconBtn";
import FacebookIconBtnSignup from "@/components/icons/signup/FacebookIconBtn";
import InstagramIconBtnSignup from "@/components/icons/signup/InstagramIconBtn";

function SignUp() {
  const [shiftYUseremail, setShiftYUseremail] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [shiftYPassword, setShiftYPassword] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [shiftYUsername, setShiftYUsername] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [passwordVisible, setPasswordVisible] = useState(false);

  const [inputValue, setInputValue] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [buttonDisable, setButtonDisable] = useState(false);

  const handleUserInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    name: string
  ) => {
    setInputValue({
      ...inputValue,
      [name]: e.target.value,
    });
  };

  return (
    <div className="relative bg-white/30 md:h-[464px] md:w-[332px] h-[404px] w-72 top-[16dvh] rounded-2xl mx-auto md:top-[20vh] md:rounded-3xl backdrop-blur-lg border-gray-300 md:shadow-xl flex flex-col justify-center z-[2]">
      <h1 className="relative md:text-2xl font-bold md:mb-4 text-xl mb-6 md:pl-8 pl-7 text-black tracking-[1px]">
        Sign Up
      </h1>
      <form
        className="relative flex flex-col items-center justify-center gap-y-3"
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
        }}
      >
        <div className="signUpInputContainer">
          <label
            htmlFor="username_signUp"
            className="signUpLabels"
            style={{ ...shiftYUsername }}
          >
            Username
          </label>
          <br />
          <div className="md:h-7 h-6 flex md:border-b-2 border-white border-b">
            <input
              type="text"
              name="username"
              id="username_signUp"
              className="signUpInputs"
              value={inputValue.username}
              required
              onFocus={() => {
                setShiftYUsername({
                  transform: "translateY(-8px) scale(0.9)",
                });
              }}
              onBlur={() => {
                !inputValue.username.length &&
                  setShiftYUsername({ transform: "translateY(0px) scale(1)" });
              }}
              onChange={(e) => {
                handleUserInputChange(e, "username");
              }}
            />

            <IconButton
              sx={IconButtonProperties}
              className="bottom-2 md:bottom-1"
            >
              <PersonOutlineOutlinedIcon sx={IconProperties} />
            </IconButton>
          </div>
        </div>
        <div className="signUpInputContainer">
          <label
            htmlFor="useremail_signUp"
            className="signUpLabels"
            style={{ ...shiftYUseremail }}
          >
            Email
          </label>
          <br />
          <div className="md:h-7 h-6 flex md:border-b-2 border-white border-b">
            <input
              type="email"
              name="userEmail"
              id="useremail_signUp"
              className="signUpInputs"
              value={inputValue.email}
              required
              onFocus={() => {
                setShiftYUseremail({
                  transform: "translateY(-8px) scale(0.9)",
                });
              }}
              onBlur={() => {
                !inputValue.email &&
                  setShiftYUseremail({ transform: "translateY(0px) scale(1)" });
              }}
              onChange={(e) => {
                handleUserInputChange(e, "email");
              }}
            />

            <IconButton
              sx={IconButtonProperties}
              className="bottom-2 md:bottom-1"
            >
              <EmailOutlinedIcon sx={IconProperties} />
            </IconButton>
          </div>
        </div>

        <div className="signUpInputContainer">
          <label
            htmlFor="sign_up_Password"
            id="sign_up_password_label"
            className="signUpLabels"
            style={{ ...shiftYPassword }}
          >
            Password
          </label>
          <br />

          <div className="md:h-7 h-6 flex md:border-b-2 border-white border-b">
            <input
              type={passwordVisible ? "text" : "password"}
              name="signUpPassword"
              id="sign_up_Password"
              className="signUpInputs"
              value={inputValue.password}
              required
              onFocus={() => {
                setShiftYPassword({
                  transform: "translateY(-8px) scale(0.9)",
                });
              }}
              onBlur={() => {
                !inputValue.password &&
                  setShiftYPassword({
                    transform: "translateY(0px) scale(1)",
                  });
              }}
              onChange={(e) => {
                handleUserInputChange(e, "password");
              }}
            />

            <IconButton
              onClick={() => {
                setPasswordVisible(!passwordVisible);
              }}
              sx={IconButtonProperties}
              className="bottom-2 md:bottom-1"
            >
              {passwordVisible ? (
                <VisibilityOffOutlinedIcon sx={IconProperties} />
              ) : (
                <VisibilityOutlinedIcon sx={IconProperties} />
              )}
            </IconButton>
          </div>
        </div>

        <SignupSubmitBtn inputValue={inputValue} />

        <div className="font-semibold md:text-[14px] text-[13px] text-black md:w-[280px] w-[236px] flex flex-col relative">
          <p className="signUpParaText tracking-wider">
            {"Have an account ? "}
            <Link
              href={frontendRoutePath.user.login}
              className="text-black font-semibold tracking-widest md:text-[16px] text-[14px]"
            >
              Sign In
            </Link>
          </p>
          <p className="signUpParaText">or you can sign in with</p>
        </div>

        <div className="relative flex justify-center items-center rounded-2xl md:w-[280px] w-[236px] h-8 ">
          <GoogleIconBtnSignup />
          <FacebookIconBtnSignup />
          <InstagramIconBtnSignup />
        </div>
      </form>
    </div>
  );
}

export default SignUp;

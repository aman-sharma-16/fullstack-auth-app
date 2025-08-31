"use client";

import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { IconButton } from "@mui/material";
import Link from "next/link";
import React, { FormEvent, useState } from "react";
import "./Login.css";
import GoogleIconBtnLogin from "@/components/icons/login/GoogleIconBtn";
import FacebookIconBtnLogin from "@/components/icons/login/FacebookIconBtn";
import InstagramIconBtnLogin from "@/components/icons/login/InstagramIconBtn";
import LoginSubmitBtn from "@/components/buttons/LoginSubmitBtn";

function Login() {
  const [shiftYUsername, setShiftYUsername] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [shiftYPassword, setShiftYPassword] = useState({
    transform: "translateY(0px) scale(1)",
  });
  const [passwordVisible, setPasswordVisible] = useState(false);

  const [inputValue, setInputValue] = useState({
    username: "",
    password: "",
  });
  const handleUserNameInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputValue({
      ...inputValue,
      username: event.target.value,
    });
  };

  const handlePasswordInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setInputValue({ ...inputValue, password: event.target.value });
  };

  return (
    <div className="relative bg-white/30 md:h-[464px] md:w-[332px] h-[404px] w-72 top-[16dvh] rounded-2xl mx-auto md:top-[20vh] md:rounded-3xl backdrop-blur-lg border-gray-300 md:shadow-xl flex flex-col justify-center z-[2]">
      <h1 className="relative md:text-2xl font-bold md:mb-8 text-xl mb-6 md:pl-8 pl-7 text-black tracking-[1px]">
        Log In
      </h1>
      <form
        className="relative flex flex-col items-center justify-center gap-y-4"
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
        }}
      >
        <div className="loginInputContainer">
          <label
            htmlFor="username_signIn"
            className="loginLabels"
            style={{ ...shiftYUsername }}
          >
            Username
          </label>
          <br />
          <div className="md:h-7 h-6 flex md:border-b-2 border-white border-b">
            <input
              type="text"
              name="username"
              id="username_signIn"
              className="loginInputs"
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
              onChange={handleUserNameInputChange}
            />

            <IconButton
              sx={IconButtonProperties}
              className="bottom-2 md:bottom-1"
            >
              <PersonOutlineOutlinedIcon sx={IconProperties} />
            </IconButton>
          </div>
        </div>

        <div className="loginInputContainer">
          <label
            htmlFor="sign_in_Password"
            className="loginLabels"
            style={{ ...shiftYPassword }}
          >
            Password
          </label>
          <br />
          <div className="md:h-7 h-6 flex md:border-b-2 border-white border-b">
            <input
              type={passwordVisible ? "text" : "password"}
              name="signInPassword"
              id="sign_in_Password"
              className="loginInputs"
              required
              value={inputValue.password}
              onFocus={() => {
                setShiftYPassword({
                  transform: "translateY(-8px) scale(0.9)",
                });
              }}
              onBlur={() => {
                !inputValue.password.length &&
                  setShiftYPassword({
                    transform: "translateY(0px) scale(1)",
                  });
              }}
              onChange={handlePasswordInputChange}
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
        <div className="md:w-[280px] w-[236px] h-6 flex items-center justify-end md:mb-2">
          <Link
            href={"/user/forgotPassword/validate"}
            style={{ textDecoration: "none" }}
          >
            <span className="relative text-[rgb(0,0,0)] font-semibold text-[14px] md:text-[1rem]">
              forget password ?
            </span>
          </Link>
        </div>

        <LoginSubmitBtn inputValue={inputValue} />

        <div className="font-semibold md:text-[14px] text-[13px] text-black md:w-[280px] w-[236px] flex flex-col relative">
          <p className="loginParaText">
            {"Don't have an account ?  "}
            <Link
              href={frontendRoutePath.user.signup}
              className="text-black font-semibold tracking-widest md:text-[16px] text-[14px]"
            >
              Sign Up
            </Link>
          </p>
          <p className="loginParaText">or you can sign up with</p>
        </div>

        <div className="relative flex justify-center items-center rounded-2xl md:w-[280px] w-[236px] h-8 ">
          <GoogleIconBtnLogin />
          <FacebookIconBtnLogin />
          <InstagramIconBtnLogin />
        </div>
      </form>
    </div>
  );
}

export default Login;

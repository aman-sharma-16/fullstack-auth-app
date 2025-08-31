export const API_MAIN_PATH = process.env.API_MAIN_ROUTE;

export const apiRoutePath = {
  admin: {
    main: `${API_MAIN_PATH}/admin`,
    feedback: `${API_MAIN_PATH}/admin/feedback`,
    posts: `${API_MAIN_PATH}/admin/posts`,
    users: `${API_MAIN_PATH}/admin/users`,
    logout : `${API_MAIN_PATH}/admin/logout`,
  },
  auth: {
    main: `${API_MAIN_PATH}/auth`,
    forgotPassword: {
      main: `${API_MAIN_PATH}/auth/forgotPassword`,
      generateAuthOtp: `${API_MAIN_PATH}/auth/forgotPassword/generateAuthOtp`,
      verifyUser: `${API_MAIN_PATH}/auth/forgotPassword/verifyUser`,
      setNewPassword: `${API_MAIN_PATH}/auth/forgotPassword/setNewPassword`,
    },
    login: `${API_MAIN_PATH}/auth/login`,
    logout: `${API_MAIN_PATH}/auth/logout`,
    signup: `${API_MAIN_PATH}/auth/signup`,
    otpVerify: `${API_MAIN_PATH}/auth/otpVerify`,
    refreshToken: `${API_MAIN_PATH}/auth/refreshToken`,
  },
  mainApp: {
    main: `${API_MAIN_PATH}/mainApp`,
    feedback: `${API_MAIN_PATH}/user/feedback`,
    posts: `${API_MAIN_PATH}/user/feedback`,
  },
};

const apiMainRoute = "/api/v1"; // when changing, this value also updated the same attribute in env file for backend.

const frontendRoutePath = {
  admin: {
    main: "/admin",
    feedback: "/admin/feedback",
    posts: "/admin/posts",
    users: "/admin/users",
  },
  user: {
    main: "/user",
    forgotPassword: {
      validate: "/user/forgotPassword/validate",
      verify: "/user/forgotPassword/verify",
      resetPassword: "/user/forgotPassword/resetPassword",
    },
    login: "/user/login",
    signup: "/user/signup",
    verify: "/user/verify",
  },
  homeNavLinks: {
    Home: "/",
    About: "/info/about",
    Services: "/info/contact",
    Product: "/info/product",
    Login: "/user/login",
  },
  mainApp: { main: "/mainApp" ,
    dashboard : "/mainApp/dashboard",
    createNew : "/mainApp/createNew",
    userProfile : "/mainApp/userProfile",
    notifications : "/mainApp/notifications",
    search : "/mainApp/search",
  },
};

export { apiMainRoute, frontendRoutePath };

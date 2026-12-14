import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // داخل createTheme در فایل src/theme/theme.ts

  palette: {
    mode: "dark",
    primary: {
      main: "#1D8D94", // رنگ برند (دکمه‌ها و لینک‌های فعال)
    },
    background: {
      default: "#242C39", // رنگ پس‌زمینه کل سایت
      paper: "#2A3342", // رنگ پس‌زمینه کارت‌ها (مثل کارت فرم لاگین)
    },
  },
  typography: {
    fontFamily: '"Niramit", sans-serif',
  },
  components: {
  MuiOutlinedInput: {
    styleOverrides: {
      input: {
        "&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus": {
          WebkitBoxShadow: "none",
          WebkitTextFillColor: "#FFFFFF",
          caretColor: "#FFFFFF",
          transition: "background-color 5000s ease-in-out 0s",
        },
      },
    },
  },
},
});

export default theme;

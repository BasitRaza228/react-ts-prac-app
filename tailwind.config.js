/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // CRA scans only src
  darkMode: "class", // optional
  theme: { extend: {
    colors: {
        // brand: "#0EA5E9",             // your brand color
        // optional default shade token
        primary: "#0d0f7b",
        primary50:"#1344b4ff",
        secondary: "#ec7f19",
        secondary50: "#dd9857ff",
      },
  } },
  plugins: [
    // optional plugins you use
    require("@tailwindcss/line-clamp"),
  ],
};
// export const content = [
//   "./src/**/*.{js,jsx,ts,tsx}",
// ];
// export const darkMode= "class";
// export const theme = {
//   extend: {},
  
// };
// export const plugins = [require("@tailwindcss/line-clamp")];


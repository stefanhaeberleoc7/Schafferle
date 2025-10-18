/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        schafferle: {
          pine: "#2E5B47",
          forest: "#335D4A",
          earth: "#955B33",
          sand: "#F1E6D0",
          cream: "#FBF7EE",
          ink: "#1F2937"
        }
      },
      boxShadow: { soft: "0 8px 30px rgba(0,0,0,.08)" },
      animation: { float: "float 6s ease-in-out infinite", wiggle: "wiggle 1.4s ease-in-out infinite" },
      keyframes: {
        float: { "0%,100%":{transform:"translateY(0)"}, "50%":{transform:"translateY(-6px)"} },
        wiggle: { "0%,100%":{ transform:"rotate(-1deg)" }, "50%":{ transform:"rotate(1deg)" } }
      }
    }
  },
  plugins: []
}
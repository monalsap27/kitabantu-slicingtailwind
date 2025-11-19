// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

 /** @type {import('tailwindcss').Config} */
export default {
   content: ["./src/**/*.{html,js}"],
   theme: {
     extend: {
      fontFamily : {
        poppins : ["Poppins","sans-serif"]
      },
      colors : {
        "pink-kb" : "#fe9aab"
      }
     },
   },
   plugins: [],
 }
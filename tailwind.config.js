/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            cursor: {
                'custom': 'url(./src/assets/images/cursor.png), pointer'
            }
        },
    },
    plugins: [],
};

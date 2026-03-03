import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                brand: {
                    pink: "hsl(var(--brand-pink))",
                    orange: "hsl(var(--brand-orange))",
                    purple: "hsl(var(--brand-purple))",
                    green: "hsl(var(--brand-green))",
                },
            },
        },
    },
    plugins: [],
};

export default config;

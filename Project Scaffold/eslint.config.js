import js from "@eslint/js";
import globals from "globals";

export default [
    {
        languageOptions: {
            globals: globals.browser
        },
        rules: {
            semi: ["error", "always"]
        },
    },
    
    js.configs.recommended
];
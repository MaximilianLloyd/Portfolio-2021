import restart from "vite-plugin-restart";
import { lazyPlugins } from "vite-plus";

export default {
    fmt: { ignorePatterns: ["static/**", "blender/**", "dist/**"] },
    lint: {
        ignorePatterns: ["static/**", "blender/**", "dist/**"],
        jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
        rules: { "vite-plus/prefer-vite-plus-imports": "error" },
        options: { typeAware: true, typeCheck: true },
    },
    root: "src/",
    publicDir: "../static/",
    plugins: lazyPlugins(() => [
        // Restart server on static/public file change
        restart({ restart: ["../static/**"] }),
    ]),
    server: {
        host: true, // Open to local network and display URL
        open: !("SANDBOX_URL" in process.env || "CODESANDBOX_HOST" in process.env), // Open if it's not a CodeSandbox
    },
    build: {
        outDir: "../dist", // Output in the dist/ folder
        emptyOutDir: true, // Empty the folder first
        sourcemap: true, // Add sourcemap
    },
};

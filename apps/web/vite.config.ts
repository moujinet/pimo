import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import Git from "simple-git";
import { defineConfig } from "vite";
import pkg from "./package.json" with { type: "json" };

export default defineConfig(async () => {
  const git = Git();

  let commit;
  try {
    commit = await git.revparse(["HEAD"]);
  } catch {
    commit = "unknown";
  }

  let shortCommit;
  try {
    shortCommit = await git.revparse(["--short=7", "HEAD"]);
  } catch {
    shortCommit = "unknown";
  }

  let commitTime;
  try {
    commitTime = await git.show(["-s", "--format=%cI"]);
  } catch {
    commitTime = "unknown";
  }

  return {
    plugins: [
      tanstackRouter(),
      react(),
      babel({
        parserOpts: { plugins: ["typescript", "jsx"] },
        presets: [reactCompilerPreset()],
      }),
      tailwindcss(),
    ],

    define: {
      "import.meta.env.APP_VERSION": JSON.stringify(pkg.version),
      "import.meta.env.APP_COMMIT": JSON.stringify(commit),
      "import.meta.env.APP_COMMIT_SHORT": JSON.stringify(shortCommit),
      "import.meta.env.APP_COMMIT_TIME": JSON.stringify(commitTime),
    },

    resolve: {
      tsconfigPaths: true,
    },
  };
});

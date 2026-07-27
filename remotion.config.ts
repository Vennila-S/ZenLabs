import path from "path";
import { Config } from "@remotion/cli/config";

Config.setPublicDir(path.join(process.cwd(), "public"));

Config.overrideWebpackConfig((config) => {
  config.resolve = config.resolve ?? {};
  config.resolve.alias = {
    ...(config.resolve.alias as Record<string, string>),
    "@": path.join(process.cwd(), "src"),
  };
  return config;
});

import { Config } from "@remotion/cli/config";

// Select with --config=creative/creative-140/remotion.config.ts from the project root.
Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setConcurrency(2);
Config.setScale(1);
Config.setOverwriteOutput(false);

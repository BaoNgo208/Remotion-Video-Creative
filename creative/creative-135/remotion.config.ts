// Pass --config=creative/creative-135/remotion.config.ts to the local Remotion CLI.
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(false);
Config.setScale(1);
Config.setConcurrency(2);

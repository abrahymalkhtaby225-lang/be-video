import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Render one frame at a time: parallel tabs caused corrupted (tiled/half-painted) frames.
Config.setConcurrency(1);
Config.setJpegQuality(100);
Config.setCrf(14);
Config.setColorSpace("bt709");

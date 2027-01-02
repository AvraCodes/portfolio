"use client";

import dynamic from "next/dynamic";

// Each toy is its own script, so a case page loads only what it shows.
// This must be a client file: the same import() in a server component does not split anything.
export const Ask = dynamic(() => import("./alvyn/Ask").then((m) => m.Ask));
export const Tries = dynamic(() => import("./alvyn/Tries").then((m) => m.Tries));
export const Inbox = dynamic(() => import("./coco/Inbox").then((m) => m.Inbox));
export const Split = dynamic(() => import("./brewweb/Split").then((m) => m.Split));
export const Resize = dynamic(() => import("./brewweb/Resize").then((m) => m.Resize));
export const Board = dynamic(() => import("./skynet/Board").then((m) => m.Board));
export const Mouse = dynamic(() => import("./sidestep/Mouse").then((m) => m.Mouse));
export const Bounce = dynamic(() => import("./sidestep/Bounce").then((m) => m.Bounce));
export const Shop = dynamic(() => import("./adrian/Shop").then((m) => m.Shop));
export const Pace = dynamic(() => import("./zoya/Pace").then((m) => m.Pace));
export const Decide = dynamic(() => import("./kaggle/Decide").then((m) => m.Decide));

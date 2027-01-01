"use client";

import dynamic from "next/dynamic";

// Each toy is its own script, so a case page loads only the two it shows.
// This must be a client file: the same import() in a server component does not split anything.
export const Inbox = dynamic(() => import("./coco/Inbox").then((m) => m.Inbox));
export const Steps = dynamic(() => import("./coco/Steps").then((m) => m.Steps));
export const Split = dynamic(() => import("./brewweb/Split").then((m) => m.Split));
export const Resize = dynamic(() => import("./brewweb/Resize").then((m) => m.Resize));

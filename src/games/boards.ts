import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/** Each board loads only when its game is opened. */
export const BOARDS: Record<string, ComponentType> = {
  chess: dynamic(() => import("./chess/ChessGame")),
  "connect-4": dynamic(() => import("./connect-4/ConnectFourGame")),
};

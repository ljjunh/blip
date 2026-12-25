import type { Metadata } from "next";
import { MOVES_TITLE } from "@/entities/move";

export { MovesPage as default } from "@/_pages/moves";

export const metadata: Metadata = {
  title: MOVES_TITLE,
};

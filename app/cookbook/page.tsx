import type { Metadata } from "next";
import RecipeIndex from "../_components/RecipeIndex";

export const metadata: Metadata = {
  title: "Cookbook | SAWS",
};

export default function Cookbook() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 w-full overflow-x-clip outline-none pt-26">
      <RecipeIndex />
    </main>
  );
}

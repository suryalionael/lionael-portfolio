import { Archive } from "@/components/archive";
import { FeaturedGrid, TryItGrid } from "@/components/featured-grid";

// Four featured systems as full cards, the tools to try, then the archive table.
export function Work() {
  return (
    <>
      <FeaturedGrid />
      <div className="mt-28">
        <TryItGrid />
      </div>
      <div className="mt-28">
        <Archive />
      </div>
    </>
  );
}

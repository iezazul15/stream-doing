import Add from "./Add";
import Filter from "./Filter";
import Search from "./Search";

export default function SearchFilterAdd() {
  return (
    <div className="py-10 grid grid-cols-1 gap-4 lg:grid-cols-4">
      <div className="lg:col-span-3">
        <Search />
      </div>
      <div className="lg:col-span-1 flex gap-4 justify-start lg:justify-end">
        <div>
          <Filter />
        </div>
        <div>
          <Add />
        </div>
      </div>
    </div>
  );
}

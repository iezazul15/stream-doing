import OverView from "@/components/sections/userSection/overview/OverView";
import SearchFilterAdd from "@/components/sections/userSection/searchFilterAdd/SearchFilterAdd";
import UserTable from "@/components/sections/userSection/userTable/UserTable";

export default function Users() {
  return (
    <div className="px-4 mt-4">
      <OverView />
      <SearchFilterAdd />
      <UserTable />
    </div>
  );
}

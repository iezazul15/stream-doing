import { Input } from "@/components/ui/input";

export default function Search() {
  return (
    <div>
      <Input
        type="text"
        placeholder="Search by ID or name"
        className="text-sm py-5"
      />
    </div>
  );
}

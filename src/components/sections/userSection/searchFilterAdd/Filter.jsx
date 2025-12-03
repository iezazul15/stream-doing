import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { TfiFilter } from "react-icons/tfi";

export default function Filter() {
  return (
    <Select>
      <SelectTrigger className="w-full py-5 flex justify-start">
        <TfiFilter size={24} />
        <SelectValue placeholder="Filter" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ASC">Ascending</SelectItem>
        <SelectItem value="DESC">Descending</SelectItem>
      </SelectContent>
    </Select>
  );
}

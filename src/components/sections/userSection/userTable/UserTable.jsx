import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MdBlock, MdDelete } from "react-icons/md";
import UserDetails from "./UserDetails";

const tableData = [
  {
    userID: "USR-3092",
    name: "Razia Sultana",
    type: "Normal",
    level: "Lvl 1",
    diamonds: "2.25M",
    beans: "108K",
    location: "New York",
    status: "Active",
  },
  {
    userID: "HST-2048",
    name: "Riad Hossain",
    type: "Host",
    level: "Lvl 1",
    diamonds: "4.32M",
    beans: "108K",
    location: "Pakistan",
    status: "Active",
  },
  {
    userID: "COIN-015",
    name: "Mohammad Asif",
    type: "Normal",
    level: "Lvl 18",
    diamonds: "1.08M",
    beans: "60.3K",
    location: "Bangladesh",
    status: "Suspended",
  },
  {
    userID: "HST-5078",
    name: "Nova Hoq",
    type: "Host",
    level: "Lvl 2",
    diamonds: "2.79M",
    beans: "108K",
    location: "Kuwait",
    status: "Active",
  },
  {
    userID: "USR-5201",
    name: "Juwel Hossain",
    type: "Normal",
    level: "Lvl 17",
    diamonds: "1.62M",
    beans: "99K",
    location: "India",
    status: "Active",
  },
];

export default function UserTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User ID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Level</TableHead>
          <TableHead>Diamonds</TableHead>
          <TableHead>Beans</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tableData.map((user) => (
          <TableRow key={user.userID}>
            <TableCell className="font-medium">{user.userID}</TableCell>
            <TableCell>{user.name}</TableCell>
            <TableCell>
              <Badge
                variant={
                  user.type.toLowerCase() === "normal" ? "success" : "gradient"
                }
              >
                {user.type}
              </Badge>
            </TableCell>
            <TableCell>{user.level}</TableCell>
            <TableCell>{user.diamonds}</TableCell>
            <TableCell>{user.beans}</TableCell>
            <TableCell>{user.location}</TableCell>
            <TableCell>
              <Badge
                variant={
                  user.status.toLowerCase() === "active"
                    ? "success"
                    : "destructive"
                }
              >
                {user.status}
              </Badge>
            </TableCell>
            <TableCell className="text-center">
              <div className="flex justify-center items-center">
                <UserDetails />
                <Button variant="primary">
                  <MdBlock className="text-red-600" />
                </Button>
                <Button variant="primary">
                  <MdDelete className="text-red-600" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

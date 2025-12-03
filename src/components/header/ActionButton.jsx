import { MdLogout } from "react-icons/md";

export default function ActionButton() {
  return (
    <div className="flex gap-2 logout">
      <MdLogout size={24} />
      <a href="#">Logout</a>
    </div>
  );
}

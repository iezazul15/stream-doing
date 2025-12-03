import InfoCard from "@/components/sections/userSection/overview/InfoCard";
import { IoWalletOutline } from "react-icons/io5";
import { PiCrownLight, PiUsers } from "react-icons/pi";

export default function OverView() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <InfoCard title="Total User" value="12,445" newUser="3">
        <PiUsers size={24} />
      </InfoCard>
      <InfoCard title="Active Host" value="2.5M" newUser="125k">
        <PiUsers size={24} />
      </InfoCard>
      <InfoCard title="Normal User" value="8.4M">
        <IoWalletOutline size={24} />
      </InfoCard>
      <InfoCard title="Premium User" value="12.8M">
        <PiCrownLight size={24} />
      </InfoCard>
    </div>
  );
}

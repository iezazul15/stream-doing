import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { IoEye } from "react-icons/io5";

export default function UserDetails() {
  return (
    <Dialog>
      <DialogTrigger>
        <IoEye className="mr-3" />
      </DialogTrigger>

      <DialogContent className="max-w-[450px] p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold">
            Razia Sultana
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2 text-sm">
          <div className="flex justify-between">
            <span className="font-medium">ID :</span>
            <span>256968</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium">User :</span>
            <div className="flex items-center gap-2">
              <img
                src="https://via.placeholder.com/40"
                width={40}
                height={40}
                alt="User"
                className="rounded-full"
              />
              <span>Razia Sultana</span>
            </div>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Country :</span>
            <span>Bangladesh</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Phone Number :</span>
            <span>017********</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Coin Balance :</span>
            <span>96</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Coin Spend :</span>
            <span>36</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Earning Balance :</span>
            <span>8269</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Grand Total Earning :</span>
            <span>4875516</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Video Live Time :</span>
            <span>30hr 21min || Day : 27</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Audio Live Time :</span>
            <span>30hr 21min || Day : 27</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Registration Time :</span>
            <span>12/4/2025 12:10:30</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Last Login Time :</span>
            <span>12/4/2025 12:10:30</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

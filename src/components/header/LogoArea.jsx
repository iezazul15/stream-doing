import Logo from "@/assets/logo.png";

export default function LogoArea() {
  return (
    <div className="flex gap-2 items-center">
      <img src={Logo} alt="Logo" />
      <div>
        <h1 className="text-xl font-semibold bg-linear-to-r from-[#FF44E3] to-[#294599] bg-clip-text text-transparent">
          StreamDoing
        </h1>
        <p className="text-lg font-medium text-[#4473FF]">Admin Panel</p>
      </div>
    </div>
  );
}

import ActionButton from "./ActionButton";
import LogoArea from "./LogoArea";

export default function Header() {
  return (
    <div className="w-screen flex justify-between items-center px-12 py-4">
      <LogoArea />
      <ActionButton />
    </div>
  );
}

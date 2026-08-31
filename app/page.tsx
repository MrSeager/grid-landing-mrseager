//Components
import Image from "next/image";
import HeaderNav from "@/components/HeaderNav";
import MainComponent from "@/components/MainComponent";

export default function Home() {
  return (
    <div className="bg-[#2a54fe] flex flex-col flex-1 items-center justify-center font-sans text-white">
      <HeaderNav />
      <MainComponent />
    </div>
  );
}

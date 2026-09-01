//Components
import Image from "next/image";
import HeaderNav from "@/components/HeaderNav";
import MainComponent from "@/components/MainComponent";
import FooterComponent from "@/components/FooterComponent";

export default function Home() {
  return (
    <div className="select-none bg-[#2a54fe] flex flex-col flex-1 items-center justify-center font-sans text-white">
      <span className="relative w-full max-w-[120rem]">
        <HeaderNav />
        <MainComponent />
        <FooterComponent />
      </span>
    </div>
  );
}

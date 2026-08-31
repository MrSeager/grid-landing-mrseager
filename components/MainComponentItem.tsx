//Components
import Image from "next/image";

interface MainComponentItemProps {
    img: string;
    head: string; 
    par1: string;
    par2: string;
}

export default function MainComponentItem({ img, head, par1, par2 }: MainComponentItemProps) {
    return(
        <div 
            className="cursor-pointer flex flex-col justify-between aspect-1/1 border border-[#4785ff] p-5 duration-300
                        hover:bg-[#335cff] hover:p-10">
            <span 
                className="flex items-center justify-between">
                <Image 
                    src={img}
                    alt="logo"
                    width={35}
                    height={35}
                />
                <h3 className="text-[35px]">{head}</h3>
            </span>
            <span className="flex flex-col gap-1">
                <h4 className="">{par1}</h4>
                <p className="text-sm text-[#e5ecff] text-nowrap">{par2}</p>
            </span>
        </div>
    );
}
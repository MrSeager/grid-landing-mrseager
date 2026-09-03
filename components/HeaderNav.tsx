'use client';
//Components
import { useState } from "react";
import Image from "next/image";
import NavLink from "./NavLink";

export default function HeaderNav() {
    const [open, setOpen] = useState<boolean>(false);

    return(
        <header className="border-b border-[#4785ff] z-10 w-full flex px-5 md:px-10 py-5 justify-between">
            <div className="flex gap-1 items-center justify-center">
                <h1 className="text-[30px]">&#9679;</h1>
                <h1 className="text-xl mt-0.5">Bridge Collective</h1>
            </div>
            <button
                type="button"
                className="cursor-pointer duration-300 group px-2 outline-0"
                onClick={() => setOpen(!open)}
            >   
                {!open ? 
                    <Image 
                        src={'/images/icon-menu.svg'}
                        alt="menu"
                        width={25}
                        height={25}
                        className="duration-300 group-active:rotate-90 group-hover:size-9 group-focus-visible:size-9"
                    />
                    :
                    <Image 
                        src={'/images/icon-close.svg'}
                        alt="menu"
                        width={25}
                        height={25}
                        className="duration-300 group-active:rotate-90 group-hover:size-9 group-focus-visible:size-9"
                    />
                }
            </button>
            <div 
                onClick={() => setOpen(!open)}
                className={`ease-in-out overflow-hidden bg-black/50 absolute top-21.5 bottom-0 right-0 z-100
                           duration-300 ${open ? 'w-full' : 'w-0'}`}
            >
                <div onClick={(e) => e.stopPropagation()} className="overflow-hidden ms-auto max-w-[100%] md:max-w-[50%] lg:max-w-[25%] w-full flex flex-col items-end gap-0 px-10 py-15 h-full bg-[#2a54fe]">
                    <NavLink 
                        href="/"
                        name="About"
                    />
                    <NavLink 
                        href="/"
                        name="Our Work"
                    />
                    <NavLink 
                        href="/"
                        name="Partners"
                    />
                    <NavLink 
                        href="/"
                        name="Annual Report"
                    />
                    <NavLink 
                        href="/"
                        name="Donate"
                    />
                </div>
            </div>
        </header>
    );
}
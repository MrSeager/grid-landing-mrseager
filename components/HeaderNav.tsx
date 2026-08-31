//Components
import Image from "next/image";

export default function HeaderNav() {
    return(
        <header className="max-w-[120rem] w-full flex px-10 py-5 justify-between">
            <div className="flex gap-1 items-center justify-center">
                <h1 className="text-[30px]">&#9679;</h1>
                <h1 className="text-xl mt-0.5">Bridge Collective</h1>
            </div>
            <button>
                <Image 
                    src={'/images/icon-menu.svg'}
                    alt="menu"
                    width={25}
                    height={25}
                />
            </button>
        </header>
    );
}
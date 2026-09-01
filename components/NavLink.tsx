//Components
import Link from "next/link";

interface NavLinkProps {
    href: string;
    name: string;
}

export default function NavLink({ href, name }: NavLinkProps){
    return <Link
                href={href}
                className="text-[35px] group relative text-nowrap outline-0"
            >
                {name}
                <span className="absolute bottom-0 w-0 bg-white right-0 h-[.2rem] duration-300 group-hover:w-full group-hover:left-0 group-focus-visible:w-full group-focus-visible:left-0" />
            </Link>
}
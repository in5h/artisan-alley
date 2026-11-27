import Link from "next/link";
interface ActionLinkProps {href:string;label:string}
export default function ActionLink({href,label}:ActionLinkProps){return <Link href={href} className="inline-block rounded-full bg-[#435842] px-7 py-4 text-white hover:bg-[#30442f]">{label}</Link>}
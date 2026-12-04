export const dynamic='force-dynamic';
import type {Metadata} from "next";
import Heading from "@/components/Heading";
import Catalogue from "@/components/Catalogue";import {prisma} from "@/lib/prisma";
export const metadata:Metadata={title:"Shop",description:"Browse and filter crafts."};
export default async function Shop({searchParams}:{searchParams:Promise<{category?:string}>}){const {category}=await searchParams;const crafts=await prisma.craft.findMany();return <><Heading title="The collection" subtitle="Find something made just for you."/><Catalogue key={category??"All"} items={crafts} initialCategory={category}/></>}
import type {Metadata} from "next";
import Heading from "@/components/Heading";
import {sellers} from "@/data/crafts";import ActionLink from "@/components/ActionLink";
export const metadata:Metadata={title:"Artisans",description:"Meet our mock sellers."};
export default function Artisans(){return <><Heading title="Meet the makers" subtitle="Three independent fictional artisan studios."/><div className="grid md:grid-cols-3 gap-5">{sellers.map(x=><article key={x.id} className="bg-white rounded-2xl p-6 space-y-4"><h2 className="text-2xl">{x.name}</h2><p>{x.city}</p><p>{x.bio}</p><ActionLink href={`/artisans/${x.id}`} label="View profile"/></article>)}</div></>}
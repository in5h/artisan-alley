import type {Metadata} from "next";
import Heading from "@/components/Heading";
import RequestForm from "@/components/RequestForm";import {crafts} from "@/data/crafts";
export const metadata:Metadata={title:"Request",description:"Submit a simulated purchase request."};
export default async function Request({searchParams}:{searchParams:Promise<{craft?:string|string[]}>}){const {craft}=await searchParams;const initialId=typeof craft==="string"&&crafts.some(x=>x.id===craft)?craft:"";return <><Heading title="Request a craft" subtitle="A demo only — no payment or real order."/><RequestForm items={crafts} initialId={initialId}/></>}
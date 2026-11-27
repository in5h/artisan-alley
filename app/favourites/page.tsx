import type {Metadata} from "next";
import Heading from "@/components/Heading";
import SavedGrid from "@/components/SavedGrid";import {crafts} from "@/data/crafts";
export const metadata:Metadata={title:"Favourites",description:"View saved crafts."};
export default function Saved(){return <><Heading title="Your favourites" subtitle="Saved for this browsing session."/><SavedGrid items={crafts}/></>}
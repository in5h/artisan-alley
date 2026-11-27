"use client";
import {useFavourites} from './Favourites';
interface SaveButtonProps {id:string}
export default function SaveButton({id}:SaveButtonProps){const {ids,toggle}=useFavourites();const saved=ids.includes(id);return <button type="button" aria-pressed={saved} onClick={()=>toggle(id)} className="border border-stone-300 rounded-lg px-3 py-2 text-sm">{saved?'♥ Saved':'♡ Save'}</button>}

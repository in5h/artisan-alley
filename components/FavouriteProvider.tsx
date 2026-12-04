"use client";
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
const Context=createContext<{ids:Set<string>;ready:boolean;signedIn:boolean;toggle:(id:string)=>Promise<void>}|null>(null);
export function useSaved(){return useContext(Context)}
export default function FavouriteProvider({children,signedIn}:{children:ReactNode;signedIn:boolean}){
 const [ids,setIds]=useState<Set<string>>(new Set());const [ready,setReady]=useState(!signedIn);
 useEffect(()=>{let active=true;if(!signedIn){setIds(new Set());setReady(true);return}setReady(false);fetch('/api/favourites',{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error('Unable to load favourites');return r.json()}).then((rows:{craftId:string}[])=>{if(active){setIds(new Set(rows.map(x=>x.craftId)));setReady(true)}}).catch(()=>{if(active)setReady(false)});return()=>{active=false}},[signedIn]);
 async function toggle(id:string){const saved=ids.has(id);setIds(old=>{const n=new Set(old);saved?n.delete(id):n.add(id);return n});try{const r=await fetch(saved?'/api/favourites/'+encodeURIComponent(id):'/api/favourites',{method:saved?'DELETE':'POST',headers:{'Content-Type':'application/json'},...(saved?{}:{body:JSON.stringify({craftId:id})})});if(!r.ok)throw Error('Unable to update favourite')}catch(e){setIds(old=>{const n=new Set(old);saved?n.add(id):n.delete(id);return n});throw e}}
 return <Context.Provider value={{ids,ready,toggle,signedIn}}>{children}</Context.Provider>
}
"use client";
import {useState} from 'react';import type {Craft} from '@/data/crafts';import {money} from '@/data/crafts';import {requestAction} from '@/app/actions';import ActionForm from './ActionForm';import Image from 'next/image';
export default function RequestForm({items,initialId}:{items:Craft[];initialId:string}){
 const [id,setId]=useState(initialId);const [quantity,setQuantity]=useState(1);const selected=items.find(x=>x.id===id);
 return <div className="grid md:grid-cols-2 gap-6 items-start">
 <ActionForm action={requestAction} submit="Submit craft request">
 <label className="block">Craft<select required name="craftId" value={id} onChange={e=>setId(e.target.value)}><option value="">Choose a craft</option>{items.map(x=><option value={x.id} key={x.id}>{x.name}</option>)}</select></label>
 <label className="block">Quantity<input required name="quantity" type="number" min={1} max={10} value={quantity} onChange={e=>setQuantity(Number(e.target.value))}/></label>
 <p>Estimated total: {money((selected?.price??0)*quantity)}</p></ActionForm>
 <aside className="rounded-3xl overflow-hidden bg-[#e9e0d1] border border-stone-200">{selected?<><Image src={selected.image} alt={selected.name} width={640} height={480} unoptimized className="w-full aspect-[4/3] object-cover"/><div className="p-6"><h2 className="text-3xl">{selected.name}</h2><p>{selected.description}</p></div></>:<div className="p-12 text-center">Choose a craft to preview it here.</div>}</aside>
 </div>;
}

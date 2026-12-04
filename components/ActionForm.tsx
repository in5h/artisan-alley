"use client";
import {useActionState} from 'react';import type {ReactNode} from 'react';import type {State} from '@/app/actions';
export default function ActionForm({action,children,submit='Submit'}:{action:(state:State,data:FormData)=>Promise<State>;children:ReactNode;submit?:string}){
 const [state,formAction,pending]=useActionState(action,{message:''});
 return <form action={formAction} className="space-y-4 bg-white border border-stone-200 rounded-2xl p-6">{children}<button disabled={pending} type="submit" className="bg-[#435842] text-white rounded-lg px-5 py-3 disabled:opacity-50">{pending?'Saving…':submit}</button>{state.message&&<p role="status" className={state.ok?'text-green-800':'text-red-700'}>{state.message}</p>}</form>;
}

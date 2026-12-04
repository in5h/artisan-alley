import Image from 'next/image';import {requestStatusAction} from '@/app/actions';import ActionForm from './ActionForm';
type Req={id:string;quantity:number;status:string;craft:{name:string;price:number;image?:string}};
export default function RequestList({items,role}:{items:Req[];role:string}){
 if(!items.length)return <p className="dash-empty">No requests yet. New customer requests will appear here.</p>;
 return <div className="grid gap-4">{items.map(r=><div key={r.id} className="dash-request"><div className="flex justify-between gap-3 mb-4"><div className="dash-request-info">{r.craft.image&&<Image src={r.craft.image} alt={r.craft.name} width={72} height={72} unoptimized/>}<div><h3 className="text-xl">{r.craft.name}</h3><p>{r.quantity} item(s) · Rs {r.craft.price*r.quantity}</p></div></div><strong className={'dash-pill status-'+r.status.toLowerCase()}>{r.status}</strong></div>
 <ActionForm action={requestStatusAction} submit="Update request"><input type="hidden" name="id" value={r.id}/>
 {role==='USER'?<><label>Quantity<input type="number" name="quantity" min="1" max="10" defaultValue={r.quantity} disabled={r.status!=='PENDING'}/></label><label>Status<select name="status" disabled={r.status!=='PENDING'}><option value="">Keep status</option><option value="CANCELLED">Cancel request</option></select></label></>:<label>Update status<select name="status" defaultValue={r.status}>{['PENDING','ACCEPTED','COMPLETED','CANCELLED'].map(s=><option key={s}>{s}</option>)}</select></label>}
 </ActionForm></div>)}</div>;
}

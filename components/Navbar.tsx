import {current} from '@/lib/security';import {logoutAction} from '@/app/actions';import Link from 'next/link';
export default async function Navbar({brand}:{brand:string}){
 const u=await current();
 return <header className="site-header border-b border-stone-200"><nav className="mx-auto max-w-6xl px-5 py-5 flex flex-wrap items-center justify-between gap-4"><Link href="/" className="font-serif text-2xl font-bold">{brand}</Link>
 <div className="flex flex-wrap gap-4 text-sm">{[['/','Home'],['/crafts','Shop'],['/artisans','Artisans'],['/favourites','Favourites'],['/request','Request'],['/about','About']].map(([href,label])=><Link key={href} href={href} className="nav-link">{label}</Link>)}
 {u?<><Link href="/dashboard">Dashboard</Link>{u.role==='ADMIN'&&<Link href="/admin">Admin</Link>}{u.role==='ARTISAN'&&<Link href="/artisan">Studio</Link>}<form action={logoutAction}><button className="underline">Logout</button></form></>:<><Link href="/login">Login</Link><Link href="/register">Register</Link></>}</div></nav></header>;
}

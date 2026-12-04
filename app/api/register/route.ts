import {api} from '@/lib/security';import {register} from '@/lib/operations';export const POST=(r:Request)=>api(async()=>register(await r.json()),201);

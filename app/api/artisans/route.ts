import {api} from '@/lib/security';import {prisma} from '@/lib/prisma';export const GET=()=>api(()=>prisma.artisanProfile.findMany({select:{id:true,name:true,bio:true,city:true}}));

import {getSupabase} from '@/lib/supabase-service';

export function sourceOf(ref:string){
  if(!ref)return 'direct';
  try{
    const host=new URL(ref).hostname.toLowerCase();
    const matches=(domain:string)=>host===domain||host.endsWith('.'+domain);
    if(matches('gg-o.net'))return 'direct';
    const groups:Record<string,string[]>={
      google:['google.com','google.co.kr','google.com.vn','google.co.jp'],
      naver:['naver.com','naver.me'],daum:['daum.net'],kakao:['kakao.com','kakao.me'],
      instagram:['instagram.com'],facebook:['facebook.com','fb.me','messenger.com'],
      x:['x.com','t.co','twitter.com'],youtube:['youtube.com','youtu.be'],tiktok:['tiktok.com']
    };
    return Object.keys(groups).find(k=>groups[k].some(matches))||'other';
  }catch{return 'direct';}
}

export async function countVisit(){
  if(!['www.gg-o.net','gg-o.net'].includes(location.hostname)||location.hash.startsWith('#admin')||
    document.hidden||navigator.webdriver||/bot|crawler|spider|headless|preview/i.test(navigator.userAgent))return;
  const client=getSupabase();
  if(!client)return;
  try{
    const day=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
    const key='ggo-daily-visit';
    const record=localStorage.getItem(key)?.split('|');
    if(record?.[0]===day&&record[2]==='sent')return;
    const token=record?.[0]===day&&record[1]?record[1]:crypto.randomUUID();
    const marker=day+'|'+token;
    localStorage.setItem(key,marker);
    const {error}=await client.rpc('ggo_count_visit',{visitor_token:token,channel_name:sourceOf(document.referrer)});
    if(!error&&localStorage.getItem(key)===marker)localStorage.setItem(key,marker+'|sent');
  }catch{/* No tracking when storage is unavailable. */}
}

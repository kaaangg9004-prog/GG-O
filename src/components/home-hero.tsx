"use client";
import {useLocalized} from './locale-provider';
import {ArrowUpRight} from 'lucide-react';
export function HomeHero({onCommunity,onPolls,title,description,label,action,onEdit}:{onCommunity:()=>void;onPolls:()=>void;title?:string;description?:string;label?:string;action?:string;onEdit?:(field:"title"|"description",value:string)=>void}) {
 const localize=useLocalized();
 const heading=title??localize.text("이름은 몰라도, 마음은 통하니까.");
 const intro=description??localize.text("가벼운 일상부터 말하기 어려웠던 고민까지, 편안하게 이야기를 나누는 익명 커뮤니티.");
 const format=(copy:string)=>!onEdit&&(copy==="이름은 몰라도, 마음은 통하니까."||copy==="가벼운 일상부터 말하기 어려웠던 고민까지, 편안하게 이야기를 나누는 익명 커뮤니티.")?copy.replace(", ",",\n"):copy;
 return localize(<section className="home-intro shell" aria-label="GG-O 소개"><div>{label!==""&&<p className="eyebrow" translate="no">{label??"GG-O"}</p>}<h1 style={{whiteSpace:'pre-line',wordBreak:'keep-all',textWrap:'balance'}} contentEditable={onEdit?"plaintext-only":undefined} suppressContentEditableWarning onBlur={onEdit?event=>onEdit("title",event.currentTarget.textContent?.slice(0,240)??""):undefined} translate={title!==undefined?"no":undefined}>{format(heading)}</h1><p style={{whiteSpace:'pre-line',wordBreak:'keep-all',textWrap:'pretty'}} contentEditable={onEdit?"plaintext-only":undefined} suppressContentEditableWarning onBlur={onEdit?event=>onEdit("description",event.currentTarget.textContent?.slice(0,240)??""):undefined} translate={description!==undefined?"no":undefined}>{format(intro)}</p></div><div className="home-intro-actions">{action!==""&&<button className="button button-dark" onClick={onCommunity}><span translate={action===undefined?undefined:"no"}>{action??"커뮤니티 둘러보기"}</span><ArrowUpRight size={18}/></button>}<button className="text-link" onClick={onPolls}>투표 둘러보기<ArrowUpRight size={17}/></button></div></section>);
}

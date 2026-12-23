'use client';
import {useEffect,useState} from 'react';
import {getSupabase} from '@/lib/supabase-service';
import {Modal} from './ui';

type Day={day:string;visits:number;signups:number;channels:Record<string,number>};
type Report={start:string;rows:Day[]};
const names:Record<string,string>={direct:'직접 · 확인 불가',google:'구글',naver:'네이버',daum:'다음',kakao:'카카오',instagram:'인스타그램',facebook:'페이스북',x:'X',youtube:'유튜브',tiktok:'틱톡',other:'기타 사이트'};

export function TrafficMenu(){
  const [opened,open]=useState(false);
  const [tick,reload]=useState(0);
  const [report,setReport]=useState<Report|null>(null);
  const [failed,fail]=useState(false);
  const [period,choose]=useState(7);
  useEffect(()=>{
    if(!opened)return;
    let live=true;
    fail(false);setReport(null);
    async function load(){
      const client=getSupabase();
      if(!client)throw Error();
      const {error,data}=await client.rpc('ggo_admin_traffic');
      if(error||!data?.rows?.length)throw Error();
      if(live)setReport(data);
    }
    void load().catch(()=>{if(live)fail(true);});
    return ()=>{live=false;};
  },[opened,tick]);
  const days=report?.rows.slice(0,period)??[];
  const visits=days.reduce((sum,d)=>sum+d.visits,0);
  const signups=days.reduce((sum,d)=>sum+d.signups,0);
  const sources:Record<string,number>={};
  for(const d of days)for(const [key,n] of Object.entries(d.channels))sources[key]=(sources[key]??0)+n;
  const sorted=Object.entries(sources).sort((a,b)=>b[1]-a[1]);
  return <>
    <button type="button" onClick={()=>open(true)}><span className="admin-menu-dot"/>방문 통계</button>
    {opened&&<Modal title="방문 통계" wide close={()=>{open(false);setReport(null);}}>
      <div style={{display:'grid',gap:16,fontVariantNumeric:'tabular-nums',lineHeight:1.6}}>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          {([1,7,30]).map(n=><button key={n} type="button" aria-pressed={period===n} style={{padding:'6px 12px',borderRadius:18,background:n===period?'#161616':'#eee',color:n===period?'white':'#222'}} onClick={()=>choose(n)}>{n===1?'오늘':n+'일'}</button>)}
          <button type="button" style={{marginLeft:'auto'}} onClick={()=>reload(t=>t+1)}>새로고침</button>
        </div>
        {failed?<p role="alert">통계를 불러오지 못했어요. 관리자 권한과 서버 연결을 확인해 주세요.</p>:!report?<p role="status">통계를 불러오는 중…</p>:<>
          <strong>일별 방문자 합계 {visits.toLocaleString()} · 신규 가입 {signups.toLocaleString()}명</strong>
          <small>한국 시간 · {report.start}부터 방문 집계 · 같은 브라우저는 하루 한 번, 로그인한 관리자 제외. 가입은 기존 계정의 가입일 기준입니다.</small>
          <h3>첫 유입 경로</h3>
          {!visits&&<p>집계된 방문이 없습니다.</p>}
          {sorted.map(([key,n])=><div key={key} style={{display:'grid',gridTemplateColumns:'110px 1fr auto',gap:10,alignItems:'center'}}>
            <span>{names[key]??'기타'}</span><progress style={{width:'100%',accentColor:'#097863'}} value={n} max={visits}/><span>{n}건 · {Math.round(100*n/visits)}%</span>
          </div>)}
          <table style={{width:'100%',textAlign:'center',lineHeight:2}}>
            <thead><tr><th>날짜</th><th>방문자</th><th>신규 가입</th></tr></thead>
            <tbody>{days.map(d=><tr key={d.day}><td>{d.day}</td><td>{d.day<report.start?'미집계':d.visits}</td><td>{d.signups}</td></tr>)}</tbody>
          </table>
        </>}
      </div>
    </Modal>}
  </>;
}

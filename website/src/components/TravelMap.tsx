import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { travelCountries } from "../lib/travelCountries";

const visited = new Set(["al","ad","at","by","be","ba","bg","hr","cy","cz","dk","ee","fi","fr","de","gr","hu","is","ie","it","xk","lv","li","lt","lu","mt","md","mc","me","nl","mk","no","pl","pt","ro","ru","sm","rs","sk","si","es","se","ch","ua","gb","va"]);
const copy: Record<string, { title:string; intro:string; visited:string; notVisited:string; hint:string; been:string; next:string }> = {
  en:{title:"My travel map",intro:"Places explored, and places still waiting on the horizon.",visited:"Visited",notVisited:"Not visited yet",hint:"Select a country on the map",been:"I have been there",next:"On my travel list"},
  fa:{title:"نقشه سفرهای من",intro:"سرزمین‌هایی که دیده‌ام و جاهایی که هنوز در انتظار کشف‌اند.",visited:"بازدیدشده",notVisited:"هنوز بازدید نشده",hint:"یک کشور را روی نقشه انتخاب کنید",been:"به اینجا سفر کرده‌ام",next:"در فهرست سفر من"},
  ps:{title:"زما د سفرونو نقشه",intro:"هغه سیمې چې لیدلې مې دي او هغه ځایونه چې لا هم د سپړلو په تمه دي.",visited:"لیدلي",notVisited:"تر اوسه نه دي لیدل شوي",hint:"په نقشه کې یو هېواد وټاکئ",been:"زه هلته تللی یم",next:"زما د سفرونو په لېست کې"},
  no:{title:"Mitt reisekart",intro:"Steder jeg har utforsket, og steder som fortsatt venter.",visited:"Besøkt",notVisited:"Ikke besøkt ennå",hint:"Velg et land på kartet",been:"Jeg har vært der",next:"På reiselisten min"},
  zh:{title:"我的旅行地图",intro:"已经探索过的地方，以及仍等待着我去发现的地方。",visited:"已到访",notVisited:"尚未到访",hint:"在地图上选择一个国家",been:"我去过那里",next:"列入旅行清单"}
};
const getName=(code:string,lang:string)=> {
  if(code==="xk") return ({en:"Kosovo",fa:"کوزوو",ps:"کوسوو",no:"Kosovo",zh:"科索沃"} as Record<string,string>)[lang];
  try { return new Intl.DisplayNames([lang],{type:"region"}).of(code.toUpperCase()) || code.toUpperCase(); } catch { return code.toUpperCase(); }
};

export function TravelMap({lang}:{lang:string}) {
  const [selected,setSelected]=useState("");
  const text=copy[lang] || copy.en;
  const handleLoad=(event:React.SyntheticEvent<HTMLObjectElement>)=>{
    const doc=event.currentTarget.contentDocument;
    if(!doc) return;
    doc.querySelectorAll("path[id]").forEach((node)=>{
      const path=node as SVGPathElement;
      const code=path.id;
      if(!travelCountries.some((country)=>country.code===code)) return;
      path.setAttribute("aria-label",getName(code,lang));
      path.addEventListener("click",()=>setSelected(code));
      path.addEventListener("keydown",(keyEvent:KeyboardEvent)=>{if(keyEvent.key==="Enter"||keyEvent.key===" "){keyEvent.preventDefault();setSelected(code);}});
    });
  };
  const chosen=travelCountries.find((country)=>country.code===selected);
  return (
    <Box component="section" aria-label={text.title} sx={{mt:2}}>
      <Box sx={{mb:2}}>
        <Typography component="h2" variant="h4" sx={{fontWeight:700,letterSpacing:"-0.03em"}}>{text.title}</Typography>
        <Typography color="text.secondary" sx={{mt:0.75}}>{text.intro}</Typography>
      </Box>
      <Box sx={{overflow:"hidden",borderRadius:3,background:"linear-gradient(145deg,#142a40 0%,#07111f 72%)",border:"1px solid rgba(125,165,190,.18)",boxShadow:"0 24px 70px rgba(0,0,0,.22)"}}>
        <Box sx={{px:{xs:1,sm:2},pt:{xs:2,sm:3},pb:1}}>
          <object aria-label={text.title} type="image/svg+xml" data={(process.env.NEXT_PUBLIC_BASE_PATH === "/" ? "" : "/i") + "/world-map.svg"} onLoad={handleLoad} style={{display:"block",width:"100%",height:"auto",minHeight:220,aspectRatio:"2 / 1"}} />
        </Box>
        <Box sx={{display:"flex",flexWrap:"wrap",gap:2.5,px:{xs:2,sm:3},py:2,borderTop:"1px solid rgba(255,255,255,.1)"}}>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:10,height:10,borderRadius:"50%",background:"#20b99a",boxShadow:"0 0 12px rgba(32,185,154,.55)"}}/><Typography variant="caption" sx={{color:"#d7e4ee"}}>{text.visited}</Typography></Box>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:10,height:10,borderRadius:"50%",background:"#31475e"}}/><Typography variant="caption" sx={{color:"#d7e4ee"}}>{text.notVisited}</Typography></Box>
        </Box>
      </Box>
      <Box sx={{mt:2,minHeight:68,display:"flex",alignItems:"center",gap:2,px:2,py:1.5,border:"1px solid",borderColor:"divider",borderRadius:2}}>
        {chosen ? <Box><Typography sx={{fontWeight:650}}>{getName(chosen.code,lang)}</Typography><Typography variant="body2" color="text.secondary">{visited.has(chosen.code)?text.been:text.next}</Typography></Box> : <Typography variant="body2" color="text.secondary">{text.hint}</Typography>}
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{display:"block",mt:1.5}}>Map data: Natural Earth via Menelabs VectorAtlas (CC BY 4.0).</Typography>
    </Box>
  );
}

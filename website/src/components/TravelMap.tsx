import React, { useEffect, useMemo, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { travelCountries } from "../lib/travelCountries";

const initialVisited = ["al","ad","at","by","be","ba","bg","hr","cy","cz","dk","ee","fi","fr","de","gr","hu","is","ie","it","xk","lv","li","lt","lu","mt","md","mc","me","nl","mk","no","pl","pt","ro","sm","rs","sk","si","es","se","ch","ua","gb","va"];
const copy: Record<string, { title:string; intro:string; visited:string; total:string; percent:string; hint:string; been:string; notBeen:string }> = {
  en:{title:"My travel map",intro:"Places explored, and places still waiting on the horizon.",visited:"Countries visited",total:"countries",percent:"of the world",hint:"Select a country to mark it as visited or remove it.",been:"Visited — click to remove",notBeen:"Not visited — click to mark visited"},
  fa:{title:"نقشه سفرهای من",intro:"سرزمین‌هایی که دیده‌ام و جاهایی که هنوز در انتظار کشف‌اند.",visited:"کشورهای بازدیدشده",total:"کشور",percent:"از جهان",hint:"برای افزودن یا حذف کشور، روی آن کلیک کنید.",been:"بازدیدشده — برای حذف کلیک کنید",notBeen:"بازدیدنشده — برای افزودن کلیک کنید"},
  ps:{title:"زما د سفرونو نقشه",intro:"هغه سیمې چې لیدلې مې دي او هغه ځایونه چې لا هم د سپړلو په تمه دي.",visited:"لیدل شوي هېوادونه",total:"هېوادونه",percent:"د نړۍ",hint:"د لیدلي هېواد د نښه کولو یا لرې کولو لپاره پرې کلیک وکړئ.",been:"لیدل شوی — د لرې کولو لپاره کلیک وکړئ",notBeen:"نه دی لیدل شوی — د نښه کولو لپاره کلیک وکړئ"},
  no:{title:"Mitt reisekart",intro:"Steder jeg har utforsket, og steder som fortsatt venter.",visited:"Besøkte land",total:"land",percent:"av verden",hint:"Klikk på et land for å markere eller fjerne besøket.",been:"Besøkt — klikk for å fjerne",notBeen:"Ikke besøkt — klikk for å markere"},
  zh:{title:"我的旅行地图",intro:"已经探索过的地方，以及仍等待着我去发现的地方。",visited:"已到访国家",total:"个国家",percent:"占世界",hint:"点击国家即可标记或取消到访。",been:"已到访 — 点击取消",notBeen:"未到访 — 点击标记"}
};
const getName=(code:string,lang:string)=> {
  if(code==="xk") return ({en:"Kosovo",fa:"کوزوو",ps:"کوسوو",no:"Kosovo",zh:"科索沃"} as Record<string,string>)[lang] || "Kosovo";
  try { return new Intl.DisplayNames([lang],{type:"region"}).of(code.toUpperCase()) || code.toUpperCase(); } catch { return code.toUpperCase(); }
};
const loadLeaflet = () => new Promise<void>((resolve,reject)=>{
  if ((window as any).L) { resolve(); return; }
  if(!document.getElementById("leaflet-css")){
    const link=document.createElement("link"); link.id="leaflet-css"; link.rel="stylesheet";
    link.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(link);
  }
  const existing=document.getElementById("leaflet-js") as HTMLScriptElement | null;
  if(existing){
    if((window as any).L) { resolve(); return; }
    existing.addEventListener("load",()=>resolve(),{once:true});
    existing.addEventListener("error",()=>reject(new Error("Leaflet failed to load")),{once:true});
    return;
  }
  const script=document.createElement("script"); script.id="leaflet-js";
  script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  script.onload=()=>resolve(); script.onerror=()=>reject(new Error("Leaflet failed to load"));
  document.body.appendChild(script);
});

export function TravelMap({lang}:{lang:string}) {
  const mapElement=useRef<HTMLDivElement|null>(null);
  const layerRef=useRef<any>(null);
  const [visitedCodes,setVisitedCodes]=useState<Set<string>>(()=>new Set(initialVisited));
  const [selected,setSelected]=useState("");
  const [mapError,setMapError]=useState(false);
  const text=copy[lang] || copy.en;
  const total=travelCountries.length;
  const percentage=Math.round((visitedCodes.size/total)*100);
  const chosen=useMemo(()=>travelCountries.find(country=>country.code===selected),[selected]);

  useEffect(()=>{
    let map:any;
    let cancelled=false;
    loadLeaflet().then(async()=>{
      if(cancelled || !mapElement.current) return;
      const L=(window as any).L;
      map=L.map(mapElement.current,{scrollWheelZoom:false,worldCopyJump:false,zoomControl:true,zoomSnap:0.25,minZoom:1,maxZoom:6,attributionControl:false});
      map.setView([18,0],1.15);
      try {
        const response=await fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson");
        if(!response.ok) throw new Error("Country boundaries unavailable");
        const geo=await response.json();
        if(cancelled) return;
        const layer=L.geoJSON(geo,{
          style:(feature:any)=>{
            const props=feature?.properties || {};
            const code=String(props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "").toLowerCase();
            const isVisited=visitedCodes.has(code);
            return {color:"#FFFFFF",weight:0.8,opacity:1,fillColor:isVisited?"#3E78A5":"#E5E7E8",fillOpacity:1};
          },
          onEachFeature:(feature:any,featureLayer:any)=>{
            const props=feature?.properties || {};
            const code=String(props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "").toLowerCase();
            if(!travelCountries.some(country=>country.code===code)) return;
            featureLayer.on({
              mouseover:()=>featureLayer.setStyle({color:"#FFFFFF",weight:1.1,fillColor:visitedCodes.has(code)?"#32678F":"#D0D5D8",fillOpacity:1}),
              mouseout:()=>layer.resetStyle(featureLayer),
              click:()=>{
                setSelected(code);
                setVisitedCodes(current=>{
                  const next=new Set(current);
                  if(next.has(code)) next.delete(code); else next.add(code);
                  return next;
                });
              }
            });
          }
        }).addTo(map);
        layerRef.current=layer;
        map.fitBounds(layer.getBounds(),{padding:[8,8]});
      } catch(error) {
        console.error("Unable to load country boundaries",error);
        if(!cancelled) setMapError(true);
      }
      window.setTimeout(()=>map && map.invalidateSize(),150);
    }).catch(error=>{
      console.error(error);
      if(!cancelled) setMapError(true);
    });
    return ()=>{cancelled=true;layerRef.current=null;if(map) map.remove();};
  },[lang]);

  useEffect(()=>{
    const layer=layerRef.current;
    if(!layer) return;
    layer.setStyle((feature:any)=>{
      const props=feature?.properties || {};
      const code=String(props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "").toLowerCase();
      return {color:"#FFFFFF",weight:0.8,opacity:1,fillColor:visitedCodes.has(code)?"#3E78A5":"#E5E7E8",fillOpacity:1};
    });
  },[visitedCodes]);

  return (
    <Box component="section" aria-label={text.title} sx={{mt:2,width:"100%",maxWidth:"100%"}}>
      <Box sx={{mb:2}}>
        <Typography component="h2" variant="h4" sx={{fontWeight:700,letterSpacing:"-0.03em"}}>{text.title}</Typography>
        <Typography color="text.secondary" sx={{mt:0.75}}>{text.intro}</Typography>
      </Box>
      <Box sx={{display:"flex",gap:{xs:2,sm:4},flexWrap:"wrap",mb:2}}>
        <Box><Typography variant="h4" sx={{fontWeight:750,color:"#3E78A5",lineHeight:1.1}}>{visitedCodes.size}</Typography><Typography variant="caption" color="text.secondary">{text.visited}</Typography></Box>
        <Box><Typography variant="h4" sx={{fontWeight:750,lineHeight:1.1}}>{percentage}%</Typography><Typography variant="caption" color="text.secondary">{text.percent}</Typography></Box>
      </Box>
      <Box sx={{overflow:"hidden",borderRadius:2.5,border:"1px solid #E4E6E8",background:"#FFFFFF",boxShadow:"0 8px 26px rgba(25,40,55,.06)"}}>
        <Box ref={mapElement} role="application" aria-label={text.title} sx={{width:"100%",height:{xs:"min(58vh,440px)",sm:540},minHeight:{xs:330,sm:440},background:"#FFFFFF","& .leaflet-container":{fontFamily:"inherit",background:"#FFFFFF"},"& .leaflet-control-zoom":{border:"1px solid #DDE1E4!important",boxShadow:"none!important"},"& .leaflet-control-zoom a":{color:"#334E68",background:"#FFFFFF"} }}/>
        {mapError && <Box sx={{p:2}}><Typography variant="body2" color="text.secondary">The map could not load. Please check your internet connection.</Typography></Box>}
        <Box sx={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:2.5,px:{xs:2,sm:3},py:1.5,borderTop:"1px solid #ECEEEF",background:"#FFFFFF"}}>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:12,height:12,borderRadius:"2px",background:"#3E78A5"}}/><Typography variant="caption" color="text.secondary">{text.visited}</Typography></Box>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:12,height:12,borderRadius:"2px",background:"#E5E7E8"}}/><Typography variant="caption" color="text.secondary">{text.notBeen}</Typography></Box>
        </Box>
      </Box>
      <Box sx={{mt:2,minHeight:60,display:"flex",alignItems:"center",px:2,py:1.5,border:"1px solid",borderColor:"divider",borderRadius:2}}>
        {chosen ? <Box><Typography sx={{fontWeight:650}}>{getName(chosen.code,lang)}</Typography><Typography variant="body2" color="text.secondary">{visitedCodes.has(chosen.code)?text.been:text.notBeen}</Typography></Box> : <Typography variant="body2" color="text.secondary">{text.hint}</Typography>}
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{display:"block",mt:1.5}}>Country boundaries: geo-countries.</Typography>
    </Box>
  );
}

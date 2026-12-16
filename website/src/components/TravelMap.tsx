import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { travelCountries } from "../lib/travelCountries";

const visited = new Set(["no","se","fi","lt","pl","cz","sk","hu","ro","md","de","dk","nl","be","fr","ch","it","at","hr","ba","rs","bg","gr","es","gb","cy","ir","af","in","pk","th","tj","uz","am","ge","tr","lb","dz","ma","eh"]);
const copy: Record<string, { title:string; intro:string; visited:string; notVisited:string; hint:string; been:string; next:string }> = {
  en:{title:"My travel map",intro:"Places explored, and places still waiting on the horizon.",visited:"Visited",notVisited:"Not visited yet",hint:"Select a country on the map",been:"I have been there",next:"On my travel list"},
  fa:{title:"نقشه سفرهای من",intro:"سرزمین‌هایی که دیده‌ام و جاهایی که هنوز در انتظار کشف‌اند.",visited:"بازدیدشده",notVisited:"هنوز بازدید نشده",hint:"یک کشور را روی نقشه انتخاب کنید",been:"به اینجا سفر کرده‌ام",next:"در فهرست سفر من"},
  ps:{title:"زما د سفرونو نقشه",intro:"هغه سیمې چې لیدلې مې دي او هغه ځایونه چې لا هم د سپړلو په تمه دي.",visited:"لیدلي",notVisited:"تر اوسه نه دي لیدل شوي",hint:"په نقشه کې یو هېواد وټاکئ",been:"زه هلته تللی یم",next:"زما د سفرونو په لېست کې"},
  no:{title:"Mitt reisekart",intro:"Steder jeg har utforsket, og steder som fortsatt venter.",visited:"Besøkt",notVisited:"Ikke besøkt ennå",hint:"Velg et land på kartet",been:"Jeg har vært der",next:"På reiselisten min"},
  zh:{title:"我的旅行地图",intro:"已经探索过的地方，以及仍等待着我去发现的地方。",visited:"已到访",notVisited:"尚未到访",hint:"在地图上选择一个国家",been:"我去过那里",next:"列入旅行清单"}
};
const localizedCountryNames: Record<string, Record<string,string>> = {"fa":{"no":"نروژ","se":"سوئد","fi":"فنلاند","lt":"لیتوانی","pl":"لهستان","cz":"چک","sk":"اسلواکی","hu":"مجارستان","ro":"رومانی","md":"مولداوی","de":"آلمان","dk":"دانمارک","nl":"هلند","be":"بلژیک","fr":"فرانسه","ch":"سوئیس","it":"ایتالیا","at":"اتریش","hr":"کرواسی","ba":"بوسنی و هرزگوین","rs":"صربستان","bg":"بلغارستان","gr":"یونان","es":"اسپانیا","gb":"بریتانیا","cy":"قبرس","ir":"ایران","af":"افغانستان","in":"هند","pk":"پاکستان","th":"تایلند","tj":"تاجیکستان","uz":"ازبکستان","am":"ارمنستان","ge":"گرجستان","tr":"ترکیه","lb":"لبنان","dz":"الجزایر","ma":"مراکش","eh":"صحرای غربی","xk":"کوزوو"},"ps":{"no":"ناروې","se":"سویډن","fi":"فنلنډ","lt":"لیتوانیا","pl":"پولنډ","cz":"چکیا","sk":"سلواکیا","hu":"هنګري","ro":"رومانیا","md":"مالدووا","de":"جرمني","dk":"ډنمارک","nl":"هالنډ","be":"بلجیم","fr":"فرانسه","ch":"سویس","it":"ایټالیا","at":"اتریش","hr":"کروشیا","ba":"بوسنیا او هرزګوینا","rs":"سربیا","bg":"بلغاریا","gr":"یونان","es":"هسپانیه","gb":"بریتانیا","cy":"قبرس","ir":"ایران","af":"افغانستان","in":"هند","pk":"پاکستان","th":"تایلنډ","tj":"تاجکستان","uz":"ازبکستان","am":"ارمنستان","ge":"ګرجستان","tr":"ترکیه","lb":"لبنان","dz":"الجزایر","ma":"مراکش","eh":"لوېدیځه صحرا","xk":"کوسوو"}};
const getName=(code:string,lang:string)=> {
  const localized=localizedCountryNames[lang]?.[code];
  if(localized) return localized;
  if(code==="xk") return ({en:"Kosovo",fa:"کوزوو",ps:"کوسوو",no:"Kosovo",zh:"科索沃"} as Record<string,string>)[lang] || "Kosovo";
  try { return new Intl.DisplayNames([lang],{type:"region"}).of(code.toUpperCase()) || code.toUpperCase(); } catch { return code.toUpperCase(); }
};
const loadLeaflet = () => new Promise<void>((resolve,reject)=>{
  if ((window as any).L) { resolve(); return; }
  const cssId="leaflet-css";
  if(!document.getElementById(cssId)){
    const link=document.createElement("link");
    link.id=cssId; link.rel="stylesheet";
    link.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);
  }
  const existing=document.getElementById("leaflet-js") as HTMLScriptElement | null;
  if(existing){
    existing.addEventListener("load",()=>resolve(),{once:true});
    existing.addEventListener("error",()=>reject(new Error("Leaflet failed to load")),{once:true});
    if((window as any).L) resolve();
    return;
  }
  const script=document.createElement("script");
  script.id="leaflet-js"; script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  script.onload=()=>resolve(); script.onerror=()=>reject(new Error("Leaflet failed to load"));
  document.body.appendChild(script);
});

export function TravelMap({lang}:{lang:string}) {
  const mapElement=useRef<HTMLDivElement|null>(null);
  const [selected,setSelected]=useState("");
  const [mapError,setMapError]=useState(false);
  const text=copy[lang] || copy.en;

  useEffect(()=>{
    let map:any;
    let cancelled=false;
    loadLeaflet().then(async()=>{
      if(cancelled || !mapElement.current) return;
      const L=(window as any).L;
      map=L.map(mapElement.current,{scrollWheelZoom:false,worldCopyJump:true,zoomControl:true,zoomSnap:0.25,minZoom:1,maxZoom:7});
      map.attributionControl.setPrefix(false);
      const isPhone=window.matchMedia("(max-width: 600px)").matches;
      map.setView([22,8],isPhone?1.25:1.8);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
        maxZoom:19,
        attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
      }).addTo(map);
      try {
        const response=await fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson");
        if(!response.ok) throw new Error("Country boundaries unavailable");
        const geo=await response.json();
        if(cancelled) return;
        const layer=L.geoJSON(geo,{
          style:(feature:any)=>{
            const props=feature?.properties || {};
            const raw=props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "";
            const code=String(raw).toLowerCase();
            return {
              color:visited.has(code)?"#E00016":"#87949A",
              weight:visited.has(code)?1.15:0.6,
              opacity:visited.has(code)?0.92:0.38,
              fillColor:"#F0182D",
              fillOpacity:visited.has(code)?0.055:0
            };
          },
          onEachFeature:(feature:any,featureLayer:any)=>{
            const props=feature?.properties || {};
            const raw=props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "";
            const code=String(raw).toLowerCase();
            if(!travelCountries.some(country=>country.code===code)) return;
            featureLayer.on({
              mouseover:()=>featureLayer.setStyle({color:visited.has(code)?"#B90012":"#D18B4B",weight:visited.has(code)?1.45:1.4,fillOpacity:visited.has(code)?0.09:0.08,fillColor:visited.has(code)?"#F0182D":"#D18B4B"}),
              mouseout:()=>layer.resetStyle(featureLayer),
              click:()=>setSelected(code)
            });
          }
        }).addTo(map);
      } catch(error) {
        console.error("Unable to load country boundaries",error);
      }
      window.setTimeout(()=>map && map.invalidateSize(),150);
    }).catch(error=>{
      console.error(error);
      if(!cancelled) setMapError(true);
    });
    return ()=>{cancelled=true;if(map) map.remove();};
  },[lang]);

  const chosen=travelCountries.find(country=>country.code===selected);
  return (
    <Box component="section" aria-label={text.title} sx={{mt:2,width:"100%",maxWidth:"100%"}}>
      <Box sx={{mb:2}}>
        <Typography component="h2" variant="h4" sx={{fontWeight:700,letterSpacing:"-0.03em"}}>{text.title}</Typography>
        <Typography color="text.secondary" sx={{mt:0.75}}>{text.intro}</Typography>
      </Box>
      <Box sx={{overflow:"hidden",borderRadius:3,background:"#E8E5DF",border:"1px solid #D8D5CE",boxShadow:"0 10px 30px rgba(36,48,44,.10)"}}>
        <Box ref={mapElement} role="application" aria-label={text.title} sx={{width:"100%",height:{xs:"min(66vh,520px)",sm:580},minHeight:{xs:390,sm:500},background:"#E8E5DF", "& .leaflet-container":{fontFamily:"inherit"}, "& .leaflet-control-zoom a":{color:"#304B45"}, "& .leaflet-control-attribution":{fontSize:"10px"}}}/>
        {mapError && <Box sx={{p:2}}><Typography variant="body2" color="text.secondary">The map could not load. Please check your internet connection.</Typography></Box>}
        <Box sx={{display:"flex",flexWrap:"wrap",gap:2.5,px:{xs:2,sm:3},py:1.75,background:"#FFFFFF",borderTop:"1px solid #E5E0D5"}}>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:18,height:0,borderTop:"1.5px solid #E00016"}}/><Typography variant="caption" color="text.secondary">{text.visited}</Typography></Box>
          <Box sx={{display:"flex",alignItems:"center",gap:1}}><Box sx={{width:11,height:11,borderRadius:"50%",border:"1px solid #6D8790",background:"transparent"}}/><Typography variant="caption" color="text.secondary">{text.notVisited}</Typography></Box>
        </Box>
      </Box>
      <Box sx={{mt:2,minHeight:68,display:"flex",alignItems:"center",gap:2,px:2,py:1.5,border:"1px solid",borderColor:"divider",borderRadius:2}}>
        {chosen ? <Box><Typography sx={{fontWeight:650}}>{getName(chosen.code,lang)}</Typography><Typography variant="body2" color="text.secondary">{visited.has(chosen.code)?text.been:text.next}</Typography></Box> : <Typography variant="body2" color="text.secondary">{text.hint}</Typography>}
      </Box>
    </Box>
  );
}

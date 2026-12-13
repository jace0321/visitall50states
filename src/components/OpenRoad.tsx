"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import AuthButton from "./AuthButton";
import states from "./roadStates.json";
import "./open-road.css";

const notes: Record<string,string> = {California:"We nearly skipped the overlook because of the wind. Five minutes later we were all leaning into it, laughing.",Florida:"The kids wanted one last swim. We stayed until the sun disappeared and drove home in wet shorts.",Colorado:"We took the long way back, pulled off at the first patch of snow and had a snowball fight in June.",'New York':"We missed our stop on the train and caught the last bit of sunset walking back across the bridge."}
const photos: Record<string,number> = {Washington:5,Oregon:14,California:9,Arizona:7,Wyoming:4,Colorado:0,Texas:17,Kansas:2,Minnesota:5,Illinois:6,Florida:12,Tennessee:8,'North Carolina':1,'New York':13,Michigan:14,Hawaii:11,Alaska:0,Virginia:8}

const scenes = [[7,"Arizona"],[4,"California"],[6,"Illinois"],[9,"California"]] as const;
const guide = (name:string) => "/states/"+name.toLowerCase().replace(/ /g,"-");
const photo = (id:number) => "/open-road/"+id+".webp";

export default function OpenRoad() {
  const [menu,setMenu] = useState(false);
  const [index,setIndex] = useState(0);
  const [chosen,setChosen] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [image,place] = scenes[index];
  function show(name:string) {
    if (!name) return;
    setChosen(name);
    dialog.current?.showModal();
  }

  return <div className="road">
    <section className="hero">
      <div className="scene" style={{background:"url(/open-road/scene"+image+".webp) 50% 61% / cover"}} />
      <header>
        <Link href="/" className="logo"><svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor"><circle cx="20" cy="20" r="18"/><path fill="#ffcd73" stroke="none" d="M30 5L23 23 10 35 17 17Z"/><circle cx="20" cy="20" r="2" fill="#201f1c"/></svg>Visit All 50 States</Link>
        <nav className={menu?"open":""} onClick={()=>setMenu(false)}>
          <a href="#demo">Photo map</a>
          <Link href="/states">Explore states</Link>
          <Link href="/travelers">Travelers</Link>
          <Link href="/search">Search</Link>
          <Link href="/about">Our story</Link>
        </nav>
        <div className="tools"><AuthButton/><button id="menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>Menu</button></div>
      </header>
      <main>
        <div className="intro">
          <div className="tag">The American road trip</div>
          <h1>Every mile <i>has a story.</i></h1>
          <p>Fill your map with photos from every state you visit.</p>
          <Link className="cta" href="/map-maker">Create my free map</Link>
        </div>
        <figure id="demo">
          <svg id="map" viewBox="-12 0 989 625" aria-label="Sample photo map. Choose a state.">
            <defs>{Array.from(new Set(Object.values(photos))).map(id=>
              <pattern key={id} id={"trip"+id} width="1" height="1" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                <image href={photo(id)} width="100" height="100" preserveAspectRatio="xMidYMid slice"/>
              </pattern>
            )}</defs>
            <g id="states">{Object.entries(states).map(([name,d])=>
              <path key={name} d={d} role="button" aria-label={name} tabIndex={0}
                style={{fill:name in photos?"url(#trip"+photos[name]+")":undefined}}
                onClick={()=>show(name)}
                onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(name)}}}>
                <title>{name}</title>
              </path>
            )}</g>
          </svg>
          <select id="picker" value="" aria-label="Choose a state" onChange={e=>show(e.target.value)}>
            <option value="">Explore a sample state</option>
            {Object.keys(states).sort().map(name=><option key={name}>{name}</option>)}
          </select>
        </figure>
      </main>
      <div className="sceneBar">
        <Link id="location" href={guide(place)}><div><small>Explore the state</small><span aria-live="polite">{place} →</span></div></Link>
        <div className="arrows"><span>0{index+1} / 04</span>
          <button aria-label="Previous landscape" onClick={()=>setIndex((index+3)%4)}>←</button>
          <button aria-label="Next landscape" onClick={()=>setIndex((index+1)%4)}>→</button>
        </div>
      </div>
    </section>
    <dialog ref={dialog} aria-labelledby="sample-title">
      <button aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
      {chosen in photos && <img src={photo(photos[chosen])} alt={"Sample trip in "+chosen}/>}
      <h2 id="sample-title">{chosen}</h2>
      <p>{notes[chosen]?"Sample journal • "+notes[chosen]:chosen in photos?"Sample photo • Your own map can show your photo and story here.":"This state is open on the sample map. Explore the guide for trip ideas."}</p>
      <Link className="cta" href={guide(chosen)}>Explore state guide</Link>
    </dialog>
  </div>;
}

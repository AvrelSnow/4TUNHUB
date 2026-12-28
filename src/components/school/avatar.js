/* The learner's own engineer: drawn in SVG, made of choices. av(choices, mood) */
const SK=["#5b3520","#7a4a2c","#9a643c","#c48a5c","#e6b98f"],HC=["#17130f","#3b2618","#7a4b22","#8d8f94"],CO=["#2b4a6b","#ffb000","#3a3f46","#2f6b4f","#8a3b2a"];
const HAIR={
short:c=>`<path d="M62 84c-3-34 14-50 38-50s41 16 38 50c-3-12-8-19-13-23-16 5-34 5-50 0-5 4-10 11-13 23z" fill="${c}"/>`,
round:c=>`<path d="M100 20c-32 0-50 22-49 48 0 12 4 22 10 28 0-18 5-29 14-36 16 6 34 6 50 0 9 7 14 18 14 36 6-6 10-16 10-28 1-26-17-48-49-48z" fill="${c}"/>`,
braids:c=>`<path d="M61 92c-5-38 11-60 39-60s44 22 39 60c-3-16-8-26-14-31-16 5-34 5-50 0-6 5-11 15-14 31z" fill="${c}"/>${[56,63,137,144].map((x,i)=>`<path d="M${x} 76v${i%3?66:56}" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="7 5"/>`).join("")}`,
bun:c=>`<circle cx="100" cy="24" r="17" fill="${c}"/><path d="M61 88c-4-36 12-54 39-54s43 18 39 54c-3-14-8-22-14-27-16 5-34 5-50 0-6 5-11 13-14 27z" fill="${c}"/>`,
none:()=>""};
const BACK={scarf:()=>`<path d="M100 26c-36 0-52 28-50 62 1 26-6 44-12 56h124c-6-12-13-30-12-56 2-34-14-62-50-62z" fill="#8a3b2a"/>`};
const HEAD={
helmet:()=>`<path d="M56 66c0-32 18-50 44-50s44 18 44 50z" fill="#ffb000"/><path d="M91 17h18v49H91z" fill="#ffcf4d"/><path d="M48 64h104a5 5 0 0 1 0 11H48a5 5 0 0 1 0-11z" fill="#e69500"/>`,
cap:()=>`<path d="M58 64c0-26 16-40 42-40s42 14 42 40z" fill="#22262b"/><path d="M96 58h62c4 0 6 9 0 10H60c0-6 14-10 36-10z" fill="#33373d"/><path d="M94 36h12v10H94z" fill="#ffb000"/>`,
scarf:()=>`<path d="M60 82c0-30 14-48 40-48s40 18 40 48c-6-16-20-25-40-25s-34 9-40 25z" fill="#a34a35"/>`,
none:()=>""};
const M={ok:["M88 107q12 9 24 0",0],happy:["M85 104q15 17 30 0z",-2],oops:["M90 111q10-7 20 0",3],think:["M92 109h15",-3]};
export const AV0={skin:1,hair:"short",hc:0,head:"helmet",coat:0,glasses:1};
export const AVO={skin:SK,hc:HC,coat:CO,hair:Object.keys(HAIR),head:Object.keys(HEAD)};
export const av=(a=AV0,mood="ok",cls="")=>{const s=SK[a.skin],c=CO[a.coat],[m,b]=M[mood],bald=a.head==="scarf";
return `<svg class="av ${cls}" viewBox="0 0 200 200" aria-hidden="true"><g class="av-b">${bald?BACK.scarf():""}
<path d="M22 204c0-38 24-54 58-58h40c34 4 58 20 58 58z" fill="${c}"/><path d="M80 146l20 26 20-26-5-8H85z" fill="#fff"/><path d="M80 145l-10 6 18 30 12-9zM120 145l10 6-18 30-12-9z" fill="${c}" stroke="rgb(0 0 0/.22)" stroke-width="2"/>
<path d="M132 176h26v20h-26z" fill="rgb(0 0 0/.16)"/><path d="M138 164h5v20h-5z" fill="#fff"/><path d="M138 164h5v5h-5z" fill="#ffb000"/>
<path d="M85 116h30v24c0 9-30 9-30 0z" fill="${s}"/><path d="M85 124c8 7 22 7 30 0v8c-8 6-22 6-30 0z" fill="rgb(0 0 0/.18)"/></g>
<g class="av-h"><ellipse cx="60" cy="84" rx="7" ry="10" fill="${s}"/><ellipse cx="140" cy="84" rx="7" ry="10" fill="${s}"/>
<path d="M62 76c0-24 14-38 38-38s38 14 38 38c0 28-16 48-38 48S62 104 62 76z" fill="${s}"/>${a.head==="helmet"||a.head==="cap"||bald?(a.hair==="braids"&&!bald?HAIR.braids(HC[a.hc]):""):HAIR[a.hair](HC[a.hc])}
<g fill="#17130f"><g class="av-e"><circle cx="84" cy="85" r="4.6"/><circle cx="116" cy="85" r="4.6"/></g><path d="M75 ${73+b}q9-5 17-1M108 ${72+b}q9-4 17 1" fill="none" stroke="#17130f" stroke-width="3.6" stroke-linecap="round"/></g>
<path d="M100 88q-5 9 1 10" fill="none" stroke="rgb(0 0 0/.28)" stroke-width="3" stroke-linecap="round"/><path d="${m}" fill="${mood==="happy"?"#fff":"none"}" stroke="#17130f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
${a.glasses?`<g fill="rgb(255 255 255/.28)" stroke="#22262b" stroke-width="3.4"><rect x="70" y="76" width="27" height="19" rx="7"/><rect x="103" y="76" width="27" height="19" rx="7"/><path d="M97 84h6M70 82l-8-2M130 82l8-2" fill="none"/></g>`:""}${HEAD[a.head]()}</g></svg>`};

export const KEYS=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const NOTE={C:0,Db:1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11};
const NAMES=KEYS;
const STYLES={
 pop:{label:"流行開場",degrees:[[0,"I",""],[7,"V",""],[9,"vi","m"],[5,"IV",""]],tip:"I 先站穩，V 推一把，vi 帶情緒，IV 打開畫面。"},
 doowop:{label:"懷舊搖擺",degrees:[[0,"I",""],[9,"vi","m"],[5,"IV",""],[7,"V",""]],tip:"I-vi-IV-V 是老歌開頭，V 結尾自然想再循環一次。"},
 sensitive:{label:"抒情先行",degrees:[[9,"vi","m"],[5,"IV",""],[0,"I",""],[7,"V",""]],tip:"vi 先講心事，IV 透氣，I 回到主題，V 留懸念。"},
 bright:{label:"明亮副歌感",degrees:[[5,"IV",""],[0,"I",""],[7,"V",""],[9,"vi","m"]],tip:"IV 開場先亮，I 落地，V 往前推，vi 收一點情緒。"}
};
export const STYLES_LIST=Object.entries(STYLES).map(([id,s])=>({id,label:s.label}));
function checkKey(key){if(!(key in NOTE))throw new Error("unknown key: "+key);}
export function opening(key="C",style="pop"){
 checkKey(key);
 if(!STYLES[style])throw new Error("unknown style: "+style);
 const root=NOTE[key];
 const chords=STYLES[style].degrees.map(([semi,roman,suffix])=>{
  const name=NAMES[(root+semi)%12]+suffix;
  const third=suffix==="m"?3:4;
  const notes=[0,third,7].map(i=>NAMES[(root+semi+i)%12]);
  return {name,roman,notes};
 });
 return {key,style,label:STYLES[style].label,chords,tip:STYLES[style].tip,
  copyText:`${key} 調 ${STYLES[style].label}開頭：${chords.map(c=>c.name).join(" → ")}`};
}
export function capoPlan(shapeKey="C",capoFret=0){
 checkKey(shapeKey);
 if(!Number.isInteger(capoFret)||capoFret<0||capoFret>7)throw new Error("capoFret must be an integer 0-7");
 const soundingKey=NAMES[(NOTE[shapeKey]+capoFret)%12];
 return {shapeKey,capoFret,soundingKey,
  text:capoFret===0?`不夾變調夾，用 ${shapeKey} 調指型，實際就是 ${soundingKey} 調。`
   :`用 ${shapeKey} 調指型、變調夾第 ${capoFret} 格，實際音高是 ${soundingKey} 調。`};
}
export function capoFor(targetKey,shapeKey="C"){
 checkKey(targetKey);checkKey(shapeKey);
 const fret=(NOTE[targetKey]-NOTE[shapeKey]+12)%12;
 return {targetKey,shapeKey,fret,feasible:fret<=7,
  text:fret<=7?capoPlan(shapeKey,fret).text:`用 ${shapeKey} 調指型要夾第 ${fret} 格太高，建議換指型調性。`};
}
export function summaryText(key,style,shapeKey,capoFret){
 const o=opening(key,style);
 let text=`${o.copyText}\n${o.tip}`;
 if(shapeKey!==undefined)text+=`\n${capoPlan(shapeKey,capoFret??0).text}`;
 return text;
}

import {opening,capoFor,summaryText} from "../src/opening.js";
for(const [key,style] of [["C","pop"],["G","doowop"],["Eb","sensitive"]]){
 console.log(summaryText(key,style));
}
console.log(capoFor("D","C").text);
console.log(opening("C","pop").chords.map(c=>`${c.name}(${c.roman}: ${c.notes.join("-")})`).join(" "));

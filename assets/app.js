
(function(){
const SITE = {
  updated: "April 3, 2026",
  owner: "Kalpesh Dave",
  email: "kalpeshdave@gmail.com"
};

function mulberry32(a){return function(){var t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
function randInt(rng,min,max){return Math.floor(rng()*(max-min+1))+min}
function pick(rng, arr){return arr[Math.floor(rng()*arr.length)]}
function shuffle(rng, arr){const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a}
function html(s){return String(s).replace(/[&<>"]/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[m]))}
function letter(i){return String.fromCharCode(65+i)}
function formatMMSS(total){const m=Math.floor(total/60); const s=total%60; return `${m}:${String(s).padStart(2,'0')}`}
function scaledScore(correct,total){return Math.max(130,Math.min(170, Math.round(130 + 40*(correct/total))))}

const vocabBank = [
["abate","to lessen in force or intensity"],["aberration","deviation from what is normal"],["abstemious","self-restrained, moderate"],["acumen","keen judgment"],["alacrity","eager readiness"],["amenable","open to influence"],["anachronistic","out of proper time"],["anomaly","irregularity"],["antithetical","directly opposed"],["apathy","lack of interest"],["appease","to pacify"],["arbitrary","based on whim"],["arduous","difficult"],["articulate","clear in expression"],["assuage","to lessen"],["austere","severe, unadorned"],["avarice","greed"],["belie","to misrepresent"],["benevolent","well meaning"],["brevity","conciseness"],["cacophony","harsh mixture of sounds"],["candor","frankness"],["capricious","unpredictable"],["censure","strong criticism"],["circumspect","careful"],["coherent","logically connected"],["complacent","self-satisfied"],["conciliatory","intended to win goodwill"],["conspicuous","easy to notice"],["contentious","argumentative"],["copious","abundant"],["corroborate","to confirm"],["credulous","too ready to believe"],["cursory","hasty, superficial"],["deference","respectful submission"],["deleterious","harmful"],["demur","to object"],["deride","to ridicule"],["desultory","lacking plan or consistency"],["didactic","meant to instruct"],["diffident","lacking confidence"],["dispassionate","unemotional"],["dogmatic","rigidly opinionated"],["eclectic","drawn from many sources"],["efface","to erase"],["eloquent","persuasive and expressive"],["emulate","to imitate"],["enervate","to weaken"],["ephemeral","short-lived"],["equivocal","ambiguous"],["erudite","learned"],["esoteric","understood by few"],["evince","to show clearly"],["exacerbate","to worsen"],["exacting","demanding"],["exonerate","clear from blame"],["expedient","convenient rather than ideal"],["fastidious","hard to please"],["florid","excessively ornate"],["fortuitous","happening by chance"],["frugal","economical"],["garrulous","talkative"],["gregarious","sociable"],["hackneyed","overused"],["iconoclast","attacker of cherished beliefs"],["impartial","fair"],["implacable","unable to be calmed"],["impugn","to challenge as false"],["inchoate","not fully formed"],["incongruous","out of place"],["indolent","lazy"],["ineffable","too great to be expressed"],["inimical","hostile"],["innocuous","harmless"],["insipid","dull"],["intrepid","fearless"],["laconic","brief"],["laud","to praise"],["lucid","clear"],["magnanimous","generous in forgiving"],["malleable","easily shaped"],["maverick","independent-minded person"],["mitigate","to make less severe"],["morose","gloomy"],["nebulous","vague"],["obdurate","stubborn"],["obfuscate","to make obscure"],["obsequious","overly submissive"],["opaque","not transparent, hard to understand"],["ostentatious","showy"],["parsimony","extreme thrift"],["pedantic","overly scholarly"],["perfunctory","done with minimal effort"],["pernicious","very harmful"],["placate","to calm"],["pragmatic","practical"],["precocious","mature early"],["prodigal","wastefully extravagant"],["prosaic","dull"],["prudent","wise, careful"],["pugnacious","combative"],["quell","to suppress"],["reticent","reserved"],["sagacious","wise"],["salient","prominent"],["sanguine","optimistic"],["scrupulous","careful about correctness"],["sporadic","irregular"],["spurious","false"],["staid","sedate"],["stringent","strict"],["substantiate","to support with evidence"],["superfluous","unnecessary"],["tenuous","weak"],["terse","brief"],["timorous","fearful"],["tractable","easily managed"],["transient","temporary"],["trenchant","sharp, incisive"],["ubiquitous","found everywhere"],["vacillate","to waver"],["venerate","to respect deeply"],["vindicate","to clear from blame"],["volatile","likely to change rapidly"],["wary","cautious"]
];

const rcPassages = [
{
 title:"Machine Learning and Theory",
 passage:"Because machine-learning systems can detect correlations too subtle for human observers, some commentators claim that these systems render theory obsolete. That conclusion is premature. Correlation-rich systems can still fail when circumstances shift, and theory often supplies the causal understanding needed to judge when a pattern is stable, transferable, or merely accidental.",
 questions:[
  {stem:"The passage suggests that theory remains valuable because it", options:["helps determine whether observed patterns will generalize","outperforms all machine-learning systems in predictive accuracy","eliminates the need for data collection","makes causal claims unnecessary","prevents any model failure"], answer:[0], explanation:"The author says theory helps judge whether a pattern is stable or merely accidental, which is about generalization."},
  {stem:"The author would most likely agree with which statement?", options:["Pattern detection alone does not guarantee durable understanding.","Machine-learning systems are useless without human intuition.","Correlations are always accidental.","Theory and data can never be combined effectively.","Shifts in circumstance are too rare to matter."], answer:[0], explanation:"The argument is not anti-data; it says pattern detection alone can be fragile."}
 ]},
{
 title:"Commuter Behavior",
 passage:"Urban transportation researchers often argue that commuters choose the fastest route available. Yet studies using smartphone data suggest that many commuters repeatedly choose routes that are slightly slower but more predictable. This pattern implies that variability itself imposes a psychological cost: travelers are not merely minimizing average travel time, but attempting to avoid uncertainty.",
 questions:[
  {stem:"The passage is primarily concerned with", options:["challenging a common assumption about commuter behavior","describing a new traffic signal algorithm","showing that commuters ignore travel time completely","arguing that smartphone data are unreliable","proving that all commuters prefer the same route"], answer:[0], explanation:"The author contrasts the common assumption with newer evidence."},
  {stem:"The author suggests that commuters may regard uncertainty as", options:["a factor worth minimizing even at the cost of some speed","less important than route familiarity","irrelevant when traffic is heavy","beneficial because it creates flexibility","a result of poor urban planning alone"], answer:[0], explanation:"The slower-but-more-predictable routes show that uncertainty itself carries a cost."}
 ]},
{
 title:"Ecological Disturbance",
 passage:"For decades, some ecologists treated disturbances such as small fires or seasonal flooding as disruptions to be eliminated wherever possible. More recent work, however, shows that in many ecosystems these disturbances recycle nutrients, create habitat diversity, and prevent the accumulation of more severe risks. The newer view does not romanticize disturbance; rather, it treats certain disruptions as integral to long-run ecological resilience.",
 questions:[
  {stem:"Which best states the main idea of the passage?", options:["Some disturbances can contribute positively to ecosystem resilience","All ecological disturbances should be allowed to continue unchecked","Early ecologists had no interest in resilience","Flooding is usually more beneficial than fire","Nutrient recycling is the only ecological priority"], answer:[0], explanation:"The passage argues that some disturbances are not merely harmful; they can support resilience."},
  {stem:"The author’s attitude toward the newer view is best described as", options:["qualified support","open hostility","complete indifference","skeptical dismissal","nostalgic preference for the older view"], answer:[0], explanation:"The author accepts the newer view while still noting it does not romanticize disturbance."}
 ]}
];

const issuePrompts = [
"Governments should prioritize funding for public transportation over the expansion of roads for private vehicles.",
"Universities should require all STEM students to take at least one course in ethics or public policy.",
"Technological convenience has improved daily life but reduced people’s ability to tolerate difficulty.",
"Schools should emphasize depth in a few subjects rather than broad exposure to many subjects.",
"Organizations improve most when leaders reward dissenting viewpoints rather than quick agreement."
];
const argumentPrompts = [
"A city newsletter claims that a new bike-share program increased downtown retail sales because store revenue rose in the same quarter that the program launched. Write a response analyzing the argument’s reasoning.",
"A company memo argues that remote work improved productivity because software commits rose after employees were allowed to work from home. Write a response analyzing the argument.",
"A university report concludes that a tutoring center caused higher graduation rates because graduation increased after the center opened. Analyze the reasoning.",
"A municipal proposal claims that adding more parking will reduce traffic because drivers will spend less time searching for spaces. Analyze the argument.",
"A startup investor letter says a product redesign improved customer loyalty because monthly active users increased the month after the redesign. Analyze the argument."
];

function makeSE(rng){
  const pairs = [
    ["capricious","erratic","unpredictable"],
    ["placate","appease","to calm or pacify"],
    ["gregarious","sociable","fond of company"],
    ["spurious","false","not genuine"],
    ["lucid","clear","easy to understand"],
    ["abate","subside","to lessen"],
    ["terse","laconic","brief in speech"],
    ["pernicious","deleterious","harmful"],
    ["reticent","reserved","reluctant to speak"],
    ["sanguine","optimistic","cheerfully confident"]
  ];
  const wrong = ["ubiquitous","trenchant","obdurate","prosaic","timorous","malleable","esoteric","fastidious","florid","insipid"];
  const contexts = [
    "Although the presentation looked polished, its central argument remained ____.","The new manager was not hostile, merely ____ in meetings and unwilling to reveal much of his thinking.","At first the criticism seemed minor, but later evidence showed it was deeply ____ to the core issue.","The scientist’s explanation was unusually ____; even a novice could follow it.","The board hoped the bonus would ____ investors who were upset about the delay."
  ];
  const [w1,w2,gloss] = pick(rng,pairs);
  const opts = shuffle(rng,[w1,w2, pick(rng,wrong), pick(rng,wrong), pick(rng,wrong), pick(rng,wrong)]);
  return {
    type:"multi",
    subtype:"Sentence Equivalence",
    stem: pick(rng,contexts).replace("____", "blank"),
    prompt:"Select the two answer choices that best complete the sentence and produce equivalent meanings.",
    options: opts,
    answer:[opts.indexOf(w1), opts.indexOf(w2)].sort((a,b)=>a-b),
    explanation:`The sentence requires a pair with the same meaning. The best pair is ${w1} / ${w2} (${gloss}).`
  };
}

function makeTC(rng){
  const items = [
   {stem:"Because the data were ____ rather than comprehensive, the authors were careful not to make ____ claims.", groups:[["fragmentary","patchy","limited","incomplete"],["sweeping","definitive","grandiose","absolute"]], answer:[0,0], explain:"If the data are incomplete, the claims should not be broad or sweeping."},
   {stem:"The historian was praised not for being ____ but for being willing to qualify bold claims when the evidence was ____.", groups:[["dogmatic","reckless","measured","rigid"],["thin","equivocal","overwhelming","limited"]], answer:[2,1], explain:"The praise is for caution under uncertainty: measured and equivocal evidence."},
   {stem:"The CEO’s memo sounded conciliatory, but its concrete proposals were so ____ that employees doubted any meaningful change would follow.", groups:[["vague","specific","opaque","detailed"],["that","", "", ""]], answer:[0,-1], explain:"The proposals are criticized for lacking clarity, so vague is best."}
  ];
  const it = pick(rng,items);
  if(it.answer[1]===-1){
    const opts = shuffle(rng,it.groups[0]);
    return {type:"single", subtype:"Text Completion", stem:it.stem, options:opts, answer:[opts.indexOf(it.groups[0][it.answer[0]])], explanation:it.explain}
  } else {
    const g1 = shuffle(rng,it.groups[0]); const g2 = shuffle(rng,it.groups[1]);
    return {type:"group", subtype:"Text Completion", stem:it.stem, groups:[g1,g2], answer:[g1.indexOf(it.groups[0][it.answer[0]]), g2.indexOf(it.groups[1][it.answer[1]])], explanation:it.explain};
  }
}

function makeRC(rng){
  const p = pick(rng,rcPassages);
  const q = pick(rng,p.questions);
  return {type:"single", subtype:"Reading Comprehension", passage:`<strong>${p.title}</strong>: ${p.passage}`, stem:q.stem, options:q.options, answer:q.answer, explanation:q.explanation};
}

function quantArithmetic(rng){
  const kind = randInt(rng,1,6);
  if(kind===1){
    const old=randInt(rng,20,80), inc=randInt(rng,15,45), ne=old+inc;
    const ans=(inc/old*100).toFixed(2);
    const opts=shuffle(rng,[ans, (ans*1+10).toFixed(2), (inc/ne*100).toFixed(2), String(inc)]);
    return {type:"single", subtype:"Arithmetic", stem:`A quantity increases from ${old} to ${ne}. What is the percent increase?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Increase = ${inc}. Percent increase = ${inc}/${old} × 100 = ${ans}%.`}
  }
  if(kind===2){
    const a=randInt(rng,2,9), b=randInt(rng,2,9), tot=(a+b)*randInt(rng,3,8), red=a/(a+b)*tot;
    const ans=String(red);
    const opts=shuffle(rng,[ans,String(tot-red),String(a+b),String(tot/(a+b))]);
    return {type:"single", subtype:"Arithmetic", stem:`The ratio of red marbles to blue marbles in a jar is ${a}:${b}. If there are ${tot} marbles total, how many are red?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Red marbles = ${a}/(${a+b}) × ${tot} = ${ans}.`}
  }
  if(kind===3){
    const p=randInt(rng,2000,6000), r=randInt(rng,4,9), n=randInt(rng,2,3), ans=(p*Math.pow(1+r/100,n)).toFixed(2);
    const opts=shuffle(rng,[ans,(p*(1+r/100*n)).toFixed(2),(p*Math.pow(1+r/100,n-1)).toFixed(2),String(p+r*n)]);
    return {type:"single", subtype:"Arithmetic", stem:`What is the amount after ${n} years on a principal of ${p} invested at ${r}% compounded annually?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Use compound growth: P(1+r)^n = ${p}(1.${String(r).padStart(2,'0')})^${n} = ${ans}.`}
  }
  if(kind===4){
    const d=randInt(rng,48,96), s1=randInt(rng,42,70), s2=randInt(rng,55,88), ans=(d/s1+d/s2).toFixed(2);
    const opts=shuffle(rng,[ans,(2*d/((s1+s2)/2)).toFixed(2),(d/(s1+s2)).toFixed(2),((s1+s2)/2).toFixed(2)]);
    return {type:"single", subtype:"Arithmetic", stem:`A car travels ${d} km at ${s1} km/h and then another ${d} km at ${s2} km/h. What is the total travel time, in hours?`, options:opts, answer:[opts.indexOf(ans)], explanation:`For equal-distance legs, add the times directly: ${d}/${s1} + ${d}/${s2} = ${ans} hours.`}
  }
  if(kind===5){
    const x=randInt(rng,8,40), y=randInt(rng,2,9), ans=(x*y).toString();
    const opts=shuffle(rng,[ans,String(x+y),String(x*y+y),String(x*y-x)]);
    return {type:"single", subtype:"Arithmetic", stem:`If ${y}% of a number is ${x}, what is 100% of the number?`, options:opts, answer:[opts.indexOf(ans)], explanation:`If ${y}% = ${x}, then 1% = ${x}/${y} and 100% = ${x}/${y} × 100 = ${ans}.`}
  }
  const total=randInt(rng,20,50), avg=randInt(rng,14,30), added=randInt(rng,10,50), ans=((total*avg+added)/(total+1)).toFixed(2);
  const opts=shuffle(rng,[ans,(avg+added/total).toFixed(2), String(avg), (added/(total+1)).toFixed(2)]);
  return {type:"single", subtype:"Arithmetic", stem:`A set of ${total} numbers has average ${avg}. One additional number, ${added}, is added to the set. What is the new average?`, options:opts, answer:[opts.indexOf(ans)], explanation:`New average = (${total}×${avg} + ${added}) / ${total+1} = ${ans}.`}
}

function quantAlgebra(rng){
  const kind=randInt(rng,1,4);
  if(kind===1){
    const x=randInt(rng,2,9), a=randInt(rng,2,8), b=randInt(rng,1,9), c=a*x+b;
    const ans=(x).toString();
    const opts=shuffle(rng,[ans,String(c-b),String((c+b)/a),String(x+1)]);
    return {type:"single", subtype:"Algebra", stem:`If ${a}x + ${b} = ${c}, what is the value of x?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Subtract ${b} and divide by ${a}: x = (${c}-${b})/${a} = ${ans}.`}
  }
  if(kind===2){
    const a=randInt(rng,2,9), b=randInt(rng,1,8), c=randInt(rng,2,9), d=randInt(rng,1,8), x=(d-b)/(a-c);
    if(Number.isInteger(x) && x>=-9 && x<=9){
      const ans=String(x); const opts=shuffle(rng,[ans,String(x+1),String(-x),String(a-c)]);
      return {type:"single", subtype:"Algebra", stem:`Solve for x: ${a}x + ${b} = ${c}x + ${d}.`, options:opts, answer:[opts.indexOf(ans)], explanation:`Move x-terms together and constants together to get (${a}-${c})x = ${d-b}.`}
    }
  }
  if(kind===3){
    const x=randInt(rng,2,8), y=randInt(rng,2,8), ans=String(x+y), opts=shuffle(rng,[ans,String(x*y),String(x-y),String(x+y+1)]);
    return {type:"single", subtype:"Algebra", stem:`If x - y = ${x-y} and xy = ${x*y}, which of the following could be the value of x + y?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Use (x+y)^2 = (x-y)^2 + 4xy.`}
  }
  const x=randInt(rng,2,10), ans=String(x*x), opts=shuffle(rng,[ans,String(2*x),String(x*x+x),String(x*x-1)]);
  return {type:"single", subtype:"Algebra", stem:`If x is a positive integer and x(x-1) = ${x*(x-1)}, what is x^2?`, options:opts, answer:[opts.indexOf(ans)], explanation:`The equation is satisfied by x = ${x}, so x² = ${ans}.`}
}

function quantGeometry(rng){
  const kind=randInt(rng,1,4);
  if(kind===1){
    const s=randInt(rng,5,14), ans=String(s*s), opts=shuffle(rng,[ans,String(4*s),String(2*s),String(s*s+s)]);
    return {type:"single", subtype:"Geometry", stem:`A square has side length ${s}. What is its area?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Area of a square is side² = ${s}² = ${ans}.`}
  }
  if(kind===2){
    const a=randInt(rng,-8,5), b=randInt(rng,a+4,a+16), ans=((a+b)/2).toFixed(1).replace(/\.0$/,'');
    const opts=shuffle(rng,[ans,String(b-a),String((a+b)),String(a)]);
    return {type:"single", subtype:"Geometry", stem:`The endpoints of a line segment on the number line are ${a} and ${b}. What is the midpoint?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Midpoint = (${a}+${b})/2 = ${ans}.`}
  }
  if(kind===3){
    const l=randInt(rng,6,16), w=randInt(rng,4,14), ans=String(2*(l+w));
    const opts=shuffle(rng,[ans,String(l*w),String(l+w),String(2*l*w)]);
    return {type:"single", subtype:"Geometry", stem:`A rectangle has length ${l} and width ${w}. What is its perimeter?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Perimeter = 2(l+w) = 2(${l}+${w}) = ${ans}.`}
  }
  const r=randInt(rng,2,10), ans=String(2*r), opts=shuffle(rng,[ans,String(r*r),String(3*r),String(2*r*r)]);
  return {type:"single", subtype:"Geometry", stem:`A circle has radius ${r}. What is its diameter?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Diameter = 2r = ${ans}.`}
}

function quantData(rng){
  const values = Array.from({length:5},()=>randInt(rng,3,18)).sort((a,b)=>a-b);
  const kind=randInt(rng,1,4);
  if(kind===1){
    const ans=String(values[2]), opts=shuffle(rng,[ans,String(values[0]),String(values[4]),String(Math.round(values.reduce((a,b)=>a+b)/5))]);
    return {type:"single", subtype:"Data Analysis", stem:`For the data set ${values.join(", ")}, what is the median?`, options:opts, answer:[opts.indexOf(ans)], explanation:`The median of five ordered values is the middle term, ${ans}.`}
  }
  if(kind===2){
    const sum=values.reduce((a,b)=>a+b,0), ans=(sum/5).toFixed(1).replace(/\.0$/,''), opts=shuffle(rng,[ans,String(values[2]),String(sum),String(values[4]-values[0])]);
    return {type:"single", subtype:"Data Analysis", stem:`For the data set ${values.join(", ")}, what is the mean?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Mean = sum / 5 = ${sum}/5 = ${ans}.`}
  }
  if(kind===3){
    const ans=String(values[4]-values[0]), opts=shuffle(rng,[ans,String(values[4]),String(values[0]),String(values[3]-values[1])]);
    return {type:"single", subtype:"Data Analysis", stem:`For the data set ${values.join(", ")}, what is the range?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Range = max - min = ${values[4]} - ${values[0]} = ${ans}.`}
  }
  const a=randInt(rng,10,40), b=randInt(rng,10,40), total=a+b, ans=((a/total*100)).toFixed(1).replace(/\.0$/,'');
  const opts=shuffle(rng,[ans, ((b/total*100)).toFixed(1).replace(/\.0$/,''), String(total), String(a-b)]);
  return {type:"single", subtype:"Data Analysis", stem:`In a survey, ${a} students preferred option A and ${b} preferred option B. What percent preferred option A?`, options:opts, answer:[opts.indexOf(ans)], explanation:`Percent preferring A = ${a}/${total} × 100 = ${ans}%.`}
}

function makeQuant(rng){
  const maker = pick(rng,[quantArithmetic,quantArithmetic,quantAlgebra,quantGeometry,quantData]);
  return maker(rng);
}

function generateMock(id){
  const rng=mulberry32(1000+id*17);
  const sections = [
    {name:"Verbal Section 1", type:"verbal", timeMin:18, questions:[]},
    {name:"Quant Section 1", type:"quant", timeMin:21, questions:[]},
    {name:"Verbal Section 2", type:"verbal", timeMin:23, questions:[]},
    {name:"Quant Section 2", type:"quant", timeMin:26, questions:[]},
    {name:"AWA", type:"awa", timeMin:30, prompt:pick(rng,issuePrompts), argument:pick(rng,argumentPrompts)}
  ];
  const verbalCounts=[12,15], quantCounts=[12,15];
  for(let i=0;i<verbalCounts[0];i++) sections[0].questions.push(pick(rng,[makeSE,makeTC,makeRC])(rng));
  for(let i=0;i<quantCounts[0];i++) sections[1].questions.push(makeQuant(rng));
  for(let i=0;i<verbalCounts[1];i++) sections[2].questions.push(pick(rng,[makeSE,makeTC,makeRC])(rng));
  for(let i=0;i<quantCounts[1];i++) sections[3].questions.push(makeQuant(rng));
  return {
    id,
    title:`GRE Trainer Mock Test ${String(id).padStart(2,"0")}`,
    level:id<=8 ? (id<=3?"Foundation to steady-state":"Score-building") : (id<=18 ? "Exam-level" : "Final sharpening"),
    sections
  };
}

function generateTopicQuiz(topic){
  const seedBase = topic.split("").reduce((a,c)=>a+c.charCodeAt(0),0)+200;
  const rng=mulberry32(seedBase);
  const titleMap = {
    "vocab-1":"Vocabulary Drill 1 · Core Meaning Pairs",
    "vocab-2":"Vocabulary Drill 2 · Context-Based Choice",
    "vocab-3":"Vocabulary Drill 3 · Higher-Precision Words",
    "arith-1":"Quant Drill · Percentages and Ratios",
    "arith-2":"Quant Drill · Averages and Weighted Averages",
    "algebra-1":"Quant Drill · Linear Equations",
    "geometry-1":"Quant Drill · Geometry Basics",
    "data-1":"Quant Drill · Data Analysis Basics"
  };
  const mins = topic.startsWith("vocab") ? 12 : 15;
  const questions=[];
  const count = topic.startsWith("vocab") ? 12 : 15;
  for(let i=0;i<count;i++){
    if(topic.startsWith("vocab")) questions.push(pick(rng,[makeSE,makeTC,makeRC])(rng));
    else if(topic==="arith-1" || topic==="arith-2") questions.push(quantArithmetic(rng));
    else if(topic==="algebra-1") questions.push(quantAlgebra(rng));
    else if(topic==="geometry-1") questions.push(quantGeometry(rng));
    else questions.push(quantData(rng));
  }
  return {id:topic,title:titleMap[topic]||"Topic Quiz", sections:[{name:"Timed Topic Drill", type:"quiz", timeMin:mins, questions}]}
}

function createOptionHTML(q, idx, review=false, chosen){
  const isMulti = q.type==="multi";
  const type = isMulti ? "checkbox" : "radio";
  return `<div class="option-list">` + q.options.map((opt,i)=>{
      const checked = chosen && chosen.includes(i) ? "checked" : "";
      let cls="option";
      if(review){
        if(q.answer.includes(i)) cls+=" correct";
        if(checked && !q.answer.includes(i)) cls+=" wrong";
      }
      return `<label class="${cls}"><input ${review?"disabled":""} type="${type}" name="q-${idx}" value="${i}" ${checked}><span><strong>${letter(i)}.</strong> ${html(opt)}</span></label>`;
    }).join("") + `</div>`;
}
function createGroupedHTML(q, idx, review=false, chosen){
  return q.groups.map((group,gix)=>{
    const selected = Array.isArray(chosen) ? chosen[gix] : undefined;
    return `<div style="margin-top:14px"><div class="small"><strong>Blank ${gix+1}</strong></div><div class="option-list">` + group.map((opt,i)=>{
      let cls="option";
      if(review){
        if(q.answer[gix]===i) cls+=" correct";
        if(selected===i && q.answer[gix]!==i) cls+=" wrong";
      }
      return `<label class="${cls}"><input ${review?"disabled":""} type="radio" name="q-${idx}-g-${gix}" value="${i}" ${selected===i?"checked":""}><span><strong>${letter(i)}.</strong> ${html(opt)}</span></label>`
    }).join("") + "</div></div>";
  }).join("");
}

function renderQuestion(q, idx, chosen, review=false){
  return `<div class="question-card" data-q="${idx}">
    <div class="small"><span class="pill">${html(q.subtype||"Question")}</span></div>
    <h3>Question ${idx+1}</h3>
    ${q.passage ? `<div class="info">${q.passage}</div>` : ""}
    ${q.prompt ? `<p class="small">${html(q.prompt)}</p>` : ""}
    <div class="stem">${html(q.stem||"")}</div>
    ${q.type==="group" ? createGroupedHTML(q, idx, review, chosen) : createOptionHTML(q, idx, review, chosen)}
    ${review ? `<div class="success" style="margin-top:14px"><strong>Explanation:</strong> ${html(q.explanation||"Review the underlying concept.")}</div>` : ""}
  </div>`;
}

function gradeQuestion(q, answer){
  if(q.type==="group"){
    if(!Array.isArray(answer) || answer.length !== q.answer.length) return false;
    return q.answer.every((a,i)=>Number(answer[i])===a);
  }
  const arr = Array.isArray(answer) ? answer.map(Number).sort((a,b)=>a-b) : [];
  const corr = q.answer.slice().sort((a,b)=>a-b);
  return arr.length===corr.length && arr.every((v,i)=>v===corr[i]);
}

function attachQuestionInputs(container, state){
  container.querySelectorAll('.question-card').forEach(card=>{
    const qIdx = Number(card.getAttribute('data-q'));
    card.querySelectorAll('input').forEach(input=>{
      input.addEventListener('change', ()=>{
        const q = state.currentSection.questions[qIdx];
        if(q.type==="group"){
          const ans = [];
          for(let gi=0; gi<q.answer.length; gi++){
            const checked = card.querySelector(`input[name="q-${qIdx}-g-${gi}"]:checked`);
            ans.push(checked ? Number(checked.value) : null);
          }
          state.answers[state.sectionIndex][qIdx] = ans;
        } else {
          const vals = Array.from(card.querySelectorAll(`input[name="q-${qIdx}"]:checked`)).map(el=>Number(el.value));
          state.answers[state.sectionIndex][qIdx] = vals;
        }
        renderQuestionNav(state);
      });
    });
  });
}

function renderQuestionNav(state){
  const qnav = document.getElementById('questionNav');
  if(!qnav) return;
  const total = state.currentSection.questions.length;
  qnav.innerHTML = "";
  for(let i=0;i<total;i++){
    const b = document.createElement('button');
    b.textContent = i+1;
    const ans = state.answers[state.sectionIndex][i];
    if(ans && ((Array.isArray(ans)&&ans.length && ans.some(v=>v!==null)) || typeof ans==="number")) b.classList.add('answered');
    if(i===state.questionIndex) b.classList.add('current');
    b.onclick = ()=>{state.questionIndex=i; renderCurrentSection(state)};
    qnav.appendChild(b);
  }
  const answeredCount = state.answers[state.sectionIndex].filter(a=>a && ((Array.isArray(a) && a.length && a.some(v=>v!==null)) || typeof a==="number")).length;
  const prog = document.querySelector('.progress > span');
  if(prog) prog.style.width = `${100*answeredCount/total}%`;
  const txt = document.getElementById('answeredCount');
  if(txt) txt.textContent = `${answeredCount} / ${total}`;
}

function renderSectionLinks(state){
  const nav = document.getElementById('sectionLinks');
  if(!nav) return;
  nav.innerHTML = "";
  state.test.sections.forEach((s,idx)=>{
    const div=document.createElement('button');
    div.className = 'section-link' + (idx===state.sectionIndex?' active':'');
    div.innerHTML = `<span>${s.name}</span><span class="badge">${s.type==="awa" ? "Essay" : s.questions.length + "Q"}</span>`;
    div.onclick = ()=>{ if(idx<=state.maxUnlocked){ state.sectionIndex = idx; state.questionIndex=0; startSectionIfNeeded(state); renderCurrentSection(state);} };
    nav.appendChild(div);
  });
}

function startSectionIfNeeded(state){
  const s = state.test.sections[state.sectionIndex];
  state.currentSection = s;
  if(!state.sectionStartTimes[state.sectionIndex]){
    state.sectionStartTimes[state.sectionIndex] = Date.now();
    state.remaining[state.sectionIndex] = s.timeMin * 60;
  }
  startTick(state);
}
function startTick(state){
  clearInterval(state.timerHandle);
  const timerEl = document.getElementById('timer');
  function tick(){
    if(state.paused) return;
    let left = state.remaining[state.sectionIndex];
    timerEl.textContent = formatMMSS(left);
    if(left<=0){
      clearInterval(state.timerHandle);
      advanceSection(state, true);
      return;
    }
    state.remaining[state.sectionIndex]--;
  }
  tick();
  state.timerHandle=setInterval(tick,1000);
}

function renderCurrentSection(state){
  renderSectionLinks(state);
  const qt = document.getElementById('quizTitle'); if(qt) qt.textContent = state.test.title;
  document.getElementById('sectionTitle').textContent = state.currentSection.name;
  document.getElementById('sectionMeta').textContent = state.currentSection.type==="awa" ? "Analytical Writing" : `${state.currentSection.questions.length} questions · timed`;
  const holder = document.getElementById('questionHolder');
  const q = state.currentSection;
  if(q.type==="awa"){
    holder.innerHTML = `<div class="question-card awa-box">
      <div class="info"><strong>Issue Task</strong><br>${html(q.prompt)}</div>
      <div class="warn"><strong>Argument Task</strong><br>${html(q.argument)}</div>
      <label><strong>Your response notes / draft</strong></label>
      <textarea placeholder="Write your outline or full response here. This is not auto-graded; use it as timed writing practice."></textarea>
      <div class="question-tools"><button class="btn-secondary" id="finishEssay">Finish Test</button></div>
    </div>`;
    document.getElementById('questionNav').innerHTML="";
    document.getElementById('answeredCount').textContent = "Essay";
    const prog = document.querySelector('.progress > span'); if(prog) prog.style.width = "100%";
    document.getElementById('finishEssay').onclick = ()=> finishTest(state);
    return;
  }
  holder.innerHTML = renderQuestion(q.questions[state.questionIndex], state.questionIndex, state.answers[state.sectionIndex][state.questionIndex], false);
  attachQuestionInputs(holder, state);
  renderQuestionNav(state);
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  prev.disabled = state.questionIndex===0;
  next.textContent = state.questionIndex===q.questions.length-1 ? (state.sectionIndex===state.test.sections.length-2 ? "Go to AWA" : "Next Section") : "Next Question";
  prev.onclick = ()=>{if(state.questionIndex>0){state.questionIndex--; renderCurrentSection(state)}}
  next.onclick = ()=>{
    if(state.questionIndex<q.questions.length-1){state.questionIndex++; renderCurrentSection(state)}
    else advanceSection(state,false)
  };
}
function advanceSection(state, auto=false){
  clearInterval(state.timerHandle);
  state.maxUnlocked = Math.max(state.maxUnlocked, state.sectionIndex+1);
  if(state.sectionIndex < state.test.sections.length-1){
    state.sectionIndex++;
    state.questionIndex = 0;
    startSectionIfNeeded(state);
    renderCurrentSection(state);
    const msg = document.getElementById('autoMsg');
    msg.textContent = auto ? "Time expired. The test has advanced to the next section." : "";
  } else {
    finishTest(state);
  }
}
function finishTest(state){
  clearInterval(state.timerHandle);
  const sections = state.test.sections.filter(s=>s.type!=="awa");
  let verbalCorrect=0, verbalTotal=0, quantCorrect=0, quantTotal=0, genericCorrect=0, genericTotal=0;
  let review = [];
  sections.forEach((s, si)=>{
    s.questions.forEach((q, qi)=>{
      const ans = state.answers[si][qi];
      const ok = gradeQuestion(q, ans);
      genericTotal++; if(ok) genericCorrect++;
      if(s.type==="verbal" || (s.type==="quiz" && /Vocabulary|Verbal/i.test(state.test.title))){ verbalTotal++; if(ok) verbalCorrect++; }
      else { quantTotal++; if(ok) quantCorrect++; }
      if(!ok){
        review.push({section:s.name, qIndex:qi, question:q, answer:ans});
      }
    });
  });
  const hasSplitScores = verbalTotal>0 && quantTotal>0;
  const vScore = verbalTotal ? scaledScore(verbalCorrect, verbalTotal) : null;
  const qScore = quantTotal ? scaledScore(quantCorrect, quantTotal) : null;
  const total = hasSplitScores ? (vScore + qScore) : null;
  const percentile = total ? Math.min(99, Math.max(50, Math.round(50 + (total-260)*49/80))) : null;
  document.getElementById('quizApp').classList.add('hidden');
  const reviewEl = document.getElementById('reviewApp');
  reviewEl.classList.remove('hidden');
  reviewEl.innerHTML = `
    <div class="score-card">
      <div class="kicker">Score card</div>
      <h2 style="margin:10px 0 6px">${html(state.test.title)} · Final Result</h2>
      <p style="color:#d9e3fb;margin-top:0">${hasSplitScores ? "Use this as a directional GRE-style score estimate for practice. Review quality matters more than one raw score snapshot." : "Use this result to isolate topic-level mistakes, then revisit the linked concept page and re-attempt the drill."}</p>
      <div class="score-grid">
        ${hasSplitScores ? `
        <div class="score-tile"><strong>${total}</strong><span>Total (estimated)</span></div>
        <div class="score-tile"><strong>${qScore}</strong><span>Quant</span></div>
        <div class="score-tile"><strong>${vScore}</strong><span>Verbal</span></div>
        <div class="score-tile"><strong>${percentile}%</strong><span>Approx percentile</span></div>
        ` : `
        <div class="score-tile"><strong>${genericCorrect}/${genericTotal}</strong><span>Correct</span></div>
        <div class="score-tile"><strong>${Math.round(100*genericCorrect/genericTotal)}%</strong><span>Accuracy</span></div>
        <div class="score-tile"><strong>${review.length}</strong><span>Need review</span></div>
        <div class="score-tile"><strong>${state.test.sections[0].timeMin} min</strong><span>Drill format</span></div>
        `}
      </div>
    </div>
    ${hasSplitScores ? `
    <div class="section">
      <div class="grid-3">
        <div class="card"><h3>Verbal performance</h3><p><strong>${verbalCorrect}/${verbalTotal}</strong> correct</p><p class="small">Estimated scaled score: ${vScore}</p></div>
        <div class="card"><h3>Quant performance</h3><p><strong>${quantCorrect}/${quantTotal}</strong> correct</p><p class="small">Estimated scaled score: ${qScore}</p></div>
        <div class="card"><h3>Review priority</h3><p>${review.length ? "Study every miss and classify it as concept gap, speed loss, or careless error." : "Excellent run. Re-attempt with stricter timing and error-log reflection."}</p></div>
      </div>
    </div>` : `
    <div class="section">
      <div class="grid-3">
        <div class="card"><h3>Accuracy summary</h3><p><strong>${genericCorrect}/${genericTotal}</strong> correct</p><p class="small">Target 80%+ before moving on.</p></div>
        <div class="card"><h3>Review priority</h3><p>${review.length ? "Rework every miss until the explanation feels obvious." : "Strong topic control. Move to the next drill or a full mock."}</p></div>
        <div class="card"><h3>Recommended next step</h3><p>${/Vocabulary|Verbal/i.test(state.test.title) ? "Return to the vocabulary page and launch the next verbal drill." : "Return to the quant page and attempt the next timed topic drill."}</p></div>
      </div>
    </div>`}
    <div class="section-tight">
      <h2>Wrong answers and explanations</h2>
      ${review.length ? review.map((item,ix)=>`<div class="review-item"><div class="small"><span class="pill">${html(item.section)}</span></div>${renderQuestion(item.question, ix, item.answer, true)}</div>`).join("") : `<div class="success">Perfect score on graded sections. ${hasSplitScores ? "Use the AWA prompt for writing practice and attempt a harder mock next." : "Advance to a harder topic drill or a full mock."}</div>`}
    </div>`;
  window.scrollTo({top:0, behavior:"smooth"});
}

function initTestPlayer(kind){
  const root = document.getElementById('quizApp');
  if(!root) return;
  const params = new URLSearchParams(location.search);
  let test;
  if(kind==="mock"){
    const id = Number(params.get('mock') || root.getAttribute('data-mock') || 1);
    test = generateMock(id);
  } else {
    const topic = params.get('topic') || root.getAttribute('data-topic') || "vocab-1";
    test = generateTopicQuiz(topic);
  }
  const state = {
    test,
    sectionIndex:0,
    questionIndex:0,
    answers:test.sections.map(s=>s.type==="awa" ? [] : Array(s.questions.length).fill(null)),
    remaining:test.sections.map(s=>s.timeMin*60),
    sectionStartTimes:Array(test.sections.length).fill(null),
    timerHandle:null,
    currentSection:test.sections[0],
    maxUnlocked:0,
    paused:false
  };
  document.getElementById('startBtn').onclick = ()=>{
    document.getElementById('introCard').classList.add('hidden');
    document.getElementById('testShell').classList.remove('hidden');
    startSectionIfNeeded(state);
    renderCurrentSection(state);
  };
}

function mountFooter(){
  document.querySelectorAll('[data-site-footer]').forEach(el=>{
    el.innerHTML = `<div class="container"><strong>Feedback / Suggestions</strong><br>${SITE.owner} · <a href="mailto:${SITE.email}">${SITE.email}</a><br>Last updated: ${SITE.updated}</div>`;
  });
}
function mountHeader(){
  document.querySelectorAll('[data-site-header]').forEach(el=>{
    el.innerHTML = `<div class="container nav"><div class="brand"><strong><a href="${el.getAttribute('data-home')||'../index.html'}" style="color:inherit;text-decoration:none">GRE Trainer</a></strong><small>Professional GRE coaching for STEM students</small></div><nav class="nav-links"><a href="${el.getAttribute('data-home')||'../index.html'}">Home</a><a href="${el.getAttribute('data-prefix')||''}pages/8-week-plan.html">8-Week</a><a href="${el.getAttribute('data-prefix')||''}pages/12-week-plan.html">12-Week</a><a href="${el.getAttribute('data-prefix')||''}pages/vocabulary.html">Vocabulary</a><a href="${el.getAttribute('data-prefix')||''}pages/arithmetic-formulas.html">Quant</a><a href="${el.getAttribute('data-prefix')||''}pages/score-targets.html">Targets</a><a href="${el.getAttribute('data-prefix')||''}pages/mocks.html">Mocks</a></nav></div>`;
  });
}
window.GRETrainer = {generateMock, generateTopicQuiz};

document.addEventListener('DOMContentLoaded', ()=>{
  mountHeader();
  mountFooter();
  if(document.body.dataset.page==="mock-player") initTestPlayer("mock");
  if(document.body.dataset.page==="topic-player") initTestPlayer("topic");
});
})();

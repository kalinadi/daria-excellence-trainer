/* ============ stage B question types ============
   Loaded after the main script's generators and before start-up. Adds:
   sentence  – sentence completion (1-2 blanks)          [official: השלמת משפטים]
   numshape  – missing number inside a divided shape      [official: מה המספר החסר בצורה]
   analogy   – choose the pair with the same relation     [official: מה הקשר בין המילים]
   wordprob  – groups, change and two-step multiplication
   shapeseries – black-and-white dial series, like the official samples
   Every question carries q.raw, which the escape rooms use to build a hands-on version of it. */

/* text ('_' = blank) | right words | wrong word sets | level | why */
const SENT=[
 ['בחוץ יורד גשם, ולכן נועה לקחה איתה _.',['מטרייה'],[['משקפי שמש'],['כובע ים'],['מאוורר']],1,'מטרייה שומרת עלינו מהגשם.'],
 ['הדג שוחה _, והציפור עפה _.',['בים','בשמיים'],[['בשמיים','בים'],['בחול','בים'],['בעץ','במים']],1,'דגים שוחים בים, וציפורים עפות בשמיים.'],
 ['לפני השינה מאיה _ שיניים, ואז _ למיטה.',['מצחצחת','נכנסת'],[['מצחצחת','יוצאת'],['נכנסת','מצחצחת'],['סופרת','בורחת']],1,'קודם מצחצחים שיניים, ואז נכנסים למיטה.'],
 ['הצב הולך _, והארנב רץ _.',['לאט','מהר'],[['מהר','לאט'],['לאט','לאט'],['גבוה','נמוך']],1,'צב הוא איטי, וארנב הוא מהיר.'],
 ['התיק של יואב כבד, _ יש בו הרבה ספרים.',['כי'],[['אבל'],['ולכן'],['או']],2,'הספרים הם הסיבה שהתיק כבד. לפני סיבה אומרים "כי".'],
 ['סבתא אפתה עוגה, _ היא שכחה לשים בה סוכר.',['אבל'],[['כי'],['כדי'],['או']],2,'קרה כאן משהו לא צפוי, ולכן אומרים "אבל".'],
 ['רצינו לצאת לשחק, _ ירד גשם, _ נשארנו בבית.',['אבל','ולכן'],[['כי','אבל'],['ולכן','כי'],['או','כדי']],2,'הגשם הפריע לתוכנית: "אבל". בגללו נשארנו בבית: "ולכן".'],
 ['בקיץ לובשים בגדים _, ובחורף לובשים בגדים _.',['קצרים','חמים'],[['חמים','קצרים'],['רטובים','קרים'],['ארוכים','דקים']],2,'בקיץ חם, ולכן לובשים קצר. בחורף קר, ולכן לובשים חם.'],
 ['קודם _ את הביצים, ורק אחר כך _ את העוגה.',['שוברים','אופים'],[['אופים','שוברים'],['אוכלים','שוברים'],['שוברים','קונים']],2,'צריך לשבור את הביצים לפני שאופים.'],
 ['_ שהיה כבר מאוחר, אימא הסכימה לקרוא עוד _.',['למרות','סיפור'],[['בגלל','סיפור'],['למרות','כרית'],['כדי','מיטה']],3,'מאוחר, ובכל זאת אימא הסכימה. לכן אומרים "למרות".'],
 ['גם עומר _ תמר אוהבים פיצה, אבל _ תמר אוהבת זיתים.',['וגם','רק'],[['או','גם'],['רק','וגם'],['וגם','אין']],3,'את הפיצה אוהבים שניהם, ואת הזיתים אוהבת תמר לבדה.'],
 ['אם _ מוקדם, _ לראות את הזריחה.',['נקום','נספיק'],[['נקום','נאחר'],['נישן','נשכח'],['נאחר','נספיק']],3,'הזריחה היא מוקדם בבוקר, ומי שקם מוקדם מספיק לראות אותה.'],
 ['אתמול _ בים, ומחר _ במוזיאון.',['היינו','נהיה'],[['נהיה','היינו'],['היינו','היינו'],['נהיה','נהיה']],3,'אתמול כבר עבר: "היינו". מחר עוד לא הגיע: "נהיה".'],
 ['שירה שמה את הגלידה _ כדי שהיא לא _.',['במקפיא','תימס'],[['במגירה','תימס'],['במקפיא','תישבר'],['בשמש','תקפא']],3,'במקפיא קר מאוד, ולכן הגלידה לא נמסה שם.'],
 ['אם לא _, _ את האוטובוס.',['נמהר','נפספס'],[['נמהר','נתפוס'],['נאחר','נפספס'],['נחכה','נשיר']],3,'מי שלא ממהר עלול לפספס את האוטובוס.'],
 ['המפתח _ למנעול, ולכן הדלת לא _.',['לא מתאים','נפתחה'],[['מתאים','נפתחה'],['לא מתאים','נסגרה'],['מתאים','נצבעה']],4,'רק מפתח שמתאים למנעול פותח את הדלת.'],
 ['ככל שמטפסים _ יותר על ההר, כך נעשה _ יותר.',['גבוה','קר'],[['גבוה','חם'],['נמוך','קר'],['מהר','גבוה']],4,'למעלה על ההר קר יותר מאשר למטה.'],
 ['_ הצליח לפתור את החידה, _ המורה גילתה את התשובה.',['אף ילד לא','ולכן'],[['כל ילד','או'],['אף ילד לא','למרות'],['רק ילד אחד','לפני']],4,'אף אחד לא פתר, וזו הסיבה שהמורה גילתה את התשובה.'],
 ['הנמלה קטנה, _ היא יכולה לסחוב דברים _ ממנה.',['אבל','כבדים'],[['כי','קטנים'],['ולכן','כבדים'],['אבל','קלים']],4,'זה מפתיע שמישהי קטנה סוחבת דברים כבדים, ולכן אומרים "אבל".'],
 ['בכל פעם שהכלב _, הוא _ בזנב.',['שמח','מכשכש'],[['עצוב','מכשכש'],['שמח','נובח'],['ישן','רץ']],4,'כלב שמח מכשכש בזנב.'],
 ['לפני _ השמש, כבר _ לראש ההר.',['ששקעה','הגענו'],[['שתשקע','הגענו'],['ששקעה','נגיע'],['שתזרח','היינו']],5,'שני הדברים כבר קרו, ולכן שניהם בזמן עבר.'],
 ['דנה _ מרוני, אבל _ מאחותה הגדולה.',['גבוהה','נמוכה'],[['גבוהה','גבוהה'],['נמוכה','נמוכה'],['שמחה','נמוכה']],5,'המילה "אבל" מספרת שיש כאן הפך: גבוהה מרוני, ונמוכה מאחותה.'],
 ['מי ש_ לאט ובזהירות עושה פחות _.',['עובד','טעויות'],[['ממהר','טעויות'],['עובד','הפסקות'],['רץ','זהירות']],5,'כשעובדים לאט ובזהירות יש פחות טעויות.'],
 ['הסרט היה כל כך _, עד ש_ באמצע.',['משעמם','נרדמנו'],[['משעמם','צחקנו'],['מצחיק','נרדמנו'],['קצר','נרדמנו']],5,'סרט משעמם יכול להרדים.']
];
/* pair | same-relation pair | wrong pairs | level | why */
const ANPAIR=[
 [['חם','קר'],['רטוב','יבש'],[['חם','שמש'],['גבוה','גדול'],['קר','קרח']],2,'חם הפוך מקר, ורטוב הפוך מיבש.'],
 [['גשם','מטרייה'],['שמש','כובע'],[['ענן','גשם'],['חורף','קיץ'],['כובע','ראש']],2,'מטרייה שומרת מהגשם, וכובע שומר מהשמש.'],
 [['דבורה','דבש'],['פרה','חלב'],[['דבורה','פרח'],['חלב','לבן'],['כוורת','דבורה']],2,'הדבורה נותנת דבש, והפרה נותנת חלב.'],
 [['נהג','אוטובוס'],['טייס','מטוס'],[['מטוס','שמיים'],['נוסע','אוטובוס'],['גלגל','מכונית']],2,'נהג נוהג באוטובוס, וטייס מטיס מטוס.'],
 [['גור','כלב'],['אפרוח','תרנגולת'],[['כלב','חתול'],['ביצה','קן'],['פרה','חלב']],3,'גור הוא תינוק של כלב, ואפרוח הוא תינוק של תרנגולת.'],
 [['רעב','לאכול'],['עייף','לישון'],[['לישון','מיטה'],['שמח','עצוב'],['מים','לשתות']],3,'כשרעבים רוצים לאכול, וכשעייפים רוצים לישון.'],
 [['קמח','לחם'],['חלב','גבינה'],[['לחם','פרוסה'],['גבינה','צהובה'],['עוגה','מסיבה']],3,'מקמח מכינים לחם, ומחלב מכינים גבינה.'],
 [['אופה','לחם'],['נגר','שולחן'],[['לחם','חמאה'],['רופא','חולה'],['שולחן','כיסא']],3,'אופה מכין לחם, ונגר בונה שולחן.'],
 [['עלה','עץ'],['אצבע','יד'],[['נעל','רגל'],['שמש','יום'],['כפפה','יד']],4,'עלה הוא חלק מעץ, ואצבע היא חלק מיד.'],
 [['ספר','דפים'],['רכבת','קרונות'],[['רכבת','תחנה'],['מחברת','תיק'],['נהג','אוטובוס']],4,'ספר בנוי מדפים, ורכבת בנויה מקרונות.'],
 [['מפתח','דלת'],['סיסמה','מחשב'],[['דלת','חדר'],['מחשב','מקלדת'],['חלון','וילון']],4,'מפתח פותח דלת, וסיסמה פותחת מחשב.'],
 [['מכחול','צייר'],['מסור','נגר'],[['צבע','קיר'],['חולה','רופא'],['ספר','ספרייה']],5,'צייר עובד עם מכחול, ונגר עובד עם מסור.'],
 [['שעון','זמן'],['מאזניים','משקל'],[['שעון','יד'],['משקל','כבד'],['סרגל','עיפרון']],5,'שעון מודד זמן, ומאזניים מודדים משקל.'],
 [['טיפה','ים'],['גרגיר חול','מדבר'],[['ים','דג'],['מדבר','גמל'],['מים','כוס']],5,'הרבה טיפות יחד הן ים, והרבה גרגירי חול יחד הם מדבר.']
];
function finishRaw(q,list,ans,type){const idx=shuffle(list.map((_,i)=>i));q.optType=type;q.opts=idx.map(i=>list[i]);q.ans=idx.indexOf(ans);return q}

GEN.sentence=L=>{
  const x=SENT[pickBank('sentence',SENT,3,L)],n=x[1].length;
  const parts=x[0].split('_');
  const show=w=>w.join(' … ');
  const q={skill:'sentence',sub:n>1?'two':'one',prompt:n>1?'אילו מילים מתאימות למשפט?':'איזו מילה מתאימה למשפט?',lead:'קראו את המשפט והשלימו את החסר:',promptAfter:true,
    stim:`<div class="passage">${parts.map(esc).join('<span class="blank"></span>')}</div>`,speak:x[0].replace(/_/g,' משהו '),explain:x[4],
    raw:{t:'sentence',parts,right:x[1],sets:shuffle([x[1],...x[2]])}};
  return finishRaw(q,[x[1],...x[2]].map(w=>({html:esc(show(w)),text:show(w)})),0,'text');
};
const genAnalogyOne=GEN.analogy;
GEN.anpair=L=>{
  const x=ANPAIR[pickBank('anpair',ANPAIR,3,L)],f=p=>p.join(' – ');
  const q={skill:'analogy',sub:'pair',prompt:'באיזה זוג יש אותו קשר בדיוק?',lead:'חשבו מה הקשר בין שתי המילים:',promptAfter:true,
    stim:`<div class="words"><span class="word">${esc(x[0][0])}</span><span>–</span><span class="word">${esc(x[0][1])}</span></div>`,speak:`${x[0][0]}, ${x[0][1]}.`,explain:x[4],
    raw:{t:'pair',a:x[0],right:x[1],sets:shuffle([x[1],...x[2]])}};
  return finishRaw(q,[x[1],...x[2]].map(p=>({html:esc(f(p)),text:f(p)})),0,'text');
};
GEN.analogy=L=>L>=2&&Math.random()<.55?GEN.anpair(L):genAnalogyOne(L);

/* ---- number in a shape. Triangle: three corners and the middle. Circle: top half and bottom half. ---- */
const TRI={ // rule: middle from corners (a=top, b=left, c=right)
  sum:{f:(a,b,c)=>a+b+c,x:'מחברים את שלוש הפינות ומקבלים את המספר שבאמצע.'},
  less:{f:(a,b,c)=>b+c-a,x:'מחברים את שתי הפינות למטה, ומורידים את הפינה שלמעלה.'},
  mulp:{f:(a,b,c)=>b*c+a,x:'כופלים את שתי הפינות למטה, ומוסיפים את הפינה שלמעלה.'}};
const TRI_ALL=[(a,b,c)=>a+b+c,(a,b,c)=>b+c-a,(a,b,c)=>a+b-c,(a,b,c)=>a+c-b,(a,b,c)=>b*c+a,(a,b,c)=>a*b+c,(a,b,c)=>a*c+b,(a,b,c)=>b*c-a,(a,b,c)=>a*b-c,(a,b,c)=>a*c-b,(a,b,c)=>a*b*c,(a,b,c)=>b*c,(a,b,c)=>a*b,(a,b,c)=>a*c,(a,b,c)=>b+c,(a,b,c)=>a+b,(a,b,c)=>a+c];
function triSVG(v,m){const T=(x,y,s,w)=>s===null?`<g><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#cc561f" stroke-width="2.5" stroke-dasharray="4 3"/><text x="${x}" y="${y+6}" class="nq">?</text></g>`:`<text x="${x}" y="${y+6}" ${w?'class="nm"':''}>${s}</text>`;
  return `<svg viewBox="0 0 120 108" class="nshape" aria-hidden="true"><path d="M60 5 L115 102 L5 102Z" fill="#fff" stroke="#20223a" stroke-width="3" stroke-linejoin="round"/><path d="M41 39 H79 M31 102 L46 73 M89 102 L74 73" fill="none" stroke="#20223a" stroke-width="2"/><circle cx="60" cy="67" r="19" fill="#ffe9a8" stroke="#20223a" stroke-width="2"/>${T(60,29,v[0])}${T(25,91,v[1])}${T(95,91,v[2])}${T(60,67,m,1)}</svg>`}
function pairSVG(a,b){const T=(y,s)=>s===null?`<text x="50" y="${y}" class="nq">?</text>`:`<text x="50" y="${y}">${s}</text>`;
  return `<svg viewBox="0 0 100 100" class="nshape" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#20223a" stroke-width="3"/><path d="M4 50 A46 46 0 0 1 96 50Z" fill="#cfe6ff" stroke="#20223a" stroke-width="2"/>${T(36,a)}${T(78,b)}</svg>`}
GEN.numshape=L=>{
  let svg,ans,ex,sub,dis;
  if(L<=2||L===4||L===5){
    const kind=L<=2?'sum':L===4?'less':'mulp',R=TRI[kind],hide=L===2?rnd(0,2):-1;sub=kind+(hide>=0?'Miss':'');
    const gen=()=>{for(;;){const v=kind==='mulp'?[rnd(1,5),rnd(2,5),rnd(2,5)]:kind==='less'?[rnd(1,6),rnd(3,10),rnd(3,10)]:L===1?[rnd(1,5),rnd(1,5),rnd(1,5)]:[rnd(2,8),rnd(2,8),rnd(2,8)];
      const m=R.f(...v);if(m>0&&new Set(v).size===3)return [v,m]}};
    for(let k=0;k<400;k++){
      const E=[gen(),gen()],Q=gen();
      const fit=TRI_ALL.filter(f=>E.every(([v,m])=>f(...v)===m));
      // no other simple rule that fits the two solved shapes may give a different answer
      let ok;
      if(hide<0)ok=new Set(fit.map(f=>f(...Q[0]))).size===1;
      else ok=fit.length===1;
      if(!ok)continue;
      const v=Q[0].slice(),m=Q[1];if(hide>=0){ans=v[hide];v[hide]=null}else ans=m;
      svg=[...E.map(([a,b])=>triSVG(a,b)),triSVG(v,hide>=0?m:null)];
      dis=hide>=0?[ans+1,ans-1,m-ans,ans+2]:[ans+1,ans-1,ans+2,Q[0][0]+Q[0][1]];break}
    ex=R.x+(hide>=0?` כאן צריך לחשוב הפוך: מה חסר כדי להגיע ל-${dis[2]+ans}?`:'');
  }else{
    const mul=Math.random()<.6,k=mul?pick([2,3]):rnd(3,8);sub=mul?'times':'plus';
    const xs=sample([2,3,4,5,6,7,8,9],3),f=x=>mul?x*k:x+k,back=Math.random()<.4;
    svg=xs.map((x,i)=>i<2?pairSVG(x,f(x)):back?pairSVG(null,f(x)):pairSVG(x,null));ans=back?xs[2]:f(xs[2]);
    ex=mul?`המספר למטה גדול פי ${k} מהמספר למעלה.`:`למטה יש תמיד ${k} יותר מלמעלה.`;dis=[ans+1,ans-1,ans+k,ans+2];
  }
  const q={skill:'numshape',sub,prompt:'איזה מספר חסר בצורה האחרונה?',lead:'בכל הצורות יש אותו חוק:',stim:`<div class="nrow">${svg.join('')}</div>`,speak:'בכל הצורות יש אותו חוק. איזה מספר חסר בצורה האחרונה?',explain:ex,raw:{t:'num',svg,ans}};
  return finishText(q,ans,shuffle(numDis(ans,dis)));
};

/* ---- word problems like the official samples ---- */
const genWord=GEN.wordprob;
GEN.wordprob2=L=>{
  let text,ans,dis,ex,sub;const [P]=namesWithChild(1),nm=P[0],f=P[1]!=='m';
  // every level mixes operations; the last two kinds are not repeated
  const kinds={1:['times','twostep','groups'],2:['times','twostep','groups','more'],3:['times','share','groups','more','twostep'],4:['twomul','change','times','share'],5:['twomul','twomul','change','share']}[L]||['times'];
  const last=(state.seen.wpKinds=state.seen.wpKinds||[]),free=kinds.filter(k=>!last.includes(k)),kind=pick(free.length?free:kinds);
  last.push(kind);if(last.length>2)last.shift();
  if(kind==='times'){const a=rnd(2,L<2?4:L<4?6:9),b=rnd(2,L<2?5:L<4?6:8);sub='times';const it=pick([['סלים','סל','תפוחים'],['צנצנות','צנצנת','עוגיות'],['שקיות','שקית','גולות'],['קופסאות','קופסה','צבעים']]);
    text=`בחדר יש ${a} ${it[0]}. בכל ${it[1]} יש ${b} ${it[2]}. כמה ${it[2]} יש ביחד?`;ans=a*b;dis=[a+b,a*b+b,a*b-a,a*b+1];ex=`${a} פעמים ${b} שווה ${ans}.`}
  else if(kind==='share'){const a=rnd(2,L<4?5:8),b=rnd(2,L<4?6:9);sub='share';const it=pick(['סוכריות','מדבקות','בלונים']);
    text=`${nm} ${f?'חילקה':'חילק'} ${a*b} ${it} שווה בשווה בין ${a} ילדים. כמה ${it} קיבל כל ילד?`;ans=b;dis=[a*b-a,b+1,b-1,a*b+a];ex=`${a} פעמים ${b} שווה ${a*b}, ולכן כל ילד קיבל ${b}.`}
  else if(kind==='twostep'){const a=rnd(L<2?6:12,L<2?12:30),b=rnd(2,5),c=rnd(2,L<2?5:9);sub='twostep';
    text=`בצנצנת היו ${a} עוגיות. פוצי אכל ${b}, ואחר כך הוסיפו עוד ${c}. כמה עוגיות יש עכשיו בצנצנת?`;ans=a-b+c;dis=[a-b,a+b+c,a+c,ans+1];ex=`${a} פחות ${b} שווה ${a-b}. ועוד ${c} שווה ${ans}.`}
  else if(kind==='more'){const a=rnd(6,18),d=rnd(3,9);sub='compare2';
    text=`במדף אחד יש ${a} ספרים. במדף השני יש ${d} ספרים יותר. כמה ספרים יש בשני המדפים ביחד?`;ans=2*a+d;dis=[a+d,2*a,ans+1,2*a+2*d];ex=`במדף השני יש ${a}+${d}=${a+d} ספרים. ביחד: ${a}+${a+d}=${ans}.`}
  else if(kind==='groups'){const b=rnd(2,5),a=rnd(3,L<2?5:8);sub='groups';const it=pick([['כדורי גלידה','כדורים','ילדים','אכל'],['עוגיות','עוגיות','ילדים','אכל'],['בלונים','בלונים','ילדים','קיבל']]);
    text=`כל ילד ${it[3]} ${b} ${it[0]}. ביחד היו ${a*b} ${it[1]}. כמה ילדים היו?`;ans=a;dis=[a*b-b,a+1,a-1,a*b+b];ex=`${b} כפול ${a} שווה ${a*b}, ולכן היו ${a} ילדים.`}
  else if(kind==='change'){const p=rnd(3,8),n=rnd(2,5),bill=50;sub='change';
    text=`כרטיס עולה ${p} שקלים. ${nm} ${f?'קנתה':'קנה'} ${n} כרטיסים ו${f?'שילמה':'שילם'} ב-50 שקלים. כמה עודף ${f?'קיבלה':'קיבל'}?`;ans=bill-p*n;dis=[p*n,bill-p,ans+10,ans-1];ex=`${n} כפול ${p} שווה ${p*n}. 50 פחות ${p*n} שווה ${ans}.`}
  else{const a=rnd(2,4),b=rnd(2,5),c=L>=5?rnd(3,5):rnd(2,3);sub='twomul';const it=pick([['מדפים','קופסאות','כפתורים','מדף','קופסה'],['שולחנות','צלחות','עוגיות','שולחן','צלחת']]);
    text=`בחדר יש ${a} ${it[0]}. על כל ${it[3]} יש ${b} ${it[1]}, ובכל ${it[4]} יש ${c} ${it[2]}. כמה ${it[2]} יש בסך הכול?`;ans=a*b*c;dis=[a+b+c,a*b,b*c,a*b+c];ex=`${a} כפול ${b} שווה ${a*b} ${it[1]}. ${a*b} כפול ${c} שווה ${ans} ${it[2]}.`}
  const q={skill:'wordprob',sub,prompt:'בחרו את התשובה הנכונה.',lead:'קראו את הבעיה ופתרו אותה:',promptAfter:true,stim:`<div class="passage">${esc(text)}</div>`,speak:text,explain:ex,raw:{t:'word',text,ans}};
  return finishText(q,ans,shuffle(numDis(ans,dis)));
};
GEN.wordprob=L=>L>=3&&Math.random()<.5?GEN.wordprob2(L):genWord(L);

/* ---- black-and-white dials: 8 slices, some filled. Read left to right, as in the official samples. ---- */
function dialSVG(fill,cls='fig',extra=''){
  const s=[];for(let i=0;i<8;i++){const a=(i*45-90)*Math.PI/180,b=((i+1)*45-90)*Math.PI/180,p=t=>`${(50+42*Math.cos(t)).toFixed(1)} ${(50+42*Math.sin(t)).toFixed(1)}`;
    if(fill.includes(i))s.push(`<path d="M50 50 L${p(a)} A42 42 0 0 1 ${p(b)}Z" fill="#20223a" stroke="#20223a" stroke-width="1"/>`)}
  return `<svg viewBox="0 0 100 100" class="${cls}" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#20223a" stroke-width="3.5"/>${s.join('')}${extra}</svg>`}
const turn=(fl,k)=>fl.map(i=>(((i+k)%8)+8)%8).sort((a,b)=>a-b);
GEN.dial=L=>{
  const start=rnd(0,7);let base,st,ex,sub;
  if(L<=2){base=[0,1];st=[0,2,4,6,8];ex='החלק הכהה זז רבע סיבוב בכל פעם, עם כיוון השעון.';sub='bwQuarter'}
  else if(L===3){const back=Math.random()<.5;base=pick([[0],[0,1,2]]);st=[0,1,2,3,4].map(x=>back?-x:x);ex=`החלק הכהה זז משבצת אחת בכל פעם, ${back?'נגד':'עם'} כיוון השעון.`;sub='bwStep'}
  else if(L===4){base=pick([[0,1],[0,1,2]]);st=[0,3,6,9,12];ex='החלק הכהה קופץ שלוש משבצות בכל פעם, עם כיוון השעון.';sub='bwJump'}
  else{base=[0,1];st=[0,1,3,6,10];ex='הקפיצה גדלה: משבצת אחת, אחר כך שתיים, אחר כך שלוש, ואז ארבע.';sub='bwGrow'}
  const seq=st.map(k=>turn(base,start+k)),ans=seq[4],key=f=>f.join();
  const wrong=[];shuffle([1,2,3,4,5,6,7]).forEach(k=>{const w=turn(ans,k);if(key(w)!==key(ans)&&!wrong.some(x=>key(x)===key(w)))wrong.push(w)});
  const q={skill:'shapeseries',sub,prompt:'מה הצורה הבאה?',lead:'מתחילים משמאל, מהחץ:',speak:'הצורות משתנות לפי חוק. מה הצורה הבאה?',explain:ex,
    stim:`<div class="seq ltr"><span class="sep">▶</span>${seq.slice(0,4).map(f=>`<div class="cell">${dialSVG(f)}</div>`).join('')}<div class="cell q">?</div></div>`,
    raw:{t:'dial',seq:seq.slice(0,4),base:turn(base,start),ans}};
  return finishRaw(q,[ans,...wrong.slice(0,3)].map(f=>({html:dialSVG(f),text:''})),0,'fig');
};
const genShapes=GEN.shapeseries;
GEN.shapeseries=L=>Math.random()<.5?GEN.dial(L):genShapes(L);

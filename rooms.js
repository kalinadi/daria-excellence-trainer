/* ============ escape rooms (v3) ============
   Putzi the dragon urgently needs something behind a locked door. Every object in the room hides a hands-on puzzle
   (built from the same generators as the map questions). Each solved object gives a numbered key, and the keys give the door code.
   To add a room: add an entry to ROOMS. Puzzles: 'sentence' | 'anpair' | 'numshape' | 'dial' | 'wordprob2' | 'matrix'. */
const INK='#2b2350';
const KEYC=[['#ff6b57','אדום'],['#3f8cff','כחול'],['#ffc933','צהוב'],['#38b56b','ירוק'],['#b06cf0','סגול']];
/* pool: which puzzles may appear. first: [how many puzzles, door] on the first visit; later visits pick 3-5 puzzles and a door at random.
   Doors: key = put the keys in by clues · order / sort / sums = number codes · card = fix the magnetic card and swipe it.
   act: what the pressure makes Putzi do, besides the green cloud. */
const ROOMS=[
 {id:'lemon',name:'שלושה דליי לימונדה',wall:'#ffd166',wall2:'#ffc23d',floor:'#d9734e',door:'#4a7de0',need:'pee',cap:3,first:[3,'order'],act:'drip',
  pool:['sentence','dial','wordprob2','numshape','anpair'],
  intro:'הצילו! שתיתי שלושה דליי לימונדה, ואני חייב להיכנס לשירותים! והדלת נעולה!',
  mid:['יש! רק לא לדבר איתי על מפלים.','עוד אחד! הברכיים שלי נקשרו בקשר.','מהר, אני כבר רוקד!','מי פתח פה ברז?'],
  bad:['אוי! כמעט ברחה לי טיפה!','לא זה! עוד ניסיון, אני מחזיק חזק!','אמאל\'ה, מישהו פתח ברז?'],
  end:'אאאההה... איזו הקלה. הצלת אותי!'},
 {id:'sneeze',name:'העיטוש של האש',wall:'#9ad9c8',wall2:'#82cbb8',floor:'#5b6fb5',door:'#e2574c',need:'sneeze',cap:4,first:[4,'sort'],act:'spark',
  pool:['anpair','numshape','dial','wordprob2','sentence'],
  intro:'אפ... אפ... אני עומד להתעטש אש! חייבים לצאת לחצר, לפני שאשרוף את הווילון!',
  mid:['יש! אל תזיזו שום נוצה.','עוד אחד! יוצא לי עשן מהאוזניים.','מהר! האף שלי מדגדג נורא.','זהירות, אני חם מאוד!'],
  bad:['אפ... אפ... לא, עוד לא!','לא זה! יצא לי ניצוץ קטן.','אוי, חרכתי לעצמי את הגבות.'],
  end:'אפצ\'ייי! סליחה על הענן. עכשיו נעים לי!'},
 {id:'itch',name:'הגירוד הנורא',wall:'#f6a5c0',wall2:'#ef90b0',floor:'#6d4aa3',door:'#2fa06a',need:'itch',cap:5,first:[4,'card'],act:'spin',
  pool:['sentence','numshape','wordprob2','matrix','anpair'],
  intro:'מגרד לי! בדיוק באמצע הגב, איפה שהיד לא מגיעה! מאחורי הדלת יש מברשת ענקית!',
  mid:['יש! ניסיתי כבר להתחכך בחתול. החתול כועס עליי.','עוד אחד! אולי תגרדו לי בינתיים?','כמעט! עכשיו מגרד לי גם בזנב.','מהר, אני מתפתל כמו ספגטי!'],
  bad:['לא זה! עכשיו מגרד לי גם באוזן!','אוי, הגירוד עבר לזנב!','עוד ניסיון! אני מתפתל כמו ספגטי.'],
  end:'כן, שם! קצת שמאלה... אאאה, תענוג!'},
 {id:'beans',name:'שבע קערות שעועית',wall:'#ffb27a',wall2:'#ffa262',floor:'#7a5a3c',door:'#7b4fc9',need:'air',cap:5,first:[5,'sums'],act:'fart',
  pool:['wordprob2','sentence','dial','anpair','numshape','matrix'],
  intro:'אכלתי שבע קערות שעועית, והבטן שלי מנגנת תזמורת! חייבים לצאת למרפסת, לפני שיקרה אסון!',
  mid:['אופס. זה היה הכיסא, לא אני.','עוד אחד! לא להדליק נר בבקשה.','מהר! הבטן שלי עושה בלוּם בלוּם.','מישהו כאן צריך לפתוח חלון.'],
  bad:['לא זה! ועכשיו הריח גרוע יותר.','אוי, הבטן! עוד ניסיון!','סליחה... זה מהלחץ.'],
  end:'וואו. כל השכונה שמעה את זה. עכשיו אני קל כמו נוצה!'},
 {id:'ice',name:'הגלידה הנמסה',wall:'#a9c8ff',wall2:'#95b9f7',floor:'#3d8f8a',door:'#ff7fa8',need:'ice',cap:5,first:[5,'key'],act:'melt',
  pool:['numshape','anpair','wordprob2','matrix','dial','sentence'],
  intro:'הגלידה שלי נמסה! עשרה כדורים! חייבים להגיע למקפיא, לפני שאצטרך לשתות אותה מהרצפה!',
  mid:['יש! כדור התות כבר על הזנב שלי.','עוד אחד! אני מלקק הכי מהר שאני יכול.','מהר! השוקולד מטפטף לי על הרגל.','מי הדליק פה תנור?'],
  bad:['לא זה! ועוד כדור נפל.','אוי, זה דביק! עוד ניסיון!','אני מלקק ומלקק, וזה לא עוזר!'],
  end:'ברררר! הצלת את הגלידה! עכשיו קר לי בשיניים.'}
];
const FLOORS=8;
const HATS={roll:'גליל נייר טואלט',bucket:'דלי לימונדה',crown:'כתר',wizard:'כובע קוסמים',shades:'משקפי שמש',prop:'כובע מסתובב',egg:'ביצת עין',flower:'עציץ',cone:'גביע גלידה',chef:'כובע שף'};

/* ============ drawing ============ */
const S=(d,f,w=4,x='')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const EL=(x,y,a,b,f,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w?`stroke="${INK}" stroke-width="${w}"`:''}/>`;
function hatSVG(h){
  return {
    roll:`<g transform="translate(100 24)">${S('M-24 -20 V12 Q0 22 24 12 V-20','#fff')}${EL(0,-20,24,9,'#fff')}${EL(0,-20,8,3.5,'#d9b38c',3)}${S('M24 -8 Q40 2 36 34 Q32 38 26 34 Q28 14 24 10','#fff',3)}</g>`,
    bucket:`<g transform="translate(100 28)">${S('M-30 14 L-22 -26 H22 L30 14Z','#9fb4c9')}${EL(0,14,31,8,'#c6d5e3')}${S('M-6 -26 q4 -14 16 -8 q-2 12 -12 10','#ffe14d',3)}</g>`,
    crown:`<g transform="translate(100 34)">${S('M-32 6 L-36 -28 L-16 -12 L0 -36 L16 -12 L36 -28 L32 6Z','#ffd23d')}${EL(0,-6,5,5,'#ff6b57',2)}${EL(-18,-3,4,4,'#3f8cff',2)}${EL(18,-3,4,4,'#3f8cff',2)}</g>`,
    wizard:`<g transform="translate(100 38)">${S('M-28 0 Q-6 -30 8 -62 Q16 -50 14 -40 Q20 -16 30 0Z','#6a4bd0')}${EL(0,2,46,9,'#7d5ee6')}<path d="M2 -28 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#ffd23d"/></g>`,
    shades:`<g transform="translate(100 74)">${S('M-44 -12 H-4 V2 Q-10 16 -24 16 Q-40 16 -44 0Z','#20223a')}${S('M44 -12 H4 V2 Q10 16 24 16 Q40 16 44 0Z','#20223a')}<path d="M-36 -5 l10 0 M14 -5 l10 0" stroke="#7fb2ff" stroke-width="4" stroke-linecap="round"/></g>`,
    prop:`<g transform="translate(100 38)">${S('M-34 4 Q-34 -26 0 -26 Q34 -26 34 4Z','#ff6b57')}${S('M-12 4 Q-12 -20 0 -26 Q12 -20 12 4Z','#ffd23d',3)}${S('M0 -26 V-36','none',4)}<g class="spin">${EL(-14,-38,14,5,'#3f8cff',3)}${EL(14,-38,14,5,'#38b56b',3)}</g></g>`,
    egg:`<g transform="translate(100 34)">${S('M-40 4 Q-46 -14 -24 -16 Q-14 -32 6 -24 Q30 -32 36 -12 Q48 0 34 8 Q10 16 -10 10 Q-30 16 -40 4Z','#fff')}${EL(-2,-10,14,11,'#ffc933',3)}</g>`,
    flower:`<g transform="translate(100 32)">${S('M-20 -14 H20 L14 10 H-14Z','#d9734e')}${S('M0 -14 V-40','none',4)}<g fill="#ff7fa8" stroke="${INK}" stroke-width="2.5"><circle cx="-10" cy="-44" r="8"/><circle cx="10" cy="-44" r="8"/><circle cx="0" cy="-54" r="8"/><circle cx="0" cy="-35" r="8"/></g><circle cx="0" cy="-44" r="6" fill="#ffd23d" stroke="${INK}" stroke-width="2.5"/></g>`,
    cone:`<g transform="translate(100 30)">${EL(0,6,30,16,'#ff9fc4')}${S('M-22 0 L4 -58 L22 0Z','#e8b97f')}<path d="M-12 -18 L14 -8 M-4 -36 L12 -30 M14 -22 L-2 0" stroke="#a4673f" stroke-width="3"/></g>`,
    chef:`<g transform="translate(100 34)">${S('M-26 4 V-14 Q-46 -22 -34 -40 Q-22 -52 -10 -44 Q0 -58 12 -44 Q28 -52 36 -36 Q44 -20 26 -14 V4Z','#fff')}<path d="M-26 -6 H26" stroke="${INK}" stroke-width="3"/></g>`
  }[h]||'';
}
/* mood: urgent | oops | happy | relief ; need changes what the hands do */
function dragonSVG({mood='happy',need='',hat='',cls=''}={}){
  const B='#57c98c',B2='#3fae74',C='#fff0c4',O='#ff8a4c';
  const eye=(x)=>mood==='happy'?`<path d="M${x-11} 76 q11 -16 22 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    :mood==='relief'?`<path d="M${x-11} 72 q11 12 22 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    :mood==='oops'?`<path d="${x<100?`M${x-10} 62 l18 10 l-18 10`:`M${x+10} 62 l-18 10 l18 10`}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
    :`${EL(x,72,14,17,'#fff')}${EL(x+(x<100?3:-3),76,5,6,INK,0)}`;
  const brows=mood==='urgent'?`<path d="M58 52 l20 -8 M142 52 l-20 -8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`:'';
  const mouth=mood==='urgent'?`<path d="M80 116 q5 -8 10 0 t10 0 t10 0 t10 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`
    :mood==='oops'?EL(100,117,9,8,'#a3334a'):S('M82 110 Q100 132 118 110Z','#a3334a')+`<path d="M92 119 q8 -5 16 0" stroke="#ff9fb0" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  const cross=need==='pee'&&(mood==='urgent'||mood==='oops');
  const legs=cross?S('M78 190 Q86 206 120 216 Q124 224 112 224 L92 222 Q68 212 64 194Z',B)+S('M122 190 Q114 206 80 216 Q76 224 88 224 L108 222 Q132 212 136 194Z',B)
    :S('M66 188 V212 Q60 224 74 224 H92 V194Z',B)+S('M134 188 V212 Q140 224 126 224 H108 V194Z',B);
  const act=mood==='urgent'||mood==='oops';
  const arms=act&&need==='pee'?S('M56 150 Q48 182 88 190 L96 178 Q72 172 72 152Z',B)+S('M144 150 Q152 182 112 190 L104 178 Q128 172 128 152Z',B)
    :act&&need==='sneeze'?S('M56 150 Q40 172 56 186 L68 178 Q62 168 72 156Z',B)+S('M142 154 Q150 128 116 104 L106 114 Q128 130 126 150Z',B)
    :act&&need==='air'?S('M56 148 Q42 176 84 176 L88 162 Q66 162 72 150Z',B)+S('M144 148 Q158 176 116 176 L112 162 Q134 162 128 150Z',B)
    :act&&need==='ice'?S('M56 150 Q48 178 78 182 L84 170 Q68 166 72 152Z',B)+S('M142 146 Q178 146 176 116 L162 114 Q160 130 130 134Z',B)+`<g transform="translate(169 100)">${S('M-14 4 H14 L2 38Z','#e8b97f',3)}${EL(-7,-4,12,11,'#ff9fc4',3)}${EL(9,-4,12,11,'#8a5a3c',3)}${EL(0,-19,12,11,'#fff',3)}<path class="sweat" d="M-14 6 q-5 9 0 11 q5 -2 0 -11Z" fill="#ff9fc4" stroke="${INK}" stroke-width="2"/></g>`
    :act&&need==='itch'?S('M58 146 Q26 138 36 108 L48 112 Q46 126 70 132Z',B)+S('M142 146 Q174 160 158 182 L148 174 Q152 164 130 160Z',B)
    :S('M60 144 Q34 132 28 112 L42 106 Q50 122 72 134Z',B)+S('M140 144 Q166 132 172 112 L158 106 Q150 122 128 134Z',B);
  const sweat=act?`<g class="sweat"><path d="M34 50 q-9 13 0 17 q9 -4 0 -17Z M168 42 q-9 13 0 17 q9 -4 0 -17Z" fill="#7fc8ff" stroke="${INK}" stroke-width="2.5"/></g>`:'';
  const smoke=need==='sneeze'&&act?`<g class="puff" fill="#fff" stroke="${INK}" stroke-width="2.5"><circle cx="152" cy="98" r="7"/><circle cx="164" cy="88" r="5"/></g>`:'';
  return `<svg viewBox="-6 -30 212 262" class="dragon ${cls} m-${mood} n-${need}" aria-hidden="true"><g class="dbody">
    ${S('M136 196 Q190 208 188 160 L198 158 L184 138 L170 160 L178 162 Q176 188 140 178Z',B)}
    ${S('M52 142 Q14 120 16 84 Q34 98 46 96 Q48 116 64 126Z',O)}${S('M148 142 Q186 120 184 84 Q166 98 154 96 Q152 116 136 126Z',O)}
    ${legs}${EL(100,162,48,44,B)}${EL(100,168,31,32,C,3)}
    <path d="M74 158 h52 M72 172 h56 M78 186 h44" stroke="#e9cf8f" stroke-width="3" stroke-linecap="round"/>
    ${S('M58 44 Q44 26 50 8 Q66 16 74 34Z','#fff6df')}${S('M142 44 Q156 26 150 8 Q134 16 126 34Z','#fff6df')}
    ${hat&&hat!=='shades'?'':S('M84 32 L90 12 L100 26 L110 12 L116 32Z',O)}
    ${EL(100,78,58,50,B)}${EL(100,108,40,25,'#8fe0b4',3)}
    <ellipse cx="86" cy="98" rx="4" ry="5" fill="${INK}"/><ellipse cx="114" cy="98" rx="4" ry="5" fill="${INK}"/>
    ${EL(52,94,9,6,'#ff9fb0',0)}${EL(148,94,9,6,'#ff9fb0',0)}
    ${eye(74)}${eye(126)}${brows}${mouth}${arms}${sweat}${smoke}${hatSVG(hat)}</g></svg>`;
}
/* objects sit in a 110x110 box */
const OBJ={
  note:s=>s?`${S('M14 12 H92 V98 H14Z','#fffdf2')}<path d="M26 32 H80 M26 48 H80 M26 64 H80 M26 80 H60" stroke="#8d86b5" stroke-width="5" stroke-linecap="round"/>${S('M44 4 h20 v16 h-20z','#ffd23d',3)}`
    :`${S('M14 12 H92 V44 L78 52 L64 42 L50 54 L34 44 L14 52Z','#fffdf2')}<g transform="rotate(7 55 80)">${S('M16 66 L34 58 L50 68 L64 56 L78 66 L94 58 V102 H16Z','#fffdf2')}</g><path d="M26 30 H80 M30 84 H56" stroke="#8d86b5" stroke-width="5" stroke-linecap="round"/><circle cx="53" cy="14" r="7" fill="#ff6b57" stroke="${INK}" stroke-width="3"/>`,
  wheel:s=>`${S('M10 10 H100 V100 H10Z','#7c6fd1')}${EL(55,55,34,34,'#fff')}<path d="M55 55 L55 21 A34 34 0 0 1 ${s?'89 55Z':'79 31Z'}" fill="${INK}"/><circle cx="55" cy="55" r="7" fill="#ffd23d" stroke="${INK}" stroke-width="3"/><circle cx="20" cy="20" r="4" fill="#fff"/><circle cx="90" cy="20" r="4" fill="#fff"/><circle cx="20" cy="90" r="4" fill="#fff"/><circle cx="90" cy="90" r="4" fill="#fff"/>`,
  safe:s=>s?`${S('M12 14 H98 V96 H12Z','#54607a')}${S('M20 22 H90 V88 H20Z','#1e2438',3)}${S('M98 14 L116 24 V104 L98 96Z','#8fa0bd',3)}<path d="M44 74 h24 M50 62 h12" stroke="#ffd23d" stroke-width="8" stroke-linecap="round"/>`
    :`${S('M12 14 H98 V96 H12Z','#8fa0bd')}${S('M22 24 H88 V86 H22Z','#a9b8d1',3)}${S('M55 36 L72 66 H38Z','#ffe9a8',3)}<text x="55" y="62" text-anchor="middle" font-size="18" font-weight="700" fill="${INK}" font-family="Fredoka">?</text><path d="M20 96 v8 M90 96 v8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
  shelf:s=>`${S('M4 92 H106 V102 H4Z','#a4673f')}${S('M12 34 H28 V92 H12Z','#ff6b57',3)}${S('M28 24 H44 V92 H28Z','#3f8cff',3)}${s?S('M44 30 H60 V92 H44Z','#ffc933',3)+S('M60 40 H76 V92 H60Z','#38b56b',3):`<g transform="rotate(14 70 92)">${S('M56 32 H72 V92 H56Z','#ffc933',3)}</g>`}${S('M84 60 H104 L100 92 H88Z','#c98bff',3)}`,
  boxes:s=>`${S('M10 56 H58 V102 H10Z','#d9a066')}${S('M58 56 H104 V102 H58Z','#c98a4e')}${s?S('M34 12 H80 V56 H34Z','#e8b97f')+`<path d="M34 12 l-12 -10 M80 12 l12 -10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="8" r="6" fill="#ff6b57"/><circle cx="64" cy="6" r="6" fill="#3f8cff"/>`:S('M34 12 H80 V56 H34Z','#e8b97f')+`<path d="M57 12 V56" stroke="#fff3d6" stroke-width="8"/>`}<path d="M34 56 V102 M81 56 V102" stroke="#fff3d6" stroke-width="8"/><path d="M10 56 H104" stroke="${INK}" stroke-width="4"/>`,
  jar:s=>`${S('M24 26 H86 V96 Q86 102 80 102 H30 Q24 102 24 96Z','#d8f1ff')}${S(s?'M58 2 L104 12 L100 28 L54 18Z':'M18 10 H92 V28 H18Z','#ff6b57')}<g fill="#c98a4e" stroke="${INK}" stroke-width="3"><circle cx="42" cy="86" r="11"/><circle cx="66" cy="88" r="11"/><circle cx="54" cy="68" r="11"/>${s?'':'<circle cx="72" cy="60" r="11"/><circle cx="38" cy="50" r="11"/>'}</g>`,
  quilt:s=>`${S('M6 6 H104 V104 H6Z','#a4673f')}${[0,1,2,3].map(i=>{const x=16+i%2*40,y=16+(i>>1)*40;return i===3&&!s?`<rect x="${x}" y="${y}" width="38" height="38" fill="#1e2438"/>`:`<rect x="${x}" y="${y}" width="38" height="38" fill="${['#ffd23d','#3f8cff','#ff7fa8','#38b56b'][i]}"/><circle cx="${x+19}" cy="${y+19}" r="${8+i*2}" fill="#fff"/>`}).join('')}<path d="M55 16 V94 M16 55 H94" stroke="${INK}" stroke-width="3"/>`,
  tile:s=>{const c=['#ffd23d','#fff','#3f8cff','#fff','#ff6b57','#fff','#3f8cff','#fff','#ffd23d'];return c.map((k,i)=>{const x=10+i%3*31,y=10+Math.floor(i/3)*31;return i===8&&!s?`<rect x="${x}" y="${y}" width="29" height="29" fill="#1e2438" stroke="${INK}" stroke-width="3"/>`:`<rect x="${x}" y="${y}" width="29" height="29" fill="${k}" stroke="${INK}" stroke-width="3"/>`}).join('')}
};
const OBJN={note:'פתק קרוע',wheel:'מנעול גלגל',safe:'כספת',shelf:'מדף ספרים',boxes:'ארגזים',tile:'רצפה חסרה',jar:'צנצנת עוגיות',quilt:'תמונה חסרה'};
/* six places, objects are drawn at 90% */
const SPOT={A:[14,52],B:[277,52],E:[14,176],F:[277,176],C:[8,306],D:[283,306]};
const OBJOF={sentence:['note'],anpair:['shelf'],numshape:['safe'],dial:['wheel'],wordprob2:['boxes','jar'],matrix:['tile','quilt']};
const FLOOR_OBJ=['boxes','jar','tile'];
function behind(need){return need==='pee'?`<rect x="138" y="82" width="114" height="222" fill="#dff3ff"/><path d="M138 262 H252 V304 H138Z" fill="#a9cfe6"/>${S('M176 150 H214 V200 H176Z','#fff',3)}${S('M168 204 H222 Q222 238 204 246 V268 H186 V246 Q168 238 168 204Z','#fff',3)}${EL(195,204,28,8,'#cfe8f7',3)}<circle cx="206" cy="162" r="4" fill="#ffd23d" stroke="${INK}" stroke-width="2"/>`
  :need==='sneeze'?`<rect x="138" y="82" width="114" height="222" fill="#a9e1ff"/><path d="M138 230 Q170 210 200 226 T252 220 V304 H138Z" fill="#7ccf6a"/><circle cx="222" cy="116" r="18" fill="#ffd23d"/>${EL(170,128,18,9,'#fff',0)}`
  :need==='air'?`<rect x="138" y="82" width="114" height="222" fill="#8fd3ff"/>${EL(168,120,20,9,'#fff',0)}${EL(224,146,16,7,'#fff',0)}<path d="M138 214 h20 v-22 h22 v30 h20 v-44 h24 v36 h28 V304 H138Z" fill="#6f86c9"/><path d="M138 244 H252 M150 244 V304 M168 244 V304 M186 244 V304 M204 244 V304 M222 244 V304 M240 244 V304" stroke="${INK}" stroke-width="5"/>`
  :need==='ice'?`<rect x="138" y="82" width="114" height="222" fill="#dff6ff"/><path d="M138 82 H252 V96 l-10 22 -10 -22 -12 32 -12 -32 -14 20 -12 -20 -12 36 -12 -36 -10 18 -10 -18Z" fill="#a9defa"/>${S('M150 176 H240 V186 H150Z','#8fc7e6',3)}${S('M150 238 H240 V248 H150Z','#8fc7e6',3)}${S('M160 150 H188 V176 H160Z','#ff9fc4',3)}${S('M200 206 H232 V238 H200Z','#ffd23d',3)}`
  :`<rect x="138" y="82" width="114" height="222" fill="#ffe7c2"/><path d="M138 266 H252 V304 H138Z" fill="#d9a066"/>${S('M186 120 H204 V270 H186Z','#a4673f',3)}${S('M164 110 H226 V150 H164Z','#ff8a4c',3)}<path d="M170 152 v14 M180 152 v14 M190 152 v14 M200 152 v14 M210 152 v14 M220 152 v14" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`}
function signSVG(need){return need==='pee'?`<path d="M187 40 h16 v12 h-16z M184 54 h22 q0 12 -8 15 v5 h-8 v-5 q-6 -3 -6 -15z" fill="${INK}"/>`:need==='sneeze'?`<path d="M195 38 l5 10 11 2 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -2z" fill="${INK}"/>`:need==='air'?`<path d="M178 48 h22 q7 0 7 -6 M178 56 h32 M178 64 h20 q8 0 8 5" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`:need==='ice'?`<path d="M195 36 V70 M180 44 L210 62 M210 44 L180 62" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`:`<path d="M178 46 h34 v9 h-34z M181 57 v9 M188 57 v9 M195 57 v9 M202 57 v9 M209 57 v9" fill="${INK}" stroke="${INK}" stroke-width="4"/>`}
function sceneSVG(R,room){
const n=R.objs.length,gap=n>4?22:28,px=i=>195+(i-(n-1)/2)*gap,cd=R.lock.kind==='card';
  return `<svg viewBox="0 0 390 520" class="scene" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect x="-300" y="304" width="990" height="216" fill="${room.floor}"/><path d="M-300 304 H690" stroke="${INK}" stroke-width="5"/><path d="M60 306 L-60 520 M330 306 L450 520 M150 306 L110 520 M240 306 L280 520 M0 390 H390" stroke="#0002" stroke-width="4"/>
    ${S('M128 72 H262 V306 H128Z','#fff6df',5)}${behind(room.need)}
    <g id="leaf">${S('M138 82 H252 V304 H138Z',room.door,4)}${S('M152 98 H238 V176 H152Z','#0000',3)}<path d="M152 246 H238" stroke="${INK}" stroke-width="0"/>
      ${R.lock.kind==='key'?'':S('M162 108 H228 V166 H162Z','#1e2438',3)+(cd?`<path d="M172 137 H218" stroke="#ff6b57" stroke-width="7" stroke-linecap="round"/><circle cx="195" cy="120" r="5" fill="#ff6b57"/>`:[0,1,2,3,4,5].map(k=>`<rect x="${171+k%3*17}" y="${117+(k>2?20:0)}" width="13" height="14" rx="3" fill="#7dffb0"/>`).join(''))}
      ${R.objs.map((o,i)=>`<g class="sock" id="sock-${i}">${cd?`<rect x="${px(i)-gap/2+1}" y="196" width="${gap-2}" height="32" fill="${R.solved[i]?KEYC[i][0]:'#0004'}" stroke="${INK}" stroke-width="3"/>`:`<circle cx="${px(i)}" cy="212" r="${n>4?10:12.5}" fill="${R.solved[i]?KEYC[i][0]:'#0004'}" stroke="${INK}" stroke-width="3"/>${R.solved[i]&&R.lock.kind!=='key'?`<text x="${px(i)}" y="217.5" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="${i===2?INK:'#fff'}">${R.digits[i]}</text>`:R.lock.kind==='key'?`<path d="M${px(i)} 208 v8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`:''}`}</g>`).join('')}
      ${EL(240,256,6,6,'#ffd23d',3)}</g>
    ${S('M168 30 H222 V76 H168Z','#fff',4)}${signSVG(room.need)}
    ${R.objs.map(([o,,sp],i)=>`<g class="obj ${R.solved[i]?'got':''}" transform="translate(${SPOT[sp][0]} ${SPOT[sp][1]}) scale(.9)"><g class="oin">${OBJ[o](R.solved[i])}</g></g>`).join('')}
  </svg>`;
}

/* ============ sounds ============ */
function noise(dur,f0,f1,vol=.12,q=1){
  if(!state.settings.sound)return;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const n=ac.sampleRate*dur,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const s=ac.createBufferSource();s.buffer=b;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.Q.value=q;const t=ac.currentTime;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+dur);
    const gn=ac.createGain();gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+.06);gn.gain.setValueAtTime(vol,t+dur*.8);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(fl).connect(gn).connect(ac.destination);s.start(t)}catch(e){}
}
const snd={oops:()=>tone([330,262,208],.16,'sawtooth',.11,.05),key:()=>tone([784,988,1319],.12,'triangle',.08),turn:()=>tone([300],.04,'square',0,.04),door:()=>tone([196,247,294,392],.2,'triangle',.12)};

/* ============ room state ============ */
let R=null;                       // the room being played (also saved in state.rooms.live, so closing the app doesn't lose it)
const roomOf=r=>ROOMS[r.i];
const roomDone=i=>!!state.rooms.done[ROOMS[i].id];
const roomOpen=i=>i<ROOMS.length&&(i===0||roomDone(i-1));
/* which puzzles, where, and which door */
function planRoom(room){
  const seen=state.rooms.done[room.id],n=seen?pick([3,3,4,4,5]):room.first[0];
  let kinds=sample(room.pool,Math.min(n,room.pool.length));
  while(kinds.length<n)kinds.push(pick(room.pool));
  const wall=shuffle(['A','B','E','F']),fl=shuffle(['C','D']);
  const objs=shuffle(kinds).map(k=>{const o=pick(OBJOF[k]),ground=FLOOR_OBJ.includes(o)&&fl.length;return [o,k,ground?fl.pop():null]});
  objs.forEach(o=>{if(!o[2])o[2]=wall.pop()||fl.pop()});
  let door=room.first[1];
  if(seen){const all=['key','order','sort','sums','card'].filter(d=>d!==state.rooms.lastDoor);door=pick(all)}
  if(door==='sums'&&n<3)door='order';
  return {objs,door};
}
function startRoom(i){
  const room=ROOMS[i];let live=state.rooms.live;
  if(live&&!live.objs)live=state.rooms.live=null;   // saved by an earlier version
  if(live&&live.i===i){R=live;R.shown=Date.now();ev('rback',room.id)}
  else{
    if(live)ev('rdrop',ROOMS[live.i].id,live.solved.filter(Boolean).length);
    const {objs,door}=planRoom(room);
    const qs=objs.map(([,k])=>{const sk={anpair:'analogy',dial:'shapeseries',wordprob2:'wordprob'}[k]||k;
      let L=clamp(Math.min(levelFor(sk,true),room.cap),1,5);if(k==='anpair')L=Math.max(2,L);
      const q=GEN[k](L);q.level=L;return q});
    const digits=sample([1,2,3,4,5,6,7,8,9],objs.length);state.rooms.lastDoor=door;
    R={i,objs,t0:Date.now(),shown:Date.now(),sec:0,qs,digits,solved:objs.map(()=>false),tries:objs.map(()=>0),hints:0,first:0,door:0,lock:makeLock(door,digits),say:shuffle(room.mid)};
    ev('rstart',room.id,objs.length,door);
  }
  saveRoom();renderRoom(true);
}
const HEB=['','','שני','שלושה','ארבעה','חמישה'],HEBF=['','','שתי','שלוש','ארבע','חמש'];
function needLine(){const n=R.objs.length,k=R.lock.kind;return k==='key'?`צריך ${HEB[n]} מפתחות!`:k==='card'?`הכרטיס של הדלת נקרע! צריך ${HEBF[n]} חתיכות!`:`צריך קוד! מחפשים ${HEBF[n]} ספרות!`}
function readyLine(){const k=R.lock.kind;return k==='key'?'יש את כל המפתחות! לדלת!':k==='card'?'יש את כל החתיכות! לדלת!':'יש את כל הספרות! לדלת!'}
function leftLine(n){const k=R.lock.kind;return n===1?(k==='key'?'נעול! חסר עוד מפתח אחד.':k==='card'?'נעול! חסרה עוד חתיכה אחת.':'נעול! חסרה עוד ספרה אחת.'):`נעול! חסרים עוד ${n} דברים.`}
function saveRoom(){state.rooms.live=R;save()}
function roomShift(ms){if(R)R.shown+=ms;if(P1)P1.t0+=ms}
function clockRoom(){if(R){R.sec+=Math.min(600,(Date.now()-R.shown)/1000);R.shown=Date.now()}}

/* the door: how the keys turn into a code */
function makeLock(kind,dg){
  const n=dg.length,idx=dg.map((_,i)=>i);
  if(kind==='card')  {let o;do o=shuffle(idx);while(o.some((x,i)=>x===i)&&n>2);return {kind,code:idx,mix:o,ask:'לחצו על שתי חתיכות כדי להחליף ביניהן, עד שהציור שלם:'}}
  if(kind==='key'){ // clues that leave exactly one order
    const o=shuffle(idx),nm=i=>'ה'+KEYC[i][1],pos=i=>o.indexOf(i),perms=[];
    (function go(a,rest){if(!rest.length)return perms.push(a);rest.forEach((x,k)=>go([...a,x],rest.filter((_,j)=>j!==k)))})([],idx);
    const C=[];
    idx.forEach(a=>idx.forEach(b=>{if(a===b)return;if(pos(a)<pos(b))C.push([`${nm(a)} נכנס לפני ${nm(b)}.`,p=>p.indexOf(a)<p.indexOf(b),1]);if(pos(b)-pos(a)===1)C.push([`${nm(b)} נכנס מיד אחרי ${nm(a)}.`,p=>p.indexOf(b)-p.indexOf(a)===1,2])}));
    C.push([`${nm(o[0])} נכנס ראשון.`,p=>p[0]===o[0],2],[`${nm(o[n-1])} נכנס אחרון.`,p=>p[n-1]===o[n-1],2]);
    let left=perms,use=[];
    while(left.length>1){const best=shuffle(C.filter(c=>!use.includes(c))).map(c=>[c,left.filter(c[1]).length]).filter(x=>x[1]<left.length);
      best.sort((a,b)=>a[1]-b[1]);const c=best[Math.min(best.length-1,Math.random()<.5?0:1)][0];use.push(c);left=left.filter(c[1])}
    for(const c of use.slice()){const t=use.filter(x=>x!==c);if(perms.filter(p=>t.every(x=>x[1](p))).length===1)use=t}
    return {kind,code:o,clues:use.map(c=>c[0]),ask:'באיזה סדר מכניסים את המפתחות?'}}
  if(kind==='order'){const o=shuffle(idx);return {kind,show:o.map(i=>({c:[i]})),code:o.map(i=>dg[i]),ask:'הקישו את המספרים לפי הצבעים שעל הדלת:'}}
  if(kind==='sort'){const up=Math.random()<.5,s=dg.slice().sort((a,b)=>up?a-b:b-a);return {kind,up,show:s.map(()=>({c:[]})),code:s,ask:up?'הקישו את המספרים מהקטן לגדול:':'הקישו את המספרים מהגדול לקטן:'}}
  // sums: each code digit combines two keys and stays between 0 and 9
  for(let t=0;t<300;t++){const s=[];const o=shuffle(idx);for(let k=0;k<3;k++){const a=o[k],b=o[(k+1)%n];if(dg[a]+dg[b]<=9)s.push([a,b,'+',dg[a]+dg[b]]);else{const[x,y]=dg[a]>dg[b]?[a,b]:[b,a];s.push([x,y,'−',dg[x]-dg[y]])}}
    if(s.length===3)return {kind:'sums',show:s.map(([a,b,op])=>({c:[a,b],op})),code:s.map(x=>x[3]),ask:'שלושה תרגילים. כל שורה היא ספרה אחת בקוד:'}}
}
const keyDot=(i,big)=>`<b class="kdot ${big?'big':''}" style="background:${KEYC[i][0]};color:${i===2?INK:'#fff'}" aria-label="${KEYC[i][1]} ${R.digits[i]}">${R.digits[i]}</b>`;
const colDot=i=>`<b class="kdot" style="background:${KEYC[i][0]}" aria-label="${KEYC[i][1]}"></b>`;

/* ============ room screen ============ */
function renderRoom(intro){
  const room=roomOf(R),k=R.solved.filter(Boolean).length,all=k===R.objs.length;
  document.body.dataset.world='room';
  $('#s-room').innerHTML=`<div class="room" style="--floor:${room.floor};--wall:${room.wall};--wall2:${room.wall2}">
    <div class="rtop"><button class="ibtn" id="r-quit" aria-label="יציאה">✕</button><div class="rname">${esc(room.name)}</div><button class="ibtn saybtn" id="r-say" aria-label="הקראה">🔊</button></div>
    <div class="stage">${sceneSVG(R,room)}
      <div class="hot">${R.objs.map(([o,,sp],i)=>`<button class="hs ${R.solved[i]?'got':'todo'}" data-i="${i}" style="left:${SPOT[sp][0]/3.9}%;top:${SPOT[sp][1]/5.2}%" aria-label="${OBJN[o]}${R.solved[i]?', נפתר':''}">${R.solved[i]?'':'<i>?</i>'}</button>`).join('')}
        <button class="hs doorhs ${all?'todo':''}" data-i="door" aria-label="הדלת">${all?'<i>!</i>':''}</button></div>
      <button class="hs poke" data-i="poke" aria-label="לגעת בפוצי"></button>
      <div class="putzi" id="putzi">${dragonSVG({mood:'urgent',need:room.need,hat:state.rooms.hat})}</div></div>
    <div class="say" id="rsay"><b>פוצי</b><span>${esc(all?readyLine():!k?room.intro+' '+needLine():R.say[(k-1)%R.say.length])}</span></div></div>`;
  show('room');nikudify($('#rsay span'));
  const lines=()=>$('#rsay span').textContent;
  $('#r-say').onclick=()=>toggleSpeak(lines());
  $('#r-quit').onclick=()=>{clockRoom();ev('rquit',room.id,k);saveRoom();R=null;sfx.tap();homeView='doors';renderHome()};
  document.querySelectorAll('#s-room .hs').forEach(b=>b.onclick=()=>{
    const i=b.dataset.i;
    if(i==='poke')return pressure(true);
    if(i==='door')return all?openDoor():(snd.oops(),talk(leftLine(R.objs.length-k)));
    if(R.solved[+i])return sfx.tap(),talk('כאן כבר מצאנו. מחפשים במקום אחר!');
    sfx.tap();openPuzzle(+i)});
  clearTimeout(pressT);pressT=setTimeout(pressLoop,5000);
}
/* ============ what the pressure does to Putzi ============ */
let pressT=0,pokes=0;
const calmUI=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const CLOUD_SVG=c=>`<svg viewBox="0 0 120 90" aria-hidden="true"><g fill="${c}" stroke="${INK}" stroke-width="3"><circle cx="34" cy="52" r="22"/><circle cx="62" cy="36" r="25"/><circle cx="90" cy="54" r="20"/><circle cx="60" cy="62" r="22"/></g><g fill="${c}"><circle cx="38" cy="52" r="19"/><circle cx="62" cy="40" r="21"/><circle cx="86" cy="54" r="17"/></g><path d="M44 46 q6 -8 12 0 t12 0 M52 62 q6 -8 12 0 t12 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".45"/></svg>`;
function fartSound(big){
  if(!state.settings.sound)return;
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const t=ac.currentTime,d=big?1.7:.35+Math.random()*.45,o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),gn=ac.createGain(),b=big?62:80+Math.random()*50;
    o.type='sawtooth';o.frequency.setValueAtTime(b*1.25,t);o.frequency.linearRampToValueAtTime(b*.7,t+d);l.type='square';l.frequency.setValueAtTime(26,t);l.frequency.linearRampToValueAtTime(big?11:17,t+d);lg.gain.value=b*.3;
    f.type='lowpass';f.frequency.value=big?620:760;gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(big?.3:.2,t+.03);gn.gain.setValueAtTime(big?.3:.2,t+d*.75);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
    l.connect(lg).connect(o.frequency);o.connect(f).connect(gn).connect(ac.destination);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d)}catch(e){}
}
/* host = the element Putzi stands in; the effect is drawn next to him and removes itself */
function doAct(host,act){
  const el=document.createElement('div');el.className='fx fx-'+act;
  if(act==='fart'){el.innerHTML=CLOUD_SVG('#9be15d');fartSound()}
  if(act==='spark'){el.innerHTML=`<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M4 30 Q30 4 60 14 Q52 22 70 22 Q96 26 96 32 Q78 44 58 42 Q34 56 4 34Z" fill="#ff7a2e" stroke="${INK}" stroke-width="3"/><path d="M8 32 Q34 20 62 30 Q36 42 8 34Z" fill="#ffd23d"/></svg>`;noise(.35,900,2400,.08,.8)}
  if(act==='drip'){el.innerHTML=`<svg viewBox="0 0 100 40" aria-hidden="true"><ellipse cx="50" cy="28" rx="40" ry="9" fill="#ffe14d" stroke="${INK}" stroke-width="3"/><path d="M50 0 q-9 14 0 18 q9 -4 0 -18Z" fill="#ffe14d" stroke="${INK}" stroke-width="3"/></svg>`;tone([900,620],.07,'sine',.09,.1)}
  if(act==='melt'){el.innerHTML=`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="20" fill="#ff9fc4" stroke="${INK}" stroke-width="3"/><path d="M14 38 q4 16 10 4 q6 18 12 2 q6 12 10 -6" fill="#ff9fc4" stroke="${INK}" stroke-width="3"/></svg>`;tone([520,300],.09,'sine',.1,.12);noise(.15,500,200,.12)}
  if(act==='spin'){host.classList.remove('twirl');host.offsetWidth;host.classList.add('twirl');noise(.5,700,2000,.05,1.5);setTimeout(()=>host.classList.remove('twirl'),800);return}
  host.appendChild(el);setTimeout(()=>el.remove(),1900);
}
const OOPS={fart:['אופס! זה הכיסא חרק.','סליחה... זה מהלחץ!','מי עשה את זה? לא אני!','פיו, מישהו כאן צריך חלון.'],spark:['אוי, יצא לי ניצוץ!'],drip:['זו רק לימונדה! באמת!'],melt:['לא! נפל לי כדור!'],spin:['מגרד, מגרד, מגרד!']};
function pressure(poked){
  const h=$('#putzi');if(!h||!R||h.classList.contains('in'))return;
  const room=roomOf(R),act=poked&&pokes++%2===0?'fart':Math.random()<.5?'fart':room.act;
  h.classList.remove('hop');h.offsetWidth;h.classList.add('hop');doAct(h,act);
  if(poked){ev('poke',act);talk(pick(OOPS[act]))}
}
function pressLoop(){clearTimeout(pressT);if(current!=='room'||!R)return;if(!P1&&!document.hidden&&!calmUI())pressure(false);pressT=setTimeout(pressLoop,9000+Math.random()*6000)}
function talk(t,mood){const s=$('#rsay span');if(s){s.textContent=t;nikudify(s)}const p=$('#putzi');if(p){p.classList.remove('hop');p.offsetWidth;p.classList.add('hop');if(mood){p.innerHTML=dragonSVG({mood,need:roomOf(R).need,hat:state.rooms.hat});}}}

/* ============ puzzle panel ============ */
let P1=null;
const HOW={sentence:'קראו את המשפט עם כל אפשרות, ובדקו מה נשמע הגיוני.',pair:'אמרו במשפט מה הקשר בין שתי המילים, וחפשו זוג שמתאים לאותו משפט.',num:'בדקו מה קורה בצורות המלאות. האם מחברים? אולי כופלים?',word:'ציירו בראש את מה שקורה, וחשבו צעד אחרי צעד.',dial:'עקבו אחרי החלק הכהה. כמה משבצות הוא זז בכל פעם?',matrix:'בדקו מה משתנה בכל שורה, ומה משתנה בכל עמודה.'};
const TITLE={sentence:'הפתק קרוע! מה חסר?',pair:'איזה ספר שייך למדף?',num:'מה הקוד של הכספת?',word:'מה כתוב על הארגזים?',dial:'לאן לסובב את הגלגל?',matrix:'איזה אריח חסר?'};
function panel(title,body,obj){
  $('#sheet-host').innerHTML=`<div class="pzwrap"><div class="pz" role="dialog" aria-label="${esc(title)}">
    <div class="pzh"><button class="ibtn" id="pz-x" aria-label="סגירה">✕</button><h2>${esc(title)}</h2>${obj?`<button class="ibtn" id="pz-hint" aria-label="רמז">💡</button>`:'<span style="width:44px"></span>'}</div>
    <div class="pzb" id="pzb">${body}</div>
    <div class="pzr" id="pzr"><div class="mini">${dragonSVG({mood:'urgent',need:roomOf(R).need,hat:state.rooms.hat})}</div><p id="pzt" aria-live="polite"></p></div></div></div>`;
  $('#pz-x').onclick=()=>{sfx.tap();P1=null;closeSheet()};
}
function react(t,mood){const m=document.querySelector('.pzr .mini'),p=$('#pzt');if(!m)return;m.innerHTML=dragonSVG({mood,need:roomOf(R).need,hat:state.rooms.hat});m.classList.remove('hop');m.offsetWidth;m.classList.add('hop');p.textContent=t;nikudify(p)}
const keypad=()=>`<div class="kp">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}" ${k==='✓'?'class="go" aria-label="בדיקה"':k==='⌫'?'aria-label="מחיקה"':''}>${k}</button>`).join('')}</div>`;
function openPuzzle(i){
  const q=R.qs[i],w=q.raw,t=w?w.t:'matrix';
  P1={i,q,t,t0:Date.now(),val:'',sel:-1,rot:0};
  if(state.live)state.live=null;
  let b='';
  if(t==='sentence')b=`<div class="torn" id="torn">${w.parts.map(esc).join('<span class="gap"></span>')}</div><div class="scraps">${w.sets.map((s,j)=>`<button class="scrap" data-j="${j}">${s.map(x=>`<span>${esc(x)}</span>`).join('<em>…</em>')}</button>`).join('')}</div>`;
  if(t==='pair')b=`<div class="books"><span class="book lead2">${esc(w.a[0])}<em>+</em>${esc(w.a[1])}</span></div><p class="ask">איזה זוג קשור באותה דרך?</p><div class="books col">${w.sets.map((s,j)=>`<button class="book c${j}" data-j="${j}">${esc(s[0])}<em>+</em>${esc(s[1])}</button>`).join('')}</div>`;
  if(t==='num')b=`<p class="ask">בכל הצורות יש אותו חוק.</p><div class="nrow">${w.svg.join('')}</div><div class="disp" id="disp">?</div>${keypad()}`;
  if(t==='word')b=`<div class="label">${esc(w.text)}</div><div class="disp" id="disp">?</div>${keypad()}`;
  if(t==='dial'){do{P1.rot=rnd(0,7)}while(turn(w.base,P1.rot).join()===w.ans.join());
    b=`<div class="drow">${w.seq.map(f=>dialSVG(f,'dl')).join('')}<span class="dq">?</span></div><button class="bigdial" id="bd" aria-label="סיבוב הגלגל">${dialSVG(turn(w.base,0),'dl spinme')}</button><p class="ask">לוחצים על הגלגל כדי לסובב אותו</p><button class="btn big" id="try">לנסות את המנעול</button>`}
  if(t==='matrix')b=`<div class="stim">${q.stim}</div><div class="tiles">${q.opts.map((o,j)=>`<button class="tl" data-j="${j}" aria-label="אריח ${j+1}">${o.html}</button>`).join('')}</div>`;
  panel(TITLE[t],b,true);nikudify($('#pzb'));react(pick(['אני סומך עליך!','מהר מהר מהר!','נו, מה זה יכול להיות?']),'urgent');
  $('#pz-hint').onclick=()=>hint();
  const root=$('#pzb');
  const fill=j=>{const g=root.querySelectorAll('.gap');w.sets[j].forEach((x,n)=>{g[n].textContent=x;g[n].classList.add('on')});nikudify($('#torn'))};
  root.querySelectorAll('.scrap').forEach(el=>el.onclick=()=>{ // first tap tries the scrap in the note, second tap glues it
    const j=+el.dataset.j;
    if(P1.sel!==j){P1.sel=j;snd.turn();fill(j);root.querySelectorAll('.scrap').forEach(x=>x.classList.toggle('sel',x===el));
      let gb=$('#glue');if(!gb){gb=document.createElement('button');gb.id='glue';gb.className='btn big';gb.textContent='מדביקים!';root.appendChild(gb);gb.onclick=()=>{const e=root.querySelector('.scrap.sel');if(e)tryAns(w.sets[P1.sel].join()===w.right.join(),e)}}
    }});
  root.querySelectorAll('button.book').forEach(el=>el.onclick=()=>tryAns(w.sets[+el.dataset.j].join()===w.right.join(),el));
  root.querySelectorAll('.tl').forEach(el=>el.onclick=()=>tryAns(+el.dataset.j===q.ans,el));
  if(t==='num'||t==='word')bindKeys(root,3,()=>tryAns(+P1.val===w.ans));
  if(t==='dial'){const paint=()=>{root.querySelector('.spinme').style.transform=`rotate(${P1.rot*45}deg)`};paint();$('#bd').onclick=()=>{P1.rot++;snd.turn();paint()};$('#try').onclick=()=>tryAns(turn(w.base,P1.rot).join()===w.ans.join())}
}
function bindKeys(root,max,go){
  const d=$('#disp'),draw=()=>{d.textContent=P1.val||'?'};
  root.querySelectorAll('.kp button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==='⌫')P1.val=P1.val.slice(0,-1);else if(k==='✓'){if(P1.val)go();return}else if(P1.val.length<max)P1.val+=k;snd.turn();draw()});
}
function hint(auto){
  const n=P1.h=(P1.h||0)+1;R.hints++;
  if(!auto)ev('hint',P1.q.skill,n);const d=dayRec();d.hint=(d.hint||0)+1;
  const box=document.createElement('div');box.className='hintb';box.textContent=n===1?HOW[P1.t]:P1.q.explain;nikudify(box);
  document.querySelectorAll('.hintb').forEach(x=>x.remove());$('#pzr').before(box);sfx.tap();save();
}
function tryAns(ok,el){
  if(P1.lock)return;
  const {i,q}=P1,room=roomOf(R),sec=(Date.now()-P1.t0)/1000;
  if(R.tries[i]===0&&!R.solved[i]){ // only the first try counts for the level and the statistics
    const s=state.skills[q.skill];s.n++;if(ok)s.c++;s.t+=Math.min(sec,180);s.h=(s.h||[]).concat(ok?1:0).slice(-20);stepLevel(s,ok);
    if(q.sub!==undefined){const X=state.subs[q.skill]=state.subs[q.skill]||{},x=X[q.sub]=X[q.sub]||{n:0,c:0,t:0};x.n++;if(ok)x.c++;x.t+=Math.min(sec,180)}
    const d=dayRec();d.q++;if(ok){d.c++;R.first++}d.sec+=Math.min(sec,180)+5;if(tooFast(q.skill,sec))d.fast=(d.fast||0)+1;
    ev('a',q.skill,ok?1:0,Math.round(sec),q.level||0);if(!ok)addMistake(q);
  }
  R.tries[i]++;
  if(!ok){
    snd.oops();const pz=document.querySelector('.pz');pz.classList.remove('shk');pz.offsetWidth;pz.classList.add('shk');
    react(room.bad[(R.tries[i]-1)%room.bad.length],'oops');if(!calmUI())doAct(document.querySelector('.pzr .mini'),R.tries[i]%2?'fart':room.act);if(el){el.classList.add('no');el.disabled=true;el.classList.remove('sel')}
    if(P1.t==='sentence'){P1.sel=-1;const gb=$('#glue');if(gb)gb.remove();document.querySelectorAll('.gap').forEach(x=>{x.textContent='';x.classList.remove('on')})}
    if($('#disp')){P1.val='';$('#disp').textContent='?'}
    if(R.tries[i]>=2)setTimeout(()=>{if(P1&&P1.i===i)hint(true)},700);
    setTimeout(()=>{if(P1&&P1.i===i)react('עוד ניסיון, '+g('אתה יכול!','את יכולה!'),'urgent')},1900);
    saveRoom();return;
  }
  P1.lock=true;R.solved[i]=true;clockRoom();if(state.stars!==undefined)state.stars+=R.tries[i]===1?3:2;saveRoom();
  snd.key();confetti(40);
  const why=(q.level>=3||R.tries[i]>1)?`<div class="why">${esc(q.explain)}</div>`:'';
  $('#pzb').innerHTML=`<div class="found"><div class="keyart">${foundArt(i)}</div><h3>${R.tries[i]===1?pick(['בניסיון הראשון!','ישר לעניין!','איזה פיצוח!']):pick(['לא ויתרת, וזה עבד!','ניסית שוב והצלחת!'])}</h3><p>${R.lock.kind==='key'?`מצאת מפתח ${KEYC[i][1]}.`:R.lock.kind==='card'?'מצאת חתיכה מהכרטיס.':`מצאת ספרה מהקוד: ${R.digits[i]}, בצבע ${KEYC[i][1]}.`}</p>${why}<button class="btn big" id="take">לוקחים!</button></div>`;
  document.querySelectorAll('.hintb').forEach(x=>x.remove());nikudify($('#pzb'));react(pick(['יש! יש! יש!','ידעתי!','איזה יופי!']),'happy');const h=$('#pz-hint');if(h)h.style.visibility='hidden';
  const done=()=>{P1=null;closeSheet();renderRoom();const s=$('#sock-'+i);if(s)s.classList.add('new')};
  $('#take').onclick=()=>{sfx.tap();done()};$('#pz-x').onclick=done;
}
const keySVG=(i,d)=>`<svg viewBox="0 0 160 90" aria-hidden="true">${S('M62 38 H140 V52 H132 V66 H120 V52 H110 V62 H98 V52 H62Z',KEYC[i][0],5)}${EL(44,45,34,34,KEYC[i][0],5)}${EL(44,45,20,20,'#fff',4)}<text x="44" y="54" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="27" fill="${INK}">${d}</text></svg>`;
const noteSVG=i=>`<svg viewBox="0 0 160 90" aria-hidden="true"><g transform="rotate(-4 80 45)">${S('M42 8 H118 V82 H42Z','#fffdf2',5)}<circle cx="80" cy="45" r="28" fill="${KEYC[i][0]}" stroke="${INK}" stroke-width="4"/><text x="80" y="57" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="35" fill="${i===2?INK:'#fff'}">${R.digits[i]}</text></g></svg>`;
/* the magnetic card: one picture cut into n strips; strip k shows its own part */
function cardStrip(k,n){const w=300/n;return `<svg viewBox="${k*w} 0 ${w} 150" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="150" fill="#4a7de0"/><rect y="14" width="300" height="24" fill="#1e2438"/><path d="M0 126 Q50 96 100 120 T200 116 T300 124 V150 H0Z" fill="#38b56b"/><circle cx="262" cy="66" r="17" fill="#ffd23d"/><g transform="translate(78 34) scale(.62)">${dragonSVG({mood:'happy'}).replace(/<svg[^>]*>|<\/svg>/g,'')}</g><path d="M14 58 H62 M14 74 H48" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M208 96 h70" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`}
const foundArt=i=>R.lock.kind==='key'?keySVG(i,''):R.lock.kind==='card'?`<div class="strip one" style="aspect-ratio:${300/R.objs.length}/150">${cardStrip(i,R.objs.length)}</div>`:noteSVG(i);

function doorOpened(){P1.lock=true;ev('door',roomOf(R).id,R.door,R.lock.kind);snd.door();react('זה נפתח!','happy');setTimeout(()=>{P1=null;closeSheet();finale()},750)}
function doorWrong(reset){snd.oops();const pz=document.querySelector('.pz');pz.classList.remove('shk');pz.offsetWidth;pz.classList.add('shk');react(pick(roomOf(R).bad),'oops');if(!calmUI())doAct(document.querySelector('.pzr .mini'),'fart');setTimeout(()=>{if(P1&&P1.door)reset()},550)}
function openDoor(){
  const L=R.lock;P1={door:true,val:'',t0:Date.now(),i:-1,miss:0};sfx.tap();
  if(L.kind==='key')return doorKeys(L);if(L.kind==='card')return doorCard(L);
  const n=L.code.length,sums=L.kind==='sums';
  const slot=i=>`<b class="cs" id="cs-${i}"></b>`;
  const code=sums?`<div class="eqs">${L.show.map((s,i)=>`<div class="eqr" id="eq-${i}">${s.c.map(c=>`<span class="ec" data-c="${c}">${colDot(c)}</span>`).join(`<em>${s.op}</em>`)}<em>=</em>${slot(i)}</div>`).join('')}</div>`
    :`<div class="code">${L.show.map((s,i)=>`<div class="cd">${s.c.length?`<div class="cl">${s.c.map(colDot).join('')}</div>`:''}${slot(i)}</div>`).join('')}</div>`;
  panel('הקוד של הדלת',`<div class="mykeys">${R.digits.map((_,i)=>keyDot(i,true)).join('')}</div><p class="ask">${esc(L.ask)}</p>${code}${keypad()}`,false);
  nikudify($('#pzb'));react('הקוד! מהר!','urgent');
  const root=$('#pzb'),draw=()=>L.code.forEach((_,i)=>{const c=$('#cs-'+i);c.textContent=P1.val[i]||'';c.classList.toggle('cur',i===P1.val.length);const e=$('#eq-'+i);if(e)e.classList.toggle('cur',i===P1.val.length)});draw();
  root.querySelectorAll('.kp button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(P1.lock||P1.wait)return;
    if(k==='⌫')P1.val=P1.val.slice(0,-1);else if(k!=='✓'&&P1.val.length<n)P1.val+=k;snd.turn();draw();
    if(P1.val.length===n&&k!=='⌫'){R.door++;
      if(P1.val===L.code.join(''))doorOpened();
      else{P1.wait=true;P1.miss++;doorWrong(()=>{P1.val='';P1.wait=false;draw();
        if(sums)root.querySelectorAll('.ec').forEach(x=>{x.innerHTML=keyDot(+x.dataset.c)})})}   // after a miss the numbers appear inside the colours
    }});
}
function doorKeys(L){
  const n=L.code.length;let put=[];
  panel('סדר המפתחות',`<p class="ask">${esc(L.ask)}</p><ul class="clues">${L.clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><div class="holes">${L.code.map((_,i)=>`<div class="hole" id="h-${i}"><span>${i+1}</span></div>`).join('')}</div><div class="ring">${L.code.slice().sort().map(i=>`<button data-c="${i}" aria-label="מפתח ${KEYC[i][1]}">${keySVG(i,'')}<small>${KEYC[i][1]}</small></button>`).join('')}</div>`,false);
  nikudify($('#pzb'));react('לאט, אבל מהר!','urgent');
  const draw=()=>{L.code.forEach((_,i)=>{const h=$('#h-'+i);h.style.background=put[i]===undefined?'':KEYC[put[i]][0];h.classList.toggle('cur',i===put.length)});document.querySelectorAll('.ring button').forEach(b=>b.classList.toggle('used',put.includes(+b.dataset.c)))};draw();
  document.querySelectorAll('.hole').forEach((h,i)=>h.onclick=()=>{if(P1.lock||P1.wait)return;if(i<put.length){put=put.slice(0,i);snd.turn();draw()}});
  document.querySelectorAll('.ring button').forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(P1.lock||P1.wait||put.includes(c))return;put.push(c);snd.turn();draw();
    if(put.length===n){R.door++;if(put.join()===L.code.join())doorOpened();else{P1.wait=true;doorWrong(()=>{put=[];P1.wait=false;draw()})}}});
}
function doorCard(L){
  const n=L.code.length;let o=L.mix.slice(),sel=-1;
  panel('הכרטיס המגנטי',`<p class="ask" id="cask">${esc(L.ask)}</p><div class="mcard" id="mcard"></div><div class="reader" id="reader" hidden><div class="slit"><i id="led"></i></div><div class="track" id="track"><div class="swipe" id="swipe" role="button" tabindex="0" aria-label="העברת הכרטיס">${cardStrip(0,1)}</div><span>מעבירים את הכרטיס ימינה</span></div></div>`,false);
  nikudify($('#cask'));react('מי קרע את הכרטיס? לא אני!','urgent');
  const draw=()=>{$('#mcard').innerHTML=o.map((k,i)=>`<button class="strip ${i===sel?'sel':''}" data-i="${i}" aria-label="חתיכה ${i+1}">${cardStrip(k,n)}</button>`).join('');
    document.querySelectorAll('.mcard .strip').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(P1.lock||P1.fixed)return;snd.turn();
      if(sel<0)sel=i;else{if(sel!==i){[o[sel],o[i]]=[o[i],o[sel]];R.door++}sel=-1}draw();
      if(o.every((k,j)=>k===j)){P1.fixed=true;snd.key();$('#mcard').classList.add('whole');react('שלם! עכשיו להעביר בקורא!','happy');setTimeout(swipe,700)}})};
  const swipe=()=>{if(!P1||!P1.door)return;$('#mcard').hidden=true;$('#reader').hidden=false;$('#cask').textContent='הכרטיס מוכן!';
    const w=$('#swipe'),t=$('#track');let x0=null,dx=0;const max=()=>t.clientWidth-w.offsetWidth-12;
    const done=()=>{if(P1.lock)return;w.style.transition='transform .2s';w.style.transform=`translateX(${max()}px)`;$('#led').classList.add('ok');tone([1319,1760],.1,'square',.09,.05);doorOpened()};
    w.onpointerdown=e=>{x0=e.clientX;w.setPointerCapture(e.pointerId);w.style.transition=''};
    w.onpointermove=e=>{if(x0===null||P1.lock)return;dx=clamp(e.clientX-x0,0,max());w.style.transform=`translateX(${dx}px)`;if(dx>=max()*.92){x0=null;done()}};
    w.onpointerup=w.onpointercancel=()=>{if(x0===null||P1.lock)return;x0=null;w.style.transition='transform .2s';w.style.transform='';if(dx<8)done();else{snd.oops();react('כמעט! עד הסוף!','oops')}dx=0};
    w.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')done()}};
  draw();
}

/* ============ the ending ============ */
function finale(){
  const room=roomOf(R),st=document.querySelector('.stage'),pu=$('#putzi'),leaf=$('#leaf'),hat=state.rooms.hat;
  document.querySelectorAll('#s-room .hs,#r-quit').forEach(b=>b.remove());
  // the room is finished from this moment, even if the app is closed during the ending
  clockRoom();const d=dayRec(),today=dkey(),was=roomDone(R.i);const rec=state.rooms.done[room.id]=state.rooms.done[room.id]||{n:0};rec.n++;
  d.rooms=(d.rooms||0)+1;
  if(!d.missions){d.missions=1;state.streak.count=state.streak.last===addDays(today,-1)?state.streak.count+1:state.streak.last===today?state.streak.count:1;state.streak.last=today}
  state.rooms.log.push({d:today,id:room.id,sec:Math.round(R.sec),first:R.first,n:R.qs.length,hints:R.hints,tries:R.tries.reduce((a,b)=>a+b,0),again:was?1:0,lock:R.lock.kind,door:R.door,k:R.qs.map((q,i)=>[q.skill,q.sub||'',R.tries[i]])});state.rooms.log=state.rooms.log.slice(-120);
  state.rooms.live=null;state.stars+=5;ev('rdone',room.id,Math.round(R.sec),R.first);save();
  const T=[];const at=(ms,f)=>T.push(setTimeout(()=>{if(current==='room')f()},ms));
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const word=(t,c)=>{const e=document.createElement('div');e.className='boom '+(c||'');e.textContent=t;st.appendChild(e);return e};
  clearTimeout(pressT);leaf.classList.add('open');noise(.35,300,900,.06);
  $('#rsay span').textContent='';
  const end=()=>{$('#rsay span').textContent=room.end;nikudify($('#rsay span'));sfx.fanfare();confetti(110);
    const b=document.createElement('button');b.className='btn big';b.id='r-next';b.textContent='לבחור פרס';$('#rsay').appendChild(b);b.onclick=()=>{T.forEach(clearTimeout);sfx.tap();screenPrize(R.i,was)}};
  const inn=()=>pu.classList.add('in'),out=(m)=>{pu.innerHTML=dragonSVG({mood:m,hat});pu.classList.remove('in')};
  if(calm){out('relief');end();return}
  if(room.need==='pee'){
    at(500,inn);at(1500,()=>{pu.style.visibility='hidden';leaf.classList.remove('open')});
    at(2200,()=>{noise(2.6,2600,1500,.07,2);const e=word('פשששששששש','psh');at(2700,()=>e.remove())});
    at(5200,()=>{noise(1.6,900,160,.14,.8);const e=word('וווווששש!','flush');at(1500,()=>e.remove())});
    at(6900,()=>{leaf.classList.add('open');pu.style.visibility='';out('relief')});at(7900,end);
  }else if(room.need==='sneeze'){
    at(500,inn);at(1500,()=>word('אפ...'));at(2300,()=>{st.querySelector('.boom').textContent='אפ... אפ...'});
    at(3300,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());word('צ\'יייי!','fire');st.classList.add('quake');noise(1,1600,120,.25,.6);const f=document.createElement('div');f.className='flame2';f.innerHTML=`<svg viewBox="0 0 200 200"><path d="M100 10 Q150 60 140 90 Q170 80 172 60 Q200 130 150 176 Q100 210 50 176 Q0 130 30 66 Q40 92 62 94 Q50 50 100 10Z" fill="#ff7a2e"/><path d="M100 70 Q134 110 126 146 Q100 186 72 146 Q64 110 100 70Z" fill="#ffd23d"/></svg>`;st.appendChild(f);confetti(60);at(1100,()=>{f.remove();st.classList.remove('quake')})});
    at(4700,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());out('relief');pu.classList.add('soot')});at(5600,end);
  }else if(room.need==='air'){
    at(500,inn);at(1600,()=>word('רגע...'));at(2700,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());word('פרררררררט!','gas');fartSound(true);st.classList.add('quake');
      for(let i=0;i<7;i++)at(i*170,()=>{const c=document.createElement('div');c.className='gascloud';const [x,y,w]=[[34,40,40],[2,22,42],[58,24,44],[8,56,40],[56,56,42],[28,8,46],[24,66,50]][i];c.style.cssText=`left:${x}%;top:${y}%;width:${w}%`;c.innerHTML=CLOUD_SVG(i%2?'#9be15d':'#7ccb3f');st.appendChild(c)});at(1700,()=>st.classList.remove('quake'))});
    at(5600,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());st.querySelectorAll('.gascloud').forEach(x=>x.classList.add('bye'));out('relief')});at(6700,end);
  }else if(room.need==='ice'){
    at(500,inn);at(1500,()=>{pu.style.visibility='hidden';leaf.classList.remove('open');word('בררררר!','flush');for(let i=0;i<6;i++)at(i*230,()=>tone([1500+i%2*250],.05,'triangle',0,.06))});
    at(3600,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());leaf.classList.add('open');pu.style.visibility='';out('happy');pu.classList.add('frozen')});at(4700,end);
  }else{
    at(500,inn);at(1500,()=>{pu.classList.add('scrub');word('גרר גרר גרר');for(let i=0;i<7;i++)at(i*320,()=>noise(.2,i%2?1800:1200,i%2?1200:1800,.1,1.5))});
    at(4000,()=>{st.querySelectorAll('.boom').forEach(x=>x.remove());pu.classList.remove('scrub');out('relief')});at(4900,end);
  }
}

/* ============ prize + how was it ============ */
function screenPrize(i,was){
  const left=Object.keys(HATS).filter(h=>!state.rooms.hats.includes(h));
  // the first room always offers the toilet roll; the choice itself is part of the reward
  const offer=left.length?(i===0&&left.includes('roll')?['roll',...sample(left.filter(h=>h!=='roll'),2)]:sample(left,3)):[];
  R=null;document.body.dataset.world='room';
  const next=i+1<ROOMS.length&&!was;
  const after=()=>{$('#s-done').innerHTML=`<div class="wrap pzone"><div class="fit">${dragonSVG({mood:'happy',hat:state.rooms.hat})}</div><h1>איך היה בחדר?</h1>
      <div class="faces">${[['3','😄','כיף!'],['2','🙂','בסדר'],['1','🥱','משעמם']].map(([v,e,t])=>`<button data-v="${v}"><span>${e}</span>${t}</button>`).join('')}</div></div>`;show('done');
    document.querySelectorAll('.faces button').forEach(b=>b.onclick=()=>{const L=state.rooms.log[state.rooms.log.length-1];if(L)L.face=+b.dataset.v;ev('face',ROOMS[i].id,+b.dataset.v);save();sfx.tap();homeView='doors';justOpened=next?i+1:-1;renderHome()})};
  if(!offer.length){state.stars+=10;save();toast('+10 כוכבים!');return after()}
  $('#s-done').innerHTML=`<div class="wrap pzone"><div class="fit" id="fit">${dragonSVG({mood:'happy',hat:state.rooms.hat})}</div><h1>${g('בחר','בחרי')} פרס לפוצי</h1>
    <div class="offer">${offer.map(h=>`<button data-h="${h}"><svg viewBox="40 -40 120 130" aria-hidden="true">${hatSVG(h)}</svg>${HATS[h]}</button>`).join('')}</div><button class="btn big" id="pr-ok" disabled>זה הפרס!</button></div>`;show('done');
  let sel=null;
  document.querySelectorAll('.offer button').forEach(b=>b.onclick=()=>{sel=b.dataset.h;document.querySelectorAll('.offer button').forEach(x=>x.classList.toggle('sel',x===b));$('#fit').innerHTML=dragonSVG({mood:'happy',hat:sel});$('#fit').classList.remove('hop');$('#fit').offsetWidth;$('#fit').classList.add('hop');sfx.star(1);$('#pr-ok').disabled=false});
  $('#pr-ok').onclick=()=>{if(!sel)return;state.rooms.hats.push(sel);state.rooms.hat=sel;ev('prize',sel);save();sfx.win();confetti(80);after()};
}

/* ============ home: the tower of doors ============ */
let justOpened=-1;
function renderDoors(){
  homeView='doors';document.body.dataset.world='tower';
  if(state.rooms.live&&!state.rooms.live.objs)state.rooms.live=null;
  const live=state.rooms.live,cur=live?live.i:(ROOMS.findIndex((_,i)=>!roomDone(i))),all=cur<0,here=all?ROOMS.length-1:cur;
  const fl=[];
  for(let i=FLOORS-1;i>=0;i--){
    const r=ROOMS[i],done=r&&roomDone(i),open=r&&roomOpen(i),isCur=i===here&&!all;
    const door=`<svg viewBox="0 0 80 104" class="fd" aria-hidden="true">${S('M6 4 H74 V102 H6Z',open?'#fff6df':'#4b4478',4)}${done?`<path d="M14 12 H66 V102 H14Z" fill="#fff3b0"/>${S('M14 12 L30 20 V102 L14 102Z',r.door,3)}`:S('M14 12 H66 V102 H14Z',open?r.door:'#352f5c',3)}${open?EL(done?26:58,60,3.5,3.5,'#ffd23d',2):`<text x="40" y="68" text-anchor="middle" font-size="30" font-family="Fredoka" font-weight="700" fill="#7a72ad">?</text>`}</svg>`;
    fl.push(`<button class="floor ${done?'done':isCur?'cur':'lock'} ${i===justOpened?'fresh':''}" data-i="${i}" style="${open?`--w:${r.wall};--w2:${r.wall2}`:''}">
      <span class="fnum">${i+1}</span>${door}
      <span class="ftx">${open?`<b>${esc(r.name)}</b><small>${done?'נפתר! אפשר לשחק שוב':live&&live.i===i?`${live.solved.filter(Boolean).length} מתוך ${live.solved.length} נפתרו`:'הדלת מחכה'}</small>`:`<b>${r?'דלת נעולה':'בקרוב'}</b><small>${r?`נפתחת אחרי חדר ${i}`:'הקומה עוד בבנייה'}</small>`}</span>
      ${i===here?`<span class="fput">${dragonSVG({mood:all?'happy':'urgent',need:all?'':r.need,hat:state.rooms.hat})}</span>`:''}</button>`);
  }
  $('#s-home').innerHTML=`<div class="wrap tower">
    <div class="topbar"><div class="hello onbg">${esc(state.profile.name)}</div><div class="spacer"></div><div class="pill">⭐ ${state.stars}</div><div class="pill">🔥 ${state.streak.count}</div></div>
    <h1 class="onbg ttl">המגדל של פוצי</h1>
    <div class="floors"><div class="roof"></div>${fl.join('')}</div>
    <div class="cta"><button class="btn big" id="go">${all?'חדר בהפתעה':live?'חוזרים לחדר':`נכנסים לחדר ${here+1}`}</button></div>
    <div class="card closet"><h3>הארון של פוצי</h3><div class="hats"><button class="hat ${state.rooms.hat?'':'sel'}" data-h="" aria-label="בלי כובע">בלי</button>${Object.keys(HATS).map(h=>state.rooms.hats.includes(h)?`<button class="hat ${state.rooms.hat===h?'sel':''}" data-h="${h}" aria-label="${HATS[h]}"><svg viewBox="40 -40 120 130" aria-hidden="true">${hatSVG(h)}</svg></button>`:'<span class="hat lk">?</span>').join('')}</div></div>
    <div class="row" style="justify-content:center"><button class="btn ghost" id="to-map">המפה הישנה 🗺️</button><button class="btn ghost" id="go-parent">אזור הורים 🔒</button></div></div>`;
  show('home');
  document.querySelectorAll('.floor').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i<ROOMS.length&&roomOpen(i)){sfx.tap();startRoom(i)}else{snd.oops();toast(i<ROOMS.length?`🔒 קודם פותרים את חדר ${i}`:'🔨 הקומה הזאת עוד בבנייה')}});
  $('#go').onclick=()=>{sfx.tap();startRoom(all?rnd(0,ROOMS.length-1):here)};
  $('#to-map').onclick=()=>{homeView='map';sfx.tap();renderHome()};$('#go-parent').onclick=renderGate;
  document.querySelectorAll('button.hat').forEach(b=>b.onclick=()=>{state.rooms.hat=b.dataset.h;save();sfx.tap();const y=$('#s-home').scrollTop;renderDoors();$('#s-home').scrollTop=y});
  const f=document.querySelector(`.floor[data-i="${here}"]`);if(f)setTimeout(()=>f.scrollIntoView({block:'center'}),30);
  if(justOpened>=0){setTimeout(()=>{snd.door();confetti(70)},500);justOpened=-1}
}

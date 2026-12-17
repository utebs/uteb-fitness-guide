// Lateral cutaway. The forearm and hand rotate together about the elbow.
function armView(value){
 const angle=-4-value*.60, rad=angle*Math.PI/180;
 const at=(x,y)=>[140+x*Math.cos(rad)-y*Math.sin(rad),304+x*Math.sin(rad)+y*Math.cos(rad)];
 const wrist=at(188,0), insertion=at(39,-9),fore=at(105,15);
 const end=221-value*.45,width=203+value*.25;
 const call=(p,x,y,name,color='#e9e9e9')=>`<path d="M${p} L${x<100?x+65:x-12} ${y-6}h${x<100?-6:9}" fill="none" stroke="${color}" stroke-width="1.2"/><circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${color}"/><text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="16" font-weight="bold" fill="${color}">${name}</text>`;
 return `<defs>
 <linearGradient id="skin" x2="1" y2=".2"><stop stop-color="#3c4148"/><stop offset=".65" stop-color="#83868b"/><stop offset="1" stop-color="#464b53"/></linearGradient>
 <linearGradient id="muscle"><stop stop-color="#83151e"/><stop offset=".55" stop-color="#ff5148"/><stop offset="1" stop-color="#a71b27"/></linearGradient>
 <linearGradient id="bone"><stop stop-color="#a6a4a2"/><stop offset=".54" stop-color="#fff5de"/><stop offset="1" stop-color="#b1aca3"/></linearGradient></defs>
 <path fill="url(#skin)" stroke="#aaa" d="M86 94Q72 32 119 22Q166 14 182 57C199 92 ${width+8} 152 184 219L166 292Q162 340 117 323C96 313 110 265 92 221Q78 180 92 126Z"/>
 <path fill="#373b40" d="M104 78Q61 161 115 284Q126 179 119 114Z"/>
 <path d="M105 78Q94 55 112 45T143 62L139 88 145 270Q171 303 146 315T115 281L122 91Z" fill="url(#bone)" stroke="#807e79"/>
 <g transform="translate(140 304) rotate(${angle})">
 <path d="M-10 -20Q30 -46 93 -29L183 -15Q200 -19 221 -29L241 -35Q252 -32 240 -23L229 -15 270 -18Q283 -16 273 -10L247 -5 283 -5Q295 0 282 5L249 6 278 10Q286 17 273 18L244 16 264 21Q272 29 254 28L221 21Q205 19 182 14C121 17 65 35 15 26Q-26 30 -10 -20Z" fill="url(#skin)" stroke="#bbb"/>
 <path d="M-9 -4Q5 -16 18 1L178 6 184 12Q133 9 35 15Q-21 25 -9 -4M30 -16Q37 -21 47 -14L158 -10 181 -14 183 -2 45 -6Q28 -3 30 -16" fill="#ded9d1"/>
 <g stroke="#ddd7ce" fill="none" stroke-linecap="round" stroke-width="3.4">
 <path d="M192 0L219 -15 237 -28M196 0L237 -7 267 -13M197 2L244 1 280 0M196 4L240 9 273 14M196 7L237 16 258 24"/></g>
 <path d="M187 -16V16" stroke="#fff" stroke-width="3"/>
 </g>
 <circle cx="140" cy="304" r="13" fill="#ece8df" stroke="#84868b" stroke-width="3"/>
 <path d="M141 49Q165 68 167 105 M171 ${end} Q171 ${end+27} ${insertion}" stroke="#ffada6" stroke-width="9" fill="none" stroke-linecap="round"/>
 <path fill="url(#muscle)" stroke="#ff7c72" d="M166 81 C${width} 102 ${width} ${end-26} 171 ${end+7} C141 ${end-33} 140 115 166 81Z"/>
 ${[0,1,2,3].map(k=>`<path d="M166 86 Q${153+k*14} 139 171 ${end+2}" fill="none" stroke="#ffd0aa" stroke-opacity=".39"/>`).join('')}
 ${call([183,133],10,131,tr('Biceps','Biceps'),'#ff7167')}
 ${call([169,end+17],14,244,tr('Tendon','Tendon'),'#ffb8ae')}
 ${call([139,304],15,355,tr('Dirsek','Elbow'))}
 ${call(wrist,353,157,tr('Bilek','Wrist'))}
 ${call(fore,280,365,tr('Ön kol','Forearm'))}`;
}


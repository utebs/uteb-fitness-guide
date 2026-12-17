'use strict';
let gymAudio;
function gymSound(event){
 if(!read('sound',true))return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  if(!gymAudio){if(event!=='unlock')return;gymAudio=new C()}
  const a=gymAudio;
  if(a.state==='suspended'&&event==='unlock')a.resume().catch(()=>{});
  const note=(freq,end,amp,len,delay=0,type='sine')=>{
    const t=a.currentTime+delay,osc=a.createOscillator(),v=a.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(end,t+len);
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(amp,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+len);
    osc.connect(v);v.connect(a.destination);osc.start(t);osc.stop(t+len+.01)
  };
  if(event==='metal'){
   note(144,41,.21,.32);[411,975,1527,2283,3411].forEach((f,i)=>{note(f,f*.98,.048/(i+1),.52-i*.061,.012,'triangle');note(f*1.04,f,.022/(i+1),.24,.105)})
  }else if(event==='step')note(120,43,.09,.12);
  else if(event==='hit'){note(475,480,.06,.13);note(715,720,.039,.15,.05)}
  else if(event==='miss')note(176,89,.08,.21,0,'triangle');
  else if(event==='cue')note(827,827,.055,.18);
  else if(event==='win')[330,415,494,660].forEach((v,i)=>note(v,v,.062,.42,.115*i,'triangle'))
 }catch{}
}

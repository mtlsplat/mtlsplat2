import{d as gu,l as Nd,c as Dd,a as Ud,b as yn,e as Fd,g as Od,f as Bd,h as _u,i as zd}from"./eventLog-Bea3lYF1.js";const kd=84,Hd=4,Oc=16,Gd=.28,Vd=60,Bc=.32,Wd=.038,qi={bass:{seconds:1.6,t60:1.4,brightness:.2,pluckEdge:.22,cutoff:950,level:.19},lute:{seconds:2,t60:1.8,brightness:.34,pluckEdge:.16,cutoff:3600,level:.25},harp:{seconds:2.2,t60:2.4,brightness:.46,pluckEdge:.11,cutoff:5e3,level:.18}},Xd=.065,qd=.16,Yd=.09,$d={C:0,D:2,E:4,F:5,G:7,A:9,B:11},wr=i=>{const e=/^([A-G])([#b]?)(\d)$/.exec(i);if(!e)return 440;const[,t,n,s]=e,r=n==="#"?1:n==="b"?-1:0;return 440*2**(((Number(s)+1)*12+$d[t]+r-69)/12)},Jd={Dm:["D2","A2","D3","F3","A3","D4","F4","A4"],C:["C2","G2","C3","E3","G3","C4","E4","G4"],G:["G2","D3","G3","B3","D4","G4","B4","D5"],F:["F2","C3","F3","A3","C4","F4","A4","C5"],Am:["A2","E3","A3","C4","E4","A4","C5","E5"],Bb:["Bb2","F3","Bb3","D4","F4","Bb4","D5","F5"]},Zd={roll:[[0,0,.8],[2,2,.6],[4,4,.62],[6,5,.6],[8,6,.54],[10,5,.58],[12,4,.62],[14,3,.56]],lilt:[[0,0,.8],[2,3,.58],[4,4,.64],[6,6,.6],[8,5,.54],[10,4,.56],[12,2,.6]],sparse:[[0,0,.84],[4,4,.62],[8,5,.66],[12,4,.6]],cascade:[[0,2,.64],[1,3,.52],[2,4,.58],[3,5,.54],[4,6,.58],[6,5,.52],[8,4,.56],[10,3,.52],[12,2,.56],[14,4,.54]]},Kd={pulse:[[0,0,.72],[8,2,.52],[14,1,.42]],walk:[[0,0,.72],[6,2,.44],[8,0,.54],[14,1,.44]],half:[[0,0,.7],[8,2,.48]]},Qd={gentle:[["dum",0,.76],["tek",4,.44],["tek",6,.28],["dum",8,.66],["tek",12,.44],["tek",14,.28]],lilting:[["dum",0,.78],["tek",2,.28],["tek",4,.44],["tek",6,.3],["dum",8,.7],["tek",10,.28],["tek",12,.44],["dum",14,.34]]},jd={soft:[[2,.3],[6,.26],[10,.3],[14,.26]],bright:[[2,.42],[4,.2],[6,.32],[10,.4],[12,.22],[14,.34]],roll:[[12,.26],[13,.34],[14,.42],[15,.3]]},ef={lute:[{tool:"lute",scale:1}],"lute+flute":[{tool:"lute",scale:1},{tool:"flute",scale:.52}],flute:[{tool:"flute",scale:1}],"flute+lute":[{tool:"flute",scale:1},{tool:"lute",scale:.62}],"flute+lute-low":[{tool:"flute",scale:1},{tool:"lute",scale:.72,octave:-1}]},zc=[{chord:"Dm",lead:"lute",harp:"sparse",bell:"A4",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",4,.86],[12,"B4",2,.72],[14,"A4",2,.68]]},{chord:"C",lead:"lute",harp:"sparse",mel:[[0,"G4",6,.82],[6,"E4",2,.66],[8,"G4",4,.76],[12,"A4",4,.78]]},{chord:"Dm",lead:"lute",harp:"roll",perc:"gentle",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.72],[10,"G4",2,.68],[12,"F4",4,.76]]},{chord:"G",lead:"lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.8],[6,"A4",2,.68],[8,"B4",4,.82],[12,"D5",4,.86]]},{chord:"Dm",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"C5",4,.86],[4,"A4",2,.72],[6,"G4",2,.68],[8,"A4",6,.82],[14,"F4",2,.66]]},{chord:"F",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",bell:"C5",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",4,.78],[12,"G4",4,.72]]},{chord:"C",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"soft",mel:[[0,"E4",4,.76],[4,"G4",4,.8],[8,"A4",2,.72],[10,"G4",2,.68],[12,"E4",4,.72]]},{chord:"Dm",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]},{chord:"Dm",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",bell:"D5",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",2,.84],[10,"D5",2,.86],[12,"C5",2,.78],[14,"A4",2,.7]]},{chord:"C",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.82],[6,"E4",2,.68],[8,"G4",4,.78],[12,"C5",4,.84]]},{chord:"F",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.74],[10,"G4",2,.68],[12,"F4",4,.78]]},{chord:"G",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",4,.8],[4,"A4",2,.7],[6,"B4",2,.74],[8,"D5",4,.86],[12,"B4",2,.74],[14,"A4",2,.7]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"A4",4,.84],[4,"C5",4,.86],[8,"B4",2,.74],[10,"A4",2,.72],[12,"F4",4,.78]]},{chord:"C",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"E4",4,.78],[4,"G4",4,.82],[8,"A4",2,.72],[10,"G4",2,.7],[12,"E4",4,.74]]},{chord:"G",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"bright",mel:[[0,"D5",6,.86],[6,"B4",2,.74],[8,"A4",4,.78],[12,"G4",4,.74]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"roll",mel:[[0,"A4",2,.78],[2,"G4",2,.7],[4,"F4",2,.74],[6,"E4",2,.68],[8,"D4",6,.78]]},{chord:"F",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"A4",mel:[[0,"C5",4,.84],[4,"A4",2,.7],[6,"C5",2,.74],[8,"D5",4,.86],[12,"C5",4,.8]]},{chord:"C",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",4,.78],[12,"A4",2,.7],[14,"C5",2,.76]]},{chord:"G",lead:"flute",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"D5",6,.84],[6,"C5",2,.72],[8,"B4",4,.8],[12,"G4",4,.74]]},{chord:"Am",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.7],[12,"E4",4,.76]]},{chord:"F",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",bell:"C5",mel:[[0,"F4",4,.8],[4,"A4",2,.7],[6,"C5",2,.76],[8,"A4",2,.74],[10,"C5",2,.78],[12,"D5",4,.86]]},{chord:"C",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"C5",4,.82],[4,"B4",2,.72],[6,"A4",2,.72],[8,"G4",6,.8],[14,"E4",2,.7]]},{chord:"G",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",2,.76],[2,"A4",2,.72],[4,"B4",4,.82],[8,"D5",4,.86],[12,"B4",2,.76],[14,"A4",2,.72]]},{chord:"Dm",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",4,.8]]},{chord:"Dm",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"D5",mel:[[0,"D5",4,.86],[4,"C5",2,.74],[6,"A4",2,.72],[8,"C5",4,.82],[12,"D5",4,.86]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",6,.8],[14,"A4",2,.7]]},{chord:"G",lead:"flute+lute-low",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"B4",4,.82],[4,"D5",4,.86],[8,"C5",2,.74],[10,"B4",2,.74],[12,"A4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"B4",2,.74],[8,"A4",4,.8],[12,"G4",2,.7],[14,"F4",2,.7]]},{chord:"Bb",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",bell:"Bb4",mel:[[0,"Bb4",6,.84],[6,"A4",2,.72],[8,"F4",4,.78],[12,"G4",2,.72],[14,"F4",2,.72]]},{chord:"F",lead:"flute+lute-low",harp:"roll",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"D5",2,.8],[8,"C5",4,.82],[12,"A4",4,.78]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.72],[12,"G4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]}];class tf{constructor(){this.context=null,this.enabled=!0,this.unlocked=!1,this.master=null,this.musicBus=null,this.sfxBus=null,this.reverb=null,this.noiseBuffer=null,this.whiteNoiseBuffer=null,this.scoreBuses=null,this.droneNodes=[],this.pluckBuffers=new Map,this.score=null,this.musicTimer=null,this.musicStep=0,this.musicNextTime=0,this.musicPaused=!0,this.visibilityListener=null,this.lastHoverAt=0}async unlock(){var t;if(this.unlocked){((t=this.context)==null?void 0:t.state)==="suspended"&&await this.context.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.context=new e,this._buildAudioGraph(),this.unlocked=!0,await this.context.resume().catch(()=>{}),this._startAmbient(),this._startMusic()}catch(n){console.warn("Dungeon audio unavailable",n)}}setEnabled(e){if(this.enabled=e,this.master&&this.context){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?1:0,t,.08)}e&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_buildAudioGraph(){const e=this.context;this.master=e.createGain(),this.master.gain.value=this.enabled?1:0;const t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=18,t.ratio.value=3,t.attack.value=.008,t.release.value=.24,this.master.connect(t),t.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=Bc,this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.92,this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.8,2.6);const n=e.createGain();n.gain.value=.44,this.reverb.connect(n),n.connect(this.master),this.noiseBuffer=this._makeNoiseBuffer(3.2),this.whiteNoiseBuffer=this._makeWhiteNoiseBuffer(2.4),this.scoreBuses={bass:this._makeScoreBus(.12),lute:this._makeScoreBus(.24),harp:this._makeScoreBus(.34),flute:this._makeScoreBus(.42),drum:this._makeScoreBus(.1)}}_makeScoreBus(e){const t=this.context.createGain();if(t.gain.value=1,t.connect(this.musicBus),this.reverb){const n=this.context.createGain();n.gain.value=e,t.connect(n),n.connect(this.reverb)}return t}_makeImpulse(e,t){const n=this.context.sampleRate,s=Math.floor(n*e),r=this.context.createBuffer(2,s,n);for(let a=0;a<2;a+=1){const o=r.getChannelData(a);for(let l=0;l<s;l+=1){const c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,t)*(1-c*.55)}}return r}_makeNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o+=1){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[o]=a*3.2+l*.12}return s}_makeWhiteNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}_startAmbient(){if(!this.context||this.droneNodes.length>0)return;const e=this.context,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=190,s.Q.value=.65;const r=e.createGain();r.gain.value=.042;const a=e.createOscillator();a.frequency.value=.075;const o=e.createGain();o.gain.value=.017,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(this.musicBus),n.start(t),a.start(t),this.droneNodes.push(n,a),[[36.71,"sine",.06,.055],[73.42,"sine",.027,.07],[110,"triangle",.012,.12],[146.83,"sine",.0135,.16],[174.61,"sine",.0072,.19],[220,"sine",.0044,.23]].forEach(([c,h,u,d],f)=>{const g=e.createOscillator();g.type=h,g.frequency.value=c,g.detune.value=(f%2===0?-1:1)*(d*100);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=360+f*90,_.Q.value=.4;const m=e.createGain();m.gain.value=u;const p=e.createOscillator();p.frequency.value=.035+f*.013;const M=e.createGain();M.gain.value=u*.38,p.connect(M),M.connect(m.gain),g.connect(_),_.connect(m),m.connect(this.musicBus);const E=e.createGain();E.gain.value=.16,m.connect(E),E.connect(this.reverb),g.start(t),p.start(t),this.droneNodes.push(g,p)})}_buildScore(){const e=60/kd/Hd,t=zc.length*Oc,n=Array.from({length:t},()=>[]),s=(r,a)=>n[r%t].push(a);return zc.forEach((r,a)=>{const o=a*Oc,l=Jd[r.chord];for(const[c,h,u,d]of r.mel){const f=u*e;for(const g of ef[r.lead]){const _=wr(h)*2**(g.octave??0);g.tool==="flute"?s(o+c,{tool:"flute",frequency:_,velocity:d*g.scale,duration:f}):s(o+c,{tool:"pluck",instrument:"lute",frequency:_,velocity:d*g.scale,ring:Math.min(1.95,f+.9)})}}if(r.harp)for(const[c,h,u]of Zd[r.harp])s(o+c,{tool:"pluck",instrument:"harp",frequency:wr(l[h]),velocity:u,ring:1.45});if(r.bass)for(const[c,h,u]of Kd[r.bass])s(o+c,{tool:"pluck",instrument:"bass",frequency:wr(l[h]),velocity:u,ring:.95});if(r.perc)for(const[c,h,u]of Qd[r.perc])s(o+h,{tool:"drum",hit:c,velocity:u});if(r.jingle)for(const[c,h]of jd[r.jingle])s(o+c,{tool:"jingle",velocity:h});r.bell&&s(o,{tool:"bell",frequency:wr(r.bell),gain:Wd,duration:4.4})}),{stepDuration:e,totalSteps:t,events:n}}_startMusic(){if(!this.context||this.musicTimer!=null||typeof window>"u")return;const e=this.context;this.score=this._buildScore();for(const t of this.score.events)for(const n of t)n.tool==="pluck"&&this._pluckBuffer(n.instrument,n.frequency);this.musicStep=0,this.musicNextTime=e.currentTime+.15,this.musicPaused=!1,this.visibilityListener=()=>this._handleVisibilityChange(),typeof document<"u"&&(document.addEventListener("visibilitychange",this.visibilityListener),document.hidden&&(this.musicBus.gain.value=1e-4)),this.musicTimer=window.setInterval(()=>this._tickMusic(),Vd),this._tickMusic()}_handleVisibilityChange(){if(!this.context||!this.musicBus||typeof document>"u")return;const e=this.context.currentTime,t=document.hidden;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?1e-4:Bc,e,.12),!t&&this.enabled&&this.context.state!=="running"&&this.context.state!=="closed"&&this.context.resume().catch(()=>{})}_tickMusic(){const e=this.context;if(!e||!this.score||this.musicTimer==null)return;const t=typeof document<"u"&&document.hidden;if(!this.enabled||t||e.state!=="running"){this.musicPaused=!0;return}const n=e.currentTime;if(this.musicPaused)this.musicPaused=!1,this.musicStep=0,this.musicNextTime=n+.12;else if(this.musicNextTime<n-.04){const r=Math.ceil((n-.04-this.musicNextTime)/this.score.stepDuration);this.musicStep+=r,this.musicNextTime+=r*this.score.stepDuration}const s=n+Gd;for(;this.musicNextTime<s;)this._scheduleMusicStep(this.musicStep%this.score.totalSteps,this.musicNextTime),this.musicStep+=1,this.musicNextTime+=this.score.stepDuration}_scheduleMusicStep(e,t){var s;const n=(s=this.score)==null?void 0:s.events[e];if(n)for(const r of n)this._scheduleMusicEvent(r,t)}_scheduleMusicEvent(e,t){switch(e.tool){case"pluck":this._playPluck(e,t);break;case"flute":this._playFlute(e,t);break;case"drum":this._playDrum(e.hit,t,e.velocity);break;case"jingle":this._playJingle(t,e.velocity);break;case"bell":this._bell(e.frequency,e.gain,e.duration,this.musicBus,.85,t);break}}_pluckBuffer(e,t){const n=`${e}:${t.toFixed(2)}`,s=this.pluckBuffers.get(n);if(s)return s;const r=this.context;if(!r)return null;const a=qi[e]??qi.lute,o=r.sampleRate,l=Math.max(128,Math.floor(o*a.seconds)),c=r.createBuffer(1,l,o),h=c.getChannelData(0),u=o/t,d=Math.max(1.5,u-.5),f=Math.floor(d),g=d-f,_=Math.max(2,Math.ceil(u)),m=new Float32Array(_);let p=Math.floor(t*100)*2654435761>>>0||1;const M=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296*2-1);let E=0,v=0,w=0;const y=Math.max(1,Math.floor(_*a.pluckEdge));for(let U=0;U<_;U+=1){E+=a.brightness*(M()-E);const k=E*(U<y?.32:1);m[U]=k,w+=k,v=Math.max(v,Math.abs(k))}w/=_;for(let U=0;U<_;U+=1)m[U]=(m[U]-w)*(v>1e-9?.9/v:0);const A=Math.pow(10,-3/(a.t60*t)),x=A*(1-g),T=A*g;let C=4;for(;C<f+4;)C<<=1;const L=new Float32Array(C),D=C-1;for(let U=0;U<l;U+=1){const k=U&D,Y=L[k-f&D],W=L[k-f-1&D],ee=L[k-f-2&D],q=x*.5*(Y+W)+T*.5*(W+ee),ne=(U<_?m[U]:0)+q;L[k]=ne,h[U]=ne}const z=Math.min(l,Math.floor(o*.18));for(let U=0;U<z;U+=1)h[l-1-U]*=U/z;return this.pluckBuffers.set(n,c),c}_playPluck(e,t){var d;if(!this.context||!this.enabled)return;const n=this.context,s=qi[e.instrument]?e.instrument:"lute",r=qi[s],a=this._pluckBuffer(s,e.frequency);if(!a)return;const o=Math.max(.25,Math.min(e.ring??1.4,a.duration)),l=Math.max(2e-4,r.level*e.velocity),c=n.createBufferSource();c.buffer=a;const h=n.createBiquadFilter();h.type="lowpass",h.frequency.value=r.cutoff,h.Q.value=.5;const u=n.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(l,t+.004),u.gain.setValueAtTime(l,Math.max(t+.02,t+o-.12)),u.gain.exponentialRampToValueAtTime(1e-4,t+o),c.connect(h),h.connect(u),u.connect(((d=this.scoreBuses)==null?void 0:d[s])??this.musicBus),c.start(t),c.stop(t+o+.03),this._releaseNodes(c,[c,h,u])}_playFlute(e,t){var x,T;if(!this.context||!this.enabled)return;const n=this.context,s=Math.max(.18,e.duration),r=Math.min(.065,s*.3),a=Math.min(.16,Math.max(.09,s*.3)),o=t+s,l=o+a+.04,c=Math.max(2e-4,Xd*e.velocity),h=n.createBiquadFilter();h.type="lowpass",h.frequency.value=2300+Math.min(1,e.velocity)*900,h.Q.value=.4;const u=n.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(c,t+r),u.gain.setValueAtTime(c,Math.max(t+r+.02,o-.015)),u.gain.exponentialRampToValueAtTime(1e-4,o+a),h.connect(u),u.connect(((x=this.scoreBuses)==null?void 0:x.flute)??this.musicBus);const d=n.createOscillator();d.type="triangle",d.frequency.setValueAtTime(e.frequency,t);const f=n.createGain();f.gain.value=.42;const g=n.createOscillator();g.type="sine",g.frequency.setValueAtTime(e.frequency,t);const _=n.createGain();_.gain.value=.72,d.connect(f),f.connect(h),g.connect(_),_.connect(h);const m=n.createOscillator();m.type="sine",m.frequency.value=4.7+Math.random()*.5;const p=n.createGain();p.gain.setValueAtTime(0,t),p.gain.linearRampToValueAtTime(6.5,t+Math.max(r,Math.min(.4,s*.7))),m.connect(p),p.connect(d.detune),p.connect(g.detune);const M=n.createBufferSource();M.buffer=this.whiteNoiseBuffer,M.loop=!0;const E=n.createBiquadFilter();E.type="bandpass",E.frequency.value=Math.min(5200,Math.max(1800,e.frequency*4.2)),E.Q.value=.7;const v=n.createGain(),w=c*.38,y=c*.11,A=t+Math.min(.24,s);v.gain.setValueAtTime(1e-4,t),v.gain.exponentialRampToValueAtTime(Math.max(2e-4,w),t+Math.min(.05,r)),v.gain.exponentialRampToValueAtTime(Math.max(2e-4,y),A),v.gain.setValueAtTime(Math.max(2e-4,y),Math.max(A+.01,o-.015)),v.gain.exponentialRampToValueAtTime(1e-4,o+a),M.connect(E),E.connect(v),v.connect(((T=this.scoreBuses)==null?void 0:T.flute)??this.musicBus),d.start(t),g.start(t),m.start(t),M.start(t,Math.random()*1.5),d.stop(l),g.stop(l),m.stop(l),M.stop(l),this._releaseNodes(d,[d,f,g,_,h,u,m,p,M,E,v])}_playDrum(e,t,n){var o;if(!this.context||!this.enabled)return;const s=this.context,r=((o=this.scoreBuses)==null?void 0:o.drum)??this.musicBus,a=Math.max(2e-4,qd*n);if(e==="dum"){const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(116,t),l.frequency.exponentialRampToValueAtTime(72,t+.13);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a,t+.007),c.gain.exponentialRampToValueAtTime(1e-4,t+.3),l.connect(c),c.connect(r),l.start(t),l.stop(t+.32),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"lowpass",frequency:520,endFrequency:160,q:.8,peak:a*.36,attack:.005,decay:.1})}else{const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(212,t),l.frequency.exponentialRampToValueAtTime(150,t+.055);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a*.45,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(c),c.connect(r),l.start(t),l.stop(t+.12),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"bandpass",frequency:1700,q:.9,peak:a*.5,attack:.004,decay:.062}),this._noiseBurst(t,{type:"highpass",frequency:3400,q:.7,peak:a*.2,attack:.004,decay:.05})}}_playJingle(e,t){if(!this.context||!this.enabled)return;const n=Math.max(2e-4,Yd*t);this._noiseBurst(e,{type:"highpass",frequency:5200,q:.7,peak:n,attack:.008,decay:.16}),this._noiseBurst(e+.014,{type:"bandpass",frequency:7600,q:1.6,peak:n*.7,attack:.008,decay:.1})}_noiseBurst(e,{type:t="bandpass",frequency:n=1800,endFrequency:s=null,q:r=.8,peak:a=.05,attack:o=.004,decay:l=.08,destination:c=null,loop:h=!1}){var m;if(!this.context||!this.whiteNoiseBuffer)return;const u=this.context,d=u.createBufferSource();d.buffer=this.whiteNoiseBuffer,d.loop=h;const f=u.createBiquadFilter();f.type=t,f.frequency.setValueAtTime(n,e),s!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,s),e+l),f.Q.value=r;const g=u.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+Math.min(o,l*.5)),g.gain.exponentialRampToValueAtTime(1e-4,e+l),d.connect(f),f.connect(g),g.connect(c??((m=this.scoreBuses)==null?void 0:m.drum)??this.musicBus);const _=h?Math.random()*1.5:Math.random()*Math.max(0,this.whiteNoiseBuffer.duration-.5);d.start(e,_),d.stop(e+l+.03),this._releaseNodes(d,[d,f,g])}_releaseNodes(e,t){e&&e.addEventListener("ended",()=>{for(const n of t)try{n.disconnect()}catch{}},{once:!0})}_bell(e,t=.05,n=2.5,s=null,r=.5,a=null){if(!this.context||!this.enabled)return;const o=this.context,l=a??o.currentTime,c=o.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),l+.018),c.gain.exponentialRampToValueAtTime(1e-4,l+n);const h=[c];let u=null;for(const[d,f,g]of[[1,1,"sine"],[2.01,.22,"sine"],[3.99,.075,"triangle"]]){const _=o.createOscillator();_.type=g,_.frequency.value=e*d;const m=o.createGain();m.gain.value=f,_.connect(m),m.connect(c),_.start(l),_.stop(l+n+.05),u=_,h.push(_,m)}if(c.connect(s??this.sfxBus),this.reverb){const d=o.createGain();d.gain.value=r,c.connect(d),d.connect(this.reverb),h.push(d)}this._releaseNodes(u,h)}_tone({frequency:e,endFrequency:t=null,type:n="sine",duration:s=.25,gainValue:r=.08,delay:a=0,destination:o=null,attack:l=.008}){if(!this.context||!this.enabled)return;const c=this.context,h=c.currentTime+a,u=c.createOscillator();u.type=n,u.frequency.setValueAtTime(e,h),t!=null&&u.frequency.exponentialRampToValueAtTime(Math.max(1,t),h+s);const d=c.createGain();d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),h+l),d.gain.exponentialRampToValueAtTime(1e-4,h+s),u.connect(d),d.connect(o??this.sfxBus);const f=[u,d];if(this.reverb){const g=c.createGain();g.gain.value=.22,d.connect(g),g.connect(this.reverb),f.push(g)}u.start(h),u.stop(h+s+.04),this._releaseNodes(u,f)}_noise({duration:e=.25,gainValue:t=.08,startFreq:n=900,endFreq:s=220,q:r=.8,type:a="bandpass",delay:o=0}){if(!this.context||!this.enabled||!this.noiseBuffer)return;const l=this.context,c=l.currentTime+o,h=l.createBufferSource();h.buffer=this.noiseBuffer;const u=l.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e),u.Q.value=r;const d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.012),d.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u),u.connect(d),d.connect(this.sfxBus),h.start(c,Math.random()*1.5),h.stop(c+e+.03),this._releaseNodes(h,[h,u,d])}_sfxPluck(e,t,n,s,r=.45,a=.3){if(!this.context||!this.enabled)return;const o=this.context,l=qi[e]?e:"harp",c=qi[l],h=this._pluckBuffer(l,t);if(!h)return;const u=Math.max(.2,Math.min(r,h.duration)),d=Math.max(2e-4,s),f=o.createBufferSource();f.buffer=h;const g=o.createBiquadFilter();g.type="lowpass",g.frequency.value=c.cutoff,g.Q.value=.5;const _=o.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(d,n+.004),_.gain.setValueAtTime(d,Math.max(n+.02,n+u-.12)),_.gain.exponentialRampToValueAtTime(1e-4,n+u),f.connect(g),g.connect(_),_.connect(this.sfxBus);const m=[f,g,_];if(this.reverb){const p=o.createGain();p.gain.value=a,_.connect(p),p.connect(this.reverb),m.push(p)}f.start(n),f.stop(n+u+.03),this._releaseNodes(f,m)}hover(){if(!this.context||!this.enabled)return;const e=performance.now();e-this.lastHoverAt<70||(this.lastHoverAt=e,this._tone({frequency:980,endFrequency:780,type:"sine",duration:.09,gainValue:.014}))}select(){this._tone({frequency:392,endFrequency:523.25,type:"triangle",duration:.16,gainValue:.045}),this._tone({frequency:784,endFrequency:1046.5,type:"sine",duration:.18,gainValue:.022,delay:.025})}cancel(){this._tone({frequency:330,endFrequency:247,type:"sine",duration:.12,gainValue:.028})}shuffle(){for(let e=0;e<5;e+=1)this._noise({duration:.09,gainValue:.04,startFreq:1600+e*180,endFreq:650,q:.7,delay:e*.065}),this._tone({frequency:300+e*75,type:"triangle",duration:.055,gainValue:.015,delay:.06+e*.07})}cardPlay(){this._noise({duration:.32,gainValue:.075,startFreq:1800,endFreq:320,q:.65}),this._tone({frequency:196,endFrequency:392,type:"triangle",duration:.34,gainValue:.065}),this._bell(587.33,.03,1.1,null,.55)}ward(){this._bell(880,.045,1.4,null,.6),this._tone({frequency:440,endFrequency:660,type:"sine",duration:.45,gainValue:.035}),this._noise({duration:.5,gainValue:.035,startFreq:3200,endFreq:1200,q:1.4})}cast(e="arcane"){e==="fire"?(this._noise({duration:.85,gainValue:.11,startFreq:2400,endFreq:160,q:.45}),this._tone({frequency:86,endFrequency:42,type:"sawtooth",duration:.58,gainValue:.065}),this._bell(196,.035,1.6,null,.6)):e==="ice"?([1480,1760,2093,2637].forEach((t,n)=>this._bell(t,.022,1.3+n*.2,null,.8)),this._noise({duration:.4,gainValue:.035,startFreq:5200,endFreq:1400,q:1.2})):e==="dark"?(this._tone({frequency:98,endFrequency:73.4,type:"sawtooth",duration:.9,gainValue:.06}),this._tone({frequency:207.65,endFrequency:155.56,type:"triangle",duration:.85,gainValue:.035}),this._noise({duration:.8,gainValue:.04,startFreq:430,endFreq:95,q:.8})):(this._bell(659.25,.032,1.4,null,.65),this._tone({frequency:220,endFrequency:440,type:"triangle",duration:.38,gainValue:.036}),this._noise({duration:.3,gainValue:.025,startFreq:2200,endFreq:700,q:1.1}))}impact(){this._noise({duration:.42,gainValue:.16,startFreq:620,endFreq:60,q:.5,type:"lowpass"}),this._tone({frequency:92,endFrequency:38,type:"sine",duration:.38,gainValue:.13}),this._noise({duration:.1,gainValue:.06,startFreq:3200,endFreq:800,q:.7})}heal(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._bell(e,.032,1.25,null,.75),this._tone({frequency:e,type:"sine",duration:.32,gainValue:.025,delay:t*.075})})}dice(){for(let e=0;e<4;e+=1)this._noise({duration:.045,gainValue:.055,startFreq:2800-e*320,endFreq:900,q:1.4,delay:e*.075}),this._tone({frequency:140+e*35,type:"square",duration:.035,gainValue:.025,delay:e*.075})}diceWin(){if(!this.context||!this.enabled)return;const e=this.context.currentTime,t=[[587.33,0,.034,.34],[739.99,.055,.034,.36],[880,.11,.04,.4],[1174.66,.165,.034,.52]];for(const[n,s,r,a]of t)this._sfxPluck("harp",n,e+s,r,a,.3);this._bell(880,.016,.5,null,.55,e+.11),this._bell(1174.66,.016,.56,null,.6,e+.165),this._tone({frequency:293.66,endFrequency:587.33,type:"triangle",duration:.34,gainValue:.014})}diceLose(){if(!this.context||!this.enabled)return;const e=[[220,0,.042,.28],[174.61,.085,.036,.32],[146.83,.17,.031,.42]];for(const[t,n,s,r]of e)this._tone({frequency:t,endFrequency:t*.94,type:"triangle",duration:r,gainValue:s,delay:n})}discard(){this._noise({duration:.25,gainValue:.055,startFreq:900,endFreq:220,q:.6}),this._tone({frequency:164.81,endFrequency:110,type:"triangle",duration:.2,gainValue:.035})}victory(){[293.66,369.99,440,587.33,739.99,880].forEach((e,t)=>{this._bell(e,.055,2.8,null,.85),this._tone({frequency:e,type:"triangle",duration:.75,gainValue:.026,delay:t*.11})})}defeat(){[146.83,123.47,98,73.42].forEach((e,t)=>{this._tone({frequency:e,endFrequency:e*.94,type:"triangle",duration:.9,gainValue:.055,delay:t*.22})})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fl="186",nf=0,kc=1,sf=2,qs=1,rf=2,Hs=3,ci=0,un=1,tn=2,Xn=0,Ys=1,Jt=2,Hc=3,Gc=4,af=5,fs=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,vu=204,xu=205,mf=206,gf=207,_f=208,vf=209,xf=210,Mf=211,Sf=212,yf=213,bf=214,Fo=0,Oo=1,Bo=2,ir=3,zo=4,ko=5,Ho=6,Go=7,Mu=0,Tf=1,wf=2,Nn=0,Ol=1,Bl=2,zl=3,Ra=4,kl=5,Hl=6,Gl=7,Su=300,Oi=301,Ss=302,Xa=303,qa=304,Pa=306,sr=1e3,ri=1001,Vo=1002,Zt=1003,Ef=1004,Er=1005,nn=1006,Ya=1007,Li=1008,gn=1009,yu=1010,bu=1011,rr=1012,Vl=1013,$n=1014,Gn=1015,dn=1016,Wl=1017,Xl=1018,ar=1020,Tu=35902,wu=35899,Eu=1021,Au=1022,Ln=1023,hi=1026,Ni=1027,Cu=1028,ql=1029,Bi=1030,Yl=1031,$l=1033,ha=33776,ua=33777,da=33778,fa=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,$o=36196,Jo=37492,Zo=37496,Ko=37488,Qo=37489,xa=37490,jo=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,vl=36284,Ma=36285,xl=36286,Af=3200,Ml=0,Cf=1,bi="",Yt="srgb",Sa="srgb-linear",ya="linear",ft="srgb",$a=7680,Rf=519,Pf=512,If=513,Lf=514,Jl=515,Nf=516,Df=517,Zl=518,Uf=519,Ru=35044,Vc="300 es",Vn=2e3,or=2001;function Ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){const i=lr("canvas");return i.style.display="block",i}const Wc={};function ba(...i){const e="THREE."+i.shift();console.log(e,...i)}function Pu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Pu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Pu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vs(...i){const e=i.join(" ");e in Wc||(Wc[e]=!0,qe(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const zf={[Fo]:Oo,[Bo]:Ho,[zo]:Go,[ir]:ko,[Oo]:Fo,[Ho]:Bo,[Go]:zo,[ko]:ir};class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xc=1234567;const $s=Math.PI/180,ys=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Kl(i,e){return(i%e+e)%e}function kf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hf(i,e,t){return i!==e?(t-i)/(e-i):0}function Js(i,e,t){return(1-t)*i+t*e}function Gf(i,e,t,n){return Js(i,e,1-Math.exp(-t*n))}function Vf(i,e=1){return e-Math.abs(Kl(i,e*2)-e)}function Wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yf(i,e){return i+Math.random()*(e-i)}function $f(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(Xc=i);let e=Xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zf(i){return i*$s}function Kf(i){return i*ys}function Qf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Zs={DEG2RAD:$s,RAD2DEG:ys,generateUUID:qn,clamp:et,euclideanModulo:Kl,mapLinear:kf,inverseLerp:Hf,lerp:Js,damp:Gf,pingpong:Vf,smoothstep:Wf,smootherstep:Xf,randInt:qf,randFloat:Yf,randFloatSpread:$f,seededRandom:Jf,degToRad:Zf,radToDeg:Kf,isPowerOfTwo:Qf,ceilPowerOfTwo:jf,floorPowerOfTwo:ep,setQuaternionFromProperEuler:tp,normalize:mt,denormalize:In},yc=class yc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yc.prototype.isVector2=!0;let he=yc;class Yn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bc=class bc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bc.prototype.isVector3=!0;let P=bc;const Ja=new P,qc=new Yn,Tc=class Tc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],E=s[4],v=s[7],w=s[2],y=s[5],A=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*E+l*y,r[6]=a*p+o*v+l*A,r[1]=c*_+h*M+u*w,r[4]=c*m+h*E+u*y,r[7]=c*p+h*v+u*A,r[2]=d*_+f*M+g*w,r[5]=d*m+f*E+g*y,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Za.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tc.prototype.isMatrix3=!0;let Ze=Tc;const Za=new Ze,Yc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const i={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sa]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Yc,fromXYZ:$c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Yc,fromXYZ:$c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}const at=np();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class ip{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=lr("canvas")),Yi.width=e.width,Yi.height=e.height;const s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sp=0;class Ql{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ka(s[a].image)):r.push(Ka(s[a]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let rp=0;const Qa=new P;class Kt extends Hi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=ri,s=ri,r=nn,a=Li,o=Ln,l=gn,c=Kt.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=qn(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Su;Kt.DEFAULT_ANISOTROPY=1;const wc=class wc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,v=(f+1)/2,w=(p+1)/2,y=(h+d)/4,A=(u+_)/4,x=(g+m)/4;return E>v&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=x/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;let Rt=wc;class ap extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ql(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends ap{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Iu extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ca=class Ca{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),mi.crossVectors(n,fn),mi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),mi.crossVectors(n,fn)),mi.normalize(),Ar.crossVectors(fn,mi),s[0]=mi.x,s[4]=Ar.x,s[8]=fn.x,s[1]=mi.y,s[5]=Ar.y,s[9]=fn.y,s[2]=mi.z,s[6]=Ar.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],E=n[7],v=n[11],w=n[15],y=s[0],A=s[4],x=s[8],T=s[12],C=s[1],L=s[5],D=s[9],z=s[13],U=s[2],k=s[6],Y=s[10],W=s[14],ee=s[3],q=s[7],ne=s[11],se=s[15];return r[0]=a*y+o*C+l*U+c*ee,r[4]=a*A+o*L+l*k+c*q,r[8]=a*x+o*D+l*Y+c*ne,r[12]=a*T+o*z+l*W+c*se,r[1]=h*y+u*C+d*U+f*ee,r[5]=h*A+u*L+d*k+f*q,r[9]=h*x+u*D+d*Y+f*ne,r[13]=h*T+u*z+d*W+f*se,r[2]=g*y+_*C+m*U+p*ee,r[6]=g*A+_*L+m*k+p*q,r[10]=g*x+_*D+m*Y+p*ne,r[14]=g*T+_*z+m*W+p*se,r[3]=M*y+E*C+v*U+w*ee,r[7]=M*A+E*L+v*k+w*q,r[11]=M*x+E*D+v*Y+w*ne,r[15]=M*T+E*z+v*W+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=l*f-c*d,E=o*f-c*u,v=o*d-l*u,w=a*f-c*h,y=a*d-l*h,A=a*u-o*h;return t*(_*M-m*E+p*v)-n*(g*M-m*w+p*y)+s*(g*E-_*w+p*A)-r*(g*v-_*y+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-n*a,E=t*l-s*a,v=t*c-r*a,w=n*l-s*o,y=n*c-r*o,A=s*c-r*l,x=h*_-u*g,T=h*m-d*g,C=h*p-f*g,L=u*m-d*_,D=u*p-f*_,z=d*p-f*m,U=M*z-E*D+v*L+w*C-y*T+A*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/U;return e[0]=(o*z-l*D+c*L)*k,e[1]=(s*D-n*z-r*L)*k,e[2]=(_*A-m*y+p*w)*k,e[3]=(d*y-u*A-f*w)*k,e[4]=(l*C-a*z-c*T)*k,e[5]=(t*z-s*C+r*T)*k,e[6]=(m*v-g*A-p*E)*k,e[7]=(h*A-d*v+f*E)*k,e[8]=(a*D-o*C+c*x)*k,e[9]=(n*C-t*D-r*x)*k,e[10]=(g*y-_*v+p*M)*k,e[11]=(u*v-h*y-f*M)*k,e[12]=(o*T-a*L-l*x)*k,e[13]=(t*L-n*T+s*x)*k,e[14]=(_*E-g*w-m*M)*k,e[15]=(h*w-u*E+d*M)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=l*c,E=l*h,v=l*u,w=n.x,y=n.y,A=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-v)*y,s[5]=(1-(d+p))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(g+E)*A,s[9]=(m-M)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$i.set(s[0],s[1],s[2]).length();const o=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);const c=1/a,h=1/o,u=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Vn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ca.prototype.isMatrix4=!0;let Tt=Ca;const $i=new P,Cn=new Tt,lp=new P(0,0,0),cp=new P(1,1,1),mi=new P,Ar=new P,fn=new P,Jc=new Tt,Zc=new Yn;class wn{constructor(e=0,t=0,n=0,s=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hp=0;const Kc=new P,Ji=new Yn,Kn=new Tt,Cr=new P,Rs=new P,up=new P,dp=new Yn,Qc=new P(1,0,0),jc=new P(0,1,0),eh=new P(0,0,1),th={type:"added"},fp={type:"removed"},Zi={type:"childadded",child:null},ja={type:"childremoved",child:null};class Ft extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new P,t=new wn,n=new Yn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ze}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Rs,Cr,this.up):Kn.lookAt(Cr,Rs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ft.DEFAULT_UP=new P(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xt extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function to(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Kl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=to(a,r,e+1/3),this.g=to(a,r,e),this.b=to(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return at.workingToColorSpace(en.copy(this),e),Math.round(et(en.r*255,0,255))*65536+Math.round(et(en.g*255,0,255))*256+Math.round(et(en.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Yt){at.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Rr);const n=Js(gi.h,Rr.h,t),s=Js(gi.s,Rr.s,t),r=Js(gi.l,Rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ye;Ye.NAMES=Lu;class ec{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sl extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new P,Qn=new P,no=new P,jn=new P,Ki=new P,Qi=new P,nh=new P,io=new P,so=new P,ro=new P,ao=new Rt,oo=new Rt,lo=new Rt;class bn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Qn.subVectors(n,t),no.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(Qn),l=Rn.dot(no),c=Qn.dot(Qn),h=Qn.dot(no),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ao.setScalar(0),oo.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),lo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(oo,r.y),a.addScaledVector(lo,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Qn.subVectors(e,t),Rn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,n),Qi.subVectors(r,n),io.subVectors(e,n);const l=Ki.dot(io),c=Qi.dot(io);if(l<=0&&c<=0)return t.copy(n);so.subVectors(e,s);const h=Ki.dot(so),u=Qi.dot(so);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ki,a);ro.subVectors(e,r);const f=Ki.dot(ro),g=Qi.dot(ro);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return nh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(nh,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Sr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Ir.subVectors(this.max,Ps),ji.subVectors(e.a,Ps),es.subVectors(e.b,Ps),ts.subVectors(e.c,Ps),_i.subVectors(es,ji),vi.subVectors(ts,es),Ai.subVectors(ji,ts);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ai.z,Ai.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ai.z,0,-Ai.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ai.y,Ai.x,0];return!co(t,ji,es,ts,Ir)||(t=[1,0,0,0,1,0,0,0,1],!co(t,ji,es,ts,Ir))?!1:(Lr.crossVectors(_i,vi),t=[Lr.x,Lr.y,Lr.z],co(t,ji,es,ts,Ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,Pr=new Sr,ji=new P,es=new P,ts=new P,_i=new P,vi=new P,Ai=new P,Ps=new P,Ir=new P,Lr=new P,Ci=new P;function co(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bt=new P,Nr=new he;let mp=0;class _n extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Nu extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Du extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}}const gp=new Sr,Is=new P,ho=new P;class Ia{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(ho)),this.expandByPoint(Is.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _p=0;const xn=new Tt,uo=new Ft,ns=new P,pn=new Sr,Ls=new Sr,Xt=new P;class It extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?Du:Nu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(pn.min,Ls.min),pn.expandByPoint(Xt),Xt.addVectors(pn.max,Ls.max),pn.expandByPoint(Xt)):(pn.expandByPoint(Ls.min),pn.expandByPoint(Ls.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Xt.add(ns)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new P,l[x]=new P;const c=new P,h=new P,u=new P,d=new he,f=new he,g=new he,_=new P,m=new P;function p(x,T,C){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[x].add(_),o[T].add(_),o[C].add(_),l[x].add(m),l[T].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,T=M.length;x<T;++x){const C=M[x],L=C.start,D=C.count;for(let z=L,U=L+D;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new P,v=new P,w=new P,y=new P;function A(x){w.fromBufferAttribute(s,x),y.copy(w);const T=o[x];E.copy(T),E.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(y,T);const L=v.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,L)}for(let x=0,T=M.length;x<T;++x){const C=M[x],L=C.start,D=C.count;for(let z=L,U=L+D;z<U;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new _n(d,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const an=new P;class Ta{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const fo=new P,xp=new P,Mp=new Ze;class si{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=fo.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(fo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Mp.getNormalMatrix(e),s=this.coplanarPoint(fo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sp=0;class Gi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Ys,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=xu,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zi extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let is;const Ns=new P,ss=new P,rs=new P,as=new he,Ds=new he,Uu=new Tt,Dr=new P,Us=new P,Ur=new P,ih=new he,po=new he,sh=new he;class bs extends Ft{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vp(t,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new Ta(n,3,0,!1)),is.setAttribute("uv",new Ta(n,2,3,!1))}this.geometry=is,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Fr(Dr.set(-.5,-.5,0),rs,a,ss,s,r),Fr(Us.set(.5,-.5,0),rs,a,ss,s,r),Fr(Ur.set(.5,.5,0),rs,a,ss,s,r),ih.set(0,0),po.set(1,0),sh.set(1,1);let o=e.ray.intersectTriangle(Dr,Us,Ur,!1,Ns);if(o===null&&(Fr(Us.set(-.5,.5,0),rs,a,ss,s,r),po.set(0,1),o=e.ray.intersectTriangle(Dr,Ur,Us,!1,Ns),o===null))return;const l=e.ray.origin.distanceTo(Ns);l<e.near||l>e.far||t.push({distance:l,point:Ns.clone(),uv:bn.getInterpolation(Ns,Dr,Us,Ur,ih,po,sh,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Fr(i,e,t,n,s,r){as.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*as.x-s*as.y,Ds.y=s*as.x+r*as.y):Ds.copy(as),i.copy(e),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(Uu)}const ti=new P,mo=new P,Or=new P,Br=new P;class tc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mo.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(mo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),l=-Br.dot(Or),c=Br.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mo).addScaledVector(Or,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,v=Math.abs(l),w=Math.abs(c),y=Math.abs(h);let A,x,T,C,L,D,z,U,k,Y,W,ee;if(v>=w&&v>=y?(T=l,D=u,k=g,ee=p,l>=0?(A=c,x=h,C=d,L=f,z=_,U=m,Y=M,W=E):(A=h,x=c,C=f,L=d,z=m,U=_,Y=E,W=M)):w>=y?(T=c,D=d,k=_,ee=M,c>=0?(A=h,x=l,C=f,L=u,z=m,U=g,Y=E,W=p):(A=l,x=h,C=u,L=f,z=g,U=m,Y=p,W=E)):(T=h,D=f,k=m,ee=E,h>=0?(A=l,x=c,C=u,L=d,z=g,U=_,Y=p,W=M):(A=c,x=l,C=d,L=u,z=_,U=g,Y=M,W=p)),T===0)return null;const q=A/T,ne=x/T,se=1/T,De=C-q*D,Re=L-ne*D,Je=z-q*k,$e=U-ne*k,nt=Y-q*ee,Z=W-ne*ee,Q=nt*$e-Z*Je,$=De*Z-Re*nt,pe=Je*Re-$e*De;if(s){if(Q<0||$<0||pe<0)return null}else if((Q<0||$<0||pe<0)&&(Q>0||$>0||pe>0))return null;const fe=Q+$+pe;if(fe===0)return null;const ge=se*(Q*D+$*k+pe*ee);return(fe>0?ge<0:ge>0)?null:this.at(ge/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rh=new Tt,Ri=new tc,zr=new Ia,ah=new P,kr=new P,Hr=new P,Gr=new P,go=new P,Vr=new P,oh=new P,Wr=new P;class vt extends Ft{constructor(e=new It,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(go.fromBufferAttribute(u,e),a?Vr.addScaledVector(go,h):Vr.addScaledVector(go.sub(t),h))}t.add(Vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(zr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(zr,ah)===null||Ri.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(rh.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=E;v<w;v+=3){const y=o.getX(v),A=o.getX(v+1),x=o.getX(v+2);s=Xr(this,p,e,n,c,h,u,y,A,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);s=Xr(this,a,e,n,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=E;v<w;v+=3){const y=v,A=v+1,x=v+2;s=Xr(this,p,e,n,c,h,u,y,A,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,E=m+1,v=m+2;s=Xr(this,a,e,n,c,h,u,M,E,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function yp(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Wr);return c<t.near||c>t.far?null:{distance:c,point:Wr.clone(),object:i}}function Xr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,kr),i.getVertexPosition(l,Hr),i.getVertexPosition(c,Gr);const h=yp(i,e,t,n,kr,Hr,Gr,oh);if(h){const u=new P;bn.getBarycoord(oh,kr,Hr,Gr,u),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,u,new he)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,u,new he)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};bn.getNormal(kr,Hr,Gr,d.normal),h.face=d,h.barycoord=u}return h}class bp extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Zt,h=Zt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pi=new Ia,Tp=new he(.5,.5),qr=new P;class nc{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],E=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-M).normalize(),s[1].setComponents(c+a,f+h,p+g,w+M).normalize(),s[2].setComponents(c+o,f+u,p+_,w+E).normalize(),s[3].setComponents(c-o,f-u,p-_,w-E).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,w-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-v).normalize(),t===Vn)s[5].setComponents(c+l,f+d,p+m,w+v).normalize();else if(t===or)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Tp.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(qr.x=s.normal.x>0?e.max.x:e.min.x,qr.y=s.normal.y>0?e.max.y:e.min.y,qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ic extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lh=new Tt,yl=new tc,Yr=new Ia,$r=new P;class Fu extends Ft{constructor(e=new It,t=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;lh.copy(s).invert(),yl.copy(e.ray).applyMatrix4(lh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);$r.fromBufferAttribute(u,m),ch($r,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)$r.fromBufferAttribute(u,g),ch($r,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ch(i,e,t,n,s,r,a){const o=yl.distanceSqToPoint(i);if(o<t){const l=new P;yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ou extends Kt{constructor(e=[],t=Oi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wp extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cr extends Kt{constructor(e,t,n=$n,s,r,a,o=Zt,l=Zt,c,h=hi,u=1){if(h!==hi&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ep extends cr{constructor(e,t=$n,n=Oi,s,r,a=Zt,o=Zt,l,c=hi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bu extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vi extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(_,m,p,M,E,v,w,y,A,x,T){const C=v/A,L=w/x,D=v/2,z=w/2,U=y/2,k=A+1,Y=x+1;let W=0,ee=0;const q=new P;for(let ne=0;ne<Y;ne++){const se=ne*L-z;for(let De=0;De<k;De++){const Re=De*C-D;q[_]=Re*M,q[m]=se*E,q[p]=U,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[p]=y>0?1:-1,h.push(q.x,q.y,q.z),u.push(De/A),u.push(1-ne/x),W+=1}}for(let ne=0;ne<x;ne++)for(let se=0;se<A;se++){const De=d+se+k*ne,Re=d+se+k*(ne+1),Je=d+(se+1)+k*(ne+1),$e=d+(se+1)+k*ne;l.push(De,Re,$e),l.push(Re,Je,$e),ee+=6}o.addGroup(f,ee,T),f+=ee,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wa extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,_=s+1,m=new P,p=new P;for(let M=0;M<=g;M++){let E=0,v=0,w=0,y=0;if(M<=n){const T=M/n,C=T*Math.PI/2;v=-h-e*Math.cos(C),w=e*Math.sin(C),y=-e*Math.cos(C),E=T*u}else if(M<=n+r){const T=(M-n)/r;v=-h+T*t,w=e,y=0,E=u+T*d}else{const T=(M-n-r)/n,C=T*Math.PI/2;v=h+e*Math.sin(C),w=e*Math.cos(C),y=e*Math.sin(C),E=u+d+T*u}const A=Math.max(0,Math.min(1,E/f));let x=0;M===0?x=.5/s:M===g&&(x=-.5/s);for(let T=0;T<=s;T++){const C=T/s,L=C*Math.PI*2,D=Math.sin(L),z=Math.cos(L);p.x=-w*z,p.y=v,p.z=w*D,o.push(p.x,p.y,p.z),m.set(-w*z,y,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+x,A)}if(M>0){const T=(M-1)*_;for(let C=0;C<s;C++){const L=T+C,D=T+C+1,z=M*_+C,U=M*_+C+1;a.push(L,D,z),a.push(D,U,z)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class La extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pt extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function M(){const v=new P,w=new P;let y=0;const A=(t-e)/n;for(let x=0;x<=r;x++){const T=[],C=x/r,L=C*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,U=z*l+o,k=Math.sin(U),Y=Math.cos(U);w.x=L*k,w.y=-C*n+m,w.z=L*Y,u.push(w.x,w.y,w.z),v.set(k,A,Y).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-C),T.push(g++)}_.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){const C=_[T][x],L=_[T+1][x],D=_[T+1][x+1],z=_[T][x+1];(e>0||T!==0)&&(h.push(C,L,z),y+=3),(t>0||T!==r-1)&&(h.push(L,D,z),y+=3)}c.addGroup(p,y,0),p+=y}function E(v){const w=g,y=new he,A=new P;let x=0;const T=v===!0?e:t,C=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;const L=g;for(let D=0;D<=s;D++){const U=D/s*l+o,k=Math.cos(U),Y=Math.sin(U);A.x=T*Y,A.y=m*C,A.z=T*k,u.push(A.x,A.y,A.z),d.push(0,C,0),y.x=k*.5+.5,y.y=Y*.5*C+.5,f.push(y.x,y.y),g++}for(let D=0;D<s;D++){const z=w+D,U=L+D;v===!0?h.push(U,U+1,z):h.push(U+1,U,z),x+=3}c.addGroup(p,x,v===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ps extends pt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ps(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Na extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const E=new P,v=new P,w=new P;for(let y=0;y<t.length;y+=3)f(t[y+0],E),f(t[y+1],v),f(t[y+2],w),l(E,v,w,M)}function l(M,E,v,w){const y=w+1,A=[];for(let x=0;x<=y;x++){A[x]=[];const T=M.clone().lerp(v,x/y),C=E.clone().lerp(v,x/y),L=y-x;for(let D=0;D<=L;D++)D===0&&x===y?A[x][D]=T:A[x][D]=T.clone().lerp(C,D/L)}for(let x=0;x<y;x++)for(let T=0;T<2*(y-x)-1;T++){const C=Math.floor(T/2);T%2===0?(d(A[x][C+1]),d(A[x+1][C]),d(A[x][C])):(d(A[x][C+1]),d(A[x+1][C+1]),d(A[x+1][C]))}}function c(M){const E=new P;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){const M=new P;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const v=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(v,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const E=a[M+0],v=a[M+2],w=a[M+4],y=Math.max(E,v,w),A=Math.min(E,v,w);y>.9&&A<.1&&(E<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,E){const v=M*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){const M=new P,E=new P,v=new P,w=new P,y=new he,A=new he,x=new he;for(let T=0,C=0;T<r.length;T+=9,C+=6){M.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),y.set(a[C+0],a[C+1]),A.set(a[C+2],a[C+3]),x.set(a[C+4],a[C+5]),w.copy(M).add(E).add(v).divideScalar(3);const L=m(w);_(y,C+0,M,L),_(A,C+2,E,L),_(x,C+4,v,L)}}function _(M,E,v,w){w<0&&M.x===1&&(a[E]=M.x-1),v.x===0&&v.z===0&&(a[E]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.vertices,e.indices,e.radius,e.detail)}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,s=[],r=[],a=[],o=new P,l=new Tt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sc extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ap extends sc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const hh=new P,uh=new P,_o=new rc,vo=new rc,xo=new rc;class Cp extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(uh.subVectors(s[0],s[1]).add(s[0]),c=uh);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(hh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),_o.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),vo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),xo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_o.calc(l),vo.calc(l),xo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Rp(i,e){const t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function Ks(i,e,t,n){return Rp(i,e)+Pp(i,t)+Ip(i,n)}function Lp(i,e){const t=1-i;return t*t*t*e}function Np(i,e){const t=1-i;return 3*t*t*i*e}function Dp(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function Qs(i,e,t,n,s){return Lp(i,e)+Np(i,t)+Dp(i,n)+Up(i,s)}class zu extends Jn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(e,s.x,r.x,a.x,o.x),Qs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fp extends Jn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(e,s.x,r.x,a.x,o.x),Qs(e,s.y,r.y,a.y,o.y),Qs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ku extends Jn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Op extends Jn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends Jn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bp extends Jn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y),Ks(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(dh(o,l.x,c.x,h.x,u.x),dh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var bl=Object.freeze({__proto__:null,ArcCurve:Ap,CatmullRomCurve3:Cp,CubicBezierCurve:zu,CubicBezierCurve3:Fp,EllipseCurve:sc,LineCurve:ku,LineCurve3:Op,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Bp,SplineCurve:Gu});class zp extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new bl[s.type]().fromJSON(s))}return this}}class fh extends zp{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ku(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Hu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new zu(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new sc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vu extends fh{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new fh().fromJSON(s))}return this}}function kp(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Wu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return hr(r,a,t,o,l,c,0),a}function Wu(i,e,t,n,s){let r;if(s===nm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ph(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ph(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(dr(r),r=r.next),r}function ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||Pt(t.prev,t,t.next)===0)){if(dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Gp(i,n,s,r):Hp(i)){e.push(l.i,i.i,c.i),dr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vp(ki(i),e),hr(i,e,t,n,s,r,2)):a===2&&Wp(i,e,t,n,s,r):hr(ki(i),e,t,n,s,r,1);break}}}function Hp(i){const e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Gs(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),p=Tl(f,g,e,t,n),M=Tl(_,m,e,t,n);let E=i.prevZ,v=i.nextZ;for(;E&&E.z>=p&&v&&v.z<=M;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Gs(o,h,l,u,c,d,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Gs(o,h,l,u,c,d,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,l,u,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ts(n,s)&&qu(n,t,t.next,s)&&ur(n,s)&&ur(s,n)&&(e.push(n.i,t.i,s.i),dr(t),dr(t.next),t=i=s),t=t.next}while(t!==i);return ki(t)}function Wp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let l=Yu(a,o);a=ki(a,a.next),l=ki(l,l.next),hr(a,e,t,n,s,r,0),hr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Wu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(qp);for(let r=0;r<s.length;r++)t=Yp(s[r],t);return t}function qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yp(i,e){const t=$p(i,e);if(!t)return e;const n=Yu(t,i);return ki(n,n.next),ki(t,t.next)}function $p(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);ur(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Jp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Jp(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Tl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xu(i,e,t,n,s,r,a,o)}function jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!em(i,e)&&(ur(i,e)&&ur(e,i)&&tm(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Ts(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function qu(i,e,t,n){const s=Zr(Pt(i,e,t)),r=Zr(Pt(i,e,n)),a=Zr(Pt(t,n,i)),o=Zr(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Jr(i,t,e)||r===0&&Jr(i,n,e)||a===0&&Jr(t,i,n)||o===0&&Jr(t,e,n))}function Jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zr(i){return i>0?1:i<0?-1:0}function em(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ur(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function tm(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yu(i,e){const t=wl(i.i,i.x,i.y),n=wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ph(i,e,t,n){const s=wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class im{static triangulate(e,t,n=2){return kp(e,t,n)}}class ms{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ms.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];mh(e),gh(n,e);let a=e.length;t.forEach(mh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gh(n,t[l]);const o=im.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function mh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ac extends It{constructor(e=new Vu([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sm;let E,v=!1,w,y,A,x;if(p){E=p.getSpacedPoints(h),v=!0,d=!1;const K=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,K),y=new P,A=new P,x=new P}d||(m=0,f=0,g=0,_=0);const T=o.extractPoints(c);let C=T.shape;const L=T.holes;if(!ms.isClockWise(C)){C=C.reverse();for(let K=0,ie=L.length;K<ie;K++){const oe=L[K];ms.isClockWise(oe)&&(L[K]=oe.reverse())}}function z(K){const oe=10000000000000001e-36;let ce=K[0];for(let re=1;re<=K.length;re++){const ue=re%K.length,ve=K[ue],Ae=ve.x-ce.x,Ve=ve.y-ce.y,N=Ae*Ae+Ve*Ve,lt=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ce.x),Math.abs(ce.y)),tt=oe*lt*lt;if(N<=tt){K.splice(ue,1),re--;continue}ce=ve}}z(C),L.forEach(z);const U=L.length,k=C;for(let K=0;K<U;K++){const ie=L[K];C=C.concat(ie)}function Y(K,ie,oe){return ie||ot("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,oe)}const W=C.length;function ee(K,ie,oe){let ce,re,ue;const ve=K.x-ie.x,Ae=K.y-ie.y,Ve=oe.x-K.x,N=oe.y-K.y,lt=ve*ve+Ae*Ae,tt=ve*N-Ae*Ve;if(Math.abs(tt)>Number.EPSILON){const R=Math.sqrt(lt),S=Math.sqrt(Ve*Ve+N*N),H=ie.x-Ae/R,X=ie.y+ve/R,j=oe.x-N/S,_e=oe.y+Ve/S,xe=((j-H)*N-(_e-X)*Ve)/(ve*N-Ae*Ve);ce=H+ve*xe-K.x,re=X+Ae*xe-K.y;const te=ce*ce+re*re;if(te<=2)return new he(ce,re);ue=Math.sqrt(te/2)}else{let R=!1;ve>Number.EPSILON?Ve>Number.EPSILON&&(R=!0):ve<-Number.EPSILON?Ve<-Number.EPSILON&&(R=!0):Math.sign(Ae)===Math.sign(N)&&(R=!0),R?(ce=-Ae,re=ve,ue=Math.sqrt(lt)):(ce=ve,re=Ae,ue=Math.sqrt(lt/2))}return new he(ce/ue,re/ue)}const q=[];for(let K=0,ie=k.length,oe=ie-1,ce=K+1;K<ie;K++,oe++,ce++)oe===ie&&(oe=0),ce===ie&&(ce=0),q[K]=ee(k[K],k[oe],k[ce]);const ne=[];let se,De=q.concat();for(let K=0,ie=U;K<ie;K++){const oe=L[K];se=[];for(let ce=0,re=oe.length,ue=re-1,ve=ce+1;ce<re;ce++,ue++,ve++)ue===re&&(ue=0),ve===re&&(ve=0),se[ce]=ee(oe[ce],oe[ue],oe[ve]);ne.push(se),De=De.concat(se)}let Re;if(m===0)Re=ms.triangulateShape(k,L);else{const K=[],ie=[];for(let oe=0;oe<m;oe++){const ce=oe/m,re=f*Math.cos(ce*Math.PI/2),ue=g*Math.sin(ce*Math.PI/2)+_;for(let ve=0,Ae=k.length;ve<Ae;ve++){const Ve=Y(k[ve],q[ve],ue);$(Ve.x,Ve.y,-re),ce===0&&K.push(Ve)}for(let ve=0,Ae=U;ve<Ae;ve++){const Ve=L[ve];se=ne[ve];const N=[];for(let lt=0,tt=Ve.length;lt<tt;lt++){const R=Y(Ve[lt],se[lt],ue);$(R.x,R.y,-re),ce===0&&N.push(R)}ce===0&&ie.push(N)}}Re=ms.triangulateShape(K,ie)}const Je=Re.length,$e=g+_;for(let K=0;K<W;K++){const ie=d?Y(C[K],De[K],$e):C[K];v?(A.copy(w.normals[0]).multiplyScalar(ie.x),y.copy(w.binormals[0]).multiplyScalar(ie.y),x.copy(E[0]).add(A).add(y),$(x.x,x.y,x.z)):$(ie.x,ie.y,0)}for(let K=1;K<=h;K++)for(let ie=0;ie<W;ie++){const oe=d?Y(C[ie],De[ie],$e):C[ie];v?(A.copy(w.normals[K]).multiplyScalar(oe.x),y.copy(w.binormals[K]).multiplyScalar(oe.y),x.copy(E[K]).add(A).add(y),$(x.x,x.y,x.z)):$(oe.x,oe.y,u/h*K)}for(let K=m-1;K>=0;K--){const ie=K/m,oe=f*Math.cos(ie*Math.PI/2),ce=g*Math.sin(ie*Math.PI/2)+_;for(let re=0,ue=k.length;re<ue;re++){const ve=Y(k[re],q[re],ce);$(ve.x,ve.y,u+oe)}for(let re=0,ue=L.length;re<ue;re++){const ve=L[re];se=ne[re];for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){const N=Y(ve[Ae],se[Ae],ce);v?$(N.x,N.y+E[h-1].y,E[h-1].x+oe):$(N.x,N.y,u+oe)}}}nt(),Z();function nt(){const K=s.length/3;if(d){let ie=0,oe=W*ie;for(let ce=0;ce<Je;ce++){const re=Re[ce];pe(re[2]+oe,re[1]+oe,re[0]+oe)}ie=h+m*2,oe=W*ie;for(let ce=0;ce<Je;ce++){const re=Re[ce];pe(re[0]+oe,re[1]+oe,re[2]+oe)}}else{for(let ie=0;ie<Je;ie++){const oe=Re[ie];pe(oe[2],oe[1],oe[0])}for(let ie=0;ie<Je;ie++){const oe=Re[ie];pe(oe[0]+W*h,oe[1]+W*h,oe[2]+W*h)}}n.addGroup(K,s.length/3-K,0)}function Z(){const K=s.length/3;let ie=0;Q(k,ie),ie+=k.length;for(let oe=0,ce=L.length;oe<ce;oe++){const re=L[oe];Q(re,ie),ie+=re.length}n.addGroup(K,s.length/3-K,1)}function Q(K,ie){let oe=K.length;for(;--oe>=0;){const ce=oe;let re=oe-1;re<0&&(re=K.length-1);for(let ue=0,ve=h+m*2;ue<ve;ue++){const Ae=W*ue,Ve=W*(ue+1),N=ie+ce+Ae,lt=ie+re+Ae,tt=ie+re+Ve,R=ie+ce+Ve;fe(N,lt,tt,R)}}}function $(K,ie,oe){l.push(K),l.push(ie),l.push(oe)}function pe(K,ie,oe){ge(K),ge(ie),ge(oe);const ce=s.length/3,re=M.generateTopUV(n,s,ce-3,ce-2,ce-1);Ue(re[0]),Ue(re[1]),Ue(re[2])}function fe(K,ie,oe,ce){ge(K),ge(ie),ge(ce),ge(ie),ge(oe),ge(ce);const re=s.length/3,ue=M.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Ue(ue[0]),Ue(ue[1]),Ue(ue[3]),Ue(ue[1]),Ue(ue[2]),Ue(ue[3])}function ge(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ue(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bl[s.type]().fromJSON(s)),new ac(n,e.options)}}const sm={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-g),new he(_,1-p)]:[new he(o,1-l),new he(h,1-u),new he(f,1-g),new he(m,1-p)]}};function rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class oc extends Na{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oc(e.radius,e.detail)}}class lc extends It{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new he,f=new P,g=new P,_=new P;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=t;M++){const E=n+M*h*s,v=Math.sin(E),w=Math.cos(E);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*w,a.push(u.x,u.y,u.z),d.x=M/t,d.y=y/(e.length-1),o.push(d.x,d.y);const A=l[3*y+0]*v,x=l[3*y+1],T=l[3*y+0]*w;c.push(A,x,T)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){const v=E+M*e.length,w=v,y=v+e.length,A=v+e.length+1,x=v+1;r.push(w,y,x),r.push(A,x,y)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.points,e.segments,e.phiStart,e.phiLength)}}class gs extends Na{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gs(e.radius,e.detail)}}class Ht extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let E=0;E<c;E++){const v=E*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const E=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),y=M+1+c*p;f.push(E,v,y),f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.widthSegments,e.heightSegments)}}class fr extends It{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new P,g=new he;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,E=M,v=M+n+1,w=M+n+2,y=M+1;o.push(E,v,y),o.push(v,w,y)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $t extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],E=p/n,v=a+E*o,w=e*Math.cos(v),y=Math.sqrt(e*e-w*w);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let x=0;x<=t;x++){const T=x/t,C=s+T*r;u.x=-y*Math.cos(C),u.y=w,u.z=y*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+A,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const E=h[p][M+1],v=h[p][M],w=h[p+1][M],y=h[p+1][M+1];(p!==0||a>0)&&f.push(E,v,y),(p!==n-1||l<Math.PI)&&f.push(v,w,y)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kt extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new P,f=new P,g=new P;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let p=0;p<=s;p++){const M=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(p,M,v),l.push(M,E,v)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ws(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_h(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=ws(i[t]);for(const s in n)e[s]=n[s]}return e}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $u(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const pr={clone:ws,merge:on};var om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ju extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Et extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cm extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hm extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class um extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class dm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fm=new dm;class cc{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const os=new WeakMap;class pm extends cc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Mo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=os.get(a);u===void 0&&(u=[],os.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=lr("img");function l(){h(),t&&t(this);const u=os.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}os.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Mo.remove(`image:${e}`);const d=os.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class El extends cc{constructor(e){super(e)}load(e,t,n,s){const r=new Kt,a=new pm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yr extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mm extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const So=new Tt,xh=new P,Mh=new P;class hc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),Mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){So.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(So,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kr=new P,Qr=new Yn,Bn=new P;class Zu extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,Qr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Qr,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,Qr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Qr,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xi=new P,Sh=new he,yh=new he;class ln extends Zu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,yh),t.subVectors(yh,Sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gm extends hc{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class bh extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class _m extends hc{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Vs extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _m}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Da extends Zu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vm extends hc{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yo extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new vm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class xm extends yr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ls=-90,cs=1;class Mm extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new ln(ls,cs,e,t);r.layers=this.layers,this.add(r);const a=new ln(ls,cs,e,t);a.layers=this.layers,this.add(a);const o=new ln(ls,cs,e,t);o.layers=this.layers,this.add(o);const l=new ln(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new ln(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sm extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ym{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function bm(){this._document.hidden===!1&&this.reset()}const Th=new Tt;class Ku{constructor(e,t,n=0,s=1/0){this.ray=new tc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(e,t=!0,n=[]){return Al(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Al(e[s],this,n,t);return n.sort(wh),n}}function wh(i,e){return i.distance-e.distance}function Al(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Al(r[a],e,t,!0)}}const Ec=class Ec{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ec.prototype.isMatrix2=!0;let Eh=Ec;function Ah(i,e,t,n){const s=Tm(n);switch(t){case Eu:return i*e;case Cu:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case Yl:return i*e*2/s.components*s.byteLength;case Au:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Jo:case Ko:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case xa:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(i){switch(i){case gn:case yu:return{byteLength:1,components:1};case rr:case bu:case dn:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case $n:case Vl:case Gn:return{byteLength:4,components:1};case Tu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fl}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wm(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,T0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,F0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ng=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$g=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Em,alphahash_pars_fragment:Am,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Nm,batching_pars_vertex:Dm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:$m,common:Jm,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Qm,displacementmap_vertex:jm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:v0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:_0,lights_toon_fragment:x0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:y0,lights_physical_fragment:b0,lights_physical_pars_fragment:T0,lights_fragment_begin:w0,lights_fragment_maps:E0,lights_fragment_end:A0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:L0,map_fragment:N0,map_pars_fragment:D0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:H0,morphtarget_pars_vertex:G0,morphtarget_vertex:V0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:$0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:j0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:vg,tonemapping_pars_fragment:xg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:yg,uv_pars_vertex:bg,uv_vertex:Tg,worldpos_vertex:wg,background_vert:Eg,background_frag:Ag,backgroundCube_vert:Cg,backgroundCube_frag:Rg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Ng,distance_vert:Dg,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Hg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:$g,meshphong_frag:Jg,meshphysical_vert:Zg,meshphysical_frag:Kg,meshtoon_vert:Qg,meshtoon_frag:jg,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Hn={basic:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:on([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:on([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:on([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:on([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:on([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:on([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:on([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:on([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:on([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:on([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Hn.physical={uniforms:on([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const jr={r:0,b:0,g:0},a_=new Tt,ju=new Ze;ju.set(-1,0,0,0,1,0,0,0,1);function o_(i,e,t,n,s,r){const a=new Ye(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){const v=M.backgroundBlurriness>0;E=e.get(E,v)}return E}function g(M){let E=!1;const v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,E){const v=f(E);v&&(v.isCubeTexture||v.mapping===Pa)?(c===void 0&&(c=new vt(new Vi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ws(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=at.getTransfer(v.colorSpace)!==ft,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new vt(new Ht(2,2),new sn({name:"BackgroundMaterial",uniforms:ws(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(jr,$u(i)),t.buffers.color.setClear(jr.r,jr.g,jr.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function l_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(L,D,z,U,k){let Y=!1;const W=u(L,U,z,D);r!==W&&(r=W,c(r.object)),Y=f(L,U,z,k),Y&&g(L,U,z,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(L,D,z,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,z,U){const k=U.wireframe===!0;let Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);const W=L.isInstancedMesh===!0?L.id:0;let ee=Y[W];ee===void 0&&(ee={},Y[W]=ee);let q=ee[z.id];q===void 0&&(q={},ee[z.id]=q);let ne=q[k];return ne===void 0&&(ne=d(l()),q[k]=ne),ne}function d(L){const D=[],z=[],U=[];for(let k=0;k<t;k++)D[k]=0,z[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,D,z,U){const k=r.attributes,Y=D.attributes;let W=0;const ee=z.getAttributes();for(const q in ee)if(ee[q].location>=0){const se=k[q];let De=Y[q];if(De===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(De=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(De=L.instanceColor)),se===void 0||se.attribute!==De||De&&se.data!==De.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function g(L,D,z,U){const k={},Y=D.attributes;let W=0;const ee=z.getAttributes();for(const q in ee)if(ee[q].location>=0){let se=Y[q];se===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));const De={};De.attribute=se,se&&se.data&&(De.data=se.data),k[q]=De,W++}r.attributes=k,r.attributesNum=W,r.index=U}function _(){const L=r.newAttributes;for(let D=0,z=L.length;D<z;D++)L[D]=0}function m(L){p(L,0)}function p(L,D){const z=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;z[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),k[L]!==D&&(i.vertexAttribDivisor(L,D),k[L]=D)}function M(){const L=r.newAttributes,D=r.enabledAttributes;for(let z=0,U=D.length;z<U;z++)D[z]!==L[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function E(L,D,z,U,k,Y,W){W===!0?i.vertexAttribIPointer(L,D,z,k,Y):i.vertexAttribPointer(L,D,z,U,k,Y)}function v(L,D,z,U){_();const k=U.attributes,Y=z.getAttributes(),W=D.defaultAttributeValues;for(const ee in Y){const q=Y[ee];if(q.location>=0){let ne=k[ee];if(ne===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ne!==void 0){const se=ne.normalized,De=ne.itemSize,Re=e.get(ne);if(Re===void 0)continue;const Je=Re.buffer,$e=Re.type,nt=Re.bytesPerElement,Z=$e===i.INT||$e===i.UNSIGNED_INT||ne.gpuType===Vl;if(ne.isInterleavedBufferAttribute){const Q=ne.data,$=Q.stride,pe=ne.offset;if(Q.isInstancedInterleavedBuffer){for(let fe=0;fe<q.locationSize;fe++)p(q.location+fe,Q.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let fe=0;fe<q.locationSize;fe++)E(q.location+fe,De/q.locationSize,$e,se,$*nt,(pe+De/q.locationSize*fe)*nt,Z)}else{if(ne.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,ne.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Q=0;Q<q.locationSize;Q++)E(q.location+Q,De/q.locationSize,$e,se,De*nt,De/q.locationSize*Q*nt,Z)}}else if(W!==void 0){const se=W[ee];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(q.location,se);break;case 3:i.vertexAttrib3fv(q.location,se);break;case 4:i.vertexAttrib4fv(q.location,se);break;default:i.vertexAttrib1fv(q.location,se)}}}}M()}function w(){T();for(const L in n){const D=n[L];for(const z in D){const U=D[z];for(const k in U){const Y=U[k];for(const W in Y)h(Y[W].object),delete Y[W];delete U[k]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const D=n[L.id];for(const z in D){const U=D[z];for(const k in U){const Y=U[k];for(const W in Y)h(Y[W].object),delete Y[W];delete U[k]}}delete n[L.id]}function A(L){for(const D in n){const z=n[D];for(const U in z){const k=z[U];if(k[L.id]===void 0)continue;const Y=k[L.id];for(const W in Y)h(Y[W].object),delete Y[W];delete k[L.id]}}}function x(L){for(const D in n){const z=n[D],U=L.isInstancedMesh===!0?L.id:0,k=z[U];if(k!==void 0){for(const Y in k){const W=k[Y];for(const ee in W)h(W[ee].object),delete W[ee];delete k[Y]}delete z[U],Object.keys(z).length===0&&delete n[D]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function c_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==gn&&A!==Gn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,maxSamples:w,samples:y}}function u_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new si,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,E=M*4;let v=p.clippingState||null;l.value=v,v=h(g,d,E,f);for(let w=0;w!==E;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(u[E]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const _s=4,d_=6,f_=20,p_=256,Fs=new Da,Ch=new Ye;let bo=null,To=0,wo=0,Eo=!1;const m_=new P,Ii=new P;class Cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=m_}=r;bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,To,wo),this._renderer.xr.enabled=Eo,e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:dn,format:Ln,colorSpace:Sa,depthBuffer:!1},s=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=g_(r)),this._blurMaterial=v_(r,e,t),this._ggxMaterial=__(r,e,t)}return s}_compileMaterial(e){const t=new vt(new It,e);this._renderer.compile(t,Fs)}_sceneToCubeUV(e,t,n,s,r){const l=new ln(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ch),u.toneMapping=Nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Vi,new Ut({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Ch),p=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const w=this._cubeSize;hs(s,v*w,E>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(_,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Oi||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;hs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-_s?n-g+_s:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,hs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Fs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,hs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Fs)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const h=this._sizeLods[s],u=3*h*(s>this._lodMax-_s?s-this._lodMax+_s:0),d=4*(this._cubeSize-h);hs(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,Fs)}}function g_(i){const e=[],t=[];let n=i;const s=i-_s+1+d_;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,g=new Float32Array(f*d*u),_=new Float32Array(f*d*u);for(let p=0;p<u;p++){const M=p%3*2/3-1,E=p>2?0:-1,v=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];g.set(v,f*d*p);for(let w=0;w<d;w++){const y=h[w*2]*2-1,A=h[w*2+1]*2-1;p===0?Ii.set(1,A,y):p===1?Ii.set(-y,1,-A):p===2?Ii.set(-y,A,1):p===3?Ii.set(-1,A,-y):p===4?Ii.set(-y,-1,A):Ii.set(y,A,-1),Ii.toArray(_,(p*d+w)*f)}}const m=new It;m.setAttribute("position",new _n(g,f)),m.setAttribute("outputDirection",new _n(_,f)),t.push(new vt(m,null)),n>_s&&n--}return{lodMeshes:t,sizeLods:e}}function Rh(i,e,t){const n=new cn(i,e,t);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function __(i,e,t){return new sn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ua(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function v_(i,e,t){return new sn({name:"SphericalGaussianBlur",defines:{SAMPLES:f_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ua(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ph(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ih(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ua(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ed extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ou(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vi(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Xn});r.uniforms.tEquirect.value=t;const a=new vt(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=nn),new Mm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function x_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Xa||f===qa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new ed(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===Xa||f===qa,_=f===Oi||f===Ss;if(g||_){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Cl(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Cl(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Xa?d.mapping=Oi:f===qa&&(d.mapping=Ss),d}function l(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function M_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&vs("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const M=f.array;_=f.version;for(let E=0,v=M.length;E<v;E+=3){const w=M[E+0],y=M[E+1],A=M[E+2];d.push(w,y,y,A,A,w)}}else{const M=g.array;_=g.version;for(let E=0,v=M.length/3-1;E<v;E+=3){const w=E+0,y=E+1,A=E+2;d.push(w,y,y,A,A,w)}}const m=new(g.count>=65535?Du:Nu)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function y_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,e,t){const n=new WeakMap,s=new Rt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*w*4*u),A=new Iu(y,v,w,u);A.type=Gn,A.needsUpdate=!0;const x=E*4;for(let C=0;C<u;C++){const L=m[C],D=p[C],z=M[C],U=v*w*4*C;for(let k=0;k<L.count;k++){const Y=k*x;f===!0&&(s.fromBufferAttribute(L,k),y[U+Y+0]=s.x,y[U+Y+1]=s.y,y[U+Y+2]=s.z,y[U+Y+3]=0),g===!0&&(s.fromBufferAttribute(D,k),y[U+Y+4]=s.x,y[U+Y+5]=s.y,y[U+Y+6]=s.z,y[U+Y+7]=0),_===!0&&(s.fromBufferAttribute(z,k),y[U+Y+8]=s.x,y[U+Y+9]=s.y,y[U+Y+10]=s.z,y[U+Y+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new he(v,w)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function w_(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const E_={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function A_(i,e,t,n,s,r){const a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new It;c.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new st([0,2,0,0,2,0],2));const h=new Ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vt(c,h),d=new Da(-1,1,1,-1,0,1);let f=null,g=null,_=!1,m,p=null,M=[],E=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let y=0;y<M.length;y++){const A=M[y];A.setSize&&A.setSize(v,w)}},this.setEffects=function(v){M=v,E=M.length>0&&M[0].isRenderPass===!0;const w=a.width,y=a.height;M.length>0&&o===null&&(o=new cn(w,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(w,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const x=M[A];x.setSize&&x.setSize(w,y)}},this.begin=function(v,w){if(_||v.toneMapping===Nn&&M.length===0)return!1;if(p=w,w!==null){const y=w.width,A=w.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return E===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Nn,!0},this.hasRenderPass=function(){return E},this.end=function(v,w){v.toneMapping=m,_=!0;let y=a,A=o;for(let x=0;x<M.length;x++){const T=M[x];T.enabled!==!1&&(T.render(v,A,y,w),T.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},at.getTransfer(f)===ft&&(h.defines.SRGB_TRANSFER="");const x=E_[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(p),v.render(u,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const td=new Kt,Rl=new cr(1,1),nd=new Iu,id=new op,sd=new Ou,Lh=[],Nh=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function As(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function L_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Wt(t,n)}}function N_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Wt(t,n)}}function D_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),Wt(t,n)}}function U_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function H_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function G_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function V_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rl.compareFunction=t.isReversedDepthBuffer()?Zl:Jl,r=Rl):r=td,t.setTexture2D(e||r,s)}function W_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function X_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sd,s)}function q_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function Y_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return N_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function $_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){const t=As(e,this.size,2);i.uniform2fv(this.addr,t)}function Z_(i,e){const t=As(e,this.size,3);i.uniform3fv(this.addr,t)}function K_(i,e){const t=As(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){const t=As(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j_(i,e){const t=As(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ev(i,e){const t=As(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tv(i,e){i.uniform1iv(this.addr,e)}function nv(i,e){i.uniform2iv(this.addr,e)}function iv(i,e){i.uniform3iv(this.addr,e)}function sv(i,e){i.uniform4iv(this.addr,e)}function rv(i,e){i.uniform1uiv(this.addr,e)}function av(i,e){i.uniform2uiv(this.addr,e)}function ov(i,e){i.uniform3uiv(this.addr,e)}function lv(i,e){i.uniform4uiv(this.addr,e)}function cv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl:a=td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function uv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sd,r[a])}function dv(i,e,t){const n=this.cache,s=e.length,r=Fa(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function fv(i){switch(i){case 5126:return $_;case 35664:return J_;case 35665:return Z_;case 35666:return K_;case 35674:return Q_;case 35675:return j_;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}class pv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y_(t.type)}}class mv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}}class gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function _v(i,e,t){const n=i.name,s=n.length;for(Ao.lastIndex=0;;){const r=Ao.exec(n),a=Ao.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oh(t,c===void 0?new pv(o,i,e):new mv(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gv(o),Oh(t,u)),t=u}}}class pa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_v(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vv=37297;let xv=0;function Mv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zh=new Ze;function Sv(i){at._getMatrix(zh,at.workingColorSpace,i);const e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(e),o)}else return r}function yv(i,e){const t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const bv={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[Ra]:"ACESFilmic",[Hl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function Tv(i,e){const t=bv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new P;function wv(){at.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Av(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ws(i){return i!==""}function Hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(Rv,Iv)}const Pv=new Map;function Iv(i,e){let t=je[e];if(t===void 0){const n=Pv.get(e);if(n!==void 0)t=je[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Pl(t)}const Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(Lv,Nv)}function Nv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Dv={[qs]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Uv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fv={[Oi]:"ENVMAP_TYPE_CUBE",[Ss]:"ENVMAP_TYPE_CUBE",[Pa]:"ENVMAP_TYPE_CUBE_UV"};function Ov(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Fv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Bv={[Ss]:"ENVMAP_MODE_REFRACTION"};function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kv={[Mu]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kv[i.combine]||"ENVMAP_BLENDING_NONE"}function Gv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Uv(t),c=Ov(t),h=zv(t),u=Hv(t),d=Gv(t),f=Ev(t),g=Av(r),_=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?je.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),a=Pl(a),a=Hh(a,t),a=Gh(a,t),o=Pl(o),o=Hh(o,t),o=Gh(o,t),a=Vh(a),o=Vh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+m+a,v=M+p+o,w=Bh(s,s.VERTEX_SHADER,E),y=Bh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,y),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(y)||"",k=D.trim(),Y=z.trim(),W=U.trim();let ee=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,y);else{const ne=kh(s,w,"vertex"),se=kh(s,y,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+ne+`
`+se)}else k!==""?qe("WebGLProgram: Program Info Log:",k):(Y===""||W==="")&&(q=!1);q&&(L.diagnostics={runnable:ee,programLog:k,vertexShader:{log:Y,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(y),x=new pa(s,_),T=Cv(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,vv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=y,this}let Wv=0;class Xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qv(e),t.set(e,n)),n}}class qv{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}}function Yv(i){return i===Bi||i===xa||i===Ma}function $v(i,e,t,n,s,r){const a=new jl,o=new Xv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,T,C,L,D,z){const U=L.fog,k=D.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ee=e.get(x.envMap||Y,W),q=ee&&ee.mapping===Pa?ee.image.height:null,ne=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,De=se!==void 0?se.length:0;let Re=0;k.morphAttributes.position!==void 0&&(Re=1),k.morphAttributes.normal!==void 0&&(Re=2),k.morphAttributes.color!==void 0&&(Re=3);let Je,$e,nt,Z;if(ne){const St=Hn[ne];Je=St.vertexShader,$e=St.fragmentShader}else{Je=x.vertexShader,$e=x.fragmentShader;const St=o.getVertexShaderStage(x),ut=o.getFragmentShaderStage(x);o.update(x,St,ut),nt=St.id,Z=ut.id}const Q=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,ge=!!x.map,Ue=!!x.matcap,K=!!ee,ie=!!x.aoMap,oe=!!x.lightMap,ce=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,ue=!!x.displacementMap,ve=!!x.emissiveMap,Ae=!!x.metalnessMap,Ve=!!x.roughnessMap,N=x.anisotropy>0,lt=x.clearcoat>0,tt=x.dispersion>0,R=x.retroreflectivity>0,S=x.iridescence>0,H=x.sheen>0,X=x.transmission>0,j=N&&!!x.anisotropyMap,_e=lt&&!!x.clearcoatMap,xe=lt&&!!x.clearcoatNormalMap,te=lt&&!!x.clearcoatRoughnessMap,le=S&&!!x.iridescenceMap,Me=S&&!!x.iridescenceThicknessMap,ke=H&&!!x.sheenColorMap,Te=H&&!!x.sheenRoughnessMap,Se=!!x.specularMap,He=!!x.specularColorMap,We=!!x.specularIntensityMap,Ke=X&&!!x.transmissionMap,B=X&&!!x.thicknessMap,ye=!!x.gradientMap,ae=!!x.alphaMap,be=x.alphaTest>0,Pe=!!x.alphaHash,de=!!x.extensions;let Ge=Nn;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=i.toneMapping);const Be={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:$e,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ge,matcap:Ue,envMap:K,envMapMode:K&&ee.mapping,envMapCubeUVHeight:q,aoMap:ie,lightMap:oe,bumpMap:ce,normalMap:re,displacementMap:ue,emissiveMap:ve,normalMapObjectSpace:re&&x.normalMapType===Cf,normalMapTangentSpace:re&&x.normalMapType===Ml,packedNormalMap:re&&x.normalMapType===Ml&&Yv(x.normalMap.format),metalnessMap:Ae,roughnessMap:Ve,anisotropy:N,anisotropyMap:j,clearcoat:lt,clearcoatMap:_e,clearcoatNormalMap:xe,clearcoatRoughnessMap:te,dispersion:tt,retroreflection:R,iridescence:S,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:H,sheenColorMap:ke,sheenRoughnessMap:Te,specularMap:Se,specularColorMap:He,specularIntensityMap:We,transmission:X,transmissionMap:Ke,thicknessMap:B,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:be,alphaHash:Pe,combine:x.combine,mapUv:ge&&g(x.map.channel),aoMapUv:ie&&g(x.aoMap.channel),lightMapUv:oe&&g(x.lightMap.channel),bumpMapUv:ce&&g(x.bumpMap.channel),normalMapUv:re&&g(x.normalMap.channel),displacementMapUv:ue&&g(x.displacementMap.channel),emissiveMapUv:ve&&g(x.emissiveMap.channel),metalnessMapUv:Ae&&g(x.metalnessMap.channel),roughnessMapUv:Ve&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:_e&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Te&&g(x.sheenRoughnessMap.channel),specularMapUv:Se&&g(x.specularMap.channel),specularColorMapUv:He&&g(x.specularColorMap.channel),specularIntensityMapUv:We&&g(x.specularIntensityMap.channel),transmissionMapUv:Ke&&g(x.transmissionMap.channel),thicknessMapUv:B&&g(x.thicknessMap.channel),alphaMapUv:ae&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||N),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(ge||ae),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Re,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ge&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:de&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&x.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function m(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(T,x),M(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function M(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){const T=f[x.type];let C;if(T){const L=Hn[T];C=pr.clone(L.uniforms)}else C=x.uniforms;return C}function v(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new Vv(i,T,x,s),c.push(C),h.set(T,C)),C}function w(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:v,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:A}}function Jv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=g,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=p),e++,M}function l(d,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);const E=o(d,f,g,_,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,_,m,p){const M=o(d,f,g,_,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||Zv),n.length>1&&n.sort(f||Xh),s.length>1&&s.sort(f||Xh)}function u(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Kv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function jv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){const e=new Qv,t=jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Tt,a=new Tt;function o(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,E=0,v=0,w=0,y=0,A=0,x=0,T=0,C=0;c.sort(tx);for(let D=0,z=c.length;D<z;D++){const U=c[D],k=U.color,Y=U.intensity,W=U.distance;let ee=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Bi?ee=U.shadow.map.texture:ee=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(U.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(U.sh.coefficients[q],Y);C++}else if(U.isSunLight){const q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=ee;const De=ne.getViewportCount();for(let Re=0;Re<De;Re++)n.sunShadowMatrix[_+Re]=ne.getMatrix(Re),n.sunShadowCascade[_+Re]=ne._cascadeData[Re];_+=De,g++}n.sun[f]=q,f++}else if(U.isDirectionalLight){const q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=U.shadow.matrix,w++}n.directional[m]=q,m++}else if(U.isSpotLight){const q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(k).multiplyScalar(Y),q.distance=W,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,n.spot[M]=q;const ne=U.shadow;if(U.map&&(n.spotLightMap[x]=U.map,x++,ne.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[M]=ne.matrix,U.castShadow){const se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[M]=se,n.spotShadowMap[M]=ee,A++}M++}else if(U.isRectAreaLight){const q=e.get(U);q.color.copy(k).multiplyScalar(Y),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=q,E++}else if(U.isPointLight){const q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){const ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=ee,n.pointShadowMatrix[p]=U.shadow.matrix,y++}n.point[p]=q,p++}else if(U.isHemisphereLight){const q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(Y),q.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[v]=q,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==M||L.rectAreaLength!==E||L.hemiLength!==v||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==A||L.numSpotMaps!==x||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=M,L.rectAreaLength=E,L.hemiLength=v,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=A,L.numSpotMaps=x,L.numLightProbes=C,n.version=ex++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=0;const p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){const v=c[M];if(v.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),u++}else if(v.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Yh(i){const e=new nx(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function ix(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yh(i),e.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ax=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ox=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$h=new Tt,Os=new P,Co=new P;function lx(i,e,t){let n=new nc;const s=new he,r=new he,a=new Rt,o=new hm,l=new um,c={},h=t.maxTextureSize,u={[ci]:un,[un]:ci,[tn]:tn},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let p=this.type;this.render=function(y,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===rf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==this.type;z&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=y.length;U<k;U++){const Y=y[U],W=Y.shadow;if(W===void 0){qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ee=W.getFrameExtents();s.multiply(ee),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||z===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Hs){if(Y.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new cn(s.x,s.y,{format:Bi,type:dn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new cr(s.x,s.y,Gn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=hi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt}else Y.isPointLight?(W.map=new ed(s.x),W.map.depthTexture=new Ep(s.x,$n)):(W.map=new cn(s.x,s.y),W.map.depthTexture=new cr(s.x,s.y,$n)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=hi,this.type===qs?(W.map.depthTexture.compareFunction=q?Zl:Jl,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,x);for(let se=0;se<ne;se++){const De=W.getCamera(se);if(Y.isPointLight){const Re=W.camera,Je=W.matrix,$e=Y.distance||Re.far;$e!==Re.far&&(Re.far=$e,Re.updateProjectionMatrix()),Os.setFromMatrixPosition(Y.matrixWorld),Re.position.copy(Os),Co.copy(Re.position),Co.add(ax[se]),Re.up.copy(ox[se]),Re.lookAt(Co),Re.updateMatrixWorld(),Je.makeTranslation(-Os.x,-Os.y,-Os.z),$h.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),W._frustum.setFromProjectionMatrix($h,Re.coordinateSystem,Re.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,se),i.clear();else{se===0&&(i.setRenderTarget(W.map),i.clear());const Re=W.getViewport(se);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),D.viewport(a)}n=W.getFrustum(se),v(A,x,De,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Hs&&M(W,x),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,C,L)};function M(y,A){const x=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new cn(s.x,s.y,{format:Bi,type:dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(A,null,x,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(A,null,x,f,_,null)}function E(y,A,x,T){let C=null;const L=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)C=L;else if(C=x.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=C.uuid,z=A.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let k=U[z];k===void 0&&(k=C.clone(),U[z]=k,A.addEventListener("dispose",w)),C=k}if(C.visible=A.visible,C.wireframe=A.wireframe,T===Hs?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:u[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=i.properties.get(C);D.light=x}return C}function v(y,A,x,T,C){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Hs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);const z=e.update(y),U=y.material;if(Array.isArray(U)){const k=z.groups;for(let Y=0,W=k.length;Y<W;Y++){const ee=k[Y],q=U[ee.materialIndex];if(q&&q.visible){const ne=E(y,q,T,C);y.onBeforeShadow(i,y,A,x,z,ne,ee),i.renderBufferDirect(x,null,z,ne,y,ee),y.onAfterShadow(i,y,A,x,z,ne,ee)}}}else if(U.visible){const k=E(y,U,T,C);y.onBeforeShadow(i,y,A,x,z,k,null),i.renderBufferDirect(x,null,z,k,y,null),y.onAfterShadow(i,y,A,x,z,k,null)}}const D=y.children;for(let z=0,U=D.length;z<U;z++)v(D[z],A,x,T,C)}function w(y){y.target.removeEventListener("dispose",w);for(const x in c){const T=c[x],C=y.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function cx(i,e){function t(){let B=!1;const ye=new Rt;let ae=null;const be=new Rt(0,0,0,0);return{setMask:function(Pe){ae!==Pe&&!B&&(i.colorMask(Pe,Pe,Pe,Pe),ae=Pe)},setLocked:function(Pe){B=Pe},setClear:function(Pe,de,Ge,Be,St){St===!0&&(Pe*=Be,de*=Be,Ge*=Be),ye.set(Pe,de,Ge,Be),be.equals(ye)===!1&&(i.clearColor(Pe,de,Ge,Be),be.copy(ye))},reset:function(){B=!1,ae=null,be.set(-1,0,0,0)}}}function n(){let B=!1,ye=!1,ae=null,be=null,Pe=null;return{setReversed:function(de){if(ye!==de){const Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ye=de;const Be=Pe;Pe=null,this.setClear(Be)}},getReversed:function(){return ye},setTest:function(de){de?Q(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(de){ae!==de&&!B&&(i.depthMask(de),ae=de)},setFunc:function(de){if(ye&&(de=zf[de]),be!==de){switch(de){case Fo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=de}},setLocked:function(de){B=de},setClear:function(de){Pe!==de&&(Pe=de,ye&&(de=1-de),i.clearDepth(de))},reset:function(){B=!1,ae=null,be=null,Pe=null,ye=!1}}}function s(){let B=!1,ye=null,ae=null,be=null,Pe=null,de=null,Ge=null,Be=null,St=null;return{setTest:function(ut){B||(ut?Q(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(ut){ye!==ut&&!B&&(i.stencilMask(ut),ye=ut)},setFunc:function(ut,An,Fn){(ae!==ut||be!==An||Pe!==Fn)&&(i.stencilFunc(ut,An,Fn),ae=ut,be=An,Pe=Fn)},setOp:function(ut,An,Fn){(de!==ut||Ge!==An||Be!==Fn)&&(i.stencilOp(ut,An,Fn),de=ut,Ge=An,Be=Fn)},setLocked:function(ut){B=ut},setClear:function(ut){St!==ut&&(i.clearStencil(ut),St=ut)},reset:function(){B=!1,ye=null,ae=null,be=null,Pe=null,de=null,Ge=null,Be=null,St=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,E=null,v=null,w=null,y=null,A=null,x=new Ye(0,0,0),T=0,C=!1,L=null,D=null,z=null,U=null,k=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ee=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ee>=2);let ne=null,se={};const De=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Je=new Rt().fromArray(De),$e=new Rt().fromArray(Re);function nt(B,ye,ae,be){const Pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(B,de),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ye+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return de}const Z={};Z[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(ir),ce(!1),re(kc),Q(i.CULL_FACE),ie(Xn);function Q(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function $(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function pe(B,ye){return d[B]!==ye?(i.bindFramebuffer(B,ye),d[B]=ye,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ye),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function fe(B,ye){let ae=g,be=!1;if(B){ae=f.get(ye),ae===void 0&&(ae=[],f.set(ye,ae));const Pe=B.textures;if(ae.length!==Pe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ge=Pe.length;de<Ge;de++)ae[de]=i.COLOR_ATTACHMENT0+de;ae.length=Pe.length,be=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,be=!0);be&&i.drawBuffers(ae)}function ge(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const Ue={[fs]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Ue[cf]=i.MIN,Ue[hf]=i.MAX;const K={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[vu]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(B,ye,ae,be,Pe,de,Ge,Be,St,ut){if(B===Xn){m===!0&&($(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),B!==af){if(B!==p||ut!==C){if((M!==fs||w!==fs)&&(i.blendEquation(i.FUNC_ADD),M=fs,w=fs),ut)switch(B){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",B);break}else switch(B){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",B);break}E=null,v=null,y=null,A=null,x.set(0,0,0),T=0,p=B,C=ut}return}Pe=Pe||ye,de=de||ae,Ge=Ge||be,(ye!==M||Pe!==w)&&(i.blendEquationSeparate(Ue[ye],Ue[Pe]),M=ye,w=Pe),(ae!==E||be!==v||de!==y||Ge!==A)&&(i.blendFuncSeparate(K[ae],K[be],K[de],K[Ge]),E=ae,v=be,y=de,A=Ge),(Be.equals(x)===!1||St!==T)&&(i.blendColor(Be.r,Be.g,Be.b,St),x.copy(Be),T=St),p=B,C=!1}function oe(B,ye){B.side===tn?$(i.CULL_FACE):Q(i.CULL_FACE);let ae=B.side===un;ye&&(ae=!ae),ce(ae),B.blending===Ys&&B.transparent===!1?ie(Xn):ie(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const be=B.stencilWrite;o.setTest(be),be&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ve(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function re(B){B!==nf?(Q(i.CULL_FACE),B!==D&&(B===kc?i.cullFace(i.BACK):B===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),D=B}function ue(B){B!==z&&(W&&i.lineWidth(B),z=B)}function ve(B,ye,ae){B?(Q(i.POLYGON_OFFSET_FILL),(U!==ye||k!==ae)&&(U=ye,k=ae,a.getReversed()&&(ye=-ye),i.polygonOffset(ye,ae))):$(i.POLYGON_OFFSET_FILL)}function Ae(B){B?Q(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Ve(B){B===void 0&&(B=i.TEXTURE0+Y-1),ne!==B&&(i.activeTexture(B),ne=B)}function N(B,ye,ae){ae===void 0&&(ne===null?ae=i.TEXTURE0+Y-1:ae=ne);let be=se[ae];be===void 0&&(be={type:void 0,texture:void 0},se[ae]=be),(be.type!==B||be.texture!==ye)&&(ne!==ae&&(i.activeTexture(ae),ne=ae),i.bindTexture(B,ye||Z[B]),be.type=B,be.texture=ye)}function lt(){const B=se[ne];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function S(){try{i.texSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function H(){try{i.texSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function _e(){try{i.texStorage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function xe(){try{i.texStorage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function te(){try{i.texImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function le(){try{i.texImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function Me(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function ke(B,ye){u[B]!==ye&&(i.pixelStorei(B,ye),u[B]=ye)}function Te(B){Je.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Je.copy(B))}function Se(B){$e.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),$e.copy(B))}function He(B,ye){let ae=c.get(ye);ae===void 0&&(ae=new WeakMap,c.set(ye,ae));let be=ae.get(B);be===void 0&&(be=i.getUniformBlockIndex(ye,B.name),ae.set(B,be))}function We(B,ye){const be=c.get(ye).get(B);l.get(ye)!==be&&(i.uniformBlockBinding(ye,be,B.__bindingPointIndex),l.set(ye,be))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,se={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,E=null,v=null,w=null,y=null,A=null,x=new Ye(0,0,0),T=0,C=!1,L=null,D=null,z=null,U=null,k=null,Je.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:$,bindFramebuffer:pe,drawBuffers:fe,useProgram:ge,setBlending:ie,setMaterial:oe,setFlipSided:ce,setCullFace:re,setLineWidth:ue,setPolygonOffset:ve,setScissorTest:Ae,activeTexture:Ve,bindTexture:N,unbindTexture:lt,compressedTexImage2D:tt,compressedTexImage3D:R,texImage2D:te,texImage3D:le,pixelStorei:ke,getParameter:Me,updateUBOMapping:He,uniformBlockBinding:We,texStorage2D:_e,texStorage3D:xe,texSubImage2D:S,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:j,scissor:Te,viewport:Se,reset:Ke}}function hx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):lr("canvas")}function m(R,S,H){let X=1;const j=tt(R);if((j.width>H||j.height>H)&&(X=H/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _e=Math.floor(X*j.width),xe=Math.floor(X*j.height);d===void 0&&(d=_(_e,xe));const te=S?_(_e,xe):d;return te.width=_e,te.height=xe,te.getContext("2d").drawImage(R,0,0,_e,xe),qe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+_e+"x"+xe+")."),te}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,H,X,j,_e=!1){if(R!==null){if(i[R]!==void 0)return i[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;X&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===i.RED&&(H===i.FLOAT&&(te=i.R32F),H===i.HALF_FLOAT&&(te=i.R16F),H===i.UNSIGNED_BYTE&&(te=i.R8),H===i.UNSIGNED_SHORT&&xe&&(te=xe.R16_EXT),H===i.SHORT&&xe&&(te=xe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.R8UI),H===i.UNSIGNED_SHORT&&(te=i.R16UI),H===i.UNSIGNED_INT&&(te=i.R32UI),H===i.BYTE&&(te=i.R8I),H===i.SHORT&&(te=i.R16I),H===i.INT&&(te=i.R32I)),S===i.RG&&(H===i.FLOAT&&(te=i.RG32F),H===i.HALF_FLOAT&&(te=i.RG16F),H===i.UNSIGNED_BYTE&&(te=i.RG8),H===i.UNSIGNED_SHORT&&xe&&(te=xe.RG16_EXT),H===i.SHORT&&xe&&(te=xe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RG8UI),H===i.UNSIGNED_SHORT&&(te=i.RG16UI),H===i.UNSIGNED_INT&&(te=i.RG32UI),H===i.BYTE&&(te=i.RG8I),H===i.SHORT&&(te=i.RG16I),H===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGB8UI),H===i.UNSIGNED_SHORT&&(te=i.RGB16UI),H===i.UNSIGNED_INT&&(te=i.RGB32UI),H===i.BYTE&&(te=i.RGB8I),H===i.SHORT&&(te=i.RGB16I),H===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),H===i.UNSIGNED_INT&&(te=i.RGBA32UI),H===i.BYTE&&(te=i.RGBA8I),H===i.SHORT&&(te=i.RGBA16I),H===i.INT&&(te=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&xe&&(te=xe.RGB16_EXT),H===i.SHORT&&xe&&(te=xe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),S===i.RGBA){const le=_e?ya:at.getTransfer(j);H===i.FLOAT&&(te=i.RGBA32F),H===i.HALF_FLOAT&&(te=i.RGBA16F),H===i.UNSIGNED_BYTE&&(te=le===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&xe&&(te=xe.RGBA16_EXT),H===i.SHORT&&xe&&(te=xe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function w(R,S){let H;return R?S===null||S===$n||S===ar?H=i.DEPTH24_STENCIL8:S===Gn?H=i.DEPTH32F_STENCIL8:S===rr&&(H=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$n||S===ar?H=i.DEPTH_COMPONENT24:S===Gn?H=i.DEPTH_COMPONENT32F:S===rr&&(H=i.DEPTH_COMPONENT16),H}function y(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function x(R){const S=R.target;S.removeEventListener("dispose",x),L(S)}function T(R){const S=n.get(R);if(S.__webglInit===void 0)return;const H=R.source,X=f.get(H);if(X){const j=X[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(R),Object.keys(X).length===0&&f.delete(H)}n.remove(R)}function C(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const H=R.source,X=f.get(H);delete X[S.__cacheKey],a.memory.textures--}function L(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let j=0;j<S.__webglFramebuffer[X].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[X][j]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=R.textures;for(let X=0,j=H.length;X<j;X++){const _e=n.get(H[X]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(H[X])}n.remove(R)}let D=0;function z(){D=0}function U(){return D}function k(R){D=R}function Y(){const R=D;return R>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function W(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ee(R,S){const H=n.get(R);if(R.isVideoTexture&&N(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const X=R.image;if(X===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function q(R,S){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function ne(R,S){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function se(R,S){const H=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&H.__version!==R.version){pe(H,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const De={[sr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},Re={[Zt]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Je={[Pf]:i.NEVER,[Uf]:i.ALWAYS,[If]:i.LESS,[Jl]:i.LEQUAL,[Lf]:i.EQUAL,[Zl]:i.GEQUAL,[Nf]:i.GREATER,[Df]:i.NOTEQUAL};function $e(R,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===nn||S.magFilter===Ya||S.magFilter===Er||S.magFilter===Li||S.minFilter===nn||S.minFilter===Ya||S.minFilter===Er||S.minFilter===Li)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,De[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,De[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,De[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zt||S.minFilter!==Er&&S.minFilter!==Li||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const X=S.source;let j=f.get(X);j===void 0&&(j={},f.set(X,j));const _e=W(S);if(_e!==R.__cacheKey){j[_e]===void 0&&(j[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[_e].usedTimes++;const xe=j[R.__cacheKey];xe!==void 0&&(j[R.__cacheKey].usedTimes--,xe.usedTimes===0&&C(S)),R.__cacheKey=_e,R.__webglTexture=j[_e].texture}return H}function Z(R,S,H){return Math.floor(Math.floor(R/H)/S)}function Q(R,S,H,X){const _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,X,S.data);else{_e.sort((ke,Te)=>ke.start-Te.start);let xe=0;for(let ke=1;ke<_e.length;ke++){const Te=_e[xe],Se=_e[ke],He=Te.start+Te.count,We=Z(Se.start,S.width,4),Ke=Z(Te.start,S.width,4);Se.start<=He+1&&We===Ke&&Z(Se.start+Se.count-1,S.width,4)===We?Te.count=Math.max(Te.count,Se.start+Se.count-Te.start):(++xe,_e[xe]=Se)}_e.length=xe+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ke=0,Te=_e.length;ke<Te;ke++){const Se=_e[ke],He=Math.floor(Se.start/4),We=Math.ceil(Se.count/4),Ke=He%S.width,B=Math.floor(He/S.width),ye=We,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ke,B,ye,ae,H,X,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function $(R,S,H){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);const j=nt(R,S),_e=S.source;t.bindTexture(X,R.__webglTexture,i.TEXTURE0+H);const xe=n.get(_e);if(_e.version!==xe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ae=at.getPrimaries(at.workingColorSpace),be=S.colorSpace===bi?null:at.getPrimaries(S.colorSpace),Pe=S.colorSpace===bi||ae===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let le=m(S.image,!1,s.maxTextureSize);le=lt(S,le);const Me=r.convert(S.format,S.colorSpace),ke=r.convert(S.type);let Te=v(S.internalFormat,Me,ke,S.normalized,S.colorSpace,S.isVideoTexture);$e(X,S);let Se;const He=S.mipmaps,We=S.isVideoTexture!==!0,Ke=xe.__version===void 0||j===!0,B=_e.dataReady,ye=y(S,le);if(S.isDepthTexture)Te=w(S.format===Ni,S.type),Ke&&(We?t.texStorage2D(i.TEXTURE_2D,1,Te,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Te,le.width,le.height,0,Me,ke,null));else if(S.isDataTexture)if(He.length>0){We&&Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Te,He[0].width,He[0].height);for(let ae=0,be=He.length;ae<be;ae++)Se=He[ae],We?B&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,ae,Te,Se.width,Se.height,0,Me,ke,Se.data);S.generateMipmaps=!1}else We?(Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Te,le.width,le.height),B&&Q(S,le,Me,ke)):t.texImage2D(i.TEXTURE_2D,0,Te,le.width,le.height,0,Me,ke,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){We&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Te,He[0].width,He[0].height,le.depth);for(let ae=0,be=He.length;ae<be;ae++)if(Se=He[ae],S.format!==Ln)if(Me!==null)if(We){if(B)if(S.layerUpdates.size>0){const Pe=Ah(Se.width,Se.height,S.format,S.type);for(const de of S.layerUpdates){const Ge=Se.data.subarray(de*Pe/Se.data.BYTES_PER_ELEMENT,(de+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,de,Se.width,Se.height,1,Me,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,le.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Te,Se.width,Se.height,le.depth,0,Se.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Se.width,Se.height,le.depth,Me,ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Te,Se.width,Se.height,le.depth,0,Me,ke,Se.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{We&&Ke&&t.texStorage2D(i.TEXTURE_2D,ye,Te,He[0].width,He[0].height);for(let ae=0,be=He.length;ae<be;ae++)Se=He[ae],S.format!==Ln?Me!==null?We?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Te,Se.width,Se.height,0,Se.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?B&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Se.width,Se.height,Me,ke,Se.data):t.texImage2D(i.TEXTURE_2D,ae,Te,Se.width,Se.height,0,Me,ke,Se.data)}else if(S.isDataArrayTexture)if(We){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Te,le.width,le.height,le.depth),B)if(S.layerUpdates.size>0){const ae=Ah(le.width,le.height,S.format,S.type);for(const be of S.layerUpdates){const Pe=le.data.subarray(be*ae/le.data.BYTES_PER_ELEMENT,(be+1)*ae/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,le.width,le.height,1,Me,ke,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,ke,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,le.width,le.height,le.depth,0,Me,ke,le.data);else if(S.isData3DTexture)We?(Ke&&t.texStorage3D(i.TEXTURE_3D,ye,Te,le.width,le.height,le.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,ke,le.data)):t.texImage3D(i.TEXTURE_3D,0,Te,le.width,le.height,le.depth,0,Me,ke,le.data);else if(S.isFramebufferTexture){if(Ke)if(We)t.texStorage2D(i.TEXTURE_2D,ye,Te,le.width,le.height);else{let ae=le.width,be=le.height;for(let Pe=0;Pe<ye;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Te,ae,be,0,Me,ke,null),ae>>=1,be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),le.parentNode!==ae){ae.appendChild(le),u.add(S),ae.onpaint=be=>{const Pe=be.changedElements;for(const de of u)Pe.includes(de.image)&&(de.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{const Pe=i.RGBA,de=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,de,Ge,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(We&&Ke){const ae=tt(He[0]);t.texStorage2D(i.TEXTURE_2D,ye,Te,ae.width,ae.height)}for(let ae=0,be=He.length;ae<be;ae++)Se=He[ae],We?B&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Me,ke,Se):t.texImage2D(i.TEXTURE_2D,ae,Te,Me,ke,Se);S.generateMipmaps=!1}else if(We){if(Ke){const ae=tt(le);t.texStorage2D(i.TEXTURE_2D,ye,Te,ae.width,ae.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,le)}else t.texImage2D(i.TEXTURE_2D,0,Te,Me,ke,le);p(S)&&M(X),xe.__version=_e.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pe(R,S,H){if(S.image.length!==6)return;const X=nt(R,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const _e=n.get(j);if(j.version!==_e.__version||X===!0){t.activeTexture(i.TEXTURE0+H);const xe=at.getPrimaries(at.workingColorSpace),te=S.colorSpace===bi?null:at.getPrimaries(S.colorSpace),le=S.colorSpace===bi||xe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Me=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let de=0;de<6;de++)!Me&&!ke?Te[de]=m(S.image[de],!0,s.maxCubemapSize):Te[de]=ke?S.image[de].image:S.image[de],Te[de]=lt(S,Te[de]);const Se=Te[0],He=r.convert(S.format,S.colorSpace),We=r.convert(S.type),Ke=v(S.internalFormat,He,We,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,ye=_e.__version===void 0||X===!0,ae=j.dataReady;let be=y(S,Se);$e(i.TEXTURE_CUBE_MAP,S);let Pe;if(Me){B&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ke,Se.width,Se.height);for(let de=0;de<6;de++){Pe=Te[de].mipmaps;for(let Ge=0;Ge<Pe.length;Ge++){const Be=Pe[Ge];S.format!==Ln?He!==null?B?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,Be.width,Be.height,He,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,Ke,Be.width,Be.height,0,Be.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,Be.width,Be.height,He,We,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,Ke,Be.width,Be.height,0,He,We,Be.data)}}}else{if(Pe=S.mipmaps,B&&ye){Pe.length>0&&be++;const de=tt(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ke,de.width,de.height)}for(let de=0;de<6;de++)if(ke){B?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Te[de].width,Te[de].height,He,We,Te[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,Te[de].width,Te[de].height,0,He,We,Te[de].data);for(let Ge=0;Ge<Pe.length;Ge++){const St=Pe[Ge].image[de].image;B?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,St.width,St.height,He,We,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,Ke,St.width,St.height,0,He,We,St.data)}}else{B?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,He,We,Te[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,He,We,Te[de]);for(let Ge=0;Ge<Pe.length;Ge++){const Be=Pe[Ge];B?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,He,We,Be.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,Ke,He,We,Be.image[de])}}}p(S)&&M(i.TEXTURE_CUBE_MAP),_e.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function fe(R,S,H,X,j,_e){const xe=r.convert(H.format,H.colorSpace),te=r.convert(H.type),le=v(H.internalFormat,xe,te,H.normalized,H.colorSpace),Me=n.get(S),ke=n.get(H);if(ke.__renderTarget=S,!Me.__hasExternalTextures){const Te=Math.max(1,S.width>>_e),Se=Math.max(1,S.height>>_e);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,_e,le,Te,Se,S.depth,0,xe,te,null):t.texImage2D(j,_e,le,Te,Se,0,xe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,j,ke.__webglTexture,0,Ae(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,j,ke.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const X=S.depthTexture,j=X&&X.isDepthTexture?X.type:null,_e=w(S.stencilBuffer,j),xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),_e,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,R)}else{const X=S.textures;for(let j=0;j<X.length;j++){const _e=X[j],xe=r.convert(_e.format,_e.colorSpace),te=r.convert(_e.type),le=v(_e.internalFormat,xe,te,_e.normalized,_e.colorSpace);Ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),le,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(R,S,H){const X=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(S.depthTexture);if(j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X){if(j.__webglInit===void 0&&(j.__webglInit=!0,S.depthTexture.addEventListener("dispose",A)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S.depthTexture);const Me=r.convert(S.depthTexture.format),ke=r.convert(S.depthTexture.type);let Te;S.depthTexture.format===hi?Te=i.DEPTH_COMPONENT24:S.depthTexture.format===Ni&&(Te=i.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Te,S.width,S.height,0,Me,ke,null)}}else ee(S.depthTexture,0);const _e=j.__webglTexture,xe=Ae(S),te=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,le=S.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===hi)Ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,te,_e,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,le,te,_e,0);else if(S.depthTexture.format===Ni)Ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,te,_e,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,le,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function K(R){const S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=X}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let X=0;X<6;X++)Ue(S.__webglFramebuffer[X],R,X);else{const X=R.texture.mipmaps;X&&X.length>0?Ue(S.__webglFramebuffer[0],R,0):Ue(S.__webglFramebuffer,R,0)}else if(H){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),ge(S.__webglDepthbuffer[X],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,_e)}}else{const X=R.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ge(S.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(R,S,H){const X=n.get(R);S!==void 0&&fe(X.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&K(R)}function oe(R){const S=R.texture,H=n.get(R),X=n.get(S);R.addEventListener("dispose",x);const j=R.textures,_e=R.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,a.memory.textures++),_e){H.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[te]=[];for(let le=0;le<S.mipmaps.length;le++)H.__webglFramebuffer[te][le]=i.createFramebuffer()}else H.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)H.__webglFramebuffer[te]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(xe)for(let te=0,le=j.length;te<le;te++){const Me=n.get(j[te]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ve(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let te=0;te<j.length;te++){const le=j[te];H.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[te]);const Me=r.convert(le.format,le.colorSpace),ke=r.convert(le.type),Te=v(le.internalFormat,Me,ke,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),Se=Ae(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,H.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),$e(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)fe(H.__webglFramebuffer[te][le],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,le);else fe(H.__webglFramebuffer[te],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(S)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let te=0,le=j.length;te<le;te++){const Me=j[te],ke=n.get(Me);let Te=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ke.__webglTexture),$e(Te,Me),fe(H.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+te,Te,0),p(Me)&&M(Te)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,X.__webglTexture),$e(te,S),S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)fe(H.__webglFramebuffer[le],R,S,i.COLOR_ATTACHMENT0,te,le);else fe(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,te,0);p(S)&&M(te),t.unbindTexture()}R.depthBuffer&&K(R)}function ce(R){const S=R.textures;for(let H=0,X=S.length;H<X;H++){const j=S[H];if(p(j)){const _e=E(R),xe=n.get(j).__webglTexture;t.bindTexture(_e,xe),M(_e),t.unbindTexture()}}}const re=[],ue=[];function ve(R){if(R.samples>0){if(Ve(R)===!1){const S=R.textures,H=R.width,X=R.height;let j=i.COLOR_BUFFER_BIT;const _e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(R),te=S.length>1;if(te)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const le=R.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const ke=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,H,X,0,0,H,X,j,i.NEAREST),l===!0&&(re.length=0,ue.length=0,re.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(re.push(_e),ue.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const ke=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function Ve(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function N(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function lt(R,S){const H=R.colorSpace,X=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Sa&&H!==bi&&(at.getTransfer(H)===ft?(X!==Ln||j!==gn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",H)),S}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=k,this.setTexture2D=ee,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=se,this.rebindTextures=ie,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ux(i,e){function t(n,s=bi){let r;const a=at.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===bu)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Ln)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Jo||n===Zo||n===Ko||n===Qo||n===xa||n===jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Jo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return r.COMPRESSED_R11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===vl||n===Ma||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mx extends Hi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new px,p={},M=t.getContextAttributes();let E=null,v=null;const w=[],y=[],A=new he;let x=null,T=null;const C=new ln;C.viewport=new Rt;const L=new ln;L.viewport=new Rt;const D=[C,L],z=new Sm;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=w[Z];return Q===void 0&&(Q=new eo,w[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=w[Z];return Q===void 0&&(Q=new eo,w[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=w[Z];return Q===void 0&&(Q=new eo,w[Z]=Q),Q.getHandSpace()};function Y(Z){const Q=y.indexOf(Z.inputSource);if(Q===-1)return;const $=w[Q];$!==void 0&&($.update(Z.inputSource,Z.frame,c||a),$.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<w.length;Z++){const Q=y[Z];Q!==null&&(y[Z]=null,w[Z].disconnect(Q))}U=null,k=null,m.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),T!==null){const Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,pe=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?Ni:hi,pe=M.stencil?ar:$n);const ge={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new cn(d.textureWidth,d.textureHeight,{format:Ln,type:gn,depthTexture:new cr(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new cn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Z){for(let Q=0;Q<Z.removed.length;Q++){const $=Z.removed[Q],pe=y.indexOf($);pe>=0&&(y[pe]=null,w[pe].disconnect($))}for(let Q=0;Q<Z.added.length;Q++){const $=Z.added[Q];let pe=y.indexOf($);if(pe===-1){for(let ge=0;ge<w.length;ge++)if(ge>=y.length){y.push($),pe=ge;break}else if(y[ge]===null){y[ge]=$,pe=ge;break}if(pe===-1)break}const fe=w[pe];fe&&fe.connect($)}}const q=new P,ne=new P;function se(Z,Q,$){q.setFromMatrixPosition(Q.matrixWorld),ne.setFromMatrixPosition($.matrixWorld);const pe=q.distanceTo(ne),fe=Q.projectionMatrix.elements,ge=$.projectionMatrix.elements,Ue=fe[14]/(fe[10]-1),K=fe[14]/(fe[10]+1),ie=(fe[9]+1)/fe[5],oe=(fe[9]-1)/fe[5],ce=(fe[8]-1)/fe[0],re=(ge[8]+1)/ge[0],ue=Ue*ce,ve=Ue*re,Ae=pe/(-ce+re),Ve=Ae*-ce;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ve),Z.translateZ(Ae),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),fe[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const N=Ue+Ae,lt=K+Ae,tt=ue-Ve,R=ve+(pe-Ve),S=ie*K/lt*N,H=oe*K/lt*N;Z.projectionMatrix.makePerspective(tt,R,S,H,N,lt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function De(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,$=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&($=m.depthFar)),z.near=L.near=C.near=Q,z.far=L.far=C.far=$,(U!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,k=z.far),z.layers.mask=Z.layers.mask|6,C.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;const pe=Z.parent,fe=z.cameras;De(z,pe);for(let ge=0;ge<fe.length;ge++)De(fe[ge],pe);fe.length===2?se(z,C,L):z.projectionMatrix.copy(C.projectionMatrix),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),Re(Z,z,pe)};function Re(Z,Q,$){$===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy($.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return p[Z]};let Je=null;function $e(Z,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const $=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let pe=!1;$.length!==z.cameras.length&&(z.cameras.length=0,pe=!0);for(let K=0;K<$.length;K++){const ie=$[K];let oe=null;if(f!==null)oe=f.getViewport(ie);else{const re=u.getViewSubImage(d,ie);oe=re.viewport,K===0&&(e.setRenderTargetTextures(v,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(v))}let ce=D[K];ce===void 0&&(ce=new ln,ce.layers.enable(K),ce.viewport=new Rt,D[K]=ce),ce.matrix.fromArray(ie.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ie.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(oe.x,oe.y,oe.width,oe.height),K===0&&(z.matrix.copy(ce.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),pe===!0&&z.cameras.push(ce)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const K=u.getDepthInformation($[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let K=0;K<$.length;K++){const ie=$[K].camera;if(ie){let oe=p[ie];oe||(oe=new Bu,p[ie]=oe);const ce=u.getCameraImage(ie);oe.sourceTexture=ce}}}}for(let $=0;$<w.length;$++){const pe=y[$],fe=w[$];pe!==null&&fe!==void 0&&fe.update(pe,Q,c||a)}Je&&Je(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const nt=new Qu;nt.setAnimationLoop($e),this.setAnimationLoop=function(Z){Je=Z},this.dispose=function(){}}}const gx=new Tt,rd=new Ze;rd.set(-1,0,0,0,1,0,0,0,1);function _x(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$u(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),E=M.envMap,v=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){const y=w.program;n.uniformBlockBinding(v,y)}function c(v,w){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",M));const A=w.program;n.updateUBOMapping(v,A);const x=e.render.frame;r[v.id]!==x&&(d(v),r[v.id]=x)}function h(v){const w=u();v.__bindingPointIndex=w;const y=i.createBuffer(),A=v.__size,x=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const w=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,T=y.length;x<T;x++){const C=y[x];if(Array.isArray(C))for(let L=0,D=C.length;L<D;L++)f(C[L],x,L,A);else f(C,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,y,A){if(_(v,w,y,A)===!0){const x=v.__offset,T=v.value;if(Array.isArray(T)){let C=0;for(let L=0;L<T.length;L++){const D=T[L],z=p(D);g(D,v.__data,C),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,v.__data)}}function g(v,w,y){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,y)}function _(v,w,y,A){const x=v.value,T=w+"_"+y;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{const C=A[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(v){const w=v.uniforms;let y=0;const A=16;for(let T=0,C=w.length;T<C;T++){const L=Array.isArray(w[T])?w[T]:[w[T]];for(let D=0,z=L.length;D<z;D++){const U=L[D],k=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,W=k.length;Y<W;Y++){const ee=k[Y],q=p(ee),ne=y%A,se=ne%q.boundary,De=ne+se;y+=se,De!==0&&A-De<q.storage&&(y+=A-De),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=q.storage}}}const x=y%A;return x>0&&(y+=A-x),v.__size=y,v.__cache={},this}function p(v){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){const w=v.target;w.removeEventListener("dispose",M);const y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function E(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}const xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function Mx(){return zn===null&&(zn=new bp(xx,16,16,Bi,dn),zn.name="DFG_LUT",zn.minFilter=nn,zn.magFilter=nn,zn.wrapS=ri,zn.wrapT=ri,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class ad{constructor(e={}){const{canvas:t=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,m=new Set([$l,Yl,ql]),p=new Set([gn,$n,rr,ar,Wl,Xl]),M=new Uint32Array(4),E=new Int32Array(4),v=new P;let w=null,y=null;const A=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,D=null,z=null,U=null,k=null;this._outputColorSpace=Yt;let Y=0,W=0,ee=null,q=-1,ne=null;const se=new Rt,De=new Rt;let Re=null;const Je=new Ye(0);let $e=0,nt=t.width,Z=t.height,Q=1,$=null,pe=null;const fe=new Rt(0,0,nt,Z),ge=new Rt(0,0,nt,Z);let Ue=!1;const K=new nc;let ie=!1,oe=!1;const ce=new Tt,re=new P,ue=new Rt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function Ve(){return ee===null?Q:1}let N=n;function lt(b,O){return t.getContext(b,O)}let tt,R,S,H,X,j,_e,xe,te,le,Me,ke,Te,Se,He,We,Ke,B,ye,ae,be,Pe,de;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fl}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",An,!1),N===null){const O="webgl2";if(N=lt(O,b),N===null)throw lt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(b){throw t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",An,!1),ot("WebGLRenderer: "+b.message),b}function Ge(){tt=new M_(N),tt.init(),be=new ux(N,tt),R=new h_(N,tt,e,be),S=new cx(N,tt),R.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),z=N.createFramebuffer(),U=N.createFramebuffer(),k=N.createFramebuffer(),H=new b_(N),X=new Jv,j=new hx(N,tt,S,X,R,be,H),_e=new x_(C),xe=new wm(N),Pe=new l_(N,xe),te=new S_(N,xe,H,Pe),le=new w_(N,te,xe,Pe,H),B=new T_(N,R,j),He=new u_(X),Me=new $v(C,_e,tt,R,Pe,He),ke=new _x(C,X),Te=new Kv,Se=new ix(tt),Ke=new o_(C,_e,S,le,g,l),We=new lx(C,le,R),de=new vx(N,H,R,S),ye=new c_(N,tt,H),ae=new y_(N,tt,H),H.programs=Me.programs,C.capabilities=R,C.extensions=tt,C.properties=X,C.renderLists=Te,C.shadowMap=We,C.state=S,C.info=H}_!==gn&&(T=new A_(_,t.width,t.height,o,s,r));const Be=new mx(C,N);this.xr=Be,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(nt,Z,!1))},this.getSize=function(b){return b.set(nt,Z)},this.setSize=function(b,O,J=!0){if(Be.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=b,Z=O,t.width=Math.floor(b*Q),t.height=Math.floor(O*Q),J===!0&&(t.style.width=b+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(nt*Q,Z*Q).floor()},this.setDrawingBufferSize=function(b,O,J){nt=b,Z=O,Q=J,t.width=Math.floor(b*J),t.height=Math.floor(O*J),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===gn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(fe)},this.setViewport=function(b,O,J,G){b.isVector4?fe.set(b.x,b.y,b.z,b.w):fe.set(b,O,J,G),S.viewport(se.copy(fe).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(ge)},this.setScissor=function(b,O,J,G){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,O,J,G),S.scissor(De.copy(ge).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){S.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,J=!0){let G=0;if(b){let V=!1;if(ee!==null){const Ce=ee.texture.format;V=m.has(Ce)}if(V){const Ce=ee.texture.type,Le=p.has(Ce),Ee=Ke.getClearColor(),Fe=Ke.getClearAlpha(),ze=Ee.r,Qe=Ee.g,it=Ee.b;Le?(M[0]=ze,M[1]=Qe,M[2]=it,M[3]=Fe,N.clearBufferuiv(N.COLOR,0,M)):(E[0]=ze,E[1]=Qe,E[2]=it,E[3]=Fe,N.clearBufferiv(N.COLOR,0,E))}else G|=N.COLOR_BUFFER_BIT}O&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Ke.dispose(),Te.dispose(),Se.dispose(),X.dispose(),_e.dispose(),le.dispose(),Pe.dispose(),de.dispose(),Me.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Cc),Be.removeEventListener("sessionend",Rc),Ei.stop()};function St(b){b.preventDefault(),ba("WebGLRenderer: Context Lost."),L=!0}function ut(){ba("WebGLRenderer: Context Restored."),L=!1;const b=H.autoReset,O=We.enabled,J=We.autoUpdate,G=We.needsUpdate,V=We.type;Ge(),H.autoReset=b,We.enabled=O,We.autoUpdate=J,We.needsUpdate=G,We.type=V}function An(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Fn(b){const O=b.target;O.removeEventListener("dispose",Fn),Ed(O)}function Ed(b){Ad(b),X.remove(b)}function Ad(b){const O=X.get(b).programs;O!==void 0&&(O.forEach(function(J){Me.releaseProgram(J)}),b.isShaderMaterial&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,J,G,V,Ce){O===null&&(O=ve);const Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ee=Pd(b,O,J,G,V);S.setMaterial(G,Le);let Fe=J.index,ze=1;if(G.wireframe===!0){if(Fe=te.getWireframeAttribute(J),Fe===void 0)return;ze=2}const Qe=J.drawRange,it=J.attributes.position;let Oe=Qe.start*ze,dt=(Qe.start+Qe.count)*ze;Ce!==null&&(Oe=Math.max(Oe,Ce.start*ze),dt=Math.min(dt,(Ce.start+Ce.count)*ze)),Fe!==null?(Oe=Math.max(Oe,0),dt=Math.min(dt,Fe.count)):it!=null&&(Oe=Math.max(Oe,0),dt=Math.min(dt,it.count));const Ot=dt-Oe;if(Ot<0||Ot===1/0)return;Pe.setup(V,G,Ee,J,Fe);let wt,Mt=ye;if(Fe!==null&&(wt=xe.get(Fe),Mt=ae,Mt.setIndex(wt)),V.isMesh)G.wireframe===!0?(S.setLineWidth(G.wireframeLinewidth*Ve()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(V.isLine){let Qt=G.linewidth;Qt===void 0&&(Qt=1),S.setLineWidth(Qt*Ve()),V.isLineSegments?Mt.setMode(N.LINES):V.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else V.isPoints?Mt.setMode(N.POINTS):V.isSprite&&Mt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Qt=V._multiDrawStarts,Ie=V._multiDrawCounts,rn=V._multiDrawCount,ct=Fe?xe.get(Fe).bytesPerElement:1,vn=X.get(G).currentProgram.getUniforms();for(let On=0;On<rn;On++)vn.setValue(N,"_gl_DrawID",On),Mt.render(Qt[On]/ct,Ie[On])}else if(V.isInstancedMesh)Mt.renderInstances(Oe,Ot,V.count);else if(J.isInstancedBufferGeometry){const Qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,Qt);Mt.renderInstances(Oe,Ot,Ie)}else Mt.render(Oe,Ot)};function Ac(b,O,J,G){D!==null&&b.isNodeMaterial&&D.setObject(G,b),ie===!0&&He.setState(b,J,!1),b.transparent===!0&&b.side===tn&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,Tr(b,O,G),b.side=ci,b.needsUpdate=!0,Tr(b,O,G),b.side=tn):Tr(b,O,G)}this.compile=function(b,O,J=null){J===null&&(J=b),D!==null&&D.renderStart(b,O,J),y=Se.get(J),y.init(O),x.push(y),J.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),b!==J&&b.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),oe=this.localClippingEnabled,ie=He.init(this.clippingPlanes,oe),ie===!0&&He.setGlobalState(this.clippingPlanes,O),D!==null&&We.render(y.state.shadowsArray,J,O);const G=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Ce=V.material;if(Ce)if(Array.isArray(Ce))for(let Le=0;Le<Ce.length;Le++){const Ee=Ce[Le];Ac(Ee,J,O,V),G.add(Ee)}else Ac(Ce,J,O,V),G.add(Ce)}),y=x.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(b,O,J=null){const G=this.compile(b,O,J);return new Promise(V=>{function Ce(){if(G.forEach(function(Le){const Fe=X.get(Le).currentProgram;(Fe===void 0||Fe.isReady())&&G.delete(Le)}),G.size===0){V(b);return}setTimeout(Ce,10)}tt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Va=null;function Cd(b){Va&&Va(b)}function Cc(){Ei.stop()}function Rc(){Ei.start()}const Ei=new Qu;Ei.setAnimationLoop(Cd),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(b){Va=b,Be.setAnimationLoop(b),b===null?Ei.stop():Ei.start()},Be.addEventListener("sessionstart",Cc),Be.addEventListener("sessionend",Rc),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(b,O);const J=Be.enabled===!0&&Be.isPresenting===!0,G=T!==null&&(ee===null||J)&&T.begin(C,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(O),O=Be.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,O,ee),y=Se.get(b,x.length),y.init(O),y.state.textureUnits=j.getTextureUnits(),x.push(y),ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(ce,Vn,O.reversedDepth),oe=this.localClippingEnabled,ie=He.init(this.clippingPlanes,oe),w=Te.get(b,A.length),w.init(),A.push(w),Be.enabled===!0&&Be.isPresenting===!0){const Le=C.xr.getDepthSensingMesh();Le!==null&&Wa(Le,O,-1/0,C.sortObjects)}Wa(b,O,0,C.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),C.sortObjects===!0&&w.sort($,pe),Ae=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,Ae&&Ke.addToRenderList(w,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ie===!0&&He.beginShadows();const V=y.state.shadowsArray;if(We.render(V,b,O),ie===!0&&He.endShadows(),(G&&T.hasRenderPass())===!1){const Le=w.opaque,Ee=w.transmissive;if(y.setupLights(),O.isArrayCamera){const Fe=O.cameras;if(Ee.length>0)for(let ze=0,Qe=Fe.length;ze<Qe;ze++){const it=Fe[ze];Ic(Le,Ee,b,it)}Ae&&Ke.render(b);for(let ze=0,Qe=Fe.length;ze<Qe;ze++){const it=Fe[ze];Pc(w,b,it,it.viewport)}}else Ee.length>0&&Ic(Le,Ee,b,O),Ae&&Ke.render(b),Pc(w,b,O)}ee!==null&&W===0&&(j.updateMultisampleRenderTarget(ee),j.updateRenderTargetMipmap(ee)),G&&T.end(C),b.isScene===!0&&b.onAfterRender(C,b,O),Pe.resetDefaultState(),q=-1,ne=null,x.pop(),x.length>0?(y=x[x.length-1],j.setTextureUnits(y.state.textureUnits),ie===!0&&He.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,D!==null&&D.renderEnd()};function Wa(b,O,J,G){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLightProbeGrid)y.pushLightProbeGrid(b);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(K)){G&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);const Le=le.update(b),Ee=b.material;Ee.visible&&w.push(b,Le,Ee,J,ue.z,null,O)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(K))){const Le=le.update(b),Ee=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ue.copy(Le.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){const Fe=Le.groups;for(let ze=0,Qe=Fe.length;ze<Qe;ze++){const it=Fe[ze],Oe=Ee[it.materialIndex];Oe&&Oe.visible&&w.push(b,Le,Oe,J,ue.z,it,O)}}else Ee.visible&&w.push(b,Le,Ee,J,ue.z,null,O)}}const Ce=b.children;for(let Le=0,Ee=Ce.length;Le<Ee;Le++)Wa(Ce[Le],O,J,G)}function Pc(b,O,J,G){const{opaque:V,transmissive:Ce,transparent:Le}=b;y.setupLightsView(J),ie===!0&&He.setGlobalState(C.clippingPlanes,J),G&&S.viewport(se.copy(G)),V.length>0&&br(V,O,J),Ce.length>0&&br(Ce,O,J),Le.length>0&&br(Le,O,J),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Ic(b,O,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[G.id]===void 0){const Oe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[G.id]=new cn(1,1,{generateMipmaps:!0,type:Oe?dn:gn,minFilter:Li,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Ce=y.state.transmissionRenderTarget[G.id],Le=G.viewport||se;Ce.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);const Ee=C.getRenderTarget(),Fe=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(Je),$e=C.getClearAlpha(),$e<1&&C.setClearColor(16777215,.5),C.clear(),Ae&&Ke.render(J);const Qe=C.toneMapping;C.toneMapping=Nn;const it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),y.setupLightsView(G),ie===!0&&He.setGlobalState(C.clippingPlanes,G),br(b,J,G),j.updateMultisampleRenderTarget(Ce),j.updateRenderTargetMipmap(Ce),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let dt=0,Ot=O.length;dt<Ot;dt++){const wt=O[dt],{object:Mt,geometry:Qt,material:Ie,group:rn}=wt;if(Ie.side===tn&&Mt.layers.test(G.layers)){const ct=Ie.side;Ie.side=un,Ie.needsUpdate=!0,Lc(Mt,J,G,Qt,Ie,rn),Ie.side=ct,Ie.needsUpdate=!0,Oe=!0}}Oe===!0&&(j.updateMultisampleRenderTarget(Ce),j.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ee,Fe,ze),C.setClearColor(Je,$e),it!==void 0&&(G.viewport=it),C.toneMapping=Qe}function br(b,O,J){const G=O.isScene===!0?O.overrideMaterial:null;for(let V=0,Ce=b.length;V<Ce;V++){const Le=b[V],{object:Ee,geometry:Fe,group:ze}=Le;let Qe=Le.material;Qe.allowOverride===!0&&G!==null&&(Qe=G),Ee.layers.test(J.layers)&&Lc(Ee,O,J,Fe,Qe,ze)}}function Lc(b,O,J,G,V,Ce){D!==null&&V.isNodeMaterial&&D.setObject(b,V),b.onBeforeRender(C,O,J,G,V,Ce),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,O,J,G,b,Ce),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,C.renderBufferDirect(J,O,G,V,b,Ce),V.side=ci,V.needsUpdate=!0,C.renderBufferDirect(J,O,G,V,b,Ce),V.side=tn):C.renderBufferDirect(J,O,G,V,b,Ce),b.onAfterRender(C,O,J,G,V,Ce)}function Tr(b,O,J){O.isScene!==!0&&(O=ve);const G=X.get(b),V=y.state.lights,Ce=y.state.shadowsArray,Le=V.state.version,Ee=Me.getParameters(b,V.state,Ce,O,J,y.state.lightProbeGridArray),Fe=Me.getProgramCacheKey(Ee);let ze=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;const Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=_e.get(b.envMap||G.environment,Qe),G.envMapRotation=G.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",Fn),ze=new Map,G.programs=ze);let it=ze.get(Fe);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Le)return Dc(b,Ee),it}else Ee.uniforms=Me.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,J,Ee),b.onBeforeCompile(Ee,C),it=Me.acquireProgram(Ee,Fe),ze.set(Fe,it),G.uniforms=Ee.uniforms;const Oe=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=He.uniform),Dc(b,Ee),G.needsLights=Ld(b),G.lightsStateVersion=Le,G.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.lightProbe.value=V.state.probe,Oe.sunLights.value=V.state.sun,Oe.sunLightShadows.value=V.state.sunShadow,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.sunShadowMatrix.value=V.state.sunShadowMatrix,Oe.sunShadowCascade.value=V.state.sunShadowCascade,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=y.state.lightProbeGridArray.length>0,G.currentProgram=it,G.uniformsList=null,it}function Nc(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=pa.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Dc(b,O){const J=X.get(b);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Rd(b,O){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;v.setFromMatrixPosition(O.matrixWorld);for(let J=0,G=b.length;J<G;J++){const V=b[J];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function Pd(b,O,J,G,V){O.isScene!==!0&&(O=ve),j.resetTextureUnits();const Ce=O.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ee=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:at.workingColorSpace,Fe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ze=_e.get(G.envMap||Le,Fe),Qe=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Oe=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,Ot=!!J.morphAttributes.color;let wt=Nn;G.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(wt=C.toneMapping);const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Qt=Mt!==void 0?Mt.length:0,Ie=X.get(G),rn=y.state.lights;if(ie===!0&&(oe===!0||b!==ne)){const yt=b===ne&&G.id===q;He.setState(G,b,yt)}let ct=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==rn.state.version||Ie.outputColorSpace!==Ee||V.isBatchedMesh&&Ie.batching===!1||!V.isBatchedMesh&&Ie.batching===!0||V.isBatchedMesh&&Ie.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ie.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ie.instancing===!1||!V.isInstancedMesh&&Ie.instancing===!0||V.isSkinnedMesh&&Ie.skinning===!1||!V.isSkinnedMesh&&Ie.skinning===!0||V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null||Ie.envMap!==ze||G.fog===!0&&Ie.fog!==Ce||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==He.numPlanes||Ie.numIntersection!==He.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==it||Ie.morphTargets!==Oe||Ie.morphNormals!==dt||Ie.morphColors!==Ot||Ie.toneMapping!==wt||Ie.morphTargetsCount!==Qt||!!Ie.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(ct=!0):(ct=!0,Ie.__version=G.version);let vn=Ie.currentProgram;ct===!0&&(vn=Tr(G,O,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,vn,Ie));let On=!1,di=!1,Wi=!1;const _t=vn.getUniforms(),Nt=Ie.uniforms;if(S.useProgram(vn.program)&&(On=!0,di=!0,Wi=!0),G.id!==q&&(q=G.id,di=!0),Ie.needsLights){const yt=Rd(y.state.lightProbeGridArray,V);Ie.lightProbeGrid!==yt&&(Ie.lightProbeGrid=yt,di=!0)}if(On||ne!==b){S.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",b.projectionMatrix),_t.setValue(N,"viewMatrix",b.matrixWorldInverse);const pi=_t.map.cameraPosition;pi!==void 0&&pi.setValue(N,re.setFromMatrixPosition(b.matrixWorld)),R.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,di=!0,Wi=!0)}if(Ie.needsLights&&(rn.state.sunShadowMap.length>0&&_t.setValue(N,"sunShadowMap",rn.state.sunShadowMap,j),rn.state.directionalShadowMap.length>0&&_t.setValue(N,"directionalShadowMap",rn.state.directionalShadowMap,j),rn.state.spotShadowMap.length>0&&_t.setValue(N,"spotShadowMap",rn.state.spotShadowMap,j),rn.state.pointShadowMap.length>0&&_t.setValue(N,"pointShadowMap",rn.state.pointShadowMap,j)),V.isSkinnedMesh){_t.setOptional(N,V,"bindMatrix"),_t.setOptional(N,V,"bindMatrixInverse");const yt=V.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),_t.setValue(N,"boneTexture",yt.boneTexture,j))}V.isBatchedMesh&&(_t.setOptional(N,V,"batchingTexture"),_t.setValue(N,"batchingTexture",V._matricesTexture,j),_t.setOptional(N,V,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",V._indirectTexture,j),_t.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",V._colorsTexture,j));const fi=J.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&B.update(V,J,vn),(di||Ie.receiveShadow!==V.receiveShadow)&&(Ie.receiveShadow=V.receiveShadow,_t.setValue(N,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Nt.envMapIntensity.value=O.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Mx()),di){if(_t.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Id(Nt,Wi),Ce&&G.fog===!0&&ke.refreshFogUniforms(Nt,Ce),ke.refreshMaterialUniforms(Nt,G,Q,Z,y.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.lightProbeGrid){const yt=Ie.lightProbeGrid;Nt.probesSH.value=yt.texture,Nt.probesMin.value.copy(yt.boundingBox.min),Nt.probesMax.value.copy(yt.boundingBox.max),Nt.probesResolution.value.copy(yt.resolution)}pa.upload(N,Nc(Ie),Nt,j)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pa.upload(N,Nc(Ie),Nt,j),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(N,"center",V.center),_t.setValue(N,"modelViewMatrix",V.modelViewMatrix),_t.setValue(N,"normalMatrix",V.normalMatrix),_t.setValue(N,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const yt=G.uniformsGroups;for(let pi=0,Xi=yt.length;pi<Xi;pi++){const Fc=yt[pi];de.update(Fc,vn),de.bind(Fc,vn)}}return vn}function Id(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Ld(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,O,J){const G=X.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(b.texture).__webglTexture=O,X.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const J=X.get(b);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,J=0){ee=b,Y=O,W=J;let G=null,V=!1,Ce=!1;if(b){const Ee=X.get(b);if(Ee.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(N.FRAMEBUFFER,Ee.__webglFramebuffer),se.copy(b.viewport),De.copy(b.scissor),Re=b.scissorTest,S.viewport(se),S.scissor(De),S.setScissorTest(Re),q=-1;return}else if(Ee.__webglFramebuffer===void 0)j.setupRenderTarget(b);else if(Ee.__hasExternalTextures)j.rebindTextures(b,X.get(b.texture).__webglTexture,X.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Qe=b.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&X.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(b)}}const Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ce=!0);const ze=X.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?G=ze[O][J]:G=ze[O],V=!0):b.samples>0&&j.useMultisampledRTT(b)===!1?G=X.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[J]:G=ze,se.copy(b.viewport),De.copy(b.scissor),Re=b.scissorTest}else se.copy(fe).multiplyScalar(Q).floor(),De.copy(ge).multiplyScalar(Q).floor(),Re=Ue;if(J!==0&&(G=z),S.bindFramebuffer(N.FRAMEBUFFER,G)&&S.drawBuffers(b,G),S.viewport(se),S.scissor(De),S.setScissorTest(Re),V){const Ee=X.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,J)}else if(Ce){const Ee=O;for(let Fe=0;Fe<b.textures.length;Fe++){const ze=X.get(b.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,J,Ee)}}else if(b!==null&&J!==0){const Ee=X.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,J)}q=-1};function Uc(b){const O=X.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=R.textureFormatReadable(b.format),O.__typeReadable=R.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,J,G,V,Ce,Le,Ee=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=X.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){S.bindFramebuffer(N.FRAMEBUFFER,Fe);try{const ze=b.textures[Ee],Qe=ze.format,it=ze.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);const Oe=Uc(ze);if(Oe.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-G&&J>=0&&J<=b.height-V&&N.readPixels(O,J,G,V,be.convert(Qe),be.convert(it),Ce)}finally{const ze=ee!==null?X.get(ee).__webglFramebuffer:null;S.bindFramebuffer(N.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,O,J,G,V,Ce,Le,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=X.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(O>=0&&O<=b.width-G&&J>=0&&J<=b.height-V){S.bindFramebuffer(N.FRAMEBUFFER,Fe);const ze=b.textures[Ee],Qe=ze.format,it=ze.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);const Oe=Uc(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),N.readPixels(O,J,G,V,be.convert(Qe),be.convert(it),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Ot=ee!==null?X.get(ee).__webglFramebuffer:null;S.bindFramebuffer(N.FRAMEBUFFER,Ot);const wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bf(N,wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(dt),N.deleteSync(wt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,J=0){const G=Math.pow(2,-J),V=Math.floor(b.image.width*G),Ce=Math.floor(b.image.height*G),Le=O!==null?O.x:0,Ee=O!==null?O.y:0;j.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Le,Ee,V,Ce),S.unbindTexture()},this.copyTextureToTexture=function(b,O,J=null,G=null,V=0,Ce=0){let Le,Ee,Fe,ze,Qe,it,Oe,dt,Ot;const wt=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(J!==null)Le=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Fe=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,Qe=J.min.y,it=J.isBox3?J.min.z:0;else{const Nt=Math.pow(2,-V);Le=Math.floor(wt.width*Nt),Ee=Math.floor(wt.height*Nt),b.isDataArrayTexture?Fe=wt.depth:b.isData3DTexture?Fe=Math.floor(wt.depth*Nt):Fe=1,ze=0,Qe=0,it=0}G!==null?(Oe=G.x,dt=G.y,Ot=G.z):(Oe=0,dt=0,Ot=0);const Mt=be.convert(O.format),Qt=be.convert(O.type);let Ie;O.isData3DTexture?(j.setTexture3D(O,0),Ie=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(j.setTexture2DArray(O,0),Ie=N.TEXTURE_2D_ARRAY):(j.setTexture2D(O,0),Ie=N.TEXTURE_2D),S.activeTexture(N.TEXTURE0),S.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),S.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),S.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const rn=S.getParameter(N.UNPACK_ROW_LENGTH),ct=S.getParameter(N.UNPACK_IMAGE_HEIGHT),vn=S.getParameter(N.UNPACK_SKIP_PIXELS),On=S.getParameter(N.UNPACK_SKIP_ROWS),di=S.getParameter(N.UNPACK_SKIP_IMAGES);S.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),S.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),S.pixelStorei(N.UNPACK_SKIP_PIXELS,ze),S.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),S.pixelStorei(N.UNPACK_SKIP_IMAGES,it);const Wi=b.isDataArrayTexture||b.isData3DTexture,_t=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const Nt=X.get(b),fi=X.get(O),yt=X.get(Nt.__renderTarget),pi=X.get(fi.__renderTarget);S.bindFramebuffer(N.READ_FRAMEBUFFER,yt.__webglFramebuffer),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let Xi=0;Xi<Fe;Xi++)Wi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(b).__webglTexture,V,it+Xi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(O).__webglTexture,Ce,Ot+Xi)),N.blitFramebuffer(ze,Qe,Le,Ee,Oe,dt,Le,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);S.bindFramebuffer(N.READ_FRAMEBUFFER,null),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||X.has(b)){const Nt=X.get(b),fi=X.get(O);S.bindFramebuffer(N.READ_FRAMEBUFFER,U),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let yt=0;yt<Fe;yt++)Wi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,V,it+yt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,V),_t?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fi.__webglTexture,Ce,Ot+yt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fi.__webglTexture,Ce),V!==0?N.blitFramebuffer(ze,Qe,Le,Ee,Oe,dt,Le,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):_t?N.copyTexSubImage3D(Ie,Ce,Oe,dt,Ot+yt,ze,Qe,Le,Ee):N.copyTexSubImage2D(Ie,Ce,Oe,dt,ze,Qe,Le,Ee);S.bindFramebuffer(N.READ_FRAMEBUFFER,null),S.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _t?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ie,Ce,Oe,dt,Ot,Le,Ee,Fe,Mt,Qt,wt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Ie,Ce,Oe,dt,Ot,Le,Ee,Fe,Mt,wt.data):N.texSubImage3D(Ie,Ce,Oe,dt,Ot,Le,Ee,Fe,Mt,Qt,wt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,Oe,dt,Le,Ee,Mt,Qt,wt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,Oe,dt,wt.width,wt.height,Mt,wt.data):N.texSubImage2D(N.TEXTURE_2D,Ce,Oe,dt,Le,Ee,Mt,Qt,wt);S.pixelStorei(N.UNPACK_ROW_LENGTH,rn),S.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct),S.pixelStorei(N.UNPACK_SKIP_PIXELS,vn),S.pixelStorei(N.UNPACK_SKIP_ROWS,On),S.pixelStorei(N.UNPACK_SKIP_IMAGES,di),Ce===0&&O.generateMipmaps&&N.generateMipmap(Ie),S.unbindTexture()},this.initRenderTarget=function(b){X.get(b).__webglFramebuffer===void 0&&j.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?j.setTextureCube(b,0):b.isData3DTexture?j.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?j.setTexture2DArray(b,0):j.setTexture2D(b,0),S.unbindTexture()},this.resetState=function(){Y=0,W=0,ee=null,S.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sx=new Da(-1,1,1,-1,0,1);class yx extends It{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const bx=new yx;class uc{constructor(e){this._mesh=new vt(bx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Tx extends Cs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pr.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new uc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jh extends Cs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class wx extends Cs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tx(ma),this.copyPass.material.blending=Xn,this.timer=new ym}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jh!==void 0&&(a instanceof Jh?n=!0:a instanceof wx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ax extends Cs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Cx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Es extends Cs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new cn(r,a,{type:dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new cn(r,a,{type:dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=Cx;this.highPassUniforms=pr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pr.clone(ma.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,premultipliedAlpha:!0,blending:Jt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new uc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Es.BlurDirectionX=new he(1,0);Es.BlurDirectionY=new he(0,1);const ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Rx extends Cs{constructor(){super(),this.isOutputPass=!0,this.uniforms=pr.clone(ta.uniforms),this.material=new Ju({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function wi(i=1337){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Un(i,e,t,{repeat:n=null,anisotropy:s=4,colorSpace:r=!0}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const l=new wp(a);return r&&(l.colorSpace=Yt),n!=null&&(l.wrapS=sr,l.wrapT=sr,l.repeat.set(n[0],n[1])),l.anisotropy=s,l.needsUpdate=!0,l}function Di(i,e,t,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Oa(i,e,t,n,s,r,a=.4,o=1.8){for(let l=0;l<s;l+=1){i.fillStyle=r[Math.floor(n()*r.length)];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function od({seed:i=11,rows:e=8,cols:t=5,palette:n=["#24242e","#2c2935","#1f222b","#34323b","#282b31"],mortar:s="#090d11",moss:r=.22,anisotropy:a=8,repeat:o=[3,2]}={}){return Un(512,512,(l,c,h)=>{const u=wi(i);l.fillStyle=s,l.fillRect(0,0,c,h);const d=h/e;for(let g=0;g<e;g+=1){const _=g*d,m=g%2===0?0:-c/t/2,p=c/t;for(let M=-1;M<=t;M+=1){const E=(u()-.5)*8,v=M*p+m+3+E,w=p-6-u()*4,y=d-7-u()*4,A=n[Math.floor(u()*n.length)],x=l.createLinearGradient(v,_,v+w*.25,_+y);x.addColorStop(0,A),x.addColorStop(.55,n[Math.floor(u()*n.length)]),x.addColorStop(1,"#101219"),l.fillStyle=x,Di(l,v,_+3,w,y,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.055)",l.lineWidth=1.2,l.beginPath(),l.moveTo(v+7,_+8),l.lineTo(v+w-7,_+8+u()*4),l.stroke(),l.strokeStyle="rgba(0,0,0,0.34)",l.beginPath(),l.moveTo(v+4,_+y+1),l.lineTo(v+w-2,_+y+1),l.stroke(),u()<.25&&(l.strokeStyle="rgba(5,7,11,0.62)",l.lineWidth=1+u()*1.2,l.beginPath(),l.moveTo(v+w*(.2+u()*.3),_+4),l.lineTo(v+w*(.35+u()*.3),_+y),l.stroke()),u()<r&&(l.fillStyle="rgba(63, 100, 71, 0.19)",l.beginPath(),l.ellipse(v+w*u(),_+y-3,12+u()*20,4+u()*5,0,0,Math.PI*2),l.fill())}}Oa(l,c,h,u,1050,["rgba(255,255,255,0.045)","rgba(0,0,0,0.16)","rgba(150,158,164,0.04)"],.4,1.9);const f=l.createRadialGradient(c/2,h/2,50,c/2,h/2,c*.7);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.26)"),l.fillStyle=f,l.fillRect(0,0,c,h)},{repeat:o,anisotropy:a})}function Px(i=8){return od({seed:73,rows:5,cols:4,palette:["#191b23","#202029","#161a21","#25232b","#1b1d25"],mortar:"#06090c",moss:.32,anisotropy:i,repeat:[4,4]})}function Ix(i=8){return Un(512,256,(e,t,n)=>{const s=wi(403),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#311d12"),r.addColorStop(.5,"#24150e"),r.addColorStop(1,"#1a0e0a"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<90;a+=1){const o=s()*n,l=2+s()*8,c=s()*Math.PI*2;e.strokeStyle=s()>.5?"rgba(103,62,34,0.25)":"rgba(7,4,3,0.3)",e.lineWidth=.6+s()*1.7,e.beginPath();for(let h=0;h<=t;h+=8){const u=o+Math.sin(h*.024+c)*l+Math.sin(h*.071+c*2)*l*.3;h===0?e.moveTo(h,u):e.lineTo(h,u)}e.stroke()}for(let a=0;a<6;a+=1){const o=s()*t,l=s()*n;e.strokeStyle="rgba(8,4,2,0.36)",e.lineWidth=1.4;for(let c=0;c<4;c+=1)e.beginPath(),e.ellipse(o,l,7+c*6,3+c*2.6,.2,0,Math.PI*2),e.stroke()}Oa(e,t,n,s,280,["rgba(255,221,180,0.045)","rgba(0,0,0,0.14)"],.4,1.4)},{repeat:[2,1],anisotropy:i})}function Lx(i=8){return Un(1024,1024,(e,t,n)=>{const s=wi(98),r=e.createRadialGradient(t/2,n/2,50,t/2,n/2,t*.65);r.addColorStop(0,"#16473d"),r.addColorStop(.45,"#0f3b32"),r.addColorStop(1,"#071d1b"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<5200;a+=1){const o=s()*t,l=s()*n,c=1+s()*4.5,h=s()*Math.PI;e.strokeStyle=s()>.5?"rgba(172, 234, 203, 0.025)":"rgba(0, 0, 0, 0.075)",e.lineWidth=.5+s()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(h)*c,l+Math.sin(h)*c),e.stroke()}e.save(),e.translate(t/2,n/2),e.strokeStyle="rgba(233, 195, 116, 0.16)",e.lineWidth=2;for(const a of[390,408,350,250])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<64;a+=1){const o=a/64*Math.PI*2,l=a%4===0?380:394;e.beginPath(),e.moveTo(Math.cos(o)*l,Math.sin(o)*l),e.lineTo(Math.cos(o)*408,Math.sin(o)*408),e.stroke()}e.restore(),Oa(e,t,n,s,1600,["rgba(255,255,255,0.025)","rgba(0,0,0,0.1)"],.3,1.2)},{anisotropy:i})}function Nx(i,e,t,n,s){i.beginPath();const r=3+Math.floor(s()*3);for(let a=0;a<r;a+=1){const o=2+Math.floor(s()*3);let l=e+(s()-.5)*n,c=t+(s()-.5)*n;i.moveTo(l,c);for(let h=0;h<o;h+=1)l=e+(s()-.5)*n,c=t+(s()-.5)*n,i.lineTo(l,c)}i.stroke()}function Dx(i=8){return Un(1024,1024,(e,t,n)=>{const s=wi(711),r=t/2,a=n/2;e.clearRect(0,0,t,n),e.translate(r,a),e.strokeStyle="rgba(232, 191, 108, 0.88)",e.fillStyle="rgba(232, 191, 108, 0.88)",e.shadowColor="rgba(255, 165, 63, 0.95)",e.shadowBlur=18,e.lineCap="round",e.lineJoin="round";for(const[o,l]of[[438,4],[420,1.6],[385,2.2],[300,2.8],[242,1.4],[168,2.5],[88,1.8]])e.lineWidth=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();for(let o=0;o<72;o+=1){const l=o/72*Math.PI*2;e.lineWidth=o%3===0?2.2:1,e.beginPath(),e.moveTo(Math.cos(l)*(o%3===0?385:398),Math.sin(l)*(o%3===0?385:398)),e.lineTo(Math.cos(l)*420,Math.sin(l)*420),e.stroke()}e.lineWidth=2;for(let o=0;o<24;o+=1){const l=o/24*Math.PI*2+.13;e.save(),e.rotate(l),e.translate(0,-348),Nx(e,0,0,36,s),e.restore()}for(const o of[3,3]){e.beginPath();for(let l=0;l<=o;l+=1){const c=l/o*Math.PI*2-Math.PI/2,h=Math.cos(c)*242,u=Math.sin(c)*242;l===0?e.moveTo(h,u):e.lineTo(h,u)}e.lineWidth=2.1,e.stroke(),e.rotate(Math.PI/3)}e.lineWidth=2.2;for(let o=0;o<8;o+=1){const l=o/8*Math.PI*2,c=Math.cos(l)*242,h=Math.sin(l)*242;e.beginPath(),e.arc(c,h,18,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(c,h,6,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(c,h),e.lineTo(Math.cos(l+Math.PI/3)*300,Math.sin(l+Math.PI/3)*300),e.stroke()}e.fillStyle="rgba(143, 227, 255, 0.7)",e.shadowColor="rgba(72, 191, 255, 0.9)";for(let o=0;o<12;o+=1){const l=o/12*Math.PI*2+.3,c=Math.cos(l)*168,h=Math.sin(l)*168;e.save(),e.translate(c,h),e.rotate(l+Math.PI/2),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.restore()}e.setTransform(1,0,0,1,0,0)},{anisotropy:i})}function Ux(i=8){return Un(512,768,(e,t,n)=>{const s=wi(808);e.clearRect(0,0,t,n),Di(e,0,0,t,n,48),e.save(),e.clip();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"#0c2730"),r.addColorStop(.5,"#09151e"),r.addColorStop(1,"#24152c"),e.fillStyle=r,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n*.46,20,t/2,n*.46,t*.58);a.addColorStop(0,"rgba(72, 178, 198, 0.25)"),a.addColorStop(.55,"rgba(28, 97, 108, 0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2);for(let l=0;l<180;l+=1){const c=s()*Math.PI*2,h=100+s()*260;e.fillStyle=s()>.45?"rgba(238, 206, 140, 0.11)":"rgba(102, 210, 226, 0.1)",e.beginPath(),e.arc(Math.cos(c)*h,Math.sin(c)*h*1.35,1+s()*2.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#d4ad67",e.shadowColor="rgba(226, 182, 102, 0.65)",e.shadowBlur=12,e.lineWidth=7,Di(e,26,26,t-52,n-52,30),e.stroke(),e.lineWidth=2,Di(e,45,45,t-90,n-90,22),e.stroke(),e.strokeStyle="rgba(213, 171, 97, 0.5)",e.lineWidth=1.5;for(const l of[62,72])e.beginPath(),e.moveTo(l+80,l),e.lineTo(t-l-80,l),e.moveTo(l,l+90),e.lineTo(l,n-l-90),e.stroke();e.save(),e.translate(t/2,n/2),e.rotate(Math.PI/4),e.strokeStyle="#e0bb78",e.shadowColor="rgba(79, 204, 223, 0.9)",e.shadowBlur=28,e.lineWidth=7,Di(e,-112,-112,224,224,24),e.stroke(),e.restore(),e.save(),e.translate(t/2,n/2),e.strokeStyle="#f2d694",e.fillStyle="#f2d694",e.shadowColor="rgba(242, 197, 110, 0.75)",e.shadowBlur=18,e.lineWidth=3;for(const l of[124,92,38])e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(c)*38,Math.sin(c)*38),e.lineTo(Math.cos(c)*124,Math.sin(c)*124),e.stroke()}e.beginPath(),e.ellipse(0,0,54,24,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.restore();const o=e.createLinearGradient(0,n*.64,0,n);o.addColorStop(0,"rgba(2, 7, 10, 0)"),o.addColorStop(1,"rgba(2, 7, 10, 0.64)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()},{anisotropy:i})}function Fx(i=8){return Un(512,512,(e,t,n)=>{const s=wi(327);e.clearRect(0,0,t,n);const r=t/2,a=n/2;e.save(),e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.clip();const o=e.createRadialGradient(r,a,12,r,a,250);o.addColorStop(0,"#ffe6a1"),o.addColorStop(.18,"#f4a852"),o.addColorStop(.45,"#477fb2"),o.addColorStop(.8,"#2d397f"),o.addColorStop(1,"#231636"),e.fillStyle=o,e.fillRect(0,0,t,n);const l=["#f5c15f","#e97f47","#4dbbcf","#3e63bb","#8a5bb8","#2b7e8a","#f2d896","#bc5a5a"];for(let c=0;c<4;c+=1){const h=44+c*46,u=h+46,d=[10,14,18,22][c];for(let f=0;f<d;f+=1){const g=f/d*Math.PI*2,_=(f+1)/d*Math.PI*2;e.beginPath(),e.arc(r,a,u,g,_),e.arc(r,a,h,_,g,!0),e.closePath(),e.fillStyle=l[Math.floor(s()*l.length)],e.globalAlpha=.35+s()*.5,e.fill(),e.globalAlpha=1,e.strokeStyle="rgba(7, 8, 16, 0.9)",e.lineWidth=5,e.stroke()}}e.strokeStyle="rgba(5, 6, 12, 0.94)";for(let c=0;c<12;c+=1){const h=c/12*Math.PI*2;e.lineWidth=c%2===0?12:6,e.beginPath(),e.moveTo(r+Math.cos(h)*24,a+Math.sin(h)*24),e.lineTo(r+Math.cos(h)*250,a+Math.sin(h)*250),e.stroke()}e.restore(),e.strokeStyle="#11101a",e.lineWidth=20,e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 229, 165, 0.75)",e.beginPath(),e.arc(r,a,16,0,Math.PI*2),e.fill()},{anisotropy:i})}function na(i=0,e=8){const t=[["#291521","#100b14","#d0a55c"],["#0e2628","#081315","#c6aa72"],["#241828","#0b0912","#d3b171"]],[n,s,r]=t[i%t.length];return Un(256,512,(a,o,l)=>{const c=wi(100+i*37),h=a.createLinearGradient(0,0,o,l);h.addColorStop(0,n),h.addColorStop(1,s),a.fillStyle=h,a.fillRect(0,0,o,l);for(let f=0;f<130;f+=1)a.strokeStyle="rgba(255,255,255,0.025)",a.beginPath(),a.moveTo(c()*o,0),a.lineTo(c()*o,l),a.stroke();const u=a.createLinearGradient(0,0,o,0);u.addColorStop(0,"rgba(0,0,0,0.5)"),u.addColorStop(.2,"rgba(255,255,255,0.045)"),u.addColorStop(.5,"rgba(0,0,0,0)"),u.addColorStop(.8,"rgba(255,255,255,0.035)"),u.addColorStop(1,"rgba(0,0,0,0.54)"),a.fillStyle=u,a.fillRect(0,0,o,l),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(16,18,o-32,l-44),a.strokeStyle="rgba(229,191,118,0.3)",a.lineWidth=1.4,a.strokeRect(26,28,o-52,l-64),a.save(),a.translate(o/2,l*.43),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=4,a.globalAlpha=.82,a.beginPath(),a.moveTo(0,-102),a.lineTo(60,0),a.lineTo(0,102),a.lineTo(-60,0),a.closePath(),a.stroke(),a.beginPath(),a.arc(0,0,43,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,-33),a.lineTo(10,-10),a.lineTo(35,0),a.lineTo(10,10),a.lineTo(0,33),a.lineTo(-10,10),a.lineTo(-35,0),a.lineTo(-10,-10),a.closePath(),a.fill(),a.restore(),a.fillStyle=r,a.globalAlpha=.6,a.beginPath();const d=l-24;a.moveTo(o/2,d+14),a.lineTo(o/2+22,d),a.lineTo(o/2,d-14),a.lineTo(o/2-22,d),a.closePath(),a.fill(),a.globalAlpha=1},{anisotropy:e})}function Ox(i=8){return Un(256,320,(e,t,n)=>{e.fillStyle="#31181c",e.fillRect(0,0,t,n),e.strokeStyle="#c7a45f",e.lineWidth=6,e.strokeRect(16,16,t-32,n-32),e.lineWidth=2,e.beginPath(),e.arc(t/2,n/2,55,0,Math.PI*2),e.stroke(),e.beginPath();for(let s=0;s<8;s+=1){const r=s/8*Math.PI*2;e.lineTo(t/2+Math.cos(r)*(s%2===0?68:24),n/2+Math.sin(r)*(s%2===0?68:24))}e.closePath(),e.stroke(),Oa(e,t,n,wi(555),300,["rgba(0,0,0,0.16)","rgba(255,230,180,0.06)"],.5,1.5)},{anisotropy:i})}function Bx(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){return Un(128,128,(t,n,s)=>{const r=t.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.8)")),r.addColorStop(.55,i.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(0,0,n,s)},{anisotropy:1,colorSpace:!1})}function zx(){return Un(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,0.6)"),n.addColorStop(.45,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{anisotropy:1,colorSpace:!1})}function kx(i=4){return Un(256,384,(e,t,n)=>{e.clearRect(0,0,t,n);const s=t*.115,r=n*.105,a=t*.77,o=n*.79;e.save(),e.shadowColor="rgba(0, 0, 0, 0.92)",e.shadowBlur=28,e.shadowOffsetX=0,e.shadowOffsetY=10,e.fillStyle="rgba(0, 0, 0, 0.5)",Di(e,s,r,a,o,16),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(0, 0, 0, 0.85)",e.shadowBlur=10,e.shadowOffsetX=0,e.shadowOffsetY=12,e.fillStyle="rgba(0, 0, 0, 0.4)",Di(e,s+5,r+3,a-10,o-3,14),e.fill(),e.restore()},{anisotropy:i,colorSpace:!1})}const Bs=new P;function Mn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bs.copy(e),Bs[n]=0,Bs.normalize();const c=.5*a/(a+o),h=1-Bs.angleTo(i)/l;return Math.sign(Bs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class Ba extends Vi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new P,m=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[M+0]=Mn(_,c,"z","y",r,n),f[M+1]=1-Mn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Mn(_,c,"z","y",r,n),f[M+1]=1-Mn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Mn(_,c,"x","z",r,e),f[M+1]=Mn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-Mn(_,c,"x","z",r,e),f[M+1]=1-Mn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-Mn(_,c,"x","y",r,e),f[M+1]=1-Mn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Mn(_,c,"x","y",r,e),f[M+1]=1-Mn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Ba(e.width,e.height,e.depth,e.segments,e.radius)}}const Zh=Math.PI*2,ga=[{id:"moss",robe:1858125,robeDark:796968,hat:1457213,hatBand:14858342,trim:13804886,skin:14262652,hair:12370361,glow:9171420,crystal:6943444,wood:4467227},{id:"crimson",robe:7741739,robeDark:3150364,hat:3938089,hatBand:13805148,trim:14398573,skin:12815726,hair:14078141,glow:16752740,crystal:16751450,wood:3744538},{id:"violet",robe:4992370,robeDark:2365237,hat:2628679,hatBand:15055982,trim:14201193,skin:14066565,hair:2565685,glow:13148671,crystal:12555007,wood:4008220},{id:"ocean",robe:1853546,robeDark:926264,hat:1257036,hatBand:13874029,trim:14005613,skin:13079411,hair:13621724,glow:9098751,crystal:8375295,wood:3679773},{id:"amber",robe:7949092,robeDark:3482390,hat:4008989,hatBand:15780218,trim:14794098,skin:13672574,hair:12236714,glow:16764028,crystal:16761963,wood:3022359},{id:"ash",robe:3488335,robeDark:1514281,hat:1974838,hatBand:12161632,trim:13149032,skin:12685172,hair:14737365,glow:12175871,crystal:11124735,wood:3155487}];function ni(i,e={}){return new Et({color:i,roughness:.78,metalness:.04,envMapIntensity:.45,...e})}function rt(i,e,t,n=0,s=0,r=0,a=!0){const o=new vt(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,i.add(o),o}function Kh(i,e=4){const t=new xt,n=new Ut({map:i.cardBackTexture,transparent:!0,alphaTest:.1,side:tn,toneMapped:!1}),s=Math.max(1,Math.min(5,e));for(let r=0;r<s;r+=1){const a=r-(s-1)/2,o=new vt(new Ht(.24,.36),n);o.position.set(a*.095,Math.abs(a)*-.03,r*.004),o.rotation.z=-a*.19,t.add(o)}return t}function Qh(i,e,{variant:t=0,isLocal:n=!1,handCount:s=4}={}){const r=new xt;r.name=`Mage_${e.id}`;const a=t*2.13+(n?1.2:0),o=ni(e.robe,{roughness:.88}),l=ni(e.robeDark,{roughness:.9}),c=ni(e.hat,{roughness:.85}),h=ni(e.trim,{roughness:.34,metalness:.68,envMapIntensity:.85}),u=ni(e.skin,{roughness:.82}),d=ni(e.hair,{roughness:.92}),f=ni(2168079,{roughness:.88}),g=ni(e.wood,{roughness:.74}),_=new Ut({color:1051915}),m=new Ut({color:e.glow,toneMapped:!1}),p=new Et({color:e.crystal,emissive:e.glow,emissiveIntensity:1.8,roughness:.16,metalness:.1,transparent:!0,opacity:.94}),M=new xt;r.add(M);const E=[new he(.77,.08),new he(.7,.16),new he(.66,.52),new he(.55,.98),new he(.42,1.34),new he(.34,1.52)];rt(M,new lc(E,14),o,0,0,0).scale.set(1,1,.82);for(let ue=0;ue<6;ue+=1){const ve=ue/6*Zh+.35,Ae=rt(M,new ps(.1,.92,5),l,Math.cos(ve)*.5,.52,Math.sin(ve)*.39,!1);Ae.rotation.z=Math.cos(ve)*.17,Ae.rotation.x=-Math.sin(ve)*.17,Ae.scale.set(1,1,.55),Ae.material=o.clone(),Ae.material.color.offsetHSL(0,0,ue%2===0?.035:-.04)}const w=rt(M,new kt(.72,.035,6,32),h,0,.13,0,!1);w.rotation.x=Math.PI/2,w.scale.set(1,.82,1);const y=rt(M,new kt(.57,.045,7,28),l,0,.91,0);y.rotation.x=Math.PI/2,y.scale.set(1,.82,1);const A=rt(M,new gs(.09,0),h,0,.92,.48,!1);A.rotation.z=Math.PI/4,rt(M,new pt(.29,.66,.46,14),l,0,1.49,0).scale.set(1,1,.8);const T=rt(M,new kt(.63,.028,6,28),h,0,1.27,0,!1);T.rotation.x=Math.PI/2,T.scale.set(1,.8,1);const C=rt(M,new gs(.085,0),h,0,1.5,.48,!1);C.rotation.z=Math.PI/4;const L=rt(M,new $t(.043,10,8),m,0,1.5,.535,!1);L.material=new Ut({color:e.glow,toneMapped:!1});for(const ue of[-1,1]){const ve=rt(M,new Ba(.27,.19,.48,3,.08),f,ue*.27,.1,.15);ve.rotation.y=ue*.08}const D=new xt;D.position.set(0,2.02,.025),M.add(D),rt(D,new $t(.275,18,14),u).scale.set(.93,1.02,.94),rt(D,new $t(.064,10,8),u,0,-.035,.26,!1).scale.set(.8,1.22,1.08);for(const ue of[-1,1]){rt(D,new $t(.067,8,6),u,ue*.26,-.02,.005,!1).scale.set(.62,1,.72),rt(D,new $t(.033,8,6),_,ue*.105,.045,.245,!1).scale.set(.86,1.12,.55);const Ve=rt(D,new Vi(.105,.023,.026),d,ue*.105,.118,.246,!1);Ve.rotation.z=ue*.08;const N=rt(D,new $t(.091,8,6),ni(12086626,{roughness:.9}),ue*.15,-.055,.202,!1);N.scale.set(1,.72,.32),N.material.transparent=!0,N.material.opacity=.32}if(e.id==="crimson"||e.id==="ash"||e.id==="amber"){const ue=rt(D,new ps(.23,.55,10),d,0,-.33,.12);ue.rotation.x=Math.PI,ue.rotation.z=.05,ue.scale.set(1,1,.76);const ve=rt(D,new pt(.034,.022,.25,8),d,0,-.128,.252,!1);ve.rotation.z=Math.PI/2}const Y=rt(D,new $t(.285,14,8,0,Zh,0,Math.PI*.55),d,0,.035,-.035);Y.scale.set(.96,.7,.96),Y.rotation.x=-.12;const W=new xt;W.position.set(0,2.22,0),W.rotation.z=-.065,M.add(W);const ee=rt(W,new pt(.58,.64,.055,24),c);ee.rotation.z=.02;const q=rt(W,new ps(.36,.85,16),c,-.04,.44,-.035);q.rotation.z=-.2,q.rotation.x=-.08,rt(W,new $t(.058,9,7),h,-.22,.82,-.015,!1);const ne=rt(W,new kt(.335,.042,6,24),h,-.01,.075,0);ne.rotation.x=Math.PI/2,ne.scale.set(1,.95,1);for(const[ue,ve,Ae,Ve]of[[.17,.22,.275,.03],[-.12,.38,.24,.022],[.11,.55,.16,.018]]){const N=rt(W,new gs(Ve,0),h,ue,ve,Ae,!1);N.rotation.z=Math.PI/4}const se=new xt;se.position.set(.42,1.52,.03),M.add(se);const De=rt(se,new wa(.115,.42,6,10),o,.12,-.27,.13);De.rotation.z=-.44,De.rotation.x=-.24;const Re=rt(se,new kt(.12,.028,6,18),h,.27,-.48,.23,!1);Re.rotation.x=Math.PI/2-.24,rt(se,new $t(.105,12,10),u,.31,-.52,.27);const Je=new xt;Je.position.set(-.42,1.52,.03),M.add(Je);const $e=rt(Je,new wa(.115,.38,6,10),o,-.12,-.16,.23);$e.rotation.z=.48,$e.rotation.x=-.95;const nt=rt(Je,new kt(.11,.026,6,18),h,-.25,-.27,.47,!1);nt.rotation.x=Math.PI/2-.95,rt(Je,new $t(.1,12,10),u,-.29,-.3,.54);const Z=Kh(i,s);Z.position.set(-.48,1.42,.68),Z.rotation.set(-.12,.08,-.1),M.add(Z);const Q=new xt;Q.position.set(.72,0,.25),Q.rotation.z=-.075,Q.rotation.x=.08,M.add(Q);const $=rt(Q,new pt(.038,.062,2.45,8),g,0,1.26,0);$.rotation.z=.025,rt(Q,new $t(.09,10,8),g,.055,1.56,.01).scale.set(1.25,1.5,1);const fe=rt(Q,new kt(.18,.025,6,20),h,0,2.54,0,!1);fe.rotation.y=.25;for(const ue of[-1,1]){const ve=rt(Q,new ps(.045,.31,6),h,ue*.126,2.59,0,!1);ve.rotation.z=ue*-.45}const ge=rt(Q,new gs(.135,0),p,0,2.58,.015,!1),Ue=rt(Q,new $t(.055,10,8),m,0,2.58,.02,!1);Ue.scale.set(.58,.58,.58),Ue.material=new Ut({color:16777215,transparent:!0,opacity:.5,toneMapped:!1});const K=new Vs(e.glow,2.4,4.2,2);K.position.set(0,2.58,.25),Q.add(K);const ie=new Ut({color:15320183,transparent:!0,opacity:0,blending:Jt,depthWrite:!1,side:tn,toneMapped:!1}),oe=new vt(new fr(.72,.79,48),ie);oe.rotation.x=-Math.PI/2,oe.position.y=.025,r.add(oe);const ce=new vt(new fr(.9,.92,48),ie.clone());ce.rotation.x=-Math.PI/2,ce.position.y=.026,r.add(ce);const re={root:r,body:M,headGroup:D,hatGroup:W,armLeft:se,armRight:Je,staff:Q,staffCrystal:ge,staffCrystalMaterial:p,staffCrystalLight:K,fan:Z,aura:oe,auraOuter:ce,castEnergy:0,hitEnergy:0,turn:!1,targeted:!1,isLocal:n,seed:a,palette:e,baseGlow:1.75,baseEmissive:1.35,handCount:s};return re.setHandCount=ue=>{var Ve;const ve=Math.max(1,Math.min(5,ue));if(ve===re.handCount)return;for(re.handCount=ve;Z.children.length>0;){const N=Z.children[0];Z.remove(N),(Ve=N.geometry)==null||Ve.dispose()}const Ae=Kh(i,ve);for(;Ae.children.length>0;)Z.add(Ae.children[0])},re.cast=(ue=1)=>{re.castEnergy=Math.max(re.castEnergy,ue)},re.hurt=()=>{re.hitEnergy=1},re.update=(ue,ve)=>{const Ae=Math.sin(ue*1.28+a),Ve=Math.sin(ue*.62+a*1.9),N=re.castEnergy,lt=1-Math.exp(-ve*6);re.castEnergy=Math.max(0,re.castEnergy-ve*.78),re.hitEnergy=Math.max(0,re.hitEnergy-ve*1.8),M.position.y=Ae*.018+Math.sin(ue*2.2+N*3)*N*.035,M.rotation.z=Math.sin(ue*.82+a*2.2)*.018,M.rotation.x=-N*.075+Math.sin(ue*.57+a)*.012,M.position.x=Math.sin(ue*38+a)*re.hitEnergy*.035,D.rotation.y=Math.sin(ue*.42+a)*.13,D.rotation.z=Math.sin(ue*.56+a*1.5)*.04+Ve*.015,D.position.y=2.02+Ae*.007,W.rotation.z=-.065+Math.sin(ue*.9+a)*.026-N*.05,W.rotation.x=Math.sin(ue*.66+a*2)*.02,W.position.y=2.22+Ae*.006,se.rotation.x=Math.sin(ue*1.03+a)*.045-N*1.22,se.rotation.z=-N*.2,Je.rotation.x=Math.sin(ue*1.03+a+1)*.032-N*.15,Je.rotation.z=Math.sin(ue*.85+a)*.025,Z.position.y=1.42+Ae*.02+Math.sin(ue*1.4+a)*.006,Z.rotation.z=-.1+Math.sin(ue*.9+a)*.04+N*.07,Z.rotation.x=-.12-N*.12,Q.rotation.x=.08-N*.5,Q.rotation.z=-.075+Math.sin(ue*.9+a)*.012-N*.04,Q.position.y=Math.sin(ue*1.05+a+.6)*.018+N*.05;const tt=.05+Math.sin(ue*1.8+a)*.025+N*.24;re.staffCrystal.rotation.y=ue*(.7+N*3.5)+a,re.staffCrystal.position.y=2.58+tt,re.staffCrystal.rotation.z=ue*.23,re.staffCrystalMaterial.emissiveIntensity=re.baseEmissive+Ae*.3+N*3.2,re.staffCrystalLight.intensity=re.baseGlow+Ae*.26+N*8.5;const R=re.targeted?16741978:15320183;re.aura.material.color.setHex(R),re.auraOuter.material.color.setHex(R);const S=.5+Math.sin(ue*4.2+a)*.5,H=re.targeted?.86:re.turn?.52+S*.2:0;re.aura.material.opacity+=(H-re.aura.material.opacity)*lt,re.auraOuter.material.opacity+=((re.targeted?.22+S*.22:re.turn?.15:0)-re.auraOuter.material.opacity)*lt,re.aura.scale.setScalar(1+(re.targeted?Math.sin(ue*4.2+a)*.04:0)),re.auraOuter.scale.setScalar(1+Math.sin(ue*2.5+a)*.025)},re}const gt=1.08,js=Math.PI*2;function Xe(i,e,{castShadow:t=!1,receiveShadow:n=!1}={}){const s=new vt(i,e);return s.castShadow=t,s.receiveShadow=n,s}function kn(i,e,t,n,s,r=0,a=0,o=0){const l=Xe(new Ba(i,e,t,3,n),s,{castShadow:!0,receiveShadow:!0});return l.position.set(r,a,o),l}function Hx(i,e){return Xe(new pt(.46,.58,i,10,1),e,{castShadow:!0,receiveShadow:!0})}function er(i,e,t,n,s,r,a=16757082){const o=i.glowTexture,l=new bs(new zi({map:o,color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:Jt,toneMapped:!1}));l.position.set(t,n,s),l.scale.set(r*.58,r*1,1),l.renderOrder=4,e.add(l);const c=new bs(new zi({map:o,color:16773823,transparent:!0,opacity:.95,depthWrite:!1,blending:Jt,toneMapped:!1}));return c.position.set(t,n+r*.02,s+.01),c.scale.set(r*.22,r*.48,1),c.renderOrder=5,e.add(c),{outer:l,core:c,baseScale:r,phase:Math.random()*js}}function Gx(i){const e=new xt;e.name="DungeonTable";const t=Ix(i.maxAniso);t.repeat.set(3,2);const n=Lx(i.maxAniso),s=new Et({color:7162415,map:t,roughness:.46,metalness:.12,envMapIntensity:.35}),r=new Et({color:13211983,roughness:.3,metalness:.9,envMapIntensity:1.1}),a=new Et({color:1973275,roughness:.64,metalness:.6,envMapIntensity:.55}),o=Xe(new pt(2.32,3.15,.82,48,1),s,{castShadow:!0,receiveShadow:!0});o.scale.set(1,1,.7),o.position.set(0,.43,0),e.add(o);const l=Xe(new pt(3.18,3.44,.16,48,1),s,{castShadow:!0,receiveShadow:!0});l.scale.set(1,1,.7),l.position.set(0,.13,0),e.add(l);const c=Xe(new pt(1,1,.29,96,1),s,{castShadow:!0,receiveShadow:!0});c.scale.set(4.98,1,3.13),c.position.y=gt-.145,e.add(c);const h=Xe(new pt(1,1,.035,96,1),new Et({map:n,color:8235158,roughness:.93,metalness:.02,envMapIntensity:.22}),{receiveShadow:!0});h.scale.set(4.57,1,2.79),h.position.y=gt+.018,e.add(h);for(const[_,m,p,M]of[[1,.055,.055,r],[.986,.026,.022,a]]){const E=Xe(new kt(_,m,12,160),M,{castShadow:!1});E.rotation.x=Math.PI/2,E.scale.set(4.82,3.04,1),E.position.y=gt+p,e.add(E)}const u=Xe(new kt(1,.075,12,160),r);u.rotation.x=Math.PI/2,u.scale.set(4.78,3,1),u.position.y=gt-.3,e.add(u);for(let _=0;_<40;_+=1){const m=_/40*js,p=Xe(new $t(.037,8,6),r);p.position.set(Math.cos(m)*4.82,gt+.04,Math.sin(m)*3.04),e.add(p)}const d=Dx(i.maxAniso),f=Xe(new Ht(2,2),new Ut({map:d,color:16767370,transparent:!0,opacity:.62,depthWrite:!1,blending:Jt,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.rotation.z=-.08,f.scale.set(3.35,2.02,1),f.position.set(0,gt+.041,0),f.renderOrder=2,e.add(f);const g=f.clone();g.material=f.material.clone(),g.material.color.set(8380415),g.material.opacity=.42,g.scale.set(2.95,1.78,1),g.position.y=gt+.044,e.add(g);for(let _=0;_<3;_+=1){const m=Xe(new La(.18,24),new Ut({color:_===0?16762989:7329511,transparent:!0,opacity:.14,blending:Jt,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.set(_===0?0:_===1?-.95:.95,gt+.046,_===0?-.1:.42),e.add(m)}return{group:e,arcane:f,arcaneInner:g}}function Vx(i){const e=new xt,t=new Et({color:13212757,roughness:.34,metalness:.88,envMapIntensity:1.05});new Et({color:2235674,roughness:.64,metalness:.58,envMapIntensity:.55});const n=new Et({color:15325106,roughness:.76,metalness:.02}),s=new Et({color:13285777,roughness:.94}),r=new Et({map:Ox(i.maxAniso),color:12162687,roughness:.66,metalness:.08}),a=new Et({color:4920864,roughness:.88}),o=new xt,l=kn(1,.12,1.34,.045,r);l.rotation.y=.46,o.add(l);const c=kn(.88,.15,1.22,.04,s,.035,.02,.02);c.rotation.y=.46,o.add(c);const h=kn(1,.055,1.34,.03,r,-.035,.12,-.03);h.rotation.y=.46,o.add(h);const u=Xe(new kt(.09,.022,6,16,Math.PI),t);u.rotation.set(0,.46,Math.PI/2),u.position.set(.17,.07,.55),o.add(u),o.position.set(-3.45,gt+.16,1.52),o.rotation.y=.08,e.add(o);const d=new xt,f=[[-3.86,.28,.62,.085,.55],[-3.66,.2,.5,.065,.39],[-3.94,.19,.27,.055,.36]];for(const[T,C,L,D]of f){const z=Xe(new pt(D*.88,D,L,12),n,{castShadow:!0});z.position.set(T,gt+L/2,C),d.add(z);const U=Xe(new pt(D*2.1,D*2.4,.035,16),t,{castShadow:!0});U.position.set(T,gt+.025,C),d.add(U),er(i,d,T,gt+L+.11,C,.53)}e.add(d);const g=new xt,_=Xe(new pt(.22,.33,.16,18),t,{castShadow:!0});_.position.set(3.68,gt+.1,1.16),g.add(_);const m=Xe(new pt(.13,.18,.18,16),t,{castShadow:!0});m.position.set(3.68,gt+.25,1.16),g.add(m);const p=new cm({color:7327202,roughness:.08,metalness:.05,transmission:.32,thickness:.5,transparent:!0,opacity:.88,emissive:2069934,emissiveIntensity:.85,clearcoat:1,envMapIntensity:1.3}),M=Xe(new $t(.34,24,18),p);M.position.set(3.68,gt+.66,1.16),g.add(M);const E=new bs(new zi({map:i.glowTexture,color:6543597,transparent:!0,opacity:.28,depthWrite:!1,blending:Jt,toneMapped:!1}));E.position.set(3.68,gt+.66,1.16),E.scale.set(1.5,1.5,1),g.add(E),e.add(g);const v=Xe(new pt(.07,.095,.22,12),n,{castShadow:!0});v.position.set(3.97,gt+.105,.68),e.add(v),er(i,e,3.97,gt+.29,.68,.48);for(let T=0;T<7;T+=1){const C=Xe(new pt(.08,.08,.018,16),t),L=T*1.63,D=.28+T%3*.1;C.position.set(3.3+Math.cos(L)*D*.75,gt+.035+T%2*.014,.55+Math.sin(L)*D),C.rotation.y=T*.7,e.add(C)}const w=new xt;for(let T=0;T<3;T+=1){const C=kn(1.1-T*.08,.16,.8,.035,T===1?a:r,(T-1)*.04,1.03+T*.155,-4.45);C.rotation.y=-.28+T*.16,w.add(C)}e.add(w);const y=new xt,A=new Et({color:4071704,roughness:.6,metalness:.1});y.add(kn(1.22,.58,.75,.07,A,0,.37,0));const x=Xe(new pt(.38,.38,1.22,20,1,!1,0,Math.PI),A,{castShadow:!0,receiveShadow:!0});x.rotation.z=Math.PI/2,x.position.y=.66,y.add(x);for(const T of[-.4,.4])y.add(kn(.1,.64,.79,.025,t,T,.38,0));return y.add(kn(.17,.21,.06,.025,t,0,.48,.39)),y.position.set(-4.45,.72,-3.65),y.rotation.y=.46,e.add(y),e}function Wx(i,e){const t={lights:[],flames:[],banners:[],beams:[],dust:null};i.background=new Ye(198409),i.fog=new ec(330512,.026);const n=new mm(5602188,1970699,.42);i.add(n);const s=od({seed:23,rows:9,cols:6,palette:["#252a34","#2c2d38","#1e242d","#33323a","#282831","#233038"],moss:.26,repeat:[4,2],anisotropy:e.maxAniso}),r=Px(e.maxAniso),a=new Et({map:s,color:9016994,roughness:.95,metalness:.02,envMapIntensity:.3}),o=new Et({map:s,color:7238781,roughness:.92,metalness:.03,envMapIntensity:.25}),l=new Et({color:2237227,roughness:.94,metalness:.03,envMapIntensity:.22}),c=new Et({color:1973538,roughness:.62,metalness:.65,envMapIntensity:.62}),h=new Et({color:12160076,roughness:.32,metalness:.9,envMapIntensity:1.1}),u=new Et({map:r,color:8292243,roughness:.93,metalness:.04,envMapIntensity:.25}),d=Xe(new Ht(30,26),u,{receiveShadow:!0});d.rotation.x=-Math.PI/2,d.position.set(0,0,-.8),i.add(d);const f=na(0,e.maxAniso),g=new Et({map:f,color:9926263,roughness:.96,metalness:.02}),_=Xe(new Ht(3.6,15),g,{receiveShadow:!0});_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI,_.position.set(0,.008,-2.4),i.add(_);const m=Xe(new Ht(27,12),a,{receiveShadow:!0});m.position.set(0,5.6,-7.5),i.add(m);for(const $ of[-1,1]){const pe=Xe(new Ht(20,12),a,{receiveShadow:!0});pe.position.set($*11.2,5.6,-2),pe.rotation.y=$*-Math.PI/2,i.add(pe)}const p=Xe(new Ht(28,24),l);p.position.set(0,11,-1.8),p.rotation.x=Math.PI/2,i.add(p);for(const $ of[-6.2,-2.6,1]){const pe=Xe(new kt(8.6,.28,8,48,Math.PI),l);pe.position.set(0,3,$),pe.rotation.z=0,pe.scale.set(1,.84,1),i.add(pe)}const M=[[-6.45,-5.25,.93],[6.45,-5.25,.93],[-7.8,-1.45,1.06],[7.8,-1.45,1.06]];for(const[$,pe,fe]of M){const ge=Hx(7.2*fe,o);ge.position.set($,3.6*fe,pe),i.add(ge);const Ue=Xe(new pt(.68,.86,.45,10),o,{receiveShadow:!0,castShadow:!0});Ue.position.set($,.22,pe),i.add(Ue);const K=Xe(new pt(.85,.55,.42,10),o,{castShadow:!0});K.position.set($,7.22*fe,pe),i.add(K);const ie=Xe(new kt(.55,.055,6,24),h);ie.rotation.x=Math.PI/2,ie.position.set($,1.08,pe),i.add(ie);const oe=ie.clone();oe.position.y=5.92,i.add(oe)}const E=new xt,v=Xe(new kt(2.2,.3,10,64,Math.PI),o,{castShadow:!0});v.position.set(0,4.05,-7.16),E.add(v);const w=Xe(new kt(1.8,.13,8,64,Math.PI),l);w.position.set(0,4.05,-7.02),E.add(w);for(const $ of[-1,1]){const pe=kn(.6,4.1,.56,.1,o,$*2.2,2.02,-7.1);E.add(pe);const fe=kn(.82,.28,.72,.07,o,$*2.2,4.05,-7.02);E.add(fe);const ge=kn(.07,3.5,.05,.02,h,$*2.2,2,-6.78);E.add(ge)}i.add(E);const y=Fx(e.maxAniso),A=Xe(new La(1.42,64),new Ut({map:y,color:10733567,transparent:!0,toneMapped:!1}));A.position.set(0,5.14,-7.33),i.add(A);const x=new bs(new zi({map:e.glowTexture,color:5539301,transparent:!0,opacity:.26,depthWrite:!1,blending:Jt,toneMapped:!1}));x.position.set(0,5.14,-7.18),x.scale.set(5.2,5.2,1),i.add(x);const T=Xe(new kt(1.48,.11,12,64),o);T.position.set(0,5.14,-7.32),i.add(T);const C=Xe(new kt(1.55,.025,8,64),h);C.position.set(0,5.14,-7.26),i.add(C);for(const $ of[-1,1]){const pe=Xe(new Ht(.66,2.25),new Ut({map:na(1,e.maxAniso),color:9353449,transparent:!0,opacity:.8,toneMapped:!1}));pe.position.set($*3.25,5.03,-6.6),i.add(pe)}const L=[na(0,e.maxAniso),na(2,e.maxAniso)];for(const $ of[-1,1]){const pe=new Ht(1.18,2.72,12,12),fe=pe.attributes.position;for(let K=0;K<fe.count;K+=1){const ie=fe.getX(K),oe=fe.getY(K);fe.setZ(K,Math.sin(ie*3.4)*.07+Math.sin(oe*2.3+ie)*.035)}pe.computeVertexNormals();const ge=Xe(pe,new Et({map:$<0?L[0]:L[1],roughness:.86,metalness:.1,side:tn,emissive:$<0?2362135:1707812,emissiveIntensity:.65}));ge.position.set($*3.95,4.86,-7.02),i.add(ge),t.banners.push({mesh:ge,phase:$*1.4});const Ue=Xe(new pt(.055,.055,1.42,10),h);Ue.rotation.z=Math.PI/2,Ue.position.set($*3.95,6.25,-6.99),i.add(Ue);for(const K of[-1,1]){const ie=Xe(new $t(.075,10,8),h);ie.position.set($*3.95+K*.73,6.25,-6.99),i.add(ie)}}for(const $ of[-1,1]){const pe=new xt,fe=Xe(new pt(.07,.1,1.1,8),c,{castShadow:!0});fe.rotation.x=Math.PI/2.6,fe.position.set($*5.95,3.52,-6.65),pe.add(fe);const ge=Xe(new pt(.22,.13,.25,10),c,{castShadow:!0});ge.position.set($*5.95,3.88,-6.15),pe.add(ge),er(e,pe,$*5.95,4.17,-6.15,.85),i.add(pe);const Ue=new Vs(16750933,28,11,2);Ue.position.set($*5.72,3.94,-5.55),i.add(Ue),t.flames.push({sprites:pe.children.filter(K=>K.isSprite),light:Ue,base:28,seed:$*2.1})}const D=new xt,z=Xe(new kt(1.58,.075,10,64),c,{castShadow:!0});z.rotation.x=Math.PI/2,z.position.y=6.24,D.add(z);const U=Xe(new kt(.98,.04,8,48),h);U.rotation.x=Math.PI/2,U.position.y=6.12,D.add(U);for(let $=0;$<4;$+=1){const pe=$/4*js+Math.PI/4,fe=Xe(new pt(.018,.018,4.8,5),c);fe.position.set(Math.cos(pe)*.95,8.6,Math.sin(pe)*.95),D.add(fe)}for(let $=0;$<8;$+=1){const pe=$/8*js,fe=Math.cos(pe)*1.58,ge=Math.sin(pe)*1.58,Ue=Xe(new pt(.05,.065,.32,10),new Et({color:14863779,roughness:.78}));Ue.position.set(fe,6.43,ge),D.add(Ue),er(e,D,fe,6.65,ge,.45,16757863)}const k=Xe(new pt(.06,.06,4.4,8),c);k.position.y=8.4,D.add(k);const Y=Xe(new oc(.25,0),h);Y.position.y=6.04,D.add(Y),i.add(D);for(const $ of[-1,1]){const pe=$*5.15,fe=-2.86,ge=new xt,Ue=Xe(new pt(.12,.28,1.45,8),c,{castShadow:!0});Ue.position.set(pe,.72,fe),ge.add(Ue);const K=Xe(new pt(.48,.24,.32,12),c,{castShadow:!0});K.position.set(pe,1.56,fe),ge.add(K);const ie=er(e,ge,pe,1.89,fe,1.08,16751183);i.add(ge);const oe=new Vs(16743990,38,10,2);oe.position.set(pe*.84,1.98,fe+.25),i.add(oe),t.flames.push({sprites:[ie.outer,ie.core],light:oe,base:38,seed:$*4.2,baseScale:ie.baseScale})}const W=new Vs(16761979,48,18,2);W.position.set(0,5.9,.3),i.add(W),t.flames.push({sprites:[],light:W,base:48,seed:9.7}),t.chandelier=D;const ee=new bh(16767146,145,28,.72,.92,2);ee.position.set(1.2,8.5,3.4),ee.target.position.set(0,1,-.15),ee.castShadow=!0,ee.shadow.mapSize.set(e.fastMode?512:1536,e.fastMode?512:1536),ee.shadow.camera.near=2,ee.shadow.camera.far=22,ee.shadow.bias=-35e-5,ee.shadow.normalBias=.025,ee.shadow.radius=3,i.add(ee,ee.target),t.lights.push(ee);const q=new bh(6266623,82,24,.62,.95,2);q.position.set(-2,5.3,-6.3),q.target.position.set(.1,1.5,.4),i.add(q,q.target),t.lights.push(q);const ne=new Vs(16765346,7,11,2);ne.position.set(-2.8,2.9,4.4),i.add(ne),t.lights.push(ne);const se=Gx(e);i.add(se.group),t.table=se,t.props=Vx(e),i.add(t.props);const De=zx();function Re($,pe,fe,ge,Ue,K){const ie=new P(...pe),oe=new P(...$),ce=new P().subVectors(oe,ie),re=ce.length(),ue=new pt(fe,ge,re,28,1,!0),ve=new Ut({map:De,color:Ue,transparent:!0,opacity:K,depthWrite:!1,blending:Jt,side:tn,toneMapped:!1}),Ae=new vt(ue,ve);Ae.position.copy(ie).add(oe).multiplyScalar(.5),Ae.quaternion.setFromUnitVectors(new P(0,1,0),ce.normalize()),Ae.renderOrder=1,i.add(Ae),t.beams.push({mesh:Ae,baseOpacity:K})}Re([0,6.12,.3],[0,1.06,.2],.28,3.6,16760698,.115),Re([.1,5.3,-6.6],[-1.3,1.1,.2],.16,2.15,7252223,.075),Re([.1,5.3,-6.6],[1.65,1.1,.8],.12,1.75,7252223,.05);for(const[$,pe,fe]of[[-9.5,2.8,-5.6],[9.5,2.8,-5.6],[-8.8,3.7,-3.1],[8.8,3.7,-3.1]]){const ge=new bs(new zi({map:e.glowTexture,color:16752726,transparent:!0,opacity:.65,depthWrite:!1,blending:Jt,toneMapped:!1}));ge.position.set($,pe,fe),ge.scale.set(.4,.7,1),i.add(ge)}const Je=e.fastMode?90:230,$e=new Float32Array(Je*3),nt=new Float32Array(Je);for(let $=0;$<Je;$+=1)$e[$*3]=(Math.random()-.5)*16,$e[$*3+1]=.5+Math.random()*6.5,$e[$*3+2]=-5.8+Math.random()*10,nt[$]=Math.random()*js;const Z=new It;Z.setAttribute("position",new _n($e,3));const Q=new Fu(Z,new ic({map:e.glowTexture,color:16768941,size:.06,transparent:!0,opacity:.42,depthWrite:!1,blending:Jt,sizeAttenuation:!0,toneMapped:!1}));return i.add(Q),t.dust={points:Q,positions:$e,seeds:nt,count:Je},t.update=($,pe,fe)=>{for(let ge=0;ge<t.flames.length;ge+=1){const Ue=t.flames[ge],K=Math.sin($*8.4+Ue.seed)*.1+Math.sin($*17.3+Ue.seed*2.3)*.06+Math.sin($*3.2+Ue.seed*.7)*.08;if(Ue.light&&(Ue.light.intensity=Ue.base*(1+K)),Ue.sprites.length>0)for(let ie=0;ie<Ue.sprites.length;ie+=1){const oe=Ue.sprites[ie],ce=Ue.seed+ie*1.7,re=Math.sin($*11+ce)*.06,ue=1+Math.sin($*9.2+ce)*.12;oe.userData.baseScale==null&&(oe.userData.baseScale=oe.scale.clone());const ve=oe.userData.baseScale;oe.scale.set(ve.x*(1+re),ve.y*ue,1),oe.material.opacity=(ie===0?.84:.96)+Math.sin($*14+ce)*.08}}t.table.arcane.rotation.z=-.08+$*.028,t.table.arcane.material.opacity=.54+Math.sin($*1.3)*.09,t.table.arcaneInner.rotation.z=.08-$*.021,t.table.arcaneInner.material.opacity=.36+Math.sin($*1.1+1)*.08,t.chandelier.rotation.y=Math.sin($*.17)*.03,t.chandelier.position.x=Math.sin($*.55)*.035;for(const ge of t.banners)ge.mesh.rotation.z=Math.sin($*.65+ge.phase)*.014;for(const ge of t.beams)ge.mesh.material.opacity=ge.baseOpacity*(.9+Math.sin($*.45+ge.baseOpacity*80)*.1);if(t.dust){const{positions:ge,seeds:Ue,count:K,points:ie}=t.dust,oe=ie.geometry.attributes.position.array;for(let ce=0;ce<K;ce+=1){const re=Ue[ce];oe[ce*3]=ge[ce*3]+Math.sin($*.11+re)*.35,oe[ce*3+1]=ge[ce*3+1]+Math.sin($*.19+re*1.7)*.22+Math.sin($*.041+re)*.18,oe[ce*3+2]=ge[ce*3+2]+Math.cos($*.09+re)*.2}ie.geometry.attributes.position.needsUpdate=!0}},t}const ii=.74,Si=1.11,Xx=ii/.77,qx=Si/.79,ia=gt+.054,us=5,Ro=-1.035,sa=38,ra={lobby:{position:new P(0,4.72,9.25),target:new P(0,1.55,-.95)},game:{position:new P(0,4.25,8),target:new P(0,1.08,0)}},Yx=.11,$x=.26,Jx=.035,Zx=.14,Kx=.44,Qx=.055,jx=.3,jh=1.3,Po=.064,eM=1.62,tM=2.62,nM=.09,aa=new Yn().setFromEuler(new wn(-Math.PI/2,0,0));function zt(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e,t){return i+(e-i)*t}function tu(i){const e=zt(i,0,1);return e*e*(3-2*e)}function nu(i){return 1-Math.pow(1-zt(i,0,1),3)}const iu=["A","O","CO","AD","AM","SC","SO","ST","S","E","CA"];function iM(i){return[...i??[]].sort((e,t)=>{const n=iu.indexOf(e.categoryCode),s=iu.indexOf(t.categoryCode);return n!==s?(n<0?99:n)-(s<0?99:s):(e.name??"").localeCompare(t.name??"")})}function sM(i){var t;let e=i;for(;e!=null;){if(((t=e.userData)==null?void 0:t.seatNumber)!=null)return e.userData.seatNumber;e=e.parent}return null}function rM(i,e,t){const n=1+(Math.abs(i)+e)%(ga.length-1);return ga[n%ga.length]}function su(i,e=1.6){if(i<=0)return[];const t=e<1.05?zt(e/1.35,.24,.9):1;return i===1?[[0,-3.26]]:i===2?[[-2.58*t,-2.64],[2.58*t,-2.64]]:i===3?[[-3.38*t,-2.05],[0,-3.42],[3.38*t,-2.05]]:i===4?[[-3.95*t,-1.45],[-2.1*t,-3.12],[2.1*t,-3.12],[3.95*t,-1.45]]:Array.from({length:i},(n,s)=>{const r=Math.PI+s/(i-1)*Math.PI;return[Math.cos(r)*4.3*t,-1+Math.sin(r)*2.5]})}class aM{constructor(e,{onFirstFrame:t=null,reducedMotion:n=!1,cardBackTextureUrl:s="",quality:r="auto",onFps:a=null}={}){this.canvas=e,this.reducedMotion=n,this.onFirstFrame=t,this.onFps=a,this.width=window.innerWidth,this.height=window.innerHeight,this.time=0,this.lastTimestamp=0,this.fps=0,this._fpsWindowStart=0,this._fpsFrames=0,this.mode="lobby",this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.shake=0,this.magesBySeat=new Map,this.rosterKey="",this.localLayoutSeatNumber=null,this.turnSeatNumber=null,this.targetedSeatNumber=null,this.handCards=new Map,this.handOrder=[],this.handInteraction={hoveredId:"",selectedId:"",draggingId:"",dragNdc:null,responseActive:!1,responseCardIds:new Set},this.onHandFrame=null,this.textureCache=new Map,this.centerState=null,this.diceCaption=null,this.particleCursor=0,this.enemyScreenPositions=new Map,this.seatWorldAnchors=new Map,this.cameraState={position:ra.lobby.position.clone(),target:ra.lobby.target.clone()},this.renderer=new ad({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Yt,this.renderer.toneMapping=Ra,this.renderer.toneMappingExposure=1.045,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qs,this.renderer.setClearColor(198409,1);let o="";try{const h=this.renderer.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");u&&(o=String(h.getParameter(u.UNMASKED_RENDERER_WEBGL)||""))}catch{o=""}this.isSoftwareRenderer=/swiftshader|llvmpipe|software/i.test(o);const l=new URLSearchParams(window.location.search),c=r==="full"||r==="fast"?r:"";this.fastMode=c?c==="fast":l.has("fast")||this.reducedMotion||this.isSoftwareRenderer&&!l.has("hq"),this.usePost=!this.fastMode,this.pixelRatio=this.fastMode?.72:Math.min(window.devicePixelRatio||1,1.55),this.renderer.shadowMap.enabled=!this.fastMode,this.maxAniso=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new Sl,this.camera=new ln(sa,this.width/this.height,.05,90),this.camera.position.copy(this.cameraState.position),this.camera.lookAt(this.cameraState.target),this.scene.add(this.camera),this.glowTexture=Bx(),this.cardBackTexture=Ux(this.maxAniso),s&&new El().load(s,h=>{var f;h.colorSpace=Yt;const u=this.cardBackTexture.image,d=(f=u==null?void 0:u.getContext)==null?void 0:f.call(u,"2d");d&&(d.clearRect(0,0,u.width,u.height),d.drawImage(h.image,0,0,u.width,u.height),this.cardBackTexture.needsUpdate=!0)},void 0,()=>{}),this.cardShadowTexture=kx(this.maxAniso),this.cardShadowGeometry=new Ht(Xx,qx),this.textureLoader=new El,this._buildEnvironmentMap(),this.environment=Wx(this.scene,this),this.handLayer=new xt,this.handLayer.name="PlayerHand",this.camera.add(this.handLayer),this.centerCardGroup=new xt,this.scene.add(this.centerCardGroup),this.objectLayer=new xt,this.objectLayer.name="TableObjects",this.scene.add(this.objectLayer),this.tableCardObjects=new Map,this.tableCardOrderBySeat=new Map,this.hoveredTableCardId="",this.handScroll=0,this.handScrollTarget=0,this._buildParticles(),this._buildComposer(),this._onResize=this._onResize.bind(this),this._loop=this._loop.bind(this),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",h=>{h.pointerType!=="touch"&&(this.pointerTarget.x=zt(h.clientX/this.width*2-1,-1,1),this.pointerTarget.y=zt(h.clientY/this.height*2-1,-1,1))}),document.addEventListener("pointerleave",()=>{this.pointerTarget.x=0,this.pointerTarget.y=0}),this._onResize(),this.raf=requestAnimationFrame(this._loop)}_buildEnvironmentMap(){const e=new Sl;e.background=new Ye(198153);const t=[[16766881,12,[0,6.2,.5],[5.5,4.4,1]],[16750162,7,[7,2.4,-1],[3,4,1]],[5741014,7.5,[-6,3.4,-3.5],[4,6,1]],[16754268,7.5,[6,3.1,-4],[4,5,1]],[2782822,3.2,[0,.4,2.5],[12,7,1]],[6937588,2.4,[3.8,1.8,2],[2.2,2.2,1]],[2509980,4,[0,5.6,-7.5],[7,3.2,1]]];for(const[r,a,o,l]of t){const c=new Ut({color:new Ye(r).multiplyScalar(a),side:tn}),h=new vt(new Ht(1,1),c);h.position.set(...o),h.scale.set(...l),h.lookAt(0,1.4,0),e.add(h)}const n=new Cl(this.renderer);n.compileEquirectangularShader();const s=n.fromScene(e,.04,.1,60);this.envRT=s,this.scene.environment=s.texture,this.scene.environmentIntensity=.48,n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())})}_buildParticles(){this.particleCount=520,this.particleLimit=this.fastMode?220:520,this.particlePositions=new Float32Array(520*3),this.particleColors=new Float32Array(520*3),this.particleVelocity=new Float32Array(520*3),this.particleLife=new Float32Array(520),this.particleMaxLife=new Float32Array(520),this.particleBaseColor=new Float32Array(520*3);for(let s=0;s<520;s+=1)this.particlePositions[s*3+1]=-100;const t=new It;t.setAttribute("position",new _n(this.particlePositions,3)),t.setAttribute("color",new _n(this.particleColors,3)),t.setDrawRange(0,this.particleLimit);const n=new ic({map:this.glowTexture,size:this.fastMode?.21:.17,transparent:!0,opacity:.92,vertexColors:!0,blending:Jt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.particles=new Fu(t,n),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_applyParticleBudget(e){if(!this.particles)return;const t=e?220:this.particleCount;if(t>this.particleLimit)for(let n=this.particleLimit;n<t;n+=1)this.particleLife[n]=0,this.particlePositions[n*3+1]=-100,this.particleColors[n*3]=0,this.particleColors[n*3+1]=0,this.particleColors[n*3+2]=0;this.particleLimit=t,this.particleCursor%=t,this.particles.geometry.setDrawRange(0,t),this.particles.material.size=e?.21:.17}_buildComposer(){!this.usePost||this.composer||(this.composer=new Ex(this.renderer),this.composer.addPass(new Ax(this.scene,this.camera)),this.bloomPass=new Es(new he(this.width,this.height),.29,.54,.87),this.composer.addPass(this.bloomPass),this.composer.addPass(new Rx))}setQuality(e){const t=e==="fast";this.fastMode=t,this.usePost=!t,this.pixelRatio=t?.72:Math.min(window.devicePixelRatio||1,1.55);const n=this.renderer.shadowMap.enabled!==!t;this.renderer.shadowMap.enabled=!t,n&&(this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(s=>{const r=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(const a of r)a.needsUpdate=!0})),this._applyParticleBudget(t),t||this._buildComposer(),this._onResize()}_onResize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.repositionOpponents();const e=Math.min(window.devicePixelRatio||1,this.pixelRatio);this.renderer.setPixelRatio(e),this.renderer.setSize(this.width,this.height,!1),this.composer&&(this.composer.setPixelRatio(e),this.composer.setSize(this.width,this.height))}setMode(e){this.mode=e}setHandInteraction(e){Object.assign(this.handInteraction,e)}setTurnSeat(e){this.turnSeatNumber=e;for(const[t,n]of this.magesBySeat)n.turn=t===e}setTargetedSeat(e){this.targetedSeatNumber=e;for(const[t,n]of this.magesBySeat)n.targeted=t===e}syncRoster(e,t){var c,h,u;const n=[...e.seats].sort((d,f)=>d.seatNumber-f.seatNumber),s=t??((c=n[0])==null?void 0:c.seatNumber)??null,r=n.map(d=>`${d.seatNumber}:${d.controllerType}:${d.userId}`).join("|")+`#${s}`;if(r===this.rosterKey){for(const d of n){const f=this.magesBySeat.get(d.seatNumber);f&&f.setHandCount(d.handCount??((h=d.hand)==null?void 0:h.length)??0)}return}this.rosterKey=r,this.localLayoutSeatNumber=s;for(const d of this.magesBySeat.values())this.scene.remove(d.root);this.magesBySeat.clear();const a=n.find(d=>d.seatNumber===s)??null,o=n.filter(d=>d.seatNumber!==s);if(a){const d=Qh(this,ga[0],{variant:a.seatNumber,isLocal:!0,handCount:a.handCount??((u=a.hand)==null?void 0:u.length)??4});this._placeMage(d,a.seatNumber,"local",-3.05,2.86),this.magesBySeat.set(a.seatNumber,d)}const l=su(o.length,this.camera.aspect);o.forEach((d,f)=>{var p;const g=Qh(this,rM(f,f),{variant:d.seatNumber,isLocal:!1,handCount:d.handCount??((p=d.hand)==null?void 0:p.length)??4}),[_,m]=l[f]??[0,-3.2];this._placeMage(g,d.seatNumber,"opponent",_,m),this.magesBySeat.set(d.seatNumber,g)}),this.setTurnSeat(this.turnSeatNumber),this.setTargetedSeat(this.targetedSeatNumber)}_placeMage(e,t,n,s,r){e.root.position.set(s,0,r),e.root.rotation.y=Math.atan2(-s,-.35-r),e.root.userData.seatNumber=t,n==="local"&&(e.root.rotation.y=Math.atan2(0-s,-.35-r),e.root.visible=!1),this.scene.add(e.root)}repositionOpponents(){if(this.localLayoutSeatNumber==null)return;const e=[...this.magesBySeat.keys()].filter(n=>n!==this.localLayoutSeatNumber).sort((n,s)=>n-s);if(e.length===0)return;const t=su(e.length,this.camera.aspect);e.forEach((n,s)=>{const r=this.magesBySeat.get(n);if(r==null)return;const[a,o]=t[s]??[0,-3.2];r.root.position.set(a,0,o),r.root.rotation.y=Math.atan2(-a,-.35-o)})}getMage(e){return this.magesBySeat.get(e)??null}getMageChestPosition(e,t=1.42){const n=this.getMage(e);return n?n.root.localToWorld(new P(0,t,.15)):new P(0,1.4,0)}_localEffectPosition(e=1.5){const t=this.camera.aspect<1.05,n=t?-2.15:-2.65,s=zt((t?-.22:-.18)+(e-1.38)*.12,-.42,.04);return this.camera.localToWorld(new P(0,s,n))}getSeatEffectPosition(e,t=1.42){return e===this.localLayoutSeatNumber?this._localEffectPosition(t):this.getMageChestPosition(e,t)}_getLocalCardStart(){return this.camera.updateWorldMatrix(!0,!1),{position:this.camera.localToWorld(new P(0,-.78,-4.62)),quaternion:this.camera.quaternion.clone()}}projectSeat(e,t=2.88){if(e===this.localLayoutSeatNumber){const a=this._localEffectPosition(t-.55).project(this.camera);return{x:(a.x*.5+.5)*this.width,y:(-a.y*.5+.5)*this.height,visible:a.z<1}}const n=this.getMage(e);if(!n)return null;n.root.updateWorldMatrix(!0,!1);const r=n.root.localToWorld(new P(0,t,0)).clone().project(this.camera);return{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,visible:r.z>-1&&r.z<1}}projectPoint(e){const t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,visible:t.z>-1&&t.z<1}}_normalizePointer(e,t){const n=this.canvas.getBoundingClientRect();return new he((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}_prepareRaycaster(e,t){this.raycaster||(this.raycaster=new Ku);const n=this._normalizePointer(e,t);return this.raycaster.setFromCamera(n,this.camera),{raycaster:this.raycaster,ndc:n}}pickHandCard(e,t){const n=this.handOrder.length;if(n===0)return null;const s=this._handMetrics(),r=ii/2+.015,a=Si/2+.015,o=[[-r,-a],[r,-a],[r,a],[-r,a]],l=[new P,new P,new P,new P],c=[[0,0],[0,0],[0,0],[0,0]];let h=null;for(let u=0;u<n;u+=1){const d=this.handCards.get(this.handOrder[u]);if(!d)continue;const f=this._handBasePose(u,n,s,this.handScroll),g=Math.cos(f.rotation),_=Math.sin(f.rotation);for(let M=0;M<4;M+=1){const[E,v]=o[M];l[M].set(f.x+E*g-v*_,f.y+E*_+v*g,f.z).applyMatrix4(this.camera.projectionMatrix),c[M][0]=(l[M].x*.5+.5)*this.width,c[M][1]=(-l[M].y*.5+.5)*this.height}let m=0,p=!0;for(let M=0;M<4;M+=1){const[E,v]=c[M],[w,y]=c[(M+1)%4],A=(w-E)*(t-v)-(y-v)*(e-E);if(Math.abs(A)<1e-4)continue;const x=A>0?1:-1;if(m===0)m=x;else if(m!==x){p=!1;break}}p&&(h=d)}return h}pickOpponent(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=[];for(const[a,o]of this.magesBySeat)a!==this.localLayoutSeatNumber&&s.push(o.root);const r=n.intersectObjects(s,!0);for(const a of r){const o=sM(a.object);if(o!=null&&o!==this.localLayoutSeatNumber)return o}return null}isOverPlayArea(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=new si(new P(0,1,0),-gt),r=new P;return n.ray.intersectPlane(s,r)?Math.abs(r.x)<4.25&&Math.abs(r.z)<2.55:!1}ndcToHandWorld(e){const t=us-.16,n=Math.tan(Zs.degToRad(sa/2))*t;return new P(e.x*n*this.camera.aspect,e.y*n+.06,-t)}_getCardTexture(e){if(!e)return Promise.resolve(null);if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.textureLoader.loadAsync(e).then(n=>(n.colorSpace=Yt,n.anisotropy=Math.max(4,this.maxAniso),n.needsUpdate=!0,n)).catch(()=>null);return this.textureCache.set(e,t),t}_makeCardMaterial(){return new Ut({color:16777215,transparent:!0,alphaTest:.05,side:tn,toneMapped:!1})}_makeCardShadowMaterial(e=.68){return new Ut({map:this.cardShadowTexture,transparent:!0,opacity:e,depthWrite:!1,toneMapped:!1})}getScreenRectForMesh(e){if(!e)return null;e.updateWorldMatrix(!0,!1);const t=this.canvas.getBoundingClientRect(),n=ii/2,s=Si/2,r=[[-n,-s],[n,-s],[n,s],[-n,s]];let a=1/0,o=1/0,l=-1/0,c=-1/0;const h=new P;for(const[u,d]of r){h.set(u,d,0).applyMatrix4(e.matrixWorld).project(this.camera);const f=t.left+(h.x*.5+.5)*t.width,g=t.top+(-h.y*.5+.5)*t.height;a=Math.min(a,f),o=Math.min(o,g),l=Math.max(l,f),c=Math.max(c,g)}return!Number.isFinite(a)||!Number.isFinite(o)?null:{x:a,y:o,width:Math.max(1,l-a),height:Math.max(1,c-o)}}getHandCardScreenRect(e){const t=this.handCards.get(e);if(!t)return null;const n=this.getScreenRectForMesh(t.mesh);return n?{...n,rotation:-4}:null}_createHandCard(e){const t=new vt(new Ht(ii,Si),this._makeCardMaterial());t.userData={kind:"hand-card",instanceId:e.instanceId},t.renderOrder=10,t.material.depthTest=!1,t.material.depthWrite=!1;const n=new bs(new zi({map:this.glowTexture,color:6540031,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Jt,toneMapped:!1}));n.scale.set(1.28,1.8,1),n.visible=!1,n.renderOrder=4;const s=new vt(this.cardShadowGeometry,this._makeCardShadowMaterial(.66));s.material.depthTest=!1,s.renderOrder=1,this.handLayer.add(s,n,t);const r={instanceId:e.instanceId,card:e,mesh:t,glow:n,shadow:s,position:new P(0,Ro,-us),targetPosition:new P(0,Ro,-us),rotation:0,targetRotation:0,scale:1,targetScale:1,zIndex:0,responseUsable:!1,initialized:!1};return this._getCardTexture(e.imageUrl).then(a=>{if(a==null)return;const o=this.handCards.get(e.instanceId);o!=null&&(o.mesh.material.map=a,o.mesh.material.needsUpdate=!0)}),r}setHand(e){const t=iM(e),n=new Set(this.handOrder),s=new Set(t.map(d=>d.instanceId));for(const[d,f]of[...this.handCards.entries()])s.has(d)||(this.handLayer.remove(f.mesh,f.glow,f.shadow),f.mesh.geometry.dispose(),f.mesh.material.dispose(),f.glow.material.dispose(),f.shadow.material.dispose(),this.handCards.delete(d));for(const d of t){const f=this.handCards.get(d.instanceId);f?f.card=d:this.handCards.set(d.instanceId,this._createHandCard(d))}this.handOrder=t.map(d=>d.instanceId),s.has(this.handInteraction.hoveredId)||(this.handInteraction.hoveredId=""),s.has(this.handInteraction.selectedId)||(this.handInteraction.selectedId=""),s.has(this.handInteraction.draggingId)||(this.handInteraction.draggingId="");const r=this.handOrder.some(d=>n.has(d));if(n.size===0||!r){this.handScroll=0,this.handScrollTarget=0;return}const a=this.handOrder.filter(d=>!n.has(d));if(a.length===0)return;const o=this._handMetrics();if(o.maxShift<=1e-4)return;const l=a[a.length-1],h=(this.handOrder.indexOf(l)-(this.handOrder.length-1)/2)*o.spacing,u=h+this.handScrollTarget;if(u>o.centerLimit||u<-o.centerLimit){const d=u>o.centerLimit?o.centerLimit-h:-o.centerLimit-h;this.handScrollTarget=zt(d,-o.maxShift,o.maxShift)}}_handMetrics(){const t=Math.tan(Zs.degToRad(sa/2))*us*this.camera.aspect,n=this.handOrder.length,s=zt(t*.16,.28,.48),r=n>1?(n-1)/2*s:0,a=Math.max(.18,t-ii*.5-Zx),o=Math.max(0,r-a),l=t*2/Math.max(1,this.width);return{spacing:s,visibleHalfWidth:t,total:n,contentHalf:r,centerLimit:a,maxShift:o,worldPerPixel:l}}_handBasePose(e,t,n,s){const a=(e-(t-1)/2)*n.spacing+s,o=Ro+Math.abs(a)*Yx,l=-us-Math.abs(a)*Jx,c=-a*$x;return{x:a,y:o,z:l,rotation:c}}isPointInHandZone(e,t){return-(t/Math.max(1,this.height)*2-1)<-.2}scrollHandByWheel(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=zt(this.handScrollTarget-e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}scrollHandByDragPixels(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=zt(this.handScrollTarget+e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}stepHandScroll(e){if(this.handOrder.length===0)return!1;const t=this._handMetrics();if(t.maxShift<=1e-4)return!1;const n=Math.max(.26,t.spacing*2.4);return this.handScrollTarget=zt(this.handScrollTarget-e*n,-t.maxShift,t.maxShift),!0}getHandScrollInfo(){const e=this._handMetrics(),t=e.maxShift>1e-4,n=t?this.handScrollTarget:0,s=t?this.handScroll:0;return{scrollable:t,canPrev:t&&n<e.maxShift-.002,canNext:t&&n>-e.maxShift+.002,progress:t?zt((e.maxShift-s)/(2*e.maxShift),0,1):0}}_updateHand(e){var g;const t=this.handOrder,n=t.length;if(n===0){this.handScroll=0,this.handScrollTarget=0;return}const s=this.handInteraction,r=this._handMetrics();this.handScrollTarget=r.maxShift>1e-4?zt(this.handScrollTarget,-r.maxShift,r.maxShift):0;const a=1-Math.exp(-e*18);this.handScroll+=(this.handScrollTarget-this.handScroll)*a,Math.abs(this.handScrollTarget-this.handScroll)<4e-4&&(this.handScroll=this.handScrollTarget),(g=this.onHandFrame)==null||g.call(this);const o=s.draggingId||s.selectedId||s.hoveredId,l=o?t.indexOf(o):-1,c=s.draggingId&&s.dragNdc?this.ndcToHandWorld(s.dragNdc):null,h=this.camera.aspect,u=Math.tan(Zs.degToRad(sa/2))*us,d=u*h,f=Si/2;for(let _=0;_<n;_+=1){const m=t[_],p=this.handCards.get(m);if(!p)continue;const M=this._handBasePose(_,n,r,this.handScroll);let E=M.x,v=M.y,w=M.z,y=M.rotation,A=1;const x=s.hoveredId===m,T=s.selectedId===m||s.draggingId===m,C=s.draggingId===m;let L=0;if(!C&&!T&&l>=0){const ee=Math.abs(_-l);L=Math.exp(-(ee*ee)/(2*jh*jh)),L<.004&&(L=0)}if(C&&c)E=zt(c.x,-d+.42,d-.42),v=zt(c.y,-u+.52,u-.6),w=c.z,y=0,A=1.07;else if(T)v+=.33,w+=.44,y=0,A=1.4;else if(L>0){const ee=1+Kx*L,q=Math.sin(M.rotation),ne=Math.cos(M.rotation),se=M.x+f*q,De=M.y-f*ne,Re=Qx*L;E=se-f*ee*q,v=De+Re+f*ee*ne,w=M.z+jx*L,y=M.rotation,A=ee}p.targetPosition.set(E,v,w),p.targetRotation=y,p.targetScale=A,p.zIndex=T?2e3:x?1700:100+_,p.initialized||(this.reducedMotion?(p.position.copy(p.targetPosition),p.rotation=p.targetRotation,p.scale=p.targetScale):(p.position.set(p.targetPosition.x,p.targetPosition.y-.46,p.targetPosition.z+.12),p.rotation=p.targetRotation*.75,p.scale=p.targetScale*.9),p.initialized=!0);const D=1-Math.exp(-e*(C?28:T||x||L>.02?20:17));p.position.lerp(p.targetPosition,D),p.rotation+=(p.targetRotation-p.rotation)*D,p.scale+=(p.targetScale-p.scale)*D,p.mesh.position.copy(p.position),p.mesh.rotation.z=p.rotation;const z=x&&!C&&!s.selectedId?this.pointer.y*.055:0,U=x&&!C&&!s.selectedId?this.pointer.x*.085:0;p.mesh.rotation.x+=(z-p.mesh.rotation.x)*D,p.mesh.rotation.y+=(U-p.mesh.rotation.y)*D,p.mesh.scale.setScalar(p.scale),p.mesh.renderOrder=p.zIndex;const k=p.shadow;k.position.set(p.mesh.position.x+.05*p.scale,p.mesh.position.y-.066*p.scale,p.mesh.position.z-.012),k.rotation.z=p.mesh.rotation.z,k.scale.setScalar(p.scale),k.renderOrder=p.zIndex-.5,k.material.opacity=x||T?.8:.62;const Y=s.responseActive&&s.responseCardIds.has(m),W=s.responseActive&&!Y&&m!==s.hoveredId&&m!==s.selectedId;if(p.responseUsable=Y,p.mesh.material.color.setScalar(W?.42:1),p.mesh.material.opacity=W?.7:1,p.glow.visible=Y,Y){const ee=.5+Math.sin(this.time*5+_)*.5;p.glow.material.opacity=.42+ee*.28,p.glow.position.copy(p.position),p.glow.position.z-=.035,p.glow.renderOrder=p.zIndex-1,p.glow.scale.set(1.22+ee*.06,1.72+ee*.08,1)}}}async showPlayedCard(e,t){var g,_;if(e==null){this.clearCenterCard();return}if(((_=(g=this.centerState)==null?void 0:g.card)==null?void 0:_.instanceId)===e.instanceId)return;this.clearCenterCard();const n=new vt(new Ht(ii,Si),this._makeCardMaterial());n.material.color.setHex(14142905),n.renderOrder=3,this.centerCardGroup.add(n);const s=this.getMage(t),r=t===this.localLayoutSeatNumber,a=r?this._getLocalCardStart():null,o=a?a.position:s?this.getMageChestPosition(t,1.55):new P(0,2.2,-1.2),l=new P(0,gt+.07,-.08),c=new Yn().setFromEuler(new wn(-Math.PI/2,0,0)),h=a?a.quaternion:s?new Yn().setFromEuler(new wn(-.14,s.root.rotation.y,0)):c.clone();n.position.copy(o),n.quaternion.copy(h),n.scale.setScalar(.82);const u=new vt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));u.quaternion.copy(aa),u.position.set(l.x+.055,ia+.001,l.z+.07),u.scale.setScalar(.9),u.renderOrder=2,this.centerCardGroup.add(u);const d={card:e,actorSeatNumber:t,mesh:n,shadow:u,elapsed:0,duration:this.reducedMotion?1:.76,start:o.clone(),finalPosition:l,startQuaternion:h,finalQuaternion:c,arrived:!1};if(this.centerState=d,s){s.cast(1);const m=r?this.getSeatEffectPosition(t,1.6):this.getMageChestPosition(t,2.55);this.spawnBurst(m,s.palette.glow,12,{upward:!0,speed:.65,duration:.65})}const f=await this._getCardTexture(e.imageUrl);this.centerState===d&&f&&(n.material.map=f,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}clearCenterCard(){this.centerState&&(this.centerCardGroup.remove(this.centerState.mesh,this.centerState.shadow),this.centerState.mesh.geometry.dispose(),this.centerState.mesh.material.dispose(),this.centerState.shadow.material.dispose(),this.centerState=null)}_updateCenterCard(e){const t=this.centerState;if(!t)return;t.elapsed+=e;const n=zt(t.elapsed/t.duration,0,1),s=nu(n);if(t.mesh.position.lerpVectors(t.start,t.finalPosition,s),t.mesh.position.y+=Math.sin(n*Math.PI)*.82,t.mesh.quaternion.slerpQuaternions(t.startQuaternion,t.finalQuaternion,tu(n)),t.mesh.rotation.z+=Math.sin(n*Math.PI)*.1,t.mesh.scale.setScalar(eu(.82,1,s)),t.shadow){const r=tu(zt((n-.12)/.72,0,1));t.shadow.material.opacity=r*.8,t.shadow.position.set(t.finalPosition.x+.055+(1-r)*.05,ia+.001,t.finalPosition.z+.07+(1-r)*.05),t.shadow.scale.setScalar(eu(.88,1.04,r))}!t.arrived&&n>=1&&(t.arrived=!0,this.spawnBurst(t.finalPosition.clone().add(new P(0,.12,0)),16766083,16,{upward:!0,speed:.6,duration:.55}))}_getObjectAnchor(e){if(e===this.localLayoutSeatNumber)return this.camera.aspect<1.05?new P(-.85,gt+Po,.05):new P(-1.85,gt+Po,.05);const t=this.getMage(e);if(!t)return null;const n=t.root.position.x,s=t.root.position.z,r=Math.hypot(n,s)||1,a=Math.min(eM,Math.max(.45,r-.2));return new P(n-n/r*a,gt+Po,s-s/r*a)}_createTableObject(e,t){var u;const n=new vt(new Ht(ii,Si),this._makeCardMaterial());n.userData={kind:"table-object",instanceId:e.instanceId,seatNumber:t},n.material.color.setHex(14142905);const s=this.getMage(t),r=t===this.localLayoutSeatNumber?this._getLocalCardStart():null,a=r?r.position:s?this.getMageChestPosition(t,1.55):new P(0,gt+.5,-1.2),o=r?r.quaternion:s?new Yn().setFromEuler(new wn(-.14,s.root.rotation.y,0)):aa.clone();n.position.copy(a),n.quaternion.copy(o),n.scale.setScalar(.62),n.renderOrder=20,this.objectLayer.add(n);const l=new vt(new Ht(1,1),new Ut({map:this.glowTexture,color:((u=s==null?void 0:s.palette)==null?void 0:u.glow)??15121778,transparent:!0,opacity:0,depthWrite:!1,blending:Jt,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.renderOrder=12,this.objectLayer.add(l);const c=new vt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));c.quaternion.copy(aa),c.position.set(a.x,ia,a.z),c.renderOrder=11,c.visible=!1,this.objectLayer.add(c);const h={card:e,seatNumber:t,mesh:n,glow:l,shadow:c,position:a.clone(),targetPosition:a.clone(),scale:.62,targetScale:.74,glowOpacity:0};return this._getCardTexture(e.imageUrl).then(d=>{if(d==null)return;const f=this.tableCardObjects.get(e.instanceId);f==null||f.mesh!==n||(n.material.map=d,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}),h}_disposeTableObject(e){this.objectLayer.remove(e.mesh,e.glow,e.shadow),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.glow.geometry.dispose(),e.glow.material.dispose(),e.shadow.material.dispose()}setTableObjects(e){const t=new Set,n=new Map;for(const s of e??[]){const r=[];for(const a of s.cards??[]){if((a==null?void 0:a.instanceId)==null)continue;t.add(a.instanceId);let o=this.tableCardObjects.get(a.instanceId);o?(o.card=a,o.seatNumber!==s.seatNumber&&(o.seatNumber=s.seatNumber,o.mesh.userData.seatNumber=s.seatNumber)):(o=this._createTableObject(a,s.seatNumber),this.tableCardObjects.set(a.instanceId,o)),r.push(o)}r.length>0&&n.set(s.seatNumber,r)}for(const[s,r]of[...this.tableCardObjects.entries()])t.has(s)||(this._disposeTableObject(r),this.tableCardObjects.delete(s));this.tableCardOrderBySeat=n,t.has(this.hoveredTableCardId)||(this.hoveredTableCardId="")}setTableHover(e){this.hoveredTableCardId=e||""}pickTableCard(e,t){var c,h;const{raycaster:n}=this._prepareRaycaster(e,t),s=[],r=new Map;for(const u of this.tableCardObjects.values())u.mesh.visible&&(s.push(u.mesh),r.set(u.mesh,u));if((c=this.centerState)!=null&&c.mesh&&s.push(this.centerState.mesh),s.length===0)return null;const a=n.intersectObjects(s,!1);if(a.length===0)return null;const o=a[0].object;if(((h=this.centerState)==null?void 0:h.mesh)===o)return{card:this.centerState.card,ownerSeatNumber:this.centerState.actorSeatNumber??null,source:"played",mesh:o,screenRect:this.getScreenRectForMesh(o)};const l=r.get(o);return l?{card:l.card,ownerSeatNumber:l.seatNumber,source:"object",mesh:o,screenRect:this.getScreenRectForMesh(o)}:null}_updateTableObjects(e){var t;for(const[n,s]of this.tableCardOrderBySeat){if(s.length===0)continue;const r=this._getObjectAnchor(n);if(r==null)continue;const a=s.length,l=n===this.localLayoutSeatNumber&&this.camera.aspect<1.05?a<=2?.68:a<=4?.58:a<=6?.5:.45:1,c=(a<=2?.8:a<=4?.74:a<=6?.68:a<=8?.62:.55)*l,h=ii*c,u=h*.88,d=a<=1?0:Math.max(.14,Math.min(u,(tM-h)/(a-1))),f=this.getMage(n);for(let g=0;g<a;g+=1){const _=s[g],m=this.hoveredTableCardId===_.card.instanceId,p=r.x+(g-(a-1)/2)*d,M=r.y+g*.006+(m?nM:0);_.targetPosition.set(p,M,r.z),_.targetScale=c*(m?1.08:1);const E=1-Math.exp(-e*(m?14:9));_.position.lerp(_.targetPosition,E),_.scale+=(_.targetScale-_.scale)*E,_.mesh.position.copy(_.position),_.mesh.scale.setScalar(_.scale),_.mesh.quaternion.slerp(aa,1-Math.exp(-e*8)),_.mesh.renderOrder=m?60:20+g;const v=_.position.distanceTo(_.targetPosition),y=zt(1-v/.7,0,1)*(m?.34:.2);_.glowOpacity+=(y-_.glowOpacity)*(1-Math.exp(-e*8)),((t=f==null?void 0:f.palette)==null?void 0:t.glow)!=null&&_.glow.material.color.setHex(f.palette.glow),_.glow.material.opacity=_.glowOpacity,_.glow.position.set(_.position.x,gt+.05,_.position.z),_.glow.scale.set(ii*_.scale*2.1,Si*_.scale*1.8,1);const A=zt(1-v/.85,0,1);_.shadow.visible=A>.01,_.shadow.position.set(p+.052,ia+g*.0015,r.z+.07),_.shadow.scale.setScalar(c*(m?1.06:.98)),_.shadow.material.opacity=A*(m?.78:.68)}}}setSeatGlow(e,t){const n=this.getMage(e);n&&n.cast(t)}inferTone(e){const t=`${(e==null?void 0:e.name)??""} ${(e==null?void 0:e.cardId)??""}`.toLowerCase();if(/fire|flame|feu|inferno|burn|brul|dragon/.test(t))return 16747069;if(/ice|frost|glace|gel|froid|cold|freeze/.test(t))return 8315903;if(/acid|poison|venin|venom|peste|plague/.test(t))return 9298537;if(/lightning|electric|eclair|orage|storm|tempete|foudre/.test(t))return 9160959;if(/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(t))return 12483583;if(/heal|soin|potion|vital|energy|energie|resurrect/.test(t))return 8843182;if(/shield|protection|robe|anneau|ring|resistance|armure|sanctuaire/.test(t))return 15977853;switch(e==null?void 0:e.categoryCode){case"AD":return 16744261;case"AM":return 16735338;case"A":return 8381094;case"O":return 15121778;case"CA":return 7589887;case"SO":return 11110399;case"E":return 16765818;case"SC":return 12159231;default:return 10346495}}triggerCardEffect(e,t,n=[]){const s=this.getMage(t);s&&s.cast(1);const r=this.inferTone(e),a=n.length>0?n:[t];for(const o of a){if(!this.getMage(o))continue;const c=o===this.localLayoutSeatNumber,h=this.getSeatEffectPosition(o,1.52);this.spawnBurst(h,r,26,{upward:/heal|soin|potion|vital|energy|energie/i.test((e==null?void 0:e.name)??""),speed:1.15,duration:.9}),c?this.spawnRing(h,r,.065,.58,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(o,h),r,.55,.7)}}triggerDamage(e,t){const n=this.getMage(e);n&&n.hurt();const s=e===this.localLayoutSeatNumber,r=this.getSeatEffectPosition(e,1.38);this.spawnBurst(r,16735043,Math.min(46,22+t*2),{speed:1.35,duration:.95}),this.spawnBurst(r.clone().add(new P(0,.2,0)),16765850,8,{speed:.8,duration:.65}),s?this.spawnRing(r,16736840,.085,.68,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,r),16736840,.72,.75),this.shake=Math.min(1,this.shake+.55)}triggerHeal(e,t){const n=e===this.localLayoutSeatNumber,s=this.getSeatEffectPosition(e,1.45);this.spawnBurst(s,7598240,Math.min(42,18+t*2),{upward:!0,speed:.8,duration:1.1}),this.spawnBurst(s.clone().add(new P(0,.25,0)),16769953,10,{upward:!0,speed:.55,duration:.9}),n?this.spawnRing(s,8188074,.065,.72,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,s),8188074,.6,.82)}_getTargetRingPosition(e,t){const n=this._getObjectAnchor(e);return n!=null?new P(n.x,gt+.062,n.z):new P((t==null?void 0:t.x)??0,gt+.062,(t==null?void 0:t.z)??0)}spawnRing(e,t,n=.8,s=.6,{billboard:r=!1}={}){const a=new Ut({color:t,transparent:!0,opacity:.75,blending:Jt,depthWrite:!1,side:tn,toneMapped:!1}),o=new vt(new fr(.18,.23,40),a);r?o.quaternion.copy(this.camera.quaternion):o.rotation.x=-Math.PI/2,o.position.copy(e),o.userData={kind:"ring",age:0,duration:s,grow:n},this.scene.add(o),this.rings??(this.rings=[]),this.rings.push(o)}spawnBurst(e,t,n=20,{speed:s=1,duration:r=.8,upward:a=!1}={}){const o=new Ye(t);for(let l=0;l<n;l+=1){const c=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particleLimit;const h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),d=s*(.3+Math.random()*.9),f=Math.sin(u)*Math.cos(h)*d,g=Math.sin(u)*Math.sin(h)*d,_=a?Math.abs(Math.cos(u))*d*.85+.25:Math.cos(u)*d*.55+.36;this.particlePositions[c*3]=e.x+(Math.random()-.5)*.15,this.particlePositions[c*3+1]=e.y+(Math.random()-.5)*.18,this.particlePositions[c*3+2]=e.z+(Math.random()-.5)*.15,this.particleVelocity[c*3]=f,this.particleVelocity[c*3+1]=_,this.particleVelocity[c*3+2]=g,this.particleLife[c]=r*(.62+Math.random()*.48),this.particleMaxLife[c]=this.particleLife[c],this.particleBaseColor[c*3]=o.r,this.particleBaseColor[c*3+1]=o.g,this.particleBaseColor[c*3+2]=o.b}}_updateParticles(e){const t=this.particlePositions,n=this.particleColors;for(let s=0;s<this.particleLimit;s+=1){const r=this.particleLife[s];if(r<=0){n[s*3]=0,n[s*3+1]=0,n[s*3+2]=0;continue}const a=r-e;this.particleLife[s]=a;const o=Math.exp(-e*1.9);this.particleVelocity[s*3+1]-=e*1.3,this.particleVelocity[s*3]*=o,this.particleVelocity[s*3+1]*=o,this.particleVelocity[s*3+2]*=o,t[s*3]+=this.particleVelocity[s*3]*e,t[s*3+1]+=this.particleVelocity[s*3+1]*e,t[s*3+2]+=this.particleVelocity[s*3+2]*e;const l=Math.max(0,a/this.particleMaxLife[s]),c=.75+Math.sin(this.time*24+s*7.3)*.25;n[s*3]=this.particleBaseColor[s*3]*l*c,n[s*3+1]=this.particleBaseColor[s*3+1]*l*c,n[s*3+2]=this.particleBaseColor[s*3+2]*l*c}if(this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0,this.rings)for(let s=this.rings.length-1;s>=0;s-=1){const r=this.rings[s];r.userData.age+=e;const a=zt(r.userData.age/r.userData.duration,0,1),o=r.userData.grow,l=1+nu(a)*o*7.5;r.scale.setScalar(l),r.material.opacity=(1-a)*.75,a>=1&&(this.scene.remove(r),r.geometry.dispose(),r.material.dispose(),this.rings.splice(s,1))}}_updateCamera(e){const t=ra[this.mode]??ra.lobby,n=1-Math.exp(-e*2.1);this.cameraState.position.lerp(t.position,n),this.cameraState.target.lerp(t.target,n),this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*Math.min(1,e*2.8),this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*Math.min(1,e*2.8);const s=this.reducedMotion?0:this.pointer.x*.28,r=this.reducedMotion?0:-this.pointer.y*.14,a=this.shake,o=Math.sin(this.time*62)*.05*a,l=Math.cos(this.time*48)*.035*a;this.shake=Math.max(0,this.shake-e*2.5),this.camera.position.set(this.cameraState.position.x+s+o,this.cameraState.position.y+r+l,this.cameraState.position.z);const c=this.cameraState.target;this.camera.lookAt(c.x+s*.12,c.y+r*.15,c.z)}_sampleFps(e){if(this._fpsWindowStart===0||document.hidden){this._fpsWindowStart=e,this._fpsFrames=0;return}this._fpsFrames+=1;const t=e-this._fpsWindowStart;if(t>2500){this._fpsWindowStart=e,this._fpsFrames=0;return}if(t>=500){const n=this._fpsFrames*1e3/t;this._fpsWindowStart=e,this._fpsFrames=0,this.fps=n,this.onFps&&this.onFps(n)}}_loop(e){var n;this.raf=requestAnimationFrame(this._loop),this._sampleFps(e);const t=this.lastTimestamp===0?1/60:Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e,this.time+=t,this._updateCamera(t),this.environment.update(this.time,t,this.pointer);for(const s of this.magesBySeat.values())s.update(this.time,t);this._updateHand(t),this._updateCenterCard(t),this._updateTableObjects(t),this._updateParticles(t),this.usePost&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.firstFrameSent||(this.firstFrameSent=!0,(n=this.onFirstFrame)==null||n.call(this))}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const Il=844/1264,oa=1,Io=1/Il,Lo=32,zs=5,oM=620;function yi(i,e,t){return Math.max(e,Math.min(t,i))}function ds(i,e,t){return i+(e-i)*t}function lM(i){const e=yi(i,0,1);return 1-Math.pow(1-e,3)}function cM(i,e,t){const n=new Vu,s=i/2,r=e/2,a=Math.min(t,s,r);return n.moveTo(-s+a,-r),n.lineTo(s-a,-r),n.quadraticCurveTo(s,-r,s,-r+a),n.lineTo(s,r-a),n.quadraticCurveTo(s,r,s-a,r),n.lineTo(-s+a,r),n.quadraticCurveTo(-s,r,-s,r-a),n.lineTo(-s,-r+a),n.quadraticCurveTo(-s,-r,-s+a,-r),n}class hM{constructor(e,{backTextureUrl:t="",onRequestClose:n=null}={}){this.canvas=e,this.backTextureUrl=t,this.onRequestClose=n,this.isOpen=!1,this.currentCard=null,this.raf=0,this.lastTime=0,this.width=0,this.height=0,this.visibleH=3,this.visibleW=5,this.baseScale=1,this.zoom=1,this.zoomTarget=1,this.yaw=-.16,this.pitch=.03,this.yawTarget=-.16,this.pitchTarget=.03,this.fly=null,this.drag=null,this.pointerOverCard=!1,this.textureCache=new Map,this.raycaster=new Ku,this.pointer=new he,this.renderer=new ad({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Yt,this.renderer.toneMapping=Nn,this.scene=new Sl,this.camera=new ln(Lo,1,.1,30),this.camera.position.set(0,0,zs),this.camera.lookAt(0,0,0),this.keyLight=new yo(16773590,3.2),this.keyLight.position.set(2.4,3.4,6),this.rimLight=new yo(8369919,2),this.rimLight.position.set(-4,1.2,2.4),this.fillLight=new yo(16757611,.9),this.fillLight.position.set(1.5,-3.2,4),this.scene.add(new xm(12571903,1.5),this.keyLight,this.rimLight,this.fillLight),this.cardRoot=new xt,this.cardSpin=new xt,this.cardSpin.rotation.order="YXZ",this.cardRoot.add(this.cardSpin),this.scene.add(this.cardRoot);const s=.024,r=.006,a=cM(oa,Io,.052),o=new ac(a,{depth:s,bevelEnabled:!0,bevelThickness:r,bevelSize:.004,bevelSegments:2,steps:1});o.translate(0,0,-s/2),this.coreMaterial=new Et({color:727862,roughness:.52,metalness:.18}),this.coreMesh=new vt(o,this.coreMaterial),this.coreMesh.renderOrder=0;const l=new Ht(oa,Io);this.frontMaterial=new Ut({color:858930,transparent:!0,alphaTest:.04,depthWrite:!0,toneMapped:!1,side:ci}),this.frontMesh=new vt(l,this.frontMaterial),this.frontMesh.position.z=.02,this.frontMesh.renderOrder=2,this.frontMesh.visible=!1,this.backMaterial=new Ut({color:858930,transparent:!0,alphaTest:.04,depthWrite:!0,toneMapped:!1,side:ci}),this.backMesh=new vt(l,this.backMaterial),this.backMesh.position.z=-.02,this.backMesh.rotation.y=Math.PI,this.backMesh.renderOrder=1,this.backMesh.visible=!1,this.cardSpin.add(this.coreMesh,this.frontMesh,this.backMesh),this.cardRoot.scale.setScalar(this.baseScale),this._loadBackTexture(),this._onPointerDown=this._onPointerDown.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onPointerUp=this._onPointerUp.bind(this),this._onPointerCancel=this._onPointerCancel.bind(this),this._onPointerLeave=this._onPointerLeave.bind(this),this._onWheel=this._onWheel.bind(this),this._onWindowResize=this._onWindowResize.bind(this),e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("wheel",this._onWheel,{passive:!1}),e.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver=="function"&&(this.resizeObserver=new ResizeObserver(()=>{this.isOpen&&this._resize()}),this.resizeObserver.observe(e))}_loadTexture(e,t,n=null){if(!e)return;let s=this.textureCache.get(e);s==null&&(s={texture:null,failed:!1,callbacks:[]},this.textureCache.set(e,s),new El().load(e,a=>{a.colorSpace=Yt,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a.needsUpdate=!0,s.texture=a;const o=s.callbacks.splice(0);for(const l of o)l(a)},void 0,()=>{s.failed=!0;const a=s.callbacks.splice(0);for(const o of a)o(null);n&&n()})),s.texture!=null?t(s.texture):s.failed?n&&n():s.callbacks.push(t)}_loadBackTexture(){this.backTextureUrl&&(this._applyBack=e=>{e!=null&&(this.backMaterial.map=e,this.backMaterial.color.setHex(16777215),this.backMaterial.needsUpdate=!0,this.backMesh.visible=!0)},this._loadTexture(this.backTextureUrl,this._applyBack))}_setFrontCard(e){this.frontMesh.visible=!1,this.frontMaterial.map=null,this.frontMaterial.color.setHex(858930),this.frontMaterial.needsUpdate=!0,e!=null&&e.imageUrl&&this._loadTexture(e.imageUrl,t=>{t!=null&&(!this.isOpen||this.currentCard!==e||(this.frontMaterial.map=t,this.frontMaterial.color.setHex(16777215),this.frontMaterial.needsUpdate=!0,this.frontMesh.visible=!0))})}_onWindowResize(){this.isOpen&&this._resize()}_resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),n=Math.max(1,Math.round(e.height||window.innerHeight));(t!==this.width||n!==this.height)&&(this.width=t,this.height=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix());const s=Math.tan(Zs.degToRad(Lo/2))*zs;this.visibleH=s*2,this.visibleW=this.visibleH*this.camera.aspect;const r=Math.min(this.visibleH*.8,this.visibleW*.84/Il);this.baseScale=r/Io}_pixelsPerUnit(e=zs){const t=2*Math.tan(Zs.degToRad(Lo/2))*e;return this.height/t}_pointerNdc(e,t){const n=this.canvas.getBoundingClientRect();return this.pointer.set((e-n.left)/Math.max(1,n.width)*2-1,-((t-n.top)/Math.max(1,n.height))*2+1),this.pointer}_hitsCard(e,t){this.scene.updateMatrixWorld(!0),this.raycaster.setFromCamera(this._pointerNdc(e,t),this.camera);const n=[this.frontMesh,this.backMesh,this.coreMesh].filter(s=>s.visible);return n.length===0?!1:this.raycaster.intersectObjects(n,!1).length>0}_setCursor(e){this.canvas.style.cursor!==e&&(this.canvas.style.cursor=e)}_onPointerDown(e){if(!this.isOpen||e.button!==0&&e.pointerType!=="touch"||this.drag!=null)return;e.preventDefault();const t=this._hitsCard(e.clientX,e.clientY);this.drag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startYaw:this.yawTarget,startPitch:this.pitchTarget,moved:!1,downOnCard:t},this.pointerOverCard=t;try{this.canvas.setPointerCapture(e.pointerId)}catch{}this._setCursor("grabbing")}_onPointerMove(e){if(!this.isOpen)return;if(this.drag==null){this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default");return}if(e.pointerId!==this.drag.pointerId)return;const t=e.clientX-this.drag.startX,n=e.clientY-this.drag.startY;!this.drag.moved&&Math.hypot(t,n)>5&&(this.drag.moved=!0),this.drag.moved&&(this.yawTarget=this.drag.startYaw+t*.0085,this.pitchTarget=yi(this.drag.startPitch+n*.0065,-.95,.95))}_endDrag(e,t){var s;if(this.drag==null||e.pointerId!==this.drag.pointerId)return;const n=this.drag;this.drag=null;try{this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId)}catch{}this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default"),!(!t||n.moved)&&(n.downOnCard?this.flip():(s=this.onRequestClose)==null||s.call(this))}_onPointerUp(e){this._endDrag(e,!0)}_onPointerCancel(e){this._endDrag(e,!1)}_onPointerLeave(){this.drag==null&&this._setCursor("default")}_onWheel(e){if(!this.isOpen)return;e.preventDefault();const t=Math.sign(e.deltaY||0);t!==0&&(this.zoomTarget=yi(this.zoomTarget-t*.075,.82,1.22))}flip(){if(!this.isOpen)return;if(Math.cos(this.yaw)>=0){const t=Math.round((this.yawTarget-Math.PI)/(Math.PI*2));this.yawTarget=Math.PI+t*Math.PI*2}else{const t=Math.round(this.yawTarget/(Math.PI*2));this.yawTarget=t*Math.PI*2}this.pitchTarget=0,this.zoomTarget=1}rotate(e=0,t=0){this.isOpen&&(this.yawTarget+=e,this.pitchTarget=yi(this.pitchTarget+t,-.95,.95))}handleKey(e){if(!this.isOpen)return!1;switch(e.key){case"ArrowLeft":return this.rotate(.24,0),!0;case"ArrowRight":return this.rotate(-.24,0),!0;case"ArrowUp":return this.rotate(0,.12),!0;case"ArrowDown":return this.rotate(0,-.12),!0;case" ":case"Enter":return this.flip(),!0;case"+":case"=":return this.zoomTarget=yi(this.zoomTarget+.08,.82,1.22),!0;case"-":case"_":return this.zoomTarget=yi(this.zoomTarget-.08,.82,1.22),!0;default:return!1}}open(e,t=null){if(!e)return;this.currentCard=e,this.isOpen=!0,this.drag=null,this.pointerOverCard=!1,this._resize(),this._setFrontCard(e),this.zoom=1,this.zoomTarget=1,this.yawTarget=-.16,this.pitchTarget=.03;const n=-.55,s=zs-n,r=this._pixelsPerUnit(s),a=this.baseScale*oa*this._pixelsPerUnit(zs),o=t!=null&&Number.isFinite(t.x)&&Number.isFinite(t.y),l=o&&t.width>0?t.width:a*.3,c=o?t.x+(t.width||0)/2:this.width/2,h=o?t.y+(t.height||(t.width?t.width/Il:0))/2:this.height*.74,u=yi(l/Math.max(1,oa*this.baseScale*r),.06,.72);this.fly={startedAt:performance.now(),duration:oM,startX:(c-this.width/2)/r,startY:-(h-this.height/2)/r,startZ:n,startScaleFactor:u,startYaw:.08,startPitch:.05},this.yaw=this.fly.startYaw,this.pitch=this.fly.startPitch,this.cardRoot.position.set(this.fly.startX,this.fly.startY,n),this.cardRoot.scale.setScalar(this.baseScale*this.fly.startScaleFactor),this.cardSpin.rotation.set(this.pitch,this.yaw,0),this._setCursor("default"),this._startLoop()}close(){this.isOpen=!1,this.currentCard=null,this.fly=null,this.drag=null,this.raf&&(cancelAnimationFrame(this.raf),this.raf=0),this._setCursor("default")}_startLoop(){if(this.raf)return;this.lastTime=performance.now();const e=t=>{if(!this.isOpen){this.raf=0;return}this.raf=requestAnimationFrame(e);const n=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this._update(t,n),this.renderer.render(this.scene,this.camera)};this.raf=requestAnimationFrame(e)}_update(e,t){let n;if(this.fly!=null){const s=yi((e-this.fly.startedAt)/this.fly.duration,0,1),r=lM(s);this.cardRoot.position.set(ds(this.fly.startX,0,r),ds(this.fly.startY,0,r),ds(this.fly.startZ,0,r)),this.yaw=ds(this.fly.startYaw,this.yawTarget,r),this.pitch=ds(this.fly.startPitch,this.pitchTarget,r),this.zoom=1,n=ds(this.baseScale*this.fly.startScaleFactor,this.baseScale,r),s>=1&&(this.fly=null,this.yaw=this.yawTarget,this.pitch=this.pitchTarget)}else{const s=1-Math.exp(-t*11);this.cardRoot.position.set(0,0,0),this.yaw+=(this.yawTarget-this.yaw)*s,this.pitch+=(this.pitchTarget-this.pitch)*s,this.zoom+=(this.zoomTarget-this.zoom)*s,n=this.baseScale*this.zoom}this.cardRoot.scale.setScalar(n),this.cardSpin.rotation.set(this.pitch,this.yaw,0)}}const uM=new Set(["action_start","attack_impact","hp_loss","hp_gain"]),dM=new Set(["dice_roll","action_start","attack_impact","hp_loss","hp_gain","turn_start"]),ru={normal:{timeScale:1.25,holdMs:650},fast:{timeScale:2.2,holdMs:350}},la={maxPendingBeats:6,maxPendingDice:4,maxBatchEvents:60,maxBatchDice:8};function fM(i){const e=i.reduce((r,a,o)=>a.type==="dice_roll"?o:r,-1);if(e===-1)return i.slice();const t=[],n=[],s=[];return i.forEach((r,a)=>{uM.has(r.type)?n.push(r):a<=e?t.push(r):s.push(r)}),[...t,...n,...s]}function pM(i){let e=null;const t=new Map,n=[];for(const s of i){if(!dM.has(s.type))continue;const r="boxId"in s&&s.boxId!=null?s.boxId:null;r!=null&&(e=r);const a=r??e??"__unboxed__";t.has(a)||(t.set(a,[]),n.push(a)),t.get(a).push(s)}return n.map(s=>({key:s,events:t.get(s)}))}function mM(i){return pM(i).flatMap(e=>fM(e.events))}function gM(i){let e=0;for(const t of i)t.type==="dice_roll"&&(e+=1);return e}function ld(i){const e=String(i??"").trim().toUpperCase().replace(/\s+/g,"");if(e.length===0)return null;const t=e.split("+").map(n=>{const s=n.match(/^(\d+)D(\d+)$/);if(s==null)return null;const r=Number(s[1]),a=Number(s[2]);return!Number.isInteger(r)||!Number.isInteger(a)||r<=0||a<=0?null:{rolls:r,sides:a}});return t.every(n=>n!=null)?t:null}function au(i){const e=ld(i==null?void 0:i.notation);return e!=null&&e.length>0&&e.every(t=>t.sides===20)}function _M(i){const e=ld(i==null?void 0:i.notation);if(e==null)return Number((i==null?void 0:i.total)??0)>=11;let t=0,n=0;for(const s of e)t+=s.rolls,n+=s.rolls*s.sides;return Number(i.total)>=Math.ceil((t+n)/2)}function vM(i){const e=new Map;for(const t of i??[]){if(!t||typeof t!="object")continue;const n=t.boxId!=null?t.boxId:"__unboxed__";e.has(n)||e.set(n,[]),e.get(n).push(t)}return[...e.entries()]}function xM(i){const e=new Map;for(const t of i??[]){if(!t||t.type!=="action_start"||t.boxId==null)continue;let n=e.get(t.boxId);n==null&&(n={actors:new Set,targets:new Set},e.set(t.boxId,n)),t.actorSeatNumber!=null&&n.actors.add(t.actorSeatNumber);for(const s of t.targetSeatNumbers??[])n.targets.add(s)}return e}function MM(i,e=null,t=[]){const n=new Map,s=e??null,r=xM(t);for(const[a,o]of vM(i)){const l=o.filter(y=>y.type==="dice_roll"&&y.id!=null);if(l.length===0)continue;const c=new Set,h=new Set,u=new Set;let d=!1,f=!1,g=!1,_=!1;for(const y of o)if(y.type==="action_start"){d=!0,y.actorSeatNumber!=null&&c.add(y.actorSeatNumber);for(const A of y.targetSeatNumbers??[])h.add(A)}else y.type==="hp_loss"||y.type==="hp_gain"?(y.seatNumber!=null&&u.add(y.seatNumber),y.type==="hp_loss"?g=!0:_=!0):y.type==="resistance_result"&&(f=!0);const m=a!=="__unboxed__"?r.get(a):null;if(m!=null){for(const y of m.actors)c.add(y);for(const y of m.targets)h.add(y);d=d||m.actors.size>0||m.targets.size>0}const p=s!=null&&c.has(s),M=s!=null&&h.has(s),E=s!=null&&u.has(s),v=p||M||E;if(f){let y=[];for(const A of o){if(A.type==="dice_roll"&&au(A)){y.push(A);continue}if(A.type!=="resistance_result")continue;const x=A.seatNumber;let T=y.filter(z=>z.seatNumber===x);T.length===0&&(T=y.slice());const C=new Set(T.map(z=>z.id));y=y.filter(z=>!C.has(z.id));const L=A.success!==!1;let D;s==null||x===s?D=L:p?D=!L:D=L;for(const z of T)n.set(z.id,D?"win":"lose")}}if(!f){const y=l.filter(A=>au(A));for(let A=0;A+1<y.length;A+=2){const x=y[A],T=y[A+1];if(Number(x.total)===Number(T.total))continue;const C=Number(x.total)>Number(T.total),L=C?x:T,D=C?T:x;let z=!0;s!=null&&(x.seatNumber===s||T.seatNumber===s)?z=L.seatNumber===s:s!=null&&v&&(z=!1),n.set(L.id,z?"win":"lose"),n.set(D.id,z?"lose":"win")}}const w=!d&&g&&!_&&u.size===1;for(const y of l){if(n.has(y.id))continue;const A=_M(y),x=y.seatNumber??null,T=w&&x!=null&&u.has(x);let C;s!=null&&x===s?C=T?!A:A:T?C=s!=null?A:!A:s!=null&&v?C=!A:C=A,n.set(y.id,C?"win":"lose")}}return n}function SM(i,e){var t;return((t=i.find(n=>n.seatNumber===e))==null?void 0:t.hp)??0}function cd(i,e){for(;i.size>e;)i.delete(i.values().next().value)}function yM(i,e,t=[]){var s;const n=new Set;for(const r of t)r.type!=="action_start"||!((s=r.card)!=null&&s.instanceId)||(n.add(r.card.instanceId),cd(n,64));return{ledger:new Map(i.map(r=>[r.seatNumber,r.hp])),presentedActionCardIds:n,lastPlayedKey:e!=null&&e.card?`${e.card.instanceId}:${e.resolvedAt}`:""}}function bM({freshEvents:i,seats:e,lastPlayedCard:t,plan:n}){var c;const s=new Map(n.ledger),r=new Set(n.presentedActionCardIds);let a=n.lastPlayedKey;const o=[];for(const h of mM(i))switch(h.type){case"dice_roll":o.push({kind:"dice",roll:h});break;case"action_start":(c=h.card)!=null&&c.instanceId&&(r.add(h.card.instanceId),cd(r,64)),h.card&&o.push({kind:"card",card:h.card,actorSeatNumber:h.actorSeatNumber,targetSeatNumbers:h.targetSeatNumbers??[]});break;case"turn_start":o.push({kind:"turn",seatNumber:h.seatNumber,createdAt:h.createdAt});break;case"hp_loss":case"hp_gain":{if(h.seatNumber==null)break;const u=s.get(h.seatNumber)??SM(e,h.seatNumber),d=Math.max(0,h.amount??0),f=h.type==="hp_loss"?Math.min(d,u):d;if(f<=0)break;s.set(h.seatNumber,h.type==="hp_loss"?u-f:u+f),o.push({kind:"hp",seatNumber:h.seatNumber,delta:h.type==="hp_loss"?-f:f});break}}const l=[];for(const h of e){const u=s.get(h.seatNumber)??h.hp;u!==h.hp&&(l.push({kind:"hp",seatNumber:h.seatNumber,delta:h.hp-u}),s.set(h.seatNumber,h.hp))}if(l.length>0){const h=o.findIndex((u,d)=>u.kind==="turn"&&o.slice(0,d).some(f=>f.kind!=="turn"));h===-1?o.push(...l):o.splice(h,0,...l)}if(t!=null&&t.card){const h=`${t.card.instanceId}:${t.resolvedAt}`;if(h!==a&&(a=h,!r.has(t.card.instanceId))){const u={kind:"card",card:t.card,actorSeatNumber:t.actorSeatNumber,targetSeatNumbers:t.targetSeatNumbers??[]};let d=-1;for(let g=o.length-1;g>=0;g-=1)if(o[g].kind==="turn"){d=g;break}const f=d!==-1?o[d]:null;f!=null&&t.resolvedAt!=null&&f.createdAt!=null&&String(t.resolvedAt)<=String(f.createdAt)?o.splice(d,0,u):o.push(u)}}return{steps:o,plan:{ledger:s,presentedActionCardIds:r,lastPlayedKey:a}}}const dc=String(window.EMMERLAUS_API_BASE||"").replace(/\/+$/,""),TM=String(window.EMMERLAUS_ASSET_BASE||dc||".").replace(/\/+$/,""),Ll="emmerlaus3d.profile.v1",hd="emmerlaus3d.chronicleCollapsed.v1",ud="emmerlaus3d.quality.v1",dd=50,za=1,ka=9999,wM=[["sorcellerie","Sorcellerie"],["abondance","Abondance"],["puissance","Puissance"],["communion","Communion"]],EM=[["invocation","Invocation"],["destin","Destin"],["compagnons","Compagnons"],["allies","Alliés"]],AM="Object targeting is not part of the first 3D table pass yet.",Ne=i=>document.getElementById(i),ai=Ne("app"),Ct=Ne("stage"),ht=new tf,F={lobby:Ne("lobby"),gameUi:Ne("gameUi"),topbar:document.querySelector(".topbar"),nameInput:Ne("nameInput"),startingHealthField:Ne("startingHealthField"),startingHealthInput:Ne("startingHealthInput"),healthDownBtn:Ne("healthDownBtn"),healthUpBtn:Ne("healthUpBtn"),lobbySeats:Ne("lobbySeats"),addBotBtn:Ne("addBotBtn"),addBotLabel:Ne("addBotLabel"),startBtn:Ne("startBtn"),startBtnLabel:Ne("startBtnLabel"),lobbyHint:Ne("lobbyHint"),roomCode:Ne("roomCode"),connectionStatus:Ne("connectionStatus"),expansionList:Ne("expansionList"),copyInviteBtn:Ne("copyInviteBtn"),sideCopyInviteBtn:Ne("sideCopyInviteBtn"),soundBtn:Ne("soundBtn"),soundLabel:Ne("soundLabel"),qualityBtn:Ne("qualityBtn"),qualityLabel:Ne("qualityLabel"),fpsReadout:Ne("fpsReadout"),fpsValue:Ne("fpsValue"),topbarTableLabel:Ne("topbarTableLabel"),enemyTags:Ne("enemyTags"),turnBanner:Ne("turnBanner"),chronicle:Ne("chronicle"),chronicleBody:Ne("chronicleBody"),chronicleLegend:Ne("chronicleLegend"),chronicleToggle:Ne("chronicleToggle"),chronicleEntries:Ne("chronicleEntries"),turnCounter:Ne("turnCounter"),localObjects:Ne("localObjects"),localObjectsRow:Ne("localObjectsRow"),localName:Ne("localName"),localHp:Ne("localHp"),localHpBar:Ne("localHpBar"),localPower:Ne("localPower"),localPortrait:Ne("localPortrait"),discardZone:Ne("discardZone"),discardLabel:Ne("discardLabel"),responseActions:Ne("responseActions"),passBtn:Ne("passBtn"),floatLayer:Ne("floatLayer"),toast:Ne("toast"),handNav:Ne("handNav"),handPrevBtn:Ne("handPrevBtn"),handNextBtn:Ne("handNextBtn"),inspectModal:Ne("inspectModal"),inspectCanvas:Ne("inspectCanvas"),specialModal:Ne("specialModal"),specialTitle:Ne("specialTitle"),specialBody:Ne("specialBody"),specialOptions:Ne("specialOptions"),victoryModal:Ne("victoryModal"),victoryTitle:Ne("victoryTitle"),victoryBody:Ne("victoryBody"),victoryAgainBtn:Ne("victoryAgainBtn"),webglFallback:Ne("webglFallback"),modeGate:Ne("modeGate"),quickDuelBtn:Ne("quickDuelBtn"),privateDuelBtn:Ne("privateDuelBtn"),modeStatus:Ne("modeStatus")},mr=new URLSearchParams(window.location.search),ou="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function CM(i=5){return Array.from({length:i},()=>ou[Math.floor(Math.random()*ou.length)]).join("")}function RM(){try{const t=JSON.parse(window.localStorage.getItem(Ll)||"null");if(t!=null&&t.userId&&(t!=null&&t.displayName))return t}catch{}const e={userId:typeof crypto.randomUUID=="function"?`wanderer-${crypto.randomUUID()}`:`wanderer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,displayName:`Wanderer ${Math.floor(100+Math.random()*900)}`};return window.localStorage.setItem(Ll,JSON.stringify(e)),e}function PM(){try{return window.localStorage.getItem(hd)==="1"}catch{return!1}}function IM(i){return i.charAt(0).toUpperCase()+i.slice(1)}let Lt=(mr.get("room")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,24);function fc(i){Lt=i,mr.set("room",Lt);const e=new URL(window.location.href);e.search=mr.toString(),window.history.replaceState({},"",e.toString())}const Dn=RM();F.nameInput.value=Dn.displayName;const I={joined:!1,token:"",localSeatNumber:null,match:null,seenEventIds:new Set,presentedPlan:{ledger:new Map,presentedActionCardIds:new Set,lastPlayedKey:""},chronicleSignature:"",chronicleCollapsed:PM(),chronicleAutoCollapseRoom:"",lastDefenseKey:"",localHand:[],localObjects:[],responseActive:!1,responseCardIds:new Set,hoveredCardId:"",hoveredTableCardId:"",selectedCardId:"",targetingMode:!1,dragging:!1,syncInFlight:!1,syncQueued:!1,actionBusy:!1,healthSaving:!1,botSummonQueue:0,victoryShown:!1,hintDismissed:!1,inspectCardId:"",localObjectsSignature:"",specialKey:"",specialPickedIds:[]},Xs=new Map;let me=null,Tn=null,lu=null,cu=null,hu=null,tr=null,Dt=null,hn=null,Ui=null,No="",Do={x:0,y:0},oi=0,gr=Promise.resolve(),Ms=0,Fi=0,nr=!1,_a=0;function Nl(i){return!i||/^(https?:|data:|blob:)/.test(i)?i:`${TM}${i}`}function mn(i){const e=Nd(i,"en");return{...e,imageUrl:Nl(e.imageUrl)}}async function En(i,e={}){const t={...e.headers||{}};e.body!=null&&(t["Content-Type"]="application/json"),I.token&&e.auth!==!1&&(t["x-player-session-token"]=I.token);const n=await fetch(`${dc}${i}`,{...e,headers:t}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`Request failed (${n.status})`);return s}function At(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function pc(i){return String(i||"?").trim().split(/\s+/).slice(0,2).map(e=>{var t;return((t=e[0])==null?void 0:t.toUpperCase())||""}).join("")||"?"}function LM(i){return`<span class="${i} ${i}--familiar" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#emblem-familiar" /></svg></span>`}function NM(i,e,t,{bot:n=!1}={}){return n?LM(t):e?`<span class="${t}"><img src="${At(e)}" alt="" /></span>`:`<span class="${t}">${At(pc(i))}</span>`}function bt(i){F.toast.textContent=i,F.toast.classList.add("is-visible"),window.clearTimeout(lu),lu=window.setTimeout(()=>F.toast.classList.remove("is-visible"),3600)}function ui(i=I.match){return i==null||I.localSeatNumber==null?null:i.seats.find(e=>e.seatNumber===I.localSeatNumber)??null}function Wn(i,e){return(i==null?void 0:i.seats.find(t=>t.seatNumber===e))??null}function Dl(i,e){var t;return((t=Wn(i,e))==null?void 0:t.displayName)??`Seat ${e}`}function DM(){const i=new URL(window.location.href);return i.searchParams.set("room",Lt),i.hash="",i.toString()}async function UM(){if(!Lt){bt("Choose a table first, then share its invitation.");return}try{await navigator.clipboard.writeText(DM()),bt("Invitation copied. Send it to your rival.")}catch{bt("Copy failed — share the room code above.")}}function fd(i,{silent:e=!1}={}){I.token=i.playerSessionToken,I.localSeatNumber=i.localSeatNumber,I.joined=!0,F.connectionStatus.classList.add("is-online"),F.connectionStatus.innerHTML="<i></i> Connected to the table",Zn(i.match,{initial:!0}),e||ht.shuffle(),Ea(),BM()}function FM(i){const e=I.localSeatNumber;me&&me.setTableObjects(((i==null?void 0:i.seats)??[]).filter(t=>t.seatNumber!==e).map(t=>({seatNumber:t.seatNumber,cards:(t.objects??[]).map(mn)}))),OM(i,e)}function OM(i,e=I.localSeatNumber){const t=e!=null?Wn(i,e):null,n=((t==null?void 0:t.objects)??[]).map(mn);if(I.localObjects=n,!F.localObjects||!F.localObjectsRow)return;const s=n.map(r=>`${r.instanceId}:${r.name}:${r.imageUrl}`).join("|");s!==I.localObjectsSignature&&(I.localObjectsSignature=s,F.localObjects.hidden=n.length===0,F.localObjectsRow.innerHTML=n.map((r,a)=>`
    <button
      type="button"
      class="local-object-card"
      data-object-id="${At(r.instanceId)}"
      style="--object-index: ${a}"
      title="Inspect ${At(r.name)}"
      aria-label="Inspect active object: ${At(r.name)}"
    >
      <img src="${At(r.imageUrl)}" alt="" draggable="false" loading="lazy" />
    </button>
  `).join(""))}async function Ha({silent:i=!1}={}){try{const e=await En(`/api/matches/${encodeURIComponent(Lt)}/join`,{method:"POST",auth:!1,body:JSON.stringify({userId:Dn.userId,displayName:Dn.displayName||"Wanderer"})});return fd(e,{silent:i}),{ok:!0}}catch(e){return I.joined=!1,F.connectionStatus.classList.remove("is-online"),F.connectionStatus.innerHTML=`<i></i> ${At(e.message||"The table is unreachable")}`,bt(e.message||"Could not join the table."),{ok:!1,error:e.message||"The table is unreachable"}}}let qt=null,ks=null;function Ea(){if(!(qt&&qt.readyState!==EventSource.CLOSED)&&!(!I.joined||!Lt))try{qt=new EventSource(`${dc}/api/matches/${encodeURIComponent(Lt)}/events`),qt.onopen=()=>{window.clearTimeout(ks),F.connectionStatus.classList.add("is-online"),F.connectionStatus.innerHTML="<i></i> Connected · listening to the table",_r()},qt.onmessage=i=>{try{if(JSON.parse(i.data).type==="cursor_move")return}catch{}_r()},qt.onerror=()=>{F.connectionStatus.classList.remove("is-online"),F.connectionStatus.innerHTML="<i></i> Reconnecting to the table…",(qt==null?void 0:qt.readyState)===EventSource.CLOSED&&(qt=null,window.clearTimeout(ks),ks=window.setTimeout(()=>{I.joined&&Ea()},4e3))}}catch{window.clearTimeout(ks),ks=window.setTimeout(()=>{I.joined&&Ea()},5e3)}}let uu=null,du=0;function BM(){uu==null&&(uu=window.setInterval(()=>{document.hidden||(du+=1,(qt==null?void 0:qt.readyState)===EventSource.OPEN&&du%3!==0)||_r()},3e3))}function mc(){I.joined&&((!qt||qt.readyState===EventSource.CLOSED)&&Ea(),_a>0&&Date.now()-_a>1200&&Ms>0&&I.match&&gd(I.match),_a=0,_r())}document.addEventListener("visibilitychange",()=>{document.hidden?_a=Date.now():mc()});window.addEventListener("focus",mc);window.addEventListener("pageshow",mc);async function _r(){if(!(!I.joined||I.token==="")){if(I.syncInFlight){I.syncQueued=!0;return}I.syncInFlight=!0;try{const i=await En(`/api/matches/${encodeURIComponent(Lt)}`);Zn(i)}catch(i){if(/invalid player session|missing player session/i.test(String(i.message))){I.joined=!1,I.token="",Ha({silent:!0});return}}finally{I.syncInFlight=!1,I.syncQueued&&(I.syncQueued=!1,_r())}}}let gc=!1;function vr(i,e=""){gc=i,F.quickDuelBtn.disabled=i,F.privateDuelBtn.disabled=i,F.modeGate.classList.toggle("is-busy",i),F.modeStatus.textContent=e}function zM(i=""){F.modeGate.hidden=!1,vr(!1,i)}function pd(){F.modeGate.hidden=!0}async function kM(){if(!gc){ht.unlock(),vr(!0,"Looking for a wandering mage…");try{const i=await En("/api/quick-match",{method:"POST",auth:!1,body:JSON.stringify({userId:Dn.userId,displayName:Dn.displayName||"Wanderer"})});if(!i.roomId)throw new Error("The dungeon did not return a table.");fc(i.roomId),pd(),fd(i),i.paired&&bt("A rival has taken the open seat. The duel begins!")}catch(i){vr(!1,i.message||"The dungeon could not open a table. Try again."),bt(i.message||"Unable to find an open table.")}}}async function HM(){if(gc)return;ht.unlock(),vr(!0,"Opening a private table…"),fc(CM());const i=await Ha();i.ok?pd():vr(!1,i.error||"The table could not be opened. Try again.")}function Zn(i,{initial:e=!1}={}){var l,c,h;const t=I.match;I.match=i,!e&&(t==null?void 0:t.status)==="lobby"&&i.status==="in_progress"&&i.isQuickMatch===!0&&bt("A wandering mage has taken the open seat. The duel begins!");const n=ui(i),s=i.status==="lobby",r=i.status==="in_progress"||i.status==="finished";i.status==="in_progress"&&i.seats.length>=3&&I.chronicleAutoCollapseRoom!==i.instanceId&&(I.chronicleAutoCollapseRoom=i.instanceId,I.chronicleCollapsed||_c(!0));const a=I.localSeatNumber??((l=i.seats[0])==null?void 0:l.seatNumber)??null;me&&(me.syncRoster(i,a),me.setMode(s?"lobby":"game"),FM(i)),ai.classList.toggle("is-playing",r),ai.dataset.phase=i.status,F.lobby.hidden=r,F.gameUi.hidden=!r;const o=i.status==="finished"?Wn(i,(c=i.game)==null?void 0:c.winnerSeatNumber):null;F.topbarTableLabel.textContent=s?"AWAITING THE PARTY":i.status==="finished"?o!=null&&I.victoryShown?`WINNER · ${o.displayName}`:"THE DUST SETTLES":`TURN ${((h=i.game)==null?void 0:h.turnNumber)??1}`,F.roomCode.textContent=Lt,s?(me&&me.clearCenterCard(),_d(),xr(i,n),I.lastDefenseKey="",I.victoryShown=!1,vc(i),F.victoryModal.hidden=!0):(n!=null&&n.hand?I.localHand=n.hand.map(mn):I.localHand=[],me&&me.setHand(I.localHand),WM(i,n,{initial:e})),F.victoryModal.hidden=!(i.status==="finished"&&I.victoryShown)}function xr(i,e){const t=(e==null?void 0:e.isHost)===!0,n=[...i.seats].sort((f,g)=>f.seatNumber-g.seatNumber);document.activeElement!==F.nameInput&&(F.nameInput.value=Dn.displayName);const s=n.map(f=>{const g=f.seatNumber===I.localSeatNumber,_=f.controllerType==="bot",m=_?"Dungeon familiar":f.isHost?"Table host":f.connected?"Wandering mage":"Lost in the dark",p=g?"You":_?"Familiar":f.isHost?"Host":"Guest";return`
      <div class="seat-tile ${g?"seat-tile--you":""} ${_?"seat-tile--bot":""}">
        ${NM(f.displayName,g?null:f.avatarUrl,"seat-avatar",{bot:_&&!g})}
        <div class="seat-copy">
          <span class="seat-name">${At(f.displayName)}</span>
          <span class="seat-meta">${At(m)}</span>
        </div>
        <span class="seat-badge">${p}</span>
      </div>
    `}).join(""),r=Math.max(0,i.maxSeats-n.length),a=Array.from({length:r},()=>`
    <div class="seat-tile seat-tile--empty">
      <span class="seat-avatar">?</span>
      <div class="seat-copy">
        <span class="seat-name">Open seat</span>
        <span class="seat-meta">A rival or a familiar</span>
      </div>
    </div>
  `).join("");F.lobbySeats.innerHTML=s+a;const o=I.botSummonQueue,l=Math.max(0,i.maxSeats-n.length-o);F.addBotBtn.disabled=!(t&&l>0),F.addBotBtn.classList.toggle("is-summoning",o>0),F.addBotBtn.setAttribute("aria-busy",String(o>0)),F.addBotLabel&&(F.addBotLabel.textContent=o>0?`Summoning${o>1?` ×${o}`:"…"}`:l===0?"Table full":"Summon a Bot");const c=t&&n.length>=2&&o===0,h=i.isQuickMatch===!0;F.startBtn.disabled=!c,t?o>0?F.startBtnLabel.textContent="Summoning familiars…":n.length<2?F.startBtnLabel.textContent=h?"Waiting for a rival":"Need a second mage":F.startBtnLabel.textContent="Enter the Dungeon":F.startBtnLabel.textContent="Waiting for the host";let u;!e&&i.status!=="lobby"?u="You are watching this duel from the gallery.":t?o>0?u=`Summoning ${o} more familiar${o>1?"s":""}…`:h&&n.length<2?u="You're at a public Quick Duel table. Another wandering mage starts the duel immediately — or summon familiars for a skirmish of up to six seats, then enter when ready.":n.length<2?u="At least two seats are needed. Summon a familiar to begin.":u=`${n.length} of ${i.maxSeats} seats claimed. The cards are getting impatient.`:h?u="You're seated at a public Quick Duel table. The duel begins automatically.":u="The host will open the table. You can share the invitation while you wait.",F.lobbyHint.textContent=u;const d=[...wM.map(([f,g])=>[f,g,!0]),...EM.map(([f,g])=>[f,g,!1])];F.expansionList.innerHTML=d.map(([f,g,_])=>{var p;const m=((p=i.enabledExpansions)==null?void 0:p[f])===!0;return`
      <button type="button" class="expansion-toggle ${m?"is-on":""}" data-expansion="${f}" ${_&&t?"":"disabled"} aria-pressed="${m}">
        <span>${At(g)}</span>
        <span class="toggle-track" aria-hidden="true"></span>
      </button>
    `}).join(""),Aa()}function GM(i,e){var s,r,a;const t=(s=e.game)==null?void 0:s.pendingAction,n=Math.max(1,((a=(r=t==null?void 0:t.card)==null?void 0:r.defenseBand)==null?void 0:a.annulationCardsRequired)??1);return i==="annulation"?`${n>1?"Cancel":"Annul."}${n>1?` ×${n}`:""}`:i==="resistance_accrue"?"Res. Accrue":i==="ordre-demmerlaus"?"Ordre d'Emmerlaus":i==="mirror"?"Mirror":i==="resist"?"Resist":IM(String(i))}function VM(i,e){var l,c,h;const t=(l=i.game)==null?void 0:l.pendingAction,n=t==null?void 0:t.responders.find(u=>u.seatNumber===I.localSeatNumber),s=(c=i.game)==null?void 0:c.forcedFollowUp,r=(h=i.game)==null?void 0:h.pendingOrdreInterrupt,a=!!(i.status==="in_progress"&&e&&t&&(n==null?void 0:n.state)==="pending"&&r==null),o=new Set;if(a)for(const u of e.hand??[])Dd(i,I.localSeatNumber,u)&&o.add(u.instanceId);return{pending:a,ids:o,pendingAction:t,localResponder:n,forced:s,pendingOrder:r}}function WM(i,e,{initial:t=!1}={}){const n=i.game,s=VM(i,e);I.responseActive=s.pending,I.responseCardIds=s.ids;const r=(n==null?void 0:n.currentTurnSeatNumber)??null;if(me&&(me.setTurnSeat(r),!I.targetingMode&&!I.dragging&&me.setTargetedSeat(null),me.setHandInteraction({responseActive:I.responseActive,responseCardIds:I.responseCardIds,selectedId:I.targetingMode?I.selectedCardId:"",hoveredId:I.hoveredCardId})),e){F.localName.textContent=e.displayName,F.localHp.textContent=String(Math.max(0,e.hp)),F.localPower.textContent=String(e.powerLevel??1);const a=yd(e.hp);F.localHpBar.style.width=`${Math.round(a*100)}%`,F.localHpBar.parentElement.classList.toggle("is-low",a<=.5&&a>.3),F.localHpBar.parentElement.classList.toggle("is-critical",a<=.3),F.localPortrait.innerHTML=e.avatarUrl?`<img src="${At(e.avatarUrl)}" alt="" />`:At(pc(e.displayName))}else F.localName.textContent="Spectating",F.localHp.textContent="—",F.localPower.textContent="—",F.localHpBar.style.width="0%",F.localPortrait.textContent="?";XM(i),YM(i,e,s),QM(i),$M(),md(i,e),jM(e),rS(i,{initial:t}),i.status==="finished"?xS():nr=!1}function XM(i){var n,s;const e=i.seats.filter(r=>r.seatNumber!==I.localSeatNumber).sort((r,a)=>r.seatNumber-a.seatNumber),t=new Set(e.map(r=>String(r.seatNumber)));for(const[r,a]of Xs)t.has(r)||(a.remove(),Xs.delete(r));for(const r of e){const a=String(r.seatNumber);let o=Xs.get(a);o||(o=document.createElement("div"),o.className="enemy-tag",o.innerHTML=`
        <span class="enemy-avatar"></span>
        <span class="enemy-copy">
          <span class="enemy-name-row"><span data-name></span><span class="enemy-power">✦ <span data-power></span></span></span>
          <span class="enemy-hp-row"><span class="enemy-hp-bar"><i></i></span><span class="enemy-hp-value"></span></span>
        </span>
        <span class="enemy-hand-count"></span>
      `,F.enemyTags.appendChild(o),Xs.set(a,o)),o.classList.toggle("enemy-tag--bot",r.controllerType==="bot"),o.classList.toggle("is-turn",((n=i.game)==null?void 0:n.currentTurnSeatNumber)===r.seatNumber),o.classList.toggle("is-target",I.targetingMode&&I.hoveredTargetSeat===r.seatNumber);const l=o.querySelector(".enemy-avatar"),c=r.controllerType==="bot";l.classList.toggle("enemy-avatar--familiar",c);const h=c?"familiar":r.avatarUrl?`url:${r.avatarUrl}`:`initials:${r.displayName}`;l.dataset.key!==h&&(l.innerHTML=c?'<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#emblem-familiar" /></svg>':r.avatarUrl?`<img src="${At(r.avatarUrl)}" alt="" />`:At(pc(r.displayName)),l.dataset.key=h),o.querySelector("[data-name]").textContent=r.displayName,o.querySelector("[data-power]").textContent=String(r.powerLevel??1);const u=Math.max(0,r.hp),d=yd(u),f=o.querySelector(".enemy-hp-bar");f.querySelector("i").style.width=`${Math.round(d*100)}%`,f.classList.toggle("is-low",d<=.5&&d>.3),f.classList.toggle("is-critical",d<=.3),o.querySelector(".enemy-hp-value").textContent=`${u} HP`,o.querySelector(".enemy-hand-count").textContent=String(r.handCount??((s=r.hand)==null?void 0:s.length)??0)}}function qM(){if(!me||I.match==null||I.match.status==="lobby")return;const i=window.innerWidth,e=i<=700,t=[...Xs.entries()];if(e){const h=F.turnBanner&&!F.turnBanner.hidden?F.turnBanner.getBoundingClientRect():null,u=h&&h.height>0?Math.max(112,Math.ceil(h.bottom+8)):122;F.enemyTags.style.top=`${u}px`;for(const[,d]of t)d.style.left="",d.style.top="",d.style.opacity="1";return}F.enemyTags.style.top="";const n=F.topbar?F.topbar.getBoundingClientRect():null,s=F.turnBanner&&!F.turnBanner.hidden?F.turnBanner.getBoundingClientRect():null,r=F.chronicle?F.chronicle.getBoundingClientRect():null,a=r!=null&&r.width>0&&!F.chronicle.classList.contains("is-collapsed"),o=[];n!=null&&n.width>0&&n.height>0&&o.push({left:n.left-6,right:n.right+6,top:n.top-6,bottom:n.bottom+6}),r!=null&&r.width>0&&r.height>0&&o.push({left:r.left-6,right:r.right+6,top:r.top-6,bottom:r.bottom+6}),s!=null&&s.width>0&&s.height>0&&o.push({left:s.left-6,right:s.right+6,top:s.top-6,bottom:s.bottom+6});const l=12,c=6;if(t.length>=3&&!a){const h=t[0][1].offsetWidth||236,u=t[0][1].offsetHeight||59,d=Math.max(1,Math.floor((i-l*2+c)/(h+c)));let f=Math.ceil((n==null?void 0:n.bottom)??0)+12;s!=null&&s.height>0&&(f=Math.max(f,Math.ceil(s.bottom)+12)),r!=null&&r.height>0&&(f=Math.max(f,Math.ceil(r.bottom)+12));for(let g=0;g<t.length;g+=1){const[,_]=t[g],m=Math.floor(g/d),p=g%d,M=Math.min(d,t.length-m*d),E=M*h+(M-1)*c,v=Math.round((i-E)/2);_.style.opacity="1",_.style.left=`${v+p*(h+c)+h/2}px`,_.style.top=`${f+m*(u+c)}px`}return}for(const[h,u]of t){const d=Number(h),f=me.projectSeat(d,3.02);if(!f||!f.visible){u.style.opacity="0";continue}const g=u.offsetWidth||236,_=u.offsetHeight||59,m=g/2,p=a&&r?Math.max(l+g,r.left-14):i-l,M=Math.min(p-m,Math.max(l+m,f.x)),E=M-m;let v=Math.max(l,f.y-12);for(let w=0;w<t.length+2;w+=1){const y=o.find(A=>E<A.right+c&&E+g>A.left-c&&v<A.bottom+c&&v+_>A.top-c);if(!y)break;v=y.bottom+c}o.push({left:E,right:E+g,top:v,bottom:v+_}),u.style.opacity="1",u.style.left=`${M}px`,u.style.top=`${v}px`}}function Mi(i,e,t,n="",s=[],r=null){F.turnBanner.hidden=!1,F.turnBanner.className=`turn-banner ${i?`turn-banner--${i}`:""}`,F.turnBanner.innerHTML=`
    <span class="turn-banner__sigil" aria-hidden="true"></span>
    <span class="turn-banner__eyebrow">${At(e)}</span>
    <strong class="turn-banner__primary">${At(t)}</strong>
    ${n?`<span class="turn-banner__hint">${At(n)}</span>`:""}
    ${s.length>0?`<span class="turn-banner__chips">${s.map(a=>`<span class="turn-banner__chip">${At(a)}</span>`).join("")}</span>`:""}
    ${r?`<button type="button" class="turn-banner__action" data-banner-action="${At(r.action)}">${At(r.label)}</button>`:""}
  `}function YM(i,e,t){var a,o;if(i.status!=="in_progress"||!e){i.status==="in_progress"&&!e?Mi("waiting","SPECTATING","The duel is underway.","",[],{label:"Find a new duel",action:"new-duel"}):F.turnBanner.hidden=!0;return}const n=i.game,s=t.pendingAction,r=Wn(i,n==null?void 0:n.currentTurnSeatNumber);if(t.pending&&s){const l=Dl(i,s.actorSeatNumber),c=[...new Set((n.pendingResponseOptions??[]).map(_=>_.choice))],h=c.filter(_=>_!=="pass").map(_=>GM(_,i)),u=Math.max(1,((a=s.card.defenseBand)==null?void 0:a.annulationCardsRequired)??1),d=Ud(i),f=I.responseCardIds.size===0?d?"No counter card is in your hand — pass to face the spell.":"No counter card is available.":c.includes("annulation")&&u>1?"Use the matching number of Cancellations, or pass.":"Drag a glowing card onto the table, or pass.",g=yn(s.card.name,"en");Mi("defense","DEFENSE WARD",`${l} casts ${g}`,f,h,d?{label:"Pass",action:"pass-defense"}:null);return}if(((o=n==null?void 0:n.forcedFollowUp)==null?void 0:o.actorSeatNumber)===I.localSeatNumber){const l=n.forcedFollowUp;Mi("defense","RIPOSTE REQUIRED",`${yn(l.sourceCardName,"en")} demands a reply.`,l.allowedCategories.join(" / "),[],l.consumeMode===!0?null:{label:"Pass riposte",action:"pass-forced"});return}if(s){const l=(s.responders??[]).filter(c=>c.state==="pending").map(c=>Dl(i,c.seatNumber));l.length>0?Mi("waiting","DEFENSE WARD",`Waiting for ${l.join(" and ")}.`,yn(s.card.name,"en")):Mi("waiting","RESOLVING",yn(s.card.name,"en"),"The dungeon holds its breath.");return}if((r==null?void 0:r.seatNumber)===I.localSeatNumber){const l=I.hintDismissed?"":"Drag a card to the table or an enemy mage.";Mi("your-turn","YOUR TURN","Choose a card, mage.",l)}else r?r.controllerType==="bot"?Mi("waiting","WAITING",`${r.displayName} is weaving a spell…`):Mi("waiting","WAITING",`${r.displayName}'s turn.`):F.turnBanner.hidden=!0}function $M(i,e,t){F.responseActions.hidden=!0}function Ul(){I.specialKey="",I.specialPickedIds=[],F.specialModal.hidden=!0,F.specialOptions.innerHTML=""}async function Gt(i,e){if(!I.actionBusy){I.actionBusy=!0;try{const t=await En(`/api/matches/${encodeURIComponent(Lt)}${i}`,{method:"POST",body:JSON.stringify(e)});Ul(),Zn(t)}catch(t){bt(t.message||"The table refused that answer."),ht.cancel()}finally{I.actionBusy=!1}}}function Sn(i,e,t,n,s={}){if(I.specialKey!==i){I.specialKey=i,s.preservePicked||(I.specialPickedIds=[]),F.specialModal.hidden=!1,F.specialTitle.textContent=e,F.specialBody.textContent=t,F.specialOptions.innerHTML="";for(const r of n){const a=document.createElement("button");if(a.type="button",a.className=`btn-${r.variant==="primary"?"primary":"ghost"}${r.objectClass?` ${r.objectClass}`:""}`,a.disabled=!!r.disabled,r.imageUrl){const l=document.createElement("img");l.src=r.imageUrl,l.alt="",a.appendChild(l)}const o=document.createElement("span");o.textContent=r.label,a.appendChild(o),a.addEventListener("click",r.onClick),F.specialOptions.appendChild(a)}if(s.range){const{min:r,max:a,value:o,label:l}=s.range,c=document.createElement("div");c.className="special-range";const h=document.createElement("input");h.type="range",h.min=String(r),h.max=String(a),h.value=String(o),h.id="specialRange";const u=document.createElement("output");u.textContent=l(o),h.addEventListener("input",()=>{u.textContent=l(Number(h.value))}),c.append(h,u),F.specialOptions.prepend(c)}}}function md(i,e){var d,f,g,_;const t=i.game;if(i.status!=="in_progress"||!e||!t){Ul();return}const n=t.pendingOrdreInterrupt;if(n!=null&&n.hidden!==!0){const m=n.actorSeatNumber!=null?Dl(i,n.actorSeatNumber):"A mage",p=n.cardName?yn(n.cardName,"en"):"a spell";Sn(`ordre:${n.cardName??""}:${n.actorSeatNumber??""}:${n.hidden}`,"Ordre d'Emmerlaus",`${m} is weaving ${p}. The supreme order can interrupt it before it lands.`,[{label:"Interrupt the spell",variant:"primary",onClick:()=>void Gt("/ordre-interrupt",{choice:"cancel"})},{label:"Let it resolve",onClick:()=>void Gt("/ordre-interrupt",{choice:"pass"})}]);return}const s=t.pendingHandInspection;if((s==null?void 0:s.viewerSeatNumber)===I.localSeatNumber){const m=Wn(i,s.targetSeatNumber),p=((m==null?void 0:m.hand)??[]).map(M=>mn(M).name);Sn(`inspect:${s.targetSeatNumber}:${s.cardName}`,`${(m==null?void 0:m.displayName)??"Their"} hand`,p.length>0?p.join(" · "):"Their hand is empty.",[{label:"Close the window",variant:"primary",onClick:()=>void Gt("/hand-inspection/ack",{})}]);return}const r=t.pendingPublicHandReveal;if(r&&(r.requiredReadySeatNumbers??[]).includes(I.localSeatNumber)&&!(r.readySeatNumbers??[]).includes(I.localSeatNumber)){const m=(r.targetSeatNumbers??[]).map(p=>{const M=Wn(i,p),E=((M==null?void 0:M.hand)??[]).map(v=>mn(v).name);return`${(M==null?void 0:M.displayName)??`Seat ${p}`}: ${E.join(", ")||"no cards"}`}).join(`
`);Sn(`reveal:${r.cardName}:${(r.readySeatNumbers??[]).join(",")}`,yn(r.cardName,"en"),m||"The hands are laid bare before the table.",[{label:"Ready",variant:"primary",onClick:()=>void Gt("/public-hand-reveal/ack",{})}]);return}const a=t.pendingObjectChoice;if((a==null?void 0:a.chooserSeatNumber)===I.localSeatNumber){const m=Wn(i,a.ownerSeatNumber),p=(m==null?void 0:m.displayName)??"your rival",M=yn(a.cardName,"en");if(a.mode==="choice_swap_hand_or_objects"){Sn(`swap:${a.cardName}:${a.ownerSeatNumber}`,"Choose a swap",`You can swap your hand with ${p}, or swap your equipped objects.`,[{label:"Swap hands",variant:"primary",onClick:()=>void Gt("/select-object",{objectInstanceId:"__option_hand"})},{label:"Swap objects",onClick:()=>void Gt("/select-object",{objectInstanceId:"__option_objects"})}]);return}if(a.mode==="choice_hp_or_object"||a.mode==="choice_hp_or_redraw"){const v=a.mode==="choice_hp_or_redraw";Sn(`${a.mode}:${a.cardName}:${a.ownerSeatNumber}`,`Choose a loss · ${M}`,v?"Lose 25 HP, or discard your hand and draw a fresh one.":"Lose 25 HP, or allow your rival to take one of your objects.",[{label:"Lose 25 HP",variant:"primary",onClick:()=>void Gt("/select-object",{objectInstanceId:v?"__decision_hp":"__choix_hp"})},{label:v?"Discard and redraw":"Lose an object",onClick:()=>void Gt("/select-object",{objectInstanceId:v?"__decision_redraw":"__choix_object"})}]);return}if(a.mode==="mass_attack_staff_turn"){const v=((d=a.objectOptions)==null?void 0:d.find(A=>A.zone==="object"))??((f=a.objectOptions)==null?void 0:f[0]),w=(a.objectOptions??[]).filter(A=>A!==v),y=[];if(v){const A=mn(v);y.push({label:`Fire ${A.name}`,imageUrl:A.imageUrl,variant:"primary",objectClass:"object-option",disabled:v.canPlay===!1,onClick:()=>void Gt("/select-object",{objectInstanceId:v.instanceId})})}for(const A of w){const x=mn(A);y.push({label:`Load ${x.name}`,imageUrl:x.imageUrl,objectClass:"object-option",onClick:()=>void Gt("/select-object",{objectInstanceId:A.instanceId})})}Sn(`staff:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(A=>`${A.instanceId}:${A.canPlay}`).join(",")}`,M,a.prompt||"Fire the staff now, or load a compatible card onto it.",y);return}const E={remove:"Choose an object to destroy",steal:"Choose an object to steal",discard_ring:"Choose a ring to discard",consume_power_ring:"Choose a power ring to consume"};Sn(`object:${a.mode}:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(v=>v.instanceId).join(",")}`,E[a.mode]??"Choose an object",a.prompt||`Select an object belonging to ${(m==null?void 0:m.displayName)??"your rival"}.`,(a.objectOptions??[]).map(v=>{const w=mn(v);return{label:w.name,imageUrl:w.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Gt("/select-object",{objectInstanceId:v.instanceId})}}));return}const o=t.pendingBoardResetKeep;if((o==null?void 0:o.chooserSeatNumber)===I.localSeatNumber){Sn(`keep:${o.cardName}:${(o.cardOptions??[]).map(m=>m.instanceId).join(",")}`,yn(o.cardName,"en"),`The board is swept clean. Choose ${o.keepCardCount>1?`${o.keepCardCount} cards`:"a card"} to keep in your hand.`,(o.cardOptions??[]).map(m=>{const p=mn(m);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Gt("/board-reset/keep",{cardInstanceId:m.instanceId})}}));return}const l=t.pendingPickpocket;if((l==null?void 0:l.chooserSeatNumber)===I.localSeatNumber){const m=Wn(i,l.targetSeatNumber);Sn(`pickpocket:${l.cardName}:${(l.cardOptions??[]).map(p=>p.instanceId).join(",")}:${I.specialPickedIds.join(",")}`,yn(l.cardName,"en"),`Choose ${l.takeCardCount} card${l.takeCardCount===1?"":"s"} from ${(m==null?void 0:m.displayName)??"your rival"}.`,[...(l.cardOptions??[]).map(p=>{const M=mn(p),E=I.specialPickedIds.includes(p.instanceId);return{label:M.name,imageUrl:M.imageUrl,variant:E?"primary":"ghost",objectClass:"object-option",onClick:()=>{E?I.specialPickedIds=I.specialPickedIds.filter(v=>v!==p.instanceId):I.specialPickedIds.length<l.takeCardCount&&(I.specialPickedIds=[...I.specialPickedIds,p.instanceId]),I.specialKey="",md(I.match,ui())}}}),{label:`Take ${I.specialPickedIds.length}/${l.takeCardCount}`,variant:"primary",disabled:I.specialPickedIds.length!==l.takeCardCount,onClick:()=>void Gt("/pickpocket",{takeCardInstanceIds:I.specialPickedIds})}],{preservePicked:!0});return}const c=t.pendingSacrificeChoice;if((c==null?void 0:c.actorSeatNumber)===I.localSeatNumber){Sn(`sacrifice:${c.cardName}:${c.maxAmount}`,yn(c.cardName,"en"),`Choose how many life points to offer — up to ${c.maxAmount}.`,[{label:"Offer life",variant:"primary",onClick:()=>{var m;return void Gt("/sacrifice-choice",{amount:Number(((m=document.getElementById("specialRange"))==null?void 0:m.value)??0)})}}],{range:{min:0,max:c.maxAmount,value:Math.min(5,c.maxAmount),label:m=>`${m} HP`}});return}const h=t.pendingSorcellerieSacrificeChoice;if((h==null?void 0:h.actorSeatNumber)===I.localSeatNumber){Sn(`sorcellerie:${h.cardName}:${((g=h.duplicateCard)==null?void 0:g.instanceId)??""}`,yn(h.cardName,"en"),`The witchcraft asks for a duplicate card${h.duplicateCard?`: ${mn(h.duplicateCard).name}`:""}.`,[{label:"Offer the duplicate",variant:"primary",onClick:()=>void Gt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!1})},{label:"Refuse the sacrifice",onClick:()=>void Gt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!0})}]);return}const u=t.pendingDeathSearch;if((u==null?void 0:u.chooserSeatNumber)===I.localSeatNumber){Sn(`death-search:${u.cardName}:${u.selectedCorpseSeatNumber??""}:${(u.cardOptions??[]).map(m=>m.instanceId).join(",")}`,yn(u.cardName,"en"),((_=u.cardOptions)==null?void 0:_.length)>0?`Choose a card from the fallen (${u.keepCardCount}).`:"The fallen have nothing to offer. Ask another soul, or let the dead rest.",[...(u.corpseOptions??[]).filter(m=>u.selectedCorpseSeatNumber==null).map(m=>({label:`${m.displayName} · ${m.cardCount} cards`,onClick:()=>void Gt("/death-search",{corpseSeatNumber:m.seatNumber})})),...(u.cardOptions??[]).map(m=>{const p=mn(m);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Gt("/death-search",{keepCardInstanceIds:[m.instanceId]})}}),{label:"Let the dead rest",onClick:()=>void Gt("/death-search",{decline:!0})}]);return}Ul()}const fu=["#8c231c","#1f4f86","#2c6a3f","#6a3c8a","#96580f","#166b6e","#a12d5a","#59651d","#3b3f93","#8a3b16"];function JM(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgba(${n}, ${s}, ${r}, ${e})`}function ZM(i){const e=new Map;return[...(i==null?void 0:i.seats)??[]].sort((n,s)=>n.seatNumber-s.seatNumber).forEach((n,s)=>{const r=fu[s%fu.length];e.set(n.seatNumber,{ink:r,soft:JM(r,.13)})}),e}function _c(i){var e;I.chronicleCollapsed=i,(e=F.chronicle)==null||e.classList.toggle("is-collapsed",i),F.chronicleToggle&&(F.chronicleToggle.setAttribute("aria-expanded",String(!i)),F.chronicleToggle.setAttribute("aria-label",i?"Expand chronicle":"Minimize chronicle"),F.chronicleToggle.title=i?"Expand chronicle":"Minimize chronicle",i||F.chronicleToggle.classList.remove("has-unread"))}function KM(){const i=!I.chronicleCollapsed;_c(i);try{window.localStorage.setItem(hd,i?"1":"0")}catch{}!i&&F.chronicleEntries&&requestAnimationFrame(()=>{F.chronicleEntries.scrollTop=F.chronicleEntries.scrollHeight})}function QM(i){var c,h,u,d;const e=Fd(i,"en"),t=ZM(i);F.turnCounter.textContent=`Turn ${((c=i.game)==null?void 0:c.turnNumber)??1}`;const n=[...(i==null?void 0:i.seats)??[]].sort((f,g)=>f.seatNumber-g.seatNumber);F.chronicleLegend.hidden=n.length===0,F.chronicleLegend.innerHTML=n.map(f=>{const g=t.get(f.seatNumber),_=f.seatNumber===I.localSeatNumber;return`<span class="chronicle-legend__item${_?" is-you":""}" style="--seat-color: ${g.ink}" title="${At(f.displayName)}${_?" (you)":""}"><i aria-hidden="true"></i><span>${At(f.displayName)}</span></span>`}).join("");const s=`${i.instanceId}:${((h=i.game)==null?void 0:h.startedAt)??""}:${e.length}:${((u=e.at(-1))==null?void 0:u.id)??""}:${n.map(f=>f.displayName).join(",")}`;if(s===I.chronicleSignature)return;const r=I.chronicleSignature!=="",a=F.chronicleEntries,o=a.scrollTop,l=a.scrollHeight<=a.clientHeight+4||a.scrollHeight-a.scrollTop-a.clientHeight<=36;if(I.chronicleSignature=s,I.chronicleCollapsed&&r&&((d=F.chronicleToggle)==null||d.classList.add("has-unread")),e.length===0){a.innerHTML='<p class="chronicle-empty">The cards are still deciding what to become.</p>',a.scrollTop=0;return}a.innerHTML=e.map((f,g)=>{const _=f.seatNumber!=null?t.get(f.seatNumber):null,m=["chronicle-entry"];g===e.length-1&&m.push("is-latest"),_&&m.push("has-seat");const p=_?` style="--seat-color: ${_.ink}; --seat-soft: ${_.soft};"`:"";return`<p class="${m.join(" ")}"${p} data-seat="${f.seatNumber??""}">${At(f.content)}</p>`}).join(""),a.scrollTop=l?a.scrollHeight:o}function jM(i){var t,n,s,r,a;if(i==null)return;const e=new Set((i.hand??[]).map(o=>o.instanceId));if(I.hoveredCardId&&!e.has(I.hoveredCardId)&&(I.hoveredCardId=""),I.selectedCardId&&!e.has(I.selectedCardId)&&Ti(),I.inspectCardId&&F.inspectModal&&!F.inspectModal.hidden){const o=e.has(I.inspectCardId),l=(((t=I.match)==null?void 0:t.seats)??[]).some(h=>(h.objects??[]).some(u=>u.instanceId===I.inspectCardId)),c=((a=(r=(s=(n=I.match)==null?void 0:n.game)==null?void 0:s.lastPlayedCard)==null?void 0:r.card)==null?void 0:a.instanceId)===I.inspectCardId;!o&&!l&&!c&&Ti()}}function eS(i){const e=[];for(const t of i.eventLog??[])I.seenEventIds.has(t.id)||(I.seenEventIds.add(t.id),e.push(t));return e}function vc(i){var n;oi+=1,gr=Promise.resolve(),Ms=0,Fi=0,nr=!1,gu.hide();const e=i==null?void 0:i.game,t=(e==null?void 0:e.eventLog)??[];I.seenEventIds=new Set(t.map(s=>s.id)),I.presentedPlan=yM((i==null?void 0:i.seats)??[],e==null?void 0:e.lastPlayedCard,t),I.lastDefenseKey=((n=e==null?void 0:e.pendingAction)==null?void 0:n.boxId)??""}function gd(i){vc(i),(i==null?void 0:i.status)==="finished"&&!I.victoryShown&&Md(i)}function tS(i){const e=gM(i);return i.length>la.maxBatchEvents||e>la.maxBatchDice||Ms>=la.maxPendingBeats||Fi>0&&Fi+e>la.maxPendingDice}async function nS(i,e=!1,t=null,n=oi){var c;const s=i.seatNumber==null?"The dungeon":i.seatNumber===I.localSeatNumber?"You":((c=Wn(I.match,i.seatNumber))==null?void 0:c.displayName)??`Seat ${i.seatNumber}`,r=String(i.notation??"").toUpperCase(),a=e?ru.fast:ru.normal;let o=!1;const l=()=>{o||(o=!0,n===oi&&(t==="win"?ht.diceWin():t==="lose"&&ht.diceLose()))};ht.dice();try{await gu.roll(i.notation,{resolvedResult:{total:i.total,values:i.values},themeColor:Od(i.seatNumber),placement:cS(),introText:s==="You"?`You roll ${r}…`:`${s} rolls ${r}…`,resultText:`${r} — total ${i.total}`,timeScale:a.timeScale,holdMs:a.holdMs,waitUntilHidden:!0,onResult:l})}finally{l()}}function iS(i){if(i.kind==="card"){const e=mn(aS(i.card));me&&(me.showPlayedCard(e,i.actorSeatNumber),me.triggerCardEffect(e,i.actorSeatNumber,i.targetSeatNumbers??[])),ht.cast(oS(e)),I.hintDismissed=!0;return}if(i.kind==="hp"){i.delta<0?(me&&me.triggerDamage(i.seatNumber,Math.abs(i.delta)),pu(i.seatNumber,`−${Math.abs(i.delta)}`,"damage"),ht.impact(),i.seatNumber===I.localSeatNumber&&lS()):i.delta>0&&(me&&me.triggerHeal(i.seatNumber,i.delta),pu(i.seatNumber,`+${i.delta}`,"heal"),ht.heal());return}i.kind==="turn"&&i.seatNumber===I.localSeatNumber&&ht.select()}function sS(i,e=null){const t=oi,n=i.reduce((s,r)=>s+(r.kind==="dice"?1:0),0);Ms+=1,Fi+=n,gr=gr.catch(()=>{}).then(async()=>{for(const s of i){if(t!==oi)return;if(s.kind==="dice"){const r=Fi>=2;try{await nS(s.roll,r,(e==null?void 0:e.get(s.roll.id))??null,t)}catch(a){console.warn("Dice playback unavailable:",a)}if(t!==oi)return;Fi=Math.max(0,Fi-1)}else iS(s)}}).catch(s=>console.warn("Presentation playback unavailable:",s)).finally(()=>{t===oi&&(Ms=Math.max(0,Ms-1))})}function rS(i,{initial:e=!1}={}){var a;const t=i.game;if(e||t==null){vc(i);return}if(I.responseActive){const o=((a=t.pendingAction)==null?void 0:a.boxId)??"";o!==I.lastDefenseKey&&(I.lastDefenseKey=o,ht.ward())}else I.lastDefenseKey="";const n=eS(t);if(document.hidden||tS(n)){gd(i);return}const{steps:s,plan:r}=bM({freshEvents:n,seats:i.seats,lastPlayedCard:t.lastPlayedCard,plan:I.presentedPlan});if(I.presentedPlan=r,s.length>0){const o=MM(n,I.localSeatNumber,t.eventLog??[]);sS(s,o)}}function aS(i){return{...i,zone:i.zone??"center"}}function oS(i){const e=`${(i==null?void 0:i.name)??""} ${(i==null?void 0:i.cardId)??""}`.toLowerCase();return/fire|flame|feu|inferno|burn|brul|dragon/.test(e)?"fire":/ice|frost|glace|gel|froid|cold|freeze/.test(e)?"ice":/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(e)?"dark":"arcane"}function pu(i,e,t){if(!me)return;const n=me.projectSeat(i,1.7);if(!n||!n.visible)return;const s=document.createElement("div");s.className=`float-number ${t==="heal"?"is-heal":t==="mana"?"is-mana":""}`,s.textContent=e,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,F.floatLayer.appendChild(s),window.setTimeout(()=>s.remove(),1400)}function lS(){ai.classList.remove("is-hurt"),ai.offsetWidth,ai.classList.add("is-hurt"),window.clearTimeout(hu),hu=window.setTimeout(()=>ai.classList.remove("is-hurt"),720)}function cS(){const i=window.innerWidth,e=window.innerHeight,t=Math.max(280,Math.min(440,Math.round(i*.28),i-32)),n=Math.max(200,Math.min(270,Math.round(e*.27))),s=Math.round((i-t)/2),r=Math.round(Math.max(96,Math.min(e*.4-n/2+34,e-n-170)));return{left:s,top:r,width:t,height:n}}function xc(i,e={}){var t;if(i){if(!Tn){bt("The 3D card inspector could not open on this device.");return}Mr(),I.selectedCardId="",I.inspectCardId=i.instanceId,me&&me.setHandInteraction({selectedId:""}),(t=F.inspectCanvas)==null||t.setAttribute("aria-label",`${i.name} card in 3D. Drag to rotate, click the card to flip it, click outside the card or press Escape to close.`),document.body.classList.add("is-inspecting"),F.inspectModal.hidden=!1,Tn==null||Tn.open(i,e.origin??null),ht.select()}}function Mc(){I.inspectCardId="",document.body.classList.remove("is-inspecting"),F.inspectModal.hidden=!0,Tn==null||Tn.close()}function _d(){Mc(),I.selectedCardId="",I.targetingMode=!1,I.hoveredTargetSeat=null,me&&(me.setHandInteraction({selectedId:"",hoveredId:I.hoveredCardId}),me.setTargetedSeat(null))}function Ti(){_d()}function Mr(){let i=!1;I.hoveredCardId&&(I.hoveredCardId="",me&&me.setHandInteraction({hoveredId:""}),i=!0),I.hoveredTableCardId&&(I.hoveredTableCardId="",me&&me.setTableHover(""),i=!0),i&&(Ct.style.cursor="default")}function hS(){I.hoveredTableCardId&&(I.hoveredTableCardId="",me&&me.setTableHover(""))}function uS(){var i;return!me||((i=I.match)==null?void 0:i.status)!=="in_progress"||I.localSeatNumber==null||I.dragging||Dt!=null||hn!=null||I.targetingMode||I.selectedCardId!==""||!F.inspectModal.hidden||!F.specialModal.hidden||!F.victoryModal.hidden||!F.modeGate.hidden||!F.lobby.hidden}function vd(){if(!Ui||uS())return I.hoveredCardId;const i=me.pickHandCard(Ui.x,Ui.y),e=(i==null?void 0:i.instanceId)??"";return e!==I.hoveredCardId&&(I.hoveredCardId=e,me.setHandInteraction({hoveredId:e}),Ct.style.cursor!=="grabbing"&&(Ct.style.cursor=e?"grab":"default"),e!==""&&ht.hover()),e}function dS(i,e=null){i!=null&&i.card&&(Mr(),xc(i.card,{origin:e}))}const fS=new Set(["expulsion-temporaire","la-ceinture-qui-disparait"]);function pS(i){var t,n;const e=_u(i,(n=(t=I.match)==null?void 0:t.game)==null?void 0:n.viergeReplayCard);return e==="single_opponent"||e==="single_player_or_object"||fS.has(i.cardId)&&e!=="self"}function Sc(i,e=""){I.targetingMode=i,I.selectedCardId=e,Mc(),me&&me.setHandInteraction({selectedId:e}),I.hoveredTargetSeat=null,me&&me.setTargetedSeat(null)}async function ca(i,e){if(!I.actionBusy){I.actionBusy=!0;try{const t=await En(`/api/matches/${encodeURIComponent(Lt)}/play-card`,{method:"POST",body:JSON.stringify({cardInstanceId:i,...e})});Ti(),Zn(t),I.hoveredCardId="",I.hintDismissed=!0,me&&me.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(t){bt(t.message||"The card resisted."),ht.cancel()}finally{I.actionBusy=!1}}}async function mS(i){var t,n,s,r,a;if(I.actionBusy)return;const e=zd(i);if(e!=null){I.actionBusy=!0;try{const o={choice:e};if(e==="annulation"){const c=(n=(t=I.match)==null?void 0:t.game)==null?void 0:n.pendingAction,h=Math.max(1,((r=(s=c==null?void 0:c.card)==null?void 0:s.defenseBand)==null?void 0:r.annulationCardsRequired)??1),u=(((a=ui())==null?void 0:a.hand)??[]).filter(d=>d.cardId==="annulation").length;o.annulationCount=Math.max(1,Math.min(h,u))}const l=await En(`/api/matches/${encodeURIComponent(Lt)}/respond`,{method:"POST",body:JSON.stringify(o)});ht.ward(),Ti(),Zn(l),I.hoveredCardId="",me&&me.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(o){bt(o.message||"That defense did not answer the spell."),ht.cancel()}finally{I.actionBusy=!1}}}async function Uo(i="defense"){if(!I.actionBusy){I.actionBusy=!0;try{const e=i==="forced"?await En(`/api/matches/${encodeURIComponent(Lt)}/forced-follow-up/pass`,{method:"POST",body:"{}"}):await En(`/api/matches/${encodeURIComponent(Lt)}/respond`,{method:"POST",body:JSON.stringify({choice:"pass"})});Ti(),Zn(e)}catch(e){bt(e.message||"Could not pass.")}finally{I.actionBusy=!1}}}async function gS(i,e){if(!I.actionBusy){I.actionBusy=!0;try{const t=await En(`/api/matches/${encodeURIComponent(Lt)}/host/expansion`,{method:"POST",body:JSON.stringify({expansion:i,enabled:e})});Zn(t)}catch(t){bt(t.message||"Could not update that expansion.")}finally{I.actionBusy=!1}}}let va=!1;async function xd(){var i,e;if(!(va||I.botSummonQueue<=0)){va=!0;try{for(;I.botSummonQueue>0;){const t=I.match;if(!t||t.status!=="lobby"){I.botSummonQueue=0;break}if(t.seats.length>=t.maxSeats){I.botSummonQueue=0,bt("Every seat at the table is already claimed.");break}I.botSummonQueue-=1;try{const n=await En(`/api/matches/${encodeURIComponent(Lt)}/host/add-bot`,{method:"POST",body:JSON.stringify({difficulty:"normal"})});Zn(n),ht.shuffle()}catch(n){I.botSummonQueue=0,bt(n.message||"The familiar refused the summons."),((i=I.match)==null?void 0:i.status)==="lobby"&&xr(I.match,ui(I.match));break}}}finally{va=!1,I.botSummonQueue>0?xd():((e=I.match)==null?void 0:e.status)==="lobby"&&xr(I.match,ui(I.match))}}}function _S(){const i=I.match,e=ui(i);if(!i||i.status!=="lobby"||(e==null?void 0:e.isHost)!==!0)return;if(i.seats.length+I.botSummonQueue>=i.maxSeats){bt("Every seat at the table is already claimed."),xr(i,e);return}I.botSummonQueue=Math.min(I.botSummonQueue+1,i.maxSeats-i.seats.length),xr(i,e),xd()}async function vS(){var i,e;if(!(I.actionBusy||va||I.botSummonQueue>0)){I.actionBusy=!0;try{if(((i=I.match)==null?void 0:i.status)==="lobby"&&((e=ui())==null?void 0:e.isHost)===!0&&!await wd())return;const t=await En(`/api/matches/${encodeURIComponent(Lt)}/host/start`,{method:"POST",body:"{}"});Zn(t),ht.unlock(),ht.shuffle(),ht.ward()}catch(t){bt(t.message||"The table would not open.")}finally{I.actionBusy=!1}}}function xS(i){if(I.victoryShown||nr)return;nr=!0;const e=oi;gr=gr.catch(()=>{}).then(()=>{var t;e===oi&&(nr=!1,((t=I.match)==null?void 0:t.status)==="finished"&&!I.victoryShown&&Md(I.match))})}function Md(i){var o,l;I.victoryShown=!0;const e=(o=i.game)==null?void 0:o.winnerSeatNumber,t=Wn(i,e),n=I.localSeatNumber??((l=ui(i))==null?void 0:l.seatNumber)??null,s=t==null?"draw":n==null?"spectator":e===n?"win":"loss",r=(t==null?void 0:t.displayName)??"No one",a=F.victoryModal.querySelector(".victory-card .panel-eyebrow");if(F.victoryModal.dataset.outcome=s,a&&(a.textContent=s==="win"?"THE TABLE IS YOURS":s==="loss"?"THE TABLE IS LOST":"THE DUEL IS DECIDED"),F.victoryTitle.textContent=s==="win"?"Victory":s==="loss"?"Defeat":s==="spectator"?"The duel is decided":"A draw",t){const c=s==="win"?"wins the duel — you are the last mage standing.":s==="loss"?"wins the duel — the table is theirs.":"wins the duel and is the last mage standing.";F.victoryBody.innerHTML=`<span class="victory-winner">${At(r)}</span>
<span class="victory-winner-line">${c}</span>`,F.topbarTableLabel.textContent=`WINNER · ${r}`}else F.victoryBody.innerHTML='<span class="victory-winner-line">No mage is left standing. The duel ends in a draw.</span>',F.topbarTableLabel.textContent="THE DUST SETTLES";F.victoryModal.hidden=!1,Sc(!1),s==="win"?ht.victory():ht.defeat(),window.setTimeout(()=>F.victoryAgainBtn.focus({preventScroll:!0}),60)}function MS(){const i=n=>{Do={x:n.clientX/window.innerWidth*2-1,y:-(n.clientY/window.innerHeight*2-1)}};Ct.addEventListener("pointerdown",n=>{var r;if(n.button!==0&&n.pointerType!=="touch"||(ht.unlock(),((r=I.match)==null?void 0:r.status)!=="in_progress"||I.localSeatNumber==null))return;Ui=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY};const s=me.pickHandCard(n.clientX,n.clientY);if(s){n.preventDefault(),i(n),Dt={instanceId:s.instanceId,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:!1,discardOver:!1,tableOver:!1,targetSeat:null};try{Ct.setPointerCapture(n.pointerId)}catch{}return}if(!I.targetingMode){const a=me.pickTableCard(n.clientX,n.clientY);if(a){n.preventDefault();const o=a.screenRect??{x:n.clientX-65,y:n.clientY-90,width:130,height:195};dS(a,o);return}}if(I.targetingMode){const a=me.pickOpponent(n.clientX,n.clientY);if(a!=null){const o=I.localHand.find(l=>l.instanceId===I.selectedCardId);o&&(Sc(!1),ca(o.instanceId,{mode:"active",targetSeatNumber:a}))}}if(!I.targetingMode&&me.getHandScrollInfo().scrollable&&me.isPointInHandZone(n.clientX,n.clientY)){n.preventDefault(),hn={pointerId:n.pointerId,startX:n.clientX,lastX:n.clientX,moved:!1};try{Ct.setPointerCapture(n.pointerId)}catch{}Ct.style.cursor="grabbing"}}),Ct.addEventListener("pointermove",n=>{var a;if(((a=I.match)==null?void 0:a.status)!=="in_progress"||I.localSeatNumber==null)return;if(i(n),Ui=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY},hn){const o=n.clientX-hn.lastX;hn.lastX=n.clientX,!hn.moved&&Math.abs(n.clientX-hn.startX)>4&&(hn.moved=!0),hn.moved&&o!==0&&(n.cancelable&&n.preventDefault(),Mr(),me.scrollHandByDragPixels(o),Ct.style.cursor="grabbing");return}if(Dt){if(Dt.lastX=n.clientX,Dt.lastY=n.clientY,!Dt.moved&&Math.hypot(n.clientX-Dt.startX,n.clientY-Dt.startY)>8&&(Dt.moved=!0,I.dragging=!0,I.hoveredCardId="",Mc(),me&&me.setHandInteraction({draggingId:Dt.instanceId,dragNdc:Do,hoveredId:""})),Dt.moved){const o=me.pickOpponent(n.clientX,n.clientY),l=F.discardZone.getBoundingClientRect(),c=n.clientX>=l.left&&n.clientX<=l.right&&n.clientY>=l.top&&n.clientY<=l.bottom,h=o==null&&me.isOverPlayArea(n.clientX,n.clientY);Dt.discardOver=c,Dt.tableOver=h,Dt.targetSeat=o,F.discardZone.classList.toggle("is-over",c),me&&(me.setHandInteraction({dragNdc:Do}),me.setTargetedSeat(o))}return}const s=vd();let r="";if(!s&&!I.targetingMode){const o=me.pickTableCard(n.clientX,n.clientY);r=(o==null?void 0:o.card.instanceId)??""}if(r!==I.hoveredTableCardId&&(I.hoveredTableCardId=r,me&&me.setTableHover(r)),I.targetingMode){const o=me.pickOpponent(n.clientX,n.clientY);I.hoveredTargetSeat=o,me&&me.setTargetedSeat(o)}Ct.style.cursor=s?"grab":I.targetingMode?I.hoveredTargetSeat!=null?"crosshair":"default":r?"pointer":"default"});const e=n=>{var l,c,h,u;if(!Dt)return;const s=Dt;Dt=null,I.dragging=!1,F.discardZone.classList.remove("is-over");try{(l=Ct.hasPointerCapture)!=null&&l.call(Ct,s.pointerId)&&Ct.releasePointerCapture(s.pointerId)}catch{}me&&(me.setHandInteraction({draggingId:"",dragNdc:null}),me.setTargetedSeat(null));const r=I.localHand.find(d=>d.instanceId===s.instanceId);if(!s.moved){if(r){const d=((c=me==null?void 0:me.getHandCardScreenRect)==null?void 0:c.call(me,r.instanceId))??{x:s.startX-62,y:s.startY-88,width:124,height:186};xc(r,{origin:d})}return}if(!r)return;if(I.responseActive){if(!I.responseCardIds.has(r.instanceId)){bt("That card cannot answer this spell."),ht.cancel();return}const d=F.discardZone.getBoundingClientRect(),f=n.clientX>=d.left&&n.clientX<=d.right&&n.clientY>=d.top&&n.clientY<=d.bottom;s.tableOver||s.targetSeat!=null||f?mS(r):bt("Drop a glowing defense card onto the central ward to answer the spell.");return}const a=F.discardZone.getBoundingClientRect();if(n.clientX>=a.left&&n.clientX<=a.right&&n.clientY>=a.top&&n.clientY<=a.bottom){if(!Bd(I.match,I.localSeatNumber)){bt("You can only discard when it is your turn and no spell is resolving."),ht.cancel();return}ht.discard(),ca(r.instanceId,{mode:"inactive"});return}if(!r.canPlay){bt(r.disabledReason||"That card cannot be played right now."),ht.cancel();return}if(s.targetSeat!=null){ca(r.instanceId,{mode:"active",targetSeatNumber:s.targetSeat});return}if(s.tableOver){const d=_u(r,(u=(h=I.match)==null?void 0:h.game)==null?void 0:u.viergeReplayCard);if(pS(r)){bt("This spell needs a target. Drop it onto an enemy mage."),ht.cancel();return}if(d==="target_object"){bt(AM),ht.cancel();return}ca(r.instanceId,{mode:"active",targetSeatNumber:d==="self_or_single_opponent"||d==="self"?I.localSeatNumber:void 0});return}bt("Drop the card on the table, on an enemy, or on the discard rune.")},t=()=>{var s;if(!hn)return;const n=hn;hn=null;try{(s=Ct.hasPointerCapture)!=null&&s.call(Ct,n.pointerId)&&Ct.releasePointerCapture(n.pointerId)}catch{}Ct.style.cursor="default"};window.addEventListener("pointerup",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",n=>{Dt&&(Dt=null,I.dragging=!1,F.discardZone.classList.remove("is-over"),me&&(me.setHandInteraction({draggingId:"",dragNdc:null}),me.setTargetedSeat(null)))}),window.addEventListener("pointercancel",t),Ct.addEventListener("pointerleave",()=>{Dt||hn||(Ui=null,Mr(),Ct.style.cursor="default")}),Ct.addEventListener("wheel",n=>{var r;if(((r=I.match)==null?void 0:r.status)!=="in_progress"||I.dragging||Dt||hn||!F.inspectModal.hidden||!F.specialModal.hidden||!F.victoryModal.hidden)return;let s=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;s!==0&&(n.deltaMode===1?s*=32:n.deltaMode===2&&(s*=window.innerHeight),!(!me||!me.scrollHandByWheel(s))&&(n.preventDefault(),Ui={x:n.clientX,y:n.clientY},hS()))},{passive:!1})}function SS(){try{const i=window.localStorage.getItem(ud);return i==="fast"||i==="full"?i:"auto"}catch{return"auto"}}function yS(){const i=new URL(window.location.href);!i.searchParams.has("fast")&&!i.searchParams.has("hq")||(i.searchParams.delete("fast"),i.searchParams.delete("hq"),window.history.replaceState({},"",i.toString()))}function Sd(){if(!F.qualityBtn)return;const i=me!=null;F.qualityBtn.disabled=!i;const e=i&&me.fastMode===!0;F.qualityLabel&&(F.qualityLabel.textContent=e?"Fast":"Full"),F.qualityBtn.dataset.mode=e?"fast":"full",F.qualityBtn.title=e?"Quality: Fast — lower render scale, no bloom or shadows. Switch to Full.":"Quality: Full — bloom, shadows, higher render scale. Switch to Fast.",F.qualityBtn.setAttribute("aria-label",e?"Quality: Fast. Switch to Full quality.":"Quality: Full. Switch to Fast quality.")}function bS(){if(!me)return;const i=me.fastMode?"full":"fast";me.setQuality(i);try{window.localStorage.setItem(ud,i)}catch{}yS(),Sd()}function TS(i){if(!F.fpsReadout||!F.fpsValue)return;const e=Math.max(0,Math.round(Number(i)||0));F.fpsValue.textContent=`${e} FPS`,F.fpsReadout.dataset.level=e>=50?"good":e>=30?"warn":"low"}function Ga(i=I.match){const e=Number(i==null?void 0:i.startingHealth);return Number.isInteger(e)&&e>=za&&e<=ka?e:dd}function yd(i,e=Ga()){const t=Math.max(1,Number.isFinite(e)?e:dd);return Math.max(0,Math.min(1,i/Math.max(t,i)))}function bd(){var t;const i=((t=F.startingHealthInput)==null?void 0:t.value)??"";if(String(i).trim()==="")return null;const e=Number(i);return Number.isInteger(e)&&e>=za&&e<=ka?e:null}function Aa(){var s,r,a,o;if(!F.startingHealthInput)return;const i=((s=ui())==null?void 0:s.isHost)===!0,e=((r=I.match)==null?void 0:r.status)==="lobby",t=i&&e&&!I.healthSaving,n=Ga();document.activeElement!==F.startingHealthInput&&(F.startingHealthInput.value=String(n)),F.startingHealthInput.disabled=!t,F.healthDownBtn&&(F.healthDownBtn.disabled=!t),F.healthUpBtn&&(F.healthUpBtn.disabled=!t),(a=F.startingHealthField)==null||a.classList.toggle("is-readonly",!i),(o=F.startingHealthField)==null||o.classList.toggle("is-saving",I.healthSaving),F.startingHealthInput.title=i?"Starting health for every player. Press Enter or leave the field to apply.":"Starting health for every player, set by the host.",F.startingHealthField&&(F.startingHealthField.title=i?"":"Only the host can change starting health.",F.startingHealthField.setAttribute("aria-busy",String(I.healthSaving)))}async function Td(i){var t;if(((t=I.match)==null?void 0:t.status)!=="lobby")return!1;I.healthSaving=!0,Aa();const e=(async()=>{try{const n=await En(`/api/matches/${encodeURIComponent(Lt)}/host/settings`,{method:"POST",body:JSON.stringify({startingHealth:i})});return Zn(n),!0}catch(n){return bt(n.message||"Could not change starting health."),!1}finally{I.healthSaving=!1,Aa()}})();tr=e;try{return await e}finally{tr===e&&(tr=null)}}async function wd(){var t;if(tr&&!await tr)return!1;if(((t=I.match)==null?void 0:t.status)!=="lobby"||!F.startingHealthInput)return!0;const i=Ga(),e=bd();return e==null?(F.startingHealthInput.value=String(i),bt(`Starting health must be a whole number from ${za} to ${ka}.`),!1):e===i?(F.startingHealthInput.value=String(i),!0):Td(e)}function mu(i){var s;if(((s=I.match)==null?void 0:s.status)!=="lobby"||I.healthSaving)return;const e=Ga(),t=bd()??e,n=Math.max(za,Math.min(ka,t+i));if(F.startingHealthInput&&(F.startingHealthInput.value=String(n)),n===e){Aa();return}Td(n)}function wS(){var e,t,n,s,r,a,o,l,c;F.addBotBtn.addEventListener("click",()=>void _S()),F.startBtn.addEventListener("click",()=>void vS()),F.quickDuelBtn.addEventListener("click",()=>void kM()),F.privateDuelBtn.addEventListener("click",()=>void HM()),(e=F.chronicleToggle)==null||e.addEventListener("click",()=>KM()),_c(I.chronicleCollapsed),(t=F.localObjectsRow)==null||t.addEventListener("click",h=>{const u=h.target.closest("[data-object-id]");if(!u)return;const d=I.localObjects.find(g=>g.instanceId===u.dataset.objectId);if(!d)return;const f=u.getBoundingClientRect();xc(d,{origin:{x:f.left,y:f.top,width:f.width,height:f.height}})});const i=h=>{me!=null&&me.stepHandScroll(h)&&Mr()};(n=F.handPrevBtn)==null||n.addEventListener("click",()=>i(-1)),(s=F.handNextBtn)==null||s.addEventListener("click",()=>i(1)),document.querySelectorAll("[data-close-modal='inspect']").forEach(h=>{h.addEventListener("click",()=>Ti())}),F.passBtn.addEventListener("click",()=>void Uo("defense")),F.turnBanner.addEventListener("click",h=>{const u=h.target.closest("[data-banner-action]");if(u)if(u.dataset.bannerAction==="new-duel"){const d=new URL(window.location.href);d.searchParams.delete("room"),window.location.href=d.toString()}else u.dataset.bannerAction==="pass-forced"?Uo("forced"):Uo("defense")}),F.expansionList.addEventListener("click",h=>{const u=h.target.closest("[data-expansion]");if(!u||u.disabled)return;const d=u.dataset.expansion,f=!u.classList.contains("is-on");gS(d,f)});for(const h of[F.copyInviteBtn,F.sideCopyInviteBtn])h==null||h.addEventListener("click",()=>void UM());F.soundBtn.addEventListener("click",()=>{ht.unlock();const h=ht.toggle();F.soundBtn.setAttribute("aria-pressed",String(h)),F.soundLabel.textContent=h?"Sound on":"Sound off"}),(r=F.qualityBtn)==null||r.addEventListener("click",()=>bS()),(a=F.startingHealthInput)==null||a.addEventListener("change",()=>void wd()),(o=F.startingHealthInput)==null||o.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),F.startingHealthInput.blur())}),(l=F.healthDownBtn)==null||l.addEventListener("click",()=>mu(-1)),(c=F.healthUpBtn)==null||c.addEventListener("click",()=>mu(1));for(const h of[F.healthDownBtn,F.healthUpBtn])h==null||h.addEventListener("mousedown",u=>u.preventDefault());F.nameInput.addEventListener("change",()=>{const h=F.nameInput.value.trim().slice(0,24)||"Wanderer";F.nameInput.value=h,h!==Dn.displayName&&(Dn.displayName=h,window.localStorage.setItem(Ll,JSON.stringify(Dn)),window.clearTimeout(cu),cu=window.setTimeout(()=>void Ha({silent:!0}),120))}),F.nameInput.addEventListener("keydown",h=>{h.key==="Enter"&&F.nameInput.blur()}),F.victoryAgainBtn.addEventListener("click",()=>{const h=new URL(window.location.href);h.searchParams.delete("room"),window.location.href=h.toString()}),document.addEventListener("pointerdown",()=>void ht.unlock(),{passive:!0}),document.addEventListener("keydown",h=>{var u;if(!F.inspectModal.hidden&&(Tn!=null&&Tn.handleKey(h))){h.preventDefault();return}if(h.key==="Escape"&&(F.inspectModal.hidden?I.targetingMode&&Sc(!1):Ti()),h.key==="ArrowLeft"||h.key==="ArrowRight"){if(((u=I.match)==null?void 0:u.status)!=="in_progress"||!F.inspectModal.hidden||!F.specialModal.hidden||h.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(h.target.tagName))return;me!=null&&me.stepHandScroll(h.key==="ArrowRight"?1:-1)&&h.preventDefault()}h.key.toLowerCase()==="m"&&F.soundBtn.click()}),window.addEventListener("beforeunload",()=>{qt==null||qt.close()})}function ES(){var t;const i=F.handNav;if(!i)return;if(!(!me||((t=I.match)==null?void 0:t.status)!=="in_progress"||I.localSeatNumber==null||I.dragging||!F.inspectModal.hidden||!F.specialModal.hidden)){const n=me.getHandScrollInfo();if(n.scrollable){const s=`${n.canPrev?1:0}:${n.canNext?1:0}`;(i.hidden||s!==No)&&(i.hidden=!1,No=s,F.handPrevBtn&&(F.handPrevBtn.disabled=!n.canPrev),F.handNextBtn&&(F.handNextBtn.disabled=!n.canNext));return}}i.hidden||(i.hidden=!0),No=""}function AS(){const i=()=>{qM(),ES(),requestAnimationFrame(i)};requestAnimationFrame(i)}async function CS(){var t;wS(),F.roomCode.textContent=Lt||"—",F.connectionStatus.innerHTML=Lt?"<i></i> Connecting to the table…":"<i></i> Choosing a table…";const e=(mr.has("fast")?"fast":mr.has("hq")?"full":"")||SS();try{me=new aM(Ct,{reducedMotion:((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,cardBackTextureUrl:Nl("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),quality:e,onFps:TS,onFirstFrame:()=>{ai.classList.remove("is-loading")}})}catch(n){console.error("WebGL boot failed",n),ai.classList.remove("is-loading"),F.webglFallback.hidden=!1;return}try{Tn=new hM(F.inspectCanvas,{backTextureUrl:Nl("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),onRequestClose:()=>Ti()})}catch(n){console.error("3D card inspector failed to initialise",n),Tn=null}Sd(),me.onHandFrame=vd,MS(),AS(),me.syncRoster({seats:[{seatNumber:1,controllerType:"human",userId:Dn.userId,displayName:Dn.displayName,handCount:0}]},1),me.setMode("lobby"),Lt?(fc(Lt),await Ha()):zM()}CS().catch(i=>{console.error("The dungeon failed to open",i),ai.classList.remove("is-loading"),F.webglFallback.hidden=!1;const e=F.webglFallback.querySelector("h2");e&&(e.textContent="The dungeon gate failed to open.")});

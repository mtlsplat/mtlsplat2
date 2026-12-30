import{d as gd,l as mu,c as gu,a as _u,b as Sn,e as vu,g as xu,f as io,h as ia,i as Mu}from"./eventLog-Dv7t5wDe.js";const Su=84,yu=4,$l=16,bu=.28,Tu=60,Kl=.32,Eu=.038,ir={bass:{seconds:1.6,t60:1.4,brightness:.2,pluckEdge:.22,cutoff:950,level:.19},lute:{seconds:2,t60:1.8,brightness:.34,pluckEdge:.16,cutoff:3600,level:.25},harp:{seconds:2.2,t60:2.4,brightness:.46,pluckEdge:.11,cutoff:5e3,level:.18}},wu=.065,Au=.16,Cu=.09,Ru={C:0,D:2,E:4,F:5,G:7,A:9,B:11},sr=i=>{const e=/^([A-G])([#b]?)(\d)$/.exec(i);if(!e)return 440;const[,t,n,s]=e,r=n==="#"?1:n==="b"?-1:0;return 440*2**(((Number(s)+1)*12+Ru[t]+r-69)/12)},Pu={Dm:["D2","A2","D3","F3","A3","D4","F4","A4"],C:["C2","G2","C3","E3","G3","C4","E4","G4"],G:["G2","D3","G3","B3","D4","G4","B4","D5"],F:["F2","C3","F3","A3","C4","F4","A4","C5"],Am:["A2","E3","A3","C4","E4","A4","C5","E5"],Bb:["Bb2","F3","Bb3","D4","F4","Bb4","D5","F5"]},Iu={roll:[[0,0,.8],[2,2,.6],[4,4,.62],[6,5,.6],[8,6,.54],[10,5,.58],[12,4,.62],[14,3,.56]],lilt:[[0,0,.8],[2,3,.58],[4,4,.64],[6,6,.6],[8,5,.54],[10,4,.56],[12,2,.6]],sparse:[[0,0,.84],[4,4,.62],[8,5,.66],[12,4,.6]],cascade:[[0,2,.64],[1,3,.52],[2,4,.58],[3,5,.54],[4,6,.58],[6,5,.52],[8,4,.56],[10,3,.52],[12,2,.56],[14,4,.54]]},Lu={pulse:[[0,0,.72],[8,2,.52],[14,1,.42]],walk:[[0,0,.72],[6,2,.44],[8,0,.54],[14,1,.44]],half:[[0,0,.7],[8,2,.48]]},Nu={gentle:[["dum",0,.76],["tek",4,.44],["tek",6,.28],["dum",8,.66],["tek",12,.44],["tek",14,.28]],lilting:[["dum",0,.78],["tek",2,.28],["tek",4,.44],["tek",6,.3],["dum",8,.7],["tek",10,.28],["tek",12,.44],["dum",14,.34]]},Du={soft:[[2,.3],[6,.26],[10,.3],[14,.26]],bright:[[2,.42],[4,.2],[6,.32],[10,.4],[12,.22],[14,.34]],roll:[[12,.26],[13,.34],[14,.42],[15,.3]]},Uu={lute:[{tool:"lute",scale:1}],"lute+flute":[{tool:"lute",scale:1},{tool:"flute",scale:.52}],flute:[{tool:"flute",scale:1}],"flute+lute":[{tool:"flute",scale:1},{tool:"lute",scale:.62}],"flute+lute-low":[{tool:"flute",scale:1},{tool:"lute",scale:.72,octave:-1}]},Zl=[{chord:"Dm",lead:"lute",harp:"sparse",bell:"A4",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",4,.86],[12,"B4",2,.72],[14,"A4",2,.68]]},{chord:"C",lead:"lute",harp:"sparse",mel:[[0,"G4",6,.82],[6,"E4",2,.66],[8,"G4",4,.76],[12,"A4",4,.78]]},{chord:"Dm",lead:"lute",harp:"roll",perc:"gentle",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.72],[10,"G4",2,.68],[12,"F4",4,.76]]},{chord:"G",lead:"lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.8],[6,"A4",2,.68],[8,"B4",4,.82],[12,"D5",4,.86]]},{chord:"Dm",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"C5",4,.86],[4,"A4",2,.72],[6,"G4",2,.68],[8,"A4",6,.82],[14,"F4",2,.66]]},{chord:"F",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",bell:"C5",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",4,.78],[12,"G4",4,.72]]},{chord:"C",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"soft",mel:[[0,"E4",4,.76],[4,"G4",4,.8],[8,"A4",2,.72],[10,"G4",2,.68],[12,"E4",4,.72]]},{chord:"Dm",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]},{chord:"Dm",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",bell:"D5",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",2,.84],[10,"D5",2,.86],[12,"C5",2,.78],[14,"A4",2,.7]]},{chord:"C",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.82],[6,"E4",2,.68],[8,"G4",4,.78],[12,"C5",4,.84]]},{chord:"F",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.74],[10,"G4",2,.68],[12,"F4",4,.78]]},{chord:"G",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",4,.8],[4,"A4",2,.7],[6,"B4",2,.74],[8,"D5",4,.86],[12,"B4",2,.74],[14,"A4",2,.7]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"A4",4,.84],[4,"C5",4,.86],[8,"B4",2,.74],[10,"A4",2,.72],[12,"F4",4,.78]]},{chord:"C",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"E4",4,.78],[4,"G4",4,.82],[8,"A4",2,.72],[10,"G4",2,.7],[12,"E4",4,.74]]},{chord:"G",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"bright",mel:[[0,"D5",6,.86],[6,"B4",2,.74],[8,"A4",4,.78],[12,"G4",4,.74]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"roll",mel:[[0,"A4",2,.78],[2,"G4",2,.7],[4,"F4",2,.74],[6,"E4",2,.68],[8,"D4",6,.78]]},{chord:"F",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"A4",mel:[[0,"C5",4,.84],[4,"A4",2,.7],[6,"C5",2,.74],[8,"D5",4,.86],[12,"C5",4,.8]]},{chord:"C",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",4,.78],[12,"A4",2,.7],[14,"C5",2,.76]]},{chord:"G",lead:"flute",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"D5",6,.84],[6,"C5",2,.72],[8,"B4",4,.8],[12,"G4",4,.74]]},{chord:"Am",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.7],[12,"E4",4,.76]]},{chord:"F",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",bell:"C5",mel:[[0,"F4",4,.8],[4,"A4",2,.7],[6,"C5",2,.76],[8,"A4",2,.74],[10,"C5",2,.78],[12,"D5",4,.86]]},{chord:"C",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"C5",4,.82],[4,"B4",2,.72],[6,"A4",2,.72],[8,"G4",6,.8],[14,"E4",2,.7]]},{chord:"G",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",2,.76],[2,"A4",2,.72],[4,"B4",4,.82],[8,"D5",4,.86],[12,"B4",2,.76],[14,"A4",2,.72]]},{chord:"Dm",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",4,.8]]},{chord:"Dm",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"D5",mel:[[0,"D5",4,.86],[4,"C5",2,.74],[6,"A4",2,.72],[8,"C5",4,.82],[12,"D5",4,.86]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",6,.8],[14,"A4",2,.7]]},{chord:"G",lead:"flute+lute-low",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"B4",4,.82],[4,"D5",4,.86],[8,"C5",2,.74],[10,"B4",2,.74],[12,"A4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"B4",2,.74],[8,"A4",4,.8],[12,"G4",2,.7],[14,"F4",2,.7]]},{chord:"Bb",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",bell:"Bb4",mel:[[0,"Bb4",6,.84],[6,"A4",2,.72],[8,"F4",4,.78],[12,"G4",2,.72],[14,"F4",2,.72]]},{chord:"F",lead:"flute+lute-low",harp:"roll",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"D5",2,.8],[8,"C5",4,.82],[12,"A4",4,.78]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.72],[12,"G4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]}];class Fu{constructor(){this.context=null,this.enabled=!0,this.unlocked=!1,this.master=null,this.musicBus=null,this.sfxBus=null,this.reverb=null,this.noiseBuffer=null,this.whiteNoiseBuffer=null,this.scoreBuses=null,this.droneNodes=[],this.pluckBuffers=new Map,this.score=null,this.musicTimer=null,this.musicStep=0,this.musicNextTime=0,this.musicPaused=!0,this.visibilityListener=null,this.lastHoverAt=0}async unlock(){var t;if(this.unlocked){((t=this.context)==null?void 0:t.state)==="suspended"&&await this.context.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.context=new e,this._buildAudioGraph(),this.unlocked=!0,await this.context.resume().catch(()=>{}),this._startAmbient(),this._startMusic()}catch(n){console.warn("Dungeon audio unavailable",n)}}setEnabled(e){if(this.enabled=e,this.master&&this.context){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?1:0,t,.08)}e&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_buildAudioGraph(){const e=this.context;this.master=e.createGain(),this.master.gain.value=this.enabled?1:0;const t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=18,t.ratio.value=3,t.attack.value=.008,t.release.value=.24,this.master.connect(t),t.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=Kl,this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.92,this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.8,2.6);const n=e.createGain();n.gain.value=.44,this.reverb.connect(n),n.connect(this.master),this.noiseBuffer=this._makeNoiseBuffer(3.2),this.whiteNoiseBuffer=this._makeWhiteNoiseBuffer(2.4),this.scoreBuses={bass:this._makeScoreBus(.12),lute:this._makeScoreBus(.24),harp:this._makeScoreBus(.34),flute:this._makeScoreBus(.42),drum:this._makeScoreBus(.1)}}_makeScoreBus(e){const t=this.context.createGain();if(t.gain.value=1,t.connect(this.musicBus),this.reverb){const n=this.context.createGain();n.gain.value=e,t.connect(n),n.connect(this.reverb)}return t}_makeImpulse(e,t){const n=this.context.sampleRate,s=Math.floor(n*e),r=this.context.createBuffer(2,s,n);for(let a=0;a<2;a+=1){const o=r.getChannelData(a);for(let l=0;l<s;l+=1){const c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,t)*(1-c*.55)}}return r}_makeNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o+=1){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[o]=a*3.2+l*.12}return s}_makeWhiteNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}_startAmbient(){if(!this.context||this.droneNodes.length>0)return;const e=this.context,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=190,s.Q.value=.65;const r=e.createGain();r.gain.value=.042;const a=e.createOscillator();a.frequency.value=.075;const o=e.createGain();o.gain.value=.017,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(this.musicBus),n.start(t),a.start(t),this.droneNodes.push(n,a),[[36.71,"sine",.06,.055],[73.42,"sine",.027,.07],[110,"triangle",.012,.12],[146.83,"sine",.0135,.16],[174.61,"sine",.0072,.19],[220,"sine",.0044,.23]].forEach(([c,d,h,u],p)=>{const g=e.createOscillator();g.type=d,g.frequency.value=c,g.detune.value=(p%2===0?-1:1)*(u*100);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=360+p*90,_.Q.value=.4;const m=e.createGain();m.gain.value=h;const f=e.createOscillator();f.frequency.value=.035+p*.013;const M=e.createGain();M.gain.value=h*.38,f.connect(M),M.connect(m.gain),g.connect(_),_.connect(m),m.connect(this.musicBus);const w=e.createGain();w.gain.value=.16,m.connect(w),w.connect(this.reverb),g.start(t),f.start(t),this.droneNodes.push(g,f)})}_buildScore(){const e=60/Su/yu,t=Zl.length*$l,n=Array.from({length:t},()=>[]),s=(r,a)=>n[r%t].push(a);return Zl.forEach((r,a)=>{const o=a*$l,l=Pu[r.chord];for(const[c,d,h,u]of r.mel){const p=h*e;for(const g of Uu[r.lead]){const _=sr(d)*2**(g.octave??0);g.tool==="flute"?s(o+c,{tool:"flute",frequency:_,velocity:u*g.scale,duration:p}):s(o+c,{tool:"pluck",instrument:"lute",frequency:_,velocity:u*g.scale,ring:Math.min(1.95,p+.9)})}}if(r.harp)for(const[c,d,h]of Iu[r.harp])s(o+c,{tool:"pluck",instrument:"harp",frequency:sr(l[d]),velocity:h,ring:1.45});if(r.bass)for(const[c,d,h]of Lu[r.bass])s(o+c,{tool:"pluck",instrument:"bass",frequency:sr(l[d]),velocity:h,ring:.95});if(r.perc)for(const[c,d,h]of Nu[r.perc])s(o+d,{tool:"drum",hit:c,velocity:h});if(r.jingle)for(const[c,d]of Du[r.jingle])s(o+c,{tool:"jingle",velocity:d});r.bell&&s(o,{tool:"bell",frequency:sr(r.bell),gain:Eu,duration:4.4})}),{stepDuration:e,totalSteps:t,events:n}}_startMusic(){if(!this.context||this.musicTimer!=null||typeof window>"u")return;const e=this.context;this.score=this._buildScore();for(const t of this.score.events)for(const n of t)n.tool==="pluck"&&this._pluckBuffer(n.instrument,n.frequency);this.musicStep=0,this.musicNextTime=e.currentTime+.15,this.musicPaused=!1,this.visibilityListener=()=>this._handleVisibilityChange(),typeof document<"u"&&(document.addEventListener("visibilitychange",this.visibilityListener),document.hidden&&(this.musicBus.gain.value=1e-4)),this.musicTimer=window.setInterval(()=>this._tickMusic(),Tu),this._tickMusic()}_handleVisibilityChange(){if(!this.context||!this.musicBus||typeof document>"u")return;const e=this.context.currentTime,t=document.hidden;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?1e-4:Kl,e,.12),!t&&this.enabled&&this.context.state!=="running"&&this.context.state!=="closed"&&this.context.resume().catch(()=>{})}_tickMusic(){const e=this.context;if(!e||!this.score||this.musicTimer==null)return;const t=typeof document<"u"&&document.hidden;if(!this.enabled||t||e.state!=="running"){this.musicPaused=!0;return}const n=e.currentTime;if(this.musicPaused)this.musicPaused=!1,this.musicStep=0,this.musicNextTime=n+.12;else if(this.musicNextTime<n-.04){const r=Math.ceil((n-.04-this.musicNextTime)/this.score.stepDuration);this.musicStep+=r,this.musicNextTime+=r*this.score.stepDuration}const s=n+bu;for(;this.musicNextTime<s;)this._scheduleMusicStep(this.musicStep%this.score.totalSteps,this.musicNextTime),this.musicStep+=1,this.musicNextTime+=this.score.stepDuration}_scheduleMusicStep(e,t){var s;const n=(s=this.score)==null?void 0:s.events[e];if(n)for(const r of n)this._scheduleMusicEvent(r,t)}_scheduleMusicEvent(e,t){switch(e.tool){case"pluck":this._playPluck(e,t);break;case"flute":this._playFlute(e,t);break;case"drum":this._playDrum(e.hit,t,e.velocity);break;case"jingle":this._playJingle(t,e.velocity);break;case"bell":this._bell(e.frequency,e.gain,e.duration,this.musicBus,.85,t);break}}_pluckBuffer(e,t){const n=`${e}:${t.toFixed(2)}`,s=this.pluckBuffers.get(n);if(s)return s;const r=this.context;if(!r)return null;const a=ir[e]??ir.lute,o=r.sampleRate,l=Math.max(128,Math.floor(o*a.seconds)),c=r.createBuffer(1,l,o),d=c.getChannelData(0),h=o/t,u=Math.max(1.5,h-.5),p=Math.floor(u),g=u-p,_=Math.max(2,Math.ceil(h)),m=new Float32Array(_);let f=Math.floor(t*100)*2654435761>>>0||1;const M=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296*2-1);let w=0,S=0,E=0;const b=Math.max(1,Math.floor(_*a.pluckEdge));for(let L=0;L<_;L+=1){w+=a.brightness*(M()-w);const k=w*(L<b?.32:1);m[L]=k,E+=k,S=Math.max(S,Math.abs(k))}E/=_;for(let L=0;L<_;L+=1)m[L]=(m[L]-E)*(S>1e-9?.9/S:0);const A=Math.pow(10,-3/(a.t60*t)),x=A*(1-g),T=A*g;let R=4;for(;R<p+4;)R<<=1;const U=new Float32Array(R),I=R-1;for(let L=0;L<l;L+=1){const k=L&I,K=U[k-p&I],W=U[k-p-1&I],ne=U[k-p-2&I],Y=x*.5*(K+W)+T*.5*(W+ne),ee=(L<_?m[L]:0)+Y;U[k]=ee,d[L]=ee}const z=Math.min(l,Math.floor(o*.18));for(let L=0;L<z;L+=1)d[l-1-L]*=L/z;return this.pluckBuffers.set(n,c),c}_playPluck(e,t){var u;if(!this.context||!this.enabled)return;const n=this.context,s=ir[e.instrument]?e.instrument:"lute",r=ir[s],a=this._pluckBuffer(s,e.frequency);if(!a)return;const o=Math.max(.25,Math.min(e.ring??1.4,a.duration)),l=Math.max(2e-4,r.level*e.velocity),c=n.createBufferSource();c.buffer=a;const d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=r.cutoff,d.Q.value=.5;const h=n.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(l,t+.004),h.gain.setValueAtTime(l,Math.max(t+.02,t+o-.12)),h.gain.exponentialRampToValueAtTime(1e-4,t+o),c.connect(d),d.connect(h),h.connect(((u=this.scoreBuses)==null?void 0:u[s])??this.musicBus),c.start(t),c.stop(t+o+.03),this._releaseNodes(c,[c,d,h])}_playFlute(e,t){var x,T;if(!this.context||!this.enabled)return;const n=this.context,s=Math.max(.18,e.duration),r=Math.min(.065,s*.3),a=Math.min(.16,Math.max(.09,s*.3)),o=t+s,l=o+a+.04,c=Math.max(2e-4,wu*e.velocity),d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=2300+Math.min(1,e.velocity)*900,d.Q.value=.4;const h=n.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(c,t+r),h.gain.setValueAtTime(c,Math.max(t+r+.02,o-.015)),h.gain.exponentialRampToValueAtTime(1e-4,o+a),d.connect(h),h.connect(((x=this.scoreBuses)==null?void 0:x.flute)??this.musicBus);const u=n.createOscillator();u.type="triangle",u.frequency.setValueAtTime(e.frequency,t);const p=n.createGain();p.gain.value=.42;const g=n.createOscillator();g.type="sine",g.frequency.setValueAtTime(e.frequency,t);const _=n.createGain();_.gain.value=.72,u.connect(p),p.connect(d),g.connect(_),_.connect(d);const m=n.createOscillator();m.type="sine",m.frequency.value=4.7+Math.random()*.5;const f=n.createGain();f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(6.5,t+Math.max(r,Math.min(.4,s*.7))),m.connect(f),f.connect(u.detune),f.connect(g.detune);const M=n.createBufferSource();M.buffer=this.whiteNoiseBuffer,M.loop=!0;const w=n.createBiquadFilter();w.type="bandpass",w.frequency.value=Math.min(5200,Math.max(1800,e.frequency*4.2)),w.Q.value=.7;const S=n.createGain(),E=c*.38,b=c*.11,A=t+Math.min(.24,s);S.gain.setValueAtTime(1e-4,t),S.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),t+Math.min(.05,r)),S.gain.exponentialRampToValueAtTime(Math.max(2e-4,b),A),S.gain.setValueAtTime(Math.max(2e-4,b),Math.max(A+.01,o-.015)),S.gain.exponentialRampToValueAtTime(1e-4,o+a),M.connect(w),w.connect(S),S.connect(((T=this.scoreBuses)==null?void 0:T.flute)??this.musicBus),u.start(t),g.start(t),m.start(t),M.start(t,Math.random()*1.5),u.stop(l),g.stop(l),m.stop(l),M.stop(l),this._releaseNodes(u,[u,p,g,_,d,h,m,f,M,w,S])}_playDrum(e,t,n){var o;if(!this.context||!this.enabled)return;const s=this.context,r=((o=this.scoreBuses)==null?void 0:o.drum)??this.musicBus,a=Math.max(2e-4,Au*n);if(e==="dum"){const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(116,t),l.frequency.exponentialRampToValueAtTime(72,t+.13);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a,t+.007),c.gain.exponentialRampToValueAtTime(1e-4,t+.3),l.connect(c),c.connect(r),l.start(t),l.stop(t+.32),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"lowpass",frequency:520,endFrequency:160,q:.8,peak:a*.36,attack:.005,decay:.1})}else{const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(212,t),l.frequency.exponentialRampToValueAtTime(150,t+.055);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a*.45,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(c),c.connect(r),l.start(t),l.stop(t+.12),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"bandpass",frequency:1700,q:.9,peak:a*.5,attack:.004,decay:.062}),this._noiseBurst(t,{type:"highpass",frequency:3400,q:.7,peak:a*.2,attack:.004,decay:.05})}}_playJingle(e,t){if(!this.context||!this.enabled)return;const n=Math.max(2e-4,Cu*t);this._noiseBurst(e,{type:"highpass",frequency:5200,q:.7,peak:n,attack:.008,decay:.16}),this._noiseBurst(e+.014,{type:"bandpass",frequency:7600,q:1.6,peak:n*.7,attack:.008,decay:.1})}_noiseBurst(e,{type:t="bandpass",frequency:n=1800,endFrequency:s=null,q:r=.8,peak:a=.05,attack:o=.004,decay:l=.08,destination:c=null,loop:d=!1}){var m;if(!this.context||!this.whiteNoiseBuffer)return;const h=this.context,u=h.createBufferSource();u.buffer=this.whiteNoiseBuffer,u.loop=d;const p=h.createBiquadFilter();p.type=t,p.frequency.setValueAtTime(n,e),s!=null&&p.frequency.exponentialRampToValueAtTime(Math.max(30,s),e+l),p.Q.value=r;const g=h.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+Math.min(o,l*.5)),g.gain.exponentialRampToValueAtTime(1e-4,e+l),u.connect(p),p.connect(g),g.connect(c??((m=this.scoreBuses)==null?void 0:m.drum)??this.musicBus);const _=d?Math.random()*1.5:Math.random()*Math.max(0,this.whiteNoiseBuffer.duration-.5);u.start(e,_),u.stop(e+l+.03),this._releaseNodes(u,[u,p,g])}_releaseNodes(e,t){e&&e.addEventListener("ended",()=>{for(const n of t)try{n.disconnect()}catch{}},{once:!0})}_bell(e,t=.05,n=2.5,s=null,r=.5,a=null){if(!this.context||!this.enabled)return;const o=this.context,l=a??o.currentTime,c=o.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),l+.018),c.gain.exponentialRampToValueAtTime(1e-4,l+n);const d=[c];let h=null;for(const[u,p,g]of[[1,1,"sine"],[2.01,.22,"sine"],[3.99,.075,"triangle"]]){const _=o.createOscillator();_.type=g,_.frequency.value=e*u;const m=o.createGain();m.gain.value=p,_.connect(m),m.connect(c),_.start(l),_.stop(l+n+.05),h=_,d.push(_,m)}if(c.connect(s??this.sfxBus),this.reverb){const u=o.createGain();u.gain.value=r,c.connect(u),u.connect(this.reverb),d.push(u)}this._releaseNodes(h,d)}_tone({frequency:e,endFrequency:t=null,type:n="sine",duration:s=.25,gainValue:r=.08,delay:a=0,destination:o=null,attack:l=.008}){if(!this.context||!this.enabled)return;const c=this.context,d=c.currentTime+a,h=c.createOscillator();h.type=n,h.frequency.setValueAtTime(e,d),t!=null&&h.frequency.exponentialRampToValueAtTime(Math.max(1,t),d+s);const u=c.createGain();u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+s),h.connect(u),u.connect(o??this.sfxBus);const p=[h,u];if(this.reverb){const g=c.createGain();g.gain.value=.22,u.connect(g),g.connect(this.reverb),p.push(g)}h.start(d),h.stop(d+s+.04),this._releaseNodes(h,p)}_noise({duration:e=.25,gainValue:t=.08,startFreq:n=900,endFreq:s=220,q:r=.8,type:a="bandpass",delay:o=0}){if(!this.context||!this.enabled||!this.noiseBuffer)return;const l=this.context,c=l.currentTime+o,d=l.createBufferSource();d.buffer=this.noiseBuffer;const h=l.createBiquadFilter();h.type=a,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e),h.Q.value=r;const u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.012),u.gain.exponentialRampToValueAtTime(1e-4,c+e),d.connect(h),h.connect(u),u.connect(this.sfxBus),d.start(c,Math.random()*1.5),d.stop(c+e+.03),this._releaseNodes(d,[d,h,u])}hover(){if(!this.context||!this.enabled)return;const e=performance.now();e-this.lastHoverAt<70||(this.lastHoverAt=e,this._tone({frequency:980,endFrequency:780,type:"sine",duration:.09,gainValue:.014}))}select(){this._tone({frequency:392,endFrequency:523.25,type:"triangle",duration:.16,gainValue:.045}),this._tone({frequency:784,endFrequency:1046.5,type:"sine",duration:.18,gainValue:.022,delay:.025})}cancel(){this._tone({frequency:330,endFrequency:247,type:"sine",duration:.12,gainValue:.028})}shuffle(){for(let e=0;e<5;e+=1)this._noise({duration:.09,gainValue:.04,startFreq:1600+e*180,endFreq:650,q:.7,delay:e*.065}),this._tone({frequency:300+e*75,type:"triangle",duration:.055,gainValue:.015,delay:.06+e*.07})}cardPlay(){this._noise({duration:.32,gainValue:.075,startFreq:1800,endFreq:320,q:.65}),this._tone({frequency:196,endFrequency:392,type:"triangle",duration:.34,gainValue:.065}),this._bell(587.33,.03,1.1,null,.55)}ward(){this._bell(880,.045,1.4,null,.6),this._tone({frequency:440,endFrequency:660,type:"sine",duration:.45,gainValue:.035}),this._noise({duration:.5,gainValue:.035,startFreq:3200,endFreq:1200,q:1.4})}cast(e="arcane"){e==="fire"?(this._noise({duration:.85,gainValue:.11,startFreq:2400,endFreq:160,q:.45}),this._tone({frequency:86,endFrequency:42,type:"sawtooth",duration:.58,gainValue:.065}),this._bell(196,.035,1.6,null,.6)):e==="ice"?([1480,1760,2093,2637].forEach((t,n)=>this._bell(t,.022,1.3+n*.2,null,.8)),this._noise({duration:.4,gainValue:.035,startFreq:5200,endFreq:1400,q:1.2})):e==="dark"?(this._tone({frequency:98,endFrequency:73.4,type:"sawtooth",duration:.9,gainValue:.06}),this._tone({frequency:207.65,endFrequency:155.56,type:"triangle",duration:.85,gainValue:.035}),this._noise({duration:.8,gainValue:.04,startFreq:430,endFreq:95,q:.8})):(this._bell(659.25,.032,1.4,null,.65),this._tone({frequency:220,endFrequency:440,type:"triangle",duration:.38,gainValue:.036}),this._noise({duration:.3,gainValue:.025,startFreq:2200,endFreq:700,q:1.1}))}impact(){this._noise({duration:.42,gainValue:.16,startFreq:620,endFreq:60,q:.5,type:"lowpass"}),this._tone({frequency:92,endFrequency:38,type:"sine",duration:.38,gainValue:.13}),this._noise({duration:.1,gainValue:.06,startFreq:3200,endFreq:800,q:.7})}heal(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._bell(e,.032,1.25,null,.75),this._tone({frequency:e,type:"sine",duration:.32,gainValue:.025,delay:t*.075})})}dice(){for(let e=0;e<4;e+=1)this._noise({duration:.045,gainValue:.055,startFreq:2800-e*320,endFreq:900,q:1.4,delay:e*.075}),this._tone({frequency:140+e*35,type:"square",duration:.035,gainValue:.025,delay:e*.075})}discard(){this._noise({duration:.25,gainValue:.055,startFreq:900,endFreq:220,q:.6}),this._tone({frequency:164.81,endFrequency:110,type:"triangle",duration:.2,gainValue:.035})}victory(){[293.66,369.99,440,587.33,739.99,880].forEach((e,t)=>{this._bell(e,.055,2.8,null,.85),this._tone({frequency:e,type:"triangle",duration:.75,gainValue:.026,delay:t*.11})})}defeat(){[146.83,123.47,98,73.42].forEach((e,t)=>{this._tone({frequency:e,endFrequency:e*.94,type:"triangle",duration:.9,gainValue:.055,delay:t*.22})})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qo="186",Ou=0,Jl=1,Bu=2,Or=1,_d=2,Is=3,Ri=0,dn=1,jt=2,Hn=0,Fs=1,qt=2,Ql=3,jl=4,zu=5,ss=100,ku=101,Hu=102,Gu=103,Vu=104,Wu=200,Xu=201,qu=202,Yu=203,vd=204,xd=205,$u=206,Ku=207,Zu=208,Ju=209,Qu=210,ju=211,eh=212,th=213,nh=214,so=0,ro=1,ao=2,Gs=3,oo=4,lo=5,co=6,uo=7,Md=0,ih=1,sh=2,Gn=0,jo=1,el=2,tl=3,sa=4,nl=5,il=6,sl=7,Sd=300,Pi=301,us=302,va=303,xa=304,ra=306,Vs=1e3,jn=1001,ho=1002,Yt=1003,rh=1004,rr=1005,en=1006,Ma=1007,bi=1008,pn=1009,yd=1010,bd=1011,Ws=1012,rl=1013,Wn=1014,Bn=1015,un=1016,al=1017,ol=1018,Xs=1020,Td=35902,Ed=35899,wd=1021,Ad=1022,Rn=1023,ii=1026,Ti=1027,Cd=1028,ll=1029,Ii=1030,cl=1031,dl=1033,Br=33776,zr=33777,kr=33778,Hr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,vo=37492,xo=37496,Mo=37488,So=37489,qr=37490,yo=37491,bo=37808,To=37809,Eo=37810,wo=37811,Ao=37812,Co=37813,Ro=37814,Po=37815,Io=37816,Lo=37817,No=37818,Do=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Ho=36284,Yr=36285,Go=36286,ah=3200,Vo=0,oh=1,pi="",an="srgb",$r="srgb-linear",Kr="linear",ut="srgb",Sa=7680,lh=519,ch=512,dh=513,uh=514,ul=515,hh=516,fh=517,hl=518,ph=519,Rd=35044,ec="300 es",zn=2e3,qs=2001;function mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){const i=Ys("canvas");return i.style.display="block",i}const tc={};function Zr(...i){const e="THREE."+i.shift();console.log(e,...i)}function Pd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Pd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Pd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){const e=i.join(" ");e in tc||(tc[e]=!0,Xe(...i))}function _h(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const vh={[so]:ro,[ao]:co,[oo]:uo,[Gs]:lo,[ro]:so,[co]:ao,[uo]:oo,[lo]:Gs};class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nc=1234567;const Os=Math.PI/180,hs=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function xh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mh(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function Sh(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function yh(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Th(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Eh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wh(i,e){return i+Math.random()*(e-i)}function Ah(i){return i*(.5-Math.random())}function Ch(i){i!==void 0&&(nc=i);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rh(i){return i*Os}function Ph(i){return i*hs}function Ih(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*d,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ya={DEG2RAD:Os,RAD2DEG:hs,generateUUID:ti,clamp:je,euclideanModulo:fl,mapLinear:xh,inverseLerp:Mh,lerp:Bs,damp:Sh,pingpong:yh,smoothstep:bh,smootherstep:Th,randInt:Eh,randFloat:wh,randFloatSpread:Ah,seededRandom:Ch,degToRad:Rh,radToDeg:Ph,isPowerOfTwo:Ih,ceilPowerOfTwo:Lh,floorPowerOfTwo:Nh,setQuaternionFromProperEuler:Dh,normalize:mt,denormalize:Cn},Nl=class Nl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;let be=Nl;class Vn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==p||d!==g){let m=l*u+c*p+d*g+h*_;m<0&&(u=-u,p=-p,g=-g,_=-_,m=-m);let f=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);f=Math.sin(f*M)/w,o=Math.sin(o*M)/w,l=l*f+u*o,c=c*f+p*o,d=d*f+g*o,h=h*f+_*o}else{l=l*f+u*o,c=c*f+p*o,d=d*f+g*o,h=h*f+_*o;const M=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=M,c*=M,d*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*h+l*p-c*u,e[t+1]=l*g+d*u+c*h-o*p,e[t+2]=c*g+d*p+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dl=class Dl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dl.prototype.isVector3=!0;let N=Dl;const ba=new N,ic=new Vn,Ul=class Ul{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],w=s[4],S=s[7],E=s[2],b=s[5],A=s[8];return r[0]=a*_+o*M+l*E,r[3]=a*m+o*w+l*b,r[6]=a*f+o*S+l*A,r[1]=c*_+d*M+h*E,r[4]=c*m+d*w+h*b,r[7]=c*f+d*S+h*A,r[2]=u*_+p*M+g*E,r[5]=u*m+p*w+g*b,r[8]=u*f+p*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,p=c*r-a*l,g=t*h+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ul.prototype.isMatrix3=!0;let qe=Ul;const Ta=new qe,sc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){const i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const it=Uh();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Fh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Ys("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ys("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Oh=0;class pl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Bh=0;const wa=new N;class $t extends Ni{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=jn,s=jn,r=en,a=bi,o=Rn,l=pn,c=$t.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=ti(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Sd;$t.DEFAULT_ANISOTROPY=1;const Fl=class Fl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(p+1)/2,E=(f+1)/2,b=(d+u)/4,A=(h+_)/4,x=(g+m)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=A/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-_)/M,this.z=(u-d)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;let Et=Fl;class zh extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new $t(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends zh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Id extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const na=class na{constructor(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new na().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=a*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hh,e,Gh)}lookAt(e,t,n){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),ar.crossVectors(hn,li),s[0]=li.x,s[4]=ar.x,s[8]=hn.x,s[1]=li.y,s[5]=ar.y,s[9]=hn.y,s[2]=li.z,s[6]=ar.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],w=n[7],S=n[11],E=n[15],b=s[0],A=s[4],x=s[8],T=s[12],R=s[1],U=s[5],I=s[9],z=s[13],L=s[2],k=s[6],K=s[10],W=s[14],ne=s[3],Y=s[7],ee=s[11],ie=s[15];return r[0]=a*b+o*R+l*L+c*ne,r[4]=a*A+o*U+l*k+c*Y,r[8]=a*x+o*I+l*K+c*ee,r[12]=a*T+o*z+l*W+c*ie,r[1]=d*b+h*R+u*L+p*ne,r[5]=d*A+h*U+u*k+p*Y,r[9]=d*x+h*I+u*K+p*ee,r[13]=d*T+h*z+u*W+p*ie,r[2]=g*b+_*R+m*L+f*ne,r[6]=g*A+_*U+m*k+f*Y,r[10]=g*x+_*I+m*K+f*ee,r[14]=g*T+_*z+m*W+f*ie,r[3]=M*b+w*R+S*L+E*ne,r[7]=M*A+w*U+S*k+E*Y,r[11]=M*x+w*I+S*K+E*ee,r[15]=M*T+w*z+S*W+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15],M=l*p-c*u,w=o*p-c*h,S=o*u-l*h,E=a*p-c*d,b=a*u-l*d,A=a*h-o*d;return t*(_*M-m*w+f*S)-n*(g*M-m*E+f*b)+s*(g*w-_*E+f*A)-r*(g*S-_*b+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=t*o-n*a,w=t*l-s*a,S=t*c-r*a,E=n*l-s*o,b=n*c-r*o,A=s*c-r*l,x=d*_-h*g,T=d*m-u*g,R=d*f-p*g,U=h*m-u*_,I=h*f-p*_,z=u*f-p*m,L=M*z-w*I+S*U+E*R-b*T+A*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=(o*z-l*I+c*U)*k,e[1]=(s*I-n*z-r*U)*k,e[2]=(_*A-m*b+f*E)*k,e[3]=(u*b-h*A-p*E)*k,e[4]=(l*R-a*z-c*T)*k,e[5]=(t*z-s*R+r*T)*k,e[6]=(m*S-g*A-f*w)*k,e[7]=(d*A-u*S+p*w)*k,e[8]=(a*I-o*R+c*x)*k,e[9]=(n*R-t*I-r*x)*k,e[10]=(g*b-_*S+f*M)*k,e[11]=(h*S-d*b-p*M)*k,e[12]=(o*T-a*U-l*x)*k,e[13]=(t*U-n*T+s*x)*k,e[14]=(_*w-g*E-m*M)*k,e[15]=(d*E-h*w+u*M)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,p=r*d,g=r*h,_=a*d,m=a*h,f=o*h,M=l*c,w=l*d,S=l*h,E=n.x,b=n.y,A=n.z;return s[0]=(1-(_+f))*E,s[1]=(p+S)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(u+f))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+w)*A,s[9]=(m-M)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);const c=1/a,d=1/o,h=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===zn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===zn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};na.prototype.isMatrix4=!0;let yt=na;const zi=new N,En=new yt,Hh=new N(0,0,0),Gh=new N(1,1,1),li=new N,ar=new N,hn=new N,ac=new yt,oc=new Vn;class bn{constructor(e=0,t=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oc.setFromEuler(this),this.setFromQuaternion(oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vh=0;const lc=new N,ki=new Vn,qn=new yt,or=new N,Ms=new N,Wh=new N,Xh=new Vn,cc=new N(1,0,0),dc=new N(0,1,0),uc=new N(0,0,1),hc={type:"added"},qh={type:"removed"},Hi={type:"childadded",child:null},Aa={type:"childremoved",child:null};class Bt extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new N,t=new bn,n=new Vn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new qe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(dc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(dc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ms,or,this.up):qn.lookAt(or,Ms,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(qn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qh),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new N(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yh={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ra(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=fl(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ra(a,r,e+1/3),this.g=Ra(a,r,e),this.b=Ra(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return it.workingToColorSpace(Jt.copy(this),e),Math.round(je(Jt.r*255,0,255))*65536+Math.round(je(Jt.g*255,0,255))*256+Math.round(je(Jt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=an){it.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(lr);const n=Bs(ci.h,lr.h,t),s=Bs(ci.s,lr.s,t),r=Bs(ci.l,lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new We;We.NAMES=Ld;class gl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new gl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fc extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new N,Yn=new N,Pa=new N,$n=new N,Gi=new N,Vi=new N,pc=new N,Ia=new N,La=new N,Na=new N,Da=new Et,Ua=new Et,Fa=new Et;class yn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Yn.subVectors(n,t),Pa.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Yn),l=wn.dot(Pa),c=Yn.dot(Yn),d=Yn.dot(Pa),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Da.setScalar(0),Ua.setScalar(0),Fa.setScalar(0),Da.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Yn.subVectors(e,t),wn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),Ia.subVectors(e,n);const l=Gi.dot(Ia),c=Vi.dot(Ia);if(l<=0&&c<=0)return t.copy(n);La.subVectors(e,s);const d=Gi.dot(La),h=Vi.dot(La);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Gi,a);Na.subVectors(e,r);const p=Gi.dot(Na),g=Vi.dot(Na);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vi,o);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return pc.subVectors(r,s),o=(h-d)/(h-d+(p-g)),t.copy(s).addScaledVector(pc,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class er{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),dr.subVectors(this.max,Ss),Wi.subVectors(e.a,Ss),Xi.subVectors(e.b,Ss),qi.subVectors(e.c,Ss),di.subVectors(Xi,Wi),ui.subVectors(qi,Xi),_i.subVectors(Wi,qi);let t=[0,-di.z,di.y,0,-ui.z,ui.y,0,-_i.z,_i.y,di.z,0,-di.x,ui.z,0,-ui.x,_i.z,0,-_i.x,-di.y,di.x,0,-ui.y,ui.x,0,-_i.y,_i.x,0];return!Oa(t,Wi,Xi,qi,dr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,Wi,Xi,qi,dr))?!1:(ur.crossVectors(di,ui),t=[ur.x,ur.y,ur.z],Oa(t,Wi,Xi,qi,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new N,new N,new N,new N,new N,new N,new N,new N],An=new N,cr=new er,Wi=new N,Xi=new N,qi=new N,di=new N,ui=new N,_i=new N,Ss=new N,dr=new N,ur=new N,vi=new N;function Oa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),d=n.dot(vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Nt=new N,hr=new be;let $h=0;class mn extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rd,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Nd extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dd extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Kh=new er,ys=new N,Ba=new N;class aa{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Kh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Ba)),this.expandByPoint(ys.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Zh=0;const _n=new yt,za=new Bt,Yi=new N,fn=new er,bs=new er,Ht=new N;class Ct extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Dd:Nd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(fn.min,bs.min),fn.expandByPoint(Ht),Ht.addVectors(fn.max,bs.max),fn.expandByPoint(Ht)):(fn.expandByPoint(bs.min),fn.expandByPoint(bs.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ht.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Ht.add(Yi)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new N,l[x]=new N;const c=new N,d=new N,h=new N,u=new be,p=new be,g=new be,_=new N,m=new N;function f(x,T,R){c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,R),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(U),o[x].add(_),o[T].add(_),o[R].add(_),l[x].add(m),l[T].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,T=M.length;x<T;++x){const R=M[x],U=R.start,I=R.count;for(let z=U,L=U+I;z<L;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const w=new N,S=new N,E=new N,b=new N;function A(x){E.fromBufferAttribute(s,x),b.copy(E);const T=o[x];w.copy(T),w.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(b,T);const U=S.dot(l[x])<0?-1:1;a.setXYZW(x,w.x,w.y,w.z,U)}for(let x=0,T=M.length;x<T;++x){const R=M[x],U=R.start,I=R.count;for(let z=U,L=U+I;z<L;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,d=new N,h=new N;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new mn(u,d,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rd,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const sn=new N;class Jr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Jr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ka=new N,Qh=new N,jh=new qe;class Qn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ka.subVectors(n,t).cross(Qh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ka),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jh.getNormalMatrix(e),s=this.coplanarPoint(ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ef=0;class Di extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Fs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=xd,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Li extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Ts=new N,Ki=new N,Zi=new N,Ji=new be,Es=new be,Ud=new yt,fr=new N,ws=new N,pr=new N,mc=new be,Ha=new be,gc=new be;class fs extends Bt{constructor(e=new Li){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jh(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Jr(n,3,0,!1)),$i.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=$i,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;mr(fr.set(-.5,-.5,0),Zi,a,Ki,s,r),mr(ws.set(.5,-.5,0),Zi,a,Ki,s,r),mr(pr.set(.5,.5,0),Zi,a,Ki,s,r),mc.set(0,0),Ha.set(1,0),gc.set(1,1);let o=e.ray.intersectTriangle(fr,ws,pr,!1,Ts);if(o===null&&(mr(ws.set(-.5,.5,0),Zi,a,Ki,s,r),Ha.set(0,1),o=e.ray.intersectTriangle(fr,pr,ws,!1,Ts),o===null))return;const l=e.ray.origin.distanceTo(Ts);l<e.near||l>e.far||t.push({distance:l,point:Ts.clone(),uv:yn.getInterpolation(Ts,fr,ws,pr,mc,Ha,gc,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mr(i,e,t,n,s,r){Ji.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Ji.x-s*Ji.y,Es.y=s*Ji.x+r*Ji.y):Es.copy(Ji),i.copy(e),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(Ud)}const Zn=new N,Ga=new N,gr=new N,_r=new N;class _l{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ga.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Ga);const r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=_r.dot(this.direction),l=-_r.dot(gr),c=_r.lengthSq(),d=Math.abs(1-a*a);let h,u,p,g;if(d>0)if(h=a*l-o,u=a*o-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ga).addScaledVector(gr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,f=n.x-a.x,M=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(d);let A,x,T,R,U,I,z,L,k,K,W,ne;if(S>=E&&S>=b?(T=l,I=h,k=g,ne=f,l>=0?(A=c,x=d,R=u,U=p,z=_,L=m,K=M,W=w):(A=d,x=c,R=p,U=u,z=m,L=_,K=w,W=M)):E>=b?(T=c,I=u,k=_,ne=M,c>=0?(A=d,x=l,R=p,U=h,z=m,L=g,K=w,W=f):(A=l,x=d,R=h,U=p,z=g,L=m,K=f,W=w)):(T=d,I=p,k=m,ne=w,d>=0?(A=l,x=c,R=h,U=u,z=g,L=_,K=f,W=M):(A=c,x=l,R=u,U=h,z=_,L=g,K=M,W=f)),T===0)return null;const Y=A/T,ee=x/T,ie=1/T,Le=R-Y*I,Ce=U-ee*I,Ze=z-Y*k,Ye=L-ee*k,tt=K-Y*ne,$=W-ee*ne,J=tt*Ye-$*Ze,Z=Le*$-Ce*tt,oe=Ze*Ce-Ye*Le;if(s){if(J<0||Z<0||oe<0)return null}else if((J<0||Z<0||oe<0)&&(J>0||Z>0||oe>0))return null;const ae=J+Z+oe;if(ae===0)return null;const de=ie*(J*I+Z*k+oe*ne);return(ae>0?de<0:de>0)?null:this.at(de/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _c=new yt,xi=new _l,vr=new aa,vc=new N,xr=new N,Mr=new N,Sr=new N,Va=new N,yr=new N,xc=new N,br=new N;class At extends Bt{constructor(e=new Ct,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],h=r[l];d!==0&&(Va.fromBufferAttribute(h,e),a?yr.addScaledVector(Va,d):yr.addScaledVector(Va.sub(t),d))}t.add(yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(vr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(vr,vc)===null||xi.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),xi.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,E=w;S<E;S+=3){const b=o.getX(S),A=o.getX(S+1),x=o.getX(S+2);s=Tr(this,f,e,n,c,d,h,b,A,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Tr(this,a,e,n,c,d,h,M,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,E=w;S<E;S+=3){const b=S,A=S+1,x=S+2;s=Tr(this,f,e,n,c,d,h,b,A,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,w=m+1,S=m+2;s=Tr(this,a,e,n,c,d,h,M,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function tf(i,e,t,n,s,r,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ri,o),l===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(br);return c<t.near||c>t.far?null:{distance:c,point:br.clone(),object:i}}function Tr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,xr),i.getVertexPosition(l,Mr),i.getVertexPosition(c,Sr);const d=tf(i,e,t,n,xr,Mr,Sr,xc);if(d){const h=new N;yn.getBarycoord(xc,xr,Mr,Sr,h),s&&(d.uv=yn.getInterpolatedAttribute(s,o,l,c,h,new be)),r&&(d.uv1=yn.getInterpolatedAttribute(r,o,l,c,h,new be)),a&&(d.normal=yn.getInterpolatedAttribute(a,o,l,c,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};yn.getNormal(xr,Mr,Sr,u.normal),d.face=u,d.barycoord=h}return d}class nf extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,d=Yt,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mi=new aa,sf=new be(.5,.5),Er=new N;class vl{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],M=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-d,f-g,E-M).normalize(),s[1].setComponents(c+a,p+d,f+g,E+M).normalize(),s[2].setComponents(c+o,p+h,f+_,E+w).normalize(),s[3].setComponents(c-o,p-h,f-_,E-w).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,f-m,E-S).normalize();else if(s[4].setComponents(c-l,p-u,f-m,E-S).normalize(),t===zn)s[5].setComponents(c+l,p+u,f+m,E+S).normalize();else if(t===qs)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=sf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Er.x=s.normal.x>0?e.max.x:e.min.x,Er.y=s.normal.y>0?e.max.y:e.min.y,Er.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xl extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mc=new yt,Wo=new _l,wr=new aa,Ar=new N;class Fd extends Bt{constructor(e=new Ct,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;Mc.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Mc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){const m=c.getX(g);Ar.fromBufferAttribute(h,m),Sc(Ar,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Ar.fromBufferAttribute(h,g),Sc(Ar,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sc(i,e,t,n,s,r,a){const o=Wo.distanceSqToPoint(i);if(o<t){const l=new N;Wo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Od extends $t{constructor(e=[],t=Pi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rf extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $s extends $t{constructor(e,t,n=Wn,s,r,a,o=Yt,l=Yt,c,d=ii,h=1){if(d!==ii&&d!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class af extends $s{constructor(e,t=Wn,n=Pi,s,r,a=Yt,o=Yt,l,c=ii){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bd extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ui extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(h,2));function g(_,m,f,M,w,S,E,b,A,x,T){const R=S/A,U=E/x,I=S/2,z=E/2,L=b/2,k=A+1,K=x+1;let W=0,ne=0;const Y=new N;for(let ee=0;ee<K;ee++){const ie=ee*U-z;for(let Le=0;Le<k;Le++){const Ce=Le*R-I;Y[_]=Ce*M,Y[m]=ie*w,Y[f]=L,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[f]=b>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(Le/A),h.push(1-ee/x),W+=1}}for(let ee=0;ee<x;ee++)for(let ie=0;ie<A;ie++){const Le=u+ie+k*ee,Ce=u+ie+k*(ee+1),Ze=u+(ie+1)+k*(ee+1),Ye=u+(ie+1)+k*ee;l.push(Le,Ce,Ye),l.push(Ce,Ze,Ye),ne+=6}o.addGroup(p,ne,T),p+=ne,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qr extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,h=Math.PI/2*e,u=t,p=2*h+u,g=n*2+r,_=s+1,m=new N,f=new N;for(let M=0;M<=g;M++){let w=0,S=0,E=0,b=0;if(M<=n){const T=M/n,R=T*Math.PI/2;S=-d-e*Math.cos(R),E=e*Math.sin(R),b=-e*Math.cos(R),w=T*h}else if(M<=n+r){const T=(M-n)/r;S=-d+T*t,E=e,b=0,w=h+T*u}else{const T=(M-n-r)/n,R=T*Math.PI/2;S=d+e*Math.sin(R),E=e*Math.cos(R),b=e*Math.sin(R),w=h+u+T*h}const A=Math.max(0,Math.min(1,w/p));let x=0;M===0?x=.5/s:M===g&&(x=-.5/s);for(let T=0;T<=s;T++){const R=T/s,U=R*Math.PI*2,I=Math.sin(U),z=Math.cos(U);f.x=-E*z,f.y=S,f.z=E*I,o.push(f.x,f.y,f.z),m.set(-E*z,b,E*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+x,A)}if(M>0){const T=(M-1)*_;for(let R=0;R<s;R++){const U=T+R,I=T+R+1,z=M*_+R,L=M*_+R+1;a.push(U,I,z),a.push(I,L,z)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class oa extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new N,d=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function M(){const S=new N,E=new N;let b=0;const A=(t-e)/n;for(let x=0;x<=r;x++){const T=[],R=x/r,U=R*(t-e)+e;for(let I=0;I<=s;I++){const z=I/s,L=z*l+o,k=Math.sin(L),K=Math.cos(L);E.x=U*k,E.y=-R*n+m,E.z=U*K,h.push(E.x,E.y,E.z),S.set(k,A,K).normalize(),u.push(S.x,S.y,S.z),p.push(z,1-R),T.push(g++)}_.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){const R=_[T][x],U=_[T+1][x],I=_[T+1][x+1],z=_[T][x+1];(e>0||T!==0)&&(d.push(R,U,z),b+=3),(t>0||T!==r-1)&&(d.push(U,I,z),b+=3)}c.addGroup(f,b,0),f+=b}function w(S){const E=g,b=new be,A=new N;let x=0;const T=S===!0?e:t,R=S===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),g++;const U=g;for(let I=0;I<=s;I++){const L=I/s*l+o,k=Math.cos(L),K=Math.sin(L);A.x=T*K,A.y=m*R,A.z=T*k,h.push(A.x,A.y,A.z),u.push(0,R,0),b.x=k*.5+.5,b.y=K*.5*R+.5,p.push(b.x,b.y),g++}for(let I=0;I<s;I++){const z=E+I,L=U+I;S===!0?d.push(L,L+1,z):d.push(L+1,L,z),x+=3}c.addGroup(f,x,S===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rs extends ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class la extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new N,S=new N,E=new N;for(let b=0;b<t.length;b+=3)p(t[b+0],w),p(t[b+1],S),p(t[b+2],E),l(w,S,E,M)}function l(M,w,S,E){const b=E+1,A=[];for(let x=0;x<=b;x++){A[x]=[];const T=M.clone().lerp(S,x/b),R=w.clone().lerp(S,x/b),U=b-x;for(let I=0;I<=U;I++)I===0&&x===b?A[x][I]=T:A[x][I]=T.clone().lerp(R,I/U)}for(let x=0;x<b;x++)for(let T=0;T<2*(b-x)-1;T++){const R=Math.floor(T/2);T%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function c(M){const w=new N;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function d(){const M=new N;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];const S=m(M)/2/Math.PI+.5,E=f(M)/Math.PI+.5;a.push(S,1-E)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){const w=a[M+0],S=a[M+2],E=a[M+4],b=Math.max(w,S,E),A=Math.min(w,S,E);b>.9&&A<.1&&(w<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,w){const S=M*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function g(){const M=new N,w=new N,S=new N,E=new N,b=new be,A=new be,x=new be;for(let T=0,R=0;T<r.length;T+=9,R+=6){M.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),b.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),E.copy(M).add(w).add(S).divideScalar(3);const U=m(E);_(b,R+0,M,U),_(A,R+2,w,U),_(x,R+4,S,U)}}function _(M,w,S,E){E<0&&M.x===1&&(a[w]=M.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.vertices,e.indices,e.radius,e.detail)}}class Ml extends la{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ml(e.radius,e.detail)}}class Sl extends Ct{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],d=1/t,h=new N,u=new be,p=new N,g=new N,_=new N;let m=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=t;M++){const w=n+M*d*s,S=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*S,h.y=e[b].y,h.z=e[b].x*E,a.push(h.x,h.y,h.z),u.x=M/t,u.y=b/(e.length-1),o.push(u.x,u.y);const A=l[3*b+0]*S,x=l[3*b+1],T=l[3*b+0]*E;c.push(A,x,T)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){const S=w+M*e.length,E=S,b=S+e.length,A=S+e.length+1,x=S+1;r.push(E,b,x),r.push(A,x,b)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.points,e.segments,e.phiStart,e.phiLength)}}class as extends la{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new as(e.radius,e.detail)}}class Vt extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const M=f*u-a;for(let w=0;w<c;w++){const S=w*h-r;g.push(S,-M,0),_.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const w=M+c*f,S=M+c*(f+1),E=M+1+c*(f+1),b=M+1+c*f;p.push(w,S,b),p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ks extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/s,p=new N,g=new be;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,w=M,S=M+n+1,E=M+n+2,b=M+1;o.push(w,S,b),o.push(S,E,b)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xt extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new N,u=new N,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],w=f/n,S=a+w*o,E=e*Math.cos(S),b=Math.sqrt(e*e-E*E);let A=0;f===0&&a===0?A=.5/t:f===n&&l===Math.PI&&(A=-.5/t);for(let x=0;x<=t;x++){const T=x/t,R=s+T*r;h.x=-b*Math.cos(R),h.y=E,h.z=b*Math.sin(R),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(T+A,1-w),M.push(c++)}d.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const w=d[f][M+1],S=d[f][M],E=d[f+1][M],b=d[f+1][M+1];(f!==0||a>0)&&p.push(w,S,b),(f!==n-1||l<Math.PI)&&p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dt extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new N,p=new N,g=new N;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let f=0;f<=s;f++){const M=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(p,u).normalize(),d.push(g.x,g.y,g.z),h.push(f/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const f=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(f,M,S),l.push(M,w,S)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(yc(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=ps(i[t]);for(const s in n)e[s]=n[s]}return e}function yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Zs={clone:ps,merge:rn};var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kd extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tt extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class df extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class uf extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hf extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ff{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const pf=new ff;class yl{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}yl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qi=new WeakMap;class mf extends yl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Wa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Qi.get(a);h===void 0&&(h=[],Qi.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Ys("img");function l(){d(),t&&t(this);const h=Qi.get(this)||[];for(let u=0;u<h.length;u++){const p=h[u];p.onLoad&&p.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function c(h){d(),s&&s(h),Wa.remove(`image:${e}`);const u=Qi.get(this)||[];for(let p=0;p<u.length;p++){const g=u[p];g.onError&&g.onError(h)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wa.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class gf extends yl{constructor(e){super(e)}load(e,t,n,s){const r=new $t,a=new mf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class bl extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class _f extends bl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xa=new yt,Tc=new N,Ec=new N;class Hd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cr=new N,Rr=new Vn,Dn=new N;class Gd extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cr,Rr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Rr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cr,Rr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Rr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hi=new N,wc=new be,Ac=new be;class cn extends Gd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,wc,Ac),t.subVectors(Ac,wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vf extends Hd{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Cc extends bl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class xf extends Hd{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ls extends bl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Tl extends Gd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ji=-90,es=1;class Mf extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(ji,es,e,t);s.layers=this.layers,this.add(s);const r=new cn(ji,es,e,t);r.layers=this.layers,this.add(r);const a=new cn(ji,es,e,t);a.layers=this.layers,this.add(a);const o=new cn(ji,es,e,t);o.layers=this.layers,this.add(o);const l=new cn(ji,es,e,t);l.layers=this.layers,this.add(l);const c=new cn(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sf extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class yf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function bf(){this._document.hidden===!1&&this.reset()}const Rc=new yt;class Tf{constructor(e,t,n=0,s=1/0){this.ray=new _l(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,n=[]){return Xo(e,this,n,t),n.sort(Pc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xo(e[s],this,n,t);return n.sort(Pc),n}}function Pc(i,e){return i.distance-e.distance}function Xo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Xo(r[a],e,t,!0)}}const Ol=class Ol{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ol.prototype.isMatrix2=!0;let Ic=Ol;function Lc(i,e,t,n){const s=Ef(n);switch(t){case wd:return i*e;case Cd:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Ad:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case _o:case vo:case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case qr:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ko:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yr:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ef(i){switch(i){case pn:case yd:return{byteLength:1,components:1};case Ws:case bd:case un:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Wn:case rl:case Bn:return{byteLength:4,components:1};case Td:case Ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,e0=`#define TOON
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
}`,t0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,a0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Af,alphahash_pars_fragment:Cf,alphamap_fragment:Rf,alphamap_pars_fragment:Pf,alphatest_fragment:If,alphatest_pars_fragment:Lf,aomap_fragment:Nf,aomap_pars_fragment:Df,batching_pars_vertex:Uf,batching_vertex:Ff,begin_vertex:Of,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:Yf,color_pars_vertex:$f,color_vertex:Kf,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:jf,displacementmap_vertex:ep,emissivemap_fragment:tp,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:xp,envmap_vertex:cp,fog_vertex:dp,fog_pars_vertex:up,fog_fragment:hp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ep,lights_fragment_begin:wp,lights_fragment_maps:Ap,lights_fragment_end:Cp,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Np,map_fragment:Dp,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:zp,morphinstance_vertex:kp,morphcolor_vertex:Hp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:$p,normal_vertex:Kp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:em,opaque_fragment:tm,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:am,roughnessmap_fragment:om,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:dm,shadowmap_vertex:um,shadowmask_pars_fragment:hm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:xm,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:ym,uv_pars_fragment:bm,uv_pars_vertex:Tm,uv_vertex:Em,worldpos_vertex:wm,background_vert:Am,background_frag:Cm,backgroundCube_vert:Rm,backgroundCube_frag:Pm,cube_vert:Im,cube_frag:Lm,depth_vert:Nm,depth_frag:Dm,distance_vert:Um,distance_frag:Fm,equirect_vert:Om,equirect_frag:Bm,linedashed_vert:zm,linedashed_frag:km,meshbasic_vert:Hm,meshbasic_frag:Gm,meshlambert_vert:Vm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:$m,meshphong_vert:Km,meshphong_frag:Zm,meshphysical_vert:Jm,meshphysical_frag:Qm,meshtoon_vert:jm,meshtoon_frag:e0,points_vert:t0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:a0},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},On={basic:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:rn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:rn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:rn([_e.points,_e.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:rn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:rn([_e.common,_e.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:rn([_e.sprite,_e.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:rn([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:rn([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};On.physical={uniforms:rn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Pr={r:0,b:0,g:0},o0=new yt,Wd=new qe;Wd.set(-1,0,0,0,1,0,0,0,1);function l0(i,e,t,n,s,r){const a=new We(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const S=M.backgroundBlurriness>0;w=e.get(w,S)}return w}function g(M){let w=!1;const S=p(M);S===null?m(a,o):S&&S.isColor&&(m(S,1),w=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,w){const S=p(w);S&&(S.isCubeTexture||S.mapping===ra)?(c===void 0&&(c=new At(new Ui(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ps(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=it.getTransfer(S.colorSpace)!==ut,(d!==S||h!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,h=S.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new At(new Vt(2,2),new tn({name:"BackgroundMaterial",uniforms:ps(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(Pr,zd(i)),t.buffers.color.setClear(Pr.r,Pr.g,Pr.b,w,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:f}}function c0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(U,I,z,L,k){let K=!1;const W=h(U,L,z,I);r!==W&&(r=W,c(r.object)),K=p(U,L,z,k),K&&g(U,L,z,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(U,I,z,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function h(U,I,z,L){const k=L.wireframe===!0;let K=n[I.id];K===void 0&&(K={},n[I.id]=K);const W=U.isInstancedMesh===!0?U.id:0;let ne=K[W];ne===void 0&&(ne={},K[W]=ne);let Y=ne[z.id];Y===void 0&&(Y={},ne[z.id]=Y);let ee=Y[k];return ee===void 0&&(ee=u(l()),Y[k]=ee),ee}function u(U){const I=[],z=[],L=[];for(let k=0;k<t;k++)I[k]=0,z[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:L,object:U,attributes:{},index:null}}function p(U,I,z,L){const k=r.attributes,K=I.attributes;let W=0;const ne=z.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const ie=k[Y];let Le=K[Y];if(Le===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Le=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Le=U.instanceColor)),ie===void 0||ie.attribute!==Le||Le&&ie.data!==Le.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function g(U,I,z,L){const k={},K=I.attributes;let W=0;const ne=z.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let ie=K[Y];ie===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor));const Le={};Le.attribute=ie,ie&&ie.data&&(Le.data=ie.data),k[Y]=Le,W++}r.attributes=k,r.attributesNum=W,r.index=L}function _(){const U=r.newAttributes;for(let I=0,z=U.length;I<z;I++)U[I]=0}function m(U){f(U,0)}function f(U,I){const z=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;z[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),k[U]!==I&&(i.vertexAttribDivisor(U,I),k[U]=I)}function M(){const U=r.newAttributes,I=r.enabledAttributes;for(let z=0,L=I.length;z<L;z++)I[z]!==U[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function w(U,I,z,L,k,K,W){W===!0?i.vertexAttribIPointer(U,I,z,k,K):i.vertexAttribPointer(U,I,z,L,k,K)}function S(U,I,z,L){_();const k=L.attributes,K=z.getAttributes(),W=I.defaultAttributeValues;for(const ne in K){const Y=K[ne];if(Y.location>=0){let ee=k[ne];if(ee===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const ie=ee.normalized,Le=ee.itemSize,Ce=e.get(ee);if(Ce===void 0)continue;const Ze=Ce.buffer,Ye=Ce.type,tt=Ce.bytesPerElement,$=Ye===i.INT||Ye===i.UNSIGNED_INT||ee.gpuType===rl;if(ee.isInterleavedBufferAttribute){const J=ee.data,Z=J.stride,oe=ee.offset;if(J.isInstancedInterleavedBuffer){for(let ae=0;ae<Y.locationSize;ae++)f(Y.location+ae,J.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<Y.locationSize;ae++)m(Y.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ae=0;ae<Y.locationSize;ae++)w(Y.location+ae,Le/Y.locationSize,Ye,ie,Z*tt,(oe+Le/Y.locationSize*ae)*tt,$)}else{if(ee.isInstancedBufferAttribute){for(let J=0;J<Y.locationSize;J++)f(Y.location+J,ee.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let J=0;J<Y.locationSize;J++)m(Y.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let J=0;J<Y.locationSize;J++)w(Y.location+J,Le/Y.locationSize,Ye,ie,Le*tt,Le/Y.locationSize*J*tt,$)}}else if(W!==void 0){const ie=W[ne];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Y.location,ie);break;case 3:i.vertexAttrib3fv(Y.location,ie);break;case 4:i.vertexAttrib4fv(Y.location,ie);break;default:i.vertexAttrib1fv(Y.location,ie)}}}}M()}function E(){T();for(const U in n){const I=n[U];for(const z in I){const L=I[z];for(const k in L){const K=L[k];for(const W in K)d(K[W].object),delete K[W];delete L[k]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const I=n[U.id];for(const z in I){const L=I[z];for(const k in L){const K=L[k];for(const W in K)d(K[W].object),delete K[W];delete L[k]}}delete n[U.id]}function A(U){for(const I in n){const z=n[I];for(const L in z){const k=z[L];if(k[U.id]===void 0)continue;const K=k[U.id];for(const W in K)d(K[W].object),delete K[W];delete k[U.id]}}}function x(U){for(const I in n){const z=n[I],L=U.isInstancedMesh===!0?U.id:0,k=z[L];if(k!==void 0){for(const K in k){const W=k[K];for(const ne in W)d(W[ne].object),delete W[ne];delete k[K]}delete z[L],Object.keys(z).length===0&&delete n[I]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function d0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==pn&&A!==Bn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Xe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:b}}function h0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Qn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,w=M*4;let S=f.clippingState||null;l.value=S,S=d(g,u,w,p);for(let E=0;E!==w;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,S=p;w!==_;++w,S+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const os=4,f0=6,p0=20,m0=256,As=new Tl,Nc=new We;let qa=null,Ya=0,$a=0,Ka=!1;const g0=new N,Si=new N;class qo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=g0}=r;qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Ya,$a),this._renderer.xr.enabled=Ka,e.scissorTest=!1,ts(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:un,format:Rn,colorSpace:$r,depthBuffer:!1},s=Dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_0(r)),this._blurMaterial=x0(r,e,t),this._ggxMaterial=v0(r,e,t)}return s}_compileMaterial(e){const t=new At(new Ct,e);this._renderer.compile(t,As)}_sceneToCubeUV(e,t,n,s,r){const l=new cn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Nc),h.toneMapping=Gn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new Ui,new Wt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let f=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,f=!0):(m.color.copy(Nc),f=!0);for(let w=0;w<6;w++){const S=w%3;S===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[w],r.y,r.z)):S===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[w]));const E=this._cubeSize;ts(s,S*E,w>2?E:0,E,E),h.setRenderTarget(s),f&&h.render(_,l),h.render(e,l)}h.toneMapping=p,h.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Pi||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ts(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,As)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,p=h*u,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-os?n-g+os:0),f=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ts(r,m,f,3*_,2*_),s.setRenderTarget(r),s.render(o,As),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ts(e,m,f,3*_,2*_),s.setRenderTarget(e),s.render(o,As)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const d=this._sizeLods[s],h=3*d*(s>this._lodMax-os?s-this._lodMax+os:0),u=4*(this._cubeSize-d);ts(t,h,u,3*d,2*d),a.setRenderTarget(t),a.render(l,As)}}function _0(i){const e=[],t=[];let n=i;const s=i-os+1+f0;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,p=3,g=new Float32Array(p*u*h),_=new Float32Array(p*u*h);for(let f=0;f<h;f++){const M=f%3*2/3-1,w=f>2?0:-1,S=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];g.set(S,p*u*f);for(let E=0;E<u;E++){const b=d[E*2]*2-1,A=d[E*2+1]*2-1;f===0?Si.set(1,A,b):f===1?Si.set(-b,1,-A):f===2?Si.set(-b,A,1):f===3?Si.set(-1,A,-b):f===4?Si.set(-b,-1,A):Si.set(b,A,-1),Si.toArray(_,(f*u+E)*p)}}const m=new Ct;m.setAttribute("position",new mn(g,p)),m.setAttribute("outputDirection",new mn(_,p)),t.push(new At(m,null)),n>os&&n--}return{lodMeshes:t,sizeLods:e}}function Dc(i,e,t){const n=new on(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ts(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function v0(i,e,t){return new tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:m0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ca(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function x0(i,e,t){return new tn({name:"SphericalGaussianBlur",defines:{SAMPLES:p0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ca(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Uc(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ca(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Fc(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ca(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Xd extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Od(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Hn});r.uniforms.tEquirect.value=t;const a=new At(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=en),new Mf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function M0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){const p=u.mapping;if(p===va||p===xa)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Xd(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const p=u.mapping,g=p===va||p===xa,_=p===Pi||p===us;if(g||_){let m=t.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new qo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new qo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===va?u.mapping=Pi:p===xa&&(u.mapping=us),u}function l(u){let p=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){const p=u.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function S0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function y0(i,e,t,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(p!==null){const M=p.array;_=p.version;for(let w=0,S=M.length;w<S;w+=3){const E=M[w+0],b=M[w+1],A=M[w+2];u.push(E,b,b,A,A,E)}}else{const M=g.array;_=g.version;for(let w=0,S=M.length/3-1;w<S;w+=3){const E=w+0,b=w+1,A=w+2;u.push(E,b,b,A,A,E)}}const m=new(g.count>=65535?Dd:Nd)(u,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function d(h){const u=r.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function b0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),t.update(u,n,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function T0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,e,t){const n=new WeakMap,s=new Et;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*E*4*h),A=new Id(b,S,E,h);A.type=Bn,A.needsUpdate=!0;const x=w*4;for(let R=0;R<h;R++){const U=m[R],I=f[R],z=M[R],L=S*E*4*R;for(let k=0;k<U.count;k++){const K=k*x;p===!0&&(s.fromBufferAttribute(U,k),b[L+K+0]=s.x,b[L+K+1]=s.y,b[L+K+2]=s.z,b[L+K+3]=0),g===!0&&(s.fromBufferAttribute(I,k),b[L+K+4]=s.x,b[L+K+5]=s.y,b[L+K+6]=s.z,b[L+K+7]=0),_===!0&&(s.fromBufferAttribute(z,k),b[L+K+8]=s.x,b[L+K+9]=s.y,b[L+K+10]=s.z,b[L+K+11]=z.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new be(S,E)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function w0(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const A0={[jo]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[il]:"AGX_TONE_MAPPING",[sl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function C0(i,e,t,n,s,r){const a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Ct;c.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new st([0,2,0,0,2,0],2));const d=new kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new At(c,d),u=new Tl(-1,1,1,-1,0,1);let p=null,g=null,_=!1,m,f=null,M=[],w=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let b=0;b<M.length;b++){const A=M[b];A.setSize&&A.setSize(S,E)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;const E=a.width,b=a.height;M.length>0&&o===null&&(o=new on(E,b,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new on(E,b,{type:un,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const x=M[A];x.setSize&&x.setSize(E,b)}},this.begin=function(S,E){if(_||S.toneMapping===Gn&&M.length===0)return!1;if(f=E,E!==null){const b=E.width,A=E.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return w===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Gn,!0},this.hasRenderPass=function(){return w},this.end=function(S,E){S.toneMapping=m,_=!0;let b=a,A=o;for(let x=0;x<M.length;x++){const T=M[x];T.enabled!==!1&&(T.render(S,A,b,E),T.needsSwap!==!1&&(b=A,A=A===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},it.getTransfer(p)===ut&&(d.defines.SRGB_TRANSFER="");const x=A0[g];x&&(d.defines[x]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(f),S.render(h,u),f=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const qd=new $t,Yo=new $s(1,1),Yd=new Id,$d=new kh,Kd=new Od,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Hc=new Float32Array(4);function vs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Oc[s];if(r===void 0&&(r=new Float32Array(s),Oc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function L0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function N0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),kt(t,n)}}function D0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),kt(t,n)}}function U0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),kt(t,n)}}function F0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function k0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function W0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yo.compareFunction=t.isReversedDepthBuffer()?hl:ul,r=Yo):r=qd,t.setTexture2D(e||r,s)}function X0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$d,s)}function q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kd,s)}function Y0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yd,s)}function $0(i){switch(i){case 5126:return R0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return N0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return H0;case 36295:return G0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function K0(i,e){i.uniform1fv(this.addr,e)}function Z0(i,e){const t=vs(e,this.size,2);i.uniform2fv(this.addr,t)}function J0(i,e){const t=vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Q0(i,e){const t=vs(e,this.size,4);i.uniform4fv(this.addr,t)}function j0(i,e){const t=vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){const t=vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){const t=vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function ag(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function dg(i,e,t){const n=this.cache,s=e.length,r=da(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo:a=qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ug(i,e,t){const n=this.cache,s=e.length,r=da(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$d,r[a])}function hg(i,e,t){const n=this.cache,s=e.length,r=da(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Kd,r[a])}function fg(i,e,t){const n=this.cache,s=e.length,r=da(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yd,r[a])}function pg(i){switch(i){case 5126:return K0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return j0;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return fg}}class mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$0(t.type)}}class gg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}}class _g{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function Gc(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){const n=i.name,s=n.length;for(Za.lastIndex=0;;){const r=Za.exec(n),a=Za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(t,c===void 0?new mg(o,i,e):new gg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new _g(o),Gc(t,h)),t=h}}}class Gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Vc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const xg=37297;let Mg=0;function Sg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Wc=new qe;function yg(i){it._getMatrix(Wc,it.workingColorSpace,i);const e=`mat3( ${Wc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sg(i.getShaderSource(e),o)}else return r}function bg(i,e){const t=yg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Tg={[jo]:"Linear",[el]:"Reinhard",[tl]:"Cineon",[sa]:"ACESFilmic",[il]:"AgX",[sl]:"Neutral",[nl]:"Custom"};function Eg(i,e){const t=Tg[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new N;function wg(){it.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Cg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ns(i){return i!==""}function qc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(Pg,Lg)}const Ig=new Map;function Lg(i,e){let t=Qe[e];if(t===void 0){const n=Ig.get(e);if(n!==void 0)t=Qe[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return $o(t)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace(Ng,Dg)}function Dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ug={[Or]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Fg(i){return Ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Og={[Pi]:"ENVMAP_TYPE_CUBE",[us]:"ENVMAP_TYPE_CUBE",[ra]:"ENVMAP_TYPE_CUBE_UV"};function Bg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Og[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const zg={[us]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hg={[Md]:"ENVMAP_BLENDING_MULTIPLY",[ih]:"ENVMAP_BLENDING_MIX",[sh]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[i.combine]||"ENVMAP_BLENDING_NONE"}function Vg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Fg(t),c=Bg(t),d=kg(t),h=Gg(t),u=Vg(t),p=Ag(t),g=Cg(r),_=s.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),f.length>0&&(f+=`
`)):(m=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),f=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,bg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=$o(a),a=qc(a,t),a=Yc(a,t),o=$o(o),o=qc(o,t),o=Yc(o,t),a=$c(a),o=$c(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=M+m+a,S=M+f+o,E=Vc(s,s.VERTEX_SHADER,w),b=Vc(s,s.FRAGMENT_SHADER,S);s.attachShader(_,E),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(U){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(b)||"",k=I.trim(),K=z.trim(),W=L.trim();let ne=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{const ee=Xc(s,E,"vertex"),ie=Xc(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+ee+`
`+ie)}else k!==""?Xe("WebGLProgram: Program Info Log:",k):(K===""||W==="")&&(Y=!1);Y&&(U.diagnostics={runnable:ne,programLog:k,vertexShader:{log:K,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(E),s.deleteShader(b),x=new Gr(s,_),T=Rg(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,xg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Yg(e),t.set(e,n)),n}}class Yg{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}}function $g(i){return i===Ii||i===qr||i===Yr}function Kg(i,e,t,n,s,r){const a=new ml,o=new qg,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,T,R,U,I,z){const L=U.fog,k=I.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ne=e.get(x.envMap||K,W),Y=ne&&ne.mapping===ra?ne.image.height:null,ee=p[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Le=ie!==void 0?ie.length:0;let Ce=0;k.morphAttributes.position!==void 0&&(Ce=1),k.morphAttributes.normal!==void 0&&(Ce=2),k.morphAttributes.color!==void 0&&(Ce=3);let Ze,Ye,tt,$;if(ee){const vt=On[ee];Ze=vt.vertexShader,Ye=vt.fragmentShader}else{Ze=x.vertexShader,Ye=x.fragmentShader;const vt=o.getVertexShaderStage(x),ct=o.getFragmentShaderStage(x);o.update(x,vt,ct),tt=vt.id,$=ct.id}const J=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),oe=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,de=!!x.map,ze=!!x.matcap,Ae=!!ne,Re=!!x.aoMap,ke=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,xe=!!x.displacementMap,Ke=!!x.emissiveMap,Ge=!!x.metalnessMap,pt=!!x.roughnessMap,D=x.anisotropy>0,Ut=x.clearcoat>0,lt=x.dispersion>0,C=x.retroreflectivity>0,v=x.iridescence>0,B=x.sheen>0,X=x.transmission>0,Q=D&&!!x.anisotropyMap,ce=Ut&&!!x.clearcoatMap,ue=Ut&&!!x.clearcoatNormalMap,j=Ut&&!!x.clearcoatRoughnessMap,se=v&&!!x.iridescenceMap,he=v&&!!x.iridescenceThicknessMap,Fe=B&&!!x.sheenColorMap,ge=B&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Oe=!!x.specularColorMap,He=!!x.specularIntensityMap,$e=X&&!!x.transmissionMap,O=X&&!!x.thicknessMap,pe=!!x.gradientMap,te=!!x.alphaMap,me=x.alphaTest>0,ye=!!x.alphaHash,re=!!x.extensions;let Be=Gn;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Be=i.toneMapping);const Ne={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ze,fragmentShader:Ye,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:oe,instancingColor:oe&&I.instanceColor!==null,instancingMorph:oe&&I.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:de,matcap:ze,envMap:Ae,envMapMode:Ae&&ne.mapping,envMapCubeUVHeight:Y,aoMap:Re,lightMap:ke,bumpMap:Ue,normalMap:Se,displacementMap:xe,emissiveMap:Ke,normalMapObjectSpace:Se&&x.normalMapType===oh,normalMapTangentSpace:Se&&x.normalMapType===Vo,packedNormalMap:Se&&x.normalMapType===Vo&&$g(x.normalMap.format),metalnessMap:Ge,roughnessMap:pt,anisotropy:D,anisotropyMap:Q,clearcoat:Ut,clearcoatMap:ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:j,dispersion:lt,retroreflection:C,iridescence:v,iridescenceMap:se,iridescenceThicknessMap:he,sheen:B,sheenColorMap:Fe,sheenRoughnessMap:ge,specularMap:fe,specularColorMap:Oe,specularIntensityMap:He,transmission:X,transmissionMap:$e,thicknessMap:O,gradientMap:pe,opaque:x.transparent===!1&&x.blending===Fs&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:me,alphaHash:ye,combine:x.combine,mapUv:de&&g(x.map.channel),aoMapUv:Re&&g(x.aoMap.channel),lightMapUv:ke&&g(x.lightMap.channel),bumpMapUv:Ue&&g(x.bumpMap.channel),normalMapUv:Se&&g(x.normalMap.channel),displacementMapUv:xe&&g(x.displacementMap.channel),emissiveMapUv:Ke&&g(x.emissiveMap.channel),metalnessMapUv:Ge&&g(x.metalnessMap.channel),roughnessMapUv:pt&&g(x.roughnessMap.channel),anisotropyMapUv:Q&&g(x.anisotropyMap.channel),clearcoatMapUv:ce&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(x.sheenRoughnessMap.channel),specularMapUv:fe&&g(x.specularMap.channel),specularColorMapUv:Oe&&g(x.specularColorMap.channel),specularIntensityMapUv:He&&g(x.specularIntensityMap.channel),transmissionMapUv:$e&&g(x.transmissionMap.channel),thicknessMapUv:O&&g(x.thicknessMap.channel),alphaMapUv:te&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||D),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(de||te),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:de&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Ke&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function m(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)T.push(R),T.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(f(T,x),M(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function f(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function M(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){const T=p[x.type];let R;if(T){const U=On[T];R=Zs.clone(U.uniforms)}else R=x.uniforms;return R}function S(x,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new Wg(i,T,x,s),c.push(R),d.set(T,R)),R}function E(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:w,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:A}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,m,f){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},i[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=f),e++,M}function l(u,p,g,_,m,f,M){M.reversedDepth===!0&&(m=-m);const w=o(u,p,g,_,m,f);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(u,p,g,_,m,f){const M=o(u,p,g,_,m,f);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function d(u,p){t.length>1&&t.sort(u||Jg),n.length>1&&n.sort(p||Zc),s.length>1&&s.sort(p||Zc)}function h(){for(let u=e,p=i.length;u<p;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function Qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Jc,i.set(n,[a])):s>=r.length?(a=new Jc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new We};break;case"SpotLight":t={position:new N,direction:new N,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function e_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){const e=new jg,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new yt,a=new yt;function o(c){let d=0,h=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,w=0,S=0,E=0,b=0,A=0,x=0,T=0,R=0;c.sort(n_);for(let I=0,z=c.length;I<z;I++){const L=c[I],k=L.color,K=L.intensity,W=L.distance;let ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=k.r*K,h+=k.g*K,u+=k.b*K;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],K);R++}else if(L.isSunLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=ne;const Le=ee.getViewportCount();for(let Ce=0;Ce<Le;Ce++)n.sunShadowMatrix[_+Ce]=ee.getMatrix(Ce),n.sunShadowCascade[_+Ce]=ee._cascadeData[Ce];_+=Le,g++}n.sun[p]=Y,p++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=L.shadow.matrix,E++}n.directional[m]=Y,m++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(K),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[M]=Y;const ee=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,ee.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[M]=ee.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=ne,A++}M++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(k).multiplyScalar(K),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Y,w++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const ee=L.shadow,ie=t.get(L);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,n.pointShadow[f]=ie,n.pointShadowMap[f]=ne,n.pointShadowMatrix[f]=L.shadow.matrix,b++}n.point[f]=Y,f++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(K),Y.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[S]=Y,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==M||U.rectAreaLength!==w||U.hemiLength!==S||U.numSunShadows!==g||U.numDirectionalShadows!==E||U.numPointShadows!==b||U.numSpotShadows!==A||U.numSpotMaps!==x||U.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=f,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,U.sunLength=p,U.directionalLength=m,U.pointLength=f,U.spotLength=M,U.rectAreaLength=w,U.hemiLength=S,U.numSunShadows=g,U.numDirectionalShadows=E,U.numPointShadows=b,U.numSpotShadows=A,U.numSpotMaps=x,U.numLightProbes=R,n.version=t_++)}function l(c,d){let h=0,u=0,p=0,g=0,_=0,m=0;const f=d.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const S=c[M];if(S.isSunLight){const E=n.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),h++}else if(S.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(S.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Qc(i){const e=new i_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function d(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function s_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Qc(i),e.set(s,[o])):r>=a.length?(o=new Qc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],l_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],jc=new yt,Cs=new N,Ja=new N;function c_(i,e,t){let n=new vl;const s=new be,r=new be,a=new Et,o=new uf,l=new hf,c={},d=t.maxTextureSize,h={[Ri]:dn,[dn]:Ri,[jt]:jt},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let f=this.type;this.render=function(b,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===_d&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);const T=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Hn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=f!==this.type;z&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=b.length;L<k;L++){const K=b[L],W=K.shadow;if(W===void 0){Xe("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||z===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Is){if(K.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new on(s.x,s.y,{format:Ii,type:un,minFilter:en,magFilter:en,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new $s(s.x,s.y,Bn),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=ii,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt}else K.isPointLight?(W.map=new Xd(s.x),W.map.depthTexture=new af(s.x,Wn)):(W.map=new on(s.x,s.y),W.map.depthTexture=new $s(s.x,s.y,Wn)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=ii,this.type===Or?(W.map.depthTexture.compareFunction=Y?hl:ul,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,x);for(let ie=0;ie<ee;ie++){const Le=W.getCamera(ie);if(K.isPointLight){const Ce=W.camera,Ze=W.matrix,Ye=K.distance||Ce.far;Ye!==Ce.far&&(Ce.far=Ye,Ce.updateProjectionMatrix()),Cs.setFromMatrixPosition(K.matrixWorld),Ce.position.copy(Cs),Ja.copy(Ce.position),Ja.add(o_[ie]),Ce.up.copy(l_[ie]),Ce.lookAt(Ja),Ce.updateMatrixWorld(),Ze.makeTranslation(-Cs.x,-Cs.y,-Cs.z),jc.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),W._frustum.setFromProjectionMatrix(jc,Ce.coordinateSystem,Ce.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(W.map),i.clear());const Ce=W.getViewport(ie);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),I.viewport(a)}n=W.getFrustum(ie),S(A,x,Le,K,this.type)}W.isPointLightShadow!==!0&&this.type===Is&&M(W,x),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,R,U)};function M(b,A){const x=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(s.x,s.y,{format:Ii,type:un}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,x,u,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,x,p,_,null)}function w(b,A,x,T){let R=null;const U=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=R.uuid,z=A.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let k=L[z];k===void 0&&(k=R.clone(),L[z]=k,A.addEventListener("dispose",E)),R=k}if(R.visible=A.visible,R.wireframe=A.wireframe,T===Is?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:h[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=x}return R}function S(b,A,x,T,R){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Is)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const z=e.update(b),L=b.material;if(Array.isArray(L)){const k=z.groups;for(let K=0,W=k.length;K<W;K++){const ne=k[K],Y=L[ne.materialIndex];if(Y&&Y.visible){const ee=w(b,Y,T,R);b.onBeforeShadow(i,b,A,x,z,ee,ne),i.renderBufferDirect(x,null,z,ee,b,ne),b.onAfterShadow(i,b,A,x,z,ee,ne)}}}else if(L.visible){const k=w(b,L,T,R);b.onBeforeShadow(i,b,A,x,z,k,null),i.renderBufferDirect(x,null,z,k,b,null),b.onAfterShadow(i,b,A,x,z,k,null)}}const I=b.children;for(let z=0,L=I.length;z<L;z++)S(I[z],A,x,T,R)}function E(b){b.target.removeEventListener("dispose",E);for(const x in c){const T=c[x],R=b.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function d_(i,e){function t(){let O=!1;const pe=new Et;let te=null;const me=new Et(0,0,0,0);return{setMask:function(ye){te!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){O=ye},setClear:function(ye,re,Be,Ne,vt){vt===!0&&(ye*=Ne,re*=Ne,Be*=Ne),pe.set(ye,re,Be,Ne),me.equals(pe)===!1&&(i.clearColor(ye,re,Be,Ne),me.copy(pe))},reset:function(){O=!1,te=null,me.set(-1,0,0,0)}}}function n(){let O=!1,pe=!1,te=null,me=null,ye=null;return{setReversed:function(re){if(pe!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),pe=re;const Ne=ye;ye=null,this.setClear(Ne)}},getReversed:function(){return pe},setTest:function(re){re?J(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(re){te!==re&&!O&&(i.depthMask(re),te=re)},setFunc:function(re){if(pe&&(re=vh[re]),me!==re){switch(re){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=re}},setLocked:function(re){O=re},setClear:function(re){ye!==re&&(ye=re,pe&&(re=1-re),i.clearDepth(re))},reset:function(){O=!1,te=null,me=null,ye=null,pe=!1}}}function s(){let O=!1,pe=null,te=null,me=null,ye=null,re=null,Be=null,Ne=null,vt=null;return{setTest:function(ct){O||(ct?J(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ct){pe!==ct&&!O&&(i.stencilMask(ct),pe=ct)},setFunc:function(ct,Tn,Ln){(te!==ct||me!==Tn||ye!==Ln)&&(i.stencilFunc(ct,Tn,Ln),te=ct,me=Tn,ye=Ln)},setOp:function(ct,Tn,Ln){(re!==ct||Be!==Tn||Ne!==Ln)&&(i.stencilOp(ct,Tn,Ln),re=ct,Be=Tn,Ne=Ln)},setLocked:function(ct){O=ct},setClear:function(ct){vt!==ct&&(i.clearStencil(ct),vt=ct)},reset:function(){O=!1,pe=null,te=null,me=null,ye=null,re=null,Be=null,Ne=null,vt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u={},p=new WeakMap,g=[],_=null,m=!1,f=null,M=null,w=null,S=null,E=null,b=null,A=null,x=new We(0,0,0),T=0,R=!1,U=null,I=null,z=null,L=null,k=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ne>=2);let ee=null,ie={};const Le=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Ze=new Et().fromArray(Le),Ye=new Et().fromArray(Ce);function tt(O,pe,te,me){const ye=new Uint8Array(4),re=i.createTexture();i.bindTexture(O,re),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<te;Be++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(pe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return re}const $={};$[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Gs),Ue(!1),Se(Jl),J(i.CULL_FACE),Re(Hn);function J(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Z(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function oe(O,pe){return u[O]!==pe?(i.bindFramebuffer(O,pe),u[O]=pe,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ae(O,pe){let te=g,me=!1;if(O){te=p.get(pe),te===void 0&&(te=[],p.set(pe,te));const ye=O.textures;if(te.length!==ye.length||te[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Be=ye.length;re<Be;re++)te[re]=i.COLOR_ATTACHMENT0+re;te.length=ye.length,me=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,me=!0);me&&i.drawBuffers(te)}function de(O){return _!==O?(i.useProgram(O),_=O,!0):!1}const ze={[ss]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};ze[Gu]=i.MIN,ze[Vu]=i.MAX;const Ae={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[vd]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[xd]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(O,pe,te,me,ye,re,Be,Ne,vt,ct){if(O===Hn){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==zu){if(O!==f||ct!==R){if((M!==ss||E!==ss)&&(i.blendEquation(i.FUNC_ADD),M=ss,E=ss),ct)switch(O){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qt:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",O);break}else switch(O){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",O);break}w=null,S=null,b=null,A=null,x.set(0,0,0),T=0,f=O,R=ct}return}ye=ye||pe,re=re||te,Be=Be||me,(pe!==M||ye!==E)&&(i.blendEquationSeparate(ze[pe],ze[ye]),M=pe,E=ye),(te!==w||me!==S||re!==b||Be!==A)&&(i.blendFuncSeparate(Ae[te],Ae[me],Ae[re],Ae[Be]),w=te,S=me,b=re,A=Be),(Ne.equals(x)===!1||vt!==T)&&(i.blendColor(Ne.r,Ne.g,Ne.b,vt),x.copy(Ne),T=vt),f=O,R=!1}function ke(O,pe){O.side===jt?Z(i.CULL_FACE):J(i.CULL_FACE);let te=O.side===dn;pe&&(te=!te),Ue(te),O.blending===Fs&&O.transparent===!1?Re(Hn):Re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const me=O.stencilWrite;o.setTest(me),me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function Se(O){O!==Ou?(J(i.CULL_FACE),O!==I&&(O===Jl?i.cullFace(i.BACK):O===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),I=O}function xe(O){O!==z&&(W&&i.lineWidth(O),z=O)}function Ke(O,pe,te){O?(J(i.POLYGON_OFFSET_FILL),(L!==pe||k!==te)&&(L=pe,k=te,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,te))):Z(i.POLYGON_OFFSET_FILL)}function Ge(O){O?J(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function pt(O){O===void 0&&(O=i.TEXTURE0+K-1),ee!==O&&(i.activeTexture(O),ee=O)}function D(O,pe,te){te===void 0&&(ee===null?te=i.TEXTURE0+K-1:te=ee);let me=ie[te];me===void 0&&(me={type:void 0,texture:void 0},ie[te]=me),(me.type!==O||me.texture!==pe)&&(ee!==te&&(i.activeTexture(te),ee=te),i.bindTexture(O,pe||$[O]),me.type=O,me.texture=pe)}function Ut(){const O=ie[ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function v(){try{i.texSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function B(){try{i.texSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ce(){try{i.texStorage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function ue(){try{i.texStorage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function j(){try{i.texImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function se(){try{i.texImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function he(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function Fe(O,pe){h[O]!==pe&&(i.pixelStorei(O,pe),h[O]=pe)}function ge(O){Ze.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ze.copy(O))}function fe(O){Ye.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Ye.copy(O))}function Oe(O,pe){let te=c.get(pe);te===void 0&&(te=new WeakMap,c.set(pe,te));let me=te.get(O);me===void 0&&(me=i.getUniformBlockIndex(pe,O.name),te.set(O,me))}function He(O,pe){const me=c.get(pe).get(O);l.get(pe)!==me&&(i.uniformBlockBinding(pe,me,O.__bindingPointIndex),l.set(pe,me))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},ee=null,ie={},u={},p=new WeakMap,g=[],_=null,m=!1,f=null,M=null,w=null,S=null,E=null,b=null,A=null,x=new We(0,0,0),T=0,R=!1,U=null,I=null,z=null,L=null,k=null,Ze.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Z,bindFramebuffer:oe,drawBuffers:ae,useProgram:de,setBlending:Re,setMaterial:ke,setFlipSided:Ue,setCullFace:Se,setLineWidth:xe,setPolygonOffset:Ke,setScissorTest:Ge,activeTexture:pt,bindTexture:D,unbindTexture:Ut,compressedTexImage2D:lt,compressedTexImage3D:C,texImage2D:j,texImage3D:se,pixelStorei:Fe,getParameter:he,updateUBOMapping:Oe,uniformBlockBinding:He,texStorage2D:ce,texStorage3D:ue,texSubImage2D:v,texSubImage3D:B,compressedTexSubImage2D:X,compressedTexSubImage3D:Q,scissor:ge,viewport:fe,reset:$e}}function u_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,h=new Set;let u;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return g?new OffscreenCanvas(C,v):Ys("canvas")}function m(C,v,B){let X=1;const Q=lt(C);if((Q.width>B||Q.height>B)&&(X=B/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ce=Math.floor(X*Q.width),ue=Math.floor(X*Q.height);u===void 0&&(u=_(ce,ue));const j=v?_(ce,ue):u;return j.width=ce,j.height=ue,j.getContext("2d").drawImage(C,0,0,ce,ue),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+ue+")."),j}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function f(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,v,B,X,Q,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;X&&(ue=e.get("EXT_texture_norm16"),ue||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8),B===i.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),B===i.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),v===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8),B===i.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),B===i.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),B===i.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){const se=ce?Kr:it.getTransfer(Q);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=se===ut?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),B===i.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function E(C,v){let B;return C?v===null||v===Wn||v===Xs?B=i.DEPTH24_STENCIL8:v===Bn?B=i.DEPTH32F_STENCIL8:v===Ws&&(B=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===Xs?B=i.DEPTH_COMPONENT24:v===Bn?B=i.DEPTH_COMPONENT32F:v===Ws&&(B=i.DEPTH_COMPONENT16),B}function b(C,v){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yt&&C.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){const v=C.target;v.removeEventListener("dispose",A),T(v),v.isVideoTexture&&d.delete(v),v.isHTMLTexture&&h.delete(v)}function x(C){const v=C.target;v.removeEventListener("dispose",x),U(v)}function T(C){const v=n.get(C);if(v.__webglInit===void 0)return;const B=C.source,X=p.get(B);if(X){const Q=X[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(C),Object.keys(X).length===0&&p.delete(B)}n.remove(C)}function R(C){const v=n.get(C);i.deleteTexture(v.__webglTexture);const B=C.source,X=p.get(B);delete X[v.__cacheKey],a.memory.textures--}function U(C){const v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let Q=0;Q<v.__webglFramebuffer[X].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[X][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)i.deleteFramebuffer(v.__webglFramebuffer[X]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=C.textures;for(let X=0,Q=B.length;X<Q;X++){const ce=n.get(B[X]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(B[X])}n.remove(C)}let I=0;function z(){I=0}function L(){return I}function k(C){I=C}function K(){const C=I;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function W(C){const v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function ne(C,v){const B=n.get(C);if(C.isVideoTexture&&D(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const X=C.image;if(X===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,C,v);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Y(C,v){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Z(B,C,v);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function ee(C,v){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Z(B,C,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function ie(C,v){const B=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&B.__version!==C.version){oe(B,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}const Le={[Vs]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Ce={[Yt]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ze={[ch]:i.NEVER,[ph]:i.ALWAYS,[dh]:i.LESS,[ul]:i.LEQUAL,[uh]:i.EQUAL,[hl]:i.GEQUAL,[hh]:i.GREATER,[fh]:i.NOTEQUAL};function Ye(C,v){if(v.type===Bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===Ma||v.magFilter===rr||v.magFilter===bi||v.minFilter===en||v.minFilter===Ma||v.minFilter===rr||v.minFilter===bi)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yt||v.minFilter!==rr&&v.minFilter!==bi||v.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function tt(C,v){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));const X=v.source;let Q=p.get(X);Q===void 0&&(Q={},p.set(X,Q));const ce=W(v);if(ce!==C.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ce].usedTimes++;const ue=Q[C.__cacheKey];ue!==void 0&&(Q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&R(v)),C.__cacheKey=ce,C.__webglTexture=Q[ce].texture}return B}function $(C,v,B){return Math.floor(Math.floor(C/B)/v)}function J(C,v,B,X){const ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,X,v.data);else{ce.sort((Fe,ge)=>Fe.start-ge.start);let ue=0;for(let Fe=1;Fe<ce.length;Fe++){const ge=ce[ue],fe=ce[Fe],Oe=ge.start+ge.count,He=$(fe.start,v.width,4),$e=$(ge.start,v.width,4);fe.start<=Oe+1&&He===$e&&$(fe.start+fe.count-1,v.width,4)===He?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++ue,ce[ue]=fe)}ce.length=ue+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Fe=0,ge=ce.length;Fe<ge;Fe++){const fe=ce[Fe],Oe=Math.floor(fe.start/4),He=Math.ceil(fe.count/4),$e=Oe%v.width,O=Math.floor(Oe/v.width),pe=He,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,$e,O,pe,te,B,X,v.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Z(C,v,B){let X=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=i.TEXTURE_3D);const Q=tt(C,v),ce=v.source;t.bindTexture(X,C.__webglTexture,i.TEXTURE0+B);const ue=n.get(ce);if(ce.version!==ue.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const te=it.getPrimaries(it.workingColorSpace),me=v.colorSpace===pi?null:it.getPrimaries(v.colorSpace),ye=v.colorSpace===pi||te===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let se=m(v.image,!1,s.maxTextureSize);se=Ut(v,se);const he=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type);let ge=S(v.internalFormat,he,Fe,v.normalized,v.colorSpace,v.isVideoTexture);Ye(X,v);let fe;const Oe=v.mipmaps,He=v.isVideoTexture!==!0,$e=ue.__version===void 0||Q===!0,O=ce.dataReady,pe=b(v,se);if(v.isDepthTexture)ge=E(v.format===Ti,v.type),$e&&(He?t.texStorage2D(i.TEXTURE_2D,1,ge,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ge,se.width,se.height,0,he,Fe,null));else if(v.isDataTexture)if(Oe.length>0){He&&$e&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Oe[0].width,Oe[0].height);for(let te=0,me=Oe.length;te<me;te++)fe=Oe[te],He?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,he,Fe,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,he,Fe,fe.data);v.generateMipmaps=!1}else He?($e&&t.texStorage2D(i.TEXTURE_2D,pe,ge,se.width,se.height),O&&J(v,se,he,Fe)):t.texImage2D(i.TEXTURE_2D,0,ge,se.width,se.height,0,he,Fe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){He&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,Oe[0].width,Oe[0].height,se.depth);for(let te=0,me=Oe.length;te<me;te++)if(fe=Oe[te],v.format!==Rn)if(he!==null)if(He){if(O)if(v.layerUpdates.size>0){const ye=Lc(fe.width,fe.height,v.format,v.type);for(const re of v.layerUpdates){const Be=fe.data.subarray(re*ye/fe.data.BYTES_PER_ELEMENT,(re+1)*ye/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,re,fe.width,fe.height,1,he,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,he,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,se.depth,0,fe.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,he,Fe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,se.depth,0,he,Fe,fe.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{He&&$e&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Oe[0].width,Oe[0].height);for(let te=0,me=Oe.length;te<me;te++)fe=Oe[te],v.format!==Rn?he!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,fe.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,he,Fe,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,he,Fe,fe.data)}else if(v.isDataArrayTexture)if(He){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,se.width,se.height,se.depth),O)if(v.layerUpdates.size>0){const te=Lc(se.width,se.height,v.format,v.type);for(const me of v.layerUpdates){const ye=se.data.subarray(me*te/se.data.BYTES_PER_ELEMENT,(me+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,se.width,se.height,1,he,Fe,ye)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,he,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,se.width,se.height,se.depth,0,he,Fe,se.data);else if(v.isData3DTexture)He?($e&&t.texStorage3D(i.TEXTURE_3D,pe,ge,se.width,se.height,se.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,he,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,ge,se.width,se.height,se.depth,0,he,Fe,se.data);else if(v.isFramebufferTexture){if($e)if(He)t.texStorage2D(i.TEXTURE_2D,pe,ge,se.width,se.height);else{let te=se.width,me=se.height;for(let ye=0;ye<pe;ye++)t.texImage2D(i.TEXTURE_2D,ye,ge,te,me,0,he,Fe,null),te>>=1,me>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),se.parentNode!==te){te.appendChild(se),h.add(v),te.onpaint=me=>{const ye=me.changedElements;for(const re of h)ye.includes(re.image)&&(re.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{const ye=i.RGBA,re=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,re,Be,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(He&&$e){const te=lt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,pe,ge,te.width,te.height)}for(let te=0,me=Oe.length;te<me;te++)fe=Oe[te],He?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he,Fe,fe):t.texImage2D(i.TEXTURE_2D,te,ge,he,Fe,fe);v.generateMipmaps=!1}else if(He){if($e){const te=lt(se);t.texStorage2D(i.TEXTURE_2D,pe,ge,te.width,te.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,ge,he,Fe,se);f(v)&&M(X),ue.__version=ce.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function oe(C,v,B){if(v.image.length!==6)return;const X=tt(C,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const ce=n.get(Q);if(Q.version!==ce.__version||X===!0){t.activeTexture(i.TEXTURE0+B);const ue=it.getPrimaries(it.workingColorSpace),j=v.colorSpace===pi?null:it.getPrimaries(v.colorSpace),se=v.colorSpace===pi||ue===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const he=v.isCompressedTexture||v.image[0].isCompressedTexture,Fe=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!he&&!Fe?ge[re]=m(v.image[re],!0,s.maxCubemapSize):ge[re]=Fe?v.image[re].image:v.image[re],ge[re]=Ut(v,ge[re]);const fe=ge[0],Oe=r.convert(v.format,v.colorSpace),He=r.convert(v.type),$e=S(v.internalFormat,Oe,He,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,pe=ce.__version===void 0||X===!0,te=Q.dataReady;let me=b(v,fe);Ye(i.TEXTURE_CUBE_MAP,v);let ye;if(he){O&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,$e,fe.width,fe.height);for(let re=0;re<6;re++){ye=ge[re].mipmaps;for(let Be=0;Be<ye.length;Be++){const Ne=ye[Be];v.format!==Rn?Oe!==null?O?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,Ne.width,Ne.height,Oe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,$e,Ne.width,Ne.height,0,Ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,Ne.width,Ne.height,Oe,He,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,$e,Ne.width,Ne.height,0,Oe,He,Ne.data)}}}else{if(ye=v.mipmaps,O&&pe){ye.length>0&&me++;const re=lt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,$e,re.width,re.height)}for(let re=0;re<6;re++)if(Fe){O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,Oe,He,ge[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,$e,ge[re].width,ge[re].height,0,Oe,He,ge[re].data);for(let Be=0;Be<ye.length;Be++){const vt=ye[Be].image[re].image;O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,vt.width,vt.height,Oe,He,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,$e,vt.width,vt.height,0,Oe,He,vt.data)}}else{O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Oe,He,ge[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,$e,Oe,He,ge[re]);for(let Be=0;Be<ye.length;Be++){const Ne=ye[Be];O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Oe,He,Ne.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,$e,Oe,He,Ne.image[re])}}}f(v)&&M(i.TEXTURE_CUBE_MAP),ce.__version=Q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ae(C,v,B,X,Q,ce){const ue=r.convert(B.format,B.colorSpace),j=r.convert(B.type),se=S(B.internalFormat,ue,j,B.normalized,B.colorSpace),he=n.get(v),Fe=n.get(B);if(Fe.__renderTarget=v,!he.__hasExternalTextures){const ge=Math.max(1,v.width>>ce),fe=Math.max(1,v.height>>ce);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,se,ge,fe,v.depth,0,ue,j,null):t.texImage2D(Q,ce,se,ge,fe,0,ue,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Q,Fe.__webglTexture,0,Ge(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Q,Fe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){const X=v.depthTexture,Q=X&&X.isDepthTexture?X.type:null,ce=E(v.stencilBuffer,Q),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(v),ce,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(v),ce,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ce,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{const X=v.textures;for(let Q=0;Q<X.length;Q++){const ce=X[Q],ue=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),se=S(ce.internalFormat,ue,j,ce.normalized,ce.colorSpace);pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(v),se,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(C,v,B){const X=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v.depthTexture);const he=r.convert(v.depthTexture.format),Fe=r.convert(v.depthTexture.type);let ge;v.depthTexture.format===ii?ge=i.DEPTH_COMPONENT24:v.depthTexture.format===Ti&&(ge=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ge,v.width,v.height,0,he,Fe,null)}}else ne(v.depthTexture,0);const ce=Q.__webglTexture,ue=Ge(v),j=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,se=v.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ii)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,ce,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,se,j,ce,0);else if(v.depthTexture.format===Ti)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,ce,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,se,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(C){const v=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){const X=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=X}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let X=0;X<6;X++)ze(v.__webglFramebuffer[X],C,X);else{const X=C.texture.mipmaps;X&&X.length>0?ze(v.__webglFramebuffer[0],C,0):ze(v.__webglFramebuffer,C,0)}else if(B){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=i.createRenderbuffer(),de(v.__webglDepthbuffer[X],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}}else{const X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),de(v.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,v,B){const X=n.get(C);v!==void 0&&ae(X.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ae(C)}function ke(C){const v=C.texture,B=n.get(C),X=n.get(v);C.addEventListener("dispose",x);const Q=C.textures,ce=C.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=v.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let se=0;se<v.mipmaps.length;se++)B.__webglFramebuffer[j][se]=i.createFramebuffer()}else B.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)B.__webglFramebuffer[j]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ue)for(let j=0,se=Q.length;j<se;j++){const he=n.get(Q[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){const se=Q[j];B.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);const he=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),ge=S(se.internalFormat,he,Fe,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),fe=Ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ge,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,B.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),de(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)ae(B.__webglFramebuffer[j][se],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,se);else ae(B.__webglFramebuffer[j],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);f(v)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let j=0,se=Q.length;j<se;j++){const he=Q[j],Fe=n.get(he);let ge=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Fe.__webglTexture),Ye(ge,he),ae(B.__webglFramebuffer,C,he,i.COLOR_ATTACHMENT0+j,ge,0),f(he)&&M(ge)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,X.__webglTexture),Ye(j,v),v.mipmaps&&v.mipmaps.length>0)for(let se=0;se<v.mipmaps.length;se++)ae(B.__webglFramebuffer[se],C,v,i.COLOR_ATTACHMENT0,j,se);else ae(B.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,j,0);f(v)&&M(j),t.unbindTexture()}C.depthBuffer&&Ae(C)}function Ue(C){const v=C.textures;for(let B=0,X=v.length;B<X;B++){const Q=v[B];if(f(Q)){const ce=w(C),ue=n.get(Q).__webglTexture;t.bindTexture(ce,ue),M(ce),t.unbindTexture()}}}const Se=[],xe=[];function Ke(C){if(C.samples>0){if(pt(C)===!1){const v=C.textures,B=C.width,X=C.height;let Q=i.COLOR_BUFFER_BIT;const ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),j=v.length>1;if(j)for(let he=0;he<v.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const se=C.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let he=0;he<v.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);const Fe=n.get(v[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,B,X,0,0,B,X,Q,i.NEAREST),l===!0&&(Se.length=0,xe.length=0,Se.push(i.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Se.push(ce),xe.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<v.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);const Fe=n.get(v[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ge(C){return Math.min(s.maxSamples,C.samples)}function pt(C){const v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(C){const v=a.render.frame;d.get(C)!==v&&(d.set(C,v),C.update())}function Ut(C,v){const B=C.colorSpace,X=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==$r&&B!==pi&&(it.getTransfer(B)===ut?(X!==Rn||Q!==pn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",B)),v}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=ne,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=ie,this.rebindTextures=Re,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=pt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function h_(i,e){function t(n,s=pi){let r;const a=it.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yd)return i.BYTE;if(n===bd)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===wd)return i.ALPHA;if(n===Ad)return i.RGB;if(n===Rn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Cd)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Br||n===zr||n===kr||n===Hr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===vo||n===xo||n===Mo||n===So||n===qr||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===vo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===No||n===Do||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Ho||n===Yr||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`;class m_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g_ extends Ni{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new m_,f={},M=t.getContextAttributes();let w=null,S=null;const E=[],b=[],A=new be;let x=null,T=null;const R=new cn;R.viewport=new Et;const U=new cn;U.viewport=new Et;const I=[R,U],z=new Sf;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=E[$];return J===void 0&&(J=new Ca,E[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=E[$];return J===void 0&&(J=new Ca,E[$]=J),J.getGripSpace()},this.getHand=function($){let J=E[$];return J===void 0&&(J=new Ca,E[$]=J),J.getHandSpace()};function K($){const J=b.indexOf($.inputSource);if(J===-1)return;const Z=E[J];Z!==void 0&&(Z.update($.inputSource,$.frame,c||a),Z.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let $=0;$<E.length;$++){const J=b[$];J!==null&&(b[$]=null,E[$].disconnect(J))}L=null,k=null,m.reset();for(const $ in f)delete f[$];if(e.setRenderTarget(w),p=null,u=null,h=null,s=null,S=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),T!==null){const $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,oe=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=M.stencil?Ti:ii,oe=M.stencil?Xs:Wn);const de={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new on(u.textureWidth,u.textureHeight,{format:Rn,type:pn,depthTexture:new $s(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new on(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne($){for(let J=0;J<$.removed.length;J++){const Z=$.removed[J],oe=b.indexOf(Z);oe>=0&&(b[oe]=null,E[oe].disconnect(Z))}for(let J=0;J<$.added.length;J++){const Z=$.added[J];let oe=b.indexOf(Z);if(oe===-1){for(let de=0;de<E.length;de++)if(de>=b.length){b.push(Z),oe=de;break}else if(b[de]===null){b[de]=Z,oe=de;break}if(oe===-1)break}const ae=E[oe];ae&&ae.connect(Z)}}const Y=new N,ee=new N;function ie($,J,Z){Y.setFromMatrixPosition(J.matrixWorld),ee.setFromMatrixPosition(Z.matrixWorld);const oe=Y.distanceTo(ee),ae=J.projectionMatrix.elements,de=Z.projectionMatrix.elements,ze=ae[14]/(ae[10]-1),Ae=ae[14]/(ae[10]+1),Re=(ae[9]+1)/ae[5],ke=(ae[9]-1)/ae[5],Ue=(ae[8]-1)/ae[0],Se=(de[8]+1)/de[0],xe=ze*Ue,Ke=ze*Se,Ge=oe/(-Ue+Se),pt=Ge*-Ue;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pt),$.translateZ(Ge),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ae[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const D=ze+Ge,Ut=Ae+Ge,lt=xe-pt,C=Ke+(oe-pt),v=Re*Ae/Ut*D,B=ke*Ae/Ut*D;$.projectionMatrix.makePerspective(lt,C,v,B,D,Ut),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Le($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let J=$.near,Z=$.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),z.near=U.near=R.near=J,z.far=U.far=R.far=Z,(L!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,k=z.far),z.layers.mask=$.layers.mask|6,R.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;const oe=$.parent,ae=z.cameras;Le(z,oe);for(let de=0;de<ae.length;de++)Le(ae[de],oe);ae.length===2?ie(z,R,U):z.projectionMatrix.copy(R.projectionMatrix),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),Ce($,z,oe)};function Ce($,J,Z){Z===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(Z.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=hs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function($){return f[$]};let Ze=null;function Ye($,J){if(d=J.getViewerPose(c||a),g=J,d!==null){const Z=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let oe=!1;Z.length!==z.cameras.length&&(z.cameras.length=0,oe=!0);for(let Ae=0;Ae<Z.length;Ae++){const Re=Z[Ae];let ke=null;if(p!==null)ke=p.getViewport(Re);else{const Se=h.getViewSubImage(u,Re);ke=Se.viewport,Ae===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let Ue=I[Ae];Ue===void 0&&(Ue=new cn,Ue.layers.enable(Ae),Ue.viewport=new Et,I[Ae]=Ue),Ue.matrix.fromArray(Re.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Re.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ke.x,ke.y,ke.width,ke.height),Ae===0&&(z.matrix.copy(Ue.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),oe===!0&&z.cameras.push(Ue)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ae=h.getDepthInformation(Z[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ae=0;Ae<Z.length;Ae++){const Re=Z[Ae].camera;if(Re){let ke=f[Re];ke||(ke=new Bd,f[Re]=ke);const Ue=h.getCameraImage(Re);ke.sourceTexture=Ue}}}}for(let Z=0;Z<E.length;Z++){const oe=b[Z],ae=E[Z];oe!==null&&ae!==void 0&&ae.update(oe,J,c||a)}Ze&&Ze($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const tt=new Vd;tt.setAnimationLoop(Ye),this.setAnimationLoop=function($){Ze=$},this.dispose=function(){}}}const __=new yt,Zd=new qe;Zd.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,w,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===dn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===dn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),w=M.envMap,S=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){const b=E.program;n.uniformBlockBinding(S,b)}function c(S,E){let b=s[S.id];b===void 0&&(m(S),b=d(S),s[S.id]=b,S.addEventListener("dispose",M));const A=E.program;n.updateUBOMapping(S,A);const x=e.render.frame;r[S.id]!==x&&(u(S),r[S.id]=x)}function d(S){const E=h();S.__bindingPointIndex=E;const b=i.createBuffer(),A=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const E=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,T=b.length;x<T;x++){const R=b[x];if(Array.isArray(R))for(let U=0,I=R.length;U<I;U++)p(R[U],x,U,A);else p(R,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,E,b,A){if(_(S,E,b,A)===!0){const x=S.__offset,T=S.value;if(Array.isArray(T)){let R=0;for(let U=0;U<T.length;U++){const I=T[U],z=f(I);g(I,S.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function g(S,E,b){typeof S=="number"||typeof S=="boolean"?E[0]=S:S.isMatrix3?(E[0]=S.elements[0],E[1]=S.elements[1],E[2]=S.elements[2],E[3]=0,E[4]=S.elements[3],E[5]=S.elements[4],E[6]=S.elements[5],E[7]=0,E[8]=S.elements[6],E[9]=S.elements[7],E[10]=S.elements[8],E[11]=0):ArrayBuffer.isView(S)?E.set(new S.constructor(S.buffer,S.byteOffset,E.length)):S.toArray(E,b)}function _(S,E,b,A){const x=S.value,T=E+"_"+b;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{const R=A[T];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(S){const E=S.uniforms;let b=0;const A=16;for(let T=0,R=E.length;T<R;T++){const U=Array.isArray(E[T])?E[T]:[E[T]];for(let I=0,z=U.length;I<z;I++){const L=U[I],k=Array.isArray(L.value)?L.value:[L.value];for(let K=0,W=k.length;K<W;K++){const ne=k[K],Y=f(ne),ee=b%A,ie=ee%Y.boundary,Le=ee+ie;b+=ie,Le!==0&&A-Le<Y.storage&&(b+=A-Le),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=Y.storage}}}const x=b%A;return x>0&&(b+=A-x),S.__size=b,S.__cache={},this}function f(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),E}function M(S){const E=S.target;E.removeEventListener("dispose",M);const b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function w(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}const M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function S_(){return Un===null&&(Un=new nf(M_,16,16,Ii,un),Un.name="DFG_LUT",Un.minFilter=en,Un.magFilter=en,Un.wrapS=jn,Un.wrapT=jn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class y_{constructor(e={}){const{canvas:t=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=p,m=new Set([dl,cl,ll]),f=new Set([pn,Wn,Ws,Xs,al,ol]),M=new Uint32Array(4),w=new Int32Array(4),S=new N;let E=null,b=null;const A=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,I=null,z=null,L=null,k=null;this._outputColorSpace=an;let K=0,W=0,ne=null,Y=-1,ee=null;const ie=new Et,Le=new Et;let Ce=null;const Ze=new We(0);let Ye=0,tt=t.width,$=t.height,J=1,Z=null,oe=null;const ae=new Et(0,0,tt,$),de=new Et(0,0,tt,$);let ze=!1;const Ae=new vl;let Re=!1,ke=!1;const Ue=new yt,Se=new N,xe=new Et,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function pt(){return ne===null?J:1}let D=n;function Ut(y,F){return t.getContext(y,F)}let lt,C,v,B,X,Q,ce,ue,j,se,he,Fe,ge,fe,Oe,He,$e,O,pe,te,me,ye,re;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qo}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Tn,!1),D===null){const F="webgl2";if(D=Ut(F,y),D===null)throw Ut(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(y){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Tn,!1),rt("WebGLRenderer: "+y.message),y}function Be(){lt=new S0(D),lt.init(),me=new h_(D,lt),C=new u0(D,lt,e,me),v=new d_(D,lt),C.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),z=D.createFramebuffer(),L=D.createFramebuffer(),k=D.createFramebuffer(),B=new T0(D),X=new Zg,Q=new u_(D,lt,v,X,C,me,B),ce=new M0(R),ue=new wf(D),ye=new c0(D,ue),j=new y0(D,ue,B,ye),se=new w0(D,j,ue,ye,B),O=new E0(D,C,Q),Oe=new h0(X),he=new Kg(R,ce,lt,C,ye,Oe),Fe=new v_(R,X),ge=new Qg,fe=new s_(lt),$e=new l0(R,ce,v,se,g,l),He=new c_(R,se,C),re=new x_(D,B,C,v),pe=new d0(D,lt,B),te=new b0(D,lt,B),B.programs=he.programs,R.capabilities=C,R.extensions=lt,R.properties=X,R.renderLists=ge,R.shadowMap=He,R.state=v,R.info=B}_!==pn&&(T=new C0(_,t.width,t.height,o,s,r));const Ne=new g_(R,D);this.xr=Ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize(tt,$,!1))},this.getSize=function(y){return y.set(tt,$)},this.setSize=function(y,F,q=!0){if(Ne.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=y,$=F,t.width=Math.floor(y*J),t.height=Math.floor(F*J),q===!0&&(t.style.width=y+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(tt*J,$*J).floor()},this.setDrawingBufferSize=function(y,F,q){tt=y,$=F,J=q,t.width=Math.floor(y*q),t.height=Math.floor(F*q),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===pn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ie)},this.getViewport=function(y){return y.copy(ae)},this.setViewport=function(y,F,q,G){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,F,q,G),v.viewport(ie.copy(ae).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(de)},this.setScissor=function(y,F,q,G){y.isVector4?de.set(y.x,y.y,y.z,y.w):de.set(y,F,q,G),v.scissor(Le.copy(de).multiplyScalar(J).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){v.setScissorTest(ze=y)},this.setOpaqueSort=function(y){Z=y},this.setTransparentSort=function(y){oe=y},this.getClearColor=function(y){return y.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,q=!0){let G=0;if(y){let V=!1;if(ne!==null){const Me=ne.texture.format;V=m.has(Me)}if(V){const Me=ne.texture.type,Ee=f.has(Me),ve=$e.getClearColor(),Pe=$e.getClearAlpha(),De=ve.r,Je=ve.g,et=ve.b;Ee?(M[0]=De,M[1]=Je,M[2]=et,M[3]=Pe,D.clearBufferuiv(D.COLOR,0,M)):(w[0]=De,w[1]=Je,w[2]=et,w[3]=Pe,D.clearBufferiv(D.COLOR,0,w))}else G|=D.COLOR_BUFFER_BIT}F&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),I=y},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Tn,!1),$e.dispose(),ge.dispose(),fe.dispose(),X.dispose(),ce.dispose(),se.dispose(),ye.dispose(),re.dispose(),he.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",zl),Ne.removeEventListener("sessionend",kl),gi.stop()};function vt(y){y.preventDefault(),Zr("WebGLRenderer: Context Lost."),U=!0}function ct(){Zr("WebGLRenderer: Context Restored."),U=!1;const y=B.autoReset,F=He.enabled,q=He.autoUpdate,G=He.needsUpdate,V=He.type;Be(),B.autoReset=y,He.enabled=F,He.autoUpdate=q,He.needsUpdate=G,He.type=V}function Tn(y){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ln(y){const F=y.target;F.removeEventListener("dispose",Ln),lu(F)}function lu(y){cu(y),X.remove(y)}function cu(y){const F=X.get(y).programs;F!==void 0&&(F.forEach(function(q){he.releaseProgram(q)}),y.isShaderMaterial&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,q,G,V,Me){F===null&&(F=Ke);const Ee=V.isMesh&&V.matrixWorld.determinantAffine()<0,ve=hu(y,F,q,G,V);v.setMaterial(G,Ee);let Pe=q.index,De=1;if(G.wireframe===!0){if(Pe=j.getWireframeAttribute(q),Pe===void 0)return;De=2}const Je=q.drawRange,et=q.attributes.position;let Ie=Je.start*De,dt=(Je.start+Je.count)*De;Me!==null&&(Ie=Math.max(Ie,Me.start*De),dt=Math.min(dt,(Me.start+Me.count)*De)),Pe!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,Pe.count)):et!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,et.count));const Lt=dt-Ie;if(Lt<0||Lt===1/0)return;ye.setup(V,G,ve,q,Pe);let St,_t=pe;if(Pe!==null&&(St=ue.get(Pe),_t=te,_t.setIndex(St)),V.isMesh)G.wireframe===!0?(v.setLineWidth(G.wireframeLinewidth*pt()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(V.isLine){let Kt=G.linewidth;Kt===void 0&&(Kt=1),v.setLineWidth(Kt*pt()),V.isLineSegments?_t.setMode(D.LINES):V.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else V.isPoints?_t.setMode(D.POINTS):V.isSprite&&_t.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))_t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Kt=V._multiDrawStarts,Te=V._multiDrawCounts,nn=V._multiDrawCount,at=Pe?ue.get(Pe).bytesPerElement:1,gn=X.get(G).currentProgram.getUniforms();for(let Nn=0;Nn<nn;Nn++)gn.setValue(D,"_gl_DrawID",Nn),_t.render(Kt[Nn]/at,Te[Nn])}else if(V.isInstancedMesh)_t.renderInstances(Ie,Lt,V.count);else if(q.isInstancedBufferGeometry){const Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Kt);_t.renderInstances(Ie,Lt,Te)}else _t.render(Ie,Lt)};function Bl(y,F,q,G){I!==null&&y.isNodeMaterial&&I.setObject(G,y),Re===!0&&Oe.setState(y,q,!1),y.transparent===!0&&y.side===jt&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,nr(y,F,G),y.side=Ri,y.needsUpdate=!0,nr(y,F,G),y.side=jt):nr(y,F,G)}this.compile=function(y,F,q=null){q===null&&(q=y),I!==null&&I.renderStart(y,F,q),b=fe.get(q),b.init(F),x.push(b),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),y!==q&&y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),ke=this.localClippingEnabled,Re=Oe.init(this.clippingPlanes,ke),Re===!0&&Oe.setGlobalState(this.clippingPlanes,F),I!==null&&He.render(b.state.shadowsArray,q,F);const G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Ee=0;Ee<Me.length;Ee++){const ve=Me[Ee];Bl(ve,q,F,V),G.add(ve)}else Bl(Me,q,F,V),G.add(Me)}),b=x.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(y,F,q=null){const G=this.compile(y,F,q);return new Promise(V=>{function Me(){if(G.forEach(function(Ee){const Pe=X.get(Ee).currentProgram;(Pe===void 0||Pe.isReady())&&G.delete(Ee)}),G.size===0){V(y);return}setTimeout(Me,10)}lt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ga=null;function du(y){ga&&ga(y)}function zl(){gi.stop()}function kl(){gi.start()}const gi=new Vd;gi.setAnimationLoop(du),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(y){ga=y,Ne.setAnimationLoop(y),y===null?gi.stop():gi.start()},Ne.addEventListener("sessionstart",zl),Ne.addEventListener("sessionend",kl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(y,F);const q=Ne.enabled===!0&&Ne.isPresenting===!0,G=T!==null&&(ne===null||q)&&T.begin(R,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(F),F=Ne.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,F,ne),b=fe.get(y,x.length),b.init(F),b.state.textureUnits=Q.getTextureUnits(),x.push(b),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ae.setFromProjectionMatrix(Ue,zn,F.reversedDepth),ke=this.localClippingEnabled,Re=Oe.init(this.clippingPlanes,ke),E=ge.get(y,A.length),E.init(),A.push(E),Ne.enabled===!0&&Ne.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&_a(Ee,F,-1/0,R.sortObjects)}_a(y,F,0,R.sortObjects),E.finish(),I!==null&&I.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Z,oe),Ge=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ge&&$e.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Re===!0&&Oe.beginShadows();const V=b.state.shadowsArray;if(He.render(V,y,F),Re===!0&&Oe.endShadows(),(G&&T.hasRenderPass())===!1){const Ee=E.opaque,ve=E.transmissive;if(b.setupLights(),F.isArrayCamera){const Pe=F.cameras;if(ve.length>0)for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De];Gl(Ee,ve,y,et)}Ge&&$e.render(y);for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De];Hl(E,y,et,et.viewport)}}else ve.length>0&&Gl(Ee,ve,y,F),Ge&&$e.render(y),Hl(E,y,F)}ne!==null&&W===0&&(Q.updateMultisampleRenderTarget(ne),Q.updateRenderTargetMipmap(ne)),G&&T.end(R),y.isScene===!0&&y.onAfterRender(R,y,F),ye.resetDefaultState(),Y=-1,ee=null,x.pop(),x.length>0?(b=x[x.length-1],Q.setTextureUnits(b.state.textureUnits),Re===!0&&Oe.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,I!==null&&I.renderEnd()};function _a(y,F,q,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Ae)){G&&xe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ue);const Ee=se.update(y),ve=y.material;ve.visible&&E.push(y,Ee,ve,q,xe.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Ae))){const Ee=se.update(y),ve=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),xe.copy(y.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),xe.copy(Ee.boundingSphere.center)),xe.applyMatrix4(y.matrixWorld).applyMatrix4(Ue)),Array.isArray(ve)){const Pe=Ee.groups;for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De],Ie=ve[et.materialIndex];Ie&&Ie.visible&&E.push(y,Ee,Ie,q,xe.z,et,F)}}else ve.visible&&E.push(y,Ee,ve,q,xe.z,null,F)}}const Me=y.children;for(let Ee=0,ve=Me.length;Ee<ve;Ee++)_a(Me[Ee],F,q,G)}function Hl(y,F,q,G){const{opaque:V,transmissive:Me,transparent:Ee}=y;b.setupLightsView(q),Re===!0&&Oe.setGlobalState(R.clippingPlanes,q),G&&v.viewport(ie.copy(G)),V.length>0&&tr(V,F,q),Me.length>0&&tr(Me,F,q),Ee.length>0&&tr(Ee,F,q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Gl(y,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Ie=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:Ie?un:pn,minFilter:bi,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Me=b.state.transmissionRenderTarget[G.id],Ee=G.viewport||ie;Me.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);const ve=R.getRenderTarget(),Pe=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Ze),Ye=R.getClearAlpha(),Ye<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&$e.render(q);const Je=R.toneMapping;R.toneMapping=Gn;const et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Re===!0&&Oe.setGlobalState(R.clippingPlanes,G),tr(y,q,G),Q.updateMultisampleRenderTarget(Me),Q.updateRenderTargetMipmap(Me),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Lt=F.length;dt<Lt;dt++){const St=F[dt],{object:_t,geometry:Kt,material:Te,group:nn}=St;if(Te.side===jt&&_t.layers.test(G.layers)){const at=Te.side;Te.side=dn,Te.needsUpdate=!0,Vl(_t,q,G,Kt,Te,nn),Te.side=at,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(Q.updateMultisampleRenderTarget(Me),Q.updateRenderTargetMipmap(Me))}R.setRenderTarget(ve,Pe,De),R.setClearColor(Ze,Ye),et!==void 0&&(G.viewport=et),R.toneMapping=Je}function tr(y,F,q){const G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Me=y.length;V<Me;V++){const Ee=y[V],{object:ve,geometry:Pe,group:De}=Ee;let Je=Ee.material;Je.allowOverride===!0&&G!==null&&(Je=G),ve.layers.test(q.layers)&&Vl(ve,F,q,Pe,Je,De)}}function Vl(y,F,q,G,V,Me){I!==null&&V.isNodeMaterial&&I.setObject(y,V),y.onBeforeRender(R,F,q,G,V,Me),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,F,q,G,y,Me),V.transparent===!0&&V.side===jt&&V.forceSinglePass===!1?(V.side=dn,V.needsUpdate=!0,R.renderBufferDirect(q,F,G,V,y,Me),V.side=Ri,V.needsUpdate=!0,R.renderBufferDirect(q,F,G,V,y,Me),V.side=jt):R.renderBufferDirect(q,F,G,V,y,Me),y.onAfterRender(R,F,q,G,V,Me)}function nr(y,F,q){F.isScene!==!0&&(F=Ke);const G=X.get(y),V=b.state.lights,Me=b.state.shadowsArray,Ee=V.state.version,ve=he.getParameters(y,V.state,Me,F,q,b.state.lightProbeGridArray),Pe=he.getProgramCacheKey(ve);let De=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const Je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=ce.get(y.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Ln),De=new Map,G.programs=De);let et=De.get(Pe);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Ee)return Xl(y,ve),et}else ve.uniforms=he.getUniforms(y),I!==null&&y.isNodeMaterial&&I.build(y,q,ve),y.onBeforeCompile(ve,R),et=he.acquireProgram(ve,Pe),De.set(Pe,et),G.uniforms=ve.uniforms;const Ie=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=Oe.uniform),Xl(y,ve),G.needsLights=pu(y),G.lightsStateVersion=Ee,G.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=et,G.uniformsList=null,et}function Wl(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=Gr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Xl(y,F){const q=X.get(y);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function uu(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(F.matrixWorld);for(let q=0,G=y.length;q<G;q++){const V=y[q];if(V.texture!==null&&V.boundingBox.containsPoint(S))return V}return null}function hu(y,F,q,G,V){F.isScene!==!0&&(F=Ke),Q.resetTextureUnits();const Me=F.fog,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ve=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=ce.get(G.envMap||Ee,Pe),Je=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!q.morphAttributes.position,dt=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color;let St=Gn;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(St=R.toneMapping);const _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Kt=_t!==void 0?_t.length:0,Te=X.get(G),nn=b.state.lights;if(Re===!0&&(ke===!0||y!==ee)){const xt=y===ee&&G.id===Y;Oe.setState(G,y,xt)}let at=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==nn.state.version||Te.outputColorSpace!==ve||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==De||G.fog===!0&&Te.fog!==Me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Oe.numPlanes||Te.numIntersection!==Oe.numIntersection)||Te.vertexAlphas!==Je||Te.vertexTangents!==et||Te.morphTargets!==Ie||Te.morphNormals!==dt||Te.morphColors!==Lt||Te.toneMapping!==St||Te.morphTargetsCount!==Kt||!!Te.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Te.__version=G.version);let gn=Te.currentProgram;at===!0&&(gn=nr(G,F,V),I&&G.isNodeMaterial&&I.onUpdateProgram(G,gn,Te));let Nn=!1,ri=!1,Fi=!1;const gt=gn.getUniforms(),Rt=Te.uniforms;if(v.useProgram(gn.program)&&(Nn=!0,ri=!0,Fi=!0),G.id!==Y&&(Y=G.id,ri=!0),Te.needsLights){const xt=uu(b.state.lightProbeGridArray,V);Te.lightProbeGrid!==xt&&(Te.lightProbeGrid=xt,ri=!0)}if(Nn||ee!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",y.projectionMatrix),gt.setValue(D,"viewMatrix",y.matrixWorldInverse);const oi=gt.map.cameraPosition;oi!==void 0&&oi.setValue(D,Se.setFromMatrixPosition(y.matrixWorld)),C.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),ee!==y&&(ee=y,ri=!0,Fi=!0)}if(Te.needsLights&&(nn.state.sunShadowMap.length>0&&gt.setValue(D,"sunShadowMap",nn.state.sunShadowMap,Q),nn.state.directionalShadowMap.length>0&&gt.setValue(D,"directionalShadowMap",nn.state.directionalShadowMap,Q),nn.state.spotShadowMap.length>0&&gt.setValue(D,"spotShadowMap",nn.state.spotShadowMap,Q),nn.state.pointShadowMap.length>0&&gt.setValue(D,"pointShadowMap",nn.state.pointShadowMap,Q)),V.isSkinnedMesh){gt.setOptional(D,V,"bindMatrix"),gt.setOptional(D,V,"bindMatrixInverse");const xt=V.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),gt.setValue(D,"boneTexture",xt.boneTexture,Q))}V.isBatchedMesh&&(gt.setOptional(D,V,"batchingTexture"),gt.setValue(D,"batchingTexture",V._matricesTexture,Q),gt.setOptional(D,V,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",V._indirectTexture,Q),gt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",V._colorsTexture,Q));const ai=q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&O.update(V,q,gn),(ri||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,gt.setValue(D,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Rt.envMapIntensity.value=F.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=S_()),ri){if(gt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&fu(Rt,Fi),Me&&G.fog===!0&&Fe.refreshFogUniforms(Rt,Me),Fe.refreshMaterialUniforms(Rt,G,J,$,b.state.transmissionRenderTarget[y.id]),Te.needsLights&&Te.lightProbeGrid){const xt=Te.lightProbeGrid;Rt.probesSH.value=xt.texture,Rt.probesMin.value.copy(xt.boundingBox.min),Rt.probesMax.value.copy(xt.boundingBox.max),Rt.probesResolution.value.copy(xt.resolution)}Gr.upload(D,Wl(Te),Rt,Q)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Gr.upload(D,Wl(Te),Rt,Q),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(D,"center",V.center),gt.setValue(D,"modelViewMatrix",V.modelViewMatrix),gt.setValue(D,"normalMatrix",V.normalMatrix),gt.setValue(D,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const xt=G.uniformsGroups;for(let oi=0,Oi=xt.length;oi<Oi;oi++){const Yl=xt[oi];re.update(Yl,gn),re.bind(Yl,gn)}}return gn}function fu(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function pu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,F,q){const G=X.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(y.texture).__webglTexture=F,X.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const q=X.get(y);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,q=0){ne=y,K=F,W=q;let G=null,V=!1,Me=!1;if(y){const ve=X.get(y);if(ve.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(y.viewport),Le.copy(y.scissor),Ce=y.scissorTest,v.viewport(ie),v.scissor(Le),v.setScissorTest(Ce),Y=-1;return}else if(ve.__webglFramebuffer===void 0)Q.setupRenderTarget(y);else if(ve.__hasExternalTextures)Q.rebindTextures(y,X.get(y.texture).__webglTexture,X.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Je=y.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&X.has(Je)&&(y.width!==Je.image.width||y.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(y)}}const Pe=y.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);const De=X.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?G=De[F][q]:G=De[F],V=!0):y.samples>0&&Q.useMultisampledRTT(y)===!1?G=X.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[q]:G=De,ie.copy(y.viewport),Le.copy(y.scissor),Ce=y.scissorTest}else ie.copy(ae).multiplyScalar(J).floor(),Le.copy(de).multiplyScalar(J).floor(),Ce=ze;if(q!==0&&(G=z),v.bindFramebuffer(D.FRAMEBUFFER,G)&&v.drawBuffers(y,G),v.viewport(ie),v.scissor(Le),v.setScissorTest(Ce),V){const ve=X.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,q)}else if(Me){const ve=F;for(let Pe=0;Pe<y.textures.length;Pe++){const De=X.get(y.textures[Pe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pe,De.__webglTexture,q,ve)}}else if(y!==null&&q!==0){const ve=X.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,q)}Y=-1};function ql(y){const F=X.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=C.textureFormatReadable(y.format),F.__typeReadable=C.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,q,G,V,Me,Ee,ve=0){if(!(y&&y.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=X.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){v.bindFramebuffer(D.FRAMEBUFFER,Pe);try{const De=y.textures[ve],Je=De.format,et=De.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const Ie=ql(De);if(Ie.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&q>=0&&q<=y.height-V&&D.readPixels(F,q,G,V,me.convert(Je),me.convert(et),Me)}finally{const De=ne!==null?X.get(ne).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,q,G,V,Me,Ee,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=X.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(F>=0&&F<=y.width-G&&q>=0&&q<=y.height-V){v.bindFramebuffer(D.FRAMEBUFFER,Pe);const De=y.textures[ve],Je=De.format,et=De.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const Ie=ql(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,dt),D.bufferData(D.PIXEL_PACK_BUFFER,Me.byteLength,D.STREAM_READ),D.readPixels(F,q,G,V,me.convert(Je),me.convert(et),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Lt=ne!==null?X.get(ne).__webglFramebuffer:null;v.bindFramebuffer(D.FRAMEBUFFER,Lt);const St=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _h(D,St,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(dt),D.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,q=0){const G=Math.pow(2,-q),V=Math.floor(y.image.width*G),Me=Math.floor(y.image.height*G),Ee=F!==null?F.x:0,ve=F!==null?F.y:0;Q.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ee,ve,V,Me),v.unbindTexture()},this.copyTextureToTexture=function(y,F,q=null,G=null,V=0,Me=0){let Ee,ve,Pe,De,Je,et,Ie,dt,Lt;const St=y.isCompressedTexture?y.mipmaps[Me]:y.image;if(q!==null)Ee=q.max.x-q.min.x,ve=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,Je=q.min.y,et=q.isBox3?q.min.z:0;else{const Rt=Math.pow(2,-V);Ee=Math.floor(St.width*Rt),ve=Math.floor(St.height*Rt),y.isDataArrayTexture?Pe=St.depth:y.isData3DTexture?Pe=Math.floor(St.depth*Rt):Pe=1,De=0,Je=0,et=0}G!==null?(Ie=G.x,dt=G.y,Lt=G.z):(Ie=0,dt=0,Lt=0);const _t=me.convert(F.format),Kt=me.convert(F.type);let Te;F.isData3DTexture?(Q.setTexture3D(F,0),Te=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),Te=D.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),Te=D.TEXTURE_2D),v.activeTexture(D.TEXTURE0),v.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),v.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),v.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const nn=v.getParameter(D.UNPACK_ROW_LENGTH),at=v.getParameter(D.UNPACK_IMAGE_HEIGHT),gn=v.getParameter(D.UNPACK_SKIP_PIXELS),Nn=v.getParameter(D.UNPACK_SKIP_ROWS),ri=v.getParameter(D.UNPACK_SKIP_IMAGES);v.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),v.pixelStorei(D.UNPACK_SKIP_PIXELS,De),v.pixelStorei(D.UNPACK_SKIP_ROWS,Je),v.pixelStorei(D.UNPACK_SKIP_IMAGES,et);const Fi=y.isDataArrayTexture||y.isData3DTexture,gt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Rt=X.get(y),ai=X.get(F),xt=X.get(Rt.__renderTarget),oi=X.get(ai.__renderTarget);v.bindFramebuffer(D.READ_FRAMEBUFFER,xt.__webglFramebuffer),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let Oi=0;Oi<Pe;Oi++)Fi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(y).__webglTexture,V,et+Oi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(F).__webglTexture,Me,Lt+Oi)),D.blitFramebuffer(De,Je,Ee,ve,Ie,dt,Ee,ve,D.DEPTH_BUFFER_BIT,D.NEAREST);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||X.has(y)){const Rt=X.get(y),ai=X.get(F);v.bindFramebuffer(D.READ_FRAMEBUFFER,L),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let xt=0;xt<Pe;xt++)Fi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,V,et+xt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,V),gt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ai.__webglTexture,Me,Lt+xt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ai.__webglTexture,Me),V!==0?D.blitFramebuffer(De,Je,Ee,ve,Ie,dt,Ee,ve,D.COLOR_BUFFER_BIT,D.NEAREST):gt?D.copyTexSubImage3D(Te,Me,Ie,dt,Lt+xt,De,Je,Ee,ve):D.copyTexSubImage2D(Te,Me,Ie,dt,De,Je,Ee,ve);v.bindFramebuffer(D.READ_FRAMEBUFFER,null),v.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gt?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Te,Me,Ie,dt,Lt,Ee,ve,Pe,_t,Kt,St.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,Me,Ie,dt,Lt,Ee,ve,Pe,_t,St.data):D.texSubImage3D(Te,Me,Ie,dt,Lt,Ee,ve,Pe,_t,Kt,St):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Me,Ie,dt,Ee,ve,_t,Kt,St.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Me,Ie,dt,St.width,St.height,_t,St.data):D.texSubImage2D(D.TEXTURE_2D,Me,Ie,dt,Ee,ve,_t,Kt,St);v.pixelStorei(D.UNPACK_ROW_LENGTH,nn),v.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at),v.pixelStorei(D.UNPACK_SKIP_PIXELS,gn),v.pixelStorei(D.UNPACK_SKIP_ROWS,Nn),v.pixelStorei(D.UNPACK_SKIP_IMAGES,ri),Me===0&&F.generateMipmaps&&D.generateMipmap(Te),v.unbindTexture()},this.initRenderTarget=function(y){X.get(y).__webglFramebuffer===void 0&&Q.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Q.setTextureCube(y,0):y.isData3DTexture?Q.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Q.setTexture2DArray(y,0):Q.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){K=0,W=0,ne=null,v.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const b_=new Tl(-1,1,1,-1,0,1);class T_ extends Ct{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const E_=new T_;class El{constructor(e){this._mesh=new At(E_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class w_ extends xs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zs.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new El(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ed extends xs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class A_ extends xs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class C_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new w_(Vr),this.copyPass.material.blending=Hn,this.timer=new yf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ed!==void 0&&(a instanceof ed?n=!0:a instanceof A_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class R_ extends xs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const P_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ms extends xs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new on(r,a,{type:un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new on(r,a,{type:un,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=P_;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone(Vr.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,premultipliedAlpha:!0,blending:qt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Wt,this._fsQuad=new El(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ms.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ms.BlurDirectionX=new be(1,0);ms.BlurDirectionY=new be(0,1);const Lr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class I_ extends xs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zs.clone(Lr.uniforms),this.material=new kd({name:Lr.name,uniforms:this.uniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader}),this._fsQuad=new El(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===el?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===il?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function mi(i=1337){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Xn(i,e,t,{repeat:n=null,anisotropy:s=4,colorSpace:r=!0}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const l=new rf(a);return r&&(l.colorSpace=an),n!=null&&(l.wrapS=Vs,l.wrapT=Vs,l.repeat.set(n[0],n[1])),l.anisotropy=s,l.needsUpdate=!0,l}function Ds(i,e,t,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function ua(i,e,t,n,s,r,a=.4,o=1.8){for(let l=0;l<s;l+=1){i.fillStyle=r[Math.floor(n()*r.length)];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function Jd({seed:i=11,rows:e=8,cols:t=5,palette:n=["#24242e","#2c2935","#1f222b","#34323b","#282b31"],mortar:s="#090d11",moss:r=.22,anisotropy:a=8,repeat:o=[3,2]}={}){return Xn(512,512,(l,c,d)=>{const h=mi(i);l.fillStyle=s,l.fillRect(0,0,c,d);const u=d/e;for(let g=0;g<e;g+=1){const _=g*u,m=g%2===0?0:-c/t/2,f=c/t;for(let M=-1;M<=t;M+=1){const w=(h()-.5)*8,S=M*f+m+3+w,E=f-6-h()*4,b=u-7-h()*4,A=n[Math.floor(h()*n.length)],x=l.createLinearGradient(S,_,S+E*.25,_+b);x.addColorStop(0,A),x.addColorStop(.55,n[Math.floor(h()*n.length)]),x.addColorStop(1,"#101219"),l.fillStyle=x,Ds(l,S,_+3,E,b,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.055)",l.lineWidth=1.2,l.beginPath(),l.moveTo(S+7,_+8),l.lineTo(S+E-7,_+8+h()*4),l.stroke(),l.strokeStyle="rgba(0,0,0,0.34)",l.beginPath(),l.moveTo(S+4,_+b+1),l.lineTo(S+E-2,_+b+1),l.stroke(),h()<.25&&(l.strokeStyle="rgba(5,7,11,0.62)",l.lineWidth=1+h()*1.2,l.beginPath(),l.moveTo(S+E*(.2+h()*.3),_+4),l.lineTo(S+E*(.35+h()*.3),_+b),l.stroke()),h()<r&&(l.fillStyle="rgba(63, 100, 71, 0.19)",l.beginPath(),l.ellipse(S+E*h(),_+b-3,12+h()*20,4+h()*5,0,0,Math.PI*2),l.fill())}}ua(l,c,d,h,1050,["rgba(255,255,255,0.045)","rgba(0,0,0,0.16)","rgba(150,158,164,0.04)"],.4,1.9);const p=l.createRadialGradient(c/2,d/2,50,c/2,d/2,c*.7);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,0.26)"),l.fillStyle=p,l.fillRect(0,0,c,d)},{repeat:o,anisotropy:a})}function L_(i=8){return Jd({seed:73,rows:5,cols:4,palette:["#191b23","#202029","#161a21","#25232b","#1b1d25"],mortar:"#06090c",moss:.32,anisotropy:i,repeat:[4,4]})}function N_(i=8){return Xn(512,256,(e,t,n)=>{const s=mi(403),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#311d12"),r.addColorStop(.5,"#24150e"),r.addColorStop(1,"#1a0e0a"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<90;a+=1){const o=s()*n,l=2+s()*8,c=s()*Math.PI*2;e.strokeStyle=s()>.5?"rgba(103,62,34,0.25)":"rgba(7,4,3,0.3)",e.lineWidth=.6+s()*1.7,e.beginPath();for(let d=0;d<=t;d+=8){const h=o+Math.sin(d*.024+c)*l+Math.sin(d*.071+c*2)*l*.3;d===0?e.moveTo(d,h):e.lineTo(d,h)}e.stroke()}for(let a=0;a<6;a+=1){const o=s()*t,l=s()*n;e.strokeStyle="rgba(8,4,2,0.36)",e.lineWidth=1.4;for(let c=0;c<4;c+=1)e.beginPath(),e.ellipse(o,l,7+c*6,3+c*2.6,.2,0,Math.PI*2),e.stroke()}ua(e,t,n,s,280,["rgba(255,221,180,0.045)","rgba(0,0,0,0.14)"],.4,1.4)},{repeat:[2,1],anisotropy:i})}function D_(i=8){return Xn(1024,1024,(e,t,n)=>{const s=mi(98),r=e.createRadialGradient(t/2,n/2,50,t/2,n/2,t*.65);r.addColorStop(0,"#16473d"),r.addColorStop(.45,"#0f3b32"),r.addColorStop(1,"#071d1b"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<5200;a+=1){const o=s()*t,l=s()*n,c=1+s()*4.5,d=s()*Math.PI;e.strokeStyle=s()>.5?"rgba(172, 234, 203, 0.025)":"rgba(0, 0, 0, 0.075)",e.lineWidth=.5+s()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(d)*c,l+Math.sin(d)*c),e.stroke()}e.save(),e.translate(t/2,n/2),e.strokeStyle="rgba(233, 195, 116, 0.16)",e.lineWidth=2;for(const a of[390,408,350,250])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<64;a+=1){const o=a/64*Math.PI*2,l=a%4===0?380:394;e.beginPath(),e.moveTo(Math.cos(o)*l,Math.sin(o)*l),e.lineTo(Math.cos(o)*408,Math.sin(o)*408),e.stroke()}e.restore(),ua(e,t,n,s,1600,["rgba(255,255,255,0.025)","rgba(0,0,0,0.1)"],.3,1.2)},{anisotropy:i})}function U_(i,e,t,n,s){i.beginPath();const r=3+Math.floor(s()*3);for(let a=0;a<r;a+=1){const o=2+Math.floor(s()*3);let l=e+(s()-.5)*n,c=t+(s()-.5)*n;i.moveTo(l,c);for(let d=0;d<o;d+=1)l=e+(s()-.5)*n,c=t+(s()-.5)*n,i.lineTo(l,c)}i.stroke()}function F_(i=8){return Xn(1024,1024,(e,t,n)=>{const s=mi(711),r=t/2,a=n/2;e.clearRect(0,0,t,n),e.translate(r,a),e.strokeStyle="rgba(232, 191, 108, 0.88)",e.fillStyle="rgba(232, 191, 108, 0.88)",e.shadowColor="rgba(255, 165, 63, 0.95)",e.shadowBlur=18,e.lineCap="round",e.lineJoin="round";for(const[o,l]of[[438,4],[420,1.6],[385,2.2],[300,2.8],[242,1.4],[168,2.5],[88,1.8]])e.lineWidth=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();for(let o=0;o<72;o+=1){const l=o/72*Math.PI*2;e.lineWidth=o%3===0?2.2:1,e.beginPath(),e.moveTo(Math.cos(l)*(o%3===0?385:398),Math.sin(l)*(o%3===0?385:398)),e.lineTo(Math.cos(l)*420,Math.sin(l)*420),e.stroke()}e.lineWidth=2;for(let o=0;o<24;o+=1){const l=o/24*Math.PI*2+.13;e.save(),e.rotate(l),e.translate(0,-348),U_(e,0,0,36,s),e.restore()}for(const o of[3,3]){e.beginPath();for(let l=0;l<=o;l+=1){const c=l/o*Math.PI*2-Math.PI/2,d=Math.cos(c)*242,h=Math.sin(c)*242;l===0?e.moveTo(d,h):e.lineTo(d,h)}e.lineWidth=2.1,e.stroke(),e.rotate(Math.PI/3)}e.lineWidth=2.2;for(let o=0;o<8;o+=1){const l=o/8*Math.PI*2,c=Math.cos(l)*242,d=Math.sin(l)*242;e.beginPath(),e.arc(c,d,18,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(c,d,6,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(c,d),e.lineTo(Math.cos(l+Math.PI/3)*300,Math.sin(l+Math.PI/3)*300),e.stroke()}e.fillStyle="rgba(143, 227, 255, 0.7)",e.shadowColor="rgba(72, 191, 255, 0.9)";for(let o=0;o<12;o+=1){const l=o/12*Math.PI*2+.3,c=Math.cos(l)*168,d=Math.sin(l)*168;e.save(),e.translate(c,d),e.rotate(l+Math.PI/2),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.restore()}e.setTransform(1,0,0,1,0,0)},{anisotropy:i})}function O_(i=8){return Xn(512,768,(e,t,n)=>{const s=mi(808);e.clearRect(0,0,t,n),Ds(e,0,0,t,n,48),e.save(),e.clip();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"#0c2730"),r.addColorStop(.5,"#09151e"),r.addColorStop(1,"#24152c"),e.fillStyle=r,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n*.46,20,t/2,n*.46,t*.58);a.addColorStop(0,"rgba(72, 178, 198, 0.25)"),a.addColorStop(.55,"rgba(28, 97, 108, 0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2);for(let l=0;l<180;l+=1){const c=s()*Math.PI*2,d=100+s()*260;e.fillStyle=s()>.45?"rgba(238, 206, 140, 0.11)":"rgba(102, 210, 226, 0.1)",e.beginPath(),e.arc(Math.cos(c)*d,Math.sin(c)*d*1.35,1+s()*2.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#d4ad67",e.shadowColor="rgba(226, 182, 102, 0.65)",e.shadowBlur=12,e.lineWidth=7,Ds(e,26,26,t-52,n-52,30),e.stroke(),e.lineWidth=2,Ds(e,45,45,t-90,n-90,22),e.stroke(),e.strokeStyle="rgba(213, 171, 97, 0.5)",e.lineWidth=1.5;for(const l of[62,72])e.beginPath(),e.moveTo(l+80,l),e.lineTo(t-l-80,l),e.moveTo(l,l+90),e.lineTo(l,n-l-90),e.stroke();e.save(),e.translate(t/2,n/2),e.rotate(Math.PI/4),e.strokeStyle="#e0bb78",e.shadowColor="rgba(79, 204, 223, 0.9)",e.shadowBlur=28,e.lineWidth=7,Ds(e,-112,-112,224,224,24),e.stroke(),e.restore(),e.save(),e.translate(t/2,n/2),e.strokeStyle="#f2d694",e.fillStyle="#f2d694",e.shadowColor="rgba(242, 197, 110, 0.75)",e.shadowBlur=18,e.lineWidth=3;for(const l of[124,92,38])e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(c)*38,Math.sin(c)*38),e.lineTo(Math.cos(c)*124,Math.sin(c)*124),e.stroke()}e.beginPath(),e.ellipse(0,0,54,24,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.restore();const o=e.createLinearGradient(0,n*.64,0,n);o.addColorStop(0,"rgba(2, 7, 10, 0)"),o.addColorStop(1,"rgba(2, 7, 10, 0.64)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()},{anisotropy:i})}function B_(i=8){return Xn(512,512,(e,t,n)=>{const s=mi(327);e.clearRect(0,0,t,n);const r=t/2,a=n/2;e.save(),e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.clip();const o=e.createRadialGradient(r,a,12,r,a,250);o.addColorStop(0,"#ffe6a1"),o.addColorStop(.18,"#f4a852"),o.addColorStop(.45,"#477fb2"),o.addColorStop(.8,"#2d397f"),o.addColorStop(1,"#231636"),e.fillStyle=o,e.fillRect(0,0,t,n);const l=["#f5c15f","#e97f47","#4dbbcf","#3e63bb","#8a5bb8","#2b7e8a","#f2d896","#bc5a5a"];for(let c=0;c<4;c+=1){const d=44+c*46,h=d+46,u=[10,14,18,22][c];for(let p=0;p<u;p+=1){const g=p/u*Math.PI*2,_=(p+1)/u*Math.PI*2;e.beginPath(),e.arc(r,a,h,g,_),e.arc(r,a,d,_,g,!0),e.closePath(),e.fillStyle=l[Math.floor(s()*l.length)],e.globalAlpha=.35+s()*.5,e.fill(),e.globalAlpha=1,e.strokeStyle="rgba(7, 8, 16, 0.9)",e.lineWidth=5,e.stroke()}}e.strokeStyle="rgba(5, 6, 12, 0.94)";for(let c=0;c<12;c+=1){const d=c/12*Math.PI*2;e.lineWidth=c%2===0?12:6,e.beginPath(),e.moveTo(r+Math.cos(d)*24,a+Math.sin(d)*24),e.lineTo(r+Math.cos(d)*250,a+Math.sin(d)*250),e.stroke()}e.restore(),e.strokeStyle="#11101a",e.lineWidth=20,e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 229, 165, 0.75)",e.beginPath(),e.arc(r,a,16,0,Math.PI*2),e.fill()},{anisotropy:i})}function Nr(i=0,e=8){const t=[["#291521","#100b14","#d0a55c"],["#0e2628","#081315","#c6aa72"],["#241828","#0b0912","#d3b171"]],[n,s,r]=t[i%t.length];return Xn(256,512,(a,o,l)=>{const c=mi(100+i*37),d=a.createLinearGradient(0,0,o,l);d.addColorStop(0,n),d.addColorStop(1,s),a.fillStyle=d,a.fillRect(0,0,o,l);for(let p=0;p<130;p+=1)a.strokeStyle="rgba(255,255,255,0.025)",a.beginPath(),a.moveTo(c()*o,0),a.lineTo(c()*o,l),a.stroke();const h=a.createLinearGradient(0,0,o,0);h.addColorStop(0,"rgba(0,0,0,0.5)"),h.addColorStop(.2,"rgba(255,255,255,0.045)"),h.addColorStop(.5,"rgba(0,0,0,0)"),h.addColorStop(.8,"rgba(255,255,255,0.035)"),h.addColorStop(1,"rgba(0,0,0,0.54)"),a.fillStyle=h,a.fillRect(0,0,o,l),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(16,18,o-32,l-44),a.strokeStyle="rgba(229,191,118,0.3)",a.lineWidth=1.4,a.strokeRect(26,28,o-52,l-64),a.save(),a.translate(o/2,l*.43),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=4,a.globalAlpha=.82,a.beginPath(),a.moveTo(0,-102),a.lineTo(60,0),a.lineTo(0,102),a.lineTo(-60,0),a.closePath(),a.stroke(),a.beginPath(),a.arc(0,0,43,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,-33),a.lineTo(10,-10),a.lineTo(35,0),a.lineTo(10,10),a.lineTo(0,33),a.lineTo(-10,10),a.lineTo(-35,0),a.lineTo(-10,-10),a.closePath(),a.fill(),a.restore(),a.fillStyle=r,a.globalAlpha=.6,a.beginPath();const u=l-24;a.moveTo(o/2,u+14),a.lineTo(o/2+22,u),a.lineTo(o/2,u-14),a.lineTo(o/2-22,u),a.closePath(),a.fill(),a.globalAlpha=1},{anisotropy:e})}function z_(i=8){return Xn(256,320,(e,t,n)=>{e.fillStyle="#31181c",e.fillRect(0,0,t,n),e.strokeStyle="#c7a45f",e.lineWidth=6,e.strokeRect(16,16,t-32,n-32),e.lineWidth=2,e.beginPath(),e.arc(t/2,n/2,55,0,Math.PI*2),e.stroke(),e.beginPath();for(let s=0;s<8;s+=1){const r=s/8*Math.PI*2;e.lineTo(t/2+Math.cos(r)*(s%2===0?68:24),n/2+Math.sin(r)*(s%2===0?68:24))}e.closePath(),e.stroke(),ua(e,t,n,mi(555),300,["rgba(0,0,0,0.16)","rgba(255,230,180,0.06)"],.5,1.5)},{anisotropy:i})}function k_(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){return Xn(128,128,(t,n,s)=>{const r=t.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.8)")),r.addColorStop(.55,i.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(0,0,n,s)},{anisotropy:1,colorSpace:!1})}function H_(){return Xn(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,0.6)"),n.addColorStop(.45,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{anisotropy:1,colorSpace:!1})}const Rs=new N;function vn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Rs.copy(e),Rs[n]=0,Rs.normalize();const c=.5*a/(a+o),d=1-Rs.angleTo(i)/l;return Math.sign(Rs[t])===1?d*c:o/(a+o)+c+c*(1-d)}class ha extends Ui{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new N,c=new N,d=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new N,m=.5/a;for(let f=0,M=0;f<h.length;f+=3,M+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[f+0]=d.x*Math.sign(l.x)+c.x*r,h[f+1]=d.y*Math.sign(l.y)+c.y*r,h[f+2]=d.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[M+0]=vn(_,c,"z","y",r,n),p[M+1]=1-vn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-vn(_,c,"z","y",r,n),p[M+1]=1-vn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-vn(_,c,"x","z",r,e),p[M+1]=vn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[M+0]=1-vn(_,c,"x","z",r,e),p[M+1]=1-vn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[M+0]=1-vn(_,c,"x","y",r,e),p[M+1]=1-vn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=vn(_,c,"x","y",r,e),p[M+1]=1-vn(_,c,"y","x",r,t);break}}static fromJSON(e){return new ha(e.width,e.height,e.depth,e.segments,e.radius)}}const td=Math.PI*2,Wr=[{id:"moss",robe:1858125,robeDark:796968,hat:1457213,hatBand:14858342,trim:13804886,skin:14262652,hair:12370361,glow:9171420,crystal:6943444,wood:4467227},{id:"crimson",robe:7741739,robeDark:3150364,hat:3938089,hatBand:13805148,trim:14398573,skin:12815726,hair:14078141,glow:16752740,crystal:16751450,wood:3744538},{id:"violet",robe:4992370,robeDark:2365237,hat:2628679,hatBand:15055982,trim:14201193,skin:14066565,hair:2565685,glow:13148671,crystal:12555007,wood:4008220},{id:"ocean",robe:1853546,robeDark:926264,hat:1257036,hatBand:13874029,trim:14005613,skin:13079411,hair:13621724,glow:9098751,crystal:8375295,wood:3679773},{id:"amber",robe:7949092,robeDark:3482390,hat:4008989,hatBand:15780218,trim:14794098,skin:13672574,hair:12236714,glow:16764028,crystal:16761963,wood:3022359},{id:"ash",robe:3488335,robeDark:1514281,hat:1974838,hatBand:12161632,trim:13149032,skin:12685172,hair:14737365,glow:12175871,crystal:11124735,wood:3155487}];function Jn(i,e={}){return new Tt({color:i,roughness:.78,metalness:.04,envMapIntensity:.45,...e})}function nt(i,e,t,n=0,s=0,r=0,a=!0){const o=new At(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,i.add(o),o}function nd(i,e=4){const t=new Mt,n=new Wt({map:i.cardBackTexture,transparent:!0,alphaTest:.1,side:jt,toneMapped:!1}),s=Math.max(1,Math.min(5,e));for(let r=0;r<s;r+=1){const a=r-(s-1)/2,o=new At(new Vt(.24,.36),n);o.position.set(a*.095,Math.abs(a)*-.03,r*.004),o.rotation.z=-a*.19,t.add(o)}return t}function id(i,e,{variant:t=0,isLocal:n=!1,handCount:s=4}={}){const r=new Mt;r.name=`Mage_${e.id}`;const a=t*2.13+(n?1.2:0),o=Jn(e.robe,{roughness:.88}),l=Jn(e.robeDark,{roughness:.9}),c=Jn(e.hat,{roughness:.85}),d=Jn(e.trim,{roughness:.34,metalness:.68,envMapIntensity:.85}),h=Jn(e.skin,{roughness:.82}),u=Jn(e.hair,{roughness:.92}),p=Jn(2168079,{roughness:.88}),g=Jn(e.wood,{roughness:.74}),_=new Wt({color:1051915}),m=new Wt({color:e.glow,toneMapped:!1}),f=new Tt({color:e.crystal,emissive:e.glow,emissiveIntensity:1.8,roughness:.16,metalness:.1,transparent:!0,opacity:.94}),M=new Mt;r.add(M);const w=[new be(.77,.08),new be(.7,.16),new be(.66,.52),new be(.55,.98),new be(.42,1.34),new be(.34,1.52)];nt(M,new Sl(w,14),o,0,0,0).scale.set(1,1,.82);for(let xe=0;xe<6;xe+=1){const Ke=xe/6*td+.35,Ge=nt(M,new rs(.1,.92,5),l,Math.cos(Ke)*.5,.52,Math.sin(Ke)*.39,!1);Ge.rotation.z=Math.cos(Ke)*.17,Ge.rotation.x=-Math.sin(Ke)*.17,Ge.scale.set(1,1,.55),Ge.material=o.clone(),Ge.material.color.offsetHSL(0,0,xe%2===0?.035:-.04)}const E=nt(M,new Dt(.72,.035,6,32),d,0,.13,0,!1);E.rotation.x=Math.PI/2,E.scale.set(1,.82,1);const b=nt(M,new Dt(.57,.045,7,28),l,0,.91,0);b.rotation.x=Math.PI/2,b.scale.set(1,.82,1);const A=nt(M,new as(.09,0),d,0,.92,.48,!1);A.rotation.z=Math.PI/4,nt(M,new ht(.29,.66,.46,14),l,0,1.49,0).scale.set(1,1,.8);const T=nt(M,new Dt(.63,.028,6,28),d,0,1.27,0,!1);T.rotation.x=Math.PI/2,T.scale.set(1,.8,1);const R=nt(M,new as(.085,0),d,0,1.5,.48,!1);R.rotation.z=Math.PI/4;const U=nt(M,new Xt(.043,10,8),m,0,1.5,.535,!1);U.material=new Wt({color:e.glow,toneMapped:!1});for(const xe of[-1,1]){const Ke=nt(M,new ha(.27,.19,.48,3,.08),p,xe*.27,.1,.15);Ke.rotation.y=xe*.08}const I=new Mt;I.position.set(0,2.02,.025),M.add(I),nt(I,new Xt(.275,18,14),h).scale.set(.93,1.02,.94),nt(I,new Xt(.064,10,8),h,0,-.035,.26,!1).scale.set(.8,1.22,1.08);for(const xe of[-1,1]){nt(I,new Xt(.067,8,6),h,xe*.26,-.02,.005,!1).scale.set(.62,1,.72),nt(I,new Xt(.033,8,6),_,xe*.105,.045,.245,!1).scale.set(.86,1.12,.55);const pt=nt(I,new Ui(.105,.023,.026),u,xe*.105,.118,.246,!1);pt.rotation.z=xe*.08;const D=nt(I,new Xt(.091,8,6),Jn(12086626,{roughness:.9}),xe*.15,-.055,.202,!1);D.scale.set(1,.72,.32),D.material.transparent=!0,D.material.opacity=.32}if(e.id==="crimson"||e.id==="ash"||e.id==="amber"){const xe=nt(I,new rs(.23,.55,10),u,0,-.33,.12);xe.rotation.x=Math.PI,xe.rotation.z=.05,xe.scale.set(1,1,.76);const Ke=nt(I,new ht(.034,.022,.25,8),u,0,-.128,.252,!1);Ke.rotation.z=Math.PI/2}const K=nt(I,new Xt(.285,14,8,0,td,0,Math.PI*.55),u,0,.035,-.035);K.scale.set(.96,.7,.96),K.rotation.x=-.12;const W=new Mt;W.position.set(0,2.22,0),W.rotation.z=-.065,M.add(W);const ne=nt(W,new ht(.58,.64,.055,24),c);ne.rotation.z=.02;const Y=nt(W,new rs(.36,.85,16),c,-.04,.44,-.035);Y.rotation.z=-.2,Y.rotation.x=-.08,nt(W,new Xt(.058,9,7),d,-.22,.82,-.015,!1);const ee=nt(W,new Dt(.335,.042,6,24),d,-.01,.075,0);ee.rotation.x=Math.PI/2,ee.scale.set(1,.95,1);for(const[xe,Ke,Ge,pt]of[[.17,.22,.275,.03],[-.12,.38,.24,.022],[.11,.55,.16,.018]]){const D=nt(W,new as(pt,0),d,xe,Ke,Ge,!1);D.rotation.z=Math.PI/4}const ie=new Mt;ie.position.set(.42,1.52,.03),M.add(ie);const Le=nt(ie,new Qr(.115,.42,6,10),o,.12,-.27,.13);Le.rotation.z=-.44,Le.rotation.x=-.24;const Ce=nt(ie,new Dt(.12,.028,6,18),d,.27,-.48,.23,!1);Ce.rotation.x=Math.PI/2-.24,nt(ie,new Xt(.105,12,10),h,.31,-.52,.27);const Ze=new Mt;Ze.position.set(-.42,1.52,.03),M.add(Ze);const Ye=nt(Ze,new Qr(.115,.38,6,10),o,-.12,-.16,.23);Ye.rotation.z=.48,Ye.rotation.x=-.95;const tt=nt(Ze,new Dt(.11,.026,6,18),d,-.25,-.27,.47,!1);tt.rotation.x=Math.PI/2-.95,nt(Ze,new Xt(.1,12,10),h,-.29,-.3,.54);const $=nd(i,s);$.position.set(-.48,1.42,.68),$.rotation.set(-.12,.08,-.1),M.add($);const J=new Mt;J.position.set(.72,0,.25),J.rotation.z=-.075,J.rotation.x=.08,M.add(J);const Z=nt(J,new ht(.038,.062,2.45,8),g,0,1.26,0);Z.rotation.z=.025,nt(J,new Xt(.09,10,8),g,.055,1.56,.01).scale.set(1.25,1.5,1);const ae=nt(J,new Dt(.18,.025,6,20),d,0,2.54,0,!1);ae.rotation.y=.25;for(const xe of[-1,1]){const Ke=nt(J,new rs(.045,.31,6),d,xe*.126,2.59,0,!1);Ke.rotation.z=xe*-.45}const de=nt(J,new as(.135,0),f,0,2.58,.015,!1),ze=nt(J,new Xt(.055,10,8),m,0,2.58,.02,!1);ze.scale.set(.58,.58,.58),ze.material=new Wt({color:16777215,transparent:!0,opacity:.5,toneMapped:!1});const Ae=new Ls(e.glow,2.4,4.2,2);Ae.position.set(0,2.58,.25),J.add(Ae);const Re=new Wt({color:15320183,transparent:!0,opacity:0,blending:qt,depthWrite:!1,side:jt,toneMapped:!1}),ke=new At(new Ks(.72,.79,48),Re);ke.rotation.x=-Math.PI/2,ke.position.y=.025,r.add(ke);const Ue=new At(new Ks(.9,.92,48),Re.clone());Ue.rotation.x=-Math.PI/2,Ue.position.y=.026,r.add(Ue);const Se={root:r,body:M,headGroup:I,hatGroup:W,armLeft:ie,armRight:Ze,staff:J,staffCrystal:de,staffCrystalMaterial:f,staffCrystalLight:Ae,fan:$,aura:ke,auraOuter:Ue,castEnergy:0,hitEnergy:0,turn:!1,targeted:!1,isLocal:n,seed:a,palette:e,baseGlow:1.75,baseEmissive:1.35,handCount:s};return Se.setHandCount=xe=>{var pt;const Ke=Math.max(1,Math.min(5,xe));if(Ke===Se.handCount)return;for(Se.handCount=Ke;$.children.length>0;){const D=$.children[0];$.remove(D),(pt=D.geometry)==null||pt.dispose()}const Ge=nd(i,Ke);for(;Ge.children.length>0;)$.add(Ge.children[0])},Se.cast=(xe=1)=>{Se.castEnergy=Math.max(Se.castEnergy,xe)},Se.hurt=()=>{Se.hitEnergy=1},Se.update=(xe,Ke)=>{const Ge=Math.sin(xe*1.28+a),pt=Math.sin(xe*.62+a*1.9),D=Se.castEnergy,Ut=1-Math.exp(-Ke*6);Se.castEnergy=Math.max(0,Se.castEnergy-Ke*.78),Se.hitEnergy=Math.max(0,Se.hitEnergy-Ke*1.8),M.position.y=Ge*.018+Math.sin(xe*2.2+D*3)*D*.035,M.rotation.z=Math.sin(xe*.82+a*2.2)*.018,M.rotation.x=-D*.075+Math.sin(xe*.57+a)*.012,M.position.x=Math.sin(xe*38+a)*Se.hitEnergy*.035,I.rotation.y=Math.sin(xe*.42+a)*.13,I.rotation.z=Math.sin(xe*.56+a*1.5)*.04+pt*.015,I.position.y=2.02+Ge*.007,W.rotation.z=-.065+Math.sin(xe*.9+a)*.026-D*.05,W.rotation.x=Math.sin(xe*.66+a*2)*.02,W.position.y=2.22+Ge*.006,ie.rotation.x=Math.sin(xe*1.03+a)*.045-D*1.22,ie.rotation.z=-D*.2,Ze.rotation.x=Math.sin(xe*1.03+a+1)*.032-D*.15,Ze.rotation.z=Math.sin(xe*.85+a)*.025,$.position.y=1.42+Ge*.02+Math.sin(xe*1.4+a)*.006,$.rotation.z=-.1+Math.sin(xe*.9+a)*.04+D*.07,$.rotation.x=-.12-D*.12,J.rotation.x=.08-D*.5,J.rotation.z=-.075+Math.sin(xe*.9+a)*.012-D*.04,J.position.y=Math.sin(xe*1.05+a+.6)*.018+D*.05;const lt=.05+Math.sin(xe*1.8+a)*.025+D*.24;Se.staffCrystal.rotation.y=xe*(.7+D*3.5)+a,Se.staffCrystal.position.y=2.58+lt,Se.staffCrystal.rotation.z=xe*.23,Se.staffCrystalMaterial.emissiveIntensity=Se.baseEmissive+Ge*.3+D*3.2,Se.staffCrystalLight.intensity=Se.baseGlow+Ge*.26+D*8.5;const C=Se.targeted?16741978:15320183;Se.aura.material.color.setHex(C),Se.auraOuter.material.color.setHex(C);const v=.5+Math.sin(xe*4.2+a)*.5,B=Se.targeted?.86:Se.turn?.52+v*.2:0;Se.aura.material.opacity+=(B-Se.aura.material.opacity)*Ut,Se.auraOuter.material.opacity+=((Se.targeted?.22+v*.22:Se.turn?.15:0)-Se.auraOuter.material.opacity)*Ut,Se.aura.scale.setScalar(1+(Se.targeted?Math.sin(xe*4.2+a)*.04:0)),Se.auraOuter.scale.setScalar(1+Math.sin(xe*2.5+a)*.025)},Se}const ft=1.08,zs=Math.PI*2;function Ve(i,e,{castShadow:t=!1,receiveShadow:n=!1}={}){const s=new At(i,e);return s.castShadow=t,s.receiveShadow=n,s}function Fn(i,e,t,n,s,r=0,a=0,o=0){const l=Ve(new ha(i,e,t,3,n),s,{castShadow:!0,receiveShadow:!0});return l.position.set(r,a,o),l}function G_(i,e){return Ve(new ht(.46,.58,i,10,1),e,{castShadow:!0,receiveShadow:!0})}function ks(i,e,t,n,s,r,a=16757082){const o=i.glowTexture,l=new fs(new Li({map:o,color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:qt,toneMapped:!1}));l.position.set(t,n,s),l.scale.set(r*.58,r*1,1),l.renderOrder=4,e.add(l);const c=new fs(new Li({map:o,color:16773823,transparent:!0,opacity:.95,depthWrite:!1,blending:qt,toneMapped:!1}));return c.position.set(t,n+r*.02,s+.01),c.scale.set(r*.22,r*.48,1),c.renderOrder=5,e.add(c),{outer:l,core:c,baseScale:r,phase:Math.random()*zs}}function V_(i){const e=new Mt;e.name="DungeonTable";const t=N_(i.maxAniso);t.repeat.set(3,2);const n=D_(i.maxAniso),s=new Tt({color:7162415,map:t,roughness:.46,metalness:.12,envMapIntensity:.35}),r=new Tt({color:13211983,roughness:.3,metalness:.9,envMapIntensity:1.1}),a=new Tt({color:1973275,roughness:.64,metalness:.6,envMapIntensity:.55}),o=Ve(new ht(2.32,3.15,.82,48,1),s,{castShadow:!0,receiveShadow:!0});o.scale.set(1,1,.7),o.position.set(0,.43,0),e.add(o);const l=Ve(new ht(3.18,3.44,.16,48,1),s,{castShadow:!0,receiveShadow:!0});l.scale.set(1,1,.7),l.position.set(0,.13,0),e.add(l);const c=Ve(new ht(1,1,.29,96,1),s,{castShadow:!0,receiveShadow:!0});c.scale.set(4.98,1,3.13),c.position.y=ft-.145,e.add(c);const d=Ve(new ht(1,1,.035,96,1),new Tt({map:n,color:8235158,roughness:.93,metalness:.02,envMapIntensity:.22}),{receiveShadow:!0});d.scale.set(4.57,1,2.79),d.position.y=ft+.018,e.add(d);for(const[_,m,f,M]of[[1,.055,.055,r],[.986,.026,.022,a]]){const w=Ve(new Dt(_,m,12,160),M,{castShadow:!1});w.rotation.x=Math.PI/2,w.scale.set(4.82,3.04,1),w.position.y=ft+f,e.add(w)}const h=Ve(new Dt(1,.075,12,160),r);h.rotation.x=Math.PI/2,h.scale.set(4.78,3,1),h.position.y=ft-.3,e.add(h);for(let _=0;_<40;_+=1){const m=_/40*zs,f=Ve(new Xt(.037,8,6),r);f.position.set(Math.cos(m)*4.82,ft+.04,Math.sin(m)*3.04),e.add(f)}const u=F_(i.maxAniso),p=Ve(new Vt(2,2),new Wt({map:u,color:16767370,transparent:!0,opacity:.62,depthWrite:!1,blending:qt,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=-.08,p.scale.set(3.35,2.02,1),p.position.set(0,ft+.041,0),p.renderOrder=2,e.add(p);const g=p.clone();g.material=p.material.clone(),g.material.color.set(8380415),g.material.opacity=.42,g.scale.set(2.95,1.78,1),g.position.y=ft+.044,e.add(g);for(let _=0;_<3;_+=1){const m=Ve(new oa(.18,24),new Wt({color:_===0?16762989:7329511,transparent:!0,opacity:.14,blending:qt,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.set(_===0?0:_===1?-.95:.95,ft+.046,_===0?-.1:.42),e.add(m)}return{group:e,arcane:p,arcaneInner:g}}function W_(i){const e=new Mt,t=new Tt({color:13212757,roughness:.34,metalness:.88,envMapIntensity:1.05});new Tt({color:2235674,roughness:.64,metalness:.58,envMapIntensity:.55});const n=new Tt({color:15325106,roughness:.76,metalness:.02}),s=new Tt({color:13285777,roughness:.94}),r=new Tt({map:z_(i.maxAniso),color:12162687,roughness:.66,metalness:.08}),a=new Tt({color:4920864,roughness:.88}),o=new Mt,l=Fn(1,.12,1.34,.045,r);l.rotation.y=.46,o.add(l);const c=Fn(.88,.15,1.22,.04,s,.035,.02,.02);c.rotation.y=.46,o.add(c);const d=Fn(1,.055,1.34,.03,r,-.035,.12,-.03);d.rotation.y=.46,o.add(d);const h=Ve(new Dt(.09,.022,6,16,Math.PI),t);h.rotation.set(0,.46,Math.PI/2),h.position.set(.17,.07,.55),o.add(h),o.position.set(-3.45,ft+.16,1.52),o.rotation.y=.08,e.add(o);const u=new Mt,p=[[-3.86,.28,.62,.085,.55],[-3.66,.2,.5,.065,.39],[-3.94,.19,.27,.055,.36]];for(const[T,R,U,I]of p){const z=Ve(new ht(I*.88,I,U,12),n,{castShadow:!0});z.position.set(T,ft+U/2,R),u.add(z);const L=Ve(new ht(I*2.1,I*2.4,.035,16),t,{castShadow:!0});L.position.set(T,ft+.025,R),u.add(L),u.add(ks(i,u,T,ft+U+.11,R,.53))}e.add(u);const g=new Mt,_=Ve(new ht(.22,.33,.16,18),t,{castShadow:!0});_.position.set(3.68,ft+.1,1.16),g.add(_);const m=Ve(new ht(.13,.18,.18,16),t,{castShadow:!0});m.position.set(3.68,ft+.25,1.16),g.add(m);const f=new df({color:7327202,roughness:.08,metalness:.05,transmission:.32,thickness:.5,transparent:!0,opacity:.88,emissive:2069934,emissiveIntensity:.85,clearcoat:1,envMapIntensity:1.3}),M=Ve(new Xt(.34,24,18),f);M.position.set(3.68,ft+.66,1.16),g.add(M);const w=new fs(new Li({map:i.glowTexture,color:6543597,transparent:!0,opacity:.28,depthWrite:!1,blending:qt,toneMapped:!1}));w.position.set(3.68,ft+.66,1.16),w.scale.set(1.5,1.5,1),g.add(w),e.add(g);const S=Ve(new ht(.07,.095,.22,12),n,{castShadow:!0});S.position.set(3.97,ft+.105,.68),e.add(S),e.add(ks(i,e,3.97,ft+.29,.68,.48));for(let T=0;T<7;T+=1){const R=Ve(new ht(.08,.08,.018,16),t),U=T*1.63,I=.28+T%3*.1;R.position.set(3.3+Math.cos(U)*I*.75,ft+.035+T%2*.014,.55+Math.sin(U)*I),R.rotation.y=T*.7,e.add(R)}const E=new Mt;for(let T=0;T<3;T+=1){const R=Fn(1.1-T*.08,.16,.8,.035,T===1?a:r,(T-1)*.04,1.03+T*.155,-4.45);R.rotation.y=-.28+T*.16,E.add(R)}e.add(E);const b=new Mt,A=new Tt({color:4071704,roughness:.6,metalness:.1});b.add(Fn(1.22,.58,.75,.07,A,0,.37,0));const x=Ve(new ht(.38,.38,1.22,20,1,!1,0,Math.PI),A,{castShadow:!0,receiveShadow:!0});x.rotation.z=Math.PI/2,x.position.y=.66,b.add(x);for(const T of[-.4,.4])b.add(Fn(.1,.64,.79,.025,t,T,.38,0));return b.add(Fn(.17,.21,.06,.025,t,0,.48,.39)),b.position.set(-4.45,.72,-3.65),b.rotation.y=.46,e.add(b),e}function X_(i,e){const t={lights:[],flames:[],banners:[],beams:[],dust:null};i.background=new We(198409),i.fog=new gl(330512,.026);const n=new _f(5602188,1970699,.42);i.add(n);const s=Jd({seed:23,rows:9,cols:6,palette:["#252a34","#2c2d38","#1e242d","#33323a","#282831","#233038"],moss:.26,repeat:[4,2],anisotropy:e.maxAniso}),r=L_(e.maxAniso),a=new Tt({map:s,color:9016994,roughness:.95,metalness:.02,envMapIntensity:.3}),o=new Tt({map:s,color:7238781,roughness:.92,metalness:.03,envMapIntensity:.25}),l=new Tt({color:2237227,roughness:.94,metalness:.03,envMapIntensity:.22}),c=new Tt({color:1973538,roughness:.62,metalness:.65,envMapIntensity:.62}),d=new Tt({color:12160076,roughness:.32,metalness:.9,envMapIntensity:1.1}),h=new Tt({map:r,color:8292243,roughness:.93,metalness:.04,envMapIntensity:.25}),u=Ve(new Vt(30,26),h,{receiveShadow:!0});u.rotation.x=-Math.PI/2,u.position.set(0,0,-.8),i.add(u);const p=Nr(0,e.maxAniso),g=new Tt({map:p,color:9926263,roughness:.96,metalness:.02}),_=Ve(new Vt(3.6,15),g,{receiveShadow:!0});_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI,_.position.set(0,.008,-2.4),i.add(_);const m=Ve(new Vt(27,12),a,{receiveShadow:!0});m.position.set(0,5.6,-7.5),i.add(m);for(const Z of[-1,1]){const oe=Ve(new Vt(20,12),a,{receiveShadow:!0});oe.position.set(Z*11.2,5.6,-2),oe.rotation.y=Z*-Math.PI/2,i.add(oe)}const f=Ve(new Vt(28,24),l);f.position.set(0,11,-1.8),f.rotation.x=Math.PI/2,i.add(f);for(const Z of[-6.2,-2.6,1]){const oe=Ve(new Dt(8.6,.28,8,48,Math.PI),l);oe.position.set(0,3,Z),oe.rotation.z=0,oe.scale.set(1,.84,1),i.add(oe)}const M=[[-6.45,-5.25,.93],[6.45,-5.25,.93],[-7.8,-1.45,1.06],[7.8,-1.45,1.06]];for(const[Z,oe,ae]of M){const de=G_(7.2*ae,o);de.position.set(Z,3.6*ae,oe),i.add(de);const ze=Ve(new ht(.68,.86,.45,10),o,{receiveShadow:!0,castShadow:!0});ze.position.set(Z,.22,oe),i.add(ze);const Ae=Ve(new ht(.85,.55,.42,10),o,{castShadow:!0});Ae.position.set(Z,7.22*ae,oe),i.add(Ae);const Re=Ve(new Dt(.55,.055,6,24),d);Re.rotation.x=Math.PI/2,Re.position.set(Z,1.08,oe),i.add(Re);const ke=Re.clone();ke.position.y=5.92,i.add(ke)}const w=new Mt,S=Ve(new Dt(2.2,.3,10,64,Math.PI),o,{castShadow:!0});S.position.set(0,4.05,-7.16),w.add(S);const E=Ve(new Dt(1.8,.13,8,64,Math.PI),l);E.position.set(0,4.05,-7.02),w.add(E);for(const Z of[-1,1]){const oe=Fn(.6,4.1,.56,.1,o,Z*2.2,2.02,-7.1);w.add(oe);const ae=Fn(.82,.28,.72,.07,o,Z*2.2,4.05,-7.02);w.add(ae);const de=Fn(.07,3.5,.05,.02,d,Z*2.2,2,-6.78);w.add(de)}i.add(w);const b=B_(e.maxAniso),A=Ve(new oa(1.42,64),new Wt({map:b,color:10733567,transparent:!0,toneMapped:!1}));A.position.set(0,5.14,-7.33),i.add(A);const x=new fs(new Li({map:e.glowTexture,color:5539301,transparent:!0,opacity:.26,depthWrite:!1,blending:qt,toneMapped:!1}));x.position.set(0,5.14,-7.18),x.scale.set(5.2,5.2,1),i.add(x);const T=Ve(new Dt(1.48,.11,12,64),o);T.position.set(0,5.14,-7.32),i.add(T);const R=Ve(new Dt(1.55,.025,8,64),d);R.position.set(0,5.14,-7.26),i.add(R);for(const Z of[-1,1]){const oe=Ve(new Vt(.66,2.25),new Wt({map:Nr(1,e.maxAniso),color:9353449,transparent:!0,opacity:.8,toneMapped:!1}));oe.position.set(Z*3.25,5.03,-6.6),i.add(oe)}const U=[Nr(0,e.maxAniso),Nr(2,e.maxAniso)];for(const Z of[-1,1]){const oe=new Vt(1.18,2.72,12,12),ae=oe.attributes.position;for(let Ae=0;Ae<ae.count;Ae+=1){const Re=ae.getX(Ae),ke=ae.getY(Ae);ae.setZ(Ae,Math.sin(Re*3.4)*.07+Math.sin(ke*2.3+Re)*.035)}oe.computeVertexNormals();const de=Ve(oe,new Tt({map:Z<0?U[0]:U[1],roughness:.86,metalness:.1,side:jt,emissive:Z<0?2362135:1707812,emissiveIntensity:.65}));de.position.set(Z*3.95,4.86,-7.02),i.add(de),t.banners.push({mesh:de,phase:Z*1.4});const ze=Ve(new ht(.055,.055,1.42,10),d);ze.rotation.z=Math.PI/2,ze.position.set(Z*3.95,6.25,-6.99),i.add(ze);for(const Ae of[-1,1]){const Re=Ve(new Xt(.075,10,8),d);Re.position.set(Z*3.95+Ae*.73,6.25,-6.99),i.add(Re)}}for(const Z of[-1,1]){const oe=new Mt,ae=Ve(new ht(.07,.1,1.1,8),c,{castShadow:!0});ae.rotation.x=Math.PI/2.6,ae.position.set(Z*5.95,3.52,-6.65),oe.add(ae);const de=Ve(new ht(.22,.13,.25,10),c,{castShadow:!0});de.position.set(Z*5.95,3.88,-6.15),oe.add(de),oe.add(ks(e,oe,Z*5.95,4.17,-6.15,.85)),i.add(oe);const ze=new Ls(16750933,28,11,2);ze.position.set(Z*5.72,3.94,-5.55),i.add(ze),t.flames.push({sprites:oe.children.filter(Ae=>Ae.isSprite),light:ze,base:28,seed:Z*2.1})}const I=new Mt,z=Ve(new Dt(1.58,.075,10,64),c,{castShadow:!0});z.rotation.x=Math.PI/2,z.position.y=6.24,I.add(z);const L=Ve(new Dt(.98,.04,8,48),d);L.rotation.x=Math.PI/2,L.position.y=6.12,I.add(L);for(let Z=0;Z<4;Z+=1){const oe=Z/4*zs+Math.PI/4,ae=Ve(new ht(.018,.018,4.8,5),c);ae.position.set(Math.cos(oe)*.95,8.6,Math.sin(oe)*.95),I.add(ae)}for(let Z=0;Z<8;Z+=1){const oe=Z/8*zs,ae=Math.cos(oe)*1.58,de=Math.sin(oe)*1.58,ze=Ve(new ht(.05,.065,.32,10),new Tt({color:14863779,roughness:.78}));ze.position.set(ae,6.43,de),I.add(ze),I.add(ks(e,I,ae,6.65,de,.45,16757863))}const k=Ve(new ht(.06,.06,4.4,8),c);k.position.y=8.4,I.add(k);const K=Ve(new Ml(.25,0),d);K.position.y=6.04,I.add(K),i.add(I);for(const Z of[-1,1]){const oe=Z*5.15,ae=-2.86,de=new Mt,ze=Ve(new ht(.12,.28,1.45,8),c,{castShadow:!0});ze.position.set(oe,.72,ae),de.add(ze);const Ae=Ve(new ht(.48,.24,.32,12),c,{castShadow:!0});Ae.position.set(oe,1.56,ae),de.add(Ae);const Re=ks(e,de,oe,1.89,ae,1.08,16751183);i.add(de);const ke=new Ls(16743990,38,10,2);ke.position.set(oe*.84,1.98,ae+.25),i.add(ke),t.flames.push({sprites:[Re.outer,Re.core],light:ke,base:38,seed:Z*4.2,baseScale:Re.baseScale})}const W=new Ls(16761979,48,18,2);W.position.set(0,5.9,.3),i.add(W),t.flames.push({sprites:[],light:W,base:48,seed:9.7}),t.chandelier=I;const ne=new Cc(16767146,145,28,.72,.92,2);ne.position.set(1.2,8.5,3.4),ne.target.position.set(0,1,-.15),ne.castShadow=!0,ne.shadow.mapSize.set(e.fastMode?512:1536,e.fastMode?512:1536),ne.shadow.camera.near=2,ne.shadow.camera.far=22,ne.shadow.bias=-35e-5,ne.shadow.normalBias=.025,ne.shadow.radius=3,i.add(ne,ne.target),t.lights.push(ne);const Y=new Cc(6266623,82,24,.62,.95,2);Y.position.set(-2,5.3,-6.3),Y.target.position.set(.1,1.5,.4),i.add(Y,Y.target),t.lights.push(Y);const ee=new Ls(16765346,7,11,2);ee.position.set(-2.8,2.9,4.4),i.add(ee),t.lights.push(ee);const ie=V_(e);i.add(ie.group),t.table=ie,t.props=W_(e),i.add(t.props);const Le=H_();function Ce(Z,oe,ae,de,ze,Ae){const Re=new N(...oe),ke=new N(...Z),Ue=new N().subVectors(ke,Re),Se=Ue.length(),xe=new ht(ae,de,Se,28,1,!0),Ke=new Wt({map:Le,color:ze,transparent:!0,opacity:Ae,depthWrite:!1,blending:qt,side:jt,toneMapped:!1}),Ge=new At(xe,Ke);Ge.position.copy(Re).add(ke).multiplyScalar(.5),Ge.quaternion.setFromUnitVectors(new N(0,1,0),Ue.normalize()),Ge.renderOrder=1,i.add(Ge),t.beams.push({mesh:Ge,baseOpacity:Ae})}Ce([0,6.12,.3],[0,1.06,.2],.28,3.6,16760698,.115),Ce([.1,5.3,-6.6],[-1.3,1.1,.2],.16,2.15,7252223,.075),Ce([.1,5.3,-6.6],[1.65,1.1,.8],.12,1.75,7252223,.05);for(const[Z,oe,ae]of[[-9.5,2.8,-5.6],[9.5,2.8,-5.6],[-8.8,3.7,-3.1],[8.8,3.7,-3.1]]){const de=new fs(new Li({map:e.glowTexture,color:16752726,transparent:!0,opacity:.65,depthWrite:!1,blending:qt,toneMapped:!1}));de.position.set(Z,oe,ae),de.scale.set(.4,.7,1),i.add(de)}const Ze=e.fastMode?90:230,Ye=new Float32Array(Ze*3),tt=new Float32Array(Ze);for(let Z=0;Z<Ze;Z+=1)Ye[Z*3]=(Math.random()-.5)*16,Ye[Z*3+1]=.5+Math.random()*6.5,Ye[Z*3+2]=-5.8+Math.random()*10,tt[Z]=Math.random()*zs;const $=new Ct;$.setAttribute("position",new mn(Ye,3));const J=new Fd($,new xl({map:e.glowTexture,color:16768941,size:.06,transparent:!0,opacity:.42,depthWrite:!1,blending:qt,sizeAttenuation:!0,toneMapped:!1}));return i.add(J),t.dust={points:J,positions:Ye,seeds:tt,count:Ze},t.update=(Z,oe,ae)=>{for(let de=0;de<t.flames.length;de+=1){const ze=t.flames[de],Ae=Math.sin(Z*8.4+ze.seed)*.1+Math.sin(Z*17.3+ze.seed*2.3)*.06+Math.sin(Z*3.2+ze.seed*.7)*.08;if(ze.light&&(ze.light.intensity=ze.base*(1+Ae)),ze.sprites.length>0)for(let Re=0;Re<ze.sprites.length;Re+=1){const ke=ze.sprites[Re],Ue=ze.seed+Re*1.7,Se=Math.sin(Z*11+Ue)*.06,xe=1+Math.sin(Z*9.2+Ue)*.12;ke.userData.baseScale==null&&(ke.userData.baseScale=ke.scale.clone());const Ke=ke.userData.baseScale;ke.scale.set(Ke.x*(1+Se),Ke.y*xe,1),ke.material.opacity=(Re===0?.84:.96)+Math.sin(Z*14+Ue)*.08}}t.table.arcane.rotation.z=-.08+Z*.028,t.table.arcane.material.opacity=.54+Math.sin(Z*1.3)*.09,t.table.arcaneInner.rotation.z=.08-Z*.021,t.table.arcaneInner.material.opacity=.36+Math.sin(Z*1.1+1)*.08,t.chandelier.rotation.y=Math.sin(Z*.17)*.03,t.chandelier.position.x=Math.sin(Z*.55)*.035;for(const de of t.banners)de.mesh.rotation.z=Math.sin(Z*.65+de.phase)*.014;for(const de of t.beams)de.mesh.material.opacity=de.baseOpacity*(.9+Math.sin(Z*.45+de.baseOpacity*80)*.1);if(t.dust){const{positions:de,seeds:ze,count:Ae,points:Re}=t.dust,ke=Re.geometry.attributes.position.array;for(let Ue=0;Ue<Ae;Ue+=1){const Se=ze[Ue];ke[Ue*3]=de[Ue*3]+Math.sin(Z*.11+Se)*.35,ke[Ue*3+1]=de[Ue*3+1]+Math.sin(Z*.19+Se*1.7)*.22+Math.sin(Z*.041+Se)*.18,ke[Ue*3+2]=de[Ue*3+2]+Math.cos(Z*.09+Se)*.2}Re.geometry.attributes.position.needsUpdate=!0}},t}const yi=.74,ns=1.11,is=5,Qa=-1.035,Dr=37,Ur={lobby:{position:new N(0,4.72,9.25),target:new N(0,1.55,-.95)},game:{position:new N(0,3.58,7.35),target:new N(0,1.26,-.58)}},q_=.11,Y_=.26,$_=.035,K_=.14,Z_=.44,J_=.055,Q_=.3,sd=1.3,ja=.064,j_=1.62,ev=2.62,tv=.09,rd=new Vn().setFromEuler(new bn(-Math.PI/2,0,0));function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function nv(i,e,t){return i+(e-i)*t}function iv(i){const e=Qt(i,0,1);return e*e*(3-2*e)}function ad(i){return 1-Math.pow(1-Qt(i,0,1),3)}const od=["A","O","CO","AD","AM","SC","SO","ST","S","E","CA"];function sv(i){return[...i??[]].sort((e,t)=>{const n=od.indexOf(e.categoryCode),s=od.indexOf(t.categoryCode);return n!==s?(n<0?99:n)-(s<0?99:s):(e.name??"").localeCompare(t.name??"")})}function rv(i){var t;let e=i;for(;e!=null;){if(((t=e.userData)==null?void 0:t.seatNumber)!=null)return e.userData.seatNumber;e=e.parent}return null}function av(i,e,t){const n=1+(Math.abs(i)+e)%(Wr.length-1);return Wr[n%Wr.length]}function ov(i){return i<=0?[]:i===1?[[0,-3.26]]:i===2?[[-2.58,-2.64],[2.58,-2.64]]:i===3?[[-3.38,-2.05],[0,-3.42],[3.38,-2.05]]:i===4?[[-3.95,-1.45],[-2.1,-3.12],[2.1,-3.12],[3.95,-1.45]]:Array.from({length:i},(e,t)=>{const n=Math.PI+t/(i-1)*Math.PI;return[Math.cos(n)*4.3,-1+Math.sin(n)*2.5]})}class lv{constructor(e,{onFirstFrame:t=null,reducedMotion:n=!1}={}){this.canvas=e,this.reducedMotion=n,this.onFirstFrame=t,this.width=window.innerWidth,this.height=window.innerHeight,this.time=0,this.lastTimestamp=0,this.mode="lobby",this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.shake=0,this.magesBySeat=new Map,this.rosterKey="",this.localLayoutSeatNumber=null,this.turnSeatNumber=null,this.targetedSeatNumber=null,this.handCards=new Map,this.handOrder=[],this.handInteraction={hoveredId:"",selectedId:"",draggingId:"",dragNdc:null,responseActive:!1,responseCardIds:new Set},this.onHandFrame=null,this.textureCache=new Map,this.centerState=null,this.diceCaption=null,this.particleCursor=0,this.enemyScreenPositions=new Map,this.seatWorldAnchors=new Map,this.cameraState={position:Ur.lobby.position.clone(),target:Ur.lobby.target.clone()},this.renderer=new y_({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=an,this.renderer.toneMapping=sa,this.renderer.toneMappingExposure=1.045,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_d,this.renderer.setClearColor(198409,1);let s="";try{const a=this.renderer.getContext(),o=a.getExtension("WEBGL_debug_renderer_info");o&&(s=String(a.getParameter(o.UNMASKED_RENDERER_WEBGL)||""))}catch{s=""}this.isSoftwareRenderer=/swiftshader|llvmpipe|software/i.test(s);const r=new URLSearchParams(window.location.search);this.fastMode=r.has("fast")||this.reducedMotion||this.isSoftwareRenderer&&!r.has("hq"),this.usePost=!this.fastMode,this.pixelRatio=this.fastMode?.72:Math.min(window.devicePixelRatio||1,1.55),this.fastMode&&(this.renderer.shadowMap.enabled=!1),this.maxAniso=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new fc,this.camera=new cn(Dr,this.width/this.height,.05,90),this.camera.position.copy(this.cameraState.position),this.camera.lookAt(this.cameraState.target),this.scene.add(this.camera),this.glowTexture=k_(),this.cardBackTexture=O_(this.maxAniso),this.textureLoader=new gf,this._buildEnvironmentMap(),this.environment=X_(this.scene,this),this.handLayer=new Mt,this.handLayer.name="PlayerHand",this.camera.add(this.handLayer),this.centerCardGroup=new Mt,this.scene.add(this.centerCardGroup),this.objectLayer=new Mt,this.objectLayer.name="TableObjects",this.scene.add(this.objectLayer),this.tableCardObjects=new Map,this.tableCardOrderBySeat=new Map,this.hoveredTableCardId="",this.handScroll=0,this.handScrollTarget=0,this._buildParticles(),this._buildComposer(),this._onResize=this._onResize.bind(this),this._loop=this._loop.bind(this),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",a=>{a.pointerType!=="touch"&&(this.pointerTarget.x=Qt(a.clientX/this.width*2-1,-1,1),this.pointerTarget.y=Qt(a.clientY/this.height*2-1,-1,1))}),document.addEventListener("pointerleave",()=>{this.pointerTarget.x=0,this.pointerTarget.y=0}),this._onResize(),this.raf=requestAnimationFrame(this._loop)}_buildEnvironmentMap(){const e=new fc;e.background=new We(198153);const t=[[16766881,12,[0,6.2,.5],[5.5,4.4,1]],[16750162,7,[7,2.4,-1],[3,4,1]],[5741014,7.5,[-6,3.4,-3.5],[4,6,1]],[16754268,7.5,[6,3.1,-4],[4,5,1]],[2782822,3.2,[0,.4,2.5],[12,7,1]],[6937588,2.4,[3.8,1.8,2],[2.2,2.2,1]],[2509980,4,[0,5.6,-7.5],[7,3.2,1]]];for(const[r,a,o,l]of t){const c=new Wt({color:new We(r).multiplyScalar(a),side:jt}),d=new At(new Vt(1,1),c);d.position.set(...o),d.scale.set(...l),d.lookAt(0,1.4,0),e.add(d)}const n=new qo(this.renderer);n.compileEquirectangularShader();const s=n.fromScene(e,.04,.1,60);this.envRT=s,this.scene.environment=s.texture,this.scene.environmentIntensity=.48,n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())})}_buildParticles(){const e=this.fastMode?220:520;this.particleCount=e,this.particlePositions=new Float32Array(e*3),this.particleColors=new Float32Array(e*3),this.particleVelocity=new Float32Array(e*3),this.particleLife=new Float32Array(e),this.particleMaxLife=new Float32Array(e),this.particleBaseColor=new Float32Array(e*3);for(let s=0;s<e;s+=1)this.particlePositions[s*3+1]=-100;const t=new Ct;t.setAttribute("position",new mn(this.particlePositions,3)),t.setAttribute("color",new mn(this.particleColors,3));const n=new xl({map:this.glowTexture,size:this.fastMode?.21:.17,transparent:!0,opacity:.92,vertexColors:!0,blending:qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.particles=new Fd(t,n),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_buildComposer(){this.usePost&&(this.composer=new C_(this.renderer),this.composer.addPass(new R_(this.scene,this.camera)),this.bloomPass=new ms(new be(this.width,this.height),.29,.54,.87),this.composer.addPass(this.bloomPass),this.composer.addPass(new I_))}_onResize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.pixelRatio)),this.renderer.setSize(this.width,this.height,!1),this.composer&&this.composer.setSize(this.width,this.height)}setMode(e){this.mode=e}setHandInteraction(e){Object.assign(this.handInteraction,e)}setTurnSeat(e){this.turnSeatNumber=e;for(const[t,n]of this.magesBySeat)n.turn=t===e}setTargetedSeat(e){this.targetedSeatNumber=e;for(const[t,n]of this.magesBySeat)n.targeted=t===e}syncRoster(e,t){var c,d,h;const n=[...e.seats].sort((u,p)=>u.seatNumber-p.seatNumber),s=t??((c=n[0])==null?void 0:c.seatNumber)??null,r=n.map(u=>`${u.seatNumber}:${u.controllerType}:${u.userId}`).join("|")+`#${s}`;if(r===this.rosterKey){for(const u of n){const p=this.magesBySeat.get(u.seatNumber);p&&p.setHandCount(u.handCount??((d=u.hand)==null?void 0:d.length)??0)}return}this.rosterKey=r,this.localLayoutSeatNumber=s;for(const u of this.magesBySeat.values())this.scene.remove(u.root);this.magesBySeat.clear();const a=n.find(u=>u.seatNumber===s)??null,o=n.filter(u=>u.seatNumber!==s);if(a){const u=id(this,Wr[0],{variant:a.seatNumber,isLocal:!0,handCount:a.handCount??((h=a.hand)==null?void 0:h.length)??4});this._placeMage(u,a.seatNumber,"local",-3.05,2.86),this.magesBySeat.set(a.seatNumber,u)}const l=ov(o.length);o.forEach((u,p)=>{var f;const g=id(this,av(p,p),{variant:u.seatNumber,isLocal:!1,handCount:u.handCount??((f=u.hand)==null?void 0:f.length)??4}),[_,m]=l[p]??[0,-3.2];this._placeMage(g,u.seatNumber,"opponent",_,m),this.magesBySeat.set(u.seatNumber,g)}),this.setTurnSeat(this.turnSeatNumber),this.setTargetedSeat(this.targetedSeatNumber)}_placeMage(e,t,n,s,r){e.root.position.set(s,0,r),e.root.rotation.y=Math.atan2(-s,-.35-r),e.root.userData.seatNumber=t,n==="local"&&(e.root.rotation.y=Math.atan2(0-s,-.35-r),e.root.visible=!1),this.scene.add(e.root)}getMage(e){return this.magesBySeat.get(e)??null}getMageChestPosition(e,t=1.42){const n=this.getMage(e);return n?n.root.localToWorld(new N(0,t,.15)):new N(0,1.4,0)}_localEffectPosition(e=1.5){const t=this.camera.aspect<1.05;return new N(t?-.85:-1.85,ft+Math.max(.25,e-.85),.05)}getSeatEffectPosition(e,t=1.42){return e===this.localLayoutSeatNumber?this._localEffectPosition(t):this.getMageChestPosition(e,t)}_getLocalCardStart(){return this.camera.updateWorldMatrix(!0,!1),{position:this.camera.localToWorld(new N(0,-.3,-4.3)),quaternion:this.camera.quaternion.clone()}}projectSeat(e,t=2.88){if(e===this.localLayoutSeatNumber){const a=this._localEffectPosition(t-.55).project(this.camera);return{x:(a.x*.5+.5)*this.width,y:(-a.y*.5+.5)*this.height,visible:a.z<1}}const n=this.getMage(e);if(!n)return null;n.root.updateWorldMatrix(!0,!1);const r=n.root.localToWorld(new N(0,t,0)).clone().project(this.camera);return{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,visible:r.z>-1&&r.z<1}}projectPoint(e){const t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,visible:t.z>-1&&t.z<1}}_normalizePointer(e,t){const n=this.canvas.getBoundingClientRect();return new be((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}_prepareRaycaster(e,t){this.raycaster||(this.raycaster=new Tf);const n=this._normalizePointer(e,t);return this.raycaster.setFromCamera(n,this.camera),{raycaster:this.raycaster,ndc:n}}pickHandCard(e,t){const n=this.handOrder.length;if(n===0)return null;const s=this._handMetrics(),r=yi/2+.015,a=ns/2+.015,o=[[-r,-a],[r,-a],[r,a],[-r,a]],l=[new N,new N,new N,new N],c=[[0,0],[0,0],[0,0],[0,0]];let d=null;for(let h=0;h<n;h+=1){const u=this.handCards.get(this.handOrder[h]);if(!u)continue;const p=this._handBasePose(h,n,s,this.handScroll),g=Math.cos(p.rotation),_=Math.sin(p.rotation);for(let M=0;M<4;M+=1){const[w,S]=o[M];l[M].set(p.x+w*g-S*_,p.y+w*_+S*g,p.z).applyMatrix4(this.camera.projectionMatrix),c[M][0]=(l[M].x*.5+.5)*this.width,c[M][1]=(-l[M].y*.5+.5)*this.height}let m=0,f=!0;for(let M=0;M<4;M+=1){const[w,S]=c[M],[E,b]=c[(M+1)%4],A=(E-w)*(t-S)-(b-S)*(e-w);if(Math.abs(A)<1e-4)continue;const x=A>0?1:-1;if(m===0)m=x;else if(m!==x){f=!1;break}}f&&(d=u)}return d}pickOpponent(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=[];for(const[a,o]of this.magesBySeat)a!==this.localLayoutSeatNumber&&s.push(o.root);const r=n.intersectObjects(s,!0);for(const a of r){const o=rv(a.object);if(o!=null&&o!==this.localLayoutSeatNumber)return o}return null}isOverPlayArea(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=new Qn(new N(0,1,0),-ft),r=new N;return n.ray.intersectPlane(s,r)?Math.abs(r.x)<4.25&&Math.abs(r.z)<2.55:!1}ndcToHandWorld(e){const t=is-.16,n=Math.tan(ya.degToRad(Dr/2))*t;return new N(e.x*n*this.camera.aspect,e.y*n+.06,-t)}_getCardTexture(e){if(!e)return Promise.resolve(null);if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.textureLoader.loadAsync(e).then(n=>(n.colorSpace=an,n.anisotropy=Math.max(4,this.maxAniso),n.needsUpdate=!0,n)).catch(()=>null);return this.textureCache.set(e,t),t}_makeCardMaterial(){return new Wt({color:16777215,transparent:!0,alphaTest:.05,side:jt,toneMapped:!1})}_createHandCard(e){const t=new At(new Vt(yi,ns),this._makeCardMaterial());t.userData={kind:"hand-card",instanceId:e.instanceId},t.renderOrder=10,t.material.depthTest=!1,t.material.depthWrite=!1;const n=new fs(new Li({map:this.glowTexture,color:6540031,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:qt,toneMapped:!1}));n.scale.set(1.28,1.8,1),n.visible=!1,n.renderOrder=4,this.handLayer.add(n,t);const s={instanceId:e.instanceId,card:e,mesh:t,glow:n,position:new N(0,Qa,-is),targetPosition:new N(0,Qa,-is),rotation:0,targetRotation:0,scale:1,targetScale:1,zIndex:0,responseUsable:!1,initialized:!1};return this._getCardTexture(e.imageUrl).then(r=>{if(r==null)return;const a=this.handCards.get(e.instanceId);a!=null&&(a.mesh.material.map=r,a.mesh.material.needsUpdate=!0)}),s}setHand(e){const t=sv(e),n=new Set(this.handOrder),s=new Set(t.map(u=>u.instanceId));for(const[u,p]of[...this.handCards.entries()])s.has(u)||(this.handLayer.remove(p.mesh,p.glow),p.mesh.geometry.dispose(),p.mesh.material.dispose(),p.glow.material.dispose(),this.handCards.delete(u));for(const u of t){const p=this.handCards.get(u.instanceId);p?p.card=u:this.handCards.set(u.instanceId,this._createHandCard(u))}this.handOrder=t.map(u=>u.instanceId),s.has(this.handInteraction.hoveredId)||(this.handInteraction.hoveredId=""),s.has(this.handInteraction.selectedId)||(this.handInteraction.selectedId=""),s.has(this.handInteraction.draggingId)||(this.handInteraction.draggingId="");const r=this.handOrder.some(u=>n.has(u));if(n.size===0||!r){this.handScroll=0,this.handScrollTarget=0;return}const a=this.handOrder.filter(u=>!n.has(u));if(a.length===0)return;const o=this._handMetrics();if(o.maxShift<=1e-4)return;const l=a[a.length-1],d=(this.handOrder.indexOf(l)-(this.handOrder.length-1)/2)*o.spacing,h=d+this.handScrollTarget;if(h>o.centerLimit||h<-o.centerLimit){const u=h>o.centerLimit?o.centerLimit-d:-o.centerLimit-d;this.handScrollTarget=Qt(u,-o.maxShift,o.maxShift)}}_handMetrics(){const t=Math.tan(ya.degToRad(Dr/2))*is*this.camera.aspect,n=this.handOrder.length,s=Qt(t*.16,.28,.48),r=n>1?(n-1)/2*s:0,a=Math.max(.18,t-yi*.5-K_),o=Math.max(0,r-a),l=t*2/Math.max(1,this.width);return{spacing:s,visibleHalfWidth:t,total:n,contentHalf:r,centerLimit:a,maxShift:o,worldPerPixel:l}}_handBasePose(e,t,n,s){const a=(e-(t-1)/2)*n.spacing+s,o=Qa+Math.abs(a)*q_,l=-is-Math.abs(a)*$_,c=-a*Y_;return{x:a,y:o,z:l,rotation:c}}isPointInHandZone(e,t){return-(t/Math.max(1,this.height)*2-1)<-.2}scrollHandByWheel(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=Qt(this.handScrollTarget-e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}scrollHandByDragPixels(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=Qt(this.handScrollTarget+e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}stepHandScroll(e){if(this.handOrder.length===0)return!1;const t=this._handMetrics();if(t.maxShift<=1e-4)return!1;const n=Math.max(.26,t.spacing*2.4);return this.handScrollTarget=Qt(this.handScrollTarget-e*n,-t.maxShift,t.maxShift),!0}getHandScrollInfo(){const e=this._handMetrics(),t=e.maxShift>1e-4,n=t?this.handScrollTarget:0,s=t?this.handScroll:0;return{scrollable:t,canPrev:t&&n<e.maxShift-.002,canNext:t&&n>-e.maxShift+.002,progress:t?Qt((e.maxShift-s)/(2*e.maxShift),0,1):0}}_updateHand(e){var g;const t=this.handOrder,n=t.length;if(n===0){this.handScroll=0,this.handScrollTarget=0;return}const s=this.handInteraction,r=this._handMetrics();this.handScrollTarget=r.maxShift>1e-4?Qt(this.handScrollTarget,-r.maxShift,r.maxShift):0;const a=1-Math.exp(-e*18);this.handScroll+=(this.handScrollTarget-this.handScroll)*a,Math.abs(this.handScrollTarget-this.handScroll)<4e-4&&(this.handScroll=this.handScrollTarget),(g=this.onHandFrame)==null||g.call(this);const o=s.draggingId||s.selectedId||s.hoveredId,l=o?t.indexOf(o):-1,c=s.draggingId&&s.dragNdc?this.ndcToHandWorld(s.dragNdc):null,d=this.camera.aspect,h=Math.tan(ya.degToRad(Dr/2))*is,u=h*d,p=ns/2;for(let _=0;_<n;_+=1){const m=t[_],f=this.handCards.get(m);if(!f)continue;const M=this._handBasePose(_,n,r,this.handScroll);let w=M.x,S=M.y,E=M.z,b=M.rotation,A=1;const x=s.hoveredId===m,T=s.selectedId===m||s.draggingId===m,R=s.draggingId===m;let U=0;if(!R&&!T&&l>=0){const W=Math.abs(_-l);U=Math.exp(-(W*W)/(2*sd*sd)),U<.004&&(U=0)}if(R&&c)w=Qt(c.x,-u+.42,u-.42),S=Qt(c.y,-h+.52,h-.6),E=c.z,b=0,A=1.07;else if(T)S+=.33,E+=.44,b=0,A=1.4;else if(U>0){const W=1+Z_*U,ne=Math.sin(M.rotation),Y=Math.cos(M.rotation),ee=M.x+p*ne,ie=M.y-p*Y,Le=J_*U;w=ee-p*W*ne,S=ie+Le+p*W*Y,E=M.z+Q_*U,b=M.rotation,A=W}f.targetPosition.set(w,S,E),f.targetRotation=b,f.targetScale=A,f.zIndex=T?2e3:x?1700:100+_,f.initialized||(this.reducedMotion?(f.position.copy(f.targetPosition),f.rotation=f.targetRotation,f.scale=f.targetScale):(f.position.set(f.targetPosition.x,f.targetPosition.y-.46,f.targetPosition.z+.12),f.rotation=f.targetRotation*.75,f.scale=f.targetScale*.9),f.initialized=!0);const I=1-Math.exp(-e*(R?28:T||x||U>.02?20:17));f.position.lerp(f.targetPosition,I),f.rotation+=(f.targetRotation-f.rotation)*I,f.scale+=(f.targetScale-f.scale)*I,f.mesh.position.copy(f.position),f.mesh.rotation.z=f.rotation;const z=x&&!R&&!s.selectedId?this.pointer.y*.055:0,L=x&&!R&&!s.selectedId?this.pointer.x*.085:0;f.mesh.rotation.x+=(z-f.mesh.rotation.x)*I,f.mesh.rotation.y+=(L-f.mesh.rotation.y)*I,f.mesh.scale.setScalar(f.scale),f.mesh.renderOrder=f.zIndex;const k=s.responseActive&&s.responseCardIds.has(m),K=s.responseActive&&!k&&m!==s.hoveredId&&m!==s.selectedId;if(f.responseUsable=k,f.mesh.material.color.setScalar(K?.42:1),f.mesh.material.opacity=K?.7:1,f.glow.visible=k,k){const W=.5+Math.sin(this.time*5+_)*.5;f.glow.material.opacity=.42+W*.28,f.glow.position.copy(f.position),f.glow.position.z-=.035,f.glow.renderOrder=f.zIndex-1,f.glow.scale.set(1.22+W*.06,1.72+W*.08,1)}}}async showPlayedCard(e,t){var p,g;if(e==null){this.clearCenterCard();return}if(((g=(p=this.centerState)==null?void 0:p.card)==null?void 0:g.instanceId)===e.instanceId)return;this.clearCenterCard();const n=new At(new Vt(yi,ns),this._makeCardMaterial());n.material.color.setHex(14142905),n.renderOrder=3,this.centerCardGroup.add(n);const s=this.getMage(t),r=t===this.localLayoutSeatNumber,a=r?this._getLocalCardStart():null,o=a?a.position:s?this.getMageChestPosition(t,1.55):new N(0,2.2,-1.2),l=new N(0,ft+.07,-.08),c=new Vn().setFromEuler(new bn(-Math.PI/2,0,0)),d=a?a.quaternion:s?new Vn().setFromEuler(new bn(-.14,s.root.rotation.y,0)):c.clone();n.position.copy(o),n.quaternion.copy(d),n.scale.setScalar(.82);const h={card:e,actorSeatNumber:t,mesh:n,elapsed:0,duration:this.reducedMotion?1:.76,start:o.clone(),finalPosition:l,startQuaternion:d,finalQuaternion:c,arrived:!1};if(this.centerState=h,s){s.cast(1);const _=r?this.getSeatEffectPosition(t,1.65):this.getMageChestPosition(t,2.55);this.spawnBurst(_,s.palette.glow,12,{upward:!0,speed:.65,duration:.65})}const u=await this._getCardTexture(e.imageUrl);this.centerState===h&&u&&(n.material.map=u,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}clearCenterCard(){this.centerState&&(this.centerCardGroup.remove(this.centerState.mesh),this.centerState.mesh.geometry.dispose(),this.centerState.mesh.material.dispose(),this.centerState=null)}_updateCenterCard(e){const t=this.centerState;if(!t)return;t.elapsed+=e;const n=Qt(t.elapsed/t.duration,0,1),s=ad(n);t.mesh.position.lerpVectors(t.start,t.finalPosition,s),t.mesh.position.y+=Math.sin(n*Math.PI)*.82,t.mesh.quaternion.slerpQuaternions(t.startQuaternion,t.finalQuaternion,iv(n)),t.mesh.rotation.z+=Math.sin(n*Math.PI)*.1,t.mesh.scale.setScalar(nv(.82,1,s)),!t.arrived&&n>=1&&(t.arrived=!0,this.spawnBurst(t.finalPosition.clone().add(new N(0,.12,0)),16766083,16,{upward:!0,speed:.6,duration:.55}))}_getObjectAnchor(e){if(e===this.localLayoutSeatNumber)return this.camera.aspect<1.05?new N(-.85,ft+ja,.05):new N(-1.85,ft+ja,.05);const t=this.getMage(e);if(!t)return null;const n=t.root.position.x,s=t.root.position.z,r=Math.hypot(n,s)||1,a=Math.min(j_,Math.max(.45,r-.2));return new N(n-n/r*a,ft+ja,s-s/r*a)}_createTableObject(e,t){var d;const n=new At(new Vt(yi,ns),this._makeCardMaterial());n.userData={kind:"table-object",instanceId:e.instanceId,seatNumber:t},n.material.color.setHex(14142905);const s=this.getMage(t),r=t===this.localLayoutSeatNumber?this._getLocalCardStart():null,a=r?r.position:s?this.getMageChestPosition(t,1.55):new N(0,ft+.5,-1.2),o=r?r.quaternion:s?new Vn().setFromEuler(new bn(-.14,s.root.rotation.y,0)):rd.clone();n.position.copy(a),n.quaternion.copy(o),n.scale.setScalar(.62),n.renderOrder=20,this.objectLayer.add(n);const l=new At(new Vt(1,1),new Wt({map:this.glowTexture,color:((d=s==null?void 0:s.palette)==null?void 0:d.glow)??15121778,transparent:!0,opacity:0,depthWrite:!1,blending:qt,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.renderOrder=12,this.objectLayer.add(l);const c={card:e,seatNumber:t,mesh:n,glow:l,position:a.clone(),targetPosition:a.clone(),scale:.62,targetScale:.74,glowOpacity:0};return this._getCardTexture(e.imageUrl).then(h=>{if(h==null)return;const u=this.tableCardObjects.get(e.instanceId);u==null||u.mesh!==n||(n.material.map=h,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}),c}_disposeTableObject(e){this.objectLayer.remove(e.mesh,e.glow),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.glow.geometry.dispose(),e.glow.material.dispose()}setTableObjects(e){const t=new Set,n=new Map;for(const s of e??[]){const r=[];for(const a of s.cards??[]){if((a==null?void 0:a.instanceId)==null)continue;t.add(a.instanceId);let o=this.tableCardObjects.get(a.instanceId);o?(o.card=a,o.seatNumber!==s.seatNumber&&(o.seatNumber=s.seatNumber,o.mesh.userData.seatNumber=s.seatNumber)):(o=this._createTableObject(a,s.seatNumber),this.tableCardObjects.set(a.instanceId,o)),r.push(o)}r.length>0&&n.set(s.seatNumber,r)}for(const[s,r]of[...this.tableCardObjects.entries()])t.has(s)||(this._disposeTableObject(r),this.tableCardObjects.delete(s));this.tableCardOrderBySeat=n,t.has(this.hoveredTableCardId)||(this.hoveredTableCardId="")}setTableHover(e){this.hoveredTableCardId=e||""}pickTableCard(e,t){var c,d;const{raycaster:n}=this._prepareRaycaster(e,t),s=[],r=new Map;for(const h of this.tableCardObjects.values())h.mesh.visible&&(s.push(h.mesh),r.set(h.mesh,h));if((c=this.centerState)!=null&&c.mesh&&s.push(this.centerState.mesh),s.length===0)return null;const a=n.intersectObjects(s,!1);if(a.length===0)return null;const o=a[0].object;if(((d=this.centerState)==null?void 0:d.mesh)===o)return{card:this.centerState.card,ownerSeatNumber:this.centerState.actorSeatNumber??null,source:"played"};const l=r.get(o);return l?{card:l.card,ownerSeatNumber:l.seatNumber,source:"object"}:null}_updateTableObjects(e){var t;for(const[n,s]of this.tableCardOrderBySeat){if(s.length===0)continue;const r=this._getObjectAnchor(n);if(r==null)continue;const a=s.length,l=n===this.localLayoutSeatNumber&&this.camera.aspect<1.05?a<=2?.68:a<=4?.58:a<=6?.5:.45:1,c=(a<=2?.8:a<=4?.74:a<=6?.68:a<=8?.62:.55)*l,d=yi*c,h=d*.88,u=a<=1?0:Math.max(.14,Math.min(h,(ev-d)/(a-1))),p=this.getMage(n);for(let g=0;g<a;g+=1){const _=s[g],m=this.hoveredTableCardId===_.card.instanceId,f=r.x+(g-(a-1)/2)*u,M=r.y+g*.006+(m?tv:0);_.targetPosition.set(f,M,r.z),_.targetScale=c*(m?1.08:1);const w=1-Math.exp(-e*(m?14:9));_.position.lerp(_.targetPosition,w),_.scale+=(_.targetScale-_.scale)*w,_.mesh.position.copy(_.position),_.mesh.scale.setScalar(_.scale),_.mesh.quaternion.slerp(rd,1-Math.exp(-e*8)),_.mesh.renderOrder=m?60:20+g;const S=_.position.distanceTo(_.targetPosition),b=Qt(1-S/.7,0,1)*(m?.34:.2);_.glowOpacity+=(b-_.glowOpacity)*(1-Math.exp(-e*8)),((t=p==null?void 0:p.palette)==null?void 0:t.glow)!=null&&_.glow.material.color.setHex(p.palette.glow),_.glow.material.opacity=_.glowOpacity,_.glow.position.set(_.position.x,ft+.05,_.position.z),_.glow.scale.set(yi*_.scale*2.1,ns*_.scale*1.8,1)}}}setSeatGlow(e,t){const n=this.getMage(e);n&&n.cast(t)}inferTone(e){const t=`${(e==null?void 0:e.name)??""} ${(e==null?void 0:e.cardId)??""}`.toLowerCase();if(/fire|flame|feu|inferno|burn|brul|dragon/.test(t))return 16747069;if(/ice|frost|glace|gel|froid|cold|freeze/.test(t))return 8315903;if(/acid|poison|venin|venom|peste|plague/.test(t))return 9298537;if(/lightning|electric|eclair|orage|storm|tempete|foudre/.test(t))return 9160959;if(/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(t))return 12483583;if(/heal|soin|potion|vital|energy|energie|resurrect/.test(t))return 8843182;if(/shield|protection|robe|anneau|ring|resistance|armure|sanctuaire/.test(t))return 15977853;switch(e==null?void 0:e.categoryCode){case"AD":return 16744261;case"AM":return 16735338;case"A":return 8381094;case"O":return 15121778;case"CA":return 7589887;case"SO":return 11110399;case"E":return 16765818;case"SC":return 12159231;default:return 10346495}}triggerCardEffect(e,t,n=[]){const s=this.getMage(t);s&&s.cast(1);const r=this.inferTone(e),a=n.length>0?n:[t];for(const o of a){if(!this.getMage(o))continue;const c=o===this.localLayoutSeatNumber,d=this.getSeatEffectPosition(o,1.52);this.spawnBurst(d,r,26,{upward:/heal|soin|potion|vital|energy|energie/i.test((e==null?void 0:e.name)??""),speed:1.15,duration:.9}),this.spawnRing(d.clone().setY(c?ft+.06:.06),r,.55,.7)}}triggerDamage(e,t){const n=this.getMage(e);n&&n.hurt();const s=e===this.localLayoutSeatNumber,r=this.getSeatEffectPosition(e,1.38);this.spawnBurst(r,16735043,Math.min(46,22+t*2),{speed:1.35,duration:.95}),this.spawnBurst(r.clone().add(new N(0,.2,0)),16765850,8,{speed:.8,duration:.65}),this.spawnRing(r.clone().setY(s?ft+.06:.055),16736840,.72,.75),this.shake=Math.min(1,this.shake+.55)}triggerHeal(e,t){const n=e===this.localLayoutSeatNumber,s=this.getSeatEffectPosition(e,1.45);this.spawnBurst(s,7598240,Math.min(42,18+t*2),{upward:!0,speed:.8,duration:1.1}),this.spawnBurst(s.clone().add(new N(0,.25,0)),16769953,10,{upward:!0,speed:.55,duration:.9}),this.spawnRing(s.clone().setY(n?ft+.06:.055),8188074,.6,.85)}spawnRing(e,t,n=.8,s=.6){const r=new Wt({color:t,transparent:!0,opacity:.75,blending:qt,depthWrite:!1,side:jt,toneMapped:!1}),a=new At(new Ks(.18,.23,40),r);a.rotation.x=-Math.PI/2,a.position.copy(e),a.userData={kind:"ring",age:0,duration:s,grow:n},this.scene.add(a),this.rings??(this.rings=[]),this.rings.push(a)}spawnBurst(e,t,n=20,{speed:s=1,duration:r=.8,upward:a=!1}={}){const o=new We(t);for(let l=0;l<n;l+=1){const c=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particleCount;const d=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1),u=s*(.3+Math.random()*.9),p=Math.sin(h)*Math.cos(d)*u,g=Math.sin(h)*Math.sin(d)*u,_=a?Math.abs(Math.cos(h))*u*.85+.25:Math.cos(h)*u*.55+.36;this.particlePositions[c*3]=e.x+(Math.random()-.5)*.15,this.particlePositions[c*3+1]=e.y+(Math.random()-.5)*.18,this.particlePositions[c*3+2]=e.z+(Math.random()-.5)*.15,this.particleVelocity[c*3]=p,this.particleVelocity[c*3+1]=_,this.particleVelocity[c*3+2]=g,this.particleLife[c]=r*(.62+Math.random()*.48),this.particleMaxLife[c]=this.particleLife[c],this.particleBaseColor[c*3]=o.r,this.particleBaseColor[c*3+1]=o.g,this.particleBaseColor[c*3+2]=o.b}}_updateParticles(e){const t=this.particlePositions,n=this.particleColors;for(let s=0;s<this.particleCount;s+=1){const r=this.particleLife[s];if(r<=0){n[s*3]=0,n[s*3+1]=0,n[s*3+2]=0;continue}const a=r-e;this.particleLife[s]=a;const o=Math.exp(-e*1.9);this.particleVelocity[s*3+1]-=e*1.3,this.particleVelocity[s*3]*=o,this.particleVelocity[s*3+1]*=o,this.particleVelocity[s*3+2]*=o,t[s*3]+=this.particleVelocity[s*3]*e,t[s*3+1]+=this.particleVelocity[s*3+1]*e,t[s*3+2]+=this.particleVelocity[s*3+2]*e;const l=Math.max(0,a/this.particleMaxLife[s]),c=.75+Math.sin(this.time*24+s*7.3)*.25;n[s*3]=this.particleBaseColor[s*3]*l*c,n[s*3+1]=this.particleBaseColor[s*3+1]*l*c,n[s*3+2]=this.particleBaseColor[s*3+2]*l*c}if(this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0,this.rings)for(let s=this.rings.length-1;s>=0;s-=1){const r=this.rings[s];r.userData.age+=e;const a=Qt(r.userData.age/r.userData.duration,0,1),o=r.userData.grow,l=1+ad(a)*o*7.5;r.scale.setScalar(l),r.material.opacity=(1-a)*.75,a>=1&&(this.scene.remove(r),r.geometry.dispose(),r.material.dispose(),this.rings.splice(s,1))}}_updateCamera(e){const t=Ur[this.mode]??Ur.lobby,n=1-Math.exp(-e*2.1);this.cameraState.position.lerp(t.position,n),this.cameraState.target.lerp(t.target,n),this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*Math.min(1,e*2.8),this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*Math.min(1,e*2.8);const s=this.reducedMotion?0:this.pointer.x*.28,r=this.reducedMotion?0:-this.pointer.y*.14,a=this.shake,o=Math.sin(this.time*62)*.05*a,l=Math.cos(this.time*48)*.035*a;this.shake=Math.max(0,this.shake-e*2.5),this.camera.position.set(this.cameraState.position.x+s+o,this.cameraState.position.y+r+l,this.cameraState.position.z);const c=this.cameraState.target;this.camera.lookAt(c.x+s*.12,c.y+r*.15,c.z)}_loop(e){var n;this.raf=requestAnimationFrame(this._loop);const t=this.lastTimestamp===0?1/60:Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e,this.time+=t,this._updateCamera(t),this.environment.update(this.time,t,this.pointer);for(const s of this.magesBySeat.values())s.update(this.time,t);this._updateHand(t),this._updateCenterCard(t),this._updateTableObjects(t),this._updateParticles(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.firstFrameSent||(this.firstFrameSent=!0,(n=this.onFirstFrame)==null||n.call(this))}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const cv=new Set(["action_start","attack_impact","hp_loss","hp_gain"]),dv=new Set(["dice_roll","action_start","attack_impact","hp_loss","hp_gain","turn_start"]),ld={normal:{timeScale:1.25,holdMs:650},fast:{timeScale:2.2,holdMs:350}},Fr={maxPendingBeats:6,maxPendingDice:4,maxBatchEvents:60,maxBatchDice:8};function uv(i){const e=i.reduce((r,a,o)=>a.type==="dice_roll"?o:r,-1);if(e===-1)return i.slice();const t=[],n=[],s=[];return i.forEach((r,a)=>{cv.has(r.type)?n.push(r):a<=e?t.push(r):s.push(r)}),[...t,...n,...s]}function hv(i){let e=null;const t=new Map,n=[];for(const s of i){if(!dv.has(s.type))continue;const r="boxId"in s&&s.boxId!=null?s.boxId:null;r!=null&&(e=r);const a=r??e??"__unboxed__";t.has(a)||(t.set(a,[]),n.push(a)),t.get(a).push(s)}return n.map(s=>({key:s,events:t.get(s)}))}function fv(i){return hv(i).flatMap(e=>uv(e.events))}function pv(i){let e=0;for(const t of i)t.type==="dice_roll"&&(e+=1);return e}function mv(i,e){var t;return((t=i.find(n=>n.seatNumber===e))==null?void 0:t.hp)??0}function Qd(i,e){for(;i.size>e;)i.delete(i.values().next().value)}function gv(i,e,t=[]){var s;const n=new Set;for(const r of t)r.type!=="action_start"||!((s=r.card)!=null&&s.instanceId)||(n.add(r.card.instanceId),Qd(n,64));return{ledger:new Map(i.map(r=>[r.seatNumber,r.hp])),presentedActionCardIds:n,lastPlayedKey:e!=null&&e.card?`${e.card.instanceId}:${e.resolvedAt}`:""}}function _v({freshEvents:i,seats:e,lastPlayedCard:t,plan:n}){var c;const s=new Map(n.ledger),r=new Set(n.presentedActionCardIds);let a=n.lastPlayedKey;const o=[];for(const d of fv(i))switch(d.type){case"dice_roll":o.push({kind:"dice",roll:d});break;case"action_start":(c=d.card)!=null&&c.instanceId&&(r.add(d.card.instanceId),Qd(r,64)),d.card&&o.push({kind:"card",card:d.card,actorSeatNumber:d.actorSeatNumber,targetSeatNumbers:d.targetSeatNumbers??[]});break;case"turn_start":o.push({kind:"turn",seatNumber:d.seatNumber,createdAt:d.createdAt});break;case"hp_loss":case"hp_gain":{if(d.seatNumber==null)break;const h=s.get(d.seatNumber)??mv(e,d.seatNumber),u=Math.max(0,d.amount??0),p=d.type==="hp_loss"?Math.min(u,h):u;if(p<=0)break;s.set(d.seatNumber,d.type==="hp_loss"?h-p:h+p),o.push({kind:"hp",seatNumber:d.seatNumber,delta:d.type==="hp_loss"?-p:p});break}}const l=[];for(const d of e){const h=s.get(d.seatNumber)??d.hp;h!==d.hp&&(l.push({kind:"hp",seatNumber:d.seatNumber,delta:d.hp-h}),s.set(d.seatNumber,d.hp))}if(l.length>0){const d=o.findIndex((h,u)=>h.kind==="turn"&&o.slice(0,u).some(p=>p.kind!=="turn"));d===-1?o.push(...l):o.splice(d,0,...l)}if(t!=null&&t.card){const d=`${t.card.instanceId}:${t.resolvedAt}`;if(d!==a&&(a=d,!r.has(t.card.instanceId))){const h={kind:"card",card:t.card,actorSeatNumber:t.actorSeatNumber,targetSeatNumbers:t.targetSeatNumbers??[]};let u=-1;for(let g=o.length-1;g>=0;g-=1)if(o[g].kind==="turn"){u=g;break}const p=u!==-1?o[u]:null;p!=null&&t.resolvedAt!=null&&p.createdAt!=null&&String(t.resolvedAt)<=String(p.createdAt)?o.splice(u,0,h):o.push(h)}}return{steps:o,plan:{ledger:s,presentedActionCardIds:r,lastPlayedKey:a}}}const wl=String(window.EMMERLAUS_API_BASE||"").replace(/\/+$/,""),vv=String(window.EMMERLAUS_ASSET_BASE||wl||".").replace(/\/+$/,""),Ko="emmerlaus3d.profile.v1",xv=[["sorcellerie","Sorcellerie"],["abondance","Abondance"],["puissance","Puissance"],["communion","Communion"]],Mv=[["invocation","Invocation"],["destin","Destin"],["compagnons","Compagnons"],["allies","Alliés"]],Al="Object targeting is not part of the first 3D table pass yet.",we=i=>document.getElementById(i),ei=we("app"),bt=we("stage"),ot=new Fu,H={lobby:we("lobby"),gameUi:we("gameUi"),nameInput:we("nameInput"),lobbySeats:we("lobbySeats"),addBotBtn:we("addBotBtn"),startBtn:we("startBtn"),startBtnLabel:we("startBtnLabel"),lobbyHint:we("lobbyHint"),roomCode:we("roomCode"),connectionStatus:we("connectionStatus"),expansionList:we("expansionList"),copyInviteBtn:we("copyInviteBtn"),sideCopyInviteBtn:we("sideCopyInviteBtn"),soundBtn:we("soundBtn"),soundLabel:we("soundLabel"),topbarTableLabel:we("topbarTableLabel"),enemyTags:we("enemyTags"),turnBanner:we("turnBanner"),chronicleEntries:we("chronicleEntries"),turnCounter:we("turnCounter"),cardPeek:we("cardPeek"),peekCategory:we("peekCategory"),peekState:we("peekState"),peekName:we("peekName"),peekDescription:we("peekDescription"),localName:we("localName"),localHp:we("localHp"),localHpBar:we("localHpBar"),localPower:we("localPower"),localPortrait:we("localPortrait"),discardZone:we("discardZone"),discardLabel:we("discardLabel"),responseActions:we("responseActions"),passBtn:we("passBtn"),floatLayer:we("floatLayer"),toast:we("toast"),turnHint:we("turnHint"),handNav:we("handNav"),handPrevBtn:we("handPrevBtn"),handNextBtn:we("handNextBtn"),inspectModal:we("inspectModal"),inspectCardWrap:we("inspectCardWrap"),inspectCardImage:we("inspectCardImage"),inspectCategory:we("inspectCategory"),inspectName:we("inspectName"),inspectDescription:we("inspectDescription"),inspectDefense:we("inspectDefense"),inspectReason:we("inspectReason"),inspectPlayBtn:we("inspectPlayBtn"),inspectDiscardBtn:we("inspectDiscardBtn"),inspectHint:we("inspectHint"),specialModal:we("specialModal"),specialTitle:we("specialTitle"),specialBody:we("specialBody"),specialOptions:we("specialOptions"),victoryModal:we("victoryModal"),victoryTitle:we("victoryTitle"),victoryBody:we("victoryBody"),victoryAgainBtn:we("victoryAgainBtn"),webglFallback:we("webglFallback"),modeGate:we("modeGate"),quickDuelBtn:we("quickDuelBtn"),privateDuelBtn:we("privateDuelBtn"),modeStatus:we("modeStatus")},Zo=new URLSearchParams(window.location.search),cd="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Sv(i=5){return Array.from({length:i},()=>cd[Math.floor(Math.random()*cd.length)]).join("")}function yv(){try{const t=JSON.parse(window.localStorage.getItem(Ko)||"null");if(t!=null&&t.userId&&(t!=null&&t.displayName))return t}catch{}const e={userId:typeof crypto.randomUUID=="function"?`wanderer-${crypto.randomUUID()}`:`wanderer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,displayName:`Wanderer ${Math.floor(100+Math.random()*900)}`};return window.localStorage.setItem(Ko,JSON.stringify(e)),e}function bv(i){return i.charAt(0).toUpperCase()+i.slice(1)}let It=(Zo.get("room")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,24);function Cl(i){It=i,Zo.set("room",It);const e=new URL(window.location.href);e.search=Zo.toString(),window.history.replaceState({},"",e.toString())}const Pn=yv();H.nameInput.value=Pn.displayName;const P={joined:!1,token:"",localSeatNumber:null,match:null,seenEventIds:new Set,presentedPlan:{ledger:new Map,presentedActionCardIds:new Set,lastPlayedKey:""},chronicleSignature:"",lastDefenseKey:"",localHand:[],responseActive:!1,responseCardIds:new Set,hoveredCardId:"",hoveredTableCardId:"",selectedCardId:"",targetingMode:!1,dragging:!1,syncInFlight:!1,syncQueued:!1,actionBusy:!1,victoryShown:!1,hintDismissed:!1,inspectAction:null,inspectCardId:"",specialKey:"",specialPickedIds:[]},Us=new Map;let le=null,dd=null,ud=null,hd=null,Pt=null,ln=null,Ei=null,eo="",to={x:0,y:0},wi=0,Js=Promise.resolve(),ds=0,Ai=0,Hs=!1,Xr=0;function Tv(i){return!i||/^(https?:|data:|blob:)/.test(i)?i:`${vv}${i}`}function Mn(i){const e=mu(i,"en");return{...e,imageUrl:Tv(e.imageUrl)}}async function In(i,e={}){const t={...e.headers||{}};e.body!=null&&(t["Content-Type"]="application/json"),P.token&&e.auth!==!1&&(t["x-player-session-token"]=P.token);const n=await fetch(`${wl}${i}`,{...e,headers:t}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`Request failed (${n.status})`);return s}function Ot(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Rl(i){return String(i||"?").trim().split(/\s+/).slice(0,2).map(e=>{var t;return((t=e[0])==null?void 0:t.toUpperCase())||""}).join("")||"?"}function Ev(i,e,t){return e?`<span class="${t}"><img src="${Ot(e)}" alt="" /></span>`:`<span class="${t}">${Ot(Rl(i))}</span>`}function wt(i){H.toast.textContent=i,H.toast.classList.add("is-visible"),window.clearTimeout(dd),dd=window.setTimeout(()=>H.toast.classList.remove("is-visible"),3600)}function fa(i=P.match){return i==null||P.localSeatNumber==null?null:i.seats.find(e=>e.seatNumber===P.localSeatNumber)??null}function kn(i,e){return(i==null?void 0:i.seats.find(t=>t.seatNumber===e))??null}function jr(i,e){var t;return((t=kn(i,e))==null?void 0:t.displayName)??`Seat ${e}`}function wv(){const i=new URL(window.location.href);return i.searchParams.set("room",It),i.hash="",i.toString()}async function Av(){if(!It){wt("Choose a table first, then share its invitation.");return}try{await navigator.clipboard.writeText(wv()),wt("Invitation copied. Send it to your rival.")}catch{wt("Copy failed — share the room code above.")}}function jd(i,{silent:e=!1}={}){P.token=i.playerSessionToken,P.localSeatNumber=i.localSeatNumber,P.joined=!0,H.connectionStatus.classList.add("is-online"),H.connectionStatus.innerHTML="<i></i> Connected to the table",si(i.match,{initial:!0}),e||ot.shuffle(),ea(),Rv()}function Cv(i){le&&le.setTableObjects(((i==null?void 0:i.seats)??[]).map(e=>({seatNumber:e.seatNumber,cards:(e.objects??[]).map(Mn)})))}async function pa({silent:i=!1}={}){try{const e=await In(`/api/matches/${encodeURIComponent(It)}/join`,{method:"POST",auth:!1,body:JSON.stringify({userId:Pn.userId,displayName:Pn.displayName||"Wanderer"})});return jd(e,{silent:i}),{ok:!0}}catch(e){return P.joined=!1,H.connectionStatus.classList.remove("is-online"),H.connectionStatus.innerHTML=`<i></i> ${Ot(e.message||"The table is unreachable")}`,wt(e.message||"Could not join the table."),{ok:!1,error:e.message||"The table is unreachable"}}}let Gt=null,Ps=null;function ea(){if(!(Gt&&Gt.readyState!==EventSource.CLOSED)&&!(!P.joined||!It))try{Gt=new EventSource(`${wl}/api/matches/${encodeURIComponent(It)}/events`),Gt.onopen=()=>{window.clearTimeout(Ps),H.connectionStatus.classList.add("is-online"),H.connectionStatus.innerHTML="<i></i> Connected · listening to the table",Qs()},Gt.onmessage=i=>{try{if(JSON.parse(i.data).type==="cursor_move")return}catch{}Qs()},Gt.onerror=()=>{H.connectionStatus.classList.remove("is-online"),H.connectionStatus.innerHTML="<i></i> Reconnecting to the table…",(Gt==null?void 0:Gt.readyState)===EventSource.CLOSED&&(Gt=null,window.clearTimeout(Ps),Ps=window.setTimeout(()=>{P.joined&&ea()},4e3))}}catch{window.clearTimeout(Ps),Ps=window.setTimeout(()=>{P.joined&&ea()},5e3)}}let fd=null,pd=0;function Rv(){fd==null&&(fd=window.setInterval(()=>{document.hidden||(pd+=1,(Gt==null?void 0:Gt.readyState)===EventSource.OPEN&&pd%3!==0)||Qs()},3e3))}function Pl(){P.joined&&((!Gt||Gt.readyState===EventSource.CLOSED)&&ea(),Xr>0&&Date.now()-Xr>1200&&ds>0&&P.match&&nu(P.match),Xr=0,Qs())}document.addEventListener("visibilitychange",()=>{document.hidden?Xr=Date.now():Pl()});window.addEventListener("focus",Pl);window.addEventListener("pageshow",Pl);async function Qs(){if(!(!P.joined||P.token==="")){if(P.syncInFlight){P.syncQueued=!0;return}P.syncInFlight=!0;try{const i=await In(`/api/matches/${encodeURIComponent(It)}`);si(i)}catch(i){if(/invalid player session|missing player session/i.test(String(i.message))){P.joined=!1,P.token="",pa({silent:!0});return}}finally{P.syncInFlight=!1,P.syncQueued&&(P.syncQueued=!1,Qs())}}}let Il=!1;function js(i,e=""){Il=i,H.quickDuelBtn.disabled=i,H.privateDuelBtn.disabled=i,H.modeGate.classList.toggle("is-busy",i),H.modeStatus.textContent=e}function Pv(i=""){H.modeGate.hidden=!1,js(!1,i)}function eu(){H.modeGate.hidden=!0}async function Iv(){if(!Il){ot.unlock(),js(!0,"Looking for a wandering mage…");try{const i=await In("/api/quick-match",{method:"POST",auth:!1,body:JSON.stringify({userId:Pn.userId,displayName:Pn.displayName||"Wanderer"})});if(!i.roomId)throw new Error("The dungeon did not return a table.");Cl(i.roomId),eu(),jd(i),i.paired&&wt("A rival has taken the open seat. The duel begins!")}catch(i){js(!1,i.message||"The dungeon could not open a table. Try again."),wt(i.message||"Unable to find an open table.")}}}async function Lv(){if(Il)return;ot.unlock(),js(!0,"Opening a private table…"),Cl(Sv());const i=await pa();i.ok?eu():js(!1,i.error||"The table could not be opened. Try again.")}function si(i,{initial:e=!1}={}){var l,c,d;const t=P.match;P.match=i,!e&&(t==null?void 0:t.status)==="lobby"&&i.status==="in_progress"&&i.isQuickMatch===!0&&wt("A wandering mage has taken the open seat. The duel begins!");const n=fa(i),s=i.status==="lobby",r=i.status==="in_progress"||i.status==="finished",a=P.localSeatNumber??((l=i.seats[0])==null?void 0:l.seatNumber)??null;le&&(le.syncRoster(i,a),le.setMode(s?"lobby":"game"),Cv(i)),ei.classList.toggle("is-playing",r),ei.dataset.phase=i.status,H.lobby.hidden=r,H.gameUi.hidden=!r;const o=i.status==="finished"?kn(i,(c=i.game)==null?void 0:c.winnerSeatNumber):null;H.topbarTableLabel.textContent=s?"AWAITING THE PARTY":i.status==="finished"?o!=null&&P.victoryShown?`WINNER · ${o.displayName}`:"THE DUST SETTLES":`TURN ${((d=i.game)==null?void 0:d.turnNumber)??1}`,H.roomCode.textContent=It,s?(le&&le.clearCenterCard(),su(),Nv(i,n),P.lastDefenseKey="",P.victoryShown=!1,Ll(i),H.victoryModal.hidden=!0):(n!=null&&n.hand?P.localHand=n.hand.map(Mn):P.localHand=[],le&&le.setHand(P.localHand),Fv(i,n,{initial:e})),H.victoryModal.hidden=!(i.status==="finished"&&P.victoryShown)}function Nv(i,e){const t=(e==null?void 0:e.isHost)===!0,n=[...i.seats].sort((h,u)=>h.seatNumber-u.seatNumber);document.activeElement!==H.nameInput&&(H.nameInput.value=Pn.displayName);const s=n.map(h=>{const u=h.seatNumber===P.localSeatNumber,p=h.controllerType==="bot",g=p?"Dungeon familiar":h.isHost?"Table host":h.connected?"Wandering mage":"Lost in the dark",_=u?"You":p?"Familiar":h.isHost?"Host":"Guest";return`
      <div class="seat-tile ${u?"seat-tile--you":""} ${p?"seat-tile--bot":""}">
        ${Ev(h.displayName,u?null:h.avatarUrl,"seat-avatar")}
        <div class="seat-copy">
          <span class="seat-name">${Ot(h.displayName)}</span>
          <span class="seat-meta">${Ot(g)}</span>
        </div>
        <span class="seat-badge">${_}</span>
      </div>
    `}).join(""),r=Math.max(0,Math.min(3,i.maxSeats-n.length)),a=Array.from({length:r},()=>`
    <div class="seat-tile seat-tile--empty">
      <span class="seat-avatar">?</span>
      <div class="seat-copy">
        <span class="seat-name">Open seat</span>
        <span class="seat-meta">A rival or a familiar</span>
      </div>
    </div>
  `).join("");H.lobbySeats.innerHTML=s+a,H.addBotBtn.disabled=!(t&&n.length<i.maxSeats);const o=t&&n.length>=2,l=i.isQuickMatch===!0;H.startBtn.disabled=!o,t?n.length<2?H.startBtnLabel.textContent=l?"Waiting for a rival":"Need a second mage":H.startBtnLabel.textContent="Enter the Dungeon":H.startBtnLabel.textContent="Waiting for the host";let c;!e&&i.status!=="lobby"?c="You are watching this duel from the gallery.":t?l&&n.length<2?c="You're at a public Quick Duel table. The duel begins automatically when another wandering mage takes the open seat — or summon a familiar to play now.":n.length<2?c="At least two seats are needed. Summon a familiar to begin.":c=`${n.length} of ${i.maxSeats} seats claimed. The cards are getting impatient.`:l?c="You're seated at a public Quick Duel table. The duel begins automatically.":c="The host will open the table. You can share the invitation while you wait.",H.lobbyHint.textContent=c;const d=[...xv.map(([h,u])=>[h,u,!0]),...Mv.map(([h,u])=>[h,u,!1])];H.expansionList.innerHTML=d.map(([h,u,p])=>{var _;const g=((_=i.enabledExpansions)==null?void 0:_[h])===!0;return`
      <button type="button" class="expansion-toggle ${g?"is-on":""}" data-expansion="${h}" ${p&&t?"":"disabled"} aria-pressed="${g}">
        <span>${Ot(u)}</span>
        <span class="toggle-track" aria-hidden="true"></span>
      </button>
    `}).join("")}function Dv(i,e){var s,r,a;const t=(s=e.game)==null?void 0:s.pendingAction,n=Math.max(1,((a=(r=t==null?void 0:t.card)==null?void 0:r.defenseBand)==null?void 0:a.annulationCardsRequired)??1);return i==="annulation"?`${n>1?"Cancel":"Annul."}${n>1?` ×${n}`:""}`:i==="resistance_accrue"?"Res. Accrue":i==="ordre-demmerlaus"?"Ordre d'Emmerlaus":i==="mirror"?"Mirror":i==="resist"?"Resist":bv(String(i))}function Uv(i,e){var l,c,d;const t=(l=i.game)==null?void 0:l.pendingAction,n=t==null?void 0:t.responders.find(h=>h.seatNumber===P.localSeatNumber),s=(c=i.game)==null?void 0:c.forcedFollowUp,r=(d=i.game)==null?void 0:d.pendingOrdreInterrupt,a=!!(i.status==="in_progress"&&e&&t&&(n==null?void 0:n.state)==="pending"&&r==null),o=new Set;if(a)for(const h of e.hand??[])gu(i,P.localSeatNumber,h)&&o.add(h.instanceId);return{pending:a,ids:o,pendingAction:t,localResponder:n,forced:s,pendingOrder:r}}function Fv(i,e,{initial:t=!1}={}){const n=i.game,s=Uv(i,e);P.responseActive=s.pending,P.responseCardIds=s.ids;const r=(n==null?void 0:n.currentTurnSeatNumber)??null;if(le&&(le.setTurnSeat(r),!P.targetingMode&&!P.dragging&&le.setTargetedSeat(null),le.setHandInteraction({responseActive:P.responseActive,responseCardIds:P.responseCardIds,selectedId:P.targetingMode?P.selectedCardId:"",hoveredId:P.hoveredCardId})),e){H.localName.textContent=e.displayName,H.localHp.textContent=String(Math.max(0,e.hp)),H.localPower.textContent=String(e.powerLevel??1);const a=Math.max(0,Math.min(1,e.hp/Math.max(50,e.hp)));H.localHpBar.style.width=`${Math.round(a*100)}%`,H.localHpBar.parentElement.classList.toggle("is-low",a<=.5&&a>.3),H.localHpBar.parentElement.classList.toggle("is-critical",a<=.3),H.localPortrait.innerHTML=e.avatarUrl?`<img src="${Ot(e.avatarUrl)}" alt="" />`:Ot(Rl(e.displayName))}else H.localName.textContent="Spectating",H.localHp.textContent="—",H.localPower.textContent="—",H.localHpBar.style.width="0%",H.localPortrait.textContent="?";Ov(i),zv(i,e,s),Hv(i),kv(),tu(i,e),Gv(e),Kv(i,{initial:t}),i.status==="finished"?dx():Hs=!1}function Ov(i){var n,s;const e=i.seats.filter(r=>r.seatNumber!==P.localSeatNumber).sort((r,a)=>r.seatNumber-a.seatNumber),t=new Set(e.map(r=>String(r.seatNumber)));for(const[r,a]of Us)t.has(r)||(a.remove(),Us.delete(r));for(const r of e){const a=String(r.seatNumber);let o=Us.get(a);o||(o=document.createElement("div"),o.className="enemy-tag",o.innerHTML=`
        <span class="enemy-avatar"></span>
        <span class="enemy-copy">
          <span class="enemy-name-row"><span data-name></span><span class="enemy-power">✦ <span data-power></span></span></span>
          <span class="enemy-hp-row"><span class="enemy-hp-bar"><i></i></span><span class="enemy-hp-value"></span></span>
        </span>
        <span class="enemy-hand-count"></span>
      `,H.enemyTags.appendChild(o),Us.set(a,o)),o.classList.toggle("enemy-tag--bot",r.controllerType==="bot"),o.classList.toggle("is-turn",((n=i.game)==null?void 0:n.currentTurnSeatNumber)===r.seatNumber),o.classList.toggle("is-target",P.targetingMode&&P.hoveredTargetSeat===r.seatNumber);const l=o.querySelector(".enemy-avatar"),c=r.avatarUrl?`<img src="${Ot(r.avatarUrl)}" alt="" />`:Ot(Rl(r.displayName));(l.dataset.src!==(r.avatarUrl||"")||l.dataset.name!==r.displayName)&&(l.innerHTML=c,l.dataset.src=r.avatarUrl||"",l.dataset.name=r.displayName),o.querySelector("[data-name]").textContent=r.displayName,o.querySelector("[data-power]").textContent=String(r.powerLevel??1);const d=Math.max(0,r.hp),h=Math.max(0,Math.min(1,d/Math.max(50,r.hp))),u=o.querySelector(".enemy-hp-bar");u.querySelector("i").style.width=`${Math.round(h*100)}%`,u.classList.toggle("is-low",h<=.5&&h>.3),u.classList.toggle("is-critical",h<=.3),o.querySelector(".enemy-hp-value").textContent=`${d} HP`,o.querySelector(".enemy-hand-count").textContent=String(r.handCount??((s=r.hand)==null?void 0:s.length)??0)}}function Bv(){if(!(!le||P.match==null||P.match.status==="lobby"))for(const[i,e]of Us){const t=Number(i),n=le.projectSeat(t,3.02);if(!n||!n.visible){e.style.opacity="0";continue}e.style.opacity="1",e.style.left=`${n.x}px`,e.style.top=`${n.y-12}px`}}function fi(i,e,t,n="",s=[],r=null){H.turnBanner.hidden=!1,H.turnBanner.className=`turn-banner ${i?`turn-banner--${i}`:""}`,H.turnBanner.innerHTML=`
    <span class="turn-banner__sigil" aria-hidden="true"></span>
    <span class="turn-banner__eyebrow">${Ot(e)}</span>
    <strong class="turn-banner__primary">${Ot(t)}</strong>
    ${n?`<span class="turn-banner__hint">${Ot(n)}</span>`:""}
    ${s.length>0?`<span class="turn-banner__chips">${s.map(a=>`<span class="turn-banner__chip">${Ot(a)}</span>`).join("")}</span>`:""}
    ${r?`<button type="button" class="turn-banner__action" data-banner-action="${Ot(r.action)}">${Ot(r.label)}</button>`:""}
  `}function zv(i,e,t){var a,o;if(i.status!=="in_progress"||!e){i.status==="in_progress"&&!e?fi("waiting","SPECTATING","The duel is underway.","",[],{label:"Find a new duel",action:"new-duel"}):H.turnBanner.hidden=!0;return}const n=i.game,s=t.pendingAction,r=kn(i,n==null?void 0:n.currentTurnSeatNumber);if(t.pending&&s){const l=jr(i,s.actorSeatNumber),c=[...new Set((n.pendingResponseOptions??[]).map(_=>_.choice))],d=c.filter(_=>_!=="pass").map(_=>Dv(_,i)),h=Math.max(1,((a=s.card.defenseBand)==null?void 0:a.annulationCardsRequired)??1),u=_u(i),p=P.responseCardIds.size===0?u?"No counter card is in your hand — pass to face the spell.":"No counter card is available.":c.includes("annulation")&&h>1?"Use the matching number of Cancellations, or pass.":"Drag a glowing card onto the table, or pass.",g=Sn(s.card.name,"en");fi("defense","DEFENSE WARD",`${l} casts ${g}`,p,d,u?{label:"Pass",action:"pass-defense"}:null);return}if(((o=n==null?void 0:n.forcedFollowUp)==null?void 0:o.actorSeatNumber)===P.localSeatNumber){const l=n.forcedFollowUp;fi("defense","RIPOSTE REQUIRED",`${Sn(l.sourceCardName,"en")} demands a reply.`,l.allowedCategories.join(" / "),[],l.consumeMode===!0?null:{label:"Pass riposte",action:"pass-forced"});return}if(s){const l=(s.responders??[]).filter(c=>c.state==="pending").map(c=>jr(i,c.seatNumber));l.length>0?fi("waiting","DEFENSE WARD",`Waiting for ${l.join(" and ")}.`,Sn(s.card.name,"en")):fi("waiting","RESOLVING",Sn(s.card.name,"en"),"The dungeon holds its breath.");return}if((r==null?void 0:r.seatNumber)===P.localSeatNumber){const l=P.hintDismissed?"":"Drag a card to the table or an enemy mage.";fi("your-turn","YOUR TURN","Choose a card, mage.",l)}else r?r.controllerType==="bot"?fi("waiting","WAITING",`${r.displayName} is weaving a spell…`):fi("waiting","WAITING",`${r.displayName}'s turn.`):H.turnBanner.hidden=!0}function kv(i,e,t){H.responseActions.hidden=!0}function Jo(){P.specialKey="",P.specialPickedIds=[],H.specialModal.hidden=!0,H.specialOptions.innerHTML=""}async function Ft(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await In(`/api/matches/${encodeURIComponent(It)}${i}`,{method:"POST",body:JSON.stringify(e)});Jo(),si(t)}catch(t){wt(t.message||"The table refused that answer."),ot.cancel()}finally{P.actionBusy=!1}}}function xn(i,e,t,n,s={}){if(P.specialKey!==i){P.specialKey=i,s.preservePicked||(P.specialPickedIds=[]),H.specialModal.hidden=!1,H.specialTitle.textContent=e,H.specialBody.textContent=t,H.specialOptions.innerHTML="";for(const r of n){const a=document.createElement("button");if(a.type="button",a.className=`btn-${r.variant==="primary"?"primary":"ghost"}${r.objectClass?` ${r.objectClass}`:""}`,a.disabled=!!r.disabled,r.imageUrl){const l=document.createElement("img");l.src=r.imageUrl,l.alt="",a.appendChild(l)}const o=document.createElement("span");o.textContent=r.label,a.appendChild(o),a.addEventListener("click",r.onClick),H.specialOptions.appendChild(a)}if(s.range){const{min:r,max:a,value:o,label:l}=s.range,c=document.createElement("div");c.className="special-range";const d=document.createElement("input");d.type="range",d.min=String(r),d.max=String(a),d.value=String(o),d.id="specialRange";const h=document.createElement("output");h.textContent=l(o),d.addEventListener("input",()=>{h.textContent=l(Number(d.value))}),c.append(d,h),H.specialOptions.prepend(c)}}}function tu(i,e){var u,p,g,_;const t=i.game;if(i.status!=="in_progress"||!e||!t){Jo();return}const n=t.pendingOrdreInterrupt;if(n!=null&&n.hidden!==!0){const m=n.actorSeatNumber!=null?jr(i,n.actorSeatNumber):"A mage",f=n.cardName?Sn(n.cardName,"en"):"a spell";xn(`ordre:${n.cardName??""}:${n.actorSeatNumber??""}:${n.hidden}`,"Ordre d'Emmerlaus",`${m} is weaving ${f}. The supreme order can interrupt it before it lands.`,[{label:"Interrupt the spell",variant:"primary",onClick:()=>void Ft("/ordre-interrupt",{choice:"cancel"})},{label:"Let it resolve",onClick:()=>void Ft("/ordre-interrupt",{choice:"pass"})}]);return}const s=t.pendingHandInspection;if((s==null?void 0:s.viewerSeatNumber)===P.localSeatNumber){const m=kn(i,s.targetSeatNumber),f=((m==null?void 0:m.hand)??[]).map(M=>Mn(M).name);xn(`inspect:${s.targetSeatNumber}:${s.cardName}`,`${(m==null?void 0:m.displayName)??"Their"} hand`,f.length>0?f.join(" · "):"Their hand is empty.",[{label:"Close the window",variant:"primary",onClick:()=>void Ft("/hand-inspection/ack",{})}]);return}const r=t.pendingPublicHandReveal;if(r&&(r.requiredReadySeatNumbers??[]).includes(P.localSeatNumber)&&!(r.readySeatNumbers??[]).includes(P.localSeatNumber)){const m=(r.targetSeatNumbers??[]).map(f=>{const M=kn(i,f),w=((M==null?void 0:M.hand)??[]).map(S=>Mn(S).name);return`${(M==null?void 0:M.displayName)??`Seat ${f}`}: ${w.join(", ")||"no cards"}`}).join(`
`);xn(`reveal:${r.cardName}:${(r.readySeatNumbers??[]).join(",")}`,Sn(r.cardName,"en"),m||"The hands are laid bare before the table.",[{label:"Ready",variant:"primary",onClick:()=>void Ft("/public-hand-reveal/ack",{})}]);return}const a=t.pendingObjectChoice;if((a==null?void 0:a.chooserSeatNumber)===P.localSeatNumber){const m=kn(i,a.ownerSeatNumber),f=(m==null?void 0:m.displayName)??"your rival",M=Sn(a.cardName,"en");if(a.mode==="choice_swap_hand_or_objects"){xn(`swap:${a.cardName}:${a.ownerSeatNumber}`,"Choose a swap",`You can swap your hand with ${f}, or swap your equipped objects.`,[{label:"Swap hands",variant:"primary",onClick:()=>void Ft("/select-object",{objectInstanceId:"__option_hand"})},{label:"Swap objects",onClick:()=>void Ft("/select-object",{objectInstanceId:"__option_objects"})}]);return}if(a.mode==="choice_hp_or_object"||a.mode==="choice_hp_or_redraw"){const S=a.mode==="choice_hp_or_redraw";xn(`${a.mode}:${a.cardName}:${a.ownerSeatNumber}`,`Choose a loss · ${M}`,S?"Lose 25 HP, or discard your hand and draw a fresh one.":"Lose 25 HP, or allow your rival to take one of your objects.",[{label:"Lose 25 HP",variant:"primary",onClick:()=>void Ft("/select-object",{objectInstanceId:S?"__decision_hp":"__choix_hp"})},{label:S?"Discard and redraw":"Lose an object",onClick:()=>void Ft("/select-object",{objectInstanceId:S?"__decision_redraw":"__choix_object"})}]);return}if(a.mode==="mass_attack_staff_turn"){const S=((u=a.objectOptions)==null?void 0:u.find(A=>A.zone==="object"))??((p=a.objectOptions)==null?void 0:p[0]),E=(a.objectOptions??[]).filter(A=>A!==S),b=[];if(S){const A=Mn(S);b.push({label:`Fire ${A.name}`,imageUrl:A.imageUrl,variant:"primary",objectClass:"object-option",disabled:S.canPlay===!1,onClick:()=>void Ft("/select-object",{objectInstanceId:S.instanceId})})}for(const A of E){const x=Mn(A);b.push({label:`Load ${x.name}`,imageUrl:x.imageUrl,objectClass:"object-option",onClick:()=>void Ft("/select-object",{objectInstanceId:A.instanceId})})}xn(`staff:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(A=>`${A.instanceId}:${A.canPlay}`).join(",")}`,M,a.prompt||"Fire the staff now, or load a compatible card onto it.",b);return}const w={remove:"Choose an object to destroy",steal:"Choose an object to steal",discard_ring:"Choose a ring to discard",consume_power_ring:"Choose a power ring to consume"};xn(`object:${a.mode}:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(S=>S.instanceId).join(",")}`,w[a.mode]??"Choose an object",a.prompt||`Select an object belonging to ${(m==null?void 0:m.displayName)??"your rival"}.`,(a.objectOptions??[]).map(S=>{const E=Mn(S);return{label:E.name,imageUrl:E.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Ft("/select-object",{objectInstanceId:S.instanceId})}}));return}const o=t.pendingBoardResetKeep;if((o==null?void 0:o.chooserSeatNumber)===P.localSeatNumber){xn(`keep:${o.cardName}:${(o.cardOptions??[]).map(m=>m.instanceId).join(",")}`,Sn(o.cardName,"en"),`The board is swept clean. Choose ${o.keepCardCount>1?`${o.keepCardCount} cards`:"a card"} to keep in your hand.`,(o.cardOptions??[]).map(m=>{const f=Mn(m);return{label:f.name,imageUrl:f.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Ft("/board-reset/keep",{cardInstanceId:m.instanceId})}}));return}const l=t.pendingPickpocket;if((l==null?void 0:l.chooserSeatNumber)===P.localSeatNumber){const m=kn(i,l.targetSeatNumber);xn(`pickpocket:${l.cardName}:${(l.cardOptions??[]).map(f=>f.instanceId).join(",")}:${P.specialPickedIds.join(",")}`,Sn(l.cardName,"en"),`Choose ${l.takeCardCount} card${l.takeCardCount===1?"":"s"} from ${(m==null?void 0:m.displayName)??"your rival"}.`,[...(l.cardOptions??[]).map(f=>{const M=Mn(f),w=P.specialPickedIds.includes(f.instanceId);return{label:M.name,imageUrl:M.imageUrl,variant:w?"primary":"ghost",objectClass:"object-option",onClick:()=>{w?P.specialPickedIds=P.specialPickedIds.filter(S=>S!==f.instanceId):P.specialPickedIds.length<l.takeCardCount&&(P.specialPickedIds=[...P.specialPickedIds,f.instanceId]),P.specialKey="",tu(P.match,fa())}}}),{label:`Take ${P.specialPickedIds.length}/${l.takeCardCount}`,variant:"primary",disabled:P.specialPickedIds.length!==l.takeCardCount,onClick:()=>void Ft("/pickpocket",{takeCardInstanceIds:P.specialPickedIds})}],{preservePicked:!0});return}const c=t.pendingSacrificeChoice;if((c==null?void 0:c.actorSeatNumber)===P.localSeatNumber){xn(`sacrifice:${c.cardName}:${c.maxAmount}`,Sn(c.cardName,"en"),`Choose how many life points to offer — up to ${c.maxAmount}.`,[{label:"Offer life",variant:"primary",onClick:()=>{var m;return void Ft("/sacrifice-choice",{amount:Number(((m=document.getElementById("specialRange"))==null?void 0:m.value)??0)})}}],{range:{min:0,max:c.maxAmount,value:Math.min(5,c.maxAmount),label:m=>`${m} HP`}});return}const d=t.pendingSorcellerieSacrificeChoice;if((d==null?void 0:d.actorSeatNumber)===P.localSeatNumber){xn(`sorcellerie:${d.cardName}:${((g=d.duplicateCard)==null?void 0:g.instanceId)??""}`,Sn(d.cardName,"en"),`The witchcraft asks for a duplicate card${d.duplicateCard?`: ${Mn(d.duplicateCard).name}`:""}.`,[{label:"Offer the duplicate",variant:"primary",onClick:()=>void Ft("/sorcellerie-sacrifice-choice",{waiveSacrifice:!1})},{label:"Refuse the sacrifice",onClick:()=>void Ft("/sorcellerie-sacrifice-choice",{waiveSacrifice:!0})}]);return}const h=t.pendingDeathSearch;if((h==null?void 0:h.chooserSeatNumber)===P.localSeatNumber){xn(`death-search:${h.cardName}:${h.selectedCorpseSeatNumber??""}:${(h.cardOptions??[]).map(m=>m.instanceId).join(",")}`,Sn(h.cardName,"en"),((_=h.cardOptions)==null?void 0:_.length)>0?`Choose a card from the fallen (${h.keepCardCount}).`:"The fallen have nothing to offer. Ask another soul, or let the dead rest.",[...(h.corpseOptions??[]).filter(m=>h.selectedCorpseSeatNumber==null).map(m=>({label:`${m.displayName} · ${m.cardCount} cards`,onClick:()=>void Ft("/death-search",{corpseSeatNumber:m.seatNumber})})),...(h.cardOptions??[]).map(m=>{const f=Mn(m);return{label:f.name,imageUrl:f.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Ft("/death-search",{keepCardInstanceIds:[m.instanceId]})}}),{label:"Let the dead rest",onClick:()=>void Ft("/death-search",{decline:!0})}]);return}Jo()}function Hv(i){var a,o,l;const e=vu(i,"en");H.turnCounter.textContent=`Turn ${((a=i.game)==null?void 0:a.turnNumber)??1}`;const t=`${i.instanceId}:${((o=i.game)==null?void 0:o.startedAt)??""}:${e.length}:${((l=e.at(-1))==null?void 0:l.id)??""}`;if(t===P.chronicleSignature)return;const n=H.chronicleEntries,s=n.scrollTop,r=n.scrollHeight<=n.clientHeight+4||n.scrollHeight-n.scrollTop-n.clientHeight<=36;if(P.chronicleSignature=t,e.length===0){n.innerHTML='<p class="chronicle-empty">The cards are still deciding what to become.</p>',n.scrollTop=0;return}n.innerHTML=e.map((c,d)=>`<p class="chronicle-entry${d===e.length-1?" is-latest":""}">${Ot(c.content)}</p>`).join(""),n.scrollTop=r?n.scrollHeight:s}function Gv(i){if(ma(),i==null)return;const e=new Set((i.hand??[]).map(t=>t.instanceId));P.hoveredCardId&&!e.has(P.hoveredCardId)&&(P.hoveredCardId=""),P.selectedCardId&&!e.has(P.selectedCardId)&&gs()}function Vv(i){return P.responseActive?P.responseCardIds.has(i.instanceId)?["Defense available","is-response"]:["Cannot defend with this",""]:i.canPlay?["Ready to cast","is-playable"]:["Cannot be played now",""]}function ma(){const i=P.hoveredCardId?P.localHand.find(n=>n.instanceId===P.hoveredCardId):null;if(!i||P.dragging){H.cardPeek.hidden=!0;return}const[e,t]=Vv(i);H.cardPeek.hidden=!1,H.peekCategory.textContent=i.categoryLabel,H.peekState.textContent=e,H.peekState.className=`peek-state ${t}`,H.peekName.textContent=i.name,H.peekDescription.textContent=i.description}function Wv(i){const e=[];for(const t of i.eventLog??[])P.seenEventIds.has(t.id)||(P.seenEventIds.add(t.id),e.push(t));return e}function Ll(i){var n;wi+=1,Js=Promise.resolve(),ds=0,Ai=0,Hs=!1,gd.hide();const e=i==null?void 0:i.game,t=(e==null?void 0:e.eventLog)??[];P.seenEventIds=new Set(t.map(s=>s.id)),P.presentedPlan=gv((i==null?void 0:i.seats)??[],e==null?void 0:e.lastPlayedCard,t),P.lastDefenseKey=((n=e==null?void 0:e.pendingAction)==null?void 0:n.boxId)??""}function nu(i){Ll(i),(i==null?void 0:i.status)==="finished"&&!P.victoryShown&&ou(i)}function Xv(i){const e=pv(i);return i.length>Fr.maxBatchEvents||e>Fr.maxBatchDice||ds>=Fr.maxPendingBeats||Ai>0&&Ai+e>Fr.maxPendingDice}async function qv(i,e=!1){var r;const t=i.seatNumber==null?"The dungeon":i.seatNumber===P.localSeatNumber?"You":((r=kn(P.match,i.seatNumber))==null?void 0:r.displayName)??`Seat ${i.seatNumber}`,n=String(i.notation??"").toUpperCase(),s=e?ld.fast:ld.normal;ot.dice(),await gd.roll(i.notation,{resolvedResult:{total:i.total,values:i.values},themeColor:xu(i.seatNumber),placement:jv(),introText:t==="You"?`You roll ${n}…`:`${t} rolls ${n}…`,resultText:`${n} — total ${i.total}`,timeScale:s.timeScale,holdMs:s.holdMs,waitUntilHidden:!0})}function Yv(i){if(i.kind==="card"){const e=Mn(Zv(i.card));le&&(le.showPlayedCard(e,i.actorSeatNumber),le.triggerCardEffect(e,i.actorSeatNumber,i.targetSeatNumbers??[])),ot.cast(Jv(e)),P.hintDismissed=!0,H.turnHint.classList.add("is-hidden");return}if(i.kind==="hp"){i.delta<0?(le&&le.triggerDamage(i.seatNumber,Math.abs(i.delta)),md(i.seatNumber,`−${Math.abs(i.delta)}`,"damage"),ot.impact(),i.seatNumber===P.localSeatNumber&&Qv()):i.delta>0&&(le&&le.triggerHeal(i.seatNumber,i.delta),md(i.seatNumber,`+${i.delta}`,"heal"),ot.heal());return}i.kind==="turn"&&i.seatNumber===P.localSeatNumber&&ot.select()}function $v(i){const e=wi,t=i.reduce((n,s)=>n+(s.kind==="dice"?1:0),0);ds+=1,Ai+=t,Js=Js.catch(()=>{}).then(async()=>{for(const n of i){if(e!==wi)return;if(n.kind==="dice"){const s=Ai>=2;try{await qv(n.roll,s)}catch(r){console.warn("Dice playback unavailable:",r)}if(e!==wi)return;Ai=Math.max(0,Ai-1)}else Yv(n)}}).catch(n=>console.warn("Presentation playback unavailable:",n)).finally(()=>{e===wi&&(ds=Math.max(0,ds-1))})}function Kv(i,{initial:e=!1}={}){var a;const t=i.game;if(e||t==null){Ll(i);return}if(P.responseActive){const o=((a=t.pendingAction)==null?void 0:a.boxId)??"";o!==P.lastDefenseKey&&(P.lastDefenseKey=o,ot.ward())}else P.lastDefenseKey="";const n=Wv(t);if(document.hidden||Xv(n)){nu(i);return}const{steps:s,plan:r}=_v({freshEvents:n,seats:i.seats,lastPlayedCard:t.lastPlayedCard,plan:P.presentedPlan});P.presentedPlan=r,s.length>0&&$v(s)}function Zv(i){return{...i,zone:i.zone??"center"}}function Jv(i){const e=`${(i==null?void 0:i.name)??""} ${(i==null?void 0:i.cardId)??""}`.toLowerCase();return/fire|flame|feu|inferno|burn|brul|dragon/.test(e)?"fire":/ice|frost|glace|gel|froid|cold|freeze/.test(e)?"ice":/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(e)?"dark":"arcane"}function md(i,e,t){if(!le)return;const n=le.projectSeat(i,1.7);if(!n||!n.visible)return;const s=document.createElement("div");s.className=`float-number ${t==="heal"?"is-heal":t==="mana"?"is-mana":""}`,s.textContent=e,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,H.floatLayer.appendChild(s),window.setTimeout(()=>s.remove(),1400)}function Qv(){ei.classList.remove("is-hurt"),ei.offsetWidth,ei.classList.add("is-hurt"),window.clearTimeout(hd),hd=window.setTimeout(()=>ei.classList.remove("is-hurt"),720)}function jv(){const i=window.innerWidth,e=window.innerHeight,t=Math.max(280,Math.min(440,Math.round(i*.28),i-32)),n=Math.max(200,Math.min(270,Math.round(e*.27))),s=Math.round((i-t)/2),r=Math.round(Math.max(96,Math.min(e*.4-n/2+34,e-n-170)));return{left:s,top:r,width:t,height:n}}function ex(i,{readOnly:e=!1,ownerName:t="",tableKind:n=""}={}){var h,u;if(P.inspectCardId=i.instanceId,H.inspectCardImage.src=i.imageUrl,H.inspectCardImage.alt=`${i.name} card`,H.inspectCategory.textContent=`${i.categoryLabel} · ${i.categoryCode}`,H.inspectName.textContent=i.name,H.inspectDescription.textContent=i.description,H.inspectDefense.innerHTML=tx(i),e){P.inspectAction=null,H.inspectPlayBtn.hidden=!0,H.inspectDiscardBtn.hidden=!0,H.inspectReason.hidden=!0;const p=n==="object"?t?`Active object of ${t}.`:"Active object.":t?`Played by ${t}.`:"Card on the table.";H.inspectHint.textContent=`${p} Click Close to return to the table.`;return}const s=P.responseActive&&P.responseCardIds.has(i.instanceId),r=io(P.match,P.localSeatNumber??-1)&&!P.responseActive;let a=null,o="Play",l=!1;const c=ia(i,(u=(h=P.match)==null?void 0:h.game)==null?void 0:u.viergeReplayCard),d=i.cardId==="expulsion-temporaire"||i.cardId==="la-ceinture-qui-disparait";P.responseActive?(o=s?`Counter with ${i.name}`:"No defense with this card",l=s,a=s?"response":null):i.canPlay?c==="target_object"?(o="Object target unavailable",a="object-unsupported"):c==="single_opponent"||c==="single_player_or_object"||d&&c!=="self"?d?(o="Play on yourself",a="play-self",l=!0):(o="Choose a target",a="target",l=!0):(o=c==="self_or_single_opponent"?"Play on yourself":"Play",a="play",l=!0):o="Not playable right now",P.inspectAction=a,H.inspectPlayBtn.textContent=o,H.inspectPlayBtn.disabled=!l,H.inspectPlayBtn.hidden=!1,H.inspectDiscardBtn.disabled=!r,H.inspectDiscardBtn.hidden=!io(P.match,P.localSeatNumber??-1)&&!P.responseActive,H.inspectReason.hidden=i.canPlay||s||!i.disabledReason,H.inspectReason.textContent=i.disabledReason||"",H.inspectHint.textContent=a==="target"?"Choose a target, then click an enemy mage — or simply drag the card onto them.":a==="response"?"Drop the card onto the table, or press the button above to answer the attack.":a==="object-unsupported"?Al:"You can also drag this card onto the table or an enemy mage."}function tx(i){var s,r,a;const e=i.defenseBand;if(!e)return"";const t=((s=e.resistance)==null?void 0:s.color)==="red"?"No resistance":`${Math.max(1,((r=e.resistance)==null?void 0:r.rollsRequired)??1)}× resistance`,n=[`<span class="defense-pill ${((a=e.resistance)==null?void 0:a.color)==="red"?"is-gold":""}">${Ot(t)}</span>`];return e.resistanceAccrueAllowed&&n.push('<span class="defense-pill">Enhanced resistance</span>'),e.annulationAllowed&&n.push(`<span class="defense-pill">Cancel ×${Math.max(1,e.annulationCardsRequired)}</span>`),e.mirrorAllowed&&n.push('<span class="defense-pill">Mirror</span>'),n.join("")}function iu(i,e={}){i&&(_s(),e.readOnly===!0?(P.selectedCardId="",le&&le.setHandInteraction({selectedId:""})):(P.selectedCardId=i.instanceId,le&&le.setHandInteraction({selectedId:i.instanceId})),ex(i,e),H.inspectModal.hidden=!1,ot.select())}function su(){P.inspectCardId="",P.inspectAction=null,P.selectedCardId="",P.targetingMode=!1,P.hoveredTargetSeat=null,H.inspectModal.hidden=!0,le&&(le.setHandInteraction({selectedId:"",hoveredId:P.hoveredCardId}),le.setTargetedSeat(null)),ma()}function gs(){su()}function _s(){let i=!1;P.hoveredCardId&&(P.hoveredCardId="",le&&le.setHandInteraction({hoveredId:""}),ma(),i=!0),P.hoveredTableCardId&&(P.hoveredTableCardId="",le&&le.setTableHover(""),i=!0),i&&(H.cardPeek.hidden=!0,bt.style.cursor="default")}function nx(){P.hoveredTableCardId&&(P.hoveredTableCardId="",le&&le.setTableHover(""))}function ix(){var i;return!le||((i=P.match)==null?void 0:i.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||Pt!=null||ln!=null||P.targetingMode||P.selectedCardId!==""||!H.inspectModal.hidden||!H.specialModal.hidden||!H.victoryModal.hidden||!H.modeGate.hidden||!H.lobby.hidden}function ru(){if(!Ei||ix())return P.hoveredCardId;const i=le.pickHandCard(Ei.x,Ei.y),e=(i==null?void 0:i.instanceId)??"";return e!==P.hoveredCardId&&(P.hoveredCardId=e,le.setHandInteraction({hoveredId:e}),ma(),bt.style.cursor!=="grabbing"&&(bt.style.cursor=e?"grab":"default"),e!==""&&ot.hover()),e}function sx(i){if(!(i!=null&&i.card))return;_s();const e=i.ownerSeatNumber!=null?kn(P.match,i.ownerSeatNumber):null;iu(i.card,{readOnly:!0,ownerName:(e==null?void 0:e.displayName)??"",tableKind:i.source==="object"?"object":"played"})}const rx=new Set(["expulsion-temporaire","la-ceinture-qui-disparait"]);function ax(i){var t,n;const e=ia(i,(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.viergeReplayCard);return e==="single_opponent"||e==="single_player_or_object"||rx.has(i.cardId)&&e!=="self"}function ta(i,e=""){if(P.targetingMode=i,P.selectedCardId=e,i&&_s(),H.inspectModal.hidden=!0,le&&le.setHandInteraction({selectedId:e}),i){const t=P.localHand.find(n=>n.instanceId===e);H.turnHint.classList.remove("is-hidden"),H.turnHint.textContent=t?`Choose an enemy mage for ${t.name}`:"Choose an enemy mage"}else P.hoveredTargetSeat=null,le&&le.setTargetedSeat(null),H.turnHint.textContent="Drag a card onto the table or an enemy to cast it",H.turnHint.classList.add("is-hidden")}async function Ci(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await In(`/api/matches/${encodeURIComponent(It)}/play-card`,{method:"POST",body:JSON.stringify({cardInstanceId:i,...e})});gs(),si(t),P.hoveredCardId="",P.hintDismissed=!0,H.turnHint.classList.add("is-hidden"),le&&le.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(t){wt(t.message||"The card resisted."),ot.cancel()}finally{P.actionBusy=!1}}}async function au(i){var t,n,s,r,a;if(P.actionBusy)return;const e=Mu(i);if(e!=null){P.actionBusy=!0;try{const o={choice:e};if(e==="annulation"){const c=(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.pendingAction,d=Math.max(1,((r=(s=c==null?void 0:c.card)==null?void 0:s.defenseBand)==null?void 0:r.annulationCardsRequired)??1),h=(((a=fa())==null?void 0:a.hand)??[]).filter(u=>u.cardId==="annulation").length;o.annulationCount=Math.max(1,Math.min(d,h))}const l=await In(`/api/matches/${encodeURIComponent(It)}/respond`,{method:"POST",body:JSON.stringify(o)});ot.ward(),gs(),si(l),P.hoveredCardId="",le&&le.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(o){wt(o.message||"That defense did not answer the spell."),ot.cancel()}finally{P.actionBusy=!1}}}async function no(i="defense"){if(!P.actionBusy){P.actionBusy=!0;try{const e=i==="forced"?await In(`/api/matches/${encodeURIComponent(It)}/forced-follow-up/pass`,{method:"POST",body:"{}"}):await In(`/api/matches/${encodeURIComponent(It)}/respond`,{method:"POST",body:JSON.stringify({choice:"pass"})});gs(),si(e)}catch(e){wt(e.message||"Could not pass.")}finally{P.actionBusy=!1}}}async function ox(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await In(`/api/matches/${encodeURIComponent(It)}/host/expansion`,{method:"POST",body:JSON.stringify({expansion:i,enabled:e})});si(t)}catch(t){wt(t.message||"Could not update that expansion.")}finally{P.actionBusy=!1}}}async function lx(){if(!P.actionBusy){P.actionBusy=!0;try{const i=await In(`/api/matches/${encodeURIComponent(It)}/host/add-bot`,{method:"POST",body:JSON.stringify({difficulty:"normal"})});si(i),ot.shuffle()}catch(i){wt(i.message||"The familiar refused the summons.")}finally{P.actionBusy=!1}}}async function cx(){if(!P.actionBusy){P.actionBusy=!0;try{const i=await In(`/api/matches/${encodeURIComponent(It)}/host/start`,{method:"POST",body:"{}"});si(i),ot.unlock(),ot.shuffle(),ot.ward()}catch(i){wt(i.message||"The table would not open.")}finally{P.actionBusy=!1}}}function dx(i){if(P.victoryShown||Hs)return;Hs=!0;const e=wi;Js=Js.catch(()=>{}).then(()=>{var t;e===wi&&(Hs=!1,((t=P.match)==null?void 0:t.status)==="finished"&&!P.victoryShown&&ou(P.match))})}function ou(i){var o,l;P.victoryShown=!0;const e=(o=i.game)==null?void 0:o.winnerSeatNumber,t=kn(i,e),n=P.localSeatNumber??((l=fa(i))==null?void 0:l.seatNumber)??null,s=t==null?"draw":n==null?"spectator":e===n?"win":"loss",r=(t==null?void 0:t.displayName)??"No one",a=H.victoryModal.querySelector(".victory-card .panel-eyebrow");if(H.victoryModal.dataset.outcome=s,a&&(a.textContent=s==="win"?"THE TABLE IS YOURS":s==="loss"?"THE TABLE IS LOST":"THE DUEL IS DECIDED"),H.victoryTitle.textContent=s==="win"?"Victory":s==="loss"?"Defeat":s==="spectator"?"The duel is decided":"A draw",t){const c=s==="win"?"wins the duel — you are the last mage standing.":s==="loss"?"wins the duel — the table is theirs.":"wins the duel and is the last mage standing.";H.victoryBody.innerHTML=`<span class="victory-winner">${Ot(r)}</span>
<span class="victory-winner-line">${c}</span>`,H.topbarTableLabel.textContent=`WINNER · ${r}`}else H.victoryBody.innerHTML='<span class="victory-winner-line">No mage is left standing. The duel ends in a draw.</span>',H.topbarTableLabel.textContent="THE DUST SETTLES";H.victoryModal.hidden=!1,ta(!1),s==="win"?ot.victory():ot.defeat(),window.setTimeout(()=>H.victoryAgainBtn.focus({preventScroll:!0}),60)}function ux(){const i=n=>{to={x:n.clientX/window.innerWidth*2-1,y:-(n.clientY/window.innerHeight*2-1)}};bt.addEventListener("pointerdown",n=>{var r;if(n.button!==0&&n.pointerType!=="touch"||(ot.unlock(),((r=P.match)==null?void 0:r.status)!=="in_progress"||P.localSeatNumber==null))return;Ei=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY};const s=le.pickHandCard(n.clientX,n.clientY);if(s){n.preventDefault(),i(n),Pt={instanceId:s.instanceId,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:!1,discardOver:!1,tableOver:!1,targetSeat:null};try{bt.setPointerCapture(n.pointerId)}catch{}return}if(!P.targetingMode){const a=le.pickTableCard(n.clientX,n.clientY);if(a){n.preventDefault(),sx(a);return}}if(P.targetingMode){const a=le.pickOpponent(n.clientX,n.clientY);if(a!=null){const o=P.localHand.find(l=>l.instanceId===P.selectedCardId);o&&(ta(!1),Ci(o.instanceId,{mode:"active",targetSeatNumber:a}))}}if(!P.targetingMode&&le.getHandScrollInfo().scrollable&&le.isPointInHandZone(n.clientX,n.clientY)){n.preventDefault(),ln={pointerId:n.pointerId,startX:n.clientX,lastX:n.clientX,moved:!1};try{bt.setPointerCapture(n.pointerId)}catch{}bt.style.cursor="grabbing"}}),bt.addEventListener("pointermove",n=>{var a;if(((a=P.match)==null?void 0:a.status)!=="in_progress"||P.localSeatNumber==null)return;if(i(n),Ei=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY},ln){const o=n.clientX-ln.lastX;ln.lastX=n.clientX,!ln.moved&&Math.abs(n.clientX-ln.startX)>4&&(ln.moved=!0),ln.moved&&o!==0&&(n.cancelable&&n.preventDefault(),_s(),le.scrollHandByDragPixels(o),bt.style.cursor="grabbing");return}if(Pt){if(Pt.lastX=n.clientX,Pt.lastY=n.clientY,!Pt.moved&&Math.hypot(n.clientX-Pt.startX,n.clientY-Pt.startY)>8&&(Pt.moved=!0,P.dragging=!0,P.hoveredCardId="",H.cardPeek.hidden=!0,H.inspectModal.hidden=!0,le&&le.setHandInteraction({draggingId:Pt.instanceId,dragNdc:to,hoveredId:""})),Pt.moved){const o=le.pickOpponent(n.clientX,n.clientY),l=H.discardZone.getBoundingClientRect(),c=n.clientX>=l.left&&n.clientX<=l.right&&n.clientY>=l.top&&n.clientY<=l.bottom,d=o==null&&le.isOverPlayArea(n.clientX,n.clientY);Pt.discardOver=c,Pt.tableOver=d,Pt.targetSeat=o,H.discardZone.classList.toggle("is-over",c),le&&(le.setHandInteraction({dragNdc:to}),le.setTargetedSeat(o)),H.turnHint.classList.remove("is-hidden"),H.turnHint.textContent=c?"Release to discard":o!=null?`Release to target ${jr(P.match,o)}`:d?"Release to play":"Drag to the table, an enemy, or the discard rune"}return}const s=ru();let r="";if(!s&&!P.targetingMode){const o=le.pickTableCard(n.clientX,n.clientY);r=(o==null?void 0:o.card.instanceId)??""}if(r!==P.hoveredTableCardId&&(P.hoveredTableCardId=r,le&&le.setTableHover(r)),P.targetingMode){const o=le.pickOpponent(n.clientX,n.clientY);P.hoveredTargetSeat=o,le&&le.setTargetedSeat(o)}bt.style.cursor=s?"grab":P.targetingMode?P.hoveredTargetSeat!=null?"crosshair":"default":r?"pointer":"default"});const e=n=>{var l,c,d;if(!Pt)return;const s=Pt;Pt=null,P.dragging=!1,H.discardZone.classList.remove("is-over");try{(l=bt.hasPointerCapture)!=null&&l.call(bt,s.pointerId)&&bt.releasePointerCapture(s.pointerId)}catch{}le&&(le.setHandInteraction({draggingId:"",dragNdc:null}),le.setTargetedSeat(null)),H.turnHint.textContent="Drag a card onto the table, an enemy, or the discard rune to cast it",P.targetingMode||H.turnHint.classList.toggle("is-hidden",P.hintDismissed);const r=P.localHand.find(h=>h.instanceId===s.instanceId);if(!s.moved){r&&iu(r);return}if(!r)return;if(P.responseActive){if(!P.responseCardIds.has(r.instanceId)){wt("That card cannot answer this spell."),ot.cancel();return}const h=H.discardZone.getBoundingClientRect(),u=n.clientX>=h.left&&n.clientX<=h.right&&n.clientY>=h.top&&n.clientY<=h.bottom;s.tableOver||s.targetSeat!=null||u?au(r):wt("Drop a glowing defense card onto the central ward to answer the spell.");return}const a=H.discardZone.getBoundingClientRect();if(n.clientX>=a.left&&n.clientX<=a.right&&n.clientY>=a.top&&n.clientY<=a.bottom){if(!io(P.match,P.localSeatNumber)){wt("You can only discard when it is your turn and no spell is resolving."),ot.cancel();return}ot.discard(),Ci(r.instanceId,{mode:"inactive"});return}if(!r.canPlay){wt(r.disabledReason||"That card cannot be played right now."),ot.cancel();return}if(s.targetSeat!=null){Ci(r.instanceId,{mode:"active",targetSeatNumber:s.targetSeat});return}if(s.tableOver){const h=ia(r,(d=(c=P.match)==null?void 0:c.game)==null?void 0:d.viergeReplayCard);if(ax(r)){wt("This spell needs a target. Drop it onto an enemy mage."),ot.cancel();return}if(h==="target_object"){wt(Al),ot.cancel();return}Ci(r.instanceId,{mode:"active",targetSeatNumber:h==="self_or_single_opponent"||h==="self"?P.localSeatNumber:void 0});return}wt("Drop the card on the table, on an enemy, or on the discard rune.")},t=()=>{var s;if(!ln)return;const n=ln;ln=null;try{(s=bt.hasPointerCapture)!=null&&s.call(bt,n.pointerId)&&bt.releasePointerCapture(n.pointerId)}catch{}bt.style.cursor="default"};window.addEventListener("pointerup",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",n=>{Pt&&(Pt=null,P.dragging=!1,H.discardZone.classList.remove("is-over"),le&&(le.setHandInteraction({draggingId:"",dragNdc:null}),le.setTargetedSeat(null)),H.turnHint.textContent="Drag a card onto the table, an enemy, or the discard rune to cast it",P.targetingMode||H.turnHint.classList.toggle("is-hidden",P.hintDismissed))}),window.addEventListener("pointercancel",t),bt.addEventListener("pointerleave",()=>{Pt||ln||(Ei=null,_s(),bt.style.cursor="default")}),bt.addEventListener("wheel",n=>{var r;if(((r=P.match)==null?void 0:r.status)!=="in_progress"||P.dragging||Pt||ln||!H.inspectModal.hidden||!H.specialModal.hidden||!H.victoryModal.hidden)return;let s=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;s!==0&&(n.deltaMode===1?s*=32:n.deltaMode===2&&(s*=window.innerHeight),!(!le||!le.scrollHandByWheel(s))&&(n.preventDefault(),Ei={x:n.clientX,y:n.clientY},nx()))},{passive:!1})}function hx(){var e,t;H.addBotBtn.addEventListener("click",()=>void lx()),H.startBtn.addEventListener("click",()=>void cx()),H.quickDuelBtn.addEventListener("click",()=>void Iv()),H.privateDuelBtn.addEventListener("click",()=>void Lv()),H.inspectPlayBtn.addEventListener("click",()=>{var s,r;const n=P.localHand.find(a=>a.instanceId===P.inspectCardId);if(!(!n||P.inspectAction==null))if(P.inspectAction==="response")au(n);else if(P.inspectAction==="target")ta(!0,n.instanceId);else if(P.inspectAction==="play-self")Ci(n.instanceId,{mode:"active",targetSeatNumber:P.localSeatNumber});else if(P.inspectAction==="play"){const a=ia(n,(r=(s=P.match)==null?void 0:s.game)==null?void 0:r.viergeReplayCard);Ci(n.instanceId,{mode:"active",targetSeatNumber:a==="self_or_single_opponent"?P.localSeatNumber:void 0})}else P.inspectAction==="object-unsupported"&&wt(Al)});const i=n=>{le!=null&&le.stepHandScroll(n)&&_s()};(e=H.handPrevBtn)==null||e.addEventListener("click",()=>i(-1)),(t=H.handNextBtn)==null||t.addEventListener("click",()=>i(1)),H.inspectDiscardBtn.addEventListener("click",()=>{const n=P.localHand.find(s=>s.instanceId===P.inspectCardId);n&&(ot.discard(),Ci(n.instanceId,{mode:"inactive"}))}),document.querySelectorAll("[data-close-modal='inspect']").forEach(n=>{n.addEventListener("click",()=>gs())}),H.passBtn.addEventListener("click",()=>void no("defense")),H.turnBanner.addEventListener("click",n=>{const s=n.target.closest("[data-banner-action]");if(s)if(s.dataset.bannerAction==="new-duel"){const r=new URL(window.location.href);r.searchParams.delete("room"),window.location.href=r.toString()}else s.dataset.bannerAction==="pass-forced"?no("forced"):no("defense")}),H.expansionList.addEventListener("click",n=>{const s=n.target.closest("[data-expansion]");if(!s||s.disabled)return;const r=s.dataset.expansion,a=!s.classList.contains("is-on");ox(r,a)});for(const n of[H.copyInviteBtn,H.sideCopyInviteBtn])n==null||n.addEventListener("click",()=>void Av());H.soundBtn.addEventListener("click",()=>{ot.unlock();const n=ot.toggle();H.soundBtn.setAttribute("aria-pressed",String(n)),H.soundLabel.textContent=n?"Sound on":"Sound off"}),H.nameInput.addEventListener("change",()=>{const n=H.nameInput.value.trim().slice(0,24)||"Wanderer";H.nameInput.value=n,n!==Pn.displayName&&(Pn.displayName=n,window.localStorage.setItem(Ko,JSON.stringify(Pn)),window.clearTimeout(ud),ud=window.setTimeout(()=>void pa({silent:!0}),120))}),H.nameInput.addEventListener("keydown",n=>{n.key==="Enter"&&H.nameInput.blur()}),H.victoryAgainBtn.addEventListener("click",()=>{const n=new URL(window.location.href);n.searchParams.delete("room"),window.location.href=n.toString()}),document.addEventListener("pointerdown",()=>void ot.unlock(),{passive:!0}),document.addEventListener("keydown",n=>{var s;if(n.key==="Escape"&&(H.inspectModal.hidden?P.targetingMode&&ta(!1):gs()),n.key==="ArrowLeft"||n.key==="ArrowRight"){if(((s=P.match)==null?void 0:s.status)!=="in_progress"||!H.inspectModal.hidden||!H.specialModal.hidden||n.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(n.target.tagName))return;le!=null&&le.stepHandScroll(n.key==="ArrowRight"?1:-1)&&n.preventDefault()}n.key.toLowerCase()==="m"&&H.soundBtn.click()}),window.addEventListener("beforeunload",()=>{Gt==null||Gt.close()})}function fx(){var t;const i=H.handNav;if(!i)return;if(!(!le||((t=P.match)==null?void 0:t.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||!H.inspectModal.hidden||!H.specialModal.hidden)){const n=le.getHandScrollInfo();if(n.scrollable){const s=`${n.canPrev?1:0}:${n.canNext?1:0}`;(i.hidden||s!==eo)&&(i.hidden=!1,eo=s,H.handPrevBtn&&(H.handPrevBtn.disabled=!n.canPrev),H.handNextBtn&&(H.handNextBtn.disabled=!n.canNext));return}}i.hidden||(i.hidden=!0),eo=""}function px(){const i=()=>{Bv(),fx(),requestAnimationFrame(i)};requestAnimationFrame(i)}async function mx(){var i;hx(),H.roomCode.textContent=It||"—",H.connectionStatus.innerHTML=It?"<i></i> Connecting to the table…":"<i></i> Choosing a table…";try{le=new lv(bt,{reducedMotion:((i=window.matchMedia)==null?void 0:i.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,onFirstFrame:()=>{ei.classList.remove("is-loading")}})}catch(e){console.error("WebGL boot failed",e),ei.classList.remove("is-loading"),H.webglFallback.hidden=!1;return}le.onHandFrame=ru,ux(),px(),le.syncRoster({seats:[{seatNumber:1,controllerType:"human",userId:Pn.userId,displayName:Pn.displayName,handCount:0}]},1),le.setMode("lobby"),It?(Cl(It),await pa()):Pv()}mx().catch(i=>{console.error("The dungeon failed to open",i),ei.classList.remove("is-loading"),H.webglFallback.hidden=!1;const e=H.webglFallback.querySelector("h2");e&&(e.textContent="The dungeon gate failed to open.")});

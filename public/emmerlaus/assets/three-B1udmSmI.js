import{d as Su,l as yd,c as Td,a as Ed,b as Sn,e as wd,g as Ad,f as Cd,h as bu,i as Rd}from"./eventLog-Bea3lYF1.js";const Pd=84,Id=4,Kl=16,Ld=.28,Nd=60,Zl=.32,Dd=.038,Hi={bass:{seconds:1.6,t60:1.4,brightness:.2,pluckEdge:.22,cutoff:950,level:.19},lute:{seconds:2,t60:1.8,brightness:.34,pluckEdge:.16,cutoff:3600,level:.25},harp:{seconds:2.2,t60:2.4,brightness:.46,pluckEdge:.11,cutoff:5e3,level:.18}},Ud=.065,Fd=.16,Od=.09,Bd={C:0,D:2,E:4,F:5,G:7,A:9,B:11},rr=i=>{const e=/^([A-G])([#b]?)(\d)$/.exec(i);if(!e)return 440;const[,t,n,s]=e,r=n==="#"?1:n==="b"?-1:0;return 440*2**(((Number(s)+1)*12+Bd[t]+r-69)/12)},zd={Dm:["D2","A2","D3","F3","A3","D4","F4","A4"],C:["C2","G2","C3","E3","G3","C4","E4","G4"],G:["G2","D3","G3","B3","D4","G4","B4","D5"],F:["F2","C3","F3","A3","C4","F4","A4","C5"],Am:["A2","E3","A3","C4","E4","A4","C5","E5"],Bb:["Bb2","F3","Bb3","D4","F4","Bb4","D5","F5"]},kd={roll:[[0,0,.8],[2,2,.6],[4,4,.62],[6,5,.6],[8,6,.54],[10,5,.58],[12,4,.62],[14,3,.56]],lilt:[[0,0,.8],[2,3,.58],[4,4,.64],[6,6,.6],[8,5,.54],[10,4,.56],[12,2,.6]],sparse:[[0,0,.84],[4,4,.62],[8,5,.66],[12,4,.6]],cascade:[[0,2,.64],[1,3,.52],[2,4,.58],[3,5,.54],[4,6,.58],[6,5,.52],[8,4,.56],[10,3,.52],[12,2,.56],[14,4,.54]]},Hd={pulse:[[0,0,.72],[8,2,.52],[14,1,.42]],walk:[[0,0,.72],[6,2,.44],[8,0,.54],[14,1,.44]],half:[[0,0,.7],[8,2,.48]]},Gd={gentle:[["dum",0,.76],["tek",4,.44],["tek",6,.28],["dum",8,.66],["tek",12,.44],["tek",14,.28]],lilting:[["dum",0,.78],["tek",2,.28],["tek",4,.44],["tek",6,.3],["dum",8,.7],["tek",10,.28],["tek",12,.44],["dum",14,.34]]},Vd={soft:[[2,.3],[6,.26],[10,.3],[14,.26]],bright:[[2,.42],[4,.2],[6,.32],[10,.4],[12,.22],[14,.34]],roll:[[12,.26],[13,.34],[14,.42],[15,.3]]},Wd={lute:[{tool:"lute",scale:1}],"lute+flute":[{tool:"lute",scale:1},{tool:"flute",scale:.52}],flute:[{tool:"flute",scale:1}],"flute+lute":[{tool:"flute",scale:1},{tool:"lute",scale:.62}],"flute+lute-low":[{tool:"flute",scale:1},{tool:"lute",scale:.72,octave:-1}]},Jl=[{chord:"Dm",lead:"lute",harp:"sparse",bell:"A4",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",4,.86],[12,"B4",2,.72],[14,"A4",2,.68]]},{chord:"C",lead:"lute",harp:"sparse",mel:[[0,"G4",6,.82],[6,"E4",2,.66],[8,"G4",4,.76],[12,"A4",4,.78]]},{chord:"Dm",lead:"lute",harp:"roll",perc:"gentle",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.72],[10,"G4",2,.68],[12,"F4",4,.76]]},{chord:"G",lead:"lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.8],[6,"A4",2,.68],[8,"B4",4,.82],[12,"D5",4,.86]]},{chord:"Dm",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"C5",4,.86],[4,"A4",2,.72],[6,"G4",2,.68],[8,"A4",6,.82],[14,"F4",2,.66]]},{chord:"F",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",bell:"C5",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",4,.78],[12,"G4",4,.72]]},{chord:"C",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"soft",mel:[[0,"E4",4,.76],[4,"G4",4,.8],[8,"A4",2,.72],[10,"G4",2,.68],[12,"E4",4,.72]]},{chord:"Dm",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]},{chord:"Dm",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",bell:"D5",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",2,.84],[10,"D5",2,.86],[12,"C5",2,.78],[14,"A4",2,.7]]},{chord:"C",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.82],[6,"E4",2,.68],[8,"G4",4,.78],[12,"C5",4,.84]]},{chord:"F",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.74],[10,"G4",2,.68],[12,"F4",4,.78]]},{chord:"G",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",4,.8],[4,"A4",2,.7],[6,"B4",2,.74],[8,"D5",4,.86],[12,"B4",2,.74],[14,"A4",2,.7]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"A4",4,.84],[4,"C5",4,.86],[8,"B4",2,.74],[10,"A4",2,.72],[12,"F4",4,.78]]},{chord:"C",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"E4",4,.78],[4,"G4",4,.82],[8,"A4",2,.72],[10,"G4",2,.7],[12,"E4",4,.74]]},{chord:"G",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"bright",mel:[[0,"D5",6,.86],[6,"B4",2,.74],[8,"A4",4,.78],[12,"G4",4,.74]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"roll",mel:[[0,"A4",2,.78],[2,"G4",2,.7],[4,"F4",2,.74],[6,"E4",2,.68],[8,"D4",6,.78]]},{chord:"F",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"A4",mel:[[0,"C5",4,.84],[4,"A4",2,.7],[6,"C5",2,.74],[8,"D5",4,.86],[12,"C5",4,.8]]},{chord:"C",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",4,.78],[12,"A4",2,.7],[14,"C5",2,.76]]},{chord:"G",lead:"flute",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"D5",6,.84],[6,"C5",2,.72],[8,"B4",4,.8],[12,"G4",4,.74]]},{chord:"Am",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.7],[12,"E4",4,.76]]},{chord:"F",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",bell:"C5",mel:[[0,"F4",4,.8],[4,"A4",2,.7],[6,"C5",2,.76],[8,"A4",2,.74],[10,"C5",2,.78],[12,"D5",4,.86]]},{chord:"C",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"C5",4,.82],[4,"B4",2,.72],[6,"A4",2,.72],[8,"G4",6,.8],[14,"E4",2,.7]]},{chord:"G",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",2,.76],[2,"A4",2,.72],[4,"B4",4,.82],[8,"D5",4,.86],[12,"B4",2,.76],[14,"A4",2,.72]]},{chord:"Dm",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",4,.8]]},{chord:"Dm",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"D5",mel:[[0,"D5",4,.86],[4,"C5",2,.74],[6,"A4",2,.72],[8,"C5",4,.82],[12,"D5",4,.86]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",6,.8],[14,"A4",2,.7]]},{chord:"G",lead:"flute+lute-low",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"B4",4,.82],[4,"D5",4,.86],[8,"C5",2,.74],[10,"B4",2,.74],[12,"A4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"B4",2,.74],[8,"A4",4,.8],[12,"G4",2,.7],[14,"F4",2,.7]]},{chord:"Bb",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",bell:"Bb4",mel:[[0,"Bb4",6,.84],[6,"A4",2,.72],[8,"F4",4,.78],[12,"G4",2,.72],[14,"F4",2,.72]]},{chord:"F",lead:"flute+lute-low",harp:"roll",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"D5",2,.8],[8,"C5",4,.82],[12,"A4",4,.78]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.72],[12,"G4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]}];class Xd{constructor(){this.context=null,this.enabled=!0,this.unlocked=!1,this.master=null,this.musicBus=null,this.sfxBus=null,this.reverb=null,this.noiseBuffer=null,this.whiteNoiseBuffer=null,this.scoreBuses=null,this.droneNodes=[],this.pluckBuffers=new Map,this.score=null,this.musicTimer=null,this.musicStep=0,this.musicNextTime=0,this.musicPaused=!0,this.visibilityListener=null,this.lastHoverAt=0}async unlock(){var t;if(this.unlocked){((t=this.context)==null?void 0:t.state)==="suspended"&&await this.context.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.context=new e,this._buildAudioGraph(),this.unlocked=!0,await this.context.resume().catch(()=>{}),this._startAmbient(),this._startMusic()}catch(n){console.warn("Dungeon audio unavailable",n)}}setEnabled(e){if(this.enabled=e,this.master&&this.context){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?1:0,t,.08)}e&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_buildAudioGraph(){const e=this.context;this.master=e.createGain(),this.master.gain.value=this.enabled?1:0;const t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=18,t.ratio.value=3,t.attack.value=.008,t.release.value=.24,this.master.connect(t),t.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=Zl,this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.92,this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.8,2.6);const n=e.createGain();n.gain.value=.44,this.reverb.connect(n),n.connect(this.master),this.noiseBuffer=this._makeNoiseBuffer(3.2),this.whiteNoiseBuffer=this._makeWhiteNoiseBuffer(2.4),this.scoreBuses={bass:this._makeScoreBus(.12),lute:this._makeScoreBus(.24),harp:this._makeScoreBus(.34),flute:this._makeScoreBus(.42),drum:this._makeScoreBus(.1)}}_makeScoreBus(e){const t=this.context.createGain();if(t.gain.value=1,t.connect(this.musicBus),this.reverb){const n=this.context.createGain();n.gain.value=e,t.connect(n),n.connect(this.reverb)}return t}_makeImpulse(e,t){const n=this.context.sampleRate,s=Math.floor(n*e),r=this.context.createBuffer(2,s,n);for(let a=0;a<2;a+=1){const o=r.getChannelData(a);for(let l=0;l<s;l+=1){const c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,t)*(1-c*.55)}}return r}_makeNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o+=1){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[o]=a*3.2+l*.12}return s}_makeWhiteNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}_startAmbient(){if(!this.context||this.droneNodes.length>0)return;const e=this.context,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=190,s.Q.value=.65;const r=e.createGain();r.gain.value=.042;const a=e.createOscillator();a.frequency.value=.075;const o=e.createGain();o.gain.value=.017,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(this.musicBus),n.start(t),a.start(t),this.droneNodes.push(n,a),[[36.71,"sine",.06,.055],[73.42,"sine",.027,.07],[110,"triangle",.012,.12],[146.83,"sine",.0135,.16],[174.61,"sine",.0072,.19],[220,"sine",.0044,.23]].forEach(([c,u,h,d],f)=>{const g=e.createOscillator();g.type=u,g.frequency.value=c,g.detune.value=(f%2===0?-1:1)*(d*100);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=360+f*90,_.Q.value=.4;const m=e.createGain();m.gain.value=h;const p=e.createOscillator();p.frequency.value=.035+f*.013;const x=e.createGain();x.gain.value=h*.38,p.connect(x),x.connect(m.gain),g.connect(_),_.connect(m),m.connect(this.musicBus);const w=e.createGain();w.gain.value=.16,m.connect(w),w.connect(this.reverb),g.start(t),p.start(t),this.droneNodes.push(g,p)})}_buildScore(){const e=60/Pd/Id,t=Jl.length*Kl,n=Array.from({length:t},()=>[]),s=(r,a)=>n[r%t].push(a);return Jl.forEach((r,a)=>{const o=a*Kl,l=zd[r.chord];for(const[c,u,h,d]of r.mel){const f=h*e;for(const g of Wd[r.lead]){const _=rr(u)*2**(g.octave??0);g.tool==="flute"?s(o+c,{tool:"flute",frequency:_,velocity:d*g.scale,duration:f}):s(o+c,{tool:"pluck",instrument:"lute",frequency:_,velocity:d*g.scale,ring:Math.min(1.95,f+.9)})}}if(r.harp)for(const[c,u,h]of kd[r.harp])s(o+c,{tool:"pluck",instrument:"harp",frequency:rr(l[u]),velocity:h,ring:1.45});if(r.bass)for(const[c,u,h]of Hd[r.bass])s(o+c,{tool:"pluck",instrument:"bass",frequency:rr(l[u]),velocity:h,ring:.95});if(r.perc)for(const[c,u,h]of Gd[r.perc])s(o+u,{tool:"drum",hit:c,velocity:h});if(r.jingle)for(const[c,u]of Vd[r.jingle])s(o+c,{tool:"jingle",velocity:u});r.bell&&s(o,{tool:"bell",frequency:rr(r.bell),gain:Dd,duration:4.4})}),{stepDuration:e,totalSteps:t,events:n}}_startMusic(){if(!this.context||this.musicTimer!=null||typeof window>"u")return;const e=this.context;this.score=this._buildScore();for(const t of this.score.events)for(const n of t)n.tool==="pluck"&&this._pluckBuffer(n.instrument,n.frequency);this.musicStep=0,this.musicNextTime=e.currentTime+.15,this.musicPaused=!1,this.visibilityListener=()=>this._handleVisibilityChange(),typeof document<"u"&&(document.addEventListener("visibilitychange",this.visibilityListener),document.hidden&&(this.musicBus.gain.value=1e-4)),this.musicTimer=window.setInterval(()=>this._tickMusic(),Nd),this._tickMusic()}_handleVisibilityChange(){if(!this.context||!this.musicBus||typeof document>"u")return;const e=this.context.currentTime,t=document.hidden;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?1e-4:Zl,e,.12),!t&&this.enabled&&this.context.state!=="running"&&this.context.state!=="closed"&&this.context.resume().catch(()=>{})}_tickMusic(){const e=this.context;if(!e||!this.score||this.musicTimer==null)return;const t=typeof document<"u"&&document.hidden;if(!this.enabled||t||e.state!=="running"){this.musicPaused=!0;return}const n=e.currentTime;if(this.musicPaused)this.musicPaused=!1,this.musicStep=0,this.musicNextTime=n+.12;else if(this.musicNextTime<n-.04){const r=Math.ceil((n-.04-this.musicNextTime)/this.score.stepDuration);this.musicStep+=r,this.musicNextTime+=r*this.score.stepDuration}const s=n+Ld;for(;this.musicNextTime<s;)this._scheduleMusicStep(this.musicStep%this.score.totalSteps,this.musicNextTime),this.musicStep+=1,this.musicNextTime+=this.score.stepDuration}_scheduleMusicStep(e,t){var s;const n=(s=this.score)==null?void 0:s.events[e];if(n)for(const r of n)this._scheduleMusicEvent(r,t)}_scheduleMusicEvent(e,t){switch(e.tool){case"pluck":this._playPluck(e,t);break;case"flute":this._playFlute(e,t);break;case"drum":this._playDrum(e.hit,t,e.velocity);break;case"jingle":this._playJingle(t,e.velocity);break;case"bell":this._bell(e.frequency,e.gain,e.duration,this.musicBus,.85,t);break}}_pluckBuffer(e,t){const n=`${e}:${t.toFixed(2)}`,s=this.pluckBuffers.get(n);if(s)return s;const r=this.context;if(!r)return null;const a=Hi[e]??Hi.lute,o=r.sampleRate,l=Math.max(128,Math.floor(o*a.seconds)),c=r.createBuffer(1,l,o),u=c.getChannelData(0),h=o/t,d=Math.max(1.5,h-.5),f=Math.floor(d),g=d-f,_=Math.max(2,Math.ceil(h)),m=new Float32Array(_);let p=Math.floor(t*100)*2654435761>>>0||1;const x=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296*2-1);let w=0,S=0,E=0;const b=Math.max(1,Math.floor(_*a.pluckEdge));for(let N=0;N<_;N+=1){w+=a.brightness*(x()-w);const H=w*(N<b?.32:1);m[N]=H,E+=H,S=Math.max(S,Math.abs(H))}E/=_;for(let N=0;N<_;N+=1)m[N]=(m[N]-E)*(S>1e-9?.9/S:0);const A=Math.pow(10,-3/(a.t60*t)),v=A*(1-g),T=A*g;let C=4;for(;C<f+4;)C<<=1;const D=new Float32Array(C),I=C-1;for(let N=0;N<l;N+=1){const H=N&I,K=D[H-f&I],X=D[H-f-1&I],Q=D[H-f-2&I],$=v*.5*(K+X)+T*.5*(X+Q),te=(N<_?m[N]:0)+$;D[H]=te,u[N]=te}const z=Math.min(l,Math.floor(o*.18));for(let N=0;N<z;N+=1)u[l-1-N]*=N/z;return this.pluckBuffers.set(n,c),c}_playPluck(e,t){var d;if(!this.context||!this.enabled)return;const n=this.context,s=Hi[e.instrument]?e.instrument:"lute",r=Hi[s],a=this._pluckBuffer(s,e.frequency);if(!a)return;const o=Math.max(.25,Math.min(e.ring??1.4,a.duration)),l=Math.max(2e-4,r.level*e.velocity),c=n.createBufferSource();c.buffer=a;const u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=r.cutoff,u.Q.value=.5;const h=n.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(l,t+.004),h.gain.setValueAtTime(l,Math.max(t+.02,t+o-.12)),h.gain.exponentialRampToValueAtTime(1e-4,t+o),c.connect(u),u.connect(h),h.connect(((d=this.scoreBuses)==null?void 0:d[s])??this.musicBus),c.start(t),c.stop(t+o+.03),this._releaseNodes(c,[c,u,h])}_playFlute(e,t){var v,T;if(!this.context||!this.enabled)return;const n=this.context,s=Math.max(.18,e.duration),r=Math.min(.065,s*.3),a=Math.min(.16,Math.max(.09,s*.3)),o=t+s,l=o+a+.04,c=Math.max(2e-4,Ud*e.velocity),u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=2300+Math.min(1,e.velocity)*900,u.Q.value=.4;const h=n.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(c,t+r),h.gain.setValueAtTime(c,Math.max(t+r+.02,o-.015)),h.gain.exponentialRampToValueAtTime(1e-4,o+a),u.connect(h),h.connect(((v=this.scoreBuses)==null?void 0:v.flute)??this.musicBus);const d=n.createOscillator();d.type="triangle",d.frequency.setValueAtTime(e.frequency,t);const f=n.createGain();f.gain.value=.42;const g=n.createOscillator();g.type="sine",g.frequency.setValueAtTime(e.frequency,t);const _=n.createGain();_.gain.value=.72,d.connect(f),f.connect(u),g.connect(_),_.connect(u);const m=n.createOscillator();m.type="sine",m.frequency.value=4.7+Math.random()*.5;const p=n.createGain();p.gain.setValueAtTime(0,t),p.gain.linearRampToValueAtTime(6.5,t+Math.max(r,Math.min(.4,s*.7))),m.connect(p),p.connect(d.detune),p.connect(g.detune);const x=n.createBufferSource();x.buffer=this.whiteNoiseBuffer,x.loop=!0;const w=n.createBiquadFilter();w.type="bandpass",w.frequency.value=Math.min(5200,Math.max(1800,e.frequency*4.2)),w.Q.value=.7;const S=n.createGain(),E=c*.38,b=c*.11,A=t+Math.min(.24,s);S.gain.setValueAtTime(1e-4,t),S.gain.exponentialRampToValueAtTime(Math.max(2e-4,E),t+Math.min(.05,r)),S.gain.exponentialRampToValueAtTime(Math.max(2e-4,b),A),S.gain.setValueAtTime(Math.max(2e-4,b),Math.max(A+.01,o-.015)),S.gain.exponentialRampToValueAtTime(1e-4,o+a),x.connect(w),w.connect(S),S.connect(((T=this.scoreBuses)==null?void 0:T.flute)??this.musicBus),d.start(t),g.start(t),m.start(t),x.start(t,Math.random()*1.5),d.stop(l),g.stop(l),m.stop(l),x.stop(l),this._releaseNodes(d,[d,f,g,_,u,h,m,p,x,w,S])}_playDrum(e,t,n){var o;if(!this.context||!this.enabled)return;const s=this.context,r=((o=this.scoreBuses)==null?void 0:o.drum)??this.musicBus,a=Math.max(2e-4,Fd*n);if(e==="dum"){const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(116,t),l.frequency.exponentialRampToValueAtTime(72,t+.13);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a,t+.007),c.gain.exponentialRampToValueAtTime(1e-4,t+.3),l.connect(c),c.connect(r),l.start(t),l.stop(t+.32),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"lowpass",frequency:520,endFrequency:160,q:.8,peak:a*.36,attack:.005,decay:.1})}else{const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(212,t),l.frequency.exponentialRampToValueAtTime(150,t+.055);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a*.45,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(c),c.connect(r),l.start(t),l.stop(t+.12),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"bandpass",frequency:1700,q:.9,peak:a*.5,attack:.004,decay:.062}),this._noiseBurst(t,{type:"highpass",frequency:3400,q:.7,peak:a*.2,attack:.004,decay:.05})}}_playJingle(e,t){if(!this.context||!this.enabled)return;const n=Math.max(2e-4,Od*t);this._noiseBurst(e,{type:"highpass",frequency:5200,q:.7,peak:n,attack:.008,decay:.16}),this._noiseBurst(e+.014,{type:"bandpass",frequency:7600,q:1.6,peak:n*.7,attack:.008,decay:.1})}_noiseBurst(e,{type:t="bandpass",frequency:n=1800,endFrequency:s=null,q:r=.8,peak:a=.05,attack:o=.004,decay:l=.08,destination:c=null,loop:u=!1}){var m;if(!this.context||!this.whiteNoiseBuffer)return;const h=this.context,d=h.createBufferSource();d.buffer=this.whiteNoiseBuffer,d.loop=u;const f=h.createBiquadFilter();f.type=t,f.frequency.setValueAtTime(n,e),s!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,s),e+l),f.Q.value=r;const g=h.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+Math.min(o,l*.5)),g.gain.exponentialRampToValueAtTime(1e-4,e+l),d.connect(f),f.connect(g),g.connect(c??((m=this.scoreBuses)==null?void 0:m.drum)??this.musicBus);const _=u?Math.random()*1.5:Math.random()*Math.max(0,this.whiteNoiseBuffer.duration-.5);d.start(e,_),d.stop(e+l+.03),this._releaseNodes(d,[d,f,g])}_releaseNodes(e,t){e&&e.addEventListener("ended",()=>{for(const n of t)try{n.disconnect()}catch{}},{once:!0})}_bell(e,t=.05,n=2.5,s=null,r=.5,a=null){if(!this.context||!this.enabled)return;const o=this.context,l=a??o.currentTime,c=o.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),l+.018),c.gain.exponentialRampToValueAtTime(1e-4,l+n);const u=[c];let h=null;for(const[d,f,g]of[[1,1,"sine"],[2.01,.22,"sine"],[3.99,.075,"triangle"]]){const _=o.createOscillator();_.type=g,_.frequency.value=e*d;const m=o.createGain();m.gain.value=f,_.connect(m),m.connect(c),_.start(l),_.stop(l+n+.05),h=_,u.push(_,m)}if(c.connect(s??this.sfxBus),this.reverb){const d=o.createGain();d.gain.value=r,c.connect(d),d.connect(this.reverb),u.push(d)}this._releaseNodes(h,u)}_tone({frequency:e,endFrequency:t=null,type:n="sine",duration:s=.25,gainValue:r=.08,delay:a=0,destination:o=null,attack:l=.008}){if(!this.context||!this.enabled)return;const c=this.context,u=c.currentTime+a,h=c.createOscillator();h.type=n,h.frequency.setValueAtTime(e,u),t!=null&&h.frequency.exponentialRampToValueAtTime(Math.max(1,t),u+s);const d=c.createGain();d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),u+l),d.gain.exponentialRampToValueAtTime(1e-4,u+s),h.connect(d),d.connect(o??this.sfxBus);const f=[h,d];if(this.reverb){const g=c.createGain();g.gain.value=.22,d.connect(g),g.connect(this.reverb),f.push(g)}h.start(u),h.stop(u+s+.04),this._releaseNodes(h,f)}_noise({duration:e=.25,gainValue:t=.08,startFreq:n=900,endFreq:s=220,q:r=.8,type:a="bandpass",delay:o=0}){if(!this.context||!this.enabled||!this.noiseBuffer)return;const l=this.context,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer;const h=l.createBiquadFilter();h.type=a,h.frequency.setValueAtTime(n,c),h.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e),h.Q.value=r;const d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.012),d.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(h),h.connect(d),d.connect(this.sfxBus),u.start(c,Math.random()*1.5),u.stop(c+e+.03),this._releaseNodes(u,[u,h,d])}_sfxPluck(e,t,n,s,r=.45,a=.3){if(!this.context||!this.enabled)return;const o=this.context,l=Hi[e]?e:"harp",c=Hi[l],u=this._pluckBuffer(l,t);if(!u)return;const h=Math.max(.2,Math.min(r,u.duration)),d=Math.max(2e-4,s),f=o.createBufferSource();f.buffer=u;const g=o.createBiquadFilter();g.type="lowpass",g.frequency.value=c.cutoff,g.Q.value=.5;const _=o.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(d,n+.004),_.gain.setValueAtTime(d,Math.max(n+.02,n+h-.12)),_.gain.exponentialRampToValueAtTime(1e-4,n+h),f.connect(g),g.connect(_),_.connect(this.sfxBus);const m=[f,g,_];if(this.reverb){const p=o.createGain();p.gain.value=a,_.connect(p),p.connect(this.reverb),m.push(p)}f.start(n),f.stop(n+h+.03),this._releaseNodes(f,m)}hover(){if(!this.context||!this.enabled)return;const e=performance.now();e-this.lastHoverAt<70||(this.lastHoverAt=e,this._tone({frequency:980,endFrequency:780,type:"sine",duration:.09,gainValue:.014}))}select(){this._tone({frequency:392,endFrequency:523.25,type:"triangle",duration:.16,gainValue:.045}),this._tone({frequency:784,endFrequency:1046.5,type:"sine",duration:.18,gainValue:.022,delay:.025})}cancel(){this._tone({frequency:330,endFrequency:247,type:"sine",duration:.12,gainValue:.028})}shuffle(){for(let e=0;e<5;e+=1)this._noise({duration:.09,gainValue:.04,startFreq:1600+e*180,endFreq:650,q:.7,delay:e*.065}),this._tone({frequency:300+e*75,type:"triangle",duration:.055,gainValue:.015,delay:.06+e*.07})}cardPlay(){this._noise({duration:.32,gainValue:.075,startFreq:1800,endFreq:320,q:.65}),this._tone({frequency:196,endFrequency:392,type:"triangle",duration:.34,gainValue:.065}),this._bell(587.33,.03,1.1,null,.55)}ward(){this._bell(880,.045,1.4,null,.6),this._tone({frequency:440,endFrequency:660,type:"sine",duration:.45,gainValue:.035}),this._noise({duration:.5,gainValue:.035,startFreq:3200,endFreq:1200,q:1.4})}cast(e="arcane"){e==="fire"?(this._noise({duration:.85,gainValue:.11,startFreq:2400,endFreq:160,q:.45}),this._tone({frequency:86,endFrequency:42,type:"sawtooth",duration:.58,gainValue:.065}),this._bell(196,.035,1.6,null,.6)):e==="ice"?([1480,1760,2093,2637].forEach((t,n)=>this._bell(t,.022,1.3+n*.2,null,.8)),this._noise({duration:.4,gainValue:.035,startFreq:5200,endFreq:1400,q:1.2})):e==="dark"?(this._tone({frequency:98,endFrequency:73.4,type:"sawtooth",duration:.9,gainValue:.06}),this._tone({frequency:207.65,endFrequency:155.56,type:"triangle",duration:.85,gainValue:.035}),this._noise({duration:.8,gainValue:.04,startFreq:430,endFreq:95,q:.8})):(this._bell(659.25,.032,1.4,null,.65),this._tone({frequency:220,endFrequency:440,type:"triangle",duration:.38,gainValue:.036}),this._noise({duration:.3,gainValue:.025,startFreq:2200,endFreq:700,q:1.1}))}impact(){this._noise({duration:.42,gainValue:.16,startFreq:620,endFreq:60,q:.5,type:"lowpass"}),this._tone({frequency:92,endFrequency:38,type:"sine",duration:.38,gainValue:.13}),this._noise({duration:.1,gainValue:.06,startFreq:3200,endFreq:800,q:.7})}heal(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._bell(e,.032,1.25,null,.75),this._tone({frequency:e,type:"sine",duration:.32,gainValue:.025,delay:t*.075})})}dice(){for(let e=0;e<4;e+=1)this._noise({duration:.045,gainValue:.055,startFreq:2800-e*320,endFreq:900,q:1.4,delay:e*.075}),this._tone({frequency:140+e*35,type:"square",duration:.035,gainValue:.025,delay:e*.075})}diceWin(){if(!this.context||!this.enabled)return;const e=this.context.currentTime,t=[[587.33,0,.034,.34],[739.99,.055,.034,.36],[880,.11,.04,.4],[1174.66,.165,.034,.52]];for(const[n,s,r,a]of t)this._sfxPluck("harp",n,e+s,r,a,.3);this._bell(880,.016,.5,null,.55,e+.11),this._bell(1174.66,.016,.56,null,.6,e+.165),this._tone({frequency:293.66,endFrequency:587.33,type:"triangle",duration:.34,gainValue:.014})}diceLose(){if(!this.context||!this.enabled)return;const e=[[220,0,.042,.28],[174.61,.085,.036,.32],[146.83,.17,.031,.42]];for(const[t,n,s,r]of e)this._tone({frequency:t,endFrequency:t*.94,type:"triangle",duration:r,gainValue:s,delay:n})}discard(){this._noise({duration:.25,gainValue:.055,startFreq:900,endFreq:220,q:.6}),this._tone({frequency:164.81,endFrequency:110,type:"triangle",duration:.2,gainValue:.035})}victory(){[293.66,369.99,440,587.33,739.99,880].forEach((e,t)=>{this._bell(e,.055,2.8,null,.85),this._tone({frequency:e,type:"triangle",duration:.75,gainValue:.026,delay:t*.11})})}defeat(){[146.83,123.47,98,73.42].forEach((e,t)=>{this._tone({frequency:e,endFrequency:e*.94,type:"triangle",duration:.9,gainValue:.055,delay:t*.22})})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jo="186",qd=0,jl=1,$d=2,Hr=1,yu=2,Ls=3,Pi=0,un=1,Qt=2,Gn=0,Fs=1,$t=2,Ql=3,ec=4,Yd=5,os=100,Kd=101,Zd=102,Jd=103,jd=104,Qd=200,eh=201,th=202,nh=203,Tu=204,Eu=205,ih=206,sh=207,rh=208,ah=209,oh=210,lh=211,ch=212,uh=213,dh=214,so=0,ro=1,ao=2,Gs=3,oo=4,lo=5,co=6,uo=7,wu=0,hh=1,fh=2,Vn=0,Qo=1,el=2,tl=3,oa=4,nl=5,il=6,sl=7,Au=300,Ii=301,ps=302,xa=303,Ma=304,la=306,Vs=1e3,ei=1001,ho=1002,Yt=1003,ph=1004,ar=1005,en=1006,Sa=1007,Ei=1008,mn=1009,Cu=1010,Ru=1011,Ws=1012,rl=1013,Xn=1014,kn=1015,dn=1016,al=1017,ol=1018,Xs=1020,Pu=35902,Iu=35899,Lu=1021,Nu=1022,Pn=1023,ri=1026,wi=1027,Du=1028,ll=1029,Li=1030,cl=1031,ul=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,vo=37492,xo=37496,Mo=37488,So=37489,Jr=37490,bo=37491,yo=37808,To=37809,Eo=37810,wo=37811,Ao=37812,Co=37813,Ro=37814,Po=37815,Io=37816,Lo=37817,No=37818,Do=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Ho=36284,jr=36285,Go=36286,mh=3200,Vo=0,gh=1,_i="",an="srgb",Qr="srgb-linear",ea="linear",dt="srgb",ba=7680,_h=519,vh=512,xh=513,Mh=514,dl=515,Sh=516,bh=517,hl=518,yh=519,Uu=35044,tc="300 es",Hn=2e3,qs=2001;function Th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){const i=$s("canvas");return i.style.display="block",i}const nc={};function ta(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ds(...i){const e=i.join(" ");e in nc||(nc[e]=!0,Xe(...i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ah={[so]:ro,[ao]:co,[oo]:uo,[Gs]:lo,[ro]:so,[co]:ao,[uo]:oo,[lo]:Gs};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const Os=Math.PI/180,ms=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function fl(i,e){return(i%e+e)%e}function Ch(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rh(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function Ph(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function Ih(i,e=1){return e-Math.abs(fl(i,e*2)-e)}function Lh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Uh(i,e){return i+Math.random()*(e-i)}function Fh(i){return i*(.5-Math.random())}function Oh(i){i!==void 0&&(ic=i);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bh(i){return i*Os}function zh(i){return i*ms}function kh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ya={DEG2RAD:Os,RAD2DEG:ms,generateUUID:ii,clamp:Qe,euclideanModulo:fl,mapLinear:Ch,inverseLerp:Rh,lerp:Bs,damp:Ph,pingpong:Ih,smoothstep:Lh,smootherstep:Nh,randInt:Dh,randFloat:Uh,randFloatSpread:Fh,seededRandom:Oh,degToRad:Bh,radToDeg:zh,isPowerOfTwo:kh,ceilPowerOfTwo:Hh,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:Vh,normalize:pt,denormalize:Rn},Dl=class Dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dl.prototype.isVector2=!0;let ye=Dl;class Wn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ul=class Ul{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;let L=Ul;const Ta=new L,sc=new Wn,Fl=class Fl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],w=s[4],S=s[7],E=s[2],b=s[5],A=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*m+o*w+l*b,r[6]=a*p+o*S+l*A,r[1]=c*_+u*x+h*E,r[4]=c*m+u*w+h*b,r[7]=c*p+u*S+h*A,r[2]=d*_+f*x+g*E,r[5]=d*m+f*w+g*b,r[8]=d*p+f*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fl.prototype.isMatrix3=!0;let qe=Fl;const Ea=new qe,rc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wh(){const i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const it=Wh();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class Xh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=$s("canvas")),Gi.width=e.width,Gi.height=e.height;const s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qh=0;class pl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wa(s[a].image)):r.push(wa(s[a]))}else r=wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let $h=0;const Aa=new L;class Kt extends Fi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=ei,s=ei,r=en,a=Ei,o=Pn,l=mn,c=Kt.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ii(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Au;Kt.DEFAULT_ANISOTROPY=1;const Ol=class Ol{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(f+1)/2,E=(p+1)/2,b=(u+d)/4,A=(h+_)/4,v=(g+m)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=A/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ol.prototype.isVector4=!0;let Ct=Ol;class Yh extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends Yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ou extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const aa=class aa{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Jh)}lookAt(e,t,n){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ui.crossVectors(n,hn),ui.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ui.crossVectors(n,hn)),ui.normalize(),or.crossVectors(hn,ui),s[0]=ui.x,s[4]=or.x,s[8]=hn.x,s[1]=ui.y,s[5]=or.y,s[9]=hn.y,s[2]=ui.z,s[6]=or.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],w=n[7],S=n[11],E=n[15],b=s[0],A=s[4],v=s[8],T=s[12],C=s[1],D=s[5],I=s[9],z=s[13],N=s[2],H=s[6],K=s[10],X=s[14],Q=s[3],$=s[7],te=s[11],ie=s[15];return r[0]=a*b+o*C+l*N+c*Q,r[4]=a*A+o*D+l*H+c*$,r[8]=a*v+o*I+l*K+c*te,r[12]=a*T+o*z+l*X+c*ie,r[1]=u*b+h*C+d*N+f*Q,r[5]=u*A+h*D+d*H+f*$,r[9]=u*v+h*I+d*K+f*te,r[13]=u*T+h*z+d*X+f*ie,r[2]=g*b+_*C+m*N+p*Q,r[6]=g*A+_*D+m*H+p*$,r[10]=g*v+_*I+m*K+p*te,r[14]=g*T+_*z+m*X+p*ie,r[3]=x*b+w*C+S*N+E*Q,r[7]=x*A+w*D+S*H+E*$,r[11]=x*v+w*I+S*K+E*te,r[15]=x*T+w*z+S*X+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*d,w=o*f-c*h,S=o*d-l*h,E=a*f-c*u,b=a*d-l*u,A=a*h-o*u;return t*(_*x-m*w+p*S)-n*(g*x-m*E+p*b)+s*(g*w-_*E+p*A)-r*(g*S-_*b+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-n*a,w=t*l-s*a,S=t*c-r*a,E=n*l-s*o,b=n*c-r*o,A=s*c-r*l,v=u*_-h*g,T=u*m-d*g,C=u*p-f*g,D=h*m-d*_,I=h*p-f*_,z=d*p-f*m,N=x*z-w*I+S*D+E*C-b*T+A*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return e[0]=(o*z-l*I+c*D)*H,e[1]=(s*I-n*z-r*D)*H,e[2]=(_*A-m*b+p*E)*H,e[3]=(d*b-h*A-f*E)*H,e[4]=(l*C-a*z-c*T)*H,e[5]=(t*z-s*C+r*T)*H,e[6]=(m*S-g*A-p*w)*H,e[7]=(u*A-d*S+f*w)*H,e[8]=(a*I-o*C+c*v)*H,e[9]=(n*C-t*I-r*v)*H,e[10]=(g*b-_*S+p*x)*H,e[11]=(h*S-u*b-f*x)*H,e[12]=(o*T-a*D-l*v)*H,e[13]=(t*D-n*T+s*v)*H,e[14]=(_*w-g*E-m*x)*H,e[15]=(u*E-h*w+d*x)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,x=l*c,w=l*u,S=l*h,E=n.x,b=n.y,A=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+S)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(d+p))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(g+w)*A,s[9]=(m-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);const c=1/a,u=1/o,h=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Hn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Hn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};aa.prototype.isMatrix4=!0;let Tt=aa;const Vi=new L,wn=new Tt,Zh=new L(0,0,0),Jh=new L(1,1,1),ui=new L,or=new L,hn=new L,oc=new Tt,lc=new Wn;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jh=0;const cc=new L,Wi=new Wn,qn=new Tt,lr=new L,Ss=new L,Qh=new L,ef=new Wn,uc=new L(1,0,0),dc=new L(0,1,0),hc=new L(0,0,1),fc={type:"added"},tf={type:"removed"},Xi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Ht extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new L,t=new Tn,n=new Wn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new qe}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(uc,e)}rotateY(e){return this.rotateOnAxis(dc,e)}rotateZ(e){return this.rotateOnAxis(hc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uc,e)}translateY(e){return this.translateOnAxis(dc,e)}translateZ(e){return this.translateOnAxis(hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ss,lr,this.up):qn.lookAt(lr,Ss,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(qn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new L(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nf={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=fl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pa(a,r,e+1/3),this.g=Pa(a,r,e),this.b=Pa(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return it.workingToColorSpace(jt.copy(this),e),Math.round(Qe(jt.r*255,0,255))*65536+Math.round(Qe(jt.g*255,0,255))*256+Math.round(Qe(jt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=an){it.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(cr);const n=Bs(di.h,cr.h,t),s=Bs(di.s,cr.s,t),r=Bs(di.l,cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new We;We.NAMES=Bu;class gl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new gl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pc extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new L,$n=new L,Ia=new L,Yn=new L,qi=new L,$i=new L,mc=new L,La=new L,Na=new L,Da=new L,Ua=new Ct,Fa=new Ct,Oa=new Ct;class bn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),$n.subVectors(n,t),Ia.subVectors(e,t);const a=An.dot(An),o=An.dot($n),l=An.dot(Ia),c=$n.dot($n),u=$n.dot(Ia),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ua.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),$n.subVectors(e,t),An.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),An.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),$i.subVectors(r,n),La.subVectors(e,n);const l=qi.dot(La),c=$i.dot(La);if(l<=0&&c<=0)return t.copy(n);Na.subVectors(e,s);const u=qi.dot(Na),h=$i.dot(Na);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(qi,a);Da.subVectors(e,r);const f=qi.dot(Da),g=$i.dot(Da);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector($i,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return mc.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(mc,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(qi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class nr{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),dr.subVectors(this.max,bs),Yi.subVectors(e.a,bs),Ki.subVectors(e.b,bs),Zi.subVectors(e.c,bs),hi.subVectors(Ki,Yi),fi.subVectors(Zi,Ki),Mi.subVectors(Yi,Zi);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Mi.z,Mi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Mi.z,0,-Mi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Mi.y,Mi.x,0];return!Ba(t,Yi,Ki,Zi,dr)||(t=[1,0,0,0,1,0,0,0,1],!Ba(t,Yi,Ki,Zi,dr))?!1:(hr.crossVectors(hi,fi),t=[hr.x,hr.y,hr.z],Ba(t,Yi,Ki,Zi,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new L,new L,new L,new L,new L,new L,new L,new L],Cn=new L,ur=new nr,Yi=new L,Ki=new L,Zi=new L,hi=new L,fi=new L,Mi=new L,bs=new L,dr=new L,hr=new L,Si=new L;function Ba(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Dt=new L,fr=new ye;let sf=0;class gn extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class zu extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ku extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const rf=new nr,ys=new L,za=new L;class ca{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(za)),this.expandByPoint(ys.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let af=0;const vn=new Tt,ka=new Ht,Ji=new L,fn=new nr,Ts=new nr,Wt=new L;class Rt extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?ku:zu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return ka.lookAt(e),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(fn.min,Ts.min),fn.expandByPoint(Wt),Wt.addVectors(fn.max,Ts.max),fn.expandByPoint(Wt)):(fn.expandByPoint(Ts.min),fn.expandByPoint(Ts.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wt.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),Wt.add(Ji)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new L,l[v]=new L;const c=new L,u=new L,h=new L,d=new ye,f=new ye,g=new ye,_=new L,m=new L;function p(v,T,C){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),o[v].add(_),o[T].add(_),o[C].add(_),l[v].add(m),l[T].add(m),l[C].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,T=x.length;v<T;++v){const C=x[v],D=C.start,I=C.count;for(let z=D,N=D+I;z<N;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const w=new L,S=new L,E=new L,b=new L;function A(v){E.fromBufferAttribute(s,v),b.copy(E);const T=o[v];w.copy(T),w.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(b,T);const D=S.dot(l[v])<0?-1:1;a.setXYZW(v,w.x,w.y,w.z,D)}for(let v=0,T=x.length;v<T;++v){const C=x[v],D=C.start,I=C.count;for(let z=D,N=D+I;z<N;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new gn(d,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class of{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const sn=new L;class na{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ha=new L,lf=new L,cf=new qe;class Qn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ha.subVectors(n,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ha),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cf.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uf=0;class Oi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Fs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Eu,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ni extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ji;const Es=new L,Qi=new L,es=new L,ts=new ye,ws=new ye,Hu=new Tt,pr=new L,As=new L,mr=new L,gc=new ye,Ga=new ye,_c=new ye;class gs extends Ht{constructor(e=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new of(t,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new na(n,3,0,!1)),ji.setAttribute("uv",new na(n,2,3,!1))}this.geometry=ji,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;gr(pr.set(-.5,-.5,0),es,a,Qi,s,r),gr(As.set(.5,-.5,0),es,a,Qi,s,r),gr(mr.set(.5,.5,0),es,a,Qi,s,r),gc.set(0,0),Ga.set(1,0),_c.set(1,1);let o=e.ray.intersectTriangle(pr,As,mr,!1,Es);if(o===null&&(gr(As.set(-.5,.5,0),es,a,Qi,s,r),Ga.set(0,1),o=e.ray.intersectTriangle(pr,mr,As,!1,Es),o===null))return;const l=e.ray.origin.distanceTo(Es);l<e.near||l>e.far||t.push({distance:l,point:Es.clone(),uv:bn.getInterpolation(Es,pr,As,mr,gc,Ga,_c,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ws.x=r*ts.x-s*ts.y,ws.y=s*ts.x+r*ts.y):ws.copy(ts),i.copy(e),i.x+=ws.x,i.y+=ws.y,i.applyMatrix4(Hu)}const Zn=new L,Va=new L,_r=new L,vr=new L;class _l{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Va.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Va);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=vr.dot(this.direction),l=-vr.dot(_r),c=vr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Va).addScaledVector(_r,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(u);let A,v,T,C,D,I,z,N,H,K,X,Q;if(S>=E&&S>=b?(T=l,I=h,H=g,Q=p,l>=0?(A=c,v=u,C=d,D=f,z=_,N=m,K=x,X=w):(A=u,v=c,C=f,D=d,z=m,N=_,K=w,X=x)):E>=b?(T=c,I=d,H=_,Q=x,c>=0?(A=u,v=l,C=f,D=h,z=m,N=g,K=w,X=p):(A=l,v=u,C=h,D=f,z=g,N=m,K=p,X=w)):(T=u,I=f,H=m,Q=w,u>=0?(A=l,v=c,C=h,D=d,z=g,N=_,K=p,X=x):(A=c,v=l,C=d,D=h,z=_,N=g,K=x,X=p)),T===0)return null;const $=A/T,te=v/T,ie=1/T,Le=C-$*I,Ae=D-te*I,Ze=z-$*H,$e=N-te*H,tt=K-$*Q,Y=X-te*Q,J=tt*$e-Y*Ze,Z=Le*Y-Ae*tt,oe=Ze*Ae-$e*Le;if(s){if(J<0||Z<0||oe<0)return null}else if((J<0||Z<0||oe<0)&&(J>0||Z>0||oe>0))return null;const ae=J+Z+oe;if(ae===0)return null;const ue=ie*(J*I+Z*H+oe*Q);return(ae>0?ue<0:ue>0)?null:this.at(ue/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vc=new Tt,bi=new _l,xr=new ca,xc=new L,Mr=new L,Sr=new L,br=new L,Wa=new L,yr=new L,Mc=new L,Tr=new L;class bt extends Ht{constructor(e=new Rt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Wa.fromBufferAttribute(h,e),a?yr.addScaledVector(Wa,u):yr.addScaledVector(Wa.sub(t),u))}t.add(yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(xr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xr,xc)===null||bi.origin.distanceToSquared(xc)>(e.far-e.near)**2))&&(vc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(vc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,E=w;S<E;S+=3){const b=o.getX(S),A=o.getX(S+1),v=o.getX(S+2);s=Er(this,p,e,n,c,u,h,b,A,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Er(this,a,e,n,c,u,h,x,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,E=w;S<E;S+=3){const b=S,A=S+1,v=S+2;s=Er(this,p,e,n,c,u,h,b,A,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,w=m+1,S=m+2;s=Er(this,a,e,n,c,u,h,x,w,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function df(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Pi,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Tr);return c<t.near||c>t.far?null:{distance:c,point:Tr.clone(),object:i}}function Er(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Mr),i.getVertexPosition(l,Sr),i.getVertexPosition(c,br);const u=df(i,e,t,n,Mr,Sr,br,Mc);if(u){const h=new L;bn.getBarycoord(Mc,Mr,Sr,br,h),s&&(u.uv=bn.getInterpolatedAttribute(s,o,l,c,h,new ye)),r&&(u.uv1=bn.getInterpolatedAttribute(r,o,l,c,h,new ye)),a&&(u.normal=bn.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};bn.getNormal(Mr,Sr,br,d.normal),u.face=d,u.barycoord=h}return u}class hf extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,u=Yt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yi=new ca,ff=new ye(.5,.5),wr=new L;class vl{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,p-g,E-x).normalize(),s[1].setComponents(c+a,f+u,p+g,E+x).normalize(),s[2].setComponents(c+o,f+h,p+_,E+w).normalize(),s[3].setComponents(c-o,f-h,p-_,E-w).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,p-m,E-S).normalize();else if(s[4].setComponents(c-l,f-d,p-m,E-S).normalize(),t===Hn)s[5].setComponents(c+l,f+d,p+m,E+S).normalize();else if(t===qs)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=ff.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xl extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sc=new Tt,Wo=new _l,Ar=new ca,Cr=new L;class Gu extends Ht{constructor(e=new Rt,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,e.ray.intersectsSphere(Ar)===!1)return;Sc.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Cr.fromBufferAttribute(h,m),bc(Cr,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Cr.fromBufferAttribute(h,g),bc(Cr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bc(i,e,t,n,s,r,a){const o=Wo.distanceSqToPoint(i);if(o<t){const l=new L;Wo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Vu extends Kt{constructor(e=[],t=Ii,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pf extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ys extends Kt{constructor(e,t,n=Xn,s,r,a,o=Yt,l=Yt,c,u=ri,h=1){if(u!==ri&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mf extends Ys{constructor(e,t=Xn,n=Ii,s,r,a=Yt,o=Yt,l,c=ri){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wu extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bi extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(_,m,p,x,w,S,E,b,A,v,T){const C=S/A,D=E/v,I=S/2,z=E/2,N=b/2,H=A+1,K=v+1;let X=0,Q=0;const $=new L;for(let te=0;te<K;te++){const ie=te*D-z;for(let Le=0;Le<H;Le++){const Ae=Le*C-I;$[_]=Ae*x,$[m]=ie*w,$[p]=N,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=b>0?1:-1,u.push($.x,$.y,$.z),h.push(Le/A),h.push(1-te/v),X+=1}}for(let te=0;te<v;te++)for(let ie=0;ie<A;ie++){const Le=d+ie+H*te,Ae=d+ie+H*(te+1),Ze=d+(ie+1)+H*(te+1),$e=d+(ie+1)+H*te;l.push(Le,Ae,$e),l.push(Ae,Ze,$e),Q+=6}o.addGroup(f,Q,T),f+=Q,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ia extends Rt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=n*2+r,_=s+1,m=new L,p=new L;for(let x=0;x<=g;x++){let w=0,S=0,E=0,b=0;if(x<=n){const T=x/n,C=T*Math.PI/2;S=-u-e*Math.cos(C),E=e*Math.sin(C),b=-e*Math.cos(C),w=T*h}else if(x<=n+r){const T=(x-n)/r;S=-u+T*t,E=e,b=0,w=h+T*d}else{const T=(x-n-r)/n,C=T*Math.PI/2;S=u+e*Math.sin(C),E=e*Math.cos(C),b=e*Math.sin(C),w=h+d+T*h}const A=Math.max(0,Math.min(1,w/f));let v=0;x===0?v=.5/s:x===g&&(v=-.5/s);for(let T=0;T<=s;T++){const C=T/s,D=C*Math.PI*2,I=Math.sin(D),z=Math.cos(D);p.x=-E*z,p.y=S,p.z=E*I,o.push(p.x,p.y,p.z),m.set(-E*z,b,E*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+v,A)}if(x>0){const T=(x-1)*_;for(let C=0;C<s;C++){const D=T+C,I=T+C+1,z=x*_+C,N=x*_+C+1;a.push(D,I,z),a.push(I,N,z)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ua extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,u=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){const S=new L,E=new L;let b=0;const A=(t-e)/n;for(let v=0;v<=r;v++){const T=[],C=v/r,D=C*(t-e)+e;for(let I=0;I<=s;I++){const z=I/s,N=z*l+o,H=Math.sin(N),K=Math.cos(N);E.x=D*H,E.y=-C*n+m,E.z=D*K,h.push(E.x,E.y,E.z),S.set(H,A,K).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-C),T.push(g++)}_.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){const C=_[T][v],D=_[T+1][v],I=_[T+1][v+1],z=_[T][v+1];(e>0||T!==0)&&(u.push(C,D,z),b+=3),(t>0||T!==r-1)&&(u.push(D,I,z),b+=3)}c.addGroup(p,b,0),p+=b}function w(S){const E=g,b=new ye,A=new L;let v=0;const T=S===!0?e:t,C=S===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;const D=g;for(let I=0;I<=s;I++){const N=I/s*l+o,H=Math.cos(N),K=Math.sin(N);A.x=T*K,A.y=m*C,A.z=T*H,h.push(A.x,A.y,A.z),d.push(0,C,0),b.x=H*.5+.5,b.y=K*.5*C+.5,f.push(b.x,b.y),g++}for(let I=0;I<s;I++){const z=E+I,N=D+I;S===!0?u.push(N,N+1,z):u.push(N+1,N,z),v+=3}c.addGroup(p,v,S===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class da extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const w=new L,S=new L,E=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],w),f(t[b+1],S),f(t[b+2],E),l(w,S,E,x)}function l(x,w,S,E){const b=E+1,A=[];for(let v=0;v<=b;v++){A[v]=[];const T=x.clone().lerp(S,v/b),C=w.clone().lerp(S,v/b),D=b-v;for(let I=0;I<=D;I++)I===0&&v===b?A[v][I]=T:A[v][I]=T.clone().lerp(C,I/D)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){const C=Math.floor(T/2);T%2===0?(d(A[v][C+1]),d(A[v+1][C]),d(A[v][C])):(d(A[v][C+1]),d(A[v+1][C+1]),d(A[v+1][C]))}}function c(x){const w=new L;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(x),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){const x=new L;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];const S=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(S,1-E)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){const w=a[x+0],S=a[x+2],E=a[x+4],b=Math.max(w,S,E),A=Math.min(w,S,E);b>.9&&A<.1&&(w<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,w){const S=x*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function g(){const x=new L,w=new L,S=new L,E=new L,b=new ye,A=new ye,v=new ye;for(let T=0,C=0;T<r.length;T+=9,C+=6){x.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),b.set(a[C+0],a[C+1]),A.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),E.copy(x).add(w).add(S).divideScalar(3);const D=m(E);_(b,C+0,x,D),_(A,C+2,w,D),_(v,C+4,S,D)}}function _(x,w,S,E){E<0&&x.x===1&&(a[w]=x.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.vertices,e.indices,e.radius,e.detail)}}class Ml extends da{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ml(e.radius,e.detail)}}class Sl extends Rt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new L,d=new ye,f=new L,g=new L,_=new L;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){const w=n+x*u*s,S=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*S,h.y=e[b].y,h.z=e[b].x*E,a.push(h.x,h.y,h.z),d.x=x/t,d.y=b/(e.length-1),o.push(d.x,d.y);const A=l[3*b+0]*S,v=l[3*b+1],T=l[3*b+0]*E;c.push(A,v,T)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){const S=w+x*e.length,E=S,b=S+e.length,A=S+e.length+1,v=S+1;r.push(E,b,v),r.push(A,v,b)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.points,e.segments,e.phiStart,e.phiLength)}}class cs extends da{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cs(e.radius,e.detail)}}class zt extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let w=0;w<c;w++){const S=w*h-r;g.push(S,-x,0),_.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const w=x+c*p,S=x+c*(p+1),E=x+1+c*(p+1),b=x+1+c*p;f.push(w,S,b),f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ks extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,f=new L,g=new ye;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,w=x,S=x+n+1,E=x+n+2,b=x+1;o.push(w,S,b),o.push(S,E,b)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qt extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],w=p/n,S=a+w*o,E=e*Math.cos(S),b=Math.sqrt(e*e-E*E);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let v=0;v<=t;v++){const T=v/t,C=s+T*r;h.x=-b*Math.cos(C),h.y=E,h.z=b*Math.sin(C),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(T+A,1-w),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const w=u[p][x+1],S=u[p][x],E=u[p+1][x],b=u[p+1][x+1];(p!==0||a>0)&&f.push(w,S,b),(p!==n-1||l<Math.PI)&&f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ft extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new L,f=new L,g=new L;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let p=0;p<=s;p++){const x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,x,S),l.push(x,w,S)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(yc(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const s in n)e[s]=n[s]}return e}function yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Zs={clone:_s,merge:rn};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class qu extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xf extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mf extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sf extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const yf=new bf;class bl{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}bl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns=new WeakMap;class Tf extends bl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Xa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ns.get(a);h===void 0&&(h=[],ns.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=$s("img");function l(){u(),t&&t(this);const h=ns.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ns.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Xa.remove(`image:${e}`);const d=ns.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xa.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Ef extends bl{constructor(e){super(e)}load(e,t,n,s){const r=new Kt,a=new Tf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yl extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class wf extends yl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qa=new Tt,Ec=new L,wc=new L;class $u{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Rr=new L,Pr=new Wn,Fn=new L;class Yu extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rr,Pr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Pr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Rr,Pr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Pr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pi=new L,Ac=new ye,Cc=new ye;class cn extends Yu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Cc),t.subVectors(Cc,Ac)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Af extends $u{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Rc extends yl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Cf extends $u{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ns extends yl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Tl extends Yu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const is=-90,ss=1;class Rf extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(is,ss,e,t);s.layers=this.layers,this.add(s);const r=new cn(is,ss,e,t);r.layers=this.layers,this.add(r);const a=new cn(is,ss,e,t);a.layers=this.layers,this.add(a);const o=new cn(is,ss,e,t);o.layers=this.layers,this.add(o);const l=new cn(is,ss,e,t);l.layers=this.layers,this.add(l);const c=new cn(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pf extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class If{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Lf(){this._document.hidden===!1&&this.reset()}const Pc=new Tt;class Nf{constructor(e,t,n=0,s=1/0){this.ray=new _l(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pc),this}intersectObject(e,t=!0,n=[]){return Xo(e,this,n,t),n.sort(Ic),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xo(e[s],this,n,t);return n.sort(Ic),n}}function Ic(i,e){return i.distance-e.distance}function Xo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Xo(r[a],e,t,!0)}}const Bl=class Bl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bl.prototype.isMatrix2=!0;let Lc=Bl;function Nc(i,e,t,n){const s=Df(n);switch(t){case Lu:return i*e;case Du:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Nu:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ul:return i*e*4/s.components*s.byteLength;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case _o:case vo:case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case Jr:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ko:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jr:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(i){switch(i){case mn:case Cu:return{byteLength:1,components:1};case Ws:case Ru:case dn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Xn:case rl:case kn:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ku(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uf(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Up=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,c0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Vf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:$f,bsdfs:Yf,iridescence_fragment:Kf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:hp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Cp,envmap_vertex:vp,fog_vertex:xp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:wp,lights_pars_begin:Ap,lights_toon_fragment:Rp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Lp,lights_physical_fragment:Np,lights_physical_pars_fragment:Dp,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:hm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:xm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:bm,skinning_pars_vertex:ym,skinning_vertex:Tm,skinnormal_vertex:Em,specularmap_fragment:wm,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Lm,uv_pars_vertex:Nm,uv_vertex:Dm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:zm,cube_vert:km,cube_frag:Hm,depth_vert:Gm,depth_frag:Vm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:$m,linedashed_vert:Ym,linedashed_frag:Km,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:o0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:u0,points_frag:d0,shadow_vert:h0,shadow_frag:f0,sprite_vert:p0,sprite_frag:m0},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},zn={basic:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([_e.points,_e.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([_e.common,_e.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([_e.sprite,_e.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:rn([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:rn([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};zn.physical={uniforms:rn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ir={r:0,b:0,g:0},g0=new Tt,Zu=new qe;Zu.set(-1,0,0,0,1,0,0,0,1);function _0(i,e,t,n,s,r){const a=new We(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){const S=x.backgroundBlurriness>0;w=e.get(w,S)}return w}function g(x){let w=!1;const S=f(x);S===null?m(a,o):S&&S.isColor&&(m(S,1),w=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,w){const S=f(w);S&&(S.isCubeTexture||S.mapping===la)?(c===void 0&&(c=new bt(new Bi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:_s(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zu),c.material.toneMapped=it.getTransfer(S.colorSpace)!==dt,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new bt(new zt(2,2),new tn({name:"BackgroundMaterial",uniforms:_s(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,w){x.getRGB(Ir,Xu(i)),t.buffers.color.setClear(Ir.r,Ir.g,Ir.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function v0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,I,z,N,H){let K=!1;const X=h(D,N,z,I);r!==X&&(r=X,c(r.object)),K=f(D,N,z,H),K&&g(D,N,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(D,I,z,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,I,z,N){const H=N.wireframe===!0;let K=n[I.id];K===void 0&&(K={},n[I.id]=K);const X=D.isInstancedMesh===!0?D.id:0;let Q=K[X];Q===void 0&&(Q={},K[X]=Q);let $=Q[z.id];$===void 0&&($={},Q[z.id]=$);let te=$[H];return te===void 0&&(te=d(l()),$[H]=te),te}function d(D){const I=[],z=[],N=[];for(let H=0;H<t;H++)I[H]=0,z[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,I,z,N){const H=r.attributes,K=I.attributes;let X=0;const Q=z.getAttributes();for(const $ in Q)if(Q[$].location>=0){const ie=H[$];let Le=K[$];if(Le===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Le=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Le=D.instanceColor)),ie===void 0||ie.attribute!==Le||Le&&ie.data!==Le.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(D,I,z,N){const H={},K=I.attributes;let X=0;const Q=z.getAttributes();for(const $ in Q)if(Q[$].location>=0){let ie=K[$];ie===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));const Le={};Le.attribute=ie,ie&&ie.data&&(Le.data=ie.data),H[$]=Le,X++}r.attributes=H,r.attributesNum=X,r.index=N}function _(){const D=r.newAttributes;for(let I=0,z=D.length;I<z;I++)D[I]=0}function m(D){p(D,0)}function p(D,I){const z=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;z[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),H[D]!==I&&(i.vertexAttribDivisor(D,I),H[D]=I)}function x(){const D=r.newAttributes,I=r.enabledAttributes;for(let z=0,N=I.length;z<N;z++)I[z]!==D[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function w(D,I,z,N,H,K,X){X===!0?i.vertexAttribIPointer(D,I,z,H,K):i.vertexAttribPointer(D,I,z,N,H,K)}function S(D,I,z,N){_();const H=N.attributes,K=z.getAttributes(),X=I.defaultAttributeValues;for(const Q in K){const $=K[Q];if($.location>=0){let te=H[Q];if(te===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){const ie=te.normalized,Le=te.itemSize,Ae=e.get(te);if(Ae===void 0)continue;const Ze=Ae.buffer,$e=Ae.type,tt=Ae.bytesPerElement,Y=$e===i.INT||$e===i.UNSIGNED_INT||te.gpuType===rl;if(te.isInterleavedBufferAttribute){const J=te.data,Z=J.stride,oe=te.offset;if(J.isInstancedInterleavedBuffer){for(let ae=0;ae<$.locationSize;ae++)p($.location+ae,J.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<$.locationSize;ae++)m($.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let ae=0;ae<$.locationSize;ae++)w($.location+ae,Le/$.locationSize,$e,ie,Z*tt,(oe+Le/$.locationSize*ae)*tt,Y)}else{if(te.isInstancedBufferAttribute){for(let J=0;J<$.locationSize;J++)p($.location+J,te.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let J=0;J<$.locationSize;J++)m($.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let J=0;J<$.locationSize;J++)w($.location+J,Le/$.locationSize,$e,ie,Le*tt,Le/$.locationSize*J*tt,Y)}}else if(X!==void 0){const ie=X[Q];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv($.location,ie);break;case 3:i.vertexAttrib3fv($.location,ie);break;case 4:i.vertexAttrib4fv($.location,ie);break;default:i.vertexAttrib1fv($.location,ie)}}}}x()}function E(){T();for(const D in n){const I=n[D];for(const z in I){const N=I[z];for(const H in N){const K=N[H];for(const X in K)u(K[X].object),delete K[X];delete N[H]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;const I=n[D.id];for(const z in I){const N=I[z];for(const H in N){const K=N[H];for(const X in K)u(K[X].object),delete K[X];delete N[H]}}delete n[D.id]}function A(D){for(const I in n){const z=n[I];for(const N in z){const H=z[N];if(H[D.id]===void 0)continue;const K=H[D.id];for(const X in K)u(K[X].object),delete K[X];delete H[D.id]}}}function v(D){for(const I in n){const z=n[I],N=D.isInstancedMesh===!0?D.id:0,H=z[N];if(H!==void 0){for(const K in H){const X=H[K];for(const Q in X)u(X[Q].object),delete X[Q];delete H[K]}delete z[N],Object.keys(z).length===0&&delete n[I]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function x0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const v=A===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mn&&A!==kn&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:b}}function S0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Qn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,w=x*4;let S=p.clippingState||null;l.value=S,S=u(g,d,w,f);for(let E=0;E!==w;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(h[w]).applyMatrix4(x,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const us=4,b0=6,y0=20,T0=256,Cs=new Tl,Dc=new We;let $a=null,Ya=0,Ka=0,Za=!1;const E0=new L,Ti=new L;class qo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=E0}=r;$a=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget($a,Ya,Ka),this._renderer.xr.enabled=Za,e.scissorTest=!1,rs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$a=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:dn,format:Pn,colorSpace:Qr,depthBuffer:!1},s=Uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=w0(r)),this._blurMaterial=C0(r,e,t),this._ggxMaterial=A0(r,e,t)}return s}_compileMaterial(e){const t=new bt(new Rt,e);this._renderer.compile(t,Cs)}_sceneToCubeUV(e,t,n,s,r){const l=new cn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Dc),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new bt(new Bi,new kt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Dc),p=!0);for(let w=0;w<6;w++){const S=w%3;S===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):S===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));const E=this._cubeSize;rs(s,S*E,w>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ii||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;rs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=c*1.25,f=h*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-us?n-g+us:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,rs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Cs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,rs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Cs)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],h=3*u*(s>this._lodMax-us?s-this._lodMax+us:0),d=4*(this._cubeSize-u);rs(t,h,d,3*u,2*u),a.setRenderTarget(t),a.render(l,Cs)}}function w0(i){const e=[],t=[];let n=i;const s=i-us+1+b0;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,f=3,g=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let p=0;p<h;p++){const x=p%3*2/3-1,w=p>2?0:-1,S=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];g.set(S,f*d*p);for(let E=0;E<d;E++){const b=u[E*2]*2-1,A=u[E*2+1]*2-1;p===0?Ti.set(1,A,b):p===1?Ti.set(-b,1,-A):p===2?Ti.set(-b,A,1):p===3?Ti.set(-1,A,-b):p===4?Ti.set(-b,-1,A):Ti.set(b,A,-1),Ti.toArray(_,(p*d+E)*f)}}const m=new Rt;m.setAttribute("position",new gn(g,f)),m.setAttribute("outputDirection",new gn(_,f)),t.push(new bt(m,null)),n>us&&n--}return{lodMeshes:t,sizeLods:e}}function Uc(i,e,t){const n=new on(i,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function A0(i,e,t){return new tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ha(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function C0(i,e,t){return new tn({name:"SphericalGaussianBlur",defines:{SAMPLES:y0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ha(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Fc(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ha(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Oc(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function ha(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ju extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Gn});r.uniforms.tEquirect.value=t;const a=new bt(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=en),new Rf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function R0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===xa||f===Ma)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Ju(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===xa||f===Ma,_=f===Ii||f===ps;if(g||_){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qo(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new qo(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===xa?d.mapping=Ii:f===Ma&&(d.mapping=ps),d}function l(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function P0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ds("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const x=f.array;_=f.version;for(let w=0,S=x.length;w<S;w+=3){const E=x[w+0],b=x[w+1],A=x[w+2];d.push(E,b,b,A,A,E)}}else{const x=g.array;_=g.version;for(let w=0,S=x.length/3-1;w<S;w+=3){const E=w+0,b=w+1,A=w+2;d.push(E,b,b,A,A,E)}}const m=new(g.count>=65535?ku:zu)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function L0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function N0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,e,t){const n=new WeakMap,s=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*E*4*h),A=new Ou(b,S,E,h);A.type=kn,A.needsUpdate=!0;const v=w*4;for(let C=0;C<h;C++){const D=m[C],I=p[C],z=x[C],N=S*E*4*C;for(let H=0;H<D.count;H++){const K=H*v;f===!0&&(s.fromBufferAttribute(D,H),b[N+K+0]=s.x,b[N+K+1]=s.y,b[N+K+2]=s.z,b[N+K+3]=0),g===!0&&(s.fromBufferAttribute(I,H),b[N+K+4]=s.x,b[N+K+5]=s.y,b[N+K+6]=s.z,b[N+K+7]=0),_===!0&&(s.fromBufferAttribute(z,H),b[N+K+8]=s.x,b[N+K+9]=s.y,b[N+K+10]=s.z,b[N+K+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new ye(S,E)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U0(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const F0={[Qo]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[il]:"AGX_TONE_MAPPING",[sl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function O0(i,e,t,n,s,r){const a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Rt;c.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new st([0,2,0,0,2,0],2));const u=new qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new bt(c,u),d=new Tl(-1,1,1,-1,0,1);let f=null,g=null,_=!1,m,p=null,x=[],w=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let b=0;b<x.length;b++){const A=x[b];A.setSize&&A.setSize(S,E)}},this.setEffects=function(S){x=S,w=x.length>0&&x[0].isRenderPass===!0;const E=a.width,b=a.height;x.length>0&&o===null&&(o=new on(E,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new on(E,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){const v=x[A];v.setSize&&v.setSize(E,b)}},this.begin=function(S,E){if(_||S.toneMapping===Vn&&x.length===0)return!1;if(p=E,E!==null){const b=E.width,A=E.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return w===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return w},this.end=function(S,E){S.toneMapping=m,_=!0;let b=a,A=o;for(let v=0;v<x.length;v++){const T=x[v];T.enabled!==!1&&(T.render(S,A,b,E),T.needsSwap!==!1&&(b=A,A=A===o?l:o))}if(f!==S.outputColorSpace||g!==S.toneMapping){f=S.outputColorSpace,g=S.toneMapping,u.defines={},it.getTransfer(f)===dt&&(u.defines.SRGB_TRANSFER="");const v=F0[g];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(p),S.render(h,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const ju=new Kt,$o=new Ys(1,1),Qu=new Ou,ed=new Kh,td=new Vu,Bc=[],zc=[],kc=new Float32Array(16),Hc=new Float32Array(9),Gc=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fa(i,e){let t=zc[e];t===void 0&&(t=new Int32Array(e),zc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function G0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Gc.set(n),i.uniformMatrix2fv(this.addr,!1,Gc),Vt(t,n)}}function V0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Hc.set(n),i.uniformMatrix3fv(this.addr,!1,Hc),Vt(t,n)}}function W0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;kc.set(n),i.uniformMatrix4fv(this.addr,!1,kc),Vt(t,n)}}function X0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function K0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function j0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($o.compareFunction=t.isReversedDepthBuffer()?hl:dl,r=$o):r=ju,t.setTexture2D(e||r,s)}function eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||td,s)}function ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qu,s)}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return H0;case 35674:return G0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return K0;case 36294:return Z0;case 36295:return J0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function ag(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function og(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function lg(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cg(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ug(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dg(i,e){i.uniform1iv(this.addr,e)}function hg(i,e){i.uniform2iv(this.addr,e)}function fg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function _g(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function xg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o:a=ju;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function Sg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||td,r[a])}function bg(i,e,t){const n=this.cache,s=e.length,r=fa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qu,r[a])}function yg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return hg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}class Tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}}class Eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}}class wg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Vc(i,e){i.seq.push(e),i.map[e.id]=e}function Ag(i,e,t){const n=i.name,s=n.length;for(Ja.lastIndex=0;;){const r=Ja.exec(n),a=Ja.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vc(t,c===void 0?new Tg(o,i,e):new Eg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new wg(o),Vc(t,h)),t=h}}}class qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ag(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Wc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Cg=37297;let Rg=0;function Pg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Xc=new qe;function Ig(i){it._getMatrix(Xc,it.workingColorSpace,i);const e=`mat3( ${Xc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),o)}else return r}function Lg(i,e){const t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ng={[Qo]:"Linear",[el]:"Reinhard",[tl]:"Cineon",[oa]:"ACESFilmic",[il]:"AgX",[sl]:"Neutral",[nl]:"Custom"};function Dg(i,e){const t=Ng[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lr=new L;function Ug(){it.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),e=Lr.y.toFixed(4),t=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Og(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ds(i){return i!==""}function $c(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(zg,Hg)}const kg=new Map;function Hg(i,e){let t=je[e];if(t===void 0){const n=kg.get(e);if(n!==void 0)t=je[n],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Yo(t)}const Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(Gg,Vg)}function Vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Wg={[Hr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Xg(i){return Wg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qg={[Ii]:"ENVMAP_TYPE_CUBE",[ps]:"ENVMAP_TYPE_CUBE",[la]:"ENVMAP_TYPE_CUBE_UV"};function $g(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Yg={[ps]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zg={[wu]:"ENVMAP_BLENDING_MULTIPLY",[hh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zg[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Xg(t),c=$g(t),u=Kg(t),h=Jg(t),d=jg(t),f=Fg(t),g=Og(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?je.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Yo(a),a=$c(a,t),a=Yc(a,t),o=Yo(o),o=$c(o,t),o=Yc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=x+m+a,S=x+p+o,E=Wc(s,s.VERTEX_SHADER,w),b=Wc(s,s.FRAGMENT_SHADER,S);s.attachShader(_,E),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(b)||"",H=I.trim(),K=z.trim(),X=N.trim();let Q=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{const te=qc(s,E,"vertex"),ie=qc(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+te+`
`+ie)}else H!==""?Xe("WebGLProgram: Program Info Log:",H):(K===""||X==="")&&($=!1);$&&(D.diagnostics={runnable:Q,programLog:H,vertexShader:{log:K,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(b),v=new qr(s,_),T=Bg(s,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,Cg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let e_=0;class t_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new n_(e),t.set(e,n)),n}}class n_{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}}function i_(i){return i===Li||i===Jr||i===jr}function s_(i,e,t,n,s,r){const a=new ml,o=new t_,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,C,D,I,z){const N=D.fog,H=I.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=e.get(v.envMap||K,X),$=Q&&Q.mapping===la?Q.image.height:null,te=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Le=ie!==void 0?ie.length:0;let Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let Ze,$e,tt,Y;if(te){const vt=zn[te];Ze=vt.vertexShader,$e=vt.fragmentShader}else{Ze=v.vertexShader,$e=v.fragmentShader;const vt=o.getVertexShaderStage(v),ct=o.getFragmentShaderStage(v);o.update(v,vt,ct),tt=vt.id,Y=ct.id}const J=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),oe=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,ue=!!v.map,ze=!!v.matcap,Ce=!!Q,Re=!!v.aoMap,ke=!!v.lightMap,Ue=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,xe=!!v.displacementMap,Ke=!!v.emissiveMap,Ge=!!v.metalnessMap,ft=!!v.roughnessMap,U=v.anisotropy>0,Ot=v.clearcoat>0,lt=v.dispersion>0,R=v.retroreflectivity>0,M=v.iridescence>0,k=v.sheen>0,W=v.transmission>0,j=U&&!!v.anisotropyMap,ce=Ot&&!!v.clearcoatMap,de=Ot&&!!v.clearcoatNormalMap,ee=Ot&&!!v.clearcoatRoughnessMap,se=M&&!!v.iridescenceMap,he=M&&!!v.iridescenceThicknessMap,Fe=k&&!!v.sheenColorMap,ge=k&&!!v.sheenRoughnessMap,fe=!!v.specularMap,Oe=!!v.specularColorMap,He=!!v.specularIntensityMap,Ye=W&&!!v.transmissionMap,O=W&&!!v.thicknessMap,pe=!!v.gradientMap,ne=!!v.alphaMap,me=v.alphaTest>0,be=!!v.alphaHash,re=!!v.extensions;let Be=Vn;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Be=i.toneMapping);const Ne={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:$e,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:oe,instancingColor:oe&&I.instanceColor!==null,instancingMorph:oe&&I.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ue,matcap:ze,envMap:Ce,envMapMode:Ce&&Q.mapping,envMapCubeUVHeight:$,aoMap:Re,lightMap:ke,bumpMap:Ue,normalMap:Se,displacementMap:xe,emissiveMap:Ke,normalMapObjectSpace:Se&&v.normalMapType===gh,normalMapTangentSpace:Se&&v.normalMapType===Vo,packedNormalMap:Se&&v.normalMapType===Vo&&i_(v.normalMap.format),metalnessMap:Ge,roughnessMap:ft,anisotropy:U,anisotropyMap:j,clearcoat:Ot,clearcoatMap:ce,clearcoatNormalMap:de,clearcoatRoughnessMap:ee,dispersion:lt,retroreflection:R,iridescence:M,iridescenceMap:se,iridescenceThicknessMap:he,sheen:k,sheenColorMap:Fe,sheenRoughnessMap:ge,specularMap:fe,specularColorMap:Oe,specularIntensityMap:He,transmission:W,transmissionMap:Ye,thicknessMap:O,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Fs&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:me,alphaHash:be,combine:v.combine,mapUv:ue&&g(v.map.channel),aoMapUv:Re&&g(v.aoMap.channel),lightMapUv:ke&&g(v.lightMap.channel),bumpMapUv:Ue&&g(v.bumpMap.channel),normalMapUv:Se&&g(v.normalMap.channel),displacementMapUv:xe&&g(v.displacementMap.channel),emissiveMapUv:Ke&&g(v.emissiveMap.channel),metalnessMapUv:Ge&&g(v.metalnessMap.channel),roughnessMapUv:ft&&g(v.roughnessMap.channel),anisotropyMapUv:j&&g(v.anisotropyMap.channel),clearcoatMapUv:ce&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(v.sheenRoughnessMap.channel),specularMapUv:fe&&g(v.specularMap.channel),specularColorMapUv:Oe&&g(v.specularColorMap.channel),specularIntensityMapUv:He&&g(v.specularIntensityMap.channel),transmissionMapUv:Ye&&g(v.transmissionMap.channel),thicknessMapUv:O&&g(v.thicknessMap.channel),alphaMapUv:ne&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Se||U),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(ue||ne),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:ue&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qt,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function m(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(T,v),x(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){const T=f[v.type];let C;if(T){const D=zn[T];C=Zs.clone(D.uniforms)}else C=v.uniforms;return C}function S(v,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new Qg(i,T,v,s),c.push(C),u.set(T,C)),C}function E(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:w,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:A}}function r_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);const w=o(d,f,g,_,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,_,m,p){const x=o(d,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||a_),n.length>1&&n.sort(f||Jc),s.length>1&&s.sort(f||Jc)}function h(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function o_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new jc,i.set(n,[a])):s>=r.length?(a=new jc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function l_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new We};break;case"SpotLight":t={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function c_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let u_=0;function d_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h_(i){const e=new l_,t=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Tt,a=new Tt;function o(c){let u=0,h=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,w=0,S=0,E=0,b=0,A=0,v=0,T=0,C=0;c.sort(d_);for(let I=0,z=c.length;I<z;I++){const N=c[I],H=N.color,K=N.intensity,X=N.distance;let Q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Li?Q=N.shadow.map.texture:Q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*K,h+=H.g*K,d+=H.b*K;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],K);C++}else if(N.isSunLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=Q;const Le=te.getViewportCount();for(let Ae=0;Ae<Le;Ae++)n.sunShadowMatrix[_+Ae]=te.getMatrix(Ae),n.sunShadowCascade[_+Ae]=te._cascadeData[Ae];_+=Le,g++}n.sun[f]=$,f++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=$,m++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(H).multiplyScalar(K),$.distance=X,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;const te=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,te.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[x]=te.matrix,N.castShadow){const ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=Q,A++}x++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(H).multiplyScalar(K),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=$,w++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const te=N.shadow,ie=t.get(N);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=N.shadow.matrix,b++}n.point[p]=$,p++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(K),$.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[S]=$,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==w||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==b||D.numSpotShadows!==A||D.numSpotMaps!==v||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=w,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=x,D.rectAreaLength=w,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=b,D.numSpotShadows=A,D.numSpotMaps=v,D.numLightProbes=C,n.version=u_++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=0;const p=u.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){const S=c[x];if(S.isSunLight){const E=n.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(S.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Qc(i){const e=new h_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function f_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Qc(i),e.set(s,[o])):r>=a.length?(o=new Qc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],__=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],eu=new Tt,Rs=new L,ja=new L;function v_(i,e,t){let n=new vl;const s=new ye,r=new ye,a=new Ct,o=new Mf,l=new Sf,c={},u=t.maxTextureSize,h={[Pi]:un,[un]:Pi,[Qt]:Qt},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let p=this.type;this.render=function(b,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===yu&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Gn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=p!==this.type;z&&A.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=b.length;N<H;N++){const K=b[N],X=K.shadow;if(X===void 0){Xe("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const Q=X.getFrameExtents();s.multiply(Q),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,X.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ls){if(K.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new on(s.x,s.y,{format:Li,type:dn,minFilter:en,magFilter:en,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new Ys(s.x,s.y,kn),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=ri,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Yt,X.map.depthTexture.magFilter=Yt}else K.isPointLight?(X.map=new Ju(s.x),X.map.depthTexture=new mf(s.x,Xn)):(X.map=new on(s.x,s.y),X.map.depthTexture=new Ys(s.x,s.y,Xn)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=ri,this.type===Hr?(X.map.depthTexture.compareFunction=$?hl:dl,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Yt,X.map.depthTexture.magFilter=Yt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,v);for(let ie=0;ie<te;ie++){const Le=X.getCamera(ie);if(K.isPointLight){const Ae=X.camera,Ze=X.matrix,$e=K.distance||Ae.far;$e!==Ae.far&&(Ae.far=$e,Ae.updateProjectionMatrix()),Rs.setFromMatrixPosition(K.matrixWorld),Ae.position.copy(Rs),ja.copy(Ae.position),ja.add(g_[ie]),Ae.up.copy(__[ie]),Ae.lookAt(ja),Ae.updateMatrixWorld(),Ze.makeTranslation(-Rs.x,-Rs.y,-Rs.z),eu.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),X._frustum.setFromProjectionMatrix(eu,Ae.coordinateSystem,Ae.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(X.map),i.clear());const Ae=X.getViewport(ie);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),I.viewport(a)}n=X.getFrustum(ie),S(A,v,Le,K,this.type)}X.isPointLightShadow!==!0&&this.type===Ls&&x(X,v),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,C,D)};function x(b,A){const v=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(s.x,s.y,{format:Li,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,v,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,v,f,_,null)}function w(b,A,v,T){let C=null;const D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=C.uuid,z=A.uuid;let N=c[I];N===void 0&&(N={},c[I]=N);let H=N[z];H===void 0&&(H=C.clone(),N[z]=H,A.addEventListener("dispose",E)),C=H}if(C.visible=A.visible,C.wireframe=A.wireframe,T===Ls?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:h[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=i.properties.get(C);I.light=v}return C}function S(b,A,v,T,C){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ls)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const z=e.update(b),N=b.material;if(Array.isArray(N)){const H=z.groups;for(let K=0,X=H.length;K<X;K++){const Q=H[K],$=N[Q.materialIndex];if($&&$.visible){const te=w(b,$,T,C);b.onBeforeShadow(i,b,A,v,z,te,Q),i.renderBufferDirect(v,null,z,te,b,Q),b.onAfterShadow(i,b,A,v,z,te,Q)}}}else if(N.visible){const H=w(b,N,T,C);b.onBeforeShadow(i,b,A,v,z,H,null),i.renderBufferDirect(v,null,z,H,b,null),b.onAfterShadow(i,b,A,v,z,H,null)}}const I=b.children;for(let z=0,N=I.length;z<N;z++)S(I[z],A,v,T,C)}function E(b){b.target.removeEventListener("dispose",E);for(const v in c){const T=c[v],C=b.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function x_(i,e){function t(){let O=!1;const pe=new Ct;let ne=null;const me=new Ct(0,0,0,0);return{setMask:function(be){ne!==be&&!O&&(i.colorMask(be,be,be,be),ne=be)},setLocked:function(be){O=be},setClear:function(be,re,Be,Ne,vt){vt===!0&&(be*=Ne,re*=Ne,Be*=Ne),pe.set(be,re,Be,Ne),me.equals(pe)===!1&&(i.clearColor(be,re,Be,Ne),me.copy(pe))},reset:function(){O=!1,ne=null,me.set(-1,0,0,0)}}}function n(){let O=!1,pe=!1,ne=null,me=null,be=null;return{setReversed:function(re){if(pe!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),pe=re;const Ne=be;be=null,this.setClear(Ne)}},getReversed:function(){return pe},setTest:function(re){re?J(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(re){ne!==re&&!O&&(i.depthMask(re),ne=re)},setFunc:function(re){if(pe&&(re=Ah[re]),me!==re){switch(re){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=re}},setLocked:function(re){O=re},setClear:function(re){be!==re&&(be=re,pe&&(re=1-re),i.clearDepth(re))},reset:function(){O=!1,ne=null,me=null,be=null,pe=!1}}}function s(){let O=!1,pe=null,ne=null,me=null,be=null,re=null,Be=null,Ne=null,vt=null;return{setTest:function(ct){O||(ct?J(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ct){pe!==ct&&!O&&(i.stencilMask(ct),pe=ct)},setFunc:function(ct,En,Dn){(ne!==ct||me!==En||be!==Dn)&&(i.stencilFunc(ct,En,Dn),ne=ct,me=En,be=Dn)},setOp:function(ct,En,Dn){(re!==ct||Be!==En||Ne!==Dn)&&(i.stencilOp(ct,En,Dn),re=ct,Be=En,Ne=Dn)},setLocked:function(ct){O=ct},setClear:function(ct){vt!==ct&&(i.clearStencil(ct),vt=ct)},reset:function(){O=!1,pe=null,ne=null,me=null,be=null,re=null,Be=null,Ne=null,vt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,w=null,S=null,E=null,b=null,A=null,v=new We(0,0,0),T=0,C=!1,D=null,I=null,z=null,N=null,H=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),X=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=Q>=2);let te=null,ie={};const Le=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Ze=new Ct().fromArray(Le),$e=new Ct().fromArray(Ae);function tt(O,pe,ne,me){const be=new Uint8Array(4),re=i.createTexture();i.bindTexture(O,re),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(pe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return re}const Y={};Y[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Gs),Ue(!1),Se(jl),J(i.CULL_FACE),Re(Gn);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Z(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function oe(O,pe){return d[O]!==pe?(i.bindFramebuffer(O,pe),d[O]=pe,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ae(O,pe){let ne=g,me=!1;if(O){ne=f.get(pe),ne===void 0&&(ne=[],f.set(pe,ne));const be=O.textures;if(ne.length!==be.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Be=be.length;re<Be;re++)ne[re]=i.COLOR_ATTACHMENT0+re;ne.length=be.length,me=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,me=!0);me&&i.drawBuffers(ne)}function ue(O){return _!==O?(i.useProgram(O),_=O,!0):!1}const ze={[os]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};ze[Jd]=i.MIN,ze[jd]=i.MAX;const Ce={[Qd]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[Tu]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[dh]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(O,pe,ne,me,be,re,Be,Ne,vt,ct){if(O===Gn){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==Yd){if(O!==p||ct!==C){if((x!==os||E!==os)&&(i.blendEquation(i.FUNC_ADD),x=os,E=os),ct)switch(O){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $t:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",O);break}else switch(O){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $t:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",O);break}w=null,S=null,b=null,A=null,v.set(0,0,0),T=0,p=O,C=ct}return}be=be||pe,re=re||ne,Be=Be||me,(pe!==x||be!==E)&&(i.blendEquationSeparate(ze[pe],ze[be]),x=pe,E=be),(ne!==w||me!==S||re!==b||Be!==A)&&(i.blendFuncSeparate(Ce[ne],Ce[me],Ce[re],Ce[Be]),w=ne,S=me,b=re,A=Be),(Ne.equals(v)===!1||vt!==T)&&(i.blendColor(Ne.r,Ne.g,Ne.b,vt),v.copy(Ne),T=vt),p=O,C=!1}function ke(O,pe){O.side===Qt?Z(i.CULL_FACE):J(i.CULL_FACE);let ne=O.side===un;pe&&(ne=!ne),Ue(ne),O.blending===Fs&&O.transparent===!1?Re(Gn):Re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const me=O.stencilWrite;o.setTest(me),me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function Se(O){O!==qd?(J(i.CULL_FACE),O!==I&&(O===jl?i.cullFace(i.BACK):O===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),I=O}function xe(O){O!==z&&(X&&i.lineWidth(O),z=O)}function Ke(O,pe,ne){O?(J(i.POLYGON_OFFSET_FILL),(N!==pe||H!==ne)&&(N=pe,H=ne,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ne))):Z(i.POLYGON_OFFSET_FILL)}function Ge(O){O?J(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function ft(O){O===void 0&&(O=i.TEXTURE0+K-1),te!==O&&(i.activeTexture(O),te=O)}function U(O,pe,ne){ne===void 0&&(te===null?ne=i.TEXTURE0+K-1:ne=te);let me=ie[ne];me===void 0&&(me={type:void 0,texture:void 0},ie[ne]=me),(me.type!==O||me.texture!==pe)&&(te!==ne&&(i.activeTexture(ne),te=ne),i.bindTexture(O,pe||Y[O]),me.type=O,me.texture=pe)}function Ot(){const O=ie[te];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function M(){try{i.texSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function k(){try{i.texSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ce(){try{i.texStorage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function de(){try{i.texStorage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function ee(){try{i.texImage2D(...arguments)}catch(O){rt("WebGLState:",O)}}function se(){try{i.texImage3D(...arguments)}catch(O){rt("WebGLState:",O)}}function he(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function Fe(O,pe){h[O]!==pe&&(i.pixelStorei(O,pe),h[O]=pe)}function ge(O){Ze.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ze.copy(O))}function fe(O){$e.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$e.copy(O))}function Oe(O,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let me=ne.get(O);me===void 0&&(me=i.getUniformBlockIndex(pe,O.name),ne.set(O,me))}function He(O,pe){const me=c.get(pe).get(O);l.get(pe)!==me&&(i.uniformBlockBinding(pe,me,O.__bindingPointIndex),l.set(pe,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,ie={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,w=null,S=null,E=null,b=null,A=null,v=new We(0,0,0),T=0,C=!1,D=null,I=null,z=null,N=null,H=null,Ze.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Z,bindFramebuffer:oe,drawBuffers:ae,useProgram:ue,setBlending:Re,setMaterial:ke,setFlipSided:Ue,setCullFace:Se,setLineWidth:xe,setPolygonOffset:Ke,setScissorTest:Ge,activeTexture:ft,bindTexture:U,unbindTexture:Ot,compressedTexImage2D:lt,compressedTexImage3D:R,texImage2D:ee,texImage3D:se,pixelStorei:Fe,getParameter:he,updateUBOMapping:Oe,uniformBlockBinding:He,texStorage2D:ce,texStorage3D:de,texSubImage2D:M,texSubImage3D:k,compressedTexSubImage2D:W,compressedTexSubImage3D:j,scissor:ge,viewport:fe,reset:Ye}}function M_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,h=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,M){return g?new OffscreenCanvas(R,M):$s("canvas")}function m(R,M,k){let W=1;const j=lt(R);if((j.width>k||j.height>k)&&(W=k/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(W*j.width),de=Math.floor(W*j.height);d===void 0&&(d=_(ce,de));const ee=M?_(ce,de):d;return ee.width=ce,ee.height=de,ee.getContext("2d").drawImage(R,0,0,ce,de),Xe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+de+")."),ee}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,k,W,j,ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;W&&(de=e.get("EXT_texture_norm16"),de||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=M;if(M===i.RED&&(k===i.FLOAT&&(ee=i.R32F),k===i.HALF_FLOAT&&(ee=i.R16F),k===i.UNSIGNED_BYTE&&(ee=i.R8),k===i.UNSIGNED_SHORT&&de&&(ee=de.R16_EXT),k===i.SHORT&&de&&(ee=de.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.R8UI),k===i.UNSIGNED_SHORT&&(ee=i.R16UI),k===i.UNSIGNED_INT&&(ee=i.R32UI),k===i.BYTE&&(ee=i.R8I),k===i.SHORT&&(ee=i.R16I),k===i.INT&&(ee=i.R32I)),M===i.RG&&(k===i.FLOAT&&(ee=i.RG32F),k===i.HALF_FLOAT&&(ee=i.RG16F),k===i.UNSIGNED_BYTE&&(ee=i.RG8),k===i.UNSIGNED_SHORT&&de&&(ee=de.RG16_EXT),k===i.SHORT&&de&&(ee=de.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RG8UI),k===i.UNSIGNED_SHORT&&(ee=i.RG16UI),k===i.UNSIGNED_INT&&(ee=i.RG32UI),k===i.BYTE&&(ee=i.RG8I),k===i.SHORT&&(ee=i.RG16I),k===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),k===i.UNSIGNED_INT&&(ee=i.RGB32UI),k===i.BYTE&&(ee=i.RGB8I),k===i.SHORT&&(ee=i.RGB16I),k===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),k===i.UNSIGNED_INT&&(ee=i.RGBA32UI),k===i.BYTE&&(ee=i.RGBA8I),k===i.SHORT&&(ee=i.RGBA16I),k===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&de&&(ee=de.RGB16_EXT),k===i.SHORT&&de&&(ee=de.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),M===i.RGBA){const se=ce?ea:it.getTransfer(j);k===i.FLOAT&&(ee=i.RGBA32F),k===i.HALF_FLOAT&&(ee=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ee=se===dt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&de&&(ee=de.RGBA16_EXT),k===i.SHORT&&de&&(ee=de.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function E(R,M){let k;return R?M===null||M===Xn||M===Xs?k=i.DEPTH24_STENCIL8:M===kn?k=i.DEPTH32F_STENCIL8:M===Ws&&(k=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xn||M===Xs?k=i.DEPTH_COMPONENT24:M===kn?k=i.DEPTH_COMPONENT32F:M===Ws&&(k=i.DEPTH_COMPONENT16),k}function b(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){const M=R.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&h.delete(M)}function v(R){const M=R.target;M.removeEventListener("dispose",v),D(M)}function T(R){const M=n.get(R);if(M.__webglInit===void 0)return;const k=R.source,W=f.get(k);if(W){const j=W[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(R),Object.keys(W).length===0&&f.delete(k)}n.remove(R)}function C(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const k=R.source,W=f.get(k);delete W[M.__cacheKey],a.memory.textures--}function D(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let j=0;j<M.__webglFramebuffer[W].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[W][j]);else i.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)i.deleteFramebuffer(M.__webglFramebuffer[W]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=R.textures;for(let W=0,j=k.length;W<j;W++){const ce=n.get(k[W]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(k[W])}n.remove(R)}let I=0;function z(){I=0}function N(){return I}function H(R){I=R}function K(){const R=I;return R>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function X(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Q(R,M){const k=n.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const W=R.image;if(W===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function $(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function te(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ie(R,M){const k=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&k.__version!==R.version){oe(k,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const Le={[Vs]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Ae={[Yt]:i.NEAREST,[ph]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ze={[vh]:i.NEVER,[yh]:i.ALWAYS,[xh]:i.LESS,[dl]:i.LEQUAL,[Mh]:i.EQUAL,[hl]:i.GEQUAL,[Sh]:i.GREATER,[bh]:i.NOTEQUAL};function $e(R,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===Sa||M.magFilter===ar||M.magFilter===Ei||M.minFilter===en||M.minFilter===Sa||M.minFilter===ar||M.minFilter===Ei)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Le[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Le[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Le[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ae[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ae[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Yt||M.minFilter!==ar&&M.minFilter!==Ei||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function tt(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));const W=M.source;let j=f.get(W);j===void 0&&(j={},f.set(W,j));const ce=X(M);if(ce!==R.__cacheKey){j[ce]===void 0&&(j[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[ce].usedTimes++;const de=j[R.__cacheKey];de!==void 0&&(j[R.__cacheKey].usedTimes--,de.usedTimes===0&&C(M)),R.__cacheKey=ce,R.__webglTexture=j[ce].texture}return k}function Y(R,M,k){return Math.floor(Math.floor(R/k)/M)}function J(R,M,k,W){const ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,W,M.data);else{ce.sort((Fe,ge)=>Fe.start-ge.start);let de=0;for(let Fe=1;Fe<ce.length;Fe++){const ge=ce[de],fe=ce[Fe],Oe=ge.start+ge.count,He=Y(fe.start,M.width,4),Ye=Y(ge.start,M.width,4);fe.start<=Oe+1&&He===Ye&&Y(fe.start+fe.count-1,M.width,4)===He?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++de,ce[de]=fe)}ce.length=de+1;const ee=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Fe=0,ge=ce.length;Fe<ge;Fe++){const fe=ce[Fe],Oe=Math.floor(fe.start/4),He=Math.ceil(fe.count/4),Ye=Oe%M.width,O=Math.floor(Oe/M.width),pe=He,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ye,O,pe,ne,k,W,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Z(R,M,k){let W=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=i.TEXTURE_3D);const j=tt(R,M),ce=M.source;t.bindTexture(W,R.__webglTexture,i.TEXTURE0+k);const de=n.get(ce);if(ce.version!==de.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ne=it.getPrimaries(it.workingColorSpace),me=M.colorSpace===_i?null:it.getPrimaries(M.colorSpace),be=M.colorSpace===_i||ne===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let se=m(M.image,!1,s.maxTextureSize);se=Ot(M,se);const he=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type);let ge=S(M.internalFormat,he,Fe,M.normalized,M.colorSpace,M.isVideoTexture);$e(W,M);let fe;const Oe=M.mipmaps,He=M.isVideoTexture!==!0,Ye=de.__version===void 0||j===!0,O=ce.dataReady,pe=b(M,se);if(M.isDepthTexture)ge=E(M.format===wi,M.type),Ye&&(He?t.texStorage2D(i.TEXTURE_2D,1,ge,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ge,se.width,se.height,0,he,Fe,null));else if(M.isDataTexture)if(Oe.length>0){He&&Ye&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Oe[0].width,Oe[0].height);for(let ne=0,me=Oe.length;ne<me;ne++)fe=Oe[ne],He?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,Fe,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ge,fe.width,fe.height,0,he,Fe,fe.data);M.generateMipmaps=!1}else He?(Ye&&t.texStorage2D(i.TEXTURE_2D,pe,ge,se.width,se.height),O&&J(M,se,he,Fe)):t.texImage2D(i.TEXTURE_2D,0,ge,se.width,se.height,0,he,Fe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,Oe[0].width,Oe[0].height,se.depth);for(let ne=0,me=Oe.length;ne<me;ne++)if(fe=Oe[ne],M.format!==Pn)if(he!==null)if(He){if(O)if(M.layerUpdates.size>0){const be=Nc(fe.width,fe.height,M.format,M.type);for(const re of M.layerUpdates){const Be=fe.data.subarray(re*be/fe.data.BYTES_PER_ELEMENT,(re+1)*be/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,re,fe.width,fe.height,1,he,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,he,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ge,fe.width,fe.height,se.depth,0,fe.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,he,Fe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ge,fe.width,fe.height,se.depth,0,he,Fe,fe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{He&&Ye&&t.texStorage2D(i.TEXTURE_2D,pe,ge,Oe[0].width,Oe[0].height);for(let ne=0,me=Oe.length;ne<me;ne++)fe=Oe[ne],M.format!==Pn?he!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ge,fe.width,fe.height,0,fe.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,Fe,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ge,fe.width,fe.height,0,he,Fe,fe.data)}else if(M.isDataArrayTexture)if(He){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ge,se.width,se.height,se.depth),O)if(M.layerUpdates.size>0){const ne=Nc(se.width,se.height,M.format,M.type);for(const me of M.layerUpdates){const be=se.data.subarray(me*ne/se.data.BYTES_PER_ELEMENT,(me+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,se.width,se.height,1,he,Fe,be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,he,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,se.width,se.height,se.depth,0,he,Fe,se.data);else if(M.isData3DTexture)He?(Ye&&t.texStorage3D(i.TEXTURE_3D,pe,ge,se.width,se.height,se.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,he,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,ge,se.width,se.height,se.depth,0,he,Fe,se.data);else if(M.isFramebufferTexture){if(Ye)if(He)t.texStorage2D(i.TEXTURE_2D,pe,ge,se.width,se.height);else{let ne=se.width,me=se.height;for(let be=0;be<pe;be++)t.texImage2D(i.TEXTURE_2D,be,ge,ne,me,0,he,Fe,null),ne>>=1,me>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),se.parentNode!==ne){ne.appendChild(se),h.add(M),ne.onpaint=me=>{const be=me.changedElements;for(const re of h)be.includes(re.image)&&(re.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{const be=i.RGBA,re=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,be,re,Be,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(He&&Ye){const ne=lt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,pe,ge,ne.width,ne.height)}for(let ne=0,me=Oe.length;ne<me;ne++)fe=Oe[ne],He?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,he,Fe,fe):t.texImage2D(i.TEXTURE_2D,ne,ge,he,Fe,fe);M.generateMipmaps=!1}else if(He){if(Ye){const ne=lt(se);t.texStorage2D(i.TEXTURE_2D,pe,ge,ne.width,ne.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,ge,he,Fe,se);p(M)&&x(W),de.__version=ce.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function oe(R,M,k){if(M.image.length!==6)return;const W=tt(R,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const ce=n.get(j);if(j.version!==ce.__version||W===!0){t.activeTexture(i.TEXTURE0+k);const de=it.getPrimaries(it.workingColorSpace),ee=M.colorSpace===_i?null:it.getPrimaries(M.colorSpace),se=M.colorSpace===_i||de===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const he=M.isCompressedTexture||M.image[0].isCompressedTexture,Fe=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let re=0;re<6;re++)!he&&!Fe?ge[re]=m(M.image[re],!0,s.maxCubemapSize):ge[re]=Fe?M.image[re].image:M.image[re],ge[re]=Ot(M,ge[re]);const fe=ge[0],Oe=r.convert(M.format,M.colorSpace),He=r.convert(M.type),Ye=S(M.internalFormat,Oe,He,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,pe=ce.__version===void 0||W===!0,ne=j.dataReady;let me=b(M,fe);$e(i.TEXTURE_CUBE_MAP,M);let be;if(he){O&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,fe.width,fe.height);for(let re=0;re<6;re++){be=ge[re].mipmaps;for(let Be=0;Be<be.length;Be++){const Ne=be[Be];M.format!==Pn?Oe!==null?O?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,Ne.width,Ne.height,Oe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,Ye,Ne.width,Ne.height,0,Ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,0,0,Ne.width,Ne.height,Oe,He,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be,Ye,Ne.width,Ne.height,0,Oe,He,Ne.data)}}}else{if(be=M.mipmaps,O&&pe){be.length>0&&me++;const re=lt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,re.width,re.height)}for(let re=0;re<6;re++)if(Fe){O?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge[re].width,ge[re].height,Oe,He,ge[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,ge[re].width,ge[re].height,0,Oe,He,ge[re].data);for(let Be=0;Be<be.length;Be++){const vt=be[Be].image[re].image;O?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,vt.width,vt.height,Oe,He,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,Ye,vt.width,vt.height,0,Oe,He,vt.data)}}else{O?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Oe,He,ge[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ye,Oe,He,ge[re]);for(let Be=0;Be<be.length;Be++){const Ne=be[Be];O?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,0,0,Oe,He,Ne.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be+1,Ye,Oe,He,Ne.image[re])}}}p(M)&&x(i.TEXTURE_CUBE_MAP),ce.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ae(R,M,k,W,j,ce){const de=r.convert(k.format,k.colorSpace),ee=r.convert(k.type),se=S(k.internalFormat,de,ee,k.normalized,k.colorSpace),he=n.get(M),Fe=n.get(k);if(Fe.__renderTarget=M,!he.__hasExternalTextures){const ge=Math.max(1,M.width>>ce),fe=Math.max(1,M.height>>ce);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,se,ge,fe,M.depth,0,de,ee,null):t.texImage2D(j,ce,se,ge,fe,0,de,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,j,Fe.__webglTexture,0,Ge(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,j,Fe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const W=M.depthTexture,j=W&&W.isDepthTexture?W.type:null,ce=E(M.stencilBuffer,j),de=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),ce,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,R)}else{const W=M.textures;for(let j=0;j<W.length;j++){const ce=W[j],de=r.convert(ce.format,ce.colorSpace),ee=r.convert(ce.type),se=S(ce.internalFormat,de,ee,ce.normalized,ce.colorSpace);ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),se,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,M,k){const W=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);if(j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W){if(j.__webglInit===void 0&&(j.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),$e(i.TEXTURE_CUBE_MAP,M.depthTexture);const he=r.convert(M.depthTexture.format),Fe=r.convert(M.depthTexture.type);let ge;M.depthTexture.format===ri?ge=i.DEPTH_COMPONENT24:M.depthTexture.format===wi&&(ge=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ge,M.width,M.height,0,he,Fe,null)}}else Q(M.depthTexture,0);const ce=j.__webglTexture,de=Ge(M),ee=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,se=M.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ri)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,ce,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,ce,0);else if(M.depthTexture.format===wi)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,ce,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(R){const M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const W=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=W}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let W=0;W<6;W++)ze(M.__webglFramebuffer[W],R,W);else{const W=R.texture.mipmaps;W&&W.length>0?ze(M.__webglFramebuffer[0],R,0):ze(M.__webglFramebuffer,R,0)}else if(k){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=i.createRenderbuffer(),ue(M.__webglDepthbuffer[W],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}}else{const W=R.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ue(M.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,M,k){const W=n.get(R);M!==void 0&&ae(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ce(R)}function ke(R){const M=R.texture,k=n.get(R),W=n.get(M);R.addEventListener("dispose",v);const j=R.textures,ce=R.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=M.version,a.memory.textures++),ce){k.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ee]=[];for(let se=0;se<M.mipmaps.length;se++)k.__webglFramebuffer[ee][se]=i.createFramebuffer()}else k.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)k.__webglFramebuffer[ee]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(de)for(let ee=0,se=j.length;ee<se;ee++){const he=n.get(j[ee]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ee=0;ee<j.length;ee++){const se=j[ee];k.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);const he=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),ge=S(se.internalFormat,he,Fe,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),fe=Ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ge,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,k.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),$e(i.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)ae(k.__webglFramebuffer[ee][se],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,se);else ae(k.__webglFramebuffer[ee],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(M)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ee=0,se=j.length;ee<se;ee++){const he=j[ee],Fe=n.get(he);let ge=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Fe.__webglTexture),$e(ge,he),ae(k.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+ee,ge,0),p(he)&&x(ge)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,W.__webglTexture),$e(ee,M),M.mipmaps&&M.mipmaps.length>0)for(let se=0;se<M.mipmaps.length;se++)ae(k.__webglFramebuffer[se],R,M,i.COLOR_ATTACHMENT0,ee,se);else ae(k.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ee,0);p(M)&&x(ee),t.unbindTexture()}R.depthBuffer&&Ce(R)}function Ue(R){const M=R.textures;for(let k=0,W=M.length;k<W;k++){const j=M[k];if(p(j)){const ce=w(R),de=n.get(j).__webglTexture;t.bindTexture(ce,de),x(ce),t.unbindTexture()}}}const Se=[],xe=[];function Ke(R){if(R.samples>0){if(ft(R)===!1){const M=R.textures,k=R.width,W=R.height;let j=i.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(R),ee=M.length>1;if(ee)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const se=R.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<M.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);const Fe=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,k,W,0,0,k,W,j,i.NEAREST),l===!0&&(Se.length=0,xe.length=0,Se.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(Se.push(ce),xe.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);const Fe=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ge(R){return Math.min(s.maxSamples,R.samples)}function ft(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(R){const M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Ot(R,M){const k=R.colorSpace,W=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Qr&&k!==_i&&(it.getTransfer(k)===dt?(W!==Pn||j!==mn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",k)),M}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=N,this.setTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=te,this.setTextureCube=ie,this.rebindTextures=Re,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function S_(i,e){function t(n,s=_i){let r;const a=it.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Ru)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===Pn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Du)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===Xr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===vo||n===xo||n===Mo||n===So||n===Jr||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===vo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===No||n===Do||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Ho||n===jr||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class T_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:b_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E_ extends Fi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new T_,p={},x=t.getContextAttributes();let w=null,S=null;const E=[],b=[],A=new ye;let v=null,T=null;const C=new cn;C.viewport=new Ct;const D=new cn;D.viewport=new Ct;const I=[C,D],z=new Pf;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=E[Y];return J===void 0&&(J=new Ra,E[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=E[Y];return J===void 0&&(J=new Ra,E[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=E[Y];return J===void 0&&(J=new Ra,E[Y]=J),J.getHandSpace()};function K(Y){const J=b.indexOf(Y.inputSource);if(J===-1)return;const Z=E[J];Z!==void 0&&(Z.update(Y.inputSource,Y.frame,c||a),Z.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<E.length;Y++){const J=b[Y];J!==null&&(b[Y]=null,E[Y].disconnect(J))}N=null,H=null,m.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,S=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),T!==null){const Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,oe=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=x.stencil?wi:ri,oe=x.stencil?Xs:Xn);const ue={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new on(d.textureWidth,d.textureHeight,{format:Pn,type:mn,depthTexture:new Ys(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new on(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let J=0;J<Y.removed.length;J++){const Z=Y.removed[J],oe=b.indexOf(Z);oe>=0&&(b[oe]=null,E[oe].disconnect(Z))}for(let J=0;J<Y.added.length;J++){const Z=Y.added[J];let oe=b.indexOf(Z);if(oe===-1){for(let ue=0;ue<E.length;ue++)if(ue>=b.length){b.push(Z),oe=ue;break}else if(b[ue]===null){b[ue]=Z,oe=ue;break}if(oe===-1)break}const ae=E[oe];ae&&ae.connect(Z)}}const $=new L,te=new L;function ie(Y,J,Z){$.setFromMatrixPosition(J.matrixWorld),te.setFromMatrixPosition(Z.matrixWorld);const oe=$.distanceTo(te),ae=J.projectionMatrix.elements,ue=Z.projectionMatrix.elements,ze=ae[14]/(ae[10]-1),Ce=ae[14]/(ae[10]+1),Re=(ae[9]+1)/ae[5],ke=(ae[9]-1)/ae[5],Ue=(ae[8]-1)/ae[0],Se=(ue[8]+1)/ue[0],xe=ze*Ue,Ke=ze*Se,Ge=oe/(-Ue+Se),ft=Ge*-Ue;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ft),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ae[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const U=ze+Ge,Ot=Ce+Ge,lt=xe-ft,R=Ke+(oe-ft),M=Re*Ce/Ot*U,k=ke*Ce/Ot*U;Y.projectionMatrix.makePerspective(lt,R,M,k,U,Ot),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Le(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,Z=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),z.near=D.near=C.near=J,z.far=D.far=C.far=Z,(N!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,H=z.far),z.layers.mask=Y.layers.mask|6,C.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const oe=Y.parent,ae=z.cameras;Le(z,oe);for(let ue=0;ue<ae.length;ue++)Le(ae[ue],oe);ae.length===2?ie(z,C,D):z.projectionMatrix.copy(C.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),Ae(Y,z,oe)};function Ae(Y,J,Z){Z===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(Z.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ms*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Y){return p[Y]};let Ze=null;function $e(Y,J){if(u=J.getViewerPose(c||a),g=J,u!==null){const Z=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let oe=!1;Z.length!==z.cameras.length&&(z.cameras.length=0,oe=!0);for(let Ce=0;Ce<Z.length;Ce++){const Re=Z[Ce];let ke=null;if(f!==null)ke=f.getViewport(Re);else{const Se=h.getViewSubImage(d,Re);ke=Se.viewport,Ce===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let Ue=I[Ce];Ue===void 0&&(Ue=new cn,Ue.layers.enable(Ce),Ue.viewport=new Ct,I[Ce]=Ue),Ue.matrix.fromArray(Re.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Re.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ke.x,ke.y,ke.width,ke.height),Ce===0&&(z.matrix.copy(Ue.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),oe===!0&&z.cameras.push(Ue)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ce=h.getDepthInformation(Z[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<Z.length;Ce++){const Re=Z[Ce].camera;if(Re){let ke=p[Re];ke||(ke=new Wu,p[Re]=ke);const Ue=h.getCameraImage(Re);ke.sourceTexture=Ue}}}}for(let Z=0;Z<E.length;Z++){const oe=b[Z],ae=E[Z];oe!==null&&ae!==void 0&&ae.update(oe,J,c||a)}Ze&&Ze(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const tt=new Ku;tt.setAnimationLoop($e),this.setAnimationLoop=function(Y){Ze=Y},this.dispose=function(){}}}const w_=new Tt,nd=new qe;nd.set(-1,0,0,0,1,0,0,0,1);function A_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),w=x.envMap,S=x.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){const b=E.program;n.uniformBlockBinding(S,b)}function c(S,E){let b=s[S.id];b===void 0&&(m(S),b=u(S),s[S.id]=b,S.addEventListener("dispose",x));const A=E.program;n.updateUBOMapping(S,A);const v=e.render.frame;r[S.id]!==v&&(d(S),r[S.id]=v)}function u(S){const E=h();S.__bindingPointIndex=E;const b=i.createBuffer(),A=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const E=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,T=b.length;v<T;v++){const C=b[v];if(Array.isArray(C))for(let D=0,I=C.length;D<I;D++)f(C[D],v,D,A);else f(C,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,E,b,A){if(_(S,E,b,A)===!0){const v=S.__offset,T=S.value;if(Array.isArray(T)){let C=0;for(let D=0;D<T.length;D++){const I=T[D],z=p(I);g(I,S.__data,C),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(C+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function g(S,E,b){typeof S=="number"||typeof S=="boolean"?E[0]=S:S.isMatrix3?(E[0]=S.elements[0],E[1]=S.elements[1],E[2]=S.elements[2],E[3]=0,E[4]=S.elements[3],E[5]=S.elements[4],E[6]=S.elements[5],E[7]=0,E[8]=S.elements[6],E[9]=S.elements[7],E[10]=S.elements[8],E[11]=0):ArrayBuffer.isView(S)?E.set(new S.constructor(S.buffer,S.byteOffset,E.length)):S.toArray(E,b)}function _(S,E,b,A){const v=S.value,T=E+"_"+b;if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:ArrayBuffer.isView(v)?A[T]=v.slice():A[T]=v.clone(),!0;{const C=A[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(S){const E=S.uniforms;let b=0;const A=16;for(let T=0,C=E.length;T<C;T++){const D=Array.isArray(E[T])?E[T]:[E[T]];for(let I=0,z=D.length;I<z;I++){const N=D[I],H=Array.isArray(N.value)?N.value:[N.value];for(let K=0,X=H.length;K<X;K++){const Q=H[K],$=p(Q),te=b%A,ie=te%$.boundary,Le=te+ie;b+=ie,Le!==0&&A-Le<$.storage&&(b+=A-Le),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=$.storage}}}const v=b%A;return v>0&&(b+=A-v),S.__size=b,S.__cache={},this}function p(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),E}function x(S){const E=S.target;E.removeEventListener("dispose",x);const b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function w(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}const R_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function P_(){return On===null&&(On=new hf(R_,16,16,Li,dn),On.name="DFG_LUT",On.minFilter=en,On.magFilter=en,On.wrapS=ei,On.wrapT=ei,On.generateMipmaps=!1,On.needsUpdate=!0),On}class I_{constructor(e={}){const{canvas:t=Eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,m=new Set([ul,cl,ll]),p=new Set([mn,Xn,Ws,Xs,al,ol]),x=new Uint32Array(4),w=new Int32Array(4),S=new L;let E=null,b=null;const A=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,I=null,z=null,N=null,H=null;this._outputColorSpace=an;let K=0,X=0,Q=null,$=-1,te=null;const ie=new Ct,Le=new Ct;let Ae=null;const Ze=new We(0);let $e=0,tt=t.width,Y=t.height,J=1,Z=null,oe=null;const ae=new Ct(0,0,tt,Y),ue=new Ct(0,0,tt,Y);let ze=!1;const Ce=new vl;let Re=!1,ke=!1;const Ue=new Tt,Se=new L,xe=new Ct,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ft(){return Q===null?J:1}let U=n;function Ot(y,F){return t.getContext(y,F)}let lt,R,M,k,W,j,ce,de,ee,se,he,Fe,ge,fe,Oe,He,Ye,O,pe,ne,me,be,re;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jo}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",En,!1),U===null){const F="webgl2";if(U=Ot(F,y),U===null)throw Ot(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(y){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",En,!1),rt("WebGLRenderer: "+y.message),y}function Be(){lt=new P0(U),lt.init(),me=new S_(U,lt),R=new M0(U,lt,e,me),M=new x_(U,lt),R.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),z=U.createFramebuffer(),N=U.createFramebuffer(),H=U.createFramebuffer(),k=new N0(U),W=new r_,j=new M_(U,lt,M,W,R,me,k),ce=new R0(C),de=new Uf(U),be=new v0(U,de),ee=new I0(U,de,k,be),se=new U0(U,ee,de,be,k),O=new D0(U,R,j),Oe=new S0(W),he=new s_(C,ce,lt,R,be,Oe),Fe=new A_(C,W),ge=new o_,fe=new f_(lt),Ye=new _0(C,ce,M,se,g,l),He=new v_(C,se,R),re=new C_(U,k,R,M),pe=new x0(U,lt,k),ne=new L0(U,lt,k),k.programs=he.programs,C.capabilities=R,C.extensions=lt,C.properties=W,C.renderLists=ge,C.shadowMap=He,C.state=M,C.info=k}_!==mn&&(T=new O0(_,t.width,t.height,o,s,r));const Ne=new E_(C,U);this.xr=Ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize(tt,Y,!1))},this.getSize=function(y){return y.set(tt,Y)},this.setSize=function(y,F,q=!0){if(Ne.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=y,Y=F,t.width=Math.floor(y*J),t.height=Math.floor(F*J),q===!0&&(t.style.width=y+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(tt*J,Y*J).floor()},this.setDrawingBufferSize=function(y,F,q){tt=y,Y=F,J=q,t.width=Math.floor(y*q),t.height=Math.floor(F*q),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===mn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ie)},this.getViewport=function(y){return y.copy(ae)},this.setViewport=function(y,F,q,G){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,F,q,G),M.viewport(ie.copy(ae).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(ue)},this.setScissor=function(y,F,q,G){y.isVector4?ue.set(y.x,y.y,y.z,y.w):ue.set(y,F,q,G),M.scissor(Le.copy(ue).multiplyScalar(J).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){M.setScissorTest(ze=y)},this.setOpaqueSort=function(y){Z=y},this.setTransparentSort=function(y){oe=y},this.getClearColor=function(y){return y.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,q=!0){let G=0;if(y){let V=!1;if(Q!==null){const Me=Q.texture.format;V=m.has(Me)}if(V){const Me=Q.texture.type,Ee=p.has(Me),ve=Ye.getClearColor(),Pe=Ye.getClearAlpha(),De=ve.r,Je=ve.g,et=ve.b;Ee?(x[0]=De,x[1]=Je,x[2]=et,x[3]=Pe,U.clearBufferuiv(U.COLOR,0,x)):(w[0]=De,w[1]=Je,w[2]=et,w[3]=Pe,U.clearBufferiv(U.COLOR,0,w))}else G|=U.COLOR_BUFFER_BIT}F&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),I=y},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",En,!1),Ye.dispose(),ge.dispose(),fe.dispose(),W.dispose(),ce.dispose(),se.dispose(),be.dispose(),re.dispose(),he.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",kl),Ne.removeEventListener("sessionend",Hl),xi.stop()};function vt(y){y.preventDefault(),ta("WebGLRenderer: Context Lost."),D=!0}function ct(){ta("WebGLRenderer: Context Restored."),D=!1;const y=k.autoReset,F=He.enabled,q=He.autoUpdate,G=He.needsUpdate,V=He.type;Be(),k.autoReset=y,He.enabled=F,He.autoUpdate=q,He.needsUpdate=G,He.type=V}function En(y){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Dn(y){const F=y.target;F.removeEventListener("dispose",Dn),gd(F)}function gd(y){_d(y),W.remove(y)}function _d(y){const F=W.get(y).programs;F!==void 0&&(F.forEach(function(q){he.releaseProgram(q)}),y.isShaderMaterial&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,q,G,V,Me){F===null&&(F=Ke);const Ee=V.isMesh&&V.matrixWorld.determinantAffine()<0,ve=Md(y,F,q,G,V);M.setMaterial(G,Ee);let Pe=q.index,De=1;if(G.wireframe===!0){if(Pe=ee.getWireframeAttribute(q),Pe===void 0)return;De=2}const Je=q.drawRange,et=q.attributes.position;let Ie=Je.start*De,ut=(Je.start+Je.count)*De;Me!==null&&(Ie=Math.max(Ie,Me.start*De),ut=Math.min(ut,(Me.start+Me.count)*De)),Pe!==null?(Ie=Math.max(Ie,0),ut=Math.min(ut,Pe.count)):et!=null&&(Ie=Math.max(Ie,0),ut=Math.min(ut,et.count));const Nt=ut-Ie;if(Nt<0||Nt===1/0)return;be.setup(V,G,ve,q,Pe);let St,_t=pe;if(Pe!==null&&(St=de.get(Pe),_t=ne,_t.setIndex(St)),V.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*ft()),_t.setMode(U.LINES)):_t.setMode(U.TRIANGLES);else if(V.isLine){let Zt=G.linewidth;Zt===void 0&&(Zt=1),M.setLineWidth(Zt*ft()),V.isLineSegments?_t.setMode(U.LINES):V.isLineLoop?_t.setMode(U.LINE_LOOP):_t.setMode(U.LINE_STRIP)}else V.isPoints?_t.setMode(U.POINTS):V.isSprite&&_t.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))_t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Zt=V._multiDrawStarts,Te=V._multiDrawCounts,nn=V._multiDrawCount,at=Pe?de.get(Pe).bytesPerElement:1,_n=W.get(G).currentProgram.getUniforms();for(let Un=0;Un<nn;Un++)_n.setValue(U,"_gl_DrawID",Un),_t.render(Zt[Un]/at,Te[Un])}else if(V.isInstancedMesh)_t.renderInstances(Ie,Nt,V.count);else if(q.isInstancedBufferGeometry){const Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Zt);_t.renderInstances(Ie,Nt,Te)}else _t.render(Ie,Nt)};function zl(y,F,q,G){I!==null&&y.isNodeMaterial&&I.setObject(G,y),Re===!0&&Oe.setState(y,q,!1),y.transparent===!0&&y.side===Qt&&y.forceSinglePass===!1?(y.side=un,y.needsUpdate=!0,sr(y,F,G),y.side=Pi,y.needsUpdate=!0,sr(y,F,G),y.side=Qt):sr(y,F,G)}this.compile=function(y,F,q=null){q===null&&(q=y),I!==null&&I.renderStart(y,F,q),b=fe.get(q),b.init(F),v.push(b),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),y!==q&&y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),ke=this.localClippingEnabled,Re=Oe.init(this.clippingPlanes,ke),Re===!0&&Oe.setGlobalState(this.clippingPlanes,F),I!==null&&He.render(b.state.shadowsArray,q,F);const G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Ee=0;Ee<Me.length;Ee++){const ve=Me[Ee];zl(ve,q,F,V),G.add(ve)}else zl(Me,q,F,V),G.add(Me)}),b=v.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(y,F,q=null){const G=this.compile(y,F,q);return new Promise(V=>{function Me(){if(G.forEach(function(Ee){const Pe=W.get(Ee).currentProgram;(Pe===void 0||Pe.isReady())&&G.delete(Ee)}),G.size===0){V(y);return}setTimeout(Me,10)}lt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let _a=null;function vd(y){_a&&_a(y)}function kl(){xi.stop()}function Hl(){xi.start()}const xi=new Ku;xi.setAnimationLoop(vd),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(y){_a=y,Ne.setAnimationLoop(y),y===null?xi.stop():xi.start()},Ne.addEventListener("sessionstart",kl),Ne.addEventListener("sessionend",Hl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(y,F);const q=Ne.enabled===!0&&Ne.isPresenting===!0,G=T!==null&&(Q===null||q)&&T.begin(C,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(F),F=Ne.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,Q),b=fe.get(y,v.length),b.init(F),b.state.textureUnits=j.getTextureUnits(),v.push(b),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ce.setFromProjectionMatrix(Ue,Hn,F.reversedDepth),ke=this.localClippingEnabled,Re=Oe.init(this.clippingPlanes,ke),E=ge.get(y,A.length),E.init(),A.push(E),Ne.enabled===!0&&Ne.isPresenting===!0){const Ee=C.xr.getDepthSensingMesh();Ee!==null&&va(Ee,F,-1/0,C.sortObjects)}va(y,F,0,C.sortObjects),E.finish(),I!==null&&I.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Z,oe),Ge=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ge&&Ye.addToRenderList(E,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Re===!0&&Oe.beginShadows();const V=b.state.shadowsArray;if(He.render(V,y,F),Re===!0&&Oe.endShadows(),(G&&T.hasRenderPass())===!1){const Ee=E.opaque,ve=E.transmissive;if(b.setupLights(),F.isArrayCamera){const Pe=F.cameras;if(ve.length>0)for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De];Vl(Ee,ve,y,et)}Ge&&Ye.render(y);for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De];Gl(E,y,et,et.viewport)}}else ve.length>0&&Vl(Ee,ve,y,F),Ge&&Ye.render(y),Gl(E,y,F)}Q!==null&&X===0&&(j.updateMultisampleRenderTarget(Q),j.updateRenderTargetMipmap(Q)),G&&T.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),be.resetDefaultState(),$=-1,te=null,v.pop(),v.length>0?(b=v[v.length-1],j.setTextureUnits(b.state.textureUnits),Re===!0&&Oe.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,I!==null&&I.renderEnd()};function va(y,F,q,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(Ce)){G&&xe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ue);const Ee=se.update(y),ve=y.material;ve.visible&&E.push(y,Ee,ve,q,xe.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(Ce))){const Ee=se.update(y),ve=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),xe.copy(y.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),xe.copy(Ee.boundingSphere.center)),xe.applyMatrix4(y.matrixWorld).applyMatrix4(Ue)),Array.isArray(ve)){const Pe=Ee.groups;for(let De=0,Je=Pe.length;De<Je;De++){const et=Pe[De],Ie=ve[et.materialIndex];Ie&&Ie.visible&&E.push(y,Ee,Ie,q,xe.z,et,F)}}else ve.visible&&E.push(y,Ee,ve,q,xe.z,null,F)}}const Me=y.children;for(let Ee=0,ve=Me.length;Ee<ve;Ee++)va(Me[Ee],F,q,G)}function Gl(y,F,q,G){const{opaque:V,transmissive:Me,transparent:Ee}=y;b.setupLightsView(q),Re===!0&&Oe.setGlobalState(C.clippingPlanes,q),G&&M.viewport(ie.copy(G)),V.length>0&&ir(V,F,q),Me.length>0&&ir(Me,F,q),Ee.length>0&&ir(Ee,F,q),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Vl(y,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Ie=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:Ie?dn:mn,minFilter:Ei,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Me=b.state.transmissionRenderTarget[G.id],Ee=G.viewport||ie;Me.setSize(Ee.z*C.transmissionResolutionScale,Ee.w*C.transmissionResolutionScale);const ve=C.getRenderTarget(),Pe=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(Ze),$e=C.getClearAlpha(),$e<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&Ye.render(q);const Je=C.toneMapping;C.toneMapping=Vn;const et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),Re===!0&&Oe.setGlobalState(C.clippingPlanes,G),ir(y,q,G),j.updateMultisampleRenderTarget(Me),j.updateRenderTargetMipmap(Me),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ut=0,Nt=F.length;ut<Nt;ut++){const St=F[ut],{object:_t,geometry:Zt,material:Te,group:nn}=St;if(Te.side===Qt&&_t.layers.test(G.layers)){const at=Te.side;Te.side=un,Te.needsUpdate=!0,Wl(_t,q,G,Zt,Te,nn),Te.side=at,Te.needsUpdate=!0,Ie=!0}}Ie===!0&&(j.updateMultisampleRenderTarget(Me),j.updateRenderTargetMipmap(Me))}C.setRenderTarget(ve,Pe,De),C.setClearColor(Ze,$e),et!==void 0&&(G.viewport=et),C.toneMapping=Je}function ir(y,F,q){const G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Me=y.length;V<Me;V++){const Ee=y[V],{object:ve,geometry:Pe,group:De}=Ee;let Je=Ee.material;Je.allowOverride===!0&&G!==null&&(Je=G),ve.layers.test(q.layers)&&Wl(ve,F,q,Pe,Je,De)}}function Wl(y,F,q,G,V,Me){I!==null&&V.isNodeMaterial&&I.setObject(y,V),y.onBeforeRender(C,F,q,G,V,Me),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(C,F,q,G,y,Me),V.transparent===!0&&V.side===Qt&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,C.renderBufferDirect(q,F,G,V,y,Me),V.side=Pi,V.needsUpdate=!0,C.renderBufferDirect(q,F,G,V,y,Me),V.side=Qt):C.renderBufferDirect(q,F,G,V,y,Me),y.onAfterRender(C,F,q,G,V,Me)}function sr(y,F,q){F.isScene!==!0&&(F=Ke);const G=W.get(y),V=b.state.lights,Me=b.state.shadowsArray,Ee=V.state.version,ve=he.getParameters(y,V.state,Me,F,q,b.state.lightProbeGridArray),Pe=he.getProgramCacheKey(ve);let De=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;const Je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=ce.get(y.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Dn),De=new Map,G.programs=De);let et=De.get(Pe);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Ee)return ql(y,ve),et}else ve.uniforms=he.getUniforms(y),I!==null&&y.isNodeMaterial&&I.build(y,q,ve),y.onBeforeCompile(ve,C),et=he.acquireProgram(ve,Pe),De.set(Pe,et),G.uniforms=ve.uniforms;const Ie=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=Oe.uniform),ql(y,ve),G.needsLights=bd(y),G.lightsStateVersion=Ee,G.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=et,G.uniformsList=null,et}function Xl(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=qr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function ql(y,F){const q=W.get(y);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function xd(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(F.matrixWorld);for(let q=0,G=y.length;q<G;q++){const V=y[q];if(V.texture!==null&&V.boundingBox.containsPoint(S))return V}return null}function Md(y,F,q,G,V){F.isScene!==!0&&(F=Ke),j.resetTextureUnits();const Me=F.fog,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ve=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=ce.get(G.envMap||Ee,Pe),Je=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,Nt=!!q.morphAttributes.color;let St=Vn;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(St=C.toneMapping);const _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=_t!==void 0?_t.length:0,Te=W.get(G),nn=b.state.lights;if(Re===!0&&(ke===!0||y!==te)){const xt=y===te&&G.id===$;Oe.setState(G,y,xt)}let at=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==nn.state.version||Te.outputColorSpace!==ve||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==De||G.fog===!0&&Te.fog!==Me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Oe.numPlanes||Te.numIntersection!==Oe.numIntersection)||Te.vertexAlphas!==Je||Te.vertexTangents!==et||Te.morphTargets!==Ie||Te.morphNormals!==ut||Te.morphColors!==Nt||Te.toneMapping!==St||Te.morphTargetsCount!==Zt||!!Te.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Te.__version=G.version);let _n=Te.currentProgram;at===!0&&(_n=sr(G,F,V),I&&G.isNodeMaterial&&I.onUpdateProgram(G,_n,Te));let Un=!1,oi=!1,zi=!1;const gt=_n.getUniforms(),Pt=Te.uniforms;if(M.useProgram(_n.program)&&(Un=!0,oi=!0,zi=!0),G.id!==$&&($=G.id,oi=!0),Te.needsLights){const xt=xd(b.state.lightProbeGridArray,V);Te.lightProbeGrid!==xt&&(Te.lightProbeGrid=xt,oi=!0)}if(Un||te!==y){M.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",y.projectionMatrix),gt.setValue(U,"viewMatrix",y.matrixWorldInverse);const ci=gt.map.cameraPosition;ci!==void 0&&ci.setValue(U,Se.setFromMatrixPosition(y.matrixWorld)),R.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,oi=!0,zi=!0)}if(Te.needsLights&&(nn.state.sunShadowMap.length>0&&gt.setValue(U,"sunShadowMap",nn.state.sunShadowMap,j),nn.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",nn.state.directionalShadowMap,j),nn.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",nn.state.spotShadowMap,j),nn.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",nn.state.pointShadowMap,j)),V.isSkinnedMesh){gt.setOptional(U,V,"bindMatrix"),gt.setOptional(U,V,"bindMatrixInverse");const xt=V.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),gt.setValue(U,"boneTexture",xt.boneTexture,j))}V.isBatchedMesh&&(gt.setOptional(U,V,"batchingTexture"),gt.setValue(U,"batchingTexture",V._matricesTexture,j),gt.setOptional(U,V,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",V._indirectTexture,j),gt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",V._colorsTexture,j));const li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&O.update(V,q,_n),(oi||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,gt.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Pt.envMapIntensity.value=F.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=P_()),oi){if(gt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&Sd(Pt,zi),Me&&G.fog===!0&&Fe.refreshFogUniforms(Pt,Me),Fe.refreshMaterialUniforms(Pt,G,J,Y,b.state.transmissionRenderTarget[y.id]),Te.needsLights&&Te.lightProbeGrid){const xt=Te.lightProbeGrid;Pt.probesSH.value=xt.texture,Pt.probesMin.value.copy(xt.boundingBox.min),Pt.probesMax.value.copy(xt.boundingBox.max),Pt.probesResolution.value.copy(xt.resolution)}qr.upload(U,Xl(Te),Pt,j)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qr.upload(U,Xl(Te),Pt,j),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(U,"center",V.center),gt.setValue(U,"modelViewMatrix",V.modelViewMatrix),gt.setValue(U,"normalMatrix",V.normalMatrix),gt.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const xt=G.uniformsGroups;for(let ci=0,ki=xt.length;ci<ki;ci++){const Yl=xt[ci];re.update(Yl,_n),re.bind(Yl,_n)}}return _n}function Sd(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function bd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,F,q){const G=W.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),W.get(y.texture).__webglTexture=F,W.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const q=W.get(y);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,q=0){Q=y,K=F,X=q;let G=null,V=!1,Me=!1;if(y){const ve=W.get(y);if(ve.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(U.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(y.viewport),Le.copy(y.scissor),Ae=y.scissorTest,M.viewport(ie),M.scissor(Le),M.setScissorTest(Ae),$=-1;return}else if(ve.__webglFramebuffer===void 0)j.setupRenderTarget(y);else if(ve.__hasExternalTextures)j.rebindTextures(y,W.get(y.texture).__webglTexture,W.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Je=y.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&W.has(Je)&&(y.width!==Je.image.width||y.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(y)}}const Pe=y.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);const De=W.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?G=De[F][q]:G=De[F],V=!0):y.samples>0&&j.useMultisampledRTT(y)===!1?G=W.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[q]:G=De,ie.copy(y.viewport),Le.copy(y.scissor),Ae=y.scissorTest}else ie.copy(ae).multiplyScalar(J).floor(),Le.copy(ue).multiplyScalar(J).floor(),Ae=ze;if(q!==0&&(G=z),M.bindFramebuffer(U.FRAMEBUFFER,G)&&M.drawBuffers(y,G),M.viewport(ie),M.scissor(Le),M.setScissorTest(Ae),V){const ve=W.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,q)}else if(Me){const ve=F;for(let Pe=0;Pe<y.textures.length;Pe++){const De=W.get(y.textures[Pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pe,De.__webglTexture,q,ve)}}else if(y!==null&&q!==0){const ve=W.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,q)}$=-1};function $l(y){const F=W.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=R.textureFormatReadable(y.format),F.__typeReadable=R.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,q,G,V,Me,Ee,ve=0){if(!(y&&y.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){M.bindFramebuffer(U.FRAMEBUFFER,Pe);try{const De=y.textures[ve],Je=De.format,et=De.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);const Ie=$l(De);if(Ie.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&q>=0&&q<=y.height-V&&U.readPixels(F,q,G,V,me.convert(Je),me.convert(et),Me)}finally{const De=Q!==null?W.get(Q).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,q,G,V,Me,Ee,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(F>=0&&F<=y.width-G&&q>=0&&q<=y.height-V){M.bindFramebuffer(U.FRAMEBUFFER,Pe);const De=y.textures[ve],Je=De.format,et=De.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);const Ie=$l(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(F,q,G,V,me.convert(Je),me.convert(et),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Nt=Q!==null?W.get(Q).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Nt);const St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wh(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ut),U.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,q=0){const G=Math.pow(2,-q),V=Math.floor(y.image.width*G),Me=Math.floor(y.image.height*G),Ee=F!==null?F.x:0,ve=F!==null?F.y:0;j.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ee,ve,V,Me),M.unbindTexture()},this.copyTextureToTexture=function(y,F,q=null,G=null,V=0,Me=0){let Ee,ve,Pe,De,Je,et,Ie,ut,Nt;const St=y.isCompressedTexture?y.mipmaps[Me]:y.image;if(q!==null)Ee=q.max.x-q.min.x,ve=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,Je=q.min.y,et=q.isBox3?q.min.z:0;else{const Pt=Math.pow(2,-V);Ee=Math.floor(St.width*Pt),ve=Math.floor(St.height*Pt),y.isDataArrayTexture?Pe=St.depth:y.isData3DTexture?Pe=Math.floor(St.depth*Pt):Pe=1,De=0,Je=0,et=0}G!==null?(Ie=G.x,ut=G.y,Nt=G.z):(Ie=0,ut=0,Nt=0);const _t=me.convert(F.format),Zt=me.convert(F.type);let Te;F.isData3DTexture?(j.setTexture3D(F,0),Te=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(j.setTexture2DArray(F,0),Te=U.TEXTURE_2D_ARRAY):(j.setTexture2D(F,0),Te=U.TEXTURE_2D),M.activeTexture(U.TEXTURE0),M.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),M.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),M.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const nn=M.getParameter(U.UNPACK_ROW_LENGTH),at=M.getParameter(U.UNPACK_IMAGE_HEIGHT),_n=M.getParameter(U.UNPACK_SKIP_PIXELS),Un=M.getParameter(U.UNPACK_SKIP_ROWS),oi=M.getParameter(U.UNPACK_SKIP_IMAGES);M.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),M.pixelStorei(U.UNPACK_SKIP_PIXELS,De),M.pixelStorei(U.UNPACK_SKIP_ROWS,Je),M.pixelStorei(U.UNPACK_SKIP_IMAGES,et);const zi=y.isDataArrayTexture||y.isData3DTexture,gt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Pt=W.get(y),li=W.get(F),xt=W.get(Pt.__renderTarget),ci=W.get(li.__renderTarget);M.bindFramebuffer(U.READ_FRAMEBUFFER,xt.__webglFramebuffer),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let ki=0;ki<Pe;ki++)zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.get(y).__webglTexture,V,et+ki),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.get(F).__webglTexture,Me,Nt+ki)),U.blitFramebuffer(De,Je,Ee,ve,Ie,ut,Ee,ve,U.DEPTH_BUFFER_BIT,U.NEAREST);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||W.has(y)){const Pt=W.get(y),li=W.get(F);M.bindFramebuffer(U.READ_FRAMEBUFFER,N),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let xt=0;xt<Pe;xt++)zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,V,et+xt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,V),gt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,li.__webglTexture,Me,Nt+xt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,li.__webglTexture,Me),V!==0?U.blitFramebuffer(De,Je,Ee,ve,Ie,ut,Ee,ve,U.COLOR_BUFFER_BIT,U.NEAREST):gt?U.copyTexSubImage3D(Te,Me,Ie,ut,Nt+xt,De,Je,Ee,ve):U.copyTexSubImage2D(Te,Me,Ie,ut,De,Je,Ee,ve);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gt?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Te,Me,Ie,ut,Nt,Ee,ve,Pe,_t,Zt,St.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,Me,Ie,ut,Nt,Ee,ve,Pe,_t,St.data):U.texSubImage3D(Te,Me,Ie,ut,Nt,Ee,ve,Pe,_t,Zt,St):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,Ie,ut,Ee,ve,_t,Zt,St.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Ie,ut,St.width,St.height,_t,St.data):U.texSubImage2D(U.TEXTURE_2D,Me,Ie,ut,Ee,ve,_t,Zt,St);M.pixelStorei(U.UNPACK_ROW_LENGTH,nn),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),M.pixelStorei(U.UNPACK_SKIP_PIXELS,_n),M.pixelStorei(U.UNPACK_SKIP_ROWS,Un),M.pixelStorei(U.UNPACK_SKIP_IMAGES,oi),Me===0&&F.generateMipmaps&&U.generateMipmap(Te),M.unbindTexture()},this.initRenderTarget=function(y){W.get(y).__webglFramebuffer===void 0&&j.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?j.setTextureCube(y,0):y.isData3DTexture?j.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?j.setTexture2DArray(y,0):j.setTexture2D(y,0),M.unbindTexture()},this.resetState=function(){K=0,X=0,Q=null,M.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const $r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const L_=new Tl(-1,1,1,-1,0,1);class N_ extends Rt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const D_=new N_;class El{constructor(e){this._mesh=new bt(D_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class U_ extends Ms{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zs.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new El(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tu extends Ms{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class F_ extends Ms{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class O_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new U_($r),this.copyPass.material.blending=Gn,this.timer=new If}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tu!==void 0&&(a instanceof tu?n=!0:a instanceof F_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class B_ extends Ms{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const z_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vs extends Ms{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new on(r,a,{type:dn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new on(r,a,{type:dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=z_;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone($r.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,premultipliedAlpha:!0,blending:$t,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new El(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=vs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}vs.BlurDirectionX=new ye(1,0);vs.BlurDirectionY=new ye(0,1);const Nr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class k_ extends Ms{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zs.clone(Nr.uniforms),this.material=new qu({name:Nr.name,uniforms:this.uniforms,vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader}),this._fsQuad=new El(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===el?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===il?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===nl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function vi(i=1337){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Nn(i,e,t,{repeat:n=null,anisotropy:s=4,colorSpace:r=!0}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const l=new pf(a);return r&&(l.colorSpace=an),n!=null&&(l.wrapS=Vs,l.wrapT=Vs,l.repeat.set(n[0],n[1])),l.anisotropy=s,l.needsUpdate=!0,l}function Ai(i,e,t,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function pa(i,e,t,n,s,r,a=.4,o=1.8){for(let l=0;l<s;l+=1){i.fillStyle=r[Math.floor(n()*r.length)];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function id({seed:i=11,rows:e=8,cols:t=5,palette:n=["#24242e","#2c2935","#1f222b","#34323b","#282b31"],mortar:s="#090d11",moss:r=.22,anisotropy:a=8,repeat:o=[3,2]}={}){return Nn(512,512,(l,c,u)=>{const h=vi(i);l.fillStyle=s,l.fillRect(0,0,c,u);const d=u/e;for(let g=0;g<e;g+=1){const _=g*d,m=g%2===0?0:-c/t/2,p=c/t;for(let x=-1;x<=t;x+=1){const w=(h()-.5)*8,S=x*p+m+3+w,E=p-6-h()*4,b=d-7-h()*4,A=n[Math.floor(h()*n.length)],v=l.createLinearGradient(S,_,S+E*.25,_+b);v.addColorStop(0,A),v.addColorStop(.55,n[Math.floor(h()*n.length)]),v.addColorStop(1,"#101219"),l.fillStyle=v,Ai(l,S,_+3,E,b,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.055)",l.lineWidth=1.2,l.beginPath(),l.moveTo(S+7,_+8),l.lineTo(S+E-7,_+8+h()*4),l.stroke(),l.strokeStyle="rgba(0,0,0,0.34)",l.beginPath(),l.moveTo(S+4,_+b+1),l.lineTo(S+E-2,_+b+1),l.stroke(),h()<.25&&(l.strokeStyle="rgba(5,7,11,0.62)",l.lineWidth=1+h()*1.2,l.beginPath(),l.moveTo(S+E*(.2+h()*.3),_+4),l.lineTo(S+E*(.35+h()*.3),_+b),l.stroke()),h()<r&&(l.fillStyle="rgba(63, 100, 71, 0.19)",l.beginPath(),l.ellipse(S+E*h(),_+b-3,12+h()*20,4+h()*5,0,0,Math.PI*2),l.fill())}}pa(l,c,u,h,1050,["rgba(255,255,255,0.045)","rgba(0,0,0,0.16)","rgba(150,158,164,0.04)"],.4,1.9);const f=l.createRadialGradient(c/2,u/2,50,c/2,u/2,c*.7);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.26)"),l.fillStyle=f,l.fillRect(0,0,c,u)},{repeat:o,anisotropy:a})}function H_(i=8){return id({seed:73,rows:5,cols:4,palette:["#191b23","#202029","#161a21","#25232b","#1b1d25"],mortar:"#06090c",moss:.32,anisotropy:i,repeat:[4,4]})}function G_(i=8){return Nn(512,256,(e,t,n)=>{const s=vi(403),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#311d12"),r.addColorStop(.5,"#24150e"),r.addColorStop(1,"#1a0e0a"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<90;a+=1){const o=s()*n,l=2+s()*8,c=s()*Math.PI*2;e.strokeStyle=s()>.5?"rgba(103,62,34,0.25)":"rgba(7,4,3,0.3)",e.lineWidth=.6+s()*1.7,e.beginPath();for(let u=0;u<=t;u+=8){const h=o+Math.sin(u*.024+c)*l+Math.sin(u*.071+c*2)*l*.3;u===0?e.moveTo(u,h):e.lineTo(u,h)}e.stroke()}for(let a=0;a<6;a+=1){const o=s()*t,l=s()*n;e.strokeStyle="rgba(8,4,2,0.36)",e.lineWidth=1.4;for(let c=0;c<4;c+=1)e.beginPath(),e.ellipse(o,l,7+c*6,3+c*2.6,.2,0,Math.PI*2),e.stroke()}pa(e,t,n,s,280,["rgba(255,221,180,0.045)","rgba(0,0,0,0.14)"],.4,1.4)},{repeat:[2,1],anisotropy:i})}function V_(i=8){return Nn(1024,1024,(e,t,n)=>{const s=vi(98),r=e.createRadialGradient(t/2,n/2,50,t/2,n/2,t*.65);r.addColorStop(0,"#16473d"),r.addColorStop(.45,"#0f3b32"),r.addColorStop(1,"#071d1b"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<5200;a+=1){const o=s()*t,l=s()*n,c=1+s()*4.5,u=s()*Math.PI;e.strokeStyle=s()>.5?"rgba(172, 234, 203, 0.025)":"rgba(0, 0, 0, 0.075)",e.lineWidth=.5+s()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(u)*c,l+Math.sin(u)*c),e.stroke()}e.save(),e.translate(t/2,n/2),e.strokeStyle="rgba(233, 195, 116, 0.16)",e.lineWidth=2;for(const a of[390,408,350,250])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<64;a+=1){const o=a/64*Math.PI*2,l=a%4===0?380:394;e.beginPath(),e.moveTo(Math.cos(o)*l,Math.sin(o)*l),e.lineTo(Math.cos(o)*408,Math.sin(o)*408),e.stroke()}e.restore(),pa(e,t,n,s,1600,["rgba(255,255,255,0.025)","rgba(0,0,0,0.1)"],.3,1.2)},{anisotropy:i})}function W_(i,e,t,n,s){i.beginPath();const r=3+Math.floor(s()*3);for(let a=0;a<r;a+=1){const o=2+Math.floor(s()*3);let l=e+(s()-.5)*n,c=t+(s()-.5)*n;i.moveTo(l,c);for(let u=0;u<o;u+=1)l=e+(s()-.5)*n,c=t+(s()-.5)*n,i.lineTo(l,c)}i.stroke()}function X_(i=8){return Nn(1024,1024,(e,t,n)=>{const s=vi(711),r=t/2,a=n/2;e.clearRect(0,0,t,n),e.translate(r,a),e.strokeStyle="rgba(232, 191, 108, 0.88)",e.fillStyle="rgba(232, 191, 108, 0.88)",e.shadowColor="rgba(255, 165, 63, 0.95)",e.shadowBlur=18,e.lineCap="round",e.lineJoin="round";for(const[o,l]of[[438,4],[420,1.6],[385,2.2],[300,2.8],[242,1.4],[168,2.5],[88,1.8]])e.lineWidth=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();for(let o=0;o<72;o+=1){const l=o/72*Math.PI*2;e.lineWidth=o%3===0?2.2:1,e.beginPath(),e.moveTo(Math.cos(l)*(o%3===0?385:398),Math.sin(l)*(o%3===0?385:398)),e.lineTo(Math.cos(l)*420,Math.sin(l)*420),e.stroke()}e.lineWidth=2;for(let o=0;o<24;o+=1){const l=o/24*Math.PI*2+.13;e.save(),e.rotate(l),e.translate(0,-348),W_(e,0,0,36,s),e.restore()}for(const o of[3,3]){e.beginPath();for(let l=0;l<=o;l+=1){const c=l/o*Math.PI*2-Math.PI/2,u=Math.cos(c)*242,h=Math.sin(c)*242;l===0?e.moveTo(u,h):e.lineTo(u,h)}e.lineWidth=2.1,e.stroke(),e.rotate(Math.PI/3)}e.lineWidth=2.2;for(let o=0;o<8;o+=1){const l=o/8*Math.PI*2,c=Math.cos(l)*242,u=Math.sin(l)*242;e.beginPath(),e.arc(c,u,18,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(c,u,6,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(c,u),e.lineTo(Math.cos(l+Math.PI/3)*300,Math.sin(l+Math.PI/3)*300),e.stroke()}e.fillStyle="rgba(143, 227, 255, 0.7)",e.shadowColor="rgba(72, 191, 255, 0.9)";for(let o=0;o<12;o+=1){const l=o/12*Math.PI*2+.3,c=Math.cos(l)*168,u=Math.sin(l)*168;e.save(),e.translate(c,u),e.rotate(l+Math.PI/2),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.restore()}e.setTransform(1,0,0,1,0,0)},{anisotropy:i})}function q_(i=8){return Nn(512,768,(e,t,n)=>{const s=vi(808);e.clearRect(0,0,t,n),Ai(e,0,0,t,n,48),e.save(),e.clip();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"#0c2730"),r.addColorStop(.5,"#09151e"),r.addColorStop(1,"#24152c"),e.fillStyle=r,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n*.46,20,t/2,n*.46,t*.58);a.addColorStop(0,"rgba(72, 178, 198, 0.25)"),a.addColorStop(.55,"rgba(28, 97, 108, 0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2);for(let l=0;l<180;l+=1){const c=s()*Math.PI*2,u=100+s()*260;e.fillStyle=s()>.45?"rgba(238, 206, 140, 0.11)":"rgba(102, 210, 226, 0.1)",e.beginPath(),e.arc(Math.cos(c)*u,Math.sin(c)*u*1.35,1+s()*2.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#d4ad67",e.shadowColor="rgba(226, 182, 102, 0.65)",e.shadowBlur=12,e.lineWidth=7,Ai(e,26,26,t-52,n-52,30),e.stroke(),e.lineWidth=2,Ai(e,45,45,t-90,n-90,22),e.stroke(),e.strokeStyle="rgba(213, 171, 97, 0.5)",e.lineWidth=1.5;for(const l of[62,72])e.beginPath(),e.moveTo(l+80,l),e.lineTo(t-l-80,l),e.moveTo(l,l+90),e.lineTo(l,n-l-90),e.stroke();e.save(),e.translate(t/2,n/2),e.rotate(Math.PI/4),e.strokeStyle="#e0bb78",e.shadowColor="rgba(79, 204, 223, 0.9)",e.shadowBlur=28,e.lineWidth=7,Ai(e,-112,-112,224,224,24),e.stroke(),e.restore(),e.save(),e.translate(t/2,n/2),e.strokeStyle="#f2d694",e.fillStyle="#f2d694",e.shadowColor="rgba(242, 197, 110, 0.75)",e.shadowBlur=18,e.lineWidth=3;for(const l of[124,92,38])e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(c)*38,Math.sin(c)*38),e.lineTo(Math.cos(c)*124,Math.sin(c)*124),e.stroke()}e.beginPath(),e.ellipse(0,0,54,24,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.restore();const o=e.createLinearGradient(0,n*.64,0,n);o.addColorStop(0,"rgba(2, 7, 10, 0)"),o.addColorStop(1,"rgba(2, 7, 10, 0.64)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()},{anisotropy:i})}function $_(i=8){return Nn(512,512,(e,t,n)=>{const s=vi(327);e.clearRect(0,0,t,n);const r=t/2,a=n/2;e.save(),e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.clip();const o=e.createRadialGradient(r,a,12,r,a,250);o.addColorStop(0,"#ffe6a1"),o.addColorStop(.18,"#f4a852"),o.addColorStop(.45,"#477fb2"),o.addColorStop(.8,"#2d397f"),o.addColorStop(1,"#231636"),e.fillStyle=o,e.fillRect(0,0,t,n);const l=["#f5c15f","#e97f47","#4dbbcf","#3e63bb","#8a5bb8","#2b7e8a","#f2d896","#bc5a5a"];for(let c=0;c<4;c+=1){const u=44+c*46,h=u+46,d=[10,14,18,22][c];for(let f=0;f<d;f+=1){const g=f/d*Math.PI*2,_=(f+1)/d*Math.PI*2;e.beginPath(),e.arc(r,a,h,g,_),e.arc(r,a,u,_,g,!0),e.closePath(),e.fillStyle=l[Math.floor(s()*l.length)],e.globalAlpha=.35+s()*.5,e.fill(),e.globalAlpha=1,e.strokeStyle="rgba(7, 8, 16, 0.9)",e.lineWidth=5,e.stroke()}}e.strokeStyle="rgba(5, 6, 12, 0.94)";for(let c=0;c<12;c+=1){const u=c/12*Math.PI*2;e.lineWidth=c%2===0?12:6,e.beginPath(),e.moveTo(r+Math.cos(u)*24,a+Math.sin(u)*24),e.lineTo(r+Math.cos(u)*250,a+Math.sin(u)*250),e.stroke()}e.restore(),e.strokeStyle="#11101a",e.lineWidth=20,e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 229, 165, 0.75)",e.beginPath(),e.arc(r,a,16,0,Math.PI*2),e.fill()},{anisotropy:i})}function Dr(i=0,e=8){const t=[["#291521","#100b14","#d0a55c"],["#0e2628","#081315","#c6aa72"],["#241828","#0b0912","#d3b171"]],[n,s,r]=t[i%t.length];return Nn(256,512,(a,o,l)=>{const c=vi(100+i*37),u=a.createLinearGradient(0,0,o,l);u.addColorStop(0,n),u.addColorStop(1,s),a.fillStyle=u,a.fillRect(0,0,o,l);for(let f=0;f<130;f+=1)a.strokeStyle="rgba(255,255,255,0.025)",a.beginPath(),a.moveTo(c()*o,0),a.lineTo(c()*o,l),a.stroke();const h=a.createLinearGradient(0,0,o,0);h.addColorStop(0,"rgba(0,0,0,0.5)"),h.addColorStop(.2,"rgba(255,255,255,0.045)"),h.addColorStop(.5,"rgba(0,0,0,0)"),h.addColorStop(.8,"rgba(255,255,255,0.035)"),h.addColorStop(1,"rgba(0,0,0,0.54)"),a.fillStyle=h,a.fillRect(0,0,o,l),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(16,18,o-32,l-44),a.strokeStyle="rgba(229,191,118,0.3)",a.lineWidth=1.4,a.strokeRect(26,28,o-52,l-64),a.save(),a.translate(o/2,l*.43),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=4,a.globalAlpha=.82,a.beginPath(),a.moveTo(0,-102),a.lineTo(60,0),a.lineTo(0,102),a.lineTo(-60,0),a.closePath(),a.stroke(),a.beginPath(),a.arc(0,0,43,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,-33),a.lineTo(10,-10),a.lineTo(35,0),a.lineTo(10,10),a.lineTo(0,33),a.lineTo(-10,10),a.lineTo(-35,0),a.lineTo(-10,-10),a.closePath(),a.fill(),a.restore(),a.fillStyle=r,a.globalAlpha=.6,a.beginPath();const d=l-24;a.moveTo(o/2,d+14),a.lineTo(o/2+22,d),a.lineTo(o/2,d-14),a.lineTo(o/2-22,d),a.closePath(),a.fill(),a.globalAlpha=1},{anisotropy:e})}function Y_(i=8){return Nn(256,320,(e,t,n)=>{e.fillStyle="#31181c",e.fillRect(0,0,t,n),e.strokeStyle="#c7a45f",e.lineWidth=6,e.strokeRect(16,16,t-32,n-32),e.lineWidth=2,e.beginPath(),e.arc(t/2,n/2,55,0,Math.PI*2),e.stroke(),e.beginPath();for(let s=0;s<8;s+=1){const r=s/8*Math.PI*2;e.lineTo(t/2+Math.cos(r)*(s%2===0?68:24),n/2+Math.sin(r)*(s%2===0?68:24))}e.closePath(),e.stroke(),pa(e,t,n,vi(555),300,["rgba(0,0,0,0.16)","rgba(255,230,180,0.06)"],.5,1.5)},{anisotropy:i})}function K_(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){return Nn(128,128,(t,n,s)=>{const r=t.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.8)")),r.addColorStop(.55,i.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(0,0,n,s)},{anisotropy:1,colorSpace:!1})}function Z_(){return Nn(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,0.6)"),n.addColorStop(.45,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{anisotropy:1,colorSpace:!1})}function J_(i=4){return Nn(256,384,(e,t,n)=>{e.clearRect(0,0,t,n);const s=t*.115,r=n*.105,a=t*.77,o=n*.79;e.save(),e.shadowColor="rgba(0, 0, 0, 0.92)",e.shadowBlur=28,e.shadowOffsetX=0,e.shadowOffsetY=10,e.fillStyle="rgba(0, 0, 0, 0.5)",Ai(e,s,r,a,o,16),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(0, 0, 0, 0.85)",e.shadowBlur=10,e.shadowOffsetX=0,e.shadowOffsetY=12,e.fillStyle="rgba(0, 0, 0, 0.4)",Ai(e,s+5,r+3,a-10,o-3,14),e.fill(),e.restore()},{anisotropy:i,colorSpace:!1})}const Ps=new L;function xn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ps.copy(e),Ps[n]=0,Ps.normalize();const c=.5*a/(a+o),u=1-Ps.angleTo(i)/l;return Math.sign(Ps[t])===1?u*c:o/(a+o)+c+c*(1-u)}class ma extends Bi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new L,m=.5/a;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[x+0]=xn(_,c,"z","y",r,n),f[x+1]=1-xn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[x+0]=1-xn(_,c,"z","y",r,n),f[x+1]=1-xn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[x+0]=1-xn(_,c,"x","z",r,e),f[x+1]=xn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-xn(_,c,"x","z",r,e),f[x+1]=1-xn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-xn(_,c,"x","y",r,e),f[x+1]=1-xn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[x+0]=xn(_,c,"x","y",r,e),f[x+1]=1-xn(_,c,"y","x",r,t);break}}static fromJSON(e){return new ma(e.width,e.height,e.depth,e.segments,e.radius)}}const nu=Math.PI*2,Yr=[{id:"moss",robe:1858125,robeDark:796968,hat:1457213,hatBand:14858342,trim:13804886,skin:14262652,hair:12370361,glow:9171420,crystal:6943444,wood:4467227},{id:"crimson",robe:7741739,robeDark:3150364,hat:3938089,hatBand:13805148,trim:14398573,skin:12815726,hair:14078141,glow:16752740,crystal:16751450,wood:3744538},{id:"violet",robe:4992370,robeDark:2365237,hat:2628679,hatBand:15055982,trim:14201193,skin:14066565,hair:2565685,glow:13148671,crystal:12555007,wood:4008220},{id:"ocean",robe:1853546,robeDark:926264,hat:1257036,hatBand:13874029,trim:14005613,skin:13079411,hair:13621724,glow:9098751,crystal:8375295,wood:3679773},{id:"amber",robe:7949092,robeDark:3482390,hat:4008989,hatBand:15780218,trim:14794098,skin:13672574,hair:12236714,glow:16764028,crystal:16761963,wood:3022359},{id:"ash",robe:3488335,robeDark:1514281,hat:1974838,hatBand:12161632,trim:13149032,skin:12685172,hair:14737365,glow:12175871,crystal:11124735,wood:3155487}];function Jn(i,e={}){return new wt({color:i,roughness:.78,metalness:.04,envMapIntensity:.45,...e})}function nt(i,e,t,n=0,s=0,r=0,a=!0){const o=new bt(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,i.add(o),o}function iu(i,e=4){const t=new Mt,n=new kt({map:i.cardBackTexture,transparent:!0,alphaTest:.1,side:Qt,toneMapped:!1}),s=Math.max(1,Math.min(5,e));for(let r=0;r<s;r+=1){const a=r-(s-1)/2,o=new bt(new zt(.24,.36),n);o.position.set(a*.095,Math.abs(a)*-.03,r*.004),o.rotation.z=-a*.19,t.add(o)}return t}function su(i,e,{variant:t=0,isLocal:n=!1,handCount:s=4}={}){const r=new Mt;r.name=`Mage_${e.id}`;const a=t*2.13+(n?1.2:0),o=Jn(e.robe,{roughness:.88}),l=Jn(e.robeDark,{roughness:.9}),c=Jn(e.hat,{roughness:.85}),u=Jn(e.trim,{roughness:.34,metalness:.68,envMapIntensity:.85}),h=Jn(e.skin,{roughness:.82}),d=Jn(e.hair,{roughness:.92}),f=Jn(2168079,{roughness:.88}),g=Jn(e.wood,{roughness:.74}),_=new kt({color:1051915}),m=new kt({color:e.glow,toneMapped:!1}),p=new wt({color:e.crystal,emissive:e.glow,emissiveIntensity:1.8,roughness:.16,metalness:.1,transparent:!0,opacity:.94}),x=new Mt;r.add(x);const w=[new ye(.77,.08),new ye(.7,.16),new ye(.66,.52),new ye(.55,.98),new ye(.42,1.34),new ye(.34,1.52)];nt(x,new Sl(w,14),o,0,0,0).scale.set(1,1,.82);for(let xe=0;xe<6;xe+=1){const Ke=xe/6*nu+.35,Ge=nt(x,new ls(.1,.92,5),l,Math.cos(Ke)*.5,.52,Math.sin(Ke)*.39,!1);Ge.rotation.z=Math.cos(Ke)*.17,Ge.rotation.x=-Math.sin(Ke)*.17,Ge.scale.set(1,1,.55),Ge.material=o.clone(),Ge.material.color.offsetHSL(0,0,xe%2===0?.035:-.04)}const E=nt(x,new Ft(.72,.035,6,32),u,0,.13,0,!1);E.rotation.x=Math.PI/2,E.scale.set(1,.82,1);const b=nt(x,new Ft(.57,.045,7,28),l,0,.91,0);b.rotation.x=Math.PI/2,b.scale.set(1,.82,1);const A=nt(x,new cs(.09,0),u,0,.92,.48,!1);A.rotation.z=Math.PI/4,nt(x,new ht(.29,.66,.46,14),l,0,1.49,0).scale.set(1,1,.8);const T=nt(x,new Ft(.63,.028,6,28),u,0,1.27,0,!1);T.rotation.x=Math.PI/2,T.scale.set(1,.8,1);const C=nt(x,new cs(.085,0),u,0,1.5,.48,!1);C.rotation.z=Math.PI/4;const D=nt(x,new qt(.043,10,8),m,0,1.5,.535,!1);D.material=new kt({color:e.glow,toneMapped:!1});for(const xe of[-1,1]){const Ke=nt(x,new ma(.27,.19,.48,3,.08),f,xe*.27,.1,.15);Ke.rotation.y=xe*.08}const I=new Mt;I.position.set(0,2.02,.025),x.add(I),nt(I,new qt(.275,18,14),h).scale.set(.93,1.02,.94),nt(I,new qt(.064,10,8),h,0,-.035,.26,!1).scale.set(.8,1.22,1.08);for(const xe of[-1,1]){nt(I,new qt(.067,8,6),h,xe*.26,-.02,.005,!1).scale.set(.62,1,.72),nt(I,new qt(.033,8,6),_,xe*.105,.045,.245,!1).scale.set(.86,1.12,.55);const ft=nt(I,new Bi(.105,.023,.026),d,xe*.105,.118,.246,!1);ft.rotation.z=xe*.08;const U=nt(I,new qt(.091,8,6),Jn(12086626,{roughness:.9}),xe*.15,-.055,.202,!1);U.scale.set(1,.72,.32),U.material.transparent=!0,U.material.opacity=.32}if(e.id==="crimson"||e.id==="ash"||e.id==="amber"){const xe=nt(I,new ls(.23,.55,10),d,0,-.33,.12);xe.rotation.x=Math.PI,xe.rotation.z=.05,xe.scale.set(1,1,.76);const Ke=nt(I,new ht(.034,.022,.25,8),d,0,-.128,.252,!1);Ke.rotation.z=Math.PI/2}const K=nt(I,new qt(.285,14,8,0,nu,0,Math.PI*.55),d,0,.035,-.035);K.scale.set(.96,.7,.96),K.rotation.x=-.12;const X=new Mt;X.position.set(0,2.22,0),X.rotation.z=-.065,x.add(X);const Q=nt(X,new ht(.58,.64,.055,24),c);Q.rotation.z=.02;const $=nt(X,new ls(.36,.85,16),c,-.04,.44,-.035);$.rotation.z=-.2,$.rotation.x=-.08,nt(X,new qt(.058,9,7),u,-.22,.82,-.015,!1);const te=nt(X,new Ft(.335,.042,6,24),u,-.01,.075,0);te.rotation.x=Math.PI/2,te.scale.set(1,.95,1);for(const[xe,Ke,Ge,ft]of[[.17,.22,.275,.03],[-.12,.38,.24,.022],[.11,.55,.16,.018]]){const U=nt(X,new cs(ft,0),u,xe,Ke,Ge,!1);U.rotation.z=Math.PI/4}const ie=new Mt;ie.position.set(.42,1.52,.03),x.add(ie);const Le=nt(ie,new ia(.115,.42,6,10),o,.12,-.27,.13);Le.rotation.z=-.44,Le.rotation.x=-.24;const Ae=nt(ie,new Ft(.12,.028,6,18),u,.27,-.48,.23,!1);Ae.rotation.x=Math.PI/2-.24,nt(ie,new qt(.105,12,10),h,.31,-.52,.27);const Ze=new Mt;Ze.position.set(-.42,1.52,.03),x.add(Ze);const $e=nt(Ze,new ia(.115,.38,6,10),o,-.12,-.16,.23);$e.rotation.z=.48,$e.rotation.x=-.95;const tt=nt(Ze,new Ft(.11,.026,6,18),u,-.25,-.27,.47,!1);tt.rotation.x=Math.PI/2-.95,nt(Ze,new qt(.1,12,10),h,-.29,-.3,.54);const Y=iu(i,s);Y.position.set(-.48,1.42,.68),Y.rotation.set(-.12,.08,-.1),x.add(Y);const J=new Mt;J.position.set(.72,0,.25),J.rotation.z=-.075,J.rotation.x=.08,x.add(J);const Z=nt(J,new ht(.038,.062,2.45,8),g,0,1.26,0);Z.rotation.z=.025,nt(J,new qt(.09,10,8),g,.055,1.56,.01).scale.set(1.25,1.5,1);const ae=nt(J,new Ft(.18,.025,6,20),u,0,2.54,0,!1);ae.rotation.y=.25;for(const xe of[-1,1]){const Ke=nt(J,new ls(.045,.31,6),u,xe*.126,2.59,0,!1);Ke.rotation.z=xe*-.45}const ue=nt(J,new cs(.135,0),p,0,2.58,.015,!1),ze=nt(J,new qt(.055,10,8),m,0,2.58,.02,!1);ze.scale.set(.58,.58,.58),ze.material=new kt({color:16777215,transparent:!0,opacity:.5,toneMapped:!1});const Ce=new Ns(e.glow,2.4,4.2,2);Ce.position.set(0,2.58,.25),J.add(Ce);const Re=new kt({color:15320183,transparent:!0,opacity:0,blending:$t,depthWrite:!1,side:Qt,toneMapped:!1}),ke=new bt(new Ks(.72,.79,48),Re);ke.rotation.x=-Math.PI/2,ke.position.y=.025,r.add(ke);const Ue=new bt(new Ks(.9,.92,48),Re.clone());Ue.rotation.x=-Math.PI/2,Ue.position.y=.026,r.add(Ue);const Se={root:r,body:x,headGroup:I,hatGroup:X,armLeft:ie,armRight:Ze,staff:J,staffCrystal:ue,staffCrystalMaterial:p,staffCrystalLight:Ce,fan:Y,aura:ke,auraOuter:Ue,castEnergy:0,hitEnergy:0,turn:!1,targeted:!1,isLocal:n,seed:a,palette:e,baseGlow:1.75,baseEmissive:1.35,handCount:s};return Se.setHandCount=xe=>{var ft;const Ke=Math.max(1,Math.min(5,xe));if(Ke===Se.handCount)return;for(Se.handCount=Ke;Y.children.length>0;){const U=Y.children[0];Y.remove(U),(ft=U.geometry)==null||ft.dispose()}const Ge=iu(i,Ke);for(;Ge.children.length>0;)Y.add(Ge.children[0])},Se.cast=(xe=1)=>{Se.castEnergy=Math.max(Se.castEnergy,xe)},Se.hurt=()=>{Se.hitEnergy=1},Se.update=(xe,Ke)=>{const Ge=Math.sin(xe*1.28+a),ft=Math.sin(xe*.62+a*1.9),U=Se.castEnergy,Ot=1-Math.exp(-Ke*6);Se.castEnergy=Math.max(0,Se.castEnergy-Ke*.78),Se.hitEnergy=Math.max(0,Se.hitEnergy-Ke*1.8),x.position.y=Ge*.018+Math.sin(xe*2.2+U*3)*U*.035,x.rotation.z=Math.sin(xe*.82+a*2.2)*.018,x.rotation.x=-U*.075+Math.sin(xe*.57+a)*.012,x.position.x=Math.sin(xe*38+a)*Se.hitEnergy*.035,I.rotation.y=Math.sin(xe*.42+a)*.13,I.rotation.z=Math.sin(xe*.56+a*1.5)*.04+ft*.015,I.position.y=2.02+Ge*.007,X.rotation.z=-.065+Math.sin(xe*.9+a)*.026-U*.05,X.rotation.x=Math.sin(xe*.66+a*2)*.02,X.position.y=2.22+Ge*.006,ie.rotation.x=Math.sin(xe*1.03+a)*.045-U*1.22,ie.rotation.z=-U*.2,Ze.rotation.x=Math.sin(xe*1.03+a+1)*.032-U*.15,Ze.rotation.z=Math.sin(xe*.85+a)*.025,Y.position.y=1.42+Ge*.02+Math.sin(xe*1.4+a)*.006,Y.rotation.z=-.1+Math.sin(xe*.9+a)*.04+U*.07,Y.rotation.x=-.12-U*.12,J.rotation.x=.08-U*.5,J.rotation.z=-.075+Math.sin(xe*.9+a)*.012-U*.04,J.position.y=Math.sin(xe*1.05+a+.6)*.018+U*.05;const lt=.05+Math.sin(xe*1.8+a)*.025+U*.24;Se.staffCrystal.rotation.y=xe*(.7+U*3.5)+a,Se.staffCrystal.position.y=2.58+lt,Se.staffCrystal.rotation.z=xe*.23,Se.staffCrystalMaterial.emissiveIntensity=Se.baseEmissive+Ge*.3+U*3.2,Se.staffCrystalLight.intensity=Se.baseGlow+Ge*.26+U*8.5;const R=Se.targeted?16741978:15320183;Se.aura.material.color.setHex(R),Se.auraOuter.material.color.setHex(R);const M=.5+Math.sin(xe*4.2+a)*.5,k=Se.targeted?.86:Se.turn?.52+M*.2:0;Se.aura.material.opacity+=(k-Se.aura.material.opacity)*Ot,Se.auraOuter.material.opacity+=((Se.targeted?.22+M*.22:Se.turn?.15:0)-Se.auraOuter.material.opacity)*Ot,Se.aura.scale.setScalar(1+(Se.targeted?Math.sin(xe*4.2+a)*.04:0)),Se.auraOuter.scale.setScalar(1+Math.sin(xe*2.5+a)*.025)},Se}const mt=1.08,zs=Math.PI*2;function Ve(i,e,{castShadow:t=!1,receiveShadow:n=!1}={}){const s=new bt(i,e);return s.castShadow=t,s.receiveShadow=n,s}function Bn(i,e,t,n,s,r=0,a=0,o=0){const l=Ve(new ma(i,e,t,3,n),s,{castShadow:!0,receiveShadow:!0});return l.position.set(r,a,o),l}function j_(i,e){return Ve(new ht(.46,.58,i,10,1),e,{castShadow:!0,receiveShadow:!0})}function ks(i,e,t,n,s,r,a=16757082){const o=i.glowTexture,l=new gs(new Ni({map:o,color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:$t,toneMapped:!1}));l.position.set(t,n,s),l.scale.set(r*.58,r*1,1),l.renderOrder=4,e.add(l);const c=new gs(new Ni({map:o,color:16773823,transparent:!0,opacity:.95,depthWrite:!1,blending:$t,toneMapped:!1}));return c.position.set(t,n+r*.02,s+.01),c.scale.set(r*.22,r*.48,1),c.renderOrder=5,e.add(c),{outer:l,core:c,baseScale:r,phase:Math.random()*zs}}function Q_(i){const e=new Mt;e.name="DungeonTable";const t=G_(i.maxAniso);t.repeat.set(3,2);const n=V_(i.maxAniso),s=new wt({color:7162415,map:t,roughness:.46,metalness:.12,envMapIntensity:.35}),r=new wt({color:13211983,roughness:.3,metalness:.9,envMapIntensity:1.1}),a=new wt({color:1973275,roughness:.64,metalness:.6,envMapIntensity:.55}),o=Ve(new ht(2.32,3.15,.82,48,1),s,{castShadow:!0,receiveShadow:!0});o.scale.set(1,1,.7),o.position.set(0,.43,0),e.add(o);const l=Ve(new ht(3.18,3.44,.16,48,1),s,{castShadow:!0,receiveShadow:!0});l.scale.set(1,1,.7),l.position.set(0,.13,0),e.add(l);const c=Ve(new ht(1,1,.29,96,1),s,{castShadow:!0,receiveShadow:!0});c.scale.set(4.98,1,3.13),c.position.y=mt-.145,e.add(c);const u=Ve(new ht(1,1,.035,96,1),new wt({map:n,color:8235158,roughness:.93,metalness:.02,envMapIntensity:.22}),{receiveShadow:!0});u.scale.set(4.57,1,2.79),u.position.y=mt+.018,e.add(u);for(const[_,m,p,x]of[[1,.055,.055,r],[.986,.026,.022,a]]){const w=Ve(new Ft(_,m,12,160),x,{castShadow:!1});w.rotation.x=Math.PI/2,w.scale.set(4.82,3.04,1),w.position.y=mt+p,e.add(w)}const h=Ve(new Ft(1,.075,12,160),r);h.rotation.x=Math.PI/2,h.scale.set(4.78,3,1),h.position.y=mt-.3,e.add(h);for(let _=0;_<40;_+=1){const m=_/40*zs,p=Ve(new qt(.037,8,6),r);p.position.set(Math.cos(m)*4.82,mt+.04,Math.sin(m)*3.04),e.add(p)}const d=X_(i.maxAniso),f=Ve(new zt(2,2),new kt({map:d,color:16767370,transparent:!0,opacity:.62,depthWrite:!1,blending:$t,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.rotation.z=-.08,f.scale.set(3.35,2.02,1),f.position.set(0,mt+.041,0),f.renderOrder=2,e.add(f);const g=f.clone();g.material=f.material.clone(),g.material.color.set(8380415),g.material.opacity=.42,g.scale.set(2.95,1.78,1),g.position.y=mt+.044,e.add(g);for(let _=0;_<3;_+=1){const m=Ve(new ua(.18,24),new kt({color:_===0?16762989:7329511,transparent:!0,opacity:.14,blending:$t,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.set(_===0?0:_===1?-.95:.95,mt+.046,_===0?-.1:.42),e.add(m)}return{group:e,arcane:f,arcaneInner:g}}function ev(i){const e=new Mt,t=new wt({color:13212757,roughness:.34,metalness:.88,envMapIntensity:1.05});new wt({color:2235674,roughness:.64,metalness:.58,envMapIntensity:.55});const n=new wt({color:15325106,roughness:.76,metalness:.02}),s=new wt({color:13285777,roughness:.94}),r=new wt({map:Y_(i.maxAniso),color:12162687,roughness:.66,metalness:.08}),a=new wt({color:4920864,roughness:.88}),o=new Mt,l=Bn(1,.12,1.34,.045,r);l.rotation.y=.46,o.add(l);const c=Bn(.88,.15,1.22,.04,s,.035,.02,.02);c.rotation.y=.46,o.add(c);const u=Bn(1,.055,1.34,.03,r,-.035,.12,-.03);u.rotation.y=.46,o.add(u);const h=Ve(new Ft(.09,.022,6,16,Math.PI),t);h.rotation.set(0,.46,Math.PI/2),h.position.set(.17,.07,.55),o.add(h),o.position.set(-3.45,mt+.16,1.52),o.rotation.y=.08,e.add(o);const d=new Mt,f=[[-3.86,.28,.62,.085,.55],[-3.66,.2,.5,.065,.39],[-3.94,.19,.27,.055,.36]];for(const[T,C,D,I]of f){const z=Ve(new ht(I*.88,I,D,12),n,{castShadow:!0});z.position.set(T,mt+D/2,C),d.add(z);const N=Ve(new ht(I*2.1,I*2.4,.035,16),t,{castShadow:!0});N.position.set(T,mt+.025,C),d.add(N),d.add(ks(i,d,T,mt+D+.11,C,.53))}e.add(d);const g=new Mt,_=Ve(new ht(.22,.33,.16,18),t,{castShadow:!0});_.position.set(3.68,mt+.1,1.16),g.add(_);const m=Ve(new ht(.13,.18,.18,16),t,{castShadow:!0});m.position.set(3.68,mt+.25,1.16),g.add(m);const p=new xf({color:7327202,roughness:.08,metalness:.05,transmission:.32,thickness:.5,transparent:!0,opacity:.88,emissive:2069934,emissiveIntensity:.85,clearcoat:1,envMapIntensity:1.3}),x=Ve(new qt(.34,24,18),p);x.position.set(3.68,mt+.66,1.16),g.add(x);const w=new gs(new Ni({map:i.glowTexture,color:6543597,transparent:!0,opacity:.28,depthWrite:!1,blending:$t,toneMapped:!1}));w.position.set(3.68,mt+.66,1.16),w.scale.set(1.5,1.5,1),g.add(w),e.add(g);const S=Ve(new ht(.07,.095,.22,12),n,{castShadow:!0});S.position.set(3.97,mt+.105,.68),e.add(S),e.add(ks(i,e,3.97,mt+.29,.68,.48));for(let T=0;T<7;T+=1){const C=Ve(new ht(.08,.08,.018,16),t),D=T*1.63,I=.28+T%3*.1;C.position.set(3.3+Math.cos(D)*I*.75,mt+.035+T%2*.014,.55+Math.sin(D)*I),C.rotation.y=T*.7,e.add(C)}const E=new Mt;for(let T=0;T<3;T+=1){const C=Bn(1.1-T*.08,.16,.8,.035,T===1?a:r,(T-1)*.04,1.03+T*.155,-4.45);C.rotation.y=-.28+T*.16,E.add(C)}e.add(E);const b=new Mt,A=new wt({color:4071704,roughness:.6,metalness:.1});b.add(Bn(1.22,.58,.75,.07,A,0,.37,0));const v=Ve(new ht(.38,.38,1.22,20,1,!1,0,Math.PI),A,{castShadow:!0,receiveShadow:!0});v.rotation.z=Math.PI/2,v.position.y=.66,b.add(v);for(const T of[-.4,.4])b.add(Bn(.1,.64,.79,.025,t,T,.38,0));return b.add(Bn(.17,.21,.06,.025,t,0,.48,.39)),b.position.set(-4.45,.72,-3.65),b.rotation.y=.46,e.add(b),e}function tv(i,e){const t={lights:[],flames:[],banners:[],beams:[],dust:null};i.background=new We(198409),i.fog=new gl(330512,.026);const n=new wf(5602188,1970699,.42);i.add(n);const s=id({seed:23,rows:9,cols:6,palette:["#252a34","#2c2d38","#1e242d","#33323a","#282831","#233038"],moss:.26,repeat:[4,2],anisotropy:e.maxAniso}),r=H_(e.maxAniso),a=new wt({map:s,color:9016994,roughness:.95,metalness:.02,envMapIntensity:.3}),o=new wt({map:s,color:7238781,roughness:.92,metalness:.03,envMapIntensity:.25}),l=new wt({color:2237227,roughness:.94,metalness:.03,envMapIntensity:.22}),c=new wt({color:1973538,roughness:.62,metalness:.65,envMapIntensity:.62}),u=new wt({color:12160076,roughness:.32,metalness:.9,envMapIntensity:1.1}),h=new wt({map:r,color:8292243,roughness:.93,metalness:.04,envMapIntensity:.25}),d=Ve(new zt(30,26),h,{receiveShadow:!0});d.rotation.x=-Math.PI/2,d.position.set(0,0,-.8),i.add(d);const f=Dr(0,e.maxAniso),g=new wt({map:f,color:9926263,roughness:.96,metalness:.02}),_=Ve(new zt(3.6,15),g,{receiveShadow:!0});_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI,_.position.set(0,.008,-2.4),i.add(_);const m=Ve(new zt(27,12),a,{receiveShadow:!0});m.position.set(0,5.6,-7.5),i.add(m);for(const Z of[-1,1]){const oe=Ve(new zt(20,12),a,{receiveShadow:!0});oe.position.set(Z*11.2,5.6,-2),oe.rotation.y=Z*-Math.PI/2,i.add(oe)}const p=Ve(new zt(28,24),l);p.position.set(0,11,-1.8),p.rotation.x=Math.PI/2,i.add(p);for(const Z of[-6.2,-2.6,1]){const oe=Ve(new Ft(8.6,.28,8,48,Math.PI),l);oe.position.set(0,3,Z),oe.rotation.z=0,oe.scale.set(1,.84,1),i.add(oe)}const x=[[-6.45,-5.25,.93],[6.45,-5.25,.93],[-7.8,-1.45,1.06],[7.8,-1.45,1.06]];for(const[Z,oe,ae]of x){const ue=j_(7.2*ae,o);ue.position.set(Z,3.6*ae,oe),i.add(ue);const ze=Ve(new ht(.68,.86,.45,10),o,{receiveShadow:!0,castShadow:!0});ze.position.set(Z,.22,oe),i.add(ze);const Ce=Ve(new ht(.85,.55,.42,10),o,{castShadow:!0});Ce.position.set(Z,7.22*ae,oe),i.add(Ce);const Re=Ve(new Ft(.55,.055,6,24),u);Re.rotation.x=Math.PI/2,Re.position.set(Z,1.08,oe),i.add(Re);const ke=Re.clone();ke.position.y=5.92,i.add(ke)}const w=new Mt,S=Ve(new Ft(2.2,.3,10,64,Math.PI),o,{castShadow:!0});S.position.set(0,4.05,-7.16),w.add(S);const E=Ve(new Ft(1.8,.13,8,64,Math.PI),l);E.position.set(0,4.05,-7.02),w.add(E);for(const Z of[-1,1]){const oe=Bn(.6,4.1,.56,.1,o,Z*2.2,2.02,-7.1);w.add(oe);const ae=Bn(.82,.28,.72,.07,o,Z*2.2,4.05,-7.02);w.add(ae);const ue=Bn(.07,3.5,.05,.02,u,Z*2.2,2,-6.78);w.add(ue)}i.add(w);const b=$_(e.maxAniso),A=Ve(new ua(1.42,64),new kt({map:b,color:10733567,transparent:!0,toneMapped:!1}));A.position.set(0,5.14,-7.33),i.add(A);const v=new gs(new Ni({map:e.glowTexture,color:5539301,transparent:!0,opacity:.26,depthWrite:!1,blending:$t,toneMapped:!1}));v.position.set(0,5.14,-7.18),v.scale.set(5.2,5.2,1),i.add(v);const T=Ve(new Ft(1.48,.11,12,64),o);T.position.set(0,5.14,-7.32),i.add(T);const C=Ve(new Ft(1.55,.025,8,64),u);C.position.set(0,5.14,-7.26),i.add(C);for(const Z of[-1,1]){const oe=Ve(new zt(.66,2.25),new kt({map:Dr(1,e.maxAniso),color:9353449,transparent:!0,opacity:.8,toneMapped:!1}));oe.position.set(Z*3.25,5.03,-6.6),i.add(oe)}const D=[Dr(0,e.maxAniso),Dr(2,e.maxAniso)];for(const Z of[-1,1]){const oe=new zt(1.18,2.72,12,12),ae=oe.attributes.position;for(let Ce=0;Ce<ae.count;Ce+=1){const Re=ae.getX(Ce),ke=ae.getY(Ce);ae.setZ(Ce,Math.sin(Re*3.4)*.07+Math.sin(ke*2.3+Re)*.035)}oe.computeVertexNormals();const ue=Ve(oe,new wt({map:Z<0?D[0]:D[1],roughness:.86,metalness:.1,side:Qt,emissive:Z<0?2362135:1707812,emissiveIntensity:.65}));ue.position.set(Z*3.95,4.86,-7.02),i.add(ue),t.banners.push({mesh:ue,phase:Z*1.4});const ze=Ve(new ht(.055,.055,1.42,10),u);ze.rotation.z=Math.PI/2,ze.position.set(Z*3.95,6.25,-6.99),i.add(ze);for(const Ce of[-1,1]){const Re=Ve(new qt(.075,10,8),u);Re.position.set(Z*3.95+Ce*.73,6.25,-6.99),i.add(Re)}}for(const Z of[-1,1]){const oe=new Mt,ae=Ve(new ht(.07,.1,1.1,8),c,{castShadow:!0});ae.rotation.x=Math.PI/2.6,ae.position.set(Z*5.95,3.52,-6.65),oe.add(ae);const ue=Ve(new ht(.22,.13,.25,10),c,{castShadow:!0});ue.position.set(Z*5.95,3.88,-6.15),oe.add(ue),oe.add(ks(e,oe,Z*5.95,4.17,-6.15,.85)),i.add(oe);const ze=new Ns(16750933,28,11,2);ze.position.set(Z*5.72,3.94,-5.55),i.add(ze),t.flames.push({sprites:oe.children.filter(Ce=>Ce.isSprite),light:ze,base:28,seed:Z*2.1})}const I=new Mt,z=Ve(new Ft(1.58,.075,10,64),c,{castShadow:!0});z.rotation.x=Math.PI/2,z.position.y=6.24,I.add(z);const N=Ve(new Ft(.98,.04,8,48),u);N.rotation.x=Math.PI/2,N.position.y=6.12,I.add(N);for(let Z=0;Z<4;Z+=1){const oe=Z/4*zs+Math.PI/4,ae=Ve(new ht(.018,.018,4.8,5),c);ae.position.set(Math.cos(oe)*.95,8.6,Math.sin(oe)*.95),I.add(ae)}for(let Z=0;Z<8;Z+=1){const oe=Z/8*zs,ae=Math.cos(oe)*1.58,ue=Math.sin(oe)*1.58,ze=Ve(new ht(.05,.065,.32,10),new wt({color:14863779,roughness:.78}));ze.position.set(ae,6.43,ue),I.add(ze),I.add(ks(e,I,ae,6.65,ue,.45,16757863))}const H=Ve(new ht(.06,.06,4.4,8),c);H.position.y=8.4,I.add(H);const K=Ve(new Ml(.25,0),u);K.position.y=6.04,I.add(K),i.add(I);for(const Z of[-1,1]){const oe=Z*5.15,ae=-2.86,ue=new Mt,ze=Ve(new ht(.12,.28,1.45,8),c,{castShadow:!0});ze.position.set(oe,.72,ae),ue.add(ze);const Ce=Ve(new ht(.48,.24,.32,12),c,{castShadow:!0});Ce.position.set(oe,1.56,ae),ue.add(Ce);const Re=ks(e,ue,oe,1.89,ae,1.08,16751183);i.add(ue);const ke=new Ns(16743990,38,10,2);ke.position.set(oe*.84,1.98,ae+.25),i.add(ke),t.flames.push({sprites:[Re.outer,Re.core],light:ke,base:38,seed:Z*4.2,baseScale:Re.baseScale})}const X=new Ns(16761979,48,18,2);X.position.set(0,5.9,.3),i.add(X),t.flames.push({sprites:[],light:X,base:48,seed:9.7}),t.chandelier=I;const Q=new Rc(16767146,145,28,.72,.92,2);Q.position.set(1.2,8.5,3.4),Q.target.position.set(0,1,-.15),Q.castShadow=!0,Q.shadow.mapSize.set(e.fastMode?512:1536,e.fastMode?512:1536),Q.shadow.camera.near=2,Q.shadow.camera.far=22,Q.shadow.bias=-35e-5,Q.shadow.normalBias=.025,Q.shadow.radius=3,i.add(Q,Q.target),t.lights.push(Q);const $=new Rc(6266623,82,24,.62,.95,2);$.position.set(-2,5.3,-6.3),$.target.position.set(.1,1.5,.4),i.add($,$.target),t.lights.push($);const te=new Ns(16765346,7,11,2);te.position.set(-2.8,2.9,4.4),i.add(te),t.lights.push(te);const ie=Q_(e);i.add(ie.group),t.table=ie,t.props=ev(e),i.add(t.props);const Le=Z_();function Ae(Z,oe,ae,ue,ze,Ce){const Re=new L(...oe),ke=new L(...Z),Ue=new L().subVectors(ke,Re),Se=Ue.length(),xe=new ht(ae,ue,Se,28,1,!0),Ke=new kt({map:Le,color:ze,transparent:!0,opacity:Ce,depthWrite:!1,blending:$t,side:Qt,toneMapped:!1}),Ge=new bt(xe,Ke);Ge.position.copy(Re).add(ke).multiplyScalar(.5),Ge.quaternion.setFromUnitVectors(new L(0,1,0),Ue.normalize()),Ge.renderOrder=1,i.add(Ge),t.beams.push({mesh:Ge,baseOpacity:Ce})}Ae([0,6.12,.3],[0,1.06,.2],.28,3.6,16760698,.115),Ae([.1,5.3,-6.6],[-1.3,1.1,.2],.16,2.15,7252223,.075),Ae([.1,5.3,-6.6],[1.65,1.1,.8],.12,1.75,7252223,.05);for(const[Z,oe,ae]of[[-9.5,2.8,-5.6],[9.5,2.8,-5.6],[-8.8,3.7,-3.1],[8.8,3.7,-3.1]]){const ue=new gs(new Ni({map:e.glowTexture,color:16752726,transparent:!0,opacity:.65,depthWrite:!1,blending:$t,toneMapped:!1}));ue.position.set(Z,oe,ae),ue.scale.set(.4,.7,1),i.add(ue)}const Ze=e.fastMode?90:230,$e=new Float32Array(Ze*3),tt=new Float32Array(Ze);for(let Z=0;Z<Ze;Z+=1)$e[Z*3]=(Math.random()-.5)*16,$e[Z*3+1]=.5+Math.random()*6.5,$e[Z*3+2]=-5.8+Math.random()*10,tt[Z]=Math.random()*zs;const Y=new Rt;Y.setAttribute("position",new gn($e,3));const J=new Gu(Y,new xl({map:e.glowTexture,color:16768941,size:.06,transparent:!0,opacity:.42,depthWrite:!1,blending:$t,sizeAttenuation:!0,toneMapped:!1}));return i.add(J),t.dust={points:J,positions:$e,seeds:tt,count:Ze},t.update=(Z,oe,ae)=>{for(let ue=0;ue<t.flames.length;ue+=1){const ze=t.flames[ue],Ce=Math.sin(Z*8.4+ze.seed)*.1+Math.sin(Z*17.3+ze.seed*2.3)*.06+Math.sin(Z*3.2+ze.seed*.7)*.08;if(ze.light&&(ze.light.intensity=ze.base*(1+Ce)),ze.sprites.length>0)for(let Re=0;Re<ze.sprites.length;Re+=1){const ke=ze.sprites[Re],Ue=ze.seed+Re*1.7,Se=Math.sin(Z*11+Ue)*.06,xe=1+Math.sin(Z*9.2+Ue)*.12;ke.userData.baseScale==null&&(ke.userData.baseScale=ke.scale.clone());const Ke=ke.userData.baseScale;ke.scale.set(Ke.x*(1+Se),Ke.y*xe,1),ke.material.opacity=(Re===0?.84:.96)+Math.sin(Z*14+Ue)*.08}}t.table.arcane.rotation.z=-.08+Z*.028,t.table.arcane.material.opacity=.54+Math.sin(Z*1.3)*.09,t.table.arcaneInner.rotation.z=.08-Z*.021,t.table.arcaneInner.material.opacity=.36+Math.sin(Z*1.1+1)*.08,t.chandelier.rotation.y=Math.sin(Z*.17)*.03,t.chandelier.position.x=Math.sin(Z*.55)*.035;for(const ue of t.banners)ue.mesh.rotation.z=Math.sin(Z*.65+ue.phase)*.014;for(const ue of t.beams)ue.mesh.material.opacity=ue.baseOpacity*(.9+Math.sin(Z*.45+ue.baseOpacity*80)*.1);if(t.dust){const{positions:ue,seeds:ze,count:Ce,points:Re}=t.dust,ke=Re.geometry.attributes.position.array;for(let Ue=0;Ue<Ce;Ue+=1){const Se=ze[Ue];ke[Ue*3]=ue[Ue*3]+Math.sin(Z*.11+Se)*.35,ke[Ue*3+1]=ue[Ue*3+1]+Math.sin(Z*.19+Se*1.7)*.22+Math.sin(Z*.041+Se)*.18,ke[Ue*3+2]=ue[Ue*3+2]+Math.cos(Z*.09+Se)*.2}Re.geometry.attributes.position.needsUpdate=!0}},t}const jn=.74,gi=1.11,nv=jn/.77,iv=gi/.79,Ur=mt+.054,as=5,Qa=-1.035,Fr=37,Or={lobby:{position:new L(0,4.72,9.25),target:new L(0,1.55,-.95)},game:{position:new L(0,3.58,7.35),target:new L(0,1.26,-.58)}},sv=.11,rv=.26,av=.035,ov=.14,lv=.44,cv=.055,uv=.3,ru=1.3,eo=.064,dv=1.62,hv=2.62,fv=.09,Br=new Wn().setFromEuler(new Tn(-Math.PI/2,0,0));function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e,t){return i+(e-i)*t}function ou(i){const e=Ut(i,0,1);return e*e*(3-2*e)}function lu(i){return 1-Math.pow(1-Ut(i,0,1),3)}const cu=["A","O","CO","AD","AM","SC","SO","ST","S","E","CA"];function pv(i){return[...i??[]].sort((e,t)=>{const n=cu.indexOf(e.categoryCode),s=cu.indexOf(t.categoryCode);return n!==s?(n<0?99:n)-(s<0?99:s):(e.name??"").localeCompare(t.name??"")})}function mv(i){var t;let e=i;for(;e!=null;){if(((t=e.userData)==null?void 0:t.seatNumber)!=null)return e.userData.seatNumber;e=e.parent}return null}function gv(i,e,t){const n=1+(Math.abs(i)+e)%(Yr.length-1);return Yr[n%Yr.length]}function uu(i,e=1.6){if(i<=0)return[];const t=e<1.05?Ut(e/1.35,.24,.9):1;return i===1?[[0,-3.26]]:i===2?[[-2.58*t,-2.64],[2.58*t,-2.64]]:i===3?[[-3.38*t,-2.05],[0,-3.42],[3.38*t,-2.05]]:i===4?[[-3.95*t,-1.45],[-2.1*t,-3.12],[2.1*t,-3.12],[3.95*t,-1.45]]:Array.from({length:i},(n,s)=>{const r=Math.PI+s/(i-1)*Math.PI;return[Math.cos(r)*4.3*t,-1+Math.sin(r)*2.5]})}class _v{constructor(e,{onFirstFrame:t=null,reducedMotion:n=!1}={}){this.canvas=e,this.reducedMotion=n,this.onFirstFrame=t,this.width=window.innerWidth,this.height=window.innerHeight,this.time=0,this.lastTimestamp=0,this.mode="lobby",this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.shake=0,this.magesBySeat=new Map,this.rosterKey="",this.localLayoutSeatNumber=null,this.turnSeatNumber=null,this.targetedSeatNumber=null,this.handCards=new Map,this.handOrder=[],this.handInteraction={hoveredId:"",selectedId:"",draggingId:"",dragNdc:null,responseActive:!1,responseCardIds:new Set},this.onHandFrame=null,this.textureCache=new Map,this.centerState=null,this.diceCaption=null,this.particleCursor=0,this.enemyScreenPositions=new Map,this.seatWorldAnchors=new Map,this.cameraState={position:Or.lobby.position.clone(),target:Or.lobby.target.clone()},this.renderer=new I_({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=an,this.renderer.toneMapping=oa,this.renderer.toneMappingExposure=1.045,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=yu,this.renderer.setClearColor(198409,1);let s="";try{const a=this.renderer.getContext(),o=a.getExtension("WEBGL_debug_renderer_info");o&&(s=String(a.getParameter(o.UNMASKED_RENDERER_WEBGL)||""))}catch{s=""}this.isSoftwareRenderer=/swiftshader|llvmpipe|software/i.test(s);const r=new URLSearchParams(window.location.search);this.fastMode=r.has("fast")||this.reducedMotion||this.isSoftwareRenderer&&!r.has("hq"),this.usePost=!this.fastMode,this.pixelRatio=this.fastMode?.72:Math.min(window.devicePixelRatio||1,1.55),this.fastMode&&(this.renderer.shadowMap.enabled=!1),this.maxAniso=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new pc,this.camera=new cn(Fr,this.width/this.height,.05,90),this.camera.position.copy(this.cameraState.position),this.camera.lookAt(this.cameraState.target),this.scene.add(this.camera),this.glowTexture=K_(),this.cardBackTexture=q_(this.maxAniso),this.cardShadowTexture=J_(this.maxAniso),this.cardShadowGeometry=new zt(nv,iv),this.textureLoader=new Ef,this._buildEnvironmentMap(),this.environment=tv(this.scene,this),this.handLayer=new Mt,this.handLayer.name="PlayerHand",this.camera.add(this.handLayer),this.centerCardGroup=new Mt,this.scene.add(this.centerCardGroup),this.objectLayer=new Mt,this.objectLayer.name="TableObjects",this.scene.add(this.objectLayer),this.tableCardObjects=new Map,this.tableCardOrderBySeat=new Map,this.hoveredTableCardId="",this.handScroll=0,this.handScrollTarget=0,this._buildParticles(),this._buildComposer(),this._onResize=this._onResize.bind(this),this._loop=this._loop.bind(this),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",a=>{a.pointerType!=="touch"&&(this.pointerTarget.x=Ut(a.clientX/this.width*2-1,-1,1),this.pointerTarget.y=Ut(a.clientY/this.height*2-1,-1,1))}),document.addEventListener("pointerleave",()=>{this.pointerTarget.x=0,this.pointerTarget.y=0}),this._onResize(),this.raf=requestAnimationFrame(this._loop)}_buildEnvironmentMap(){const e=new pc;e.background=new We(198153);const t=[[16766881,12,[0,6.2,.5],[5.5,4.4,1]],[16750162,7,[7,2.4,-1],[3,4,1]],[5741014,7.5,[-6,3.4,-3.5],[4,6,1]],[16754268,7.5,[6,3.1,-4],[4,5,1]],[2782822,3.2,[0,.4,2.5],[12,7,1]],[6937588,2.4,[3.8,1.8,2],[2.2,2.2,1]],[2509980,4,[0,5.6,-7.5],[7,3.2,1]]];for(const[r,a,o,l]of t){const c=new kt({color:new We(r).multiplyScalar(a),side:Qt}),u=new bt(new zt(1,1),c);u.position.set(...o),u.scale.set(...l),u.lookAt(0,1.4,0),e.add(u)}const n=new qo(this.renderer);n.compileEquirectangularShader();const s=n.fromScene(e,.04,.1,60);this.envRT=s,this.scene.environment=s.texture,this.scene.environmentIntensity=.48,n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())})}_buildParticles(){const e=this.fastMode?220:520;this.particleCount=e,this.particlePositions=new Float32Array(e*3),this.particleColors=new Float32Array(e*3),this.particleVelocity=new Float32Array(e*3),this.particleLife=new Float32Array(e),this.particleMaxLife=new Float32Array(e),this.particleBaseColor=new Float32Array(e*3);for(let s=0;s<e;s+=1)this.particlePositions[s*3+1]=-100;const t=new Rt;t.setAttribute("position",new gn(this.particlePositions,3)),t.setAttribute("color",new gn(this.particleColors,3));const n=new xl({map:this.glowTexture,size:this.fastMode?.21:.17,transparent:!0,opacity:.92,vertexColors:!0,blending:$t,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.particles=new Gu(t,n),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_buildComposer(){this.usePost&&(this.composer=new O_(this.renderer),this.composer.addPass(new B_(this.scene,this.camera)),this.bloomPass=new vs(new ye(this.width,this.height),.29,.54,.87),this.composer.addPass(this.bloomPass),this.composer.addPass(new k_))}_onResize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.repositionOpponents(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.pixelRatio)),this.renderer.setSize(this.width,this.height,!1),this.composer&&this.composer.setSize(this.width,this.height)}setMode(e){this.mode=e}setHandInteraction(e){Object.assign(this.handInteraction,e)}setTurnSeat(e){this.turnSeatNumber=e;for(const[t,n]of this.magesBySeat)n.turn=t===e}setTargetedSeat(e){this.targetedSeatNumber=e;for(const[t,n]of this.magesBySeat)n.targeted=t===e}syncRoster(e,t){var c,u,h;const n=[...e.seats].sort((d,f)=>d.seatNumber-f.seatNumber),s=t??((c=n[0])==null?void 0:c.seatNumber)??null,r=n.map(d=>`${d.seatNumber}:${d.controllerType}:${d.userId}`).join("|")+`#${s}`;if(r===this.rosterKey){for(const d of n){const f=this.magesBySeat.get(d.seatNumber);f&&f.setHandCount(d.handCount??((u=d.hand)==null?void 0:u.length)??0)}return}this.rosterKey=r,this.localLayoutSeatNumber=s;for(const d of this.magesBySeat.values())this.scene.remove(d.root);this.magesBySeat.clear();const a=n.find(d=>d.seatNumber===s)??null,o=n.filter(d=>d.seatNumber!==s);if(a){const d=su(this,Yr[0],{variant:a.seatNumber,isLocal:!0,handCount:a.handCount??((h=a.hand)==null?void 0:h.length)??4});this._placeMage(d,a.seatNumber,"local",-3.05,2.86),this.magesBySeat.set(a.seatNumber,d)}const l=uu(o.length,this.camera.aspect);o.forEach((d,f)=>{var p;const g=su(this,gv(f,f),{variant:d.seatNumber,isLocal:!1,handCount:d.handCount??((p=d.hand)==null?void 0:p.length)??4}),[_,m]=l[f]??[0,-3.2];this._placeMage(g,d.seatNumber,"opponent",_,m),this.magesBySeat.set(d.seatNumber,g)}),this.setTurnSeat(this.turnSeatNumber),this.setTargetedSeat(this.targetedSeatNumber)}_placeMage(e,t,n,s,r){e.root.position.set(s,0,r),e.root.rotation.y=Math.atan2(-s,-.35-r),e.root.userData.seatNumber=t,n==="local"&&(e.root.rotation.y=Math.atan2(0-s,-.35-r),e.root.visible=!1),this.scene.add(e.root)}repositionOpponents(){if(this.localLayoutSeatNumber==null)return;const e=[...this.magesBySeat.keys()].filter(n=>n!==this.localLayoutSeatNumber).sort((n,s)=>n-s);if(e.length===0)return;const t=uu(e.length,this.camera.aspect);e.forEach((n,s)=>{const r=this.magesBySeat.get(n);if(r==null)return;const[a,o]=t[s]??[0,-3.2];r.root.position.set(a,0,o),r.root.rotation.y=Math.atan2(-a,-.35-o)})}getMage(e){return this.magesBySeat.get(e)??null}getMageChestPosition(e,t=1.42){const n=this.getMage(e);return n?n.root.localToWorld(new L(0,t,.15)):new L(0,1.4,0)}_localEffectPosition(e=1.5){const t=this.camera.aspect<1.05,n=t?-2.15:-2.65,s=Ut((t?-.22:-.18)+(e-1.38)*.12,-.42,.04);return this.camera.localToWorld(new L(0,s,n))}getSeatEffectPosition(e,t=1.42){return e===this.localLayoutSeatNumber?this._localEffectPosition(t):this.getMageChestPosition(e,t)}_getLocalCardStart(){return this.camera.updateWorldMatrix(!0,!1),{position:this.camera.localToWorld(new L(0,-.78,-4.62)),quaternion:this.camera.quaternion.clone()}}projectSeat(e,t=2.88){if(e===this.localLayoutSeatNumber){const a=this._localEffectPosition(t-.55).project(this.camera);return{x:(a.x*.5+.5)*this.width,y:(-a.y*.5+.5)*this.height,visible:a.z<1}}const n=this.getMage(e);if(!n)return null;n.root.updateWorldMatrix(!0,!1);const r=n.root.localToWorld(new L(0,t,0)).clone().project(this.camera);return{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,visible:r.z>-1&&r.z<1}}projectPoint(e){const t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,visible:t.z>-1&&t.z<1}}_normalizePointer(e,t){const n=this.canvas.getBoundingClientRect();return new ye((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}_prepareRaycaster(e,t){this.raycaster||(this.raycaster=new Nf);const n=this._normalizePointer(e,t);return this.raycaster.setFromCamera(n,this.camera),{raycaster:this.raycaster,ndc:n}}pickHandCard(e,t){const n=this.handOrder.length;if(n===0)return null;const s=this._handMetrics(),r=jn/2+.015,a=gi/2+.015,o=[[-r,-a],[r,-a],[r,a],[-r,a]],l=[new L,new L,new L,new L],c=[[0,0],[0,0],[0,0],[0,0]];let u=null;for(let h=0;h<n;h+=1){const d=this.handCards.get(this.handOrder[h]);if(!d)continue;const f=this._handBasePose(h,n,s,this.handScroll),g=Math.cos(f.rotation),_=Math.sin(f.rotation);for(let x=0;x<4;x+=1){const[w,S]=o[x];l[x].set(f.x+w*g-S*_,f.y+w*_+S*g,f.z).applyMatrix4(this.camera.projectionMatrix),c[x][0]=(l[x].x*.5+.5)*this.width,c[x][1]=(-l[x].y*.5+.5)*this.height}let m=0,p=!0;for(let x=0;x<4;x+=1){const[w,S]=c[x],[E,b]=c[(x+1)%4],A=(E-w)*(t-S)-(b-S)*(e-w);if(Math.abs(A)<1e-4)continue;const v=A>0?1:-1;if(m===0)m=v;else if(m!==v){p=!1;break}}p&&(u=d)}return u}pickOpponent(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=[];for(const[a,o]of this.magesBySeat)a!==this.localLayoutSeatNumber&&s.push(o.root);const r=n.intersectObjects(s,!0);for(const a of r){const o=mv(a.object);if(o!=null&&o!==this.localLayoutSeatNumber)return o}return null}isOverPlayArea(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=new Qn(new L(0,1,0),-mt),r=new L;return n.ray.intersectPlane(s,r)?Math.abs(r.x)<4.25&&Math.abs(r.z)<2.55:!1}ndcToHandWorld(e){const t=as-.16,n=Math.tan(ya.degToRad(Fr/2))*t;return new L(e.x*n*this.camera.aspect,e.y*n+.06,-t)}_getCardTexture(e){if(!e)return Promise.resolve(null);if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.textureLoader.loadAsync(e).then(n=>(n.colorSpace=an,n.anisotropy=Math.max(4,this.maxAniso),n.needsUpdate=!0,n)).catch(()=>null);return this.textureCache.set(e,t),t}_makeCardMaterial(){return new kt({color:16777215,transparent:!0,alphaTest:.05,side:Qt,toneMapped:!1})}_makeCardShadowMaterial(e=.68){return new kt({map:this.cardShadowTexture,transparent:!0,opacity:e,depthWrite:!1,toneMapped:!1})}getScreenRectForMesh(e){if(!e)return null;e.updateWorldMatrix(!0,!1);const t=this.canvas.getBoundingClientRect(),n=jn/2,s=gi/2,r=[[-n,-s],[n,-s],[n,s],[-n,s]];let a=1/0,o=1/0,l=-1/0,c=-1/0;const u=new L;for(const[h,d]of r){u.set(h,d,0).applyMatrix4(e.matrixWorld).project(this.camera);const f=t.left+(u.x*.5+.5)*t.width,g=t.top+(-u.y*.5+.5)*t.height;a=Math.min(a,f),o=Math.min(o,g),l=Math.max(l,f),c=Math.max(c,g)}return!Number.isFinite(a)||!Number.isFinite(o)?null:{x:a,y:o,width:Math.max(1,l-a),height:Math.max(1,c-o)}}getHandCardScreenRect(e){const t=this.handCards.get(e);if(!t)return null;const n=this.getScreenRectForMesh(t.mesh);return n?{...n,rotation:-4}:null}_createHandCard(e){const t=new bt(new zt(jn,gi),this._makeCardMaterial());t.userData={kind:"hand-card",instanceId:e.instanceId},t.renderOrder=10,t.material.depthTest=!1,t.material.depthWrite=!1;const n=new gs(new Ni({map:this.glowTexture,color:6540031,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:$t,toneMapped:!1}));n.scale.set(1.28,1.8,1),n.visible=!1,n.renderOrder=4;const s=new bt(this.cardShadowGeometry,this._makeCardShadowMaterial(.66));s.material.depthTest=!1,s.renderOrder=1,this.handLayer.add(s,n,t);const r={instanceId:e.instanceId,card:e,mesh:t,glow:n,shadow:s,position:new L(0,Qa,-as),targetPosition:new L(0,Qa,-as),rotation:0,targetRotation:0,scale:1,targetScale:1,zIndex:0,responseUsable:!1,initialized:!1};return this._getCardTexture(e.imageUrl).then(a=>{if(a==null)return;const o=this.handCards.get(e.instanceId);o!=null&&(o.mesh.material.map=a,o.mesh.material.needsUpdate=!0)}),r}setHand(e){const t=pv(e),n=new Set(this.handOrder),s=new Set(t.map(d=>d.instanceId));for(const[d,f]of[...this.handCards.entries()])s.has(d)||(this.handLayer.remove(f.mesh,f.glow,f.shadow),f.mesh.geometry.dispose(),f.mesh.material.dispose(),f.glow.material.dispose(),f.shadow.material.dispose(),this.handCards.delete(d));for(const d of t){const f=this.handCards.get(d.instanceId);f?f.card=d:this.handCards.set(d.instanceId,this._createHandCard(d))}this.handOrder=t.map(d=>d.instanceId),s.has(this.handInteraction.hoveredId)||(this.handInteraction.hoveredId=""),s.has(this.handInteraction.selectedId)||(this.handInteraction.selectedId=""),s.has(this.handInteraction.draggingId)||(this.handInteraction.draggingId="");const r=this.handOrder.some(d=>n.has(d));if(n.size===0||!r){this.handScroll=0,this.handScrollTarget=0;return}const a=this.handOrder.filter(d=>!n.has(d));if(a.length===0)return;const o=this._handMetrics();if(o.maxShift<=1e-4)return;const l=a[a.length-1],u=(this.handOrder.indexOf(l)-(this.handOrder.length-1)/2)*o.spacing,h=u+this.handScrollTarget;if(h>o.centerLimit||h<-o.centerLimit){const d=h>o.centerLimit?o.centerLimit-u:-o.centerLimit-u;this.handScrollTarget=Ut(d,-o.maxShift,o.maxShift)}}_handMetrics(){const t=Math.tan(ya.degToRad(Fr/2))*as*this.camera.aspect,n=this.handOrder.length,s=Ut(t*.16,.28,.48),r=n>1?(n-1)/2*s:0,a=Math.max(.18,t-jn*.5-ov),o=Math.max(0,r-a),l=t*2/Math.max(1,this.width);return{spacing:s,visibleHalfWidth:t,total:n,contentHalf:r,centerLimit:a,maxShift:o,worldPerPixel:l}}_handBasePose(e,t,n,s){const a=(e-(t-1)/2)*n.spacing+s,o=Qa+Math.abs(a)*sv,l=-as-Math.abs(a)*av,c=-a*rv;return{x:a,y:o,z:l,rotation:c}}isPointInHandZone(e,t){return-(t/Math.max(1,this.height)*2-1)<-.2}scrollHandByWheel(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=Ut(this.handScrollTarget-e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}scrollHandByDragPixels(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=Ut(this.handScrollTarget+e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}stepHandScroll(e){if(this.handOrder.length===0)return!1;const t=this._handMetrics();if(t.maxShift<=1e-4)return!1;const n=Math.max(.26,t.spacing*2.4);return this.handScrollTarget=Ut(this.handScrollTarget-e*n,-t.maxShift,t.maxShift),!0}getHandScrollInfo(){const e=this._handMetrics(),t=e.maxShift>1e-4,n=t?this.handScrollTarget:0,s=t?this.handScroll:0;return{scrollable:t,canPrev:t&&n<e.maxShift-.002,canNext:t&&n>-e.maxShift+.002,progress:t?Ut((e.maxShift-s)/(2*e.maxShift),0,1):0}}_updateHand(e){var g;const t=this.handOrder,n=t.length;if(n===0){this.handScroll=0,this.handScrollTarget=0;return}const s=this.handInteraction,r=this._handMetrics();this.handScrollTarget=r.maxShift>1e-4?Ut(this.handScrollTarget,-r.maxShift,r.maxShift):0;const a=1-Math.exp(-e*18);this.handScroll+=(this.handScrollTarget-this.handScroll)*a,Math.abs(this.handScrollTarget-this.handScroll)<4e-4&&(this.handScroll=this.handScrollTarget),(g=this.onHandFrame)==null||g.call(this);const o=s.draggingId||s.selectedId||s.hoveredId,l=o?t.indexOf(o):-1,c=s.draggingId&&s.dragNdc?this.ndcToHandWorld(s.dragNdc):null,u=this.camera.aspect,h=Math.tan(ya.degToRad(Fr/2))*as,d=h*u,f=gi/2;for(let _=0;_<n;_+=1){const m=t[_],p=this.handCards.get(m);if(!p)continue;const x=this._handBasePose(_,n,r,this.handScroll);let w=x.x,S=x.y,E=x.z,b=x.rotation,A=1;const v=s.hoveredId===m,T=s.selectedId===m||s.draggingId===m,C=s.draggingId===m;let D=0;if(!C&&!T&&l>=0){const Q=Math.abs(_-l);D=Math.exp(-(Q*Q)/(2*ru*ru)),D<.004&&(D=0)}if(C&&c)w=Ut(c.x,-d+.42,d-.42),S=Ut(c.y,-h+.52,h-.6),E=c.z,b=0,A=1.07;else if(T)S+=.33,E+=.44,b=0,A=1.4;else if(D>0){const Q=1+lv*D,$=Math.sin(x.rotation),te=Math.cos(x.rotation),ie=x.x+f*$,Le=x.y-f*te,Ae=cv*D;w=ie-f*Q*$,S=Le+Ae+f*Q*te,E=x.z+uv*D,b=x.rotation,A=Q}p.targetPosition.set(w,S,E),p.targetRotation=b,p.targetScale=A,p.zIndex=T?2e3:v?1700:100+_,p.initialized||(this.reducedMotion?(p.position.copy(p.targetPosition),p.rotation=p.targetRotation,p.scale=p.targetScale):(p.position.set(p.targetPosition.x,p.targetPosition.y-.46,p.targetPosition.z+.12),p.rotation=p.targetRotation*.75,p.scale=p.targetScale*.9),p.initialized=!0);const I=1-Math.exp(-e*(C?28:T||v||D>.02?20:17));p.position.lerp(p.targetPosition,I),p.rotation+=(p.targetRotation-p.rotation)*I,p.scale+=(p.targetScale-p.scale)*I,p.mesh.position.copy(p.position),p.mesh.rotation.z=p.rotation;const z=v&&!C&&!s.selectedId?this.pointer.y*.055:0,N=v&&!C&&!s.selectedId?this.pointer.x*.085:0;p.mesh.rotation.x+=(z-p.mesh.rotation.x)*I,p.mesh.rotation.y+=(N-p.mesh.rotation.y)*I,p.mesh.scale.setScalar(p.scale),p.mesh.renderOrder=p.zIndex;const H=p.shadow;H.position.set(p.mesh.position.x+.05*p.scale,p.mesh.position.y-.066*p.scale,p.mesh.position.z-.012),H.rotation.z=p.mesh.rotation.z,H.scale.setScalar(p.scale),H.renderOrder=p.zIndex-.5,H.material.opacity=v||T?.8:.62;const K=s.responseActive&&s.responseCardIds.has(m),X=s.responseActive&&!K&&m!==s.hoveredId&&m!==s.selectedId;if(p.responseUsable=K,p.mesh.material.color.setScalar(X?.42:1),p.mesh.material.opacity=X?.7:1,p.glow.visible=K,K){const Q=.5+Math.sin(this.time*5+_)*.5;p.glow.material.opacity=.42+Q*.28,p.glow.position.copy(p.position),p.glow.position.z-=.035,p.glow.renderOrder=p.zIndex-1,p.glow.scale.set(1.22+Q*.06,1.72+Q*.08,1)}}}async showPlayedCard(e,t){var g,_;if(e==null){this.clearCenterCard();return}if(((_=(g=this.centerState)==null?void 0:g.card)==null?void 0:_.instanceId)===e.instanceId)return;this.clearCenterCard();const n=new bt(new zt(jn,gi),this._makeCardMaterial());n.material.color.setHex(14142905),n.renderOrder=3,this.centerCardGroup.add(n);const s=this.getMage(t),r=t===this.localLayoutSeatNumber,a=r?this._getLocalCardStart():null,o=a?a.position:s?this.getMageChestPosition(t,1.55):new L(0,2.2,-1.2),l=new L(0,mt+.07,-.08),c=new Wn().setFromEuler(new Tn(-Math.PI/2,0,0)),u=a?a.quaternion:s?new Wn().setFromEuler(new Tn(-.14,s.root.rotation.y,0)):c.clone();n.position.copy(o),n.quaternion.copy(u),n.scale.setScalar(.82);const h=new bt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));h.quaternion.copy(Br),h.position.set(l.x+.055,Ur+.001,l.z+.07),h.scale.setScalar(.9),h.renderOrder=2,this.centerCardGroup.add(h);const d={card:e,actorSeatNumber:t,mesh:n,shadow:h,elapsed:0,duration:this.reducedMotion?1:.76,start:o.clone(),finalPosition:l,startQuaternion:u,finalQuaternion:c,arrived:!1};if(this.centerState=d,s){s.cast(1);const m=r?this.getSeatEffectPosition(t,1.6):this.getMageChestPosition(t,2.55);this.spawnBurst(m,s.palette.glow,12,{upward:!0,speed:.65,duration:.65})}const f=await this._getCardTexture(e.imageUrl);this.centerState===d&&f&&(n.material.map=f,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}clearCenterCard(){this.centerState&&(this.centerCardGroup.remove(this.centerState.mesh,this.centerState.shadow),this.centerState.mesh.geometry.dispose(),this.centerState.mesh.material.dispose(),this.centerState.shadow.material.dispose(),this.centerState=null)}_updateCenterCard(e){const t=this.centerState;if(!t)return;t.elapsed+=e;const n=Ut(t.elapsed/t.duration,0,1),s=lu(n);if(t.mesh.position.lerpVectors(t.start,t.finalPosition,s),t.mesh.position.y+=Math.sin(n*Math.PI)*.82,t.mesh.quaternion.slerpQuaternions(t.startQuaternion,t.finalQuaternion,ou(n)),t.mesh.rotation.z+=Math.sin(n*Math.PI)*.1,t.mesh.scale.setScalar(au(.82,1,s)),t.shadow){const r=ou(Ut((n-.12)/.72,0,1));t.shadow.material.opacity=r*.8,t.shadow.position.set(t.finalPosition.x+.055+(1-r)*.05,Ur+.001,t.finalPosition.z+.07+(1-r)*.05),t.shadow.scale.setScalar(au(.88,1.04,r))}!t.arrived&&n>=1&&(t.arrived=!0,this.spawnBurst(t.finalPosition.clone().add(new L(0,.12,0)),16766083,16,{upward:!0,speed:.6,duration:.55}))}_getObjectAnchor(e){if(e===this.localLayoutSeatNumber)return this.camera.aspect<1.05?new L(-.85,mt+eo,.05):new L(-1.85,mt+eo,.05);const t=this.getMage(e);if(!t)return null;const n=t.root.position.x,s=t.root.position.z,r=Math.hypot(n,s)||1,a=Math.min(dv,Math.max(.45,r-.2));return new L(n-n/r*a,mt+eo,s-s/r*a)}_createTableObject(e,t){var h;const n=new bt(new zt(jn,gi),this._makeCardMaterial());n.userData={kind:"table-object",instanceId:e.instanceId,seatNumber:t},n.material.color.setHex(14142905);const s=this.getMage(t),r=t===this.localLayoutSeatNumber?this._getLocalCardStart():null,a=r?r.position:s?this.getMageChestPosition(t,1.55):new L(0,mt+.5,-1.2),o=r?r.quaternion:s?new Wn().setFromEuler(new Tn(-.14,s.root.rotation.y,0)):Br.clone();n.position.copy(a),n.quaternion.copy(o),n.scale.setScalar(.62),n.renderOrder=20,this.objectLayer.add(n);const l=new bt(new zt(1,1),new kt({map:this.glowTexture,color:((h=s==null?void 0:s.palette)==null?void 0:h.glow)??15121778,transparent:!0,opacity:0,depthWrite:!1,blending:$t,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.renderOrder=12,this.objectLayer.add(l);const c=new bt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));c.quaternion.copy(Br),c.position.set(a.x,Ur,a.z),c.renderOrder=11,c.visible=!1,this.objectLayer.add(c);const u={card:e,seatNumber:t,mesh:n,glow:l,shadow:c,position:a.clone(),targetPosition:a.clone(),scale:.62,targetScale:.74,glowOpacity:0};return this._getCardTexture(e.imageUrl).then(d=>{if(d==null)return;const f=this.tableCardObjects.get(e.instanceId);f==null||f.mesh!==n||(n.material.map=d,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}),u}_disposeTableObject(e){this.objectLayer.remove(e.mesh,e.glow,e.shadow),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.glow.geometry.dispose(),e.glow.material.dispose(),e.shadow.material.dispose()}setTableObjects(e){const t=new Set,n=new Map;for(const s of e??[]){const r=[];for(const a of s.cards??[]){if((a==null?void 0:a.instanceId)==null)continue;t.add(a.instanceId);let o=this.tableCardObjects.get(a.instanceId);o?(o.card=a,o.seatNumber!==s.seatNumber&&(o.seatNumber=s.seatNumber,o.mesh.userData.seatNumber=s.seatNumber)):(o=this._createTableObject(a,s.seatNumber),this.tableCardObjects.set(a.instanceId,o)),r.push(o)}r.length>0&&n.set(s.seatNumber,r)}for(const[s,r]of[...this.tableCardObjects.entries()])t.has(s)||(this._disposeTableObject(r),this.tableCardObjects.delete(s));this.tableCardOrderBySeat=n,t.has(this.hoveredTableCardId)||(this.hoveredTableCardId="")}setTableHover(e){this.hoveredTableCardId=e||""}pickTableCard(e,t){var c,u;const{raycaster:n}=this._prepareRaycaster(e,t),s=[],r=new Map;for(const h of this.tableCardObjects.values())h.mesh.visible&&(s.push(h.mesh),r.set(h.mesh,h));if((c=this.centerState)!=null&&c.mesh&&s.push(this.centerState.mesh),s.length===0)return null;const a=n.intersectObjects(s,!1);if(a.length===0)return null;const o=a[0].object;if(((u=this.centerState)==null?void 0:u.mesh)===o)return{card:this.centerState.card,ownerSeatNumber:this.centerState.actorSeatNumber??null,source:"played",mesh:o,screenRect:this.getScreenRectForMesh(o)};const l=r.get(o);return l?{card:l.card,ownerSeatNumber:l.seatNumber,source:"object",mesh:o,screenRect:this.getScreenRectForMesh(o)}:null}_updateTableObjects(e){var t;for(const[n,s]of this.tableCardOrderBySeat){if(s.length===0)continue;const r=this._getObjectAnchor(n);if(r==null)continue;const a=s.length,l=n===this.localLayoutSeatNumber&&this.camera.aspect<1.05?a<=2?.68:a<=4?.58:a<=6?.5:.45:1,c=(a<=2?.8:a<=4?.74:a<=6?.68:a<=8?.62:.55)*l,u=jn*c,h=u*.88,d=a<=1?0:Math.max(.14,Math.min(h,(hv-u)/(a-1))),f=this.getMage(n);for(let g=0;g<a;g+=1){const _=s[g],m=this.hoveredTableCardId===_.card.instanceId,p=r.x+(g-(a-1)/2)*d,x=r.y+g*.006+(m?fv:0);_.targetPosition.set(p,x,r.z),_.targetScale=c*(m?1.08:1);const w=1-Math.exp(-e*(m?14:9));_.position.lerp(_.targetPosition,w),_.scale+=(_.targetScale-_.scale)*w,_.mesh.position.copy(_.position),_.mesh.scale.setScalar(_.scale),_.mesh.quaternion.slerp(Br,1-Math.exp(-e*8)),_.mesh.renderOrder=m?60:20+g;const S=_.position.distanceTo(_.targetPosition),b=Ut(1-S/.7,0,1)*(m?.34:.2);_.glowOpacity+=(b-_.glowOpacity)*(1-Math.exp(-e*8)),((t=f==null?void 0:f.palette)==null?void 0:t.glow)!=null&&_.glow.material.color.setHex(f.palette.glow),_.glow.material.opacity=_.glowOpacity,_.glow.position.set(_.position.x,mt+.05,_.position.z),_.glow.scale.set(jn*_.scale*2.1,gi*_.scale*1.8,1);const A=Ut(1-S/.85,0,1);_.shadow.visible=A>.01,_.shadow.position.set(p+.052,Ur+g*.0015,r.z+.07),_.shadow.scale.setScalar(c*(m?1.06:.98)),_.shadow.material.opacity=A*(m?.78:.68)}}}setSeatGlow(e,t){const n=this.getMage(e);n&&n.cast(t)}inferTone(e){const t=`${(e==null?void 0:e.name)??""} ${(e==null?void 0:e.cardId)??""}`.toLowerCase();if(/fire|flame|feu|inferno|burn|brul|dragon/.test(t))return 16747069;if(/ice|frost|glace|gel|froid|cold|freeze/.test(t))return 8315903;if(/acid|poison|venin|venom|peste|plague/.test(t))return 9298537;if(/lightning|electric|eclair|orage|storm|tempete|foudre/.test(t))return 9160959;if(/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(t))return 12483583;if(/heal|soin|potion|vital|energy|energie|resurrect/.test(t))return 8843182;if(/shield|protection|robe|anneau|ring|resistance|armure|sanctuaire/.test(t))return 15977853;switch(e==null?void 0:e.categoryCode){case"AD":return 16744261;case"AM":return 16735338;case"A":return 8381094;case"O":return 15121778;case"CA":return 7589887;case"SO":return 11110399;case"E":return 16765818;case"SC":return 12159231;default:return 10346495}}triggerCardEffect(e,t,n=[]){const s=this.getMage(t);s&&s.cast(1);const r=this.inferTone(e),a=n.length>0?n:[t];for(const o of a){if(!this.getMage(o))continue;const c=o===this.localLayoutSeatNumber,u=this.getSeatEffectPosition(o,1.52);this.spawnBurst(u,r,26,{upward:/heal|soin|potion|vital|energy|energie/i.test((e==null?void 0:e.name)??""),speed:1.15,duration:.9}),c?this.spawnRing(u,r,.065,.58,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(o,u),r,.55,.7)}}triggerDamage(e,t){const n=this.getMage(e);n&&n.hurt();const s=e===this.localLayoutSeatNumber,r=this.getSeatEffectPosition(e,1.38);this.spawnBurst(r,16735043,Math.min(46,22+t*2),{speed:1.35,duration:.95}),this.spawnBurst(r.clone().add(new L(0,.2,0)),16765850,8,{speed:.8,duration:.65}),s?this.spawnRing(r,16736840,.085,.68,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,r),16736840,.72,.75),this.shake=Math.min(1,this.shake+.55)}triggerHeal(e,t){const n=e===this.localLayoutSeatNumber,s=this.getSeatEffectPosition(e,1.45);this.spawnBurst(s,7598240,Math.min(42,18+t*2),{upward:!0,speed:.8,duration:1.1}),this.spawnBurst(s.clone().add(new L(0,.25,0)),16769953,10,{upward:!0,speed:.55,duration:.9}),n?this.spawnRing(s,8188074,.065,.72,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,s),8188074,.6,.82)}_getTargetRingPosition(e,t){const n=this._getObjectAnchor(e);return n!=null?new L(n.x,mt+.062,n.z):new L((t==null?void 0:t.x)??0,mt+.062,(t==null?void 0:t.z)??0)}spawnRing(e,t,n=.8,s=.6,{billboard:r=!1}={}){const a=new kt({color:t,transparent:!0,opacity:.75,blending:$t,depthWrite:!1,side:Qt,toneMapped:!1}),o=new bt(new Ks(.18,.23,40),a);r?o.quaternion.copy(this.camera.quaternion):o.rotation.x=-Math.PI/2,o.position.copy(e),o.userData={kind:"ring",age:0,duration:s,grow:n},this.scene.add(o),this.rings??(this.rings=[]),this.rings.push(o)}spawnBurst(e,t,n=20,{speed:s=1,duration:r=.8,upward:a=!1}={}){const o=new We(t);for(let l=0;l<n;l+=1){const c=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particleCount;const u=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1),d=s*(.3+Math.random()*.9),f=Math.sin(h)*Math.cos(u)*d,g=Math.sin(h)*Math.sin(u)*d,_=a?Math.abs(Math.cos(h))*d*.85+.25:Math.cos(h)*d*.55+.36;this.particlePositions[c*3]=e.x+(Math.random()-.5)*.15,this.particlePositions[c*3+1]=e.y+(Math.random()-.5)*.18,this.particlePositions[c*3+2]=e.z+(Math.random()-.5)*.15,this.particleVelocity[c*3]=f,this.particleVelocity[c*3+1]=_,this.particleVelocity[c*3+2]=g,this.particleLife[c]=r*(.62+Math.random()*.48),this.particleMaxLife[c]=this.particleLife[c],this.particleBaseColor[c*3]=o.r,this.particleBaseColor[c*3+1]=o.g,this.particleBaseColor[c*3+2]=o.b}}_updateParticles(e){const t=this.particlePositions,n=this.particleColors;for(let s=0;s<this.particleCount;s+=1){const r=this.particleLife[s];if(r<=0){n[s*3]=0,n[s*3+1]=0,n[s*3+2]=0;continue}const a=r-e;this.particleLife[s]=a;const o=Math.exp(-e*1.9);this.particleVelocity[s*3+1]-=e*1.3,this.particleVelocity[s*3]*=o,this.particleVelocity[s*3+1]*=o,this.particleVelocity[s*3+2]*=o,t[s*3]+=this.particleVelocity[s*3]*e,t[s*3+1]+=this.particleVelocity[s*3+1]*e,t[s*3+2]+=this.particleVelocity[s*3+2]*e;const l=Math.max(0,a/this.particleMaxLife[s]),c=.75+Math.sin(this.time*24+s*7.3)*.25;n[s*3]=this.particleBaseColor[s*3]*l*c,n[s*3+1]=this.particleBaseColor[s*3+1]*l*c,n[s*3+2]=this.particleBaseColor[s*3+2]*l*c}if(this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0,this.rings)for(let s=this.rings.length-1;s>=0;s-=1){const r=this.rings[s];r.userData.age+=e;const a=Ut(r.userData.age/r.userData.duration,0,1),o=r.userData.grow,l=1+lu(a)*o*7.5;r.scale.setScalar(l),r.material.opacity=(1-a)*.75,a>=1&&(this.scene.remove(r),r.geometry.dispose(),r.material.dispose(),this.rings.splice(s,1))}}_updateCamera(e){const t=Or[this.mode]??Or.lobby,n=1-Math.exp(-e*2.1);this.cameraState.position.lerp(t.position,n),this.cameraState.target.lerp(t.target,n),this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*Math.min(1,e*2.8),this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*Math.min(1,e*2.8);const s=this.reducedMotion?0:this.pointer.x*.28,r=this.reducedMotion?0:-this.pointer.y*.14,a=this.shake,o=Math.sin(this.time*62)*.05*a,l=Math.cos(this.time*48)*.035*a;this.shake=Math.max(0,this.shake-e*2.5),this.camera.position.set(this.cameraState.position.x+s+o,this.cameraState.position.y+r+l,this.cameraState.position.z);const c=this.cameraState.target;this.camera.lookAt(c.x+s*.12,c.y+r*.15,c.z)}_loop(e){var n;this.raf=requestAnimationFrame(this._loop);const t=this.lastTimestamp===0?1/60:Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e,this.time+=t,this._updateCamera(t),this.environment.update(this.time,t,this.pointer);for(const s of this.magesBySeat.values())s.update(this.time,t);this._updateHand(t),this._updateCenterCard(t),this._updateTableObjects(t),this._updateParticles(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.firstFrameSent||(this.firstFrameSent=!0,(n=this.onFirstFrame)==null||n.call(this))}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const vv=new Set(["action_start","attack_impact","hp_loss","hp_gain"]),xv=new Set(["dice_roll","action_start","attack_impact","hp_loss","hp_gain","turn_start"]),du={normal:{timeScale:1.25,holdMs:650},fast:{timeScale:2.2,holdMs:350}},zr={maxPendingBeats:6,maxPendingDice:4,maxBatchEvents:60,maxBatchDice:8};function Mv(i){const e=i.reduce((r,a,o)=>a.type==="dice_roll"?o:r,-1);if(e===-1)return i.slice();const t=[],n=[],s=[];return i.forEach((r,a)=>{vv.has(r.type)?n.push(r):a<=e?t.push(r):s.push(r)}),[...t,...n,...s]}function Sv(i){let e=null;const t=new Map,n=[];for(const s of i){if(!xv.has(s.type))continue;const r="boxId"in s&&s.boxId!=null?s.boxId:null;r!=null&&(e=r);const a=r??e??"__unboxed__";t.has(a)||(t.set(a,[]),n.push(a)),t.get(a).push(s)}return n.map(s=>({key:s,events:t.get(s)}))}function bv(i){return Sv(i).flatMap(e=>Mv(e.events))}function yv(i){let e=0;for(const t of i)t.type==="dice_roll"&&(e+=1);return e}function sd(i){const e=String(i??"").trim().toUpperCase().replace(/\s+/g,"");if(e.length===0)return null;const t=e.split("+").map(n=>{const s=n.match(/^(\d+)D(\d+)$/);if(s==null)return null;const r=Number(s[1]),a=Number(s[2]);return!Number.isInteger(r)||!Number.isInteger(a)||r<=0||a<=0?null:{rolls:r,sides:a}});return t.every(n=>n!=null)?t:null}function hu(i){const e=sd(i==null?void 0:i.notation);return e!=null&&e.length>0&&e.every(t=>t.sides===20)}function Tv(i){const e=sd(i==null?void 0:i.notation);if(e==null)return Number((i==null?void 0:i.total)??0)>=11;let t=0,n=0;for(const s of e)t+=s.rolls,n+=s.rolls*s.sides;return Number(i.total)>=Math.ceil((t+n)/2)}function Ev(i){const e=new Map;for(const t of i??[]){if(!t||typeof t!="object")continue;const n=t.boxId!=null?t.boxId:"__unboxed__";e.has(n)||e.set(n,[]),e.get(n).push(t)}return[...e.entries()]}function wv(i){const e=new Map;for(const t of i??[]){if(!t||t.type!=="action_start"||t.boxId==null)continue;let n=e.get(t.boxId);n==null&&(n={actors:new Set,targets:new Set},e.set(t.boxId,n)),t.actorSeatNumber!=null&&n.actors.add(t.actorSeatNumber);for(const s of t.targetSeatNumbers??[])n.targets.add(s)}return e}function Av(i,e=null,t=[]){const n=new Map,s=e??null,r=wv(t);for(const[a,o]of Ev(i)){const l=o.filter(b=>b.type==="dice_roll"&&b.id!=null);if(l.length===0)continue;const c=new Set,u=new Set,h=new Set;let d=!1,f=!1,g=!1,_=!1;for(const b of o)if(b.type==="action_start"){d=!0,b.actorSeatNumber!=null&&c.add(b.actorSeatNumber);for(const A of b.targetSeatNumbers??[])u.add(A)}else b.type==="hp_loss"||b.type==="hp_gain"?(b.seatNumber!=null&&h.add(b.seatNumber),b.type==="hp_loss"?g=!0:_=!0):b.type==="resistance_result"&&(f=!0);const m=a!=="__unboxed__"?r.get(a):null;if(m!=null){for(const b of m.actors)c.add(b);for(const b of m.targets)u.add(b);d=d||m.actors.size>0||m.targets.size>0}const p=s!=null&&c.has(s),x=s!=null&&u.has(s),w=s!=null&&h.has(s),S=p||x||w;if(f){let b=[];for(const A of o){if(A.type==="dice_roll"&&hu(A)){b.push(A);continue}if(A.type!=="resistance_result")continue;const v=A.seatNumber;let T=b.filter(z=>z.seatNumber===v);T.length===0&&(T=b.slice());const C=new Set(T.map(z=>z.id));b=b.filter(z=>!C.has(z.id));const D=A.success!==!1;let I;s==null||v===s?I=D:p?I=!D:I=D;for(const z of T)n.set(z.id,I?"win":"lose")}}if(!f){const b=l.filter(A=>hu(A));for(let A=0;A+1<b.length;A+=2){const v=b[A],T=b[A+1];if(Number(v.total)===Number(T.total))continue;const C=Number(v.total)>Number(T.total),D=C?v:T,I=C?T:v;let z=!0;s!=null&&(v.seatNumber===s||T.seatNumber===s)?z=D.seatNumber===s:s!=null&&S&&(z=!1),n.set(D.id,z?"win":"lose"),n.set(I.id,z?"lose":"win")}}const E=!d&&g&&!_&&h.size===1;for(const b of l){if(n.has(b.id))continue;const A=Tv(b),v=b.seatNumber??null,T=E&&v!=null&&h.has(v);let C;s!=null&&v===s?C=T?!A:A:T?C=s!=null?A:!A:s!=null&&S?C=!A:C=A,n.set(b.id,C?"win":"lose")}}return n}function Cv(i,e){var t;return((t=i.find(n=>n.seatNumber===e))==null?void 0:t.hp)??0}function rd(i,e){for(;i.size>e;)i.delete(i.values().next().value)}function Rv(i,e,t=[]){var s;const n=new Set;for(const r of t)r.type!=="action_start"||!((s=r.card)!=null&&s.instanceId)||(n.add(r.card.instanceId),rd(n,64));return{ledger:new Map(i.map(r=>[r.seatNumber,r.hp])),presentedActionCardIds:n,lastPlayedKey:e!=null&&e.card?`${e.card.instanceId}:${e.resolvedAt}`:""}}function Pv({freshEvents:i,seats:e,lastPlayedCard:t,plan:n}){var c;const s=new Map(n.ledger),r=new Set(n.presentedActionCardIds);let a=n.lastPlayedKey;const o=[];for(const u of bv(i))switch(u.type){case"dice_roll":o.push({kind:"dice",roll:u});break;case"action_start":(c=u.card)!=null&&c.instanceId&&(r.add(u.card.instanceId),rd(r,64)),u.card&&o.push({kind:"card",card:u.card,actorSeatNumber:u.actorSeatNumber,targetSeatNumbers:u.targetSeatNumbers??[]});break;case"turn_start":o.push({kind:"turn",seatNumber:u.seatNumber,createdAt:u.createdAt});break;case"hp_loss":case"hp_gain":{if(u.seatNumber==null)break;const h=s.get(u.seatNumber)??Cv(e,u.seatNumber),d=Math.max(0,u.amount??0),f=u.type==="hp_loss"?Math.min(d,h):d;if(f<=0)break;s.set(u.seatNumber,u.type==="hp_loss"?h-f:h+f),o.push({kind:"hp",seatNumber:u.seatNumber,delta:u.type==="hp_loss"?-f:f});break}}const l=[];for(const u of e){const h=s.get(u.seatNumber)??u.hp;h!==u.hp&&(l.push({kind:"hp",seatNumber:u.seatNumber,delta:u.hp-h}),s.set(u.seatNumber,u.hp))}if(l.length>0){const u=o.findIndex((h,d)=>h.kind==="turn"&&o.slice(0,d).some(f=>f.kind!=="turn"));u===-1?o.push(...l):o.splice(u,0,...l)}if(t!=null&&t.card){const u=`${t.card.instanceId}:${t.resolvedAt}`;if(u!==a&&(a=u,!r.has(t.card.instanceId))){const h={kind:"card",card:t.card,actorSeatNumber:t.actorSeatNumber,targetSeatNumbers:t.targetSeatNumbers??[]};let d=-1;for(let g=o.length-1;g>=0;g-=1)if(o[g].kind==="turn"){d=g;break}const f=d!==-1?o[d]:null;f!=null&&t.resolvedAt!=null&&f.createdAt!=null&&String(t.resolvedAt)<=String(f.createdAt)?o.splice(d,0,h):o.push(h)}}return{steps:o,plan:{ledger:s,presentedActionCardIds:r,lastPlayedKey:a}}}const wl=String(window.EMMERLAUS_API_BASE||"").replace(/\/+$/,""),Iv=String(window.EMMERLAUS_ASSET_BASE||wl||".").replace(/\/+$/,""),Ko="emmerlaus3d.profile.v1",ad="emmerlaus3d.chronicleCollapsed.v1",Lv=[["sorcellerie","Sorcellerie"],["abondance","Abondance"],["puissance","Puissance"],["communion","Communion"]],Nv=[["invocation","Invocation"],["destin","Destin"],["compagnons","Compagnons"],["allies","Alliés"]],Dv="Object targeting is not part of the first 3D table pass yet.",we=i=>document.getElementById(i),ti=we("app"),Et=we("stage"),ot=new Xd,B={lobby:we("lobby"),gameUi:we("gameUi"),nameInput:we("nameInput"),lobbySeats:we("lobbySeats"),addBotBtn:we("addBotBtn"),addBotLabel:we("addBotLabel"),startBtn:we("startBtn"),startBtnLabel:we("startBtnLabel"),lobbyHint:we("lobbyHint"),roomCode:we("roomCode"),connectionStatus:we("connectionStatus"),expansionList:we("expansionList"),copyInviteBtn:we("copyInviteBtn"),sideCopyInviteBtn:we("sideCopyInviteBtn"),soundBtn:we("soundBtn"),soundLabel:we("soundLabel"),topbarTableLabel:we("topbarTableLabel"),enemyTags:we("enemyTags"),turnBanner:we("turnBanner"),chronicle:we("chronicle"),chronicleBody:we("chronicleBody"),chronicleLegend:we("chronicleLegend"),chronicleToggle:we("chronicleToggle"),chronicleEntries:we("chronicleEntries"),turnCounter:we("turnCounter"),localObjects:we("localObjects"),localObjectsRow:we("localObjectsRow"),localName:we("localName"),localHp:we("localHp"),localHpBar:we("localHpBar"),localPower:we("localPower"),localPortrait:we("localPortrait"),discardZone:we("discardZone"),discardLabel:we("discardLabel"),responseActions:we("responseActions"),passBtn:we("passBtn"),floatLayer:we("floatLayer"),toast:we("toast"),turnHint:we("turnHint"),handNav:we("handNav"),handPrevBtn:we("handPrevBtn"),handNextBtn:we("handNextBtn"),inspectModal:we("inspectModal"),inspectCardWrap:we("inspectCardWrap"),inspectCardImage:we("inspectCardImage"),inspectCategory:we("inspectCategory"),inspectName:we("inspectName"),inspectDescription:we("inspectDescription"),inspectDefense:we("inspectDefense"),inspectHint:we("inspectHint"),specialModal:we("specialModal"),specialTitle:we("specialTitle"),specialBody:we("specialBody"),specialOptions:we("specialOptions"),victoryModal:we("victoryModal"),victoryTitle:we("victoryTitle"),victoryBody:we("victoryBody"),victoryAgainBtn:we("victoryAgainBtn"),webglFallback:we("webglFallback"),modeGate:we("modeGate"),quickDuelBtn:we("quickDuelBtn"),privateDuelBtn:we("privateDuelBtn"),modeStatus:we("modeStatus")},Zo=new URLSearchParams(window.location.search),fu="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Uv(i=5){return Array.from({length:i},()=>fu[Math.floor(Math.random()*fu.length)]).join("")}function Fv(){try{const t=JSON.parse(window.localStorage.getItem(Ko)||"null");if(t!=null&&t.userId&&(t!=null&&t.displayName))return t}catch{}const e={userId:typeof crypto.randomUUID=="function"?`wanderer-${crypto.randomUUID()}`:`wanderer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,displayName:`Wanderer ${Math.floor(100+Math.random()*900)}`};return window.localStorage.setItem(Ko,JSON.stringify(e)),e}function Ov(){try{return window.localStorage.getItem(ad)==="1"}catch{return!1}}function Bv(i){return i.charAt(0).toUpperCase()+i.slice(1)}let Lt=(Zo.get("room")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,24);function Al(i){Lt=i,Zo.set("room",Lt);const e=new URL(window.location.href);e.search=Zo.toString(),window.history.replaceState({},"",e.toString())}const In=Fv();B.nameInput.value=In.displayName;const P={joined:!1,token:"",localSeatNumber:null,match:null,seenEventIds:new Set,presentedPlan:{ledger:new Map,presentedActionCardIds:new Set,lastPlayedKey:""},chronicleSignature:"",chronicleCollapsed:Ov(),lastDefenseKey:"",localHand:[],localObjects:[],responseActive:!1,responseCardIds:new Set,hoveredCardId:"",hoveredTableCardId:"",selectedCardId:"",targetingMode:!1,dragging:!1,syncInFlight:!1,syncQueued:!1,actionBusy:!1,botSummonQueue:0,victoryShown:!1,hintDismissed:!1,inspectCardId:"",localObjectsSignature:"",specialKey:"",specialPickedIds:[]},Us=new Map;let le=null,pu=null,mu=null,gu=null,It=null,ln=null,Ci=null,to="",no={x:0,y:0},ni=0,Js=Promise.resolve(),fs=0,Ri=0,Hs=!1,Kr=0;function zv(i){return!i||/^(https?:|data:|blob:)/.test(i)?i:`${Iv}${i}`}function pn(i){const e=yd(i,"en");return{...e,imageUrl:zv(e.imageUrl)}}async function Ln(i,e={}){const t={...e.headers||{}};e.body!=null&&(t["Content-Type"]="application/json"),P.token&&e.auth!==!1&&(t["x-player-session-token"]=P.token);const n=await fetch(`${wl}${i}`,{...e,headers:t}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||`Request failed (${n.status})`);return s}function yt(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Cl(i){return String(i||"?").trim().split(/\s+/).slice(0,2).map(e=>{var t;return((t=e[0])==null?void 0:t.toUpperCase())||""}).join("")||"?"}function kv(i){return`<span class="${i} ${i}--familiar" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#emblem-familiar" /></svg></span>`}function Hv(i,e,t,{bot:n=!1}={}){return n?kv(t):e?`<span class="${t}"><img src="${yt(e)}" alt="" /></span>`:`<span class="${t}">${yt(Cl(i))}</span>`}function At(i){B.toast.textContent=i,B.toast.classList.add("is-visible"),window.clearTimeout(pu),pu=window.setTimeout(()=>B.toast.classList.remove("is-visible"),3600)}function Di(i=P.match){return i==null||P.localSeatNumber==null?null:i.seats.find(e=>e.seatNumber===P.localSeatNumber)??null}function yn(i,e){return(i==null?void 0:i.seats.find(t=>t.seatNumber===e))??null}function sa(i,e){var t;return((t=yn(i,e))==null?void 0:t.displayName)??`Seat ${e}`}function Gv(){const i=new URL(window.location.href);return i.searchParams.set("room",Lt),i.hash="",i.toString()}async function Vv(){if(!Lt){At("Choose a table first, then share its invitation.");return}try{await navigator.clipboard.writeText(Gv()),At("Invitation copied. Send it to your rival.")}catch{At("Copy failed — share the room code above.")}}function od(i,{silent:e=!1}={}){P.token=i.playerSessionToken,P.localSeatNumber=i.localSeatNumber,P.joined=!0,B.connectionStatus.classList.add("is-online"),B.connectionStatus.innerHTML="<i></i> Connected to the table",ai(i.match,{initial:!0}),e||ot.shuffle(),ra(),qv()}function Wv(i){const e=P.localSeatNumber;le&&le.setTableObjects(((i==null?void 0:i.seats)??[]).filter(t=>t.seatNumber!==e).map(t=>({seatNumber:t.seatNumber,cards:(t.objects??[]).map(pn)}))),Xv(i,e)}function Xv(i,e=P.localSeatNumber){const t=e!=null?yn(i,e):null,n=((t==null?void 0:t.objects)??[]).map(pn);if(P.localObjects=n,!B.localObjects||!B.localObjectsRow)return;const s=n.map(r=>`${r.instanceId}:${r.name}:${r.imageUrl}`).join("|");s!==P.localObjectsSignature&&(P.localObjectsSignature=s,B.localObjects.hidden=n.length===0,B.localObjectsRow.innerHTML=n.map((r,a)=>`
    <button
      type="button"
      class="local-object-card"
      data-object-id="${yt(r.instanceId)}"
      style="--object-index: ${a}"
      title="Inspect ${yt(r.name)}"
      aria-label="Inspect active object: ${yt(r.name)}"
    >
      <img src="${yt(r.imageUrl)}" alt="" draggable="false" loading="lazy" />
    </button>
  `).join(""))}async function ga({silent:i=!1}={}){try{const e=await Ln(`/api/matches/${encodeURIComponent(Lt)}/join`,{method:"POST",auth:!1,body:JSON.stringify({userId:In.userId,displayName:In.displayName||"Wanderer"})});return od(e,{silent:i}),{ok:!0}}catch(e){return P.joined=!1,B.connectionStatus.classList.remove("is-online"),B.connectionStatus.innerHTML=`<i></i> ${yt(e.message||"The table is unreachable")}`,At(e.message||"Could not join the table."),{ok:!1,error:e.message||"The table is unreachable"}}}let Xt=null,Is=null;function ra(){if(!(Xt&&Xt.readyState!==EventSource.CLOSED)&&!(!P.joined||!Lt))try{Xt=new EventSource(`${wl}/api/matches/${encodeURIComponent(Lt)}/events`),Xt.onopen=()=>{window.clearTimeout(Is),B.connectionStatus.classList.add("is-online"),B.connectionStatus.innerHTML="<i></i> Connected · listening to the table",js()},Xt.onmessage=i=>{try{if(JSON.parse(i.data).type==="cursor_move")return}catch{}js()},Xt.onerror=()=>{B.connectionStatus.classList.remove("is-online"),B.connectionStatus.innerHTML="<i></i> Reconnecting to the table…",(Xt==null?void 0:Xt.readyState)===EventSource.CLOSED&&(Xt=null,window.clearTimeout(Is),Is=window.setTimeout(()=>{P.joined&&ra()},4e3))}}catch{window.clearTimeout(Is),Is=window.setTimeout(()=>{P.joined&&ra()},5e3)}}let _u=null,vu=0;function qv(){_u==null&&(_u=window.setInterval(()=>{document.hidden||(vu+=1,(Xt==null?void 0:Xt.readyState)===EventSource.OPEN&&vu%3!==0)||js()},3e3))}function Rl(){P.joined&&((!Xt||Xt.readyState===EventSource.CLOSED)&&ra(),Kr>0&&Date.now()-Kr>1200&&fs>0&&P.match&&dd(P.match),Kr=0,js())}document.addEventListener("visibilitychange",()=>{document.hidden?Kr=Date.now():Rl()});window.addEventListener("focus",Rl);window.addEventListener("pageshow",Rl);async function js(){if(!(!P.joined||P.token==="")){if(P.syncInFlight){P.syncQueued=!0;return}P.syncInFlight=!0;try{const i=await Ln(`/api/matches/${encodeURIComponent(Lt)}`);ai(i)}catch(i){if(/invalid player session|missing player session/i.test(String(i.message))){P.joined=!1,P.token="",ga({silent:!0});return}}finally{P.syncInFlight=!1,P.syncQueued&&(P.syncQueued=!1,js())}}}let Pl=!1;function Qs(i,e=""){Pl=i,B.quickDuelBtn.disabled=i,B.privateDuelBtn.disabled=i,B.modeGate.classList.toggle("is-busy",i),B.modeStatus.textContent=e}function $v(i=""){B.modeGate.hidden=!1,Qs(!1,i)}function ld(){B.modeGate.hidden=!0}async function Yv(){if(!Pl){ot.unlock(),Qs(!0,"Looking for a wandering mage…");try{const i=await Ln("/api/quick-match",{method:"POST",auth:!1,body:JSON.stringify({userId:In.userId,displayName:In.displayName||"Wanderer"})});if(!i.roomId)throw new Error("The dungeon did not return a table.");Al(i.roomId),ld(),od(i),i.paired&&At("A rival has taken the open seat. The duel begins!")}catch(i){Qs(!1,i.message||"The dungeon could not open a table. Try again."),At(i.message||"Unable to find an open table.")}}}async function Kv(){if(Pl)return;ot.unlock(),Qs(!0,"Opening a private table…"),Al(Uv());const i=await ga();i.ok?ld():Qs(!1,i.error||"The table could not be opened. Try again.")}function ai(i,{initial:e=!1}={}){var l,c,u;const t=P.match;P.match=i,!e&&(t==null?void 0:t.status)==="lobby"&&i.status==="in_progress"&&i.isQuickMatch===!0&&At("A wandering mage has taken the open seat. The duel begins!");const n=Di(i),s=i.status==="lobby",r=i.status==="in_progress"||i.status==="finished",a=P.localSeatNumber??((l=i.seats[0])==null?void 0:l.seatNumber)??null;le&&(le.syncRoster(i,a),le.setMode(s?"lobby":"game"),Wv(i)),ti.classList.toggle("is-playing",r),ti.dataset.phase=i.status,B.lobby.hidden=r,B.gameUi.hidden=!r;const o=i.status==="finished"?yn(i,(c=i.game)==null?void 0:c.winnerSeatNumber):null;B.topbarTableLabel.textContent=s?"AWAITING THE PARTY":i.status==="finished"?o!=null&&P.victoryShown?`WINNER · ${o.displayName}`:"THE DUST SETTLES":`TURN ${((u=i.game)==null?void 0:u.turnNumber)??1}`,B.roomCode.textContent=Lt,s?(le&&le.clearCenterCard(),hd(),er(i,n),P.lastDefenseKey="",P.victoryShown=!1,Il(i),B.victoryModal.hidden=!0):(n!=null&&n.hand?P.localHand=n.hand.map(pn):P.localHand=[],le&&le.setHand(P.localHand),jv(i,n,{initial:e})),B.victoryModal.hidden=!(i.status==="finished"&&P.victoryShown)}function er(i,e){const t=(e==null?void 0:e.isHost)===!0,n=[...i.seats].sort((f,g)=>f.seatNumber-g.seatNumber);document.activeElement!==B.nameInput&&(B.nameInput.value=In.displayName);const s=n.map(f=>{const g=f.seatNumber===P.localSeatNumber,_=f.controllerType==="bot",m=_?"Dungeon familiar":f.isHost?"Table host":f.connected?"Wandering mage":"Lost in the dark",p=g?"You":_?"Familiar":f.isHost?"Host":"Guest";return`
      <div class="seat-tile ${g?"seat-tile--you":""} ${_?"seat-tile--bot":""}">
        ${Hv(f.displayName,g?null:f.avatarUrl,"seat-avatar",{bot:_&&!g})}
        <div class="seat-copy">
          <span class="seat-name">${yt(f.displayName)}</span>
          <span class="seat-meta">${yt(m)}</span>
        </div>
        <span class="seat-badge">${p}</span>
      </div>
    `}).join(""),r=Math.max(0,Math.min(3,i.maxSeats-n.length)),a=Array.from({length:r},()=>`
    <div class="seat-tile seat-tile--empty">
      <span class="seat-avatar">?</span>
      <div class="seat-copy">
        <span class="seat-name">Open seat</span>
        <span class="seat-meta">A rival or a familiar</span>
      </div>
    </div>
  `).join("");B.lobbySeats.innerHTML=s+a;const o=P.botSummonQueue,l=Math.max(0,i.maxSeats-n.length-o);B.addBotBtn.disabled=!(t&&l>0),B.addBotBtn.classList.toggle("is-summoning",o>0),B.addBotBtn.setAttribute("aria-busy",String(o>0)),B.addBotLabel&&(B.addBotLabel.textContent=o>0?`Summoning${o>1?` ×${o}`:"…"}`:l===0?"Table full":"Summon a Bot");const c=t&&n.length>=2&&o===0,u=i.isQuickMatch===!0;B.startBtn.disabled=!c,t?o>0?B.startBtnLabel.textContent="Summoning familiars…":n.length<2?B.startBtnLabel.textContent=u?"Waiting for a rival":"Need a second mage":B.startBtnLabel.textContent="Enter the Dungeon":B.startBtnLabel.textContent="Waiting for the host";let h;!e&&i.status!=="lobby"?h="You are watching this duel from the gallery.":t?o>0?h=`Summoning ${o} more familiar${o>1?"s":""}…`:u&&n.length<2?h="You're at a public Quick Duel table. The duel begins automatically when another wandering mage takes the open seat — or summon a familiar to play now.":n.length<2?h="At least two seats are needed. Summon a familiar to begin.":h=`${n.length} of ${i.maxSeats} seats claimed. The cards are getting impatient.`:u?h="You're seated at a public Quick Duel table. The duel begins automatically.":h="The host will open the table. You can share the invitation while you wait.",B.lobbyHint.textContent=h;const d=[...Lv.map(([f,g])=>[f,g,!0]),...Nv.map(([f,g])=>[f,g,!1])];B.expansionList.innerHTML=d.map(([f,g,_])=>{var p;const m=((p=i.enabledExpansions)==null?void 0:p[f])===!0;return`
      <button type="button" class="expansion-toggle ${m?"is-on":""}" data-expansion="${f}" ${_&&t?"":"disabled"} aria-pressed="${m}">
        <span>${yt(g)}</span>
        <span class="toggle-track" aria-hidden="true"></span>
      </button>
    `}).join("")}function Zv(i,e){var s,r,a;const t=(s=e.game)==null?void 0:s.pendingAction,n=Math.max(1,((a=(r=t==null?void 0:t.card)==null?void 0:r.defenseBand)==null?void 0:a.annulationCardsRequired)??1);return i==="annulation"?`${n>1?"Cancel":"Annul."}${n>1?` ×${n}`:""}`:i==="resistance_accrue"?"Res. Accrue":i==="ordre-demmerlaus"?"Ordre d'Emmerlaus":i==="mirror"?"Mirror":i==="resist"?"Resist":Bv(String(i))}function Jv(i,e){var l,c,u;const t=(l=i.game)==null?void 0:l.pendingAction,n=t==null?void 0:t.responders.find(h=>h.seatNumber===P.localSeatNumber),s=(c=i.game)==null?void 0:c.forcedFollowUp,r=(u=i.game)==null?void 0:u.pendingOrdreInterrupt,a=!!(i.status==="in_progress"&&e&&t&&(n==null?void 0:n.state)==="pending"&&r==null),o=new Set;if(a)for(const h of e.hand??[])Td(i,P.localSeatNumber,h)&&o.add(h.instanceId);return{pending:a,ids:o,pendingAction:t,localResponder:n,forced:s,pendingOrder:r}}function jv(i,e,{initial:t=!1}={}){const n=i.game,s=Jv(i,e);P.responseActive=s.pending,P.responseCardIds=s.ids;const r=(n==null?void 0:n.currentTurnSeatNumber)??null;if(le&&(le.setTurnSeat(r),!P.targetingMode&&!P.dragging&&le.setTargetedSeat(null),le.setHandInteraction({responseActive:P.responseActive,responseCardIds:P.responseCardIds,selectedId:P.targetingMode?P.selectedCardId:"",hoveredId:P.hoveredCardId})),e){B.localName.textContent=e.displayName,B.localHp.textContent=String(Math.max(0,e.hp)),B.localPower.textContent=String(e.powerLevel??1);const a=Math.max(0,Math.min(1,e.hp/Math.max(50,e.hp)));B.localHpBar.style.width=`${Math.round(a*100)}%`,B.localHpBar.parentElement.classList.toggle("is-low",a<=.5&&a>.3),B.localHpBar.parentElement.classList.toggle("is-critical",a<=.3),B.localPortrait.innerHTML=e.avatarUrl?`<img src="${yt(e.avatarUrl)}" alt="" />`:yt(Cl(e.displayName))}else B.localName.textContent="Spectating",B.localHp.textContent="—",B.localPower.textContent="—",B.localHpBar.style.width="0%",B.localPortrait.textContent="?";Qv(i),tx(i,e,s),ax(i),nx(),cd(i,e),ox(e),fx(i,{initial:t}),i.status==="finished"?Px():Hs=!1}function Qv(i){var n,s;const e=i.seats.filter(r=>r.seatNumber!==P.localSeatNumber).sort((r,a)=>r.seatNumber-a.seatNumber),t=new Set(e.map(r=>String(r.seatNumber)));for(const[r,a]of Us)t.has(r)||(a.remove(),Us.delete(r));for(const r of e){const a=String(r.seatNumber);let o=Us.get(a);o||(o=document.createElement("div"),o.className="enemy-tag",o.innerHTML=`
        <span class="enemy-avatar"></span>
        <span class="enemy-copy">
          <span class="enemy-name-row"><span data-name></span><span class="enemy-power">✦ <span data-power></span></span></span>
          <span class="enemy-hp-row"><span class="enemy-hp-bar"><i></i></span><span class="enemy-hp-value"></span></span>
        </span>
        <span class="enemy-hand-count"></span>
      `,B.enemyTags.appendChild(o),Us.set(a,o)),o.classList.toggle("enemy-tag--bot",r.controllerType==="bot"),o.classList.toggle("is-turn",((n=i.game)==null?void 0:n.currentTurnSeatNumber)===r.seatNumber),o.classList.toggle("is-target",P.targetingMode&&P.hoveredTargetSeat===r.seatNumber);const l=o.querySelector(".enemy-avatar"),c=r.controllerType==="bot";l.classList.toggle("enemy-avatar--familiar",c);const u=c?"familiar":r.avatarUrl?`url:${r.avatarUrl}`:`initials:${r.displayName}`;l.dataset.key!==u&&(l.innerHTML=c?'<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#emblem-familiar" /></svg>':r.avatarUrl?`<img src="${yt(r.avatarUrl)}" alt="" />`:yt(Cl(r.displayName)),l.dataset.key=u),o.querySelector("[data-name]").textContent=r.displayName,o.querySelector("[data-power]").textContent=String(r.powerLevel??1);const h=Math.max(0,r.hp),d=Math.max(0,Math.min(1,h/Math.max(50,r.hp))),f=o.querySelector(".enemy-hp-bar");f.querySelector("i").style.width=`${Math.round(d*100)}%`,f.classList.toggle("is-low",d<=.5&&d>.3),f.classList.toggle("is-critical",d<=.3),o.querySelector(".enemy-hp-value").textContent=`${h} HP`,o.querySelector(".enemy-hand-count").textContent=String(r.handCount??((s=r.hand)==null?void 0:s.length)??0)}}function ex(){if(!le||P.match==null||P.match.status==="lobby")return;const i=window.innerWidth,e=i<=700,t=[...Us.entries()];if(e){const c=B.turnBanner&&!B.turnBanner.hidden?B.turnBanner.getBoundingClientRect():null,u=c&&c.height>0?Math.max(112,Math.ceil(c.bottom+8)):122;B.enemyTags.style.top=`${u}px`;for(const[,h]of t)h.style.left="",h.style.top="",h.style.opacity="1";return}B.enemyTags.style.top="";const n=B.turnBanner&&!B.turnBanner.hidden?B.turnBanner.getBoundingClientRect():null,s=B.chronicle?B.chronicle.getBoundingClientRect():null,r=s!=null&&s.width>0&&!B.chronicle.classList.contains("is-collapsed"),a=[];n!=null&&n.width>0&&n.height>0&&a.push({left:n.left-6,right:n.right+6,top:n.top-6,bottom:n.bottom+6});const o=12,l=6;for(const[c,u]of t){const h=Number(c),d=le.projectSeat(h,3.02);if(!d||!d.visible){u.style.opacity="0";continue}const f=u.offsetWidth||236,g=u.offsetHeight||59,_=f/2,m=r&&s?Math.max(o+f,s.left-14):i-o,p=Math.min(m-_,Math.max(o+_,d.x)),x=p-_;let w=Math.max(o,d.y-12);for(let S=0;S<t.length+2;S+=1){const E=a.find(b=>x<b.right+l&&x+f>b.left-l&&w<b.bottom+l&&w+g>b.top-l);if(!E)break;w=E.bottom+l}a.push({left:x,right:x+f,top:w,bottom:w+g}),u.style.opacity="1",u.style.left=`${p}px`,u.style.top=`${w}px`}}function mi(i,e,t,n="",s=[],r=null){B.turnBanner.hidden=!1,B.turnBanner.className=`turn-banner ${i?`turn-banner--${i}`:""}`,B.turnBanner.innerHTML=`
    <span class="turn-banner__sigil" aria-hidden="true"></span>
    <span class="turn-banner__eyebrow">${yt(e)}</span>
    <strong class="turn-banner__primary">${yt(t)}</strong>
    ${n?`<span class="turn-banner__hint">${yt(n)}</span>`:""}
    ${s.length>0?`<span class="turn-banner__chips">${s.map(a=>`<span class="turn-banner__chip">${yt(a)}</span>`).join("")}</span>`:""}
    ${r?`<button type="button" class="turn-banner__action" data-banner-action="${yt(r.action)}">${yt(r.label)}</button>`:""}
  `}function tx(i,e,t){var a,o;if(i.status!=="in_progress"||!e){i.status==="in_progress"&&!e?mi("waiting","SPECTATING","The duel is underway.","",[],{label:"Find a new duel",action:"new-duel"}):B.turnBanner.hidden=!0;return}const n=i.game,s=t.pendingAction,r=yn(i,n==null?void 0:n.currentTurnSeatNumber);if(t.pending&&s){const l=sa(i,s.actorSeatNumber),c=[...new Set((n.pendingResponseOptions??[]).map(_=>_.choice))],u=c.filter(_=>_!=="pass").map(_=>Zv(_,i)),h=Math.max(1,((a=s.card.defenseBand)==null?void 0:a.annulationCardsRequired)??1),d=Ed(i),f=P.responseCardIds.size===0?d?"No counter card is in your hand — pass to face the spell.":"No counter card is available.":c.includes("annulation")&&h>1?"Use the matching number of Cancellations, or pass.":"Drag a glowing card onto the table, or pass.",g=Sn(s.card.name,"en");mi("defense","DEFENSE WARD",`${l} casts ${g}`,f,u,d?{label:"Pass",action:"pass-defense"}:null);return}if(((o=n==null?void 0:n.forcedFollowUp)==null?void 0:o.actorSeatNumber)===P.localSeatNumber){const l=n.forcedFollowUp;mi("defense","RIPOSTE REQUIRED",`${Sn(l.sourceCardName,"en")} demands a reply.`,l.allowedCategories.join(" / "),[],l.consumeMode===!0?null:{label:"Pass riposte",action:"pass-forced"});return}if(s){const l=(s.responders??[]).filter(c=>c.state==="pending").map(c=>sa(i,c.seatNumber));l.length>0?mi("waiting","DEFENSE WARD",`Waiting for ${l.join(" and ")}.`,Sn(s.card.name,"en")):mi("waiting","RESOLVING",Sn(s.card.name,"en"),"The dungeon holds its breath.");return}if((r==null?void 0:r.seatNumber)===P.localSeatNumber){const l=P.hintDismissed?"":"Drag a card to the table or an enemy mage.";mi("your-turn","YOUR TURN","Choose a card, mage.",l)}else r?r.controllerType==="bot"?mi("waiting","WAITING",`${r.displayName} is weaving a spell…`):mi("waiting","WAITING",`${r.displayName}'s turn.`):B.turnBanner.hidden=!0}function nx(i,e,t){B.responseActions.hidden=!0}function Jo(){P.specialKey="",P.specialPickedIds=[],B.specialModal.hidden=!0,B.specialOptions.innerHTML=""}async function Bt(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Lt)}${i}`,{method:"POST",body:JSON.stringify(e)});Jo(),ai(t)}catch(t){At(t.message||"The table refused that answer."),ot.cancel()}finally{P.actionBusy=!1}}}function Mn(i,e,t,n,s={}){if(P.specialKey!==i){P.specialKey=i,s.preservePicked||(P.specialPickedIds=[]),B.specialModal.hidden=!1,B.specialTitle.textContent=e,B.specialBody.textContent=t,B.specialOptions.innerHTML="";for(const r of n){const a=document.createElement("button");if(a.type="button",a.className=`btn-${r.variant==="primary"?"primary":"ghost"}${r.objectClass?` ${r.objectClass}`:""}`,a.disabled=!!r.disabled,r.imageUrl){const l=document.createElement("img");l.src=r.imageUrl,l.alt="",a.appendChild(l)}const o=document.createElement("span");o.textContent=r.label,a.appendChild(o),a.addEventListener("click",r.onClick),B.specialOptions.appendChild(a)}if(s.range){const{min:r,max:a,value:o,label:l}=s.range,c=document.createElement("div");c.className="special-range";const u=document.createElement("input");u.type="range",u.min=String(r),u.max=String(a),u.value=String(o),u.id="specialRange";const h=document.createElement("output");h.textContent=l(o),u.addEventListener("input",()=>{h.textContent=l(Number(u.value))}),c.append(u,h),B.specialOptions.prepend(c)}}}function cd(i,e){var d,f,g,_;const t=i.game;if(i.status!=="in_progress"||!e||!t){Jo();return}const n=t.pendingOrdreInterrupt;if(n!=null&&n.hidden!==!0){const m=n.actorSeatNumber!=null?sa(i,n.actorSeatNumber):"A mage",p=n.cardName?Sn(n.cardName,"en"):"a spell";Mn(`ordre:${n.cardName??""}:${n.actorSeatNumber??""}:${n.hidden}`,"Ordre d'Emmerlaus",`${m} is weaving ${p}. The supreme order can interrupt it before it lands.`,[{label:"Interrupt the spell",variant:"primary",onClick:()=>void Bt("/ordre-interrupt",{choice:"cancel"})},{label:"Let it resolve",onClick:()=>void Bt("/ordre-interrupt",{choice:"pass"})}]);return}const s=t.pendingHandInspection;if((s==null?void 0:s.viewerSeatNumber)===P.localSeatNumber){const m=yn(i,s.targetSeatNumber),p=((m==null?void 0:m.hand)??[]).map(x=>pn(x).name);Mn(`inspect:${s.targetSeatNumber}:${s.cardName}`,`${(m==null?void 0:m.displayName)??"Their"} hand`,p.length>0?p.join(" · "):"Their hand is empty.",[{label:"Close the window",variant:"primary",onClick:()=>void Bt("/hand-inspection/ack",{})}]);return}const r=t.pendingPublicHandReveal;if(r&&(r.requiredReadySeatNumbers??[]).includes(P.localSeatNumber)&&!(r.readySeatNumbers??[]).includes(P.localSeatNumber)){const m=(r.targetSeatNumbers??[]).map(p=>{const x=yn(i,p),w=((x==null?void 0:x.hand)??[]).map(S=>pn(S).name);return`${(x==null?void 0:x.displayName)??`Seat ${p}`}: ${w.join(", ")||"no cards"}`}).join(`
`);Mn(`reveal:${r.cardName}:${(r.readySeatNumbers??[]).join(",")}`,Sn(r.cardName,"en"),m||"The hands are laid bare before the table.",[{label:"Ready",variant:"primary",onClick:()=>void Bt("/public-hand-reveal/ack",{})}]);return}const a=t.pendingObjectChoice;if((a==null?void 0:a.chooserSeatNumber)===P.localSeatNumber){const m=yn(i,a.ownerSeatNumber),p=(m==null?void 0:m.displayName)??"your rival",x=Sn(a.cardName,"en");if(a.mode==="choice_swap_hand_or_objects"){Mn(`swap:${a.cardName}:${a.ownerSeatNumber}`,"Choose a swap",`You can swap your hand with ${p}, or swap your equipped objects.`,[{label:"Swap hands",variant:"primary",onClick:()=>void Bt("/select-object",{objectInstanceId:"__option_hand"})},{label:"Swap objects",onClick:()=>void Bt("/select-object",{objectInstanceId:"__option_objects"})}]);return}if(a.mode==="choice_hp_or_object"||a.mode==="choice_hp_or_redraw"){const S=a.mode==="choice_hp_or_redraw";Mn(`${a.mode}:${a.cardName}:${a.ownerSeatNumber}`,`Choose a loss · ${x}`,S?"Lose 25 HP, or discard your hand and draw a fresh one.":"Lose 25 HP, or allow your rival to take one of your objects.",[{label:"Lose 25 HP",variant:"primary",onClick:()=>void Bt("/select-object",{objectInstanceId:S?"__decision_hp":"__choix_hp"})},{label:S?"Discard and redraw":"Lose an object",onClick:()=>void Bt("/select-object",{objectInstanceId:S?"__decision_redraw":"__choix_object"})}]);return}if(a.mode==="mass_attack_staff_turn"){const S=((d=a.objectOptions)==null?void 0:d.find(A=>A.zone==="object"))??((f=a.objectOptions)==null?void 0:f[0]),E=(a.objectOptions??[]).filter(A=>A!==S),b=[];if(S){const A=pn(S);b.push({label:`Fire ${A.name}`,imageUrl:A.imageUrl,variant:"primary",objectClass:"object-option",disabled:S.canPlay===!1,onClick:()=>void Bt("/select-object",{objectInstanceId:S.instanceId})})}for(const A of E){const v=pn(A);b.push({label:`Load ${v.name}`,imageUrl:v.imageUrl,objectClass:"object-option",onClick:()=>void Bt("/select-object",{objectInstanceId:A.instanceId})})}Mn(`staff:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(A=>`${A.instanceId}:${A.canPlay}`).join(",")}`,x,a.prompt||"Fire the staff now, or load a compatible card onto it.",b);return}const w={remove:"Choose an object to destroy",steal:"Choose an object to steal",discard_ring:"Choose a ring to discard",consume_power_ring:"Choose a power ring to consume"};Mn(`object:${a.mode}:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(S=>S.instanceId).join(",")}`,w[a.mode]??"Choose an object",a.prompt||`Select an object belonging to ${(m==null?void 0:m.displayName)??"your rival"}.`,(a.objectOptions??[]).map(S=>{const E=pn(S);return{label:E.name,imageUrl:E.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Bt("/select-object",{objectInstanceId:S.instanceId})}}));return}const o=t.pendingBoardResetKeep;if((o==null?void 0:o.chooserSeatNumber)===P.localSeatNumber){Mn(`keep:${o.cardName}:${(o.cardOptions??[]).map(m=>m.instanceId).join(",")}`,Sn(o.cardName,"en"),`The board is swept clean. Choose ${o.keepCardCount>1?`${o.keepCardCount} cards`:"a card"} to keep in your hand.`,(o.cardOptions??[]).map(m=>{const p=pn(m);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Bt("/board-reset/keep",{cardInstanceId:m.instanceId})}}));return}const l=t.pendingPickpocket;if((l==null?void 0:l.chooserSeatNumber)===P.localSeatNumber){const m=yn(i,l.targetSeatNumber);Mn(`pickpocket:${l.cardName}:${(l.cardOptions??[]).map(p=>p.instanceId).join(",")}:${P.specialPickedIds.join(",")}`,Sn(l.cardName,"en"),`Choose ${l.takeCardCount} card${l.takeCardCount===1?"":"s"} from ${(m==null?void 0:m.displayName)??"your rival"}.`,[...(l.cardOptions??[]).map(p=>{const x=pn(p),w=P.specialPickedIds.includes(p.instanceId);return{label:x.name,imageUrl:x.imageUrl,variant:w?"primary":"ghost",objectClass:"object-option",onClick:()=>{w?P.specialPickedIds=P.specialPickedIds.filter(S=>S!==p.instanceId):P.specialPickedIds.length<l.takeCardCount&&(P.specialPickedIds=[...P.specialPickedIds,p.instanceId]),P.specialKey="",cd(P.match,Di())}}}),{label:`Take ${P.specialPickedIds.length}/${l.takeCardCount}`,variant:"primary",disabled:P.specialPickedIds.length!==l.takeCardCount,onClick:()=>void Bt("/pickpocket",{takeCardInstanceIds:P.specialPickedIds})}],{preservePicked:!0});return}const c=t.pendingSacrificeChoice;if((c==null?void 0:c.actorSeatNumber)===P.localSeatNumber){Mn(`sacrifice:${c.cardName}:${c.maxAmount}`,Sn(c.cardName,"en"),`Choose how many life points to offer — up to ${c.maxAmount}.`,[{label:"Offer life",variant:"primary",onClick:()=>{var m;return void Bt("/sacrifice-choice",{amount:Number(((m=document.getElementById("specialRange"))==null?void 0:m.value)??0)})}}],{range:{min:0,max:c.maxAmount,value:Math.min(5,c.maxAmount),label:m=>`${m} HP`}});return}const u=t.pendingSorcellerieSacrificeChoice;if((u==null?void 0:u.actorSeatNumber)===P.localSeatNumber){Mn(`sorcellerie:${u.cardName}:${((g=u.duplicateCard)==null?void 0:g.instanceId)??""}`,Sn(u.cardName,"en"),`The witchcraft asks for a duplicate card${u.duplicateCard?`: ${pn(u.duplicateCard).name}`:""}.`,[{label:"Offer the duplicate",variant:"primary",onClick:()=>void Bt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!1})},{label:"Refuse the sacrifice",onClick:()=>void Bt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!0})}]);return}const h=t.pendingDeathSearch;if((h==null?void 0:h.chooserSeatNumber)===P.localSeatNumber){Mn(`death-search:${h.cardName}:${h.selectedCorpseSeatNumber??""}:${(h.cardOptions??[]).map(m=>m.instanceId).join(",")}`,Sn(h.cardName,"en"),((_=h.cardOptions)==null?void 0:_.length)>0?`Choose a card from the fallen (${h.keepCardCount}).`:"The fallen have nothing to offer. Ask another soul, or let the dead rest.",[...(h.corpseOptions??[]).filter(m=>h.selectedCorpseSeatNumber==null).map(m=>({label:`${m.displayName} · ${m.cardCount} cards`,onClick:()=>void Bt("/death-search",{corpseSeatNumber:m.seatNumber})})),...(h.cardOptions??[]).map(m=>{const p=pn(m);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Bt("/death-search",{keepCardInstanceIds:[m.instanceId]})}}),{label:"Let the dead rest",onClick:()=>void Bt("/death-search",{decline:!0})}]);return}Jo()}const xu=["#8c231c","#1f4f86","#2c6a3f","#6a3c8a","#96580f","#166b6e","#a12d5a","#59651d","#3b3f93","#8a3b16"];function ix(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgba(${n}, ${s}, ${r}, ${e})`}function sx(i){const e=new Map;return[...(i==null?void 0:i.seats)??[]].sort((n,s)=>n.seatNumber-s.seatNumber).forEach((n,s)=>{const r=xu[s%xu.length];e.set(n.seatNumber,{ink:r,soft:ix(r,.13)})}),e}function ud(i){var e;P.chronicleCollapsed=i,(e=B.chronicle)==null||e.classList.toggle("is-collapsed",i),B.chronicleToggle&&(B.chronicleToggle.setAttribute("aria-expanded",String(!i)),B.chronicleToggle.setAttribute("aria-label",i?"Expand chronicle":"Minimize chronicle"),B.chronicleToggle.title=i?"Expand chronicle":"Minimize chronicle",i||B.chronicleToggle.classList.remove("has-unread"))}function rx(){const i=!P.chronicleCollapsed;ud(i);try{window.localStorage.setItem(ad,i?"1":"0")}catch{}!i&&B.chronicleEntries&&requestAnimationFrame(()=>{B.chronicleEntries.scrollTop=B.chronicleEntries.scrollHeight})}function ax(i){var c,u,h,d;const e=wd(i,"en"),t=sx(i);B.turnCounter.textContent=`Turn ${((c=i.game)==null?void 0:c.turnNumber)??1}`;const n=[...(i==null?void 0:i.seats)??[]].sort((f,g)=>f.seatNumber-g.seatNumber);B.chronicleLegend.hidden=n.length===0,B.chronicleLegend.innerHTML=n.map(f=>{const g=t.get(f.seatNumber),_=f.seatNumber===P.localSeatNumber;return`<span class="chronicle-legend__item${_?" is-you":""}" style="--seat-color: ${g.ink}" title="${yt(f.displayName)}${_?" (you)":""}"><i aria-hidden="true"></i><span>${yt(f.displayName)}</span></span>`}).join("");const s=`${i.instanceId}:${((u=i.game)==null?void 0:u.startedAt)??""}:${e.length}:${((h=e.at(-1))==null?void 0:h.id)??""}:${n.map(f=>f.displayName).join(",")}`;if(s===P.chronicleSignature)return;const r=P.chronicleSignature!=="",a=B.chronicleEntries,o=a.scrollTop,l=a.scrollHeight<=a.clientHeight+4||a.scrollHeight-a.scrollTop-a.clientHeight<=36;if(P.chronicleSignature=s,P.chronicleCollapsed&&r&&((d=B.chronicleToggle)==null||d.classList.add("has-unread")),e.length===0){a.innerHTML='<p class="chronicle-empty">The cards are still deciding what to become.</p>',a.scrollTop=0;return}a.innerHTML=e.map((f,g)=>{const _=f.seatNumber!=null?t.get(f.seatNumber):null,m=["chronicle-entry"];g===e.length-1&&m.push("is-latest"),_&&m.push("has-seat");const p=_?` style="--seat-color: ${_.ink}; --seat-soft: ${_.soft};"`:"";return`<p class="${m.join(" ")}"${p} data-seat="${f.seatNumber??""}">${yt(f.content)}</p>`}).join(""),a.scrollTop=l?a.scrollHeight:o}function ox(i){var t,n,s,r,a;if(i==null)return;const e=new Set((i.hand??[]).map(o=>o.instanceId));if(P.hoveredCardId&&!e.has(P.hoveredCardId)&&(P.hoveredCardId=""),P.selectedCardId&&!e.has(P.selectedCardId)&&Ui(),P.inspectCardId&&B.inspectModal&&!B.inspectModal.hidden){const o=e.has(P.inspectCardId),l=(((t=P.match)==null?void 0:t.seats)??[]).some(u=>(u.objects??[]).some(h=>h.instanceId===P.inspectCardId)),c=((a=(r=(s=(n=P.match)==null?void 0:n.game)==null?void 0:s.lastPlayedCard)==null?void 0:r.card)==null?void 0:a.instanceId)===P.inspectCardId;!o&&!l&&!c&&Ui()}}function lx(i){const e=[];for(const t of i.eventLog??[])P.seenEventIds.has(t.id)||(P.seenEventIds.add(t.id),e.push(t));return e}function Il(i){var n;ni+=1,Js=Promise.resolve(),fs=0,Ri=0,Hs=!1,Su.hide();const e=i==null?void 0:i.game,t=(e==null?void 0:e.eventLog)??[];P.seenEventIds=new Set(t.map(s=>s.id)),P.presentedPlan=Rv((i==null?void 0:i.seats)??[],e==null?void 0:e.lastPlayedCard,t),P.lastDefenseKey=((n=e==null?void 0:e.pendingAction)==null?void 0:n.boxId)??""}function dd(i){Il(i),(i==null?void 0:i.status)==="finished"&&!P.victoryShown&&md(i)}function cx(i){const e=yv(i);return i.length>zr.maxBatchEvents||e>zr.maxBatchDice||fs>=zr.maxPendingBeats||Ri>0&&Ri+e>zr.maxPendingDice}async function ux(i,e=!1,t=null,n=ni){var c;const s=i.seatNumber==null?"The dungeon":i.seatNumber===P.localSeatNumber?"You":((c=yn(P.match,i.seatNumber))==null?void 0:c.displayName)??`Seat ${i.seatNumber}`,r=String(i.notation??"").toUpperCase(),a=e?du.fast:du.normal;let o=!1;const l=()=>{o||(o=!0,n===ni&&(t==="win"?ot.diceWin():t==="lose"&&ot.diceLose()))};ot.dice();try{await Su.roll(i.notation,{resolvedResult:{total:i.total,values:i.values},themeColor:Ad(i.seatNumber),placement:_x(),introText:s==="You"?`You roll ${r}…`:`${s} rolls ${r}…`,resultText:`${r} — total ${i.total}`,timeScale:a.timeScale,holdMs:a.holdMs,waitUntilHidden:!0,onResult:l})}finally{l()}}function dx(i){if(i.kind==="card"){const e=pn(px(i.card));le&&(le.showPlayedCard(e,i.actorSeatNumber),le.triggerCardEffect(e,i.actorSeatNumber,i.targetSeatNumbers??[])),ot.cast(mx(e)),P.hintDismissed=!0,B.turnHint.classList.add("is-hidden");return}if(i.kind==="hp"){i.delta<0?(le&&le.triggerDamage(i.seatNumber,Math.abs(i.delta)),Mu(i.seatNumber,`−${Math.abs(i.delta)}`,"damage"),ot.impact(),i.seatNumber===P.localSeatNumber&&gx()):i.delta>0&&(le&&le.triggerHeal(i.seatNumber,i.delta),Mu(i.seatNumber,`+${i.delta}`,"heal"),ot.heal());return}i.kind==="turn"&&i.seatNumber===P.localSeatNumber&&ot.select()}function hx(i,e=null){const t=ni,n=i.reduce((s,r)=>s+(r.kind==="dice"?1:0),0);fs+=1,Ri+=n,Js=Js.catch(()=>{}).then(async()=>{for(const s of i){if(t!==ni)return;if(s.kind==="dice"){const r=Ri>=2;try{await ux(s.roll,r,(e==null?void 0:e.get(s.roll.id))??null,t)}catch(a){console.warn("Dice playback unavailable:",a)}if(t!==ni)return;Ri=Math.max(0,Ri-1)}else dx(s)}}).catch(s=>console.warn("Presentation playback unavailable:",s)).finally(()=>{t===ni&&(fs=Math.max(0,fs-1))})}function fx(i,{initial:e=!1}={}){var a;const t=i.game;if(e||t==null){Il(i);return}if(P.responseActive){const o=((a=t.pendingAction)==null?void 0:a.boxId)??"";o!==P.lastDefenseKey&&(P.lastDefenseKey=o,ot.ward())}else P.lastDefenseKey="";const n=lx(t);if(document.hidden||cx(n)){dd(i);return}const{steps:s,plan:r}=Pv({freshEvents:n,seats:i.seats,lastPlayedCard:t.lastPlayedCard,plan:P.presentedPlan});if(P.presentedPlan=r,s.length>0){const o=Av(n,P.localSeatNumber,t.eventLog??[]);hx(s,o)}}function px(i){return{...i,zone:i.zone??"center"}}function mx(i){const e=`${(i==null?void 0:i.name)??""} ${(i==null?void 0:i.cardId)??""}`.toLowerCase();return/fire|flame|feu|inferno|burn|brul|dragon/.test(e)?"fire":/ice|frost|glace|gel|froid|cold|freeze/.test(e)?"ice":/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(e)?"dark":"arcane"}function Mu(i,e,t){if(!le)return;const n=le.projectSeat(i,1.7);if(!n||!n.visible)return;const s=document.createElement("div");s.className=`float-number ${t==="heal"?"is-heal":t==="mana"?"is-mana":""}`,s.textContent=e,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,B.floatLayer.appendChild(s),window.setTimeout(()=>s.remove(),1400)}function gx(){ti.classList.remove("is-hurt"),ti.offsetWidth,ti.classList.add("is-hurt"),window.clearTimeout(gu),gu=window.setTimeout(()=>ti.classList.remove("is-hurt"),720)}function _x(){const i=window.innerWidth,e=window.innerHeight,t=Math.max(280,Math.min(440,Math.round(i*.28),i-32)),n=Math.max(200,Math.min(270,Math.round(e*.27))),s=Math.round((i-t)/2),r=Math.round(Math.max(96,Math.min(e*.4-n/2+34,e-n-170)));return{left:s,top:r,width:t,height:n}}function vx(i,{ownerName:e="",tableKind:t=""}={}){if(P.inspectCardId=i.instanceId,B.inspectCardImage.src=i.imageUrl,B.inspectCardImage.alt=`${i.name} card`,B.inspectCategory.textContent=`${i.categoryLabel} · ${i.categoryCode}`,B.inspectName.textContent=i.name,B.inspectDescription.textContent=i.description,B.inspectDefense.innerHTML=xx(i),t==="object"){const n=e?`Active object of ${e}.`:"Active object.";B.inspectHint.textContent=`${n} Close this window to return to the table.`;return}if(t==="played"){const n=e?`Played by ${e}.`:"Card on the table.";B.inspectHint.textContent=`${n} Close this window to return to the table.`;return}B.inspectHint.textContent="In your hand. Close this window to return to the table — cards are played by dragging them from your hand."}function xx(i){var s,r,a;const e=i.defenseBand;if(!e)return"";const t=((s=e.resistance)==null?void 0:s.color)==="red"?"No resistance":`${Math.max(1,((r=e.resistance)==null?void 0:r.rollsRequired)??1)}× resistance`,n=[`<span class="defense-pill ${((a=e.resistance)==null?void 0:a.color)==="red"?"is-gold":""}">${yt(t)}</span>`];return e.resistanceAccrueAllowed&&n.push('<span class="defense-pill">Enhanced resistance</span>'),e.annulationAllowed&&n.push(`<span class="defense-pill">Cancel ×${Math.max(1,e.annulationCardsRequired)}</span>`),e.mirrorAllowed&&n.push('<span class="defense-pill">Mirror</span>'),n.join("")}function Mx(i){const e=B.inspectCardWrap;if(e.classList.remove("is-flying"),!i)return;const t=e.getBoundingClientRect();if(t.width<=0||t.height<=0)return;const n=i.width||140,s=i.height||(i.width?i.width*1.5:200),r=i.x+n/2,a=i.y+s/2,o=t.left+t.width/2,l=t.top+t.height/2,c=Math.min(.74,Math.max(.08,n/t.width));e.style.setProperty("--inspect-from-x",`${(r-o).toFixed(1)}px`),e.style.setProperty("--inspect-from-y",`${(a-l).toFixed(1)}px`),e.style.setProperty("--inspect-from-scale",c.toFixed(3)),e.style.setProperty("--inspect-from-rot",`${i.rotation??0}deg`),e.offsetWidth,e.classList.add("is-flying")}function Ll(i,e={}){if(!i)return;const t=e.origin??null;tr(),P.selectedCardId="",le&&le.setHandInteraction({selectedId:""}),vx(i,e),B.inspectModal.hidden=!1,Mx(t),ot.select()}function hd(){P.inspectCardId="",P.selectedCardId="",P.targetingMode=!1,P.hoveredTargetSeat=null,B.inspectModal.hidden=!0,B.inspectCardWrap.classList.remove("is-flying"),le&&(le.setHandInteraction({selectedId:"",hoveredId:P.hoveredCardId}),le.setTargetedSeat(null))}function Ui(){hd()}function tr(){let i=!1;P.hoveredCardId&&(P.hoveredCardId="",le&&le.setHandInteraction({hoveredId:""}),i=!0),P.hoveredTableCardId&&(P.hoveredTableCardId="",le&&le.setTableHover(""),i=!0),i&&(Et.style.cursor="default")}function Sx(){P.hoveredTableCardId&&(P.hoveredTableCardId="",le&&le.setTableHover(""))}function bx(){var i;return!le||((i=P.match)==null?void 0:i.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||It!=null||ln!=null||P.targetingMode||P.selectedCardId!==""||!B.inspectModal.hidden||!B.specialModal.hidden||!B.victoryModal.hidden||!B.modeGate.hidden||!B.lobby.hidden}function fd(){if(!Ci||bx())return P.hoveredCardId;const i=le.pickHandCard(Ci.x,Ci.y),e=(i==null?void 0:i.instanceId)??"";return e!==P.hoveredCardId&&(P.hoveredCardId=e,le.setHandInteraction({hoveredId:e}),Et.style.cursor!=="grabbing"&&(Et.style.cursor=e?"grab":"default"),e!==""&&ot.hover()),e}function yx(i,e=null){if(!(i!=null&&i.card))return;tr();const t=i.ownerSeatNumber!=null?yn(P.match,i.ownerSeatNumber):null;Ll(i.card,{ownerName:(t==null?void 0:t.displayName)??"",tableKind:i.source==="object"?"object":"played",origin:e})}const Tx=new Set(["expulsion-temporaire","la-ceinture-qui-disparait"]);function Ex(i){var t,n;const e=bu(i,(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.viergeReplayCard);return e==="single_opponent"||e==="single_player_or_object"||Tx.has(i.cardId)&&e!=="self"}function Nl(i,e=""){P.targetingMode=i,P.selectedCardId=e,B.inspectModal.hidden=!0,le&&le.setHandInteraction({selectedId:e}),P.hoveredTargetSeat=null,le&&le.setTargetedSeat(null),B.turnHint.textContent="Drag a card onto the table or an enemy to cast it",B.turnHint.classList.add("is-hidden")}async function kr(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Lt)}/play-card`,{method:"POST",body:JSON.stringify({cardInstanceId:i,...e})});Ui(),ai(t),P.hoveredCardId="",P.hintDismissed=!0,B.turnHint.classList.add("is-hidden"),le&&le.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(t){At(t.message||"The card resisted."),ot.cancel()}finally{P.actionBusy=!1}}}async function wx(i){var t,n,s,r,a;if(P.actionBusy)return;const e=Rd(i);if(e!=null){P.actionBusy=!0;try{const o={choice:e};if(e==="annulation"){const c=(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.pendingAction,u=Math.max(1,((r=(s=c==null?void 0:c.card)==null?void 0:s.defenseBand)==null?void 0:r.annulationCardsRequired)??1),h=(((a=Di())==null?void 0:a.hand)??[]).filter(d=>d.cardId==="annulation").length;o.annulationCount=Math.max(1,Math.min(u,h))}const l=await Ln(`/api/matches/${encodeURIComponent(Lt)}/respond`,{method:"POST",body:JSON.stringify(o)});ot.ward(),Ui(),ai(l),P.hoveredCardId="",le&&le.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(o){At(o.message||"That defense did not answer the spell."),ot.cancel()}finally{P.actionBusy=!1}}}async function io(i="defense"){if(!P.actionBusy){P.actionBusy=!0;try{const e=i==="forced"?await Ln(`/api/matches/${encodeURIComponent(Lt)}/forced-follow-up/pass`,{method:"POST",body:"{}"}):await Ln(`/api/matches/${encodeURIComponent(Lt)}/respond`,{method:"POST",body:JSON.stringify({choice:"pass"})});Ui(),ai(e)}catch(e){At(e.message||"Could not pass.")}finally{P.actionBusy=!1}}}async function Ax(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Lt)}/host/expansion`,{method:"POST",body:JSON.stringify({expansion:i,enabled:e})});ai(t)}catch(t){At(t.message||"Could not update that expansion.")}finally{P.actionBusy=!1}}}let Zr=!1;async function pd(){var i,e;if(!(Zr||P.botSummonQueue<=0)){Zr=!0;try{for(;P.botSummonQueue>0;){const t=P.match;if(!t||t.status!=="lobby"){P.botSummonQueue=0;break}if(t.seats.length>=t.maxSeats){P.botSummonQueue=0,At("Every seat at the table is already claimed.");break}P.botSummonQueue-=1;try{const n=await Ln(`/api/matches/${encodeURIComponent(Lt)}/host/add-bot`,{method:"POST",body:JSON.stringify({difficulty:"normal"})});ai(n),ot.shuffle()}catch(n){P.botSummonQueue=0,At(n.message||"The familiar refused the summons."),((i=P.match)==null?void 0:i.status)==="lobby"&&er(P.match,Di(P.match));break}}}finally{Zr=!1,P.botSummonQueue>0?pd():((e=P.match)==null?void 0:e.status)==="lobby"&&er(P.match,Di(P.match))}}}function Cx(){const i=P.match,e=Di(i);if(!i||i.status!=="lobby"||(e==null?void 0:e.isHost)!==!0)return;if(i.seats.length+P.botSummonQueue>=i.maxSeats){At("Every seat at the table is already claimed."),er(i,e);return}P.botSummonQueue=Math.min(P.botSummonQueue+1,i.maxSeats-i.seats.length),er(i,e),pd()}async function Rx(){if(!(P.actionBusy||Zr||P.botSummonQueue>0)){P.actionBusy=!0;try{const i=await Ln(`/api/matches/${encodeURIComponent(Lt)}/host/start`,{method:"POST",body:"{}"});ai(i),ot.unlock(),ot.shuffle(),ot.ward()}catch(i){At(i.message||"The table would not open.")}finally{P.actionBusy=!1}}}function Px(i){if(P.victoryShown||Hs)return;Hs=!0;const e=ni;Js=Js.catch(()=>{}).then(()=>{var t;e===ni&&(Hs=!1,((t=P.match)==null?void 0:t.status)==="finished"&&!P.victoryShown&&md(P.match))})}function md(i){var o,l;P.victoryShown=!0;const e=(o=i.game)==null?void 0:o.winnerSeatNumber,t=yn(i,e),n=P.localSeatNumber??((l=Di(i))==null?void 0:l.seatNumber)??null,s=t==null?"draw":n==null?"spectator":e===n?"win":"loss",r=(t==null?void 0:t.displayName)??"No one",a=B.victoryModal.querySelector(".victory-card .panel-eyebrow");if(B.victoryModal.dataset.outcome=s,a&&(a.textContent=s==="win"?"THE TABLE IS YOURS":s==="loss"?"THE TABLE IS LOST":"THE DUEL IS DECIDED"),B.victoryTitle.textContent=s==="win"?"Victory":s==="loss"?"Defeat":s==="spectator"?"The duel is decided":"A draw",t){const c=s==="win"?"wins the duel — you are the last mage standing.":s==="loss"?"wins the duel — the table is theirs.":"wins the duel and is the last mage standing.";B.victoryBody.innerHTML=`<span class="victory-winner">${yt(r)}</span>
<span class="victory-winner-line">${c}</span>`,B.topbarTableLabel.textContent=`WINNER · ${r}`}else B.victoryBody.innerHTML='<span class="victory-winner-line">No mage is left standing. The duel ends in a draw.</span>',B.topbarTableLabel.textContent="THE DUST SETTLES";B.victoryModal.hidden=!1,Nl(!1),s==="win"?ot.victory():ot.defeat(),window.setTimeout(()=>B.victoryAgainBtn.focus({preventScroll:!0}),60)}function Ix(){const i=n=>{no={x:n.clientX/window.innerWidth*2-1,y:-(n.clientY/window.innerHeight*2-1)}};Et.addEventListener("pointerdown",n=>{var r;if(n.button!==0&&n.pointerType!=="touch"||(ot.unlock(),((r=P.match)==null?void 0:r.status)!=="in_progress"||P.localSeatNumber==null))return;Ci=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY};const s=le.pickHandCard(n.clientX,n.clientY);if(s){n.preventDefault(),i(n),It={instanceId:s.instanceId,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:!1,discardOver:!1,tableOver:!1,targetSeat:null};try{Et.setPointerCapture(n.pointerId)}catch{}return}if(!P.targetingMode){const a=le.pickTableCard(n.clientX,n.clientY);if(a){n.preventDefault();const o=a.screenRect??{x:n.clientX-65,y:n.clientY-90,width:130,height:195};yx(a,o);return}}if(P.targetingMode){const a=le.pickOpponent(n.clientX,n.clientY);if(a!=null){const o=P.localHand.find(l=>l.instanceId===P.selectedCardId);o&&(Nl(!1),kr(o.instanceId,{mode:"active",targetSeatNumber:a}))}}if(!P.targetingMode&&le.getHandScrollInfo().scrollable&&le.isPointInHandZone(n.clientX,n.clientY)){n.preventDefault(),ln={pointerId:n.pointerId,startX:n.clientX,lastX:n.clientX,moved:!1};try{Et.setPointerCapture(n.pointerId)}catch{}Et.style.cursor="grabbing"}}),Et.addEventListener("pointermove",n=>{var a;if(((a=P.match)==null?void 0:a.status)!=="in_progress"||P.localSeatNumber==null)return;if(i(n),Ci=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY},ln){const o=n.clientX-ln.lastX;ln.lastX=n.clientX,!ln.moved&&Math.abs(n.clientX-ln.startX)>4&&(ln.moved=!0),ln.moved&&o!==0&&(n.cancelable&&n.preventDefault(),tr(),le.scrollHandByDragPixels(o),Et.style.cursor="grabbing");return}if(It){if(It.lastX=n.clientX,It.lastY=n.clientY,!It.moved&&Math.hypot(n.clientX-It.startX,n.clientY-It.startY)>8&&(It.moved=!0,P.dragging=!0,P.hoveredCardId="",B.inspectModal.hidden=!0,le&&le.setHandInteraction({draggingId:It.instanceId,dragNdc:no,hoveredId:""})),It.moved){const o=le.pickOpponent(n.clientX,n.clientY),l=B.discardZone.getBoundingClientRect(),c=n.clientX>=l.left&&n.clientX<=l.right&&n.clientY>=l.top&&n.clientY<=l.bottom,u=o==null&&le.isOverPlayArea(n.clientX,n.clientY);It.discardOver=c,It.tableOver=u,It.targetSeat=o,B.discardZone.classList.toggle("is-over",c),le&&(le.setHandInteraction({dragNdc:no}),le.setTargetedSeat(o)),B.turnHint.classList.remove("is-hidden"),B.turnHint.textContent=c?"Release to discard":o!=null?`Release to target ${sa(P.match,o)}`:u?"Release to play":"Drag to the table, an enemy, or the discard rune"}return}const s=fd();let r="";if(!s&&!P.targetingMode){const o=le.pickTableCard(n.clientX,n.clientY);r=(o==null?void 0:o.card.instanceId)??""}if(r!==P.hoveredTableCardId&&(P.hoveredTableCardId=r,le&&le.setTableHover(r)),P.targetingMode){const o=le.pickOpponent(n.clientX,n.clientY);P.hoveredTargetSeat=o,le&&le.setTargetedSeat(o)}Et.style.cursor=s?"grab":P.targetingMode?P.hoveredTargetSeat!=null?"crosshair":"default":r?"pointer":"default"});const e=n=>{var l,c,u,h;if(!It)return;const s=It;It=null,P.dragging=!1,B.discardZone.classList.remove("is-over");try{(l=Et.hasPointerCapture)!=null&&l.call(Et,s.pointerId)&&Et.releasePointerCapture(s.pointerId)}catch{}le&&(le.setHandInteraction({draggingId:"",dragNdc:null}),le.setTargetedSeat(null)),B.turnHint.textContent="Drag a card onto the table, an enemy, or the discard rune to cast it",P.targetingMode||B.turnHint.classList.toggle("is-hidden",P.hintDismissed);const r=P.localHand.find(d=>d.instanceId===s.instanceId);if(!s.moved){if(r){const d=((c=le==null?void 0:le.getHandCardScreenRect)==null?void 0:c.call(le,r.instanceId))??{x:s.startX-62,y:s.startY-88,width:124,height:186};Ll(r,{origin:d})}return}if(!r)return;if(P.responseActive){if(!P.responseCardIds.has(r.instanceId)){At("That card cannot answer this spell."),ot.cancel();return}const d=B.discardZone.getBoundingClientRect(),f=n.clientX>=d.left&&n.clientX<=d.right&&n.clientY>=d.top&&n.clientY<=d.bottom;s.tableOver||s.targetSeat!=null||f?wx(r):At("Drop a glowing defense card onto the central ward to answer the spell.");return}const a=B.discardZone.getBoundingClientRect();if(n.clientX>=a.left&&n.clientX<=a.right&&n.clientY>=a.top&&n.clientY<=a.bottom){if(!Cd(P.match,P.localSeatNumber)){At("You can only discard when it is your turn and no spell is resolving."),ot.cancel();return}ot.discard(),kr(r.instanceId,{mode:"inactive"});return}if(!r.canPlay){At(r.disabledReason||"That card cannot be played right now."),ot.cancel();return}if(s.targetSeat!=null){kr(r.instanceId,{mode:"active",targetSeatNumber:s.targetSeat});return}if(s.tableOver){const d=bu(r,(h=(u=P.match)==null?void 0:u.game)==null?void 0:h.viergeReplayCard);if(Ex(r)){At("This spell needs a target. Drop it onto an enemy mage."),ot.cancel();return}if(d==="target_object"){At(Dv),ot.cancel();return}kr(r.instanceId,{mode:"active",targetSeatNumber:d==="self_or_single_opponent"||d==="self"?P.localSeatNumber:void 0});return}At("Drop the card on the table, on an enemy, or on the discard rune.")},t=()=>{var s;if(!ln)return;const n=ln;ln=null;try{(s=Et.hasPointerCapture)!=null&&s.call(Et,n.pointerId)&&Et.releasePointerCapture(n.pointerId)}catch{}Et.style.cursor="default"};window.addEventListener("pointerup",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",n=>{It&&(It=null,P.dragging=!1,B.discardZone.classList.remove("is-over"),le&&(le.setHandInteraction({draggingId:"",dragNdc:null}),le.setTargetedSeat(null)),B.turnHint.textContent="Drag a card onto the table, an enemy, or the discard rune to cast it",P.targetingMode||B.turnHint.classList.toggle("is-hidden",P.hintDismissed))}),window.addEventListener("pointercancel",t),Et.addEventListener("pointerleave",()=>{It||ln||(Ci=null,tr(),Et.style.cursor="default")}),Et.addEventListener("wheel",n=>{var r;if(((r=P.match)==null?void 0:r.status)!=="in_progress"||P.dragging||It||ln||!B.inspectModal.hidden||!B.specialModal.hidden||!B.victoryModal.hidden)return;let s=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;s!==0&&(n.deltaMode===1?s*=32:n.deltaMode===2&&(s*=window.innerHeight),!(!le||!le.scrollHandByWheel(s))&&(n.preventDefault(),Ci={x:n.clientX,y:n.clientY},Sx()))},{passive:!1})}function Lx(){var e,t,n,s;B.addBotBtn.addEventListener("click",()=>void Cx()),B.startBtn.addEventListener("click",()=>void Rx()),B.quickDuelBtn.addEventListener("click",()=>void Yv()),B.privateDuelBtn.addEventListener("click",()=>void Kv()),(e=B.chronicleToggle)==null||e.addEventListener("click",()=>rx()),ud(P.chronicleCollapsed),(t=B.localObjectsRow)==null||t.addEventListener("click",r=>{const a=r.target.closest("[data-object-id]");if(!a)return;const o=P.localObjects.find(u=>u.instanceId===a.dataset.objectId);if(!o)return;const l=a.getBoundingClientRect(),c=yn(P.match,P.localSeatNumber);Ll(o,{ownerName:(c==null?void 0:c.displayName)??"",tableKind:"object",origin:{x:l.left,y:l.top,width:l.width,height:l.height}})});const i=r=>{le!=null&&le.stepHandScroll(r)&&tr()};(n=B.handPrevBtn)==null||n.addEventListener("click",()=>i(-1)),(s=B.handNextBtn)==null||s.addEventListener("click",()=>i(1)),document.querySelectorAll("[data-close-modal='inspect']").forEach(r=>{r.addEventListener("click",()=>Ui())}),B.passBtn.addEventListener("click",()=>void io("defense")),B.turnBanner.addEventListener("click",r=>{const a=r.target.closest("[data-banner-action]");if(a)if(a.dataset.bannerAction==="new-duel"){const o=new URL(window.location.href);o.searchParams.delete("room"),window.location.href=o.toString()}else a.dataset.bannerAction==="pass-forced"?io("forced"):io("defense")}),B.expansionList.addEventListener("click",r=>{const a=r.target.closest("[data-expansion]");if(!a||a.disabled)return;const o=a.dataset.expansion,l=!a.classList.contains("is-on");Ax(o,l)});for(const r of[B.copyInviteBtn,B.sideCopyInviteBtn])r==null||r.addEventListener("click",()=>void Vv());B.soundBtn.addEventListener("click",()=>{ot.unlock();const r=ot.toggle();B.soundBtn.setAttribute("aria-pressed",String(r)),B.soundLabel.textContent=r?"Sound on":"Sound off"}),B.nameInput.addEventListener("change",()=>{const r=B.nameInput.value.trim().slice(0,24)||"Wanderer";B.nameInput.value=r,r!==In.displayName&&(In.displayName=r,window.localStorage.setItem(Ko,JSON.stringify(In)),window.clearTimeout(mu),mu=window.setTimeout(()=>void ga({silent:!0}),120))}),B.nameInput.addEventListener("keydown",r=>{r.key==="Enter"&&B.nameInput.blur()}),B.victoryAgainBtn.addEventListener("click",()=>{const r=new URL(window.location.href);r.searchParams.delete("room"),window.location.href=r.toString()}),document.addEventListener("pointerdown",()=>void ot.unlock(),{passive:!0}),document.addEventListener("keydown",r=>{var a;if(r.key==="Escape"&&(B.inspectModal.hidden?P.targetingMode&&Nl(!1):Ui()),r.key==="ArrowLeft"||r.key==="ArrowRight"){if(((a=P.match)==null?void 0:a.status)!=="in_progress"||!B.inspectModal.hidden||!B.specialModal.hidden||r.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(r.target.tagName))return;le!=null&&le.stepHandScroll(r.key==="ArrowRight"?1:-1)&&r.preventDefault()}r.key.toLowerCase()==="m"&&B.soundBtn.click()}),window.addEventListener("beforeunload",()=>{Xt==null||Xt.close()})}function Nx(){var t;const i=B.handNav;if(!i)return;if(!(!le||((t=P.match)==null?void 0:t.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||!B.inspectModal.hidden||!B.specialModal.hidden)){const n=le.getHandScrollInfo();if(n.scrollable){const s=`${n.canPrev?1:0}:${n.canNext?1:0}`;(i.hidden||s!==to)&&(i.hidden=!1,to=s,B.handPrevBtn&&(B.handPrevBtn.disabled=!n.canPrev),B.handNextBtn&&(B.handNextBtn.disabled=!n.canNext));return}}i.hidden||(i.hidden=!0),to=""}function Dx(){const i=()=>{ex(),Nx(),requestAnimationFrame(i)};requestAnimationFrame(i)}async function Ux(){var i;Lx(),B.roomCode.textContent=Lt||"—",B.connectionStatus.innerHTML=Lt?"<i></i> Connecting to the table…":"<i></i> Choosing a table…";try{le=new _v(Et,{reducedMotion:((i=window.matchMedia)==null?void 0:i.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,onFirstFrame:()=>{ti.classList.remove("is-loading")}})}catch(e){console.error("WebGL boot failed",e),ti.classList.remove("is-loading"),B.webglFallback.hidden=!1;return}le.onHandFrame=fd,Ix(),Dx(),le.syncRoster({seats:[{seatNumber:1,controllerType:"human",userId:In.userId,displayName:In.displayName,handCount:0}]},1),le.setMode("lobby"),Lt?(Al(Lt),await ga()):$v()}Ux().catch(i=>{console.error("The dungeon failed to open",i),ti.classList.remove("is-loading"),B.webglFallback.hidden=!1;const e=B.webglFallback.querySelector("h2");e&&(e.textContent="The dungeon gate failed to open.")});

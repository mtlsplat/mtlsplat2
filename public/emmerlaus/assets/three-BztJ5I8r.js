import{d as uc,l as Bf,c as zf,a as kf,b as Hf,e as Gf,g as id,f as Vf,h as sd,i as Wf}from"./eventLog-CEcu3L6R.js";const Xf=84,qf=4,gu=16,Yf=.28,$f=60,_u=.32,Jf=.038,ji={bass:{seconds:1.6,t60:1.4,brightness:.2,pluckEdge:.22,cutoff:950,level:.19},lute:{seconds:2,t60:1.8,brightness:.34,pluckEdge:.16,cutoff:3600,level:.25},harp:{seconds:2.2,t60:2.4,brightness:.46,pluckEdge:.11,cutoff:5e3,level:.18}},Zf=.065,Kf=.16,jf=.09,Qf={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Hr=i=>{const e=/^([A-G])([#b]?)(\d)$/.exec(i);if(!e)return 440;const[,t,n,s]=e,r=n==="#"?1:n==="b"?-1:0;return 440*2**(((Number(s)+1)*12+Qf[t]+r-69)/12)},ep={Dm:["D2","A2","D3","F3","A3","D4","F4","A4"],C:["C2","G2","C3","E3","G3","C4","E4","G4"],G:["G2","D3","G3","B3","D4","G4","B4","D5"],F:["F2","C3","F3","A3","C4","F4","A4","C5"],Am:["A2","E3","A3","C4","E4","A4","C5","E5"],Bb:["Bb2","F3","Bb3","D4","F4","Bb4","D5","F5"]},tp={roll:[[0,0,.8],[2,2,.6],[4,4,.62],[6,5,.6],[8,6,.54],[10,5,.58],[12,4,.62],[14,3,.56]],lilt:[[0,0,.8],[2,3,.58],[4,4,.64],[6,6,.6],[8,5,.54],[10,4,.56],[12,2,.6]],sparse:[[0,0,.84],[4,4,.62],[8,5,.66],[12,4,.6]],cascade:[[0,2,.64],[1,3,.52],[2,4,.58],[3,5,.54],[4,6,.58],[6,5,.52],[8,4,.56],[10,3,.52],[12,2,.56],[14,4,.54]]},np={pulse:[[0,0,.72],[8,2,.52],[14,1,.42]],walk:[[0,0,.72],[6,2,.44],[8,0,.54],[14,1,.44]],half:[[0,0,.7],[8,2,.48]]},ip={gentle:[["dum",0,.76],["tek",4,.44],["tek",6,.28],["dum",8,.66],["tek",12,.44],["tek",14,.28]],lilting:[["dum",0,.78],["tek",2,.28],["tek",4,.44],["tek",6,.3],["dum",8,.7],["tek",10,.28],["tek",12,.44],["dum",14,.34]]},sp={soft:[[2,.3],[6,.26],[10,.3],[14,.26]],bright:[[2,.42],[4,.2],[6,.32],[10,.4],[12,.22],[14,.34]],roll:[[12,.26],[13,.34],[14,.42],[15,.3]]},rp={lute:[{tool:"lute",scale:1}],"lute+flute":[{tool:"lute",scale:1},{tool:"flute",scale:.52}],flute:[{tool:"flute",scale:1}],"flute+lute":[{tool:"flute",scale:1},{tool:"lute",scale:.62}],"flute+lute-low":[{tool:"flute",scale:1},{tool:"lute",scale:.72,octave:-1}]},vu=[{chord:"Dm",lead:"lute",harp:"sparse",bell:"A4",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",4,.86],[12,"B4",2,.72],[14,"A4",2,.68]]},{chord:"C",lead:"lute",harp:"sparse",mel:[[0,"G4",6,.82],[6,"E4",2,.66],[8,"G4",4,.76],[12,"A4",4,.78]]},{chord:"Dm",lead:"lute",harp:"roll",perc:"gentle",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.72],[10,"G4",2,.68],[12,"F4",4,.76]]},{chord:"G",lead:"lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.8],[6,"A4",2,.68],[8,"B4",4,.82],[12,"D5",4,.86]]},{chord:"Dm",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"C5",4,.86],[4,"A4",2,.72],[6,"G4",2,.68],[8,"A4",6,.82],[14,"F4",2,.66]]},{chord:"F",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",bell:"C5",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",4,.78],[12,"G4",4,.72]]},{chord:"C",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"soft",mel:[[0,"E4",4,.76],[4,"G4",4,.8],[8,"A4",2,.72],[10,"G4",2,.68],[12,"E4",4,.72]]},{chord:"Dm",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]},{chord:"Dm",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",bell:"D5",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",2,.84],[10,"D5",2,.86],[12,"C5",2,.78],[14,"A4",2,.7]]},{chord:"C",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.82],[6,"E4",2,.68],[8,"G4",4,.78],[12,"C5",4,.84]]},{chord:"F",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.74],[10,"G4",2,.68],[12,"F4",4,.78]]},{chord:"G",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",4,.8],[4,"A4",2,.7],[6,"B4",2,.74],[8,"D5",4,.86],[12,"B4",2,.74],[14,"A4",2,.7]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"A4",4,.84],[4,"C5",4,.86],[8,"B4",2,.74],[10,"A4",2,.72],[12,"F4",4,.78]]},{chord:"C",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"E4",4,.78],[4,"G4",4,.82],[8,"A4",2,.72],[10,"G4",2,.7],[12,"E4",4,.74]]},{chord:"G",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"bright",mel:[[0,"D5",6,.86],[6,"B4",2,.74],[8,"A4",4,.78],[12,"G4",4,.74]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"roll",mel:[[0,"A4",2,.78],[2,"G4",2,.7],[4,"F4",2,.74],[6,"E4",2,.68],[8,"D4",6,.78]]},{chord:"F",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"A4",mel:[[0,"C5",4,.84],[4,"A4",2,.7],[6,"C5",2,.74],[8,"D5",4,.86],[12,"C5",4,.8]]},{chord:"C",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",4,.78],[12,"A4",2,.7],[14,"C5",2,.76]]},{chord:"G",lead:"flute",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"D5",6,.84],[6,"C5",2,.72],[8,"B4",4,.8],[12,"G4",4,.74]]},{chord:"Am",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.7],[12,"E4",4,.76]]},{chord:"F",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",bell:"C5",mel:[[0,"F4",4,.8],[4,"A4",2,.7],[6,"C5",2,.76],[8,"A4",2,.74],[10,"C5",2,.78],[12,"D5",4,.86]]},{chord:"C",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"C5",4,.82],[4,"B4",2,.72],[6,"A4",2,.72],[8,"G4",6,.8],[14,"E4",2,.7]]},{chord:"G",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",2,.76],[2,"A4",2,.72],[4,"B4",4,.82],[8,"D5",4,.86],[12,"B4",2,.76],[14,"A4",2,.72]]},{chord:"Dm",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",4,.8]]},{chord:"Dm",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"D5",mel:[[0,"D5",4,.86],[4,"C5",2,.74],[6,"A4",2,.72],[8,"C5",4,.82],[12,"D5",4,.86]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",6,.8],[14,"A4",2,.7]]},{chord:"G",lead:"flute+lute-low",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"B4",4,.82],[4,"D5",4,.86],[8,"C5",2,.74],[10,"B4",2,.74],[12,"A4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"B4",2,.74],[8,"A4",4,.8],[12,"G4",2,.7],[14,"F4",2,.7]]},{chord:"Bb",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",bell:"Bb4",mel:[[0,"Bb4",6,.84],[6,"A4",2,.72],[8,"F4",4,.78],[12,"G4",2,.72],[14,"F4",2,.72]]},{chord:"F",lead:"flute+lute-low",harp:"roll",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"D5",2,.8],[8,"C5",4,.82],[12,"A4",4,.78]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.72],[12,"G4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]}];class ap{constructor(){this.context=null,this.enabled=!0,this.unlocked=!1,this.master=null,this.musicBus=null,this.sfxBus=null,this.reverb=null,this.noiseBuffer=null,this.whiteNoiseBuffer=null,this.scoreBuses=null,this.droneNodes=[],this.pluckBuffers=new Map,this.score=null,this.musicTimer=null,this.musicStep=0,this.musicNextTime=0,this.musicPaused=!0,this.visibilityListener=null,this.lastHoverAt=0}async unlock(){var t;if(this.unlocked){((t=this.context)==null?void 0:t.state)==="suspended"&&await this.context.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.context=new e,this._buildAudioGraph(),this.unlocked=!0,await this.context.resume().catch(()=>{}),this._startAmbient(),this._startMusic()}catch(n){console.warn("Dungeon audio unavailable",n)}}setEnabled(e){if(this.enabled=e,this.master&&this.context){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?1:0,t,.08)}e&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_buildAudioGraph(){const e=this.context;this.master=e.createGain(),this.master.gain.value=this.enabled?1:0;const t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=18,t.ratio.value=3,t.attack.value=.008,t.release.value=.24,this.master.connect(t),t.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=_u,this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.92,this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.8,2.6);const n=e.createGain();n.gain.value=.44,this.reverb.connect(n),n.connect(this.master),this.noiseBuffer=this._makeNoiseBuffer(3.2),this.whiteNoiseBuffer=this._makeWhiteNoiseBuffer(2.4),this.scoreBuses={bass:this._makeScoreBus(.12),lute:this._makeScoreBus(.24),harp:this._makeScoreBus(.34),flute:this._makeScoreBus(.42),drum:this._makeScoreBus(.1)}}_makeScoreBus(e){const t=this.context.createGain();if(t.gain.value=1,t.connect(this.musicBus),this.reverb){const n=this.context.createGain();n.gain.value=e,t.connect(n),n.connect(this.reverb)}return t}_makeImpulse(e,t){const n=this.context.sampleRate,s=Math.floor(n*e),r=this.context.createBuffer(2,s,n);for(let a=0;a<2;a+=1){const o=r.getChannelData(a);for(let l=0;l<s;l+=1){const c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,t)*(1-c*.55)}}return r}_makeNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o+=1){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[o]=a*3.2+l*.12}return s}_makeWhiteNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}_startAmbient(){if(!this.context||this.droneNodes.length>0)return;const e=this.context,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=190,s.Q.value=.65;const r=e.createGain();r.gain.value=.042;const a=e.createOscillator();a.frequency.value=.075;const o=e.createGain();o.gain.value=.017,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(this.musicBus),n.start(t),a.start(t),this.droneNodes.push(n,a),[[36.71,"sine",.06,.055],[73.42,"sine",.027,.07],[110,"triangle",.012,.12],[146.83,"sine",.0135,.16],[174.61,"sine",.0072,.19],[220,"sine",.0044,.23]].forEach(([c,u,d,h],f)=>{const m=e.createOscillator();m.type=u,m.frequency.value=c,m.detune.value=(f%2===0?-1:1)*(h*100);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=360+f*90,_.Q.value=.4;const g=e.createGain();g.gain.value=d;const p=e.createOscillator();p.frequency.value=.035+f*.013;const v=e.createGain();v.gain.value=d*.38,p.connect(v),v.connect(g.gain),m.connect(_),_.connect(g),g.connect(this.musicBus);const T=e.createGain();T.gain.value=.16,g.connect(T),T.connect(this.reverb),m.start(t),p.start(t),this.droneNodes.push(m,p)})}_buildScore(){const e=60/Xf/qf,t=vu.length*gu,n=Array.from({length:t},()=>[]),s=(r,a)=>n[r%t].push(a);return vu.forEach((r,a)=>{const o=a*gu,l=ep[r.chord];for(const[c,u,d,h]of r.mel){const f=d*e;for(const m of rp[r.lead]){const _=Hr(u)*2**(m.octave??0);m.tool==="flute"?s(o+c,{tool:"flute",frequency:_,velocity:h*m.scale,duration:f}):s(o+c,{tool:"pluck",instrument:"lute",frequency:_,velocity:h*m.scale,ring:Math.min(1.95,f+.9)})}}if(r.harp)for(const[c,u,d]of tp[r.harp])s(o+c,{tool:"pluck",instrument:"harp",frequency:Hr(l[u]),velocity:d,ring:1.45});if(r.bass)for(const[c,u,d]of np[r.bass])s(o+c,{tool:"pluck",instrument:"bass",frequency:Hr(l[u]),velocity:d,ring:.95});if(r.perc)for(const[c,u,d]of ip[r.perc])s(o+u,{tool:"drum",hit:c,velocity:d});if(r.jingle)for(const[c,u]of sp[r.jingle])s(o+c,{tool:"jingle",velocity:u});r.bell&&s(o,{tool:"bell",frequency:Hr(r.bell),gain:Jf,duration:4.4})}),{stepDuration:e,totalSteps:t,events:n}}_startMusic(){if(!this.context||this.musicTimer!=null||typeof window>"u")return;const e=this.context;this.score=this._buildScore();for(const t of this.score.events)for(const n of t)n.tool==="pluck"&&this._pluckBuffer(n.instrument,n.frequency);this.musicStep=0,this.musicNextTime=e.currentTime+.15,this.musicPaused=!1,this.visibilityListener=()=>this._handleVisibilityChange(),typeof document<"u"&&(document.addEventListener("visibilitychange",this.visibilityListener),document.hidden&&(this.musicBus.gain.value=1e-4)),this.musicTimer=window.setInterval(()=>this._tickMusic(),$f),this._tickMusic()}_handleVisibilityChange(){if(!this.context||!this.musicBus||typeof document>"u")return;const e=this.context.currentTime,t=document.hidden;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?1e-4:_u,e,.12),!t&&this.enabled&&this.context.state!=="running"&&this.context.state!=="closed"&&this.context.resume().catch(()=>{})}_tickMusic(){const e=this.context;if(!e||!this.score||this.musicTimer==null)return;const t=typeof document<"u"&&document.hidden;if(!this.enabled||t||e.state!=="running"){this.musicPaused=!0;return}const n=e.currentTime;if(this.musicPaused)this.musicPaused=!1,this.musicStep=0,this.musicNextTime=n+.12;else if(this.musicNextTime<n-.04){const r=Math.ceil((n-.04-this.musicNextTime)/this.score.stepDuration);this.musicStep+=r,this.musicNextTime+=r*this.score.stepDuration}const s=n+Yf;for(;this.musicNextTime<s;)this._scheduleMusicStep(this.musicStep%this.score.totalSteps,this.musicNextTime),this.musicStep+=1,this.musicNextTime+=this.score.stepDuration}_scheduleMusicStep(e,t){var s;const n=(s=this.score)==null?void 0:s.events[e];if(n)for(const r of n)this._scheduleMusicEvent(r,t)}_scheduleMusicEvent(e,t){switch(e.tool){case"pluck":this._playPluck(e,t);break;case"flute":this._playFlute(e,t);break;case"drum":this._playDrum(e.hit,t,e.velocity);break;case"jingle":this._playJingle(t,e.velocity);break;case"bell":this._bell(e.frequency,e.gain,e.duration,this.musicBus,.85,t);break}}_pluckBuffer(e,t){const n=`${e}:${t.toFixed(2)}`,s=this.pluckBuffers.get(n);if(s)return s;const r=this.context;if(!r)return null;const a=ji[e]??ji.lute,o=r.sampleRate,l=Math.max(128,Math.floor(o*a.seconds)),c=r.createBuffer(1,l,o),u=c.getChannelData(0),d=o/t,h=Math.max(1.5,d-.5),f=Math.floor(h),m=h-f,_=Math.max(2,Math.ceil(d)),g=new Float32Array(_);let p=Math.floor(t*100)*2654435761>>>0||1;const v=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296*2-1);let T=0,y=0,S=0;const M=Math.max(1,Math.floor(_*a.pluckEdge));for(let U=0;U<_;U+=1){T+=a.brightness*(v()-T);const H=T*(U<M?.32:1);g[U]=H,S+=H,y=Math.max(y,Math.abs(H))}S/=_;for(let U=0;U<_;U+=1)g[U]=(g[U]-S)*(y>1e-9?.9/y:0);const A=Math.pow(10,-3/(a.t60*t)),x=A*(1-m),E=A*m;let C=4;for(;C<f+4;)C<<=1;const I=new Float32Array(C),N=C-1;for(let U=0;U<l;U+=1){const H=U&N,$=I[H-f&N],V=I[H-f-1&N],ne=I[H-f-2&N],Y=x*.5*($+V)+E*.5*(V+ne),re=(U<_?g[U]:0)+Y;I[H]=re,u[U]=re}const k=Math.min(l,Math.floor(o*.18));for(let U=0;U<k;U+=1)u[l-1-U]*=U/k;return this.pluckBuffers.set(n,c),c}_playPluck(e,t){var h;if(!this.context||!this.enabled)return;const n=this.context,s=ji[e.instrument]?e.instrument:"lute",r=ji[s],a=this._pluckBuffer(s,e.frequency);if(!a)return;const o=Math.max(.25,Math.min(e.ring??1.4,a.duration)),l=Math.max(2e-4,r.level*e.velocity),c=n.createBufferSource();c.buffer=a;const u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=r.cutoff,u.Q.value=.5;const d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(l,t+.004),d.gain.setValueAtTime(l,Math.max(t+.02,t+o-.12)),d.gain.exponentialRampToValueAtTime(1e-4,t+o),c.connect(u),u.connect(d),d.connect(((h=this.scoreBuses)==null?void 0:h[s])??this.musicBus),c.start(t),c.stop(t+o+.03),this._releaseNodes(c,[c,u,d])}_playFlute(e,t){var x,E;if(!this.context||!this.enabled)return;const n=this.context,s=Math.max(.18,e.duration),r=Math.min(.065,s*.3),a=Math.min(.16,Math.max(.09,s*.3)),o=t+s,l=o+a+.04,c=Math.max(2e-4,Zf*e.velocity),u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=2300+Math.min(1,e.velocity)*900,u.Q.value=.4;const d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(c,t+r),d.gain.setValueAtTime(c,Math.max(t+r+.02,o-.015)),d.gain.exponentialRampToValueAtTime(1e-4,o+a),u.connect(d),d.connect(((x=this.scoreBuses)==null?void 0:x.flute)??this.musicBus);const h=n.createOscillator();h.type="triangle",h.frequency.setValueAtTime(e.frequency,t);const f=n.createGain();f.gain.value=.42;const m=n.createOscillator();m.type="sine",m.frequency.setValueAtTime(e.frequency,t);const _=n.createGain();_.gain.value=.72,h.connect(f),f.connect(u),m.connect(_),_.connect(u);const g=n.createOscillator();g.type="sine",g.frequency.value=4.7+Math.random()*.5;const p=n.createGain();p.gain.setValueAtTime(0,t),p.gain.linearRampToValueAtTime(6.5,t+Math.max(r,Math.min(.4,s*.7))),g.connect(p),p.connect(h.detune),p.connect(m.detune);const v=n.createBufferSource();v.buffer=this.whiteNoiseBuffer,v.loop=!0;const T=n.createBiquadFilter();T.type="bandpass",T.frequency.value=Math.min(5200,Math.max(1800,e.frequency*4.2)),T.Q.value=.7;const y=n.createGain(),S=c*.38,M=c*.11,A=t+Math.min(.24,s);y.gain.setValueAtTime(1e-4,t),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,S),t+Math.min(.05,r)),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,M),A),y.gain.setValueAtTime(Math.max(2e-4,M),Math.max(A+.01,o-.015)),y.gain.exponentialRampToValueAtTime(1e-4,o+a),v.connect(T),T.connect(y),y.connect(((E=this.scoreBuses)==null?void 0:E.flute)??this.musicBus),h.start(t),m.start(t),g.start(t),v.start(t,Math.random()*1.5),h.stop(l),m.stop(l),g.stop(l),v.stop(l),this._releaseNodes(h,[h,f,m,_,u,d,g,p,v,T,y])}_playDrum(e,t,n){var o;if(!this.context||!this.enabled)return;const s=this.context,r=((o=this.scoreBuses)==null?void 0:o.drum)??this.musicBus,a=Math.max(2e-4,Kf*n);if(e==="dum"){const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(116,t),l.frequency.exponentialRampToValueAtTime(72,t+.13);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a,t+.007),c.gain.exponentialRampToValueAtTime(1e-4,t+.3),l.connect(c),c.connect(r),l.start(t),l.stop(t+.32),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"lowpass",frequency:520,endFrequency:160,q:.8,peak:a*.36,attack:.005,decay:.1})}else{const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(212,t),l.frequency.exponentialRampToValueAtTime(150,t+.055);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a*.45,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(c),c.connect(r),l.start(t),l.stop(t+.12),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"bandpass",frequency:1700,q:.9,peak:a*.5,attack:.004,decay:.062}),this._noiseBurst(t,{type:"highpass",frequency:3400,q:.7,peak:a*.2,attack:.004,decay:.05})}}_playJingle(e,t){if(!this.context||!this.enabled)return;const n=Math.max(2e-4,jf*t);this._noiseBurst(e,{type:"highpass",frequency:5200,q:.7,peak:n,attack:.008,decay:.16}),this._noiseBurst(e+.014,{type:"bandpass",frequency:7600,q:1.6,peak:n*.7,attack:.008,decay:.1})}_noiseBurst(e,{type:t="bandpass",frequency:n=1800,endFrequency:s=null,q:r=.8,peak:a=.05,attack:o=.004,decay:l=.08,destination:c=null,loop:u=!1}){var g;if(!this.context||!this.whiteNoiseBuffer)return;const d=this.context,h=d.createBufferSource();h.buffer=this.whiteNoiseBuffer,h.loop=u;const f=d.createBiquadFilter();f.type=t,f.frequency.setValueAtTime(n,e),s!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,s),e+l),f.Q.value=r;const m=d.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+Math.min(o,l*.5)),m.gain.exponentialRampToValueAtTime(1e-4,e+l),h.connect(f),f.connect(m),m.connect(c??((g=this.scoreBuses)==null?void 0:g.drum)??this.musicBus);const _=u?Math.random()*1.5:Math.random()*Math.max(0,this.whiteNoiseBuffer.duration-.5);h.start(e,_),h.stop(e+l+.03),this._releaseNodes(h,[h,f,m])}_releaseNodes(e,t){e&&e.addEventListener("ended",()=>{for(const n of t)try{n.disconnect()}catch{}},{once:!0})}_bell(e,t=.05,n=2.5,s=null,r=.5,a=null){if(!this.context||!this.enabled)return;const o=this.context,l=a??o.currentTime,c=o.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),l+.018),c.gain.exponentialRampToValueAtTime(1e-4,l+n);const u=[c];let d=null;for(const[h,f,m]of[[1,1,"sine"],[2.01,.22,"sine"],[3.99,.075,"triangle"]]){const _=o.createOscillator();_.type=m,_.frequency.value=e*h;const g=o.createGain();g.gain.value=f,_.connect(g),g.connect(c),_.start(l),_.stop(l+n+.05),d=_,u.push(_,g)}if(c.connect(s??this.sfxBus),this.reverb){const h=o.createGain();h.gain.value=r,c.connect(h),h.connect(this.reverb),u.push(h)}this._releaseNodes(d,u)}_tone({frequency:e,endFrequency:t=null,type:n="sine",duration:s=.25,gainValue:r=.08,delay:a=0,destination:o=null,attack:l=.008}){if(!this.context||!this.enabled)return;const c=this.context,u=c.currentTime+a,d=c.createOscillator();d.type=n,d.frequency.setValueAtTime(e,u),t!=null&&d.frequency.exponentialRampToValueAtTime(Math.max(1,t),u+s);const h=c.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),u+l),h.gain.exponentialRampToValueAtTime(1e-4,u+s),d.connect(h),h.connect(o??this.sfxBus);const f=[d,h];if(this.reverb){const m=c.createGain();m.gain.value=.22,h.connect(m),m.connect(this.reverb),f.push(m)}d.start(u),d.stop(u+s+.04),this._releaseNodes(d,f)}_noise({duration:e=.25,gainValue:t=.08,startFreq:n=900,endFreq:s=220,q:r=.8,type:a="bandpass",delay:o=0}){if(!this.context||!this.enabled||!this.noiseBuffer)return;const l=this.context,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer;const d=l.createBiquadFilter();d.type=a,d.frequency.setValueAtTime(n,c),d.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e),d.Q.value=r;const h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(d),d.connect(h),h.connect(this.sfxBus),u.start(c,Math.random()*1.5),u.stop(c+e+.03),this._releaseNodes(u,[u,d,h])}_sfxPluck(e,t,n,s,r=.45,a=.3){if(!this.context||!this.enabled)return;const o=this.context,l=ji[e]?e:"harp",c=ji[l],u=this._pluckBuffer(l,t);if(!u)return;const d=Math.max(.2,Math.min(r,u.duration)),h=Math.max(2e-4,s),f=o.createBufferSource();f.buffer=u;const m=o.createBiquadFilter();m.type="lowpass",m.frequency.value=c.cutoff,m.Q.value=.5;const _=o.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(h,n+.004),_.gain.setValueAtTime(h,Math.max(n+.02,n+d-.12)),_.gain.exponentialRampToValueAtTime(1e-4,n+d),f.connect(m),m.connect(_),_.connect(this.sfxBus);const g=[f,m,_];if(this.reverb){const p=o.createGain();p.gain.value=a,_.connect(p),p.connect(this.reverb),g.push(p)}f.start(n),f.stop(n+d+.03),this._releaseNodes(f,g)}hover(){if(!this.context||!this.enabled)return;const e=performance.now();e-this.lastHoverAt<70||(this.lastHoverAt=e,this._tone({frequency:980,endFrequency:780,type:"sine",duration:.09,gainValue:.014}))}select(){this._tone({frequency:392,endFrequency:523.25,type:"triangle",duration:.16,gainValue:.045}),this._tone({frequency:784,endFrequency:1046.5,type:"sine",duration:.18,gainValue:.022,delay:.025})}cancel(){this._tone({frequency:330,endFrequency:247,type:"sine",duration:.12,gainValue:.028})}shuffle(){for(let e=0;e<5;e+=1)this._noise({duration:.09,gainValue:.04,startFreq:1600+e*180,endFreq:650,q:.7,delay:e*.065}),this._tone({frequency:300+e*75,type:"triangle",duration:.055,gainValue:.015,delay:.06+e*.07})}cardPlay(){this._noise({duration:.32,gainValue:.075,startFreq:1800,endFreq:320,q:.65}),this._tone({frequency:196,endFrequency:392,type:"triangle",duration:.34,gainValue:.065}),this._bell(587.33,.03,1.1,null,.55)}ward(){this._bell(880,.045,1.4,null,.6),this._tone({frequency:440,endFrequency:660,type:"sine",duration:.45,gainValue:.035}),this._noise({duration:.5,gainValue:.035,startFreq:3200,endFreq:1200,q:1.4})}cast(e="arcane"){e==="fire"?(this._noise({duration:.85,gainValue:.11,startFreq:2400,endFreq:160,q:.45}),this._tone({frequency:86,endFrequency:42,type:"sawtooth",duration:.58,gainValue:.065}),this._bell(196,.035,1.6,null,.6)):e==="ice"?([1480,1760,2093,2637].forEach((t,n)=>this._bell(t,.022,1.3+n*.2,null,.8)),this._noise({duration:.4,gainValue:.035,startFreq:5200,endFreq:1400,q:1.2})):e==="dark"?(this._tone({frequency:98,endFrequency:73.4,type:"sawtooth",duration:.9,gainValue:.06}),this._tone({frequency:207.65,endFrequency:155.56,type:"triangle",duration:.85,gainValue:.035}),this._noise({duration:.8,gainValue:.04,startFreq:430,endFreq:95,q:.8})):(this._bell(659.25,.032,1.4,null,.65),this._tone({frequency:220,endFrequency:440,type:"triangle",duration:.38,gainValue:.036}),this._noise({duration:.3,gainValue:.025,startFreq:2200,endFreq:700,q:1.1}))}impact(){this._noise({duration:.42,gainValue:.16,startFreq:620,endFreq:60,q:.5,type:"lowpass"}),this._tone({frequency:92,endFrequency:38,type:"sine",duration:.38,gainValue:.13}),this._noise({duration:.1,gainValue:.06,startFreq:3200,endFreq:800,q:.7})}heal(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._bell(e,.032,1.25,null,.75),this._tone({frequency:e,type:"sine",duration:.32,gainValue:.025,delay:t*.075})})}dice(){for(let e=0;e<4;e+=1)this._noise({duration:.045,gainValue:.055,startFreq:2800-e*320,endFreq:900,q:1.4,delay:e*.075}),this._tone({frequency:140+e*35,type:"square",duration:.035,gainValue:.025,delay:e*.075})}diceWin(){if(!this.context||!this.enabled)return;const e=this.context.currentTime,t=[[587.33,0,.034,.34],[739.99,.055,.034,.36],[880,.11,.04,.4],[1174.66,.165,.034,.52]];for(const[n,s,r,a]of t)this._sfxPluck("harp",n,e+s,r,a,.3);this._bell(880,.016,.5,null,.55,e+.11),this._bell(1174.66,.016,.56,null,.6,e+.165),this._tone({frequency:293.66,endFrequency:587.33,type:"triangle",duration:.34,gainValue:.014})}diceLose(){if(!this.context||!this.enabled)return;const e=[[220,0,.042,.28],[174.61,.085,.036,.32],[146.83,.17,.031,.42]];for(const[t,n,s,r]of e)this._tone({frequency:t,endFrequency:t*.94,type:"triangle",duration:r,gainValue:s,delay:n})}discard(){this._noise({duration:.25,gainValue:.055,startFreq:900,endFreq:220,q:.6}),this._tone({frequency:164.81,endFrequency:110,type:"triangle",duration:.2,gainValue:.035})}victory(){[293.66,369.99,440,587.33,739.99,880].forEach((e,t)=>{this._bell(e,.055,2.8,null,.85),this._tone({frequency:e,type:"triangle",duration:.75,gainValue:.026,delay:t*.11})})}defeat(){[146.83,123.47,98,73.42].forEach((e,t)=>{this._tone({frequency:e,endFrequency:e*.94,type:"triangle",duration:.9,gainValue:.055,delay:t*.22})})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hc="186",op=0,xu=1,lp=2,rr=1,cp=2,Qs=3,mi=0,gn=1,sn=2,ti=0,ar=1,Zt=2,yu=3,bu=4,up=5,xs=100,hp=101,dp=102,fp=103,pp=104,mp=200,gp=201,_p=202,vp=203,rd=204,ad=205,xp=206,yp=207,bp=208,Mp=209,Sp=210,Tp=211,wp=212,Ep=213,Ap=214,sl=0,rl=1,al=2,_r=3,ol=4,ll=5,cl=6,ul=7,od=0,Cp=1,Rp=2,Gn=0,dc=1,fc=2,pc=3,$a=4,mc=5,gc=6,_c=7,ld=300,Vi=301,Ps=302,fo=303,po=304,Ja=306,vr=1e3,Fn=1001,hl=1002,Kt=1003,Pp=1004,Gr=1005,rn=1006,mo=1007,zi=1008,yn=1009,cd=1010,ud=1011,xr=1012,vc=1013,si=1014,Qn=1015,_n=1016,xc=1017,yc=1018,yr=1020,hd=35902,dd=35899,fd=1021,pd=1022,Bn=1023,gi=1026,ki=1027,md=1028,bc=1029,Wi=1030,Mc=1031,Sc=1033,Ta=33776,wa=33777,Ea=33778,Aa=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,_l=37492,vl=37496,xl=37488,yl=37489,Oa=37490,bl=37491,Ml=37808,Sl=37809,Tl=37810,wl=37811,El=37812,Al=37813,Cl=37814,Rl=37815,Pl=37816,Ll=37817,Il=37818,Nl=37819,Dl=37820,Ul=37821,Ol=36492,Fl=36494,Bl=36495,zl=36283,kl=36284,Fa=36285,Hl=36286,Lp=3200,Gl=0,Ip=1,Ci="",$t="srgb",Ba="srgb-linear",za="linear",_t="srgb",go=7680,Np=519,Dp=512,Up=513,Op=514,Tc=515,Fp=516,Bp=517,wc=518,zp=519,gd=35044,Mu="300 es",ei=2e3,br=2001;function kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=Mr("canvas");return i.style.display="block",i}const Su={};function ka(...i){const e="THREE."+i.shift();console.log(e,...i)}function _d(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=_d(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=_d(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){const e=i.join(" ");e in Su||(Su[e]=!0,Ye(...i))}function Gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Vp={[sl]:rl,[al]:cl,[ol]:ul,[_r]:ll,[rl]:sl,[cl]:al,[ul]:ol,[ll]:_r};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tu=1234567;const or=Math.PI/180,Ls=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Ec(i,e){return(i%e+e)%e}function Wp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xp(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function qp(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function Yp(i,e=1){return e-Math.abs(Ec(i,e*2)-e)}function $p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kp(i,e){return i+Math.random()*(e-i)}function jp(i){return i*(.5-Math.random())}function Qp(i){i!==void 0&&(Tu=i);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(i){return i*or}function tm(i){return i*Ls}function nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*u,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const As={DEG2RAD:or,RAD2DEG:Ls,generateUUID:ni,clamp:nt,euclideanModulo:Ec,mapLinear:Wp,inverseLerp:Xp,lerp:lr,damp:qp,pingpong:Yp,smoothstep:$p,smootherstep:Jp,randInt:Zp,randFloat:Kp,randFloatSpread:jp,seededRandom:Qp,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:rm,normalize:xt,denormalize:On},tu=class tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tu.prototype.isVector2=!0;let de=tu;class Rn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*_;g<0&&(h=-h,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+_*o;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nu=class nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _o.copy(this).projectOnVector(e),this.sub(_o)}reflect(e){return this.sub(_o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;let L=nu;const _o=new L,wu=new Rn,iu=class iu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],T=s[4],y=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*_+o*v+l*S,r[3]=a*g+o*T+l*M,r[6]=a*p+o*y+l*A,r[1]=c*_+u*v+d*S,r[4]=c*g+u*T+d*M,r[7]=c*p+u*y+d*A,r[2]=h*_+f*v+m*S,r[5]=h*g+f*T+m*M,r[8]=h*p+f*y+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vo.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;let Ke=iu;const vo=new Ke,Eu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){const i={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Es("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Es("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ba]:{primaries:e,whitePoint:n,transfer:za,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const lt=am();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class om{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=Mr("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lm=0;class Ac{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?om.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let cm=0;const yo=new L;class jt extends Yi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=Fn,s=Fn,r=rn,a=zi,o=Bn,l=yn,c=jt.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ni(),this.name="",this.source=new Ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=ld;jt.DEFAULT_ANISOTROPY=1;const su=class su{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(f+1)/2,S=(p+1)/2,M=(u+h)/4,A=(d+_)/4,x=(m+g)/4;return T>y&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=A/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=x/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=x/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;let Nt=su;class um extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new jt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ac(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends um{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vd extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hm extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ya=class Ya{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,_,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,fm)}lookAt(e,t,n){const s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),bi.crossVectors(n,vn),bi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),bi.crossVectors(n,vn)),bi.normalize(),Vr.crossVectors(vn,bi),s[0]=bi.x,s[4]=Vr.x,s[8]=vn.x,s[1]=bi.y,s[5]=Vr.y,s[9]=vn.y,s[2]=bi.z,s[6]=Vr.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],y=n[11],S=n[15],M=s[0],A=s[4],x=s[8],E=s[12],C=s[1],I=s[5],N=s[9],k=s[13],U=s[2],H=s[6],$=s[10],V=s[14],ne=s[3],Y=s[7],re=s[11],se=s[15];return r[0]=a*M+o*C+l*U+c*ne,r[4]=a*A+o*I+l*H+c*Y,r[8]=a*x+o*N+l*$+c*re,r[12]=a*E+o*k+l*V+c*se,r[1]=u*M+d*C+h*U+f*ne,r[5]=u*A+d*I+h*H+f*Y,r[9]=u*x+d*N+h*$+f*re,r[13]=u*E+d*k+h*V+f*se,r[2]=m*M+_*C+g*U+p*ne,r[6]=m*A+_*I+g*H+p*Y,r[10]=m*x+_*N+g*$+p*re,r[14]=m*E+_*k+g*V+p*se,r[3]=v*M+T*C+y*U+S*ne,r[7]=v*A+T*I+y*H+S*Y,r[11]=v*x+T*N+y*$+S*re,r[15]=v*E+T*k+y*V+S*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=l*f-c*h,T=o*f-c*d,y=o*h-l*d,S=a*f-c*u,M=a*h-l*u,A=a*d-o*u;return t*(_*v-g*T+p*y)-n*(m*v-g*S+p*M)+s*(m*T-_*S+p*A)-r*(m*y-_*M+g*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*o-n*a,T=t*l-s*a,y=t*c-r*a,S=n*l-s*o,M=n*c-r*o,A=s*c-r*l,x=u*_-d*m,E=u*g-h*m,C=u*p-f*m,I=d*g-h*_,N=d*p-f*_,k=h*p-f*g,U=v*k-T*N+y*I+S*C-M*E+A*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/U;return e[0]=(o*k-l*N+c*I)*H,e[1]=(s*N-n*k-r*I)*H,e[2]=(_*A-g*M+p*S)*H,e[3]=(h*M-d*A-f*S)*H,e[4]=(l*C-a*k-c*E)*H,e[5]=(t*k-s*C+r*E)*H,e[6]=(g*y-m*A-p*T)*H,e[7]=(u*A-h*y+f*T)*H,e[8]=(a*N-o*C+c*x)*H,e[9]=(n*C-t*N-r*x)*H,e[10]=(m*M-_*y+p*v)*H,e[11]=(d*y-u*M-f*v)*H,e[12]=(o*E-a*I-l*x)*H,e[13]=(t*I-n*E+s*x)*H,e[14]=(_*T-m*S-g*v)*H,e[15]=(u*S-d*T+h*v)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,_=a*u,g=a*d,p=o*d,v=l*c,T=l*u,y=l*d,S=n.x,M=n.y,A=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+y)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(h+p))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+T)*A,s[9]=(g-v)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);const c=1/a,u=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ei,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===ei)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===ei)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===br)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ya.prototype.isMatrix4=!0;let pt=Ya;const es=new L,Nn=new pt,dm=new L(0,0,0),fm=new L(1,1,1),bi=new L,Vr=new L,vn=new L,Cu=new pt,Ru=new Rn;class bn{constructor(e=0,t=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Cc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pm=0;const Pu=new L,ts=new Rn,ai=new pt,Wr=new L,ks=new L,mm=new L,gm=new Rn,Lu=new L(1,0,0),Iu=new L(0,1,0),Nu=new L(0,0,1),Du={type:"added"},_m={type:"removed"},ns={type:"childadded",child:null},bo={type:"childremoved",child:null};class Bt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new L,t=new bn,n=new Rn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ke}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Nu,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ks,Wr,this.up):ai.lookAt(Wr,ks,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(ai),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),ns.child=e,this.dispatchEvent(ns),ns.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new L(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vm={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function So(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Ec(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=So(a,r,e+1/3),this.g=So(a,r,e),this.b=So(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return lt.workingToColorSpace(nn.copy(this),e),Math.round(nt(nn.r*255,0,255))*65536+Math.round(nt(nn.g*255,0,255))*256+Math.round(nt(nn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=$t){lt.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Xr);const n=lr(Mi.h,Xr.h,t),s=lr(Mi.s,Xr.s,t),r=lr(Mi.l,Xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ze;Ze.NAMES=xd;class Rc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new Rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vl extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Dn=new L,oi=new L,To=new L,li=new L,is=new L,ss=new L,Uu=new L,wo=new L,Eo=new L,Ao=new L,Co=new Nt,Ro=new Nt,Po=new Nt;class Cn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),oi.subVectors(n,t),To.subVectors(e,t);const a=Dn.dot(Dn),o=Dn.dot(oi),l=Dn.dot(To),c=oi.dot(oi),u=oi.dot(To),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Co.setScalar(0),Ro.setScalar(0),Po.setScalar(0),Co.fromBufferAttribute(e,t),Ro.fromBufferAttribute(e,n),Po.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Co,r.x),a.addScaledVector(Ro,r.y),a.addScaledVector(Po,r.z),a}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),oi.subVectors(e,t),Dn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,n),ss.subVectors(r,n),wo.subVectors(e,n);const l=is.dot(wo),c=ss.dot(wo);if(l<=0&&c<=0)return t.copy(n);Eo.subVectors(e,s);const u=is.dot(Eo),d=ss.dot(Eo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(is,a);Ao.subVectors(e,r);const f=is.dot(Ao),m=ss.dot(Ao);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ss,o);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Uu.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Uu,o);const p=1/(g+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Or{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Yr.subVectors(this.max,Hs),rs.subVectors(e.a,Hs),as.subVectors(e.b,Hs),os.subVectors(e.c,Hs),Si.subVectors(as,rs),Ti.subVectors(os,as),Ii.subVectors(rs,os);let t=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-Ii.z,Ii.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,Ii.z,0,-Ii.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-Ii.y,Ii.x,0];return!Lo(t,rs,as,os,Yr)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,rs,as,os,Yr))?!1:($r.crossVectors(Si,Ti),t=[$r.x,$r.y,$r.z],Lo(t,rs,as,os,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ci=[new L,new L,new L,new L,new L,new L,new L,new L],Un=new L,qr=new Or,rs=new L,as=new L,os=new L,Si=new L,Ti=new L,Ii=new L,Hs=new L,Yr=new L,$r=new L,Ni=new L;function Lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),u=n.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const kt=new L,Jr=new de;let xm=0;class Qt extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class yd extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bd extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ym=new Or,Gs=new L,Io=new L;class Za{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Io)),this.expandByPoint(Gs.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bm=0;const Sn=new pt,No=new Bt,ls=new L,xn=new Or,Vs=new Or,qt=new L;class Lt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?bd:yd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(xn.min,Vs.min),xn.expandByPoint(qt),qt.addVectors(xn.max,Vs.max),xn.expandByPoint(qt)):(xn.expandByPoint(Vs.min),xn.expandByPoint(Vs.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),qt.add(ls)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new L,l[x]=new L;const c=new L,u=new L,d=new L,h=new de,f=new de,m=new de,_=new L,g=new L;function p(x,E,C){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,C),u.sub(c),d.sub(c),f.sub(h),m.sub(h);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(I),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),o[x].add(_),o[E].add(_),o[C].add(_),l[x].add(g),l[E].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,E=v.length;x<E;++x){const C=v[x],I=C.start,N=C.count;for(let k=I,U=I+N;k<U;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const T=new L,y=new L,S=new L,M=new L;function A(x){S.fromBufferAttribute(s,x),M.copy(S);const E=o[x];T.copy(E),T.sub(S.multiplyScalar(S.dot(E))).normalize(),y.crossVectors(M,E);const I=y.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,I)}for(let x=0,E=v.length;x<E;++x){const C=v[x],I=C.start,N=C.count;for(let k=I,U=I+N;k<U;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Qt(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gd,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const ln=new L;class Ha{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ha(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Do=new L,Sm=new L,Tm=new Ke;class di{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Do.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Do),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Tm.getNormalMatrix(e),s=this.coplanarPoint(Do).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wm=0;class $i extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=ar,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=ad,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xi extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let cs;const Ws=new L,us=new L,hs=new L,ds=new de,Xs=new de,Md=new pt,Zr=new L,qs=new L,Kr=new L,Ou=new de,Uo=new de,Fu=new de;class Is extends Bt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Lt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mm(t,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Ha(n,3,0,!1)),cs.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=cs,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;jr(Zr.set(-.5,-.5,0),hs,a,us,s,r),jr(qs.set(.5,-.5,0),hs,a,us,s,r),jr(Kr.set(.5,.5,0),hs,a,us,s,r),Ou.set(0,0),Uo.set(1,0),Fu.set(1,1);let o=e.ray.intersectTriangle(Zr,qs,Kr,!1,Ws);if(o===null&&(jr(qs.set(-.5,.5,0),hs,a,us,s,r),Uo.set(0,1),o=e.ray.intersectTriangle(Zr,Kr,qs,!1,Ws),o===null))return;const l=e.ray.origin.distanceTo(Ws);l<e.near||l>e.far||t.push({distance:l,point:Ws.clone(),uv:Cn.getInterpolation(Ws,Zr,qs,Kr,Ou,Uo,Fu,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jr(i,e,t,n,s,r){ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xs.x=r*ds.x-s*ds.y,Xs.y=s*ds.x+r*ds.y):Xs.copy(ds),i.copy(e),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(Md)}const ui=new L,Oo=new L,Qr=new L,ea=new L;class Pc{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oo.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(Oo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),o=ea.dot(this.direction),l=-ea.dot(Qr),c=ea.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oo).addScaledVector(Qr,h),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(u);let A,x,E,C,I,N,k,U,H,$,V,ne;if(y>=S&&y>=M?(E=l,N=d,H=m,ne=p,l>=0?(A=c,x=u,C=h,I=f,k=_,U=g,$=v,V=T):(A=u,x=c,C=f,I=h,k=g,U=_,$=T,V=v)):S>=M?(E=c,N=h,H=_,ne=v,c>=0?(A=u,x=l,C=f,I=d,k=g,U=m,$=T,V=p):(A=l,x=u,C=d,I=f,k=m,U=g,$=p,V=T)):(E=u,N=f,H=g,ne=T,u>=0?(A=l,x=c,C=d,I=h,k=m,U=_,$=p,V=v):(A=c,x=l,C=h,I=d,k=_,U=m,$=v,V=p)),E===0)return null;const Y=A/E,re=x/E,se=1/E,Ue=C-Y*N,Pe=I-re*N,$e=k-Y*H,Je=U-re*H,it=$-Y*ne,K=V-re*ne,Q=it*Je-K*$e,J=Ue*K-Pe*it,ge=$e*Pe-Je*Ue;if(s){if(Q<0||J<0||ge<0)return null}else if((Q<0||J<0||ge<0)&&(Q>0||J>0||ge>0))return null;const me=Q+J+ge;if(me===0)return null;const _e=se*(Q*N+J*H+ge*ne);return(me>0?_e<0:_e>0)?null:this.at(_e/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bu=new pt,Di=new Pc,ta=new Za,zu=new L,na=new L,ia=new L,sa=new L,Fo=new L,ra=new L,ku=new L,aa=new L;class ft extends Bt{constructor(e=new Lt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Fo.fromBufferAttribute(d,e),a?ra.addScaledVector(Fo,u):ra.addScaledVector(Fo.sub(t),u))}t.add(ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(ta.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ta,zu)===null||Di.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){const M=o.getX(y),A=o.getX(y+1),x=o.getX(y+2);s=oa(this,p,e,n,c,u,d,M,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);s=oa(this,a,e,n,c,u,d,v,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=T;y<S;y+=3){const M=y,A=y+1,x=y+2;s=oa(this,p,e,n,c,u,d,M,A,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,T=g+1,y=g+2;s=oa(this,a,e,n,c,u,d,v,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Em(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);const u=Em(i,e,t,n,na,ia,sa,ku);if(u){const d=new L;Cn.getBarycoord(ku,na,ia,sa,d),s&&(u.uv=Cn.getInterpolatedAttribute(s,o,l,c,d,new de)),r&&(u.uv1=Cn.getInterpolatedAttribute(r,o,l,c,d,new de)),a&&(u.normal=Cn.getInterpolatedAttribute(a,o,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new L,materialIndex:0};Cn.getNormal(na,ia,sa,h.normal),u.face=h,u.barycoord=d}return u}class Am extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,u=Kt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ui=new Za,Cm=new de(.5,.5),la=new L;class Lc{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],T=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,p-m,S-v).normalize(),s[1].setComponents(c+a,f+u,p+m,S+v).normalize(),s[2].setComponents(c+o,f+d,p+_,S+T).normalize(),s[3].setComponents(c-o,f-d,p-_,S-T).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,f-h,p-g,S-y).normalize();else if(s[4].setComponents(c-l,f-h,p-g,S-y).normalize(),t===ei)s[5].setComponents(c+l,f+h,p+g,S+y).normalize();else if(t===br)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=Cm.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ic extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hu=new pt,Wl=new Pc,ca=new Za,ua=new L;class Sd extends Bt{constructor(e=new Lt,t=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Hu.copy(s).invert(),Wl.copy(e.ray).applyMatrix4(Hu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,_=f;m<_;m++){const g=c.getX(m);ua.fromBufferAttribute(d,g),Gu(ua,g,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)ua.fromBufferAttribute(d,m),Gu(ua,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gu(i,e,t,n,s,r,a){const o=Wl.distanceSqToPoint(i);if(o<t){const l=new L;Wl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Td extends jt{constructor(e=[],t=Vi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rm extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sr extends jt{constructor(e,t,n=si,s,r,a,o=Kt,l=Kt,c,u=gi,d=1){if(u!==gi&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pm extends Sr{constructor(e,t=si,n=Vi,s,r,a=Kt,o=Kt,l,c=gi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class wd extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ji extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function m(_,g,p,v,T,y,S,M,A,x,E){const C=y/A,I=S/x,N=y/2,k=S/2,U=M/2,H=A+1,$=x+1;let V=0,ne=0;const Y=new L;for(let re=0;re<$;re++){const se=re*I-k;for(let Ue=0;Ue<H;Ue++){const Pe=Ue*C-N;Y[_]=Pe*v,Y[g]=se*T,Y[p]=U,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[p]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ue/A),d.push(1-re/x),V+=1}}for(let re=0;re<x;re++)for(let se=0;se<A;se++){const Ue=h+se+H*re,Pe=h+se+H*(re+1),$e=h+(se+1)+H*(re+1),Je=h+(se+1)+H*re;l.push(Ue,Pe,Je),l.push(Pe,$e,Je),ne+=6}o.addGroup(f,ne,E),f+=ne,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ga extends Lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=n*2+r,_=s+1,g=new L,p=new L;for(let v=0;v<=m;v++){let T=0,y=0,S=0,M=0;if(v<=n){const E=v/n,C=E*Math.PI/2;y=-u-e*Math.cos(C),S=e*Math.sin(C),M=-e*Math.cos(C),T=E*d}else if(v<=n+r){const E=(v-n)/r;y=-u+E*t,S=e,M=0,T=d+E*h}else{const E=(v-n-r)/n,C=E*Math.PI/2;y=u+e*Math.sin(C),S=e*Math.cos(C),M=e*Math.sin(C),T=d+h+E*d}const A=Math.max(0,Math.min(1,T/f));let x=0;v===0?x=.5/s:v===m&&(x=-.5/s);for(let E=0;E<=s;E++){const C=E/s,I=C*Math.PI*2,N=Math.sin(I),k=Math.cos(I);p.x=-S*k,p.y=y,p.z=S*N,o.push(p.x,p.y,p.z),g.set(-S*k,M,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+x,A)}if(v>0){const E=(v-1)*_;for(let C=0;C<s;C++){const I=E+C,N=E+C+1,k=v*_+C,U=v*_+C+1;a.push(I,N,k),a.push(N,U,k)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ka extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,u=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vt extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function v(){const y=new L,S=new L;let M=0;const A=(t-e)/n;for(let x=0;x<=r;x++){const E=[],C=x/r,I=C*(t-e)+e;for(let N=0;N<=s;N++){const k=N/s,U=k*l+o,H=Math.sin(U),$=Math.cos(U);S.x=I*H,S.y=-C*n+g,S.z=I*$,d.push(S.x,S.y,S.z),y.set(H,A,$).normalize(),h.push(y.x,y.y,y.z),f.push(k,1-C),E.push(m++)}_.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){const C=_[E][x],I=_[E+1][x],N=_[E+1][x+1],k=_[E][x+1];(e>0||E!==0)&&(u.push(C,I,k),M+=3),(t>0||E!==r-1)&&(u.push(I,N,k),M+=3)}c.addGroup(p,M,0),p+=M}function T(y){const S=m,M=new de,A=new L;let x=0;const E=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),m++;const I=m;for(let N=0;N<=s;N++){const U=N/s*l+o,H=Math.cos(U),$=Math.sin(U);A.x=E*$,A.y=g*C,A.z=E*H,d.push(A.x,A.y,A.z),h.push(0,C,0),M.x=H*.5+.5,M.y=$*.5*C+.5,f.push(M.x,M.y),m++}for(let N=0;N<s;N++){const k=S+N,U=I+N;y===!0?u.push(U,U+1,k):u.push(U+1,U,k),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bs extends vt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ja extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new L,y=new L,S=new L;for(let M=0;M<t.length;M+=3)f(t[M+0],T),f(t[M+1],y),f(t[M+2],S),l(T,y,S,v)}function l(v,T,y,S){const M=S+1,A=[];for(let x=0;x<=M;x++){A[x]=[];const E=v.clone().lerp(y,x/M),C=T.clone().lerp(y,x/M),I=M-x;for(let N=0;N<=I;N++)N===0&&x===M?A[x][N]=E:A[x][N]=E.clone().lerp(C,N/I)}for(let x=0;x<M;x++)for(let E=0;E<2*(M-x)-1;E++){const C=Math.floor(E/2);E%2===0?(h(A[x][C+1]),h(A[x+1][C]),h(A[x][C])):(h(A[x][C+1]),h(A[x+1][C+1]),h(A[x+1][C]))}}function c(v){const T=new L;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(v),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function u(){const v=new L;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];const y=g(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(y,1-S)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const T=a[v+0],y=a[v+2],S=a[v+4],M=Math.max(T,y,S),A=Math.min(T,y,S);M>.9&&A<.1&&(T<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,T){const y=v*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function m(){const v=new L,T=new L,y=new L,S=new L,M=new de,A=new de,x=new de;for(let E=0,C=0;E<r.length;E+=9,C+=6){v.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),M.set(a[C+0],a[C+1]),A.set(a[C+2],a[C+3]),x.set(a[C+4],a[C+5]),S.copy(v).add(T).add(y).divideScalar(3);const I=g(S);_(M,C+0,v,I),_(A,C+2,T,I),_(x,C+4,y,I)}}function _(v,T,y,S){S<0&&v.x===1&&(a[T]=v.x-1),y.x===0&&y.z===0&&(a[T]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.vertices,e.indices,e.radius,e.detail)}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],a=[],o=new L,l=new pt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nc extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lm extends Nc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Vu=new L,Wu=new L,Bo=new Dc,zo=new Dc,ko=new Dc;class Im extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),c=Wu);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Bo.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,_,g),zo.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,_,g),ko.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),zo.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ko.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Bo.calc(l),zo.calc(l),ko.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xu(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Nm(i,e){const t=1-i;return t*t*e}function Dm(i,e){return 2*(1-i)*i*e}function Um(i,e){return i*i*e}function cr(i,e,t,n){return Nm(i,e)+Dm(i,t)+Um(i,n)}function Om(i,e){const t=1-i;return t*t*t*e}function Fm(i,e){const t=1-i;return 3*t*t*i*e}function Bm(i,e){return 3*(1-i)*i*i*e}function zm(i,e){return i*i*i*e}function ur(i,e,t,n,s){return Om(i,e)+Fm(i,t)+Bm(i,n)+zm(i,s)}class Ed extends ri{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class km extends ri{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,s.x,r.x,a.x,o.x),ur(e,s.y,r.y,a.y,o.y),ur(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ad extends ri{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hm extends ri{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends ri{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gm extends ri{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y),cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rd extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Xu(o,l.x,c.x,u.x,d.x),Xu(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var Xl=Object.freeze({__proto__:null,ArcCurve:Lm,CatmullRomCurve3:Im,CubicBezierCurve:Ed,CubicBezierCurve3:km,EllipseCurve:Nc,LineCurve:Ad,LineCurve3:Hm,QuadraticBezierCurve:Cd,QuadraticBezierCurve3:Gm,SplineCurve:Rd});class Vm extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Xl[s.type]().fromJSON(s))}return this}}class qu extends Vm{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ad(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Cd(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Ed(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Rd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Nc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pd extends qu{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new qu().fromJSON(s))}return this}}function Wm(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Ld(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){const f=i[h],m=i[h+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Tr(r,a,t,o,l,c,0),a}function Ld(i,e,t,n,s){let r;if(s===a0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Yu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Yu(a/n|0,i[a],i[a+1],r);return r&&Ns(r,r.next)&&(Er(r),r=r.next),r}function qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&e0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?qm(i,n,s,r):Xm(i)){e.push(l.i,i.i,c.i),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ym(qi(i),e),Tr(i,e,t,n,s,r,2)):a===2&&$m(i,e,t,n,s,r):Tr(qi(i),e,t,n,s,r,1);break}}}function Xm(i){const e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&er(s,o,r,l,a,c,m.x,m.y)&&Dt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qm(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),m=Math.min(u,d,h),_=Math.max(o,l,c),g=Math.max(u,d,h),p=ql(f,m,e,t,n),v=ql(_,g,e,t,n);let T=i.prevZ,y=i.nextZ;for(;T&&T.z>=p&&y&&y.z<=v;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&er(o,u,l,d,c,h,T.x,T.y)&&Dt(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&er(o,u,l,d,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&er(o,u,l,d,c,h,T.x,T.y)&&Dt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&er(o,u,l,d,c,h,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ym(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ns(n,s)&&Nd(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Er(t),Er(t.next),t=i=s),t=t.next}while(t!==i);return qi(t)}function $m(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&i0(a,o)){let l=Dd(a,o);a=qi(a,a.next),l=qi(l,l.next),Tr(a,e,t,n,s,r,0),Tr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jm(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ld(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(n0(c))}s.sort(Zm);for(let r=0;r<s.length;r++)t=Km(s[r],t);return t}function Zm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Km(i,e){const t=jm(i,e);if(!t)return e;const n=Dd(t,i);return qi(n,n.next),qi(t,t.next)}function jm(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Id(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Qm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Qm(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function e0(i,e,t,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function n0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Id(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Id(i,e,t,n,s,r,a,o)}function i0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s0(i,e)&&(wr(i,e)&&wr(e,i)&&r0(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Ns(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function Nd(i,e,t,n){const s=da(Dt(i,e,t)),r=da(Dt(i,e,n)),a=da(Dt(t,n,i)),o=da(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&ha(i,t,e)||r===0&&ha(i,n,e)||a===0&&ha(t,i,n)||o===0&&ha(t,e,n))}function ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function da(i){return i>0?1:i<0?-1:0}function s0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function r0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){const t=Yl(i.i,i.x,i.y),n=Yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yu(i,e,t,n){const s=Yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class o0{static triangulate(e,t,n=2){return Wm(e,t,n)}}class Ms{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ms.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];$u(e),Ju(n,e);let a=e.length;t.forEach($u);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ju(n,t[l]);const o=o0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ju(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Uc extends Lt{constructor(e=new Pd([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:l0;let T,y=!1,S,M,A,x;if(p){T=p.getSpacedPoints(u),y=!0,h=!1;const j=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(u,j),M=new L,A=new L,x=new L}h||(g=0,f=0,m=0,_=0);const E=o.extractPoints(c);let C=E.shape;const I=E.holes;if(!Ms.isClockWise(C)){C=C.reverse();for(let j=0,ae=I.length;j<ae;j++){const oe=I[j];Ms.isClockWise(oe)&&(I[j]=oe.reverse())}}function k(j){const oe=10000000000000001e-36;let ue=j[0];for(let te=1;te<=j.length;te++){const fe=te%j.length,ye=j[fe],ve=ye.x-ue.x,We=ye.y-ue.y,D=ve*ve+We*We,ut=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ue.x),Math.abs(ue.y)),tt=oe*ut*ut;if(D<=tt){j.splice(fe,1),te--;continue}ue=ye}}k(C),I.forEach(k);const U=I.length,H=C;for(let j=0;j<U;j++){const ae=I[j];C=C.concat(ae)}function $(j,ae,oe){return ae||ct("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ae,oe)}const V=C.length;function ne(j,ae,oe){let ue,te,fe;const ye=j.x-ae.x,ve=j.y-ae.y,We=oe.x-j.x,D=oe.y-j.y,ut=ye*ye+ve*ve,tt=ye*D-ve*We;if(Math.abs(tt)>Number.EPSILON){const R=Math.sqrt(ut),b=Math.sqrt(We*We+D*D),G=ae.x-ve/R,q=ae.y+ye/R,ee=oe.x-D/b,xe=oe.y+We/b,be=((ee-G)*D-(xe-q)*We)/(ye*D-ve*We);ue=G+ye*be-j.x,te=q+ve*be-j.y;const ie=ue*ue+te*te;if(ie<=2)return new de(ue,te);fe=Math.sqrt(ie/2)}else{let R=!1;ye>Number.EPSILON?We>Number.EPSILON&&(R=!0):ye<-Number.EPSILON?We<-Number.EPSILON&&(R=!0):Math.sign(ve)===Math.sign(D)&&(R=!0),R?(ue=-ve,te=ye,fe=Math.sqrt(ut)):(ue=ye,te=ve,fe=Math.sqrt(ut/2))}return new de(ue/fe,te/fe)}const Y=[];for(let j=0,ae=H.length,oe=ae-1,ue=j+1;j<ae;j++,oe++,ue++)oe===ae&&(oe=0),ue===ae&&(ue=0),Y[j]=ne(H[j],H[oe],H[ue]);const re=[];let se,Ue=Y.concat();for(let j=0,ae=U;j<ae;j++){const oe=I[j];se=[];for(let ue=0,te=oe.length,fe=te-1,ye=ue+1;ue<te;ue++,fe++,ye++)fe===te&&(fe=0),ye===te&&(ye=0),se[ue]=ne(oe[ue],oe[fe],oe[ye]);re.push(se),Ue=Ue.concat(se)}let Pe;if(g===0)Pe=Ms.triangulateShape(H,I);else{const j=[],ae=[];for(let oe=0;oe<g;oe++){const ue=oe/g,te=f*Math.cos(ue*Math.PI/2),fe=m*Math.sin(ue*Math.PI/2)+_;for(let ye=0,ve=H.length;ye<ve;ye++){const We=$(H[ye],Y[ye],fe);J(We.x,We.y,-te),ue===0&&j.push(We)}for(let ye=0,ve=U;ye<ve;ye++){const We=I[ye];se=re[ye];const D=[];for(let ut=0,tt=We.length;ut<tt;ut++){const R=$(We[ut],se[ut],fe);J(R.x,R.y,-te),ue===0&&D.push(R)}ue===0&&ae.push(D)}}Pe=Ms.triangulateShape(j,ae)}const $e=Pe.length,Je=m+_;for(let j=0;j<V;j++){const ae=h?$(C[j],Ue[j],Je):C[j];y?(A.copy(S.normals[0]).multiplyScalar(ae.x),M.copy(S.binormals[0]).multiplyScalar(ae.y),x.copy(T[0]).add(A).add(M),J(x.x,x.y,x.z)):J(ae.x,ae.y,0)}for(let j=1;j<=u;j++)for(let ae=0;ae<V;ae++){const oe=h?$(C[ae],Ue[ae],Je):C[ae];y?(A.copy(S.normals[j]).multiplyScalar(oe.x),M.copy(S.binormals[j]).multiplyScalar(oe.y),x.copy(T[j]).add(A).add(M),J(x.x,x.y,x.z)):J(oe.x,oe.y,d/u*j)}for(let j=g-1;j>=0;j--){const ae=j/g,oe=f*Math.cos(ae*Math.PI/2),ue=m*Math.sin(ae*Math.PI/2)+_;for(let te=0,fe=H.length;te<fe;te++){const ye=$(H[te],Y[te],ue);J(ye.x,ye.y,d+oe)}for(let te=0,fe=I.length;te<fe;te++){const ye=I[te];se=re[te];for(let ve=0,We=ye.length;ve<We;ve++){const D=$(ye[ve],se[ve],ue);y?J(D.x,D.y+T[u-1].y,T[u-1].x+oe):J(D.x,D.y,d+oe)}}}it(),K();function it(){const j=s.length/3;if(h){let ae=0,oe=V*ae;for(let ue=0;ue<$e;ue++){const te=Pe[ue];ge(te[2]+oe,te[1]+oe,te[0]+oe)}ae=u+g*2,oe=V*ae;for(let ue=0;ue<$e;ue++){const te=Pe[ue];ge(te[0]+oe,te[1]+oe,te[2]+oe)}}else{for(let ae=0;ae<$e;ae++){const oe=Pe[ae];ge(oe[2],oe[1],oe[0])}for(let ae=0;ae<$e;ae++){const oe=Pe[ae];ge(oe[0]+V*u,oe[1]+V*u,oe[2]+V*u)}}n.addGroup(j,s.length/3-j,0)}function K(){const j=s.length/3;let ae=0;Q(H,ae),ae+=H.length;for(let oe=0,ue=I.length;oe<ue;oe++){const te=I[oe];Q(te,ae),ae+=te.length}n.addGroup(j,s.length/3-j,1)}function Q(j,ae){let oe=j.length;for(;--oe>=0;){const ue=oe;let te=oe-1;te<0&&(te=j.length-1);for(let fe=0,ye=u+g*2;fe<ye;fe++){const ve=V*fe,We=V*(fe+1),D=ae+ue+ve,ut=ae+te+ve,tt=ae+te+We,R=ae+ue+We;me(D,ut,tt,R)}}}function J(j,ae,oe){l.push(j),l.push(ae),l.push(oe)}function ge(j,ae,oe){_e(j),_e(ae),_e(oe);const ue=s.length/3,te=v.generateTopUV(n,s,ue-3,ue-2,ue-1);Oe(te[0]),Oe(te[1]),Oe(te[2])}function me(j,ae,oe,ue){_e(j),_e(ae),_e(ue),_e(ae),_e(oe),_e(ue);const te=s.length/3,fe=v.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Oe(fe[0]),Oe(fe[1]),Oe(fe[3]),Oe(fe[1]),Oe(fe[2]),Oe(fe[3])}function _e(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Oe(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xl[s.type]().fromJSON(s)),new Uc(n,e.options)}}const l0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(h,1-m),new de(_,1-p)]:[new de(o,1-l),new de(u,1-d),new de(f,1-m),new de(g,1-p)]}};function c0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Oc extends ja{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oc(e.radius,e.detail)}}class Fc extends Lt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,d=new L,h=new de,f=new L,m=new L,_=new L;let g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=t;v++){const T=n+v*u*s,y=Math.sin(T),S=Math.cos(T);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*y,d.y=e[M].y,d.z=e[M].x*S,a.push(d.x,d.y,d.z),h.x=v/t,h.y=M/(e.length-1),o.push(h.x,h.y);const A=l[3*M+0]*y,x=l[3*M+1],E=l[3*M+0]*S;c.push(A,x,E)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){const y=T+v*e.length,S=y,M=y+e.length,A=y+e.length+1,x=y+1;r.push(S,M,x),r.push(A,x,M)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ss extends ja{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Gt extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const v=p*h-a;for(let T=0;T<c;T++){const y=T*d-r;m.push(y,-v,0),_.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const T=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),M=v+1+c*p;f.push(T,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ar extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,f=new L,m=new de;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const v=p+g,T=v,y=v+n+1,S=v+n+2,M=v+1;o.push(T,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jt extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new L,h=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],T=p/n,y=a+T*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let x=0;x<=t;x++){const E=x/t,C=s+E*r;d.x=-M*Math.cos(C),d.y=S,d.z=M*Math.sin(C),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(E+A,1-T),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const T=u[p][v+1],y=u[p][v],S=u[p+1][v],M=u[p+1][v+1];(p!==0||a>0)&&f.push(T,y,M),(p!==n-1||l<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ht extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new L,f=new L,m=new L;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let p=0;p<=s;p++){const v=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){const p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(p,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Zu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ud(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Cr={clone:Ds,merge:cn};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Od extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class f0 extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class p0 extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class m0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const g0=new m0;class Bc{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs=new WeakMap;class _0 extends Bc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ho.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=fs.get(a);d===void 0&&(d=[],fs.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=Mr("img");function l(){u(),t&&t(this);const d=fs.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ho.remove(`image:${e}`);const h=fs.get(this)||[];for(let f=0;f<h.length;f++){const m=h[f];m.onError&&m.onError(d)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ho.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class $l extends Bc{constructor(e){super(e)}load(e,t,n,s){const r=new jt,a=new _0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Fr extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class v0 extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Go=new pt,ju=new L,Qu=new L;class zc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lc,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Go,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const fa=new L,pa=new Rn,$n=new L;class Fd extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fa,pa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fa,pa,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new L,eh=new de,th=new de;class un extends Fd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class x0 extends zc{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class nh extends Fr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new x0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class y0 extends zc{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class tr extends Fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qa extends Fd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b0 extends zc{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vo extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new b0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class M0 extends Fr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ps=-90,ms=1;class S0 extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(ps,ms,e,t);s.layers=this.layers,this.add(s);const r=new un(ps,ms,e,t);r.layers=this.layers,this.add(r);const a=new un(ps,ms,e,t);a.layers=this.layers,this.add(a);const o=new un(ps,ms,e,t);o.layers=this.layers,this.add(o);const l=new un(ps,ms,e,t);l.layers=this.layers,this.add(l);const c=new un(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class T0 extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class w0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=E0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function E0(){this._document.hidden===!1&&this.reset()}const ih=new pt;class Bd{constructor(e,t,n=0,s=1/0){this.ray=new Pc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(sh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,n,t);return n.sort(sh),n}}function sh(i,e){return i.distance-e.distance}function Jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],e,t,!0)}}const ru=class ru{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;let rh=ru;function ah(i,e,t,n){const s=A0(n);switch(t){case fd:return i*e;case md:return i*e/s.components*s.byteLength;case bc:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case Mc:return i*e*2/s.components*s.byteLength;case pd:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Sc:return i*e*4/s.components*s.byteLength;case Ta:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:case xl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Oa:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Fl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(i){switch(i){case yn:case cd:return{byteLength:1,components:1};case xr:case ud:case _n:return{byteLength:2,components:1};case xc:case yc:return{byteLength:2,components:4};case si:case vc:case Qn:return{byteLength:4,components:1};case hd:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hc}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:R0,alphahash_pars_fragment:P0,alphamap_fragment:L0,alphamap_pars_fragment:I0,alphatest_fragment:N0,alphatest_pars_fragment:D0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:F0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:k0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:$0,color_pars_fragment:J0,color_pars_vertex:Z0,color_vertex:K0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:bg,envmap_vertex:hg,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:xg,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:Tg,lights_phong_pars_fragment:wg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Pg,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Og,map_pars_fragment:Fg,map_particle_fragment:Bg,map_particle_pars_fragment:zg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:$g,normal_pars_fragment:Jg,normal_pars_vertex:Zg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:d_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:__,skinnormal_vertex:v_,specularmap_fragment:x_,specularmap_pars_fragment:y_,tonemapping_fragment:b_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:T_,uv_pars_fragment:w_,uv_pars_vertex:E_,uv_vertex:A_,worldpos_vertex:C_,background_vert:R_,background_frag:P_,backgroundCube_vert:L_,backgroundCube_frag:I_,cube_vert:N_,cube_frag:D_,depth_vert:U_,depth_frag:O_,distance_vert:F_,distance_frag:B_,equirect_vert:z_,equirect_frag:k_,linedashed_vert:H_,linedashed_frag:G_,meshbasic_vert:V_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:$_,meshnormal_vert:J_,meshnormal_frag:Z_,meshphong_vert:K_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Kn={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Kn.physical={uniforms:cn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const ma={r:0,b:0,g:0},cv=new pt,kd=new Ke;kd.set(-1,0,0,0,1,0,0,0,1);function uv(i,e,t,n,s,r){const a=new Ze(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const y=v.backgroundBlurriness>0;T=e.get(T,y)}return T}function m(v){let T=!1;const y=f(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),T=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,T){const y=f(T);y&&(y.isCubeTexture||y.mapping===Ja)?(c===void 0&&(c=new ft(new Ji(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ds(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=lt.getTransfer(y.colorSpace)!==_t,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new Gt(2,2),new an({name:"BackgroundMaterial",uniforms:Ds(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(ma,Ud(i)),t.buffers.color.setClear(ma.r,ma.g,ma.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:_,dispose:p}}function hv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(I,N,k,U,H){let $=!1;const V=d(I,U,k,N);r!==V&&(r=V,c(r.object)),$=f(I,U,k,H),$&&m(I,U,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(I,N,k,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,N,k,U){const H=U.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const V=I.isInstancedMesh===!0?I.id:0;let ne=$[V];ne===void 0&&(ne={},$[V]=ne);let Y=ne[k.id];Y===void 0&&(Y={},ne[k.id]=Y);let re=Y[H];return re===void 0&&(re=h(l()),Y[H]=re),re}function h(I){const N=[],k=[],U=[];for(let H=0;H<t;H++)N[H]=0,k[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,N,k,U){const H=r.attributes,$=N.attributes;let V=0;const ne=k.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const se=H[Y];let Ue=$[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Ue=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Ue=I.instanceColor)),se===void 0||se.attribute!==Ue||Ue&&se.data!==Ue.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(I,N,k,U){const H={},$=N.attributes;let V=0;const ne=k.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let se=$[Y];se===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));const Ue={};Ue.attribute=se,se&&se.data&&(Ue.data=se.data),H[Y]=Ue,V++}r.attributes=H,r.attributesNum=V,r.index=U}function _(){const I=r.newAttributes;for(let N=0,k=I.length;N<k;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){const k=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;k[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function v(){const I=r.newAttributes,N=r.enabledAttributes;for(let k=0,U=N.length;k<U;k++)N[k]!==I[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function T(I,N,k,U,H,$,V){V===!0?i.vertexAttribIPointer(I,N,k,H,$):i.vertexAttribPointer(I,N,k,U,H,$)}function y(I,N,k,U){_();const H=U.attributes,$=k.getAttributes(),V=N.defaultAttributeValues;for(const ne in $){const Y=$[ne];if(Y.location>=0){let re=H[ne];if(re===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){const se=re.normalized,Ue=re.itemSize,Pe=e.get(re);if(Pe===void 0)continue;const $e=Pe.buffer,Je=Pe.type,it=Pe.bytesPerElement,K=Je===i.INT||Je===i.UNSIGNED_INT||re.gpuType===vc;if(re.isInterleavedBufferAttribute){const Q=re.data,J=Q.stride,ge=re.offset;if(Q.isInstancedInterleavedBuffer){for(let me=0;me<Y.locationSize;me++)p(Y.location+me,Q.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<Y.locationSize;me++)g(Y.location+me);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let me=0;me<Y.locationSize;me++)T(Y.location+me,Ue/Y.locationSize,Je,se,J*it,(ge+Ue/Y.locationSize*me)*it,K)}else{if(re.isInstancedBufferAttribute){for(let Q=0;Q<Y.locationSize;Q++)p(Y.location+Q,re.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<Y.locationSize;Q++)g(Y.location+Q);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Q=0;Q<Y.locationSize;Q++)T(Y.location+Q,Ue/Y.locationSize,Je,se,Ue*it,Ue/Y.locationSize*Q*it,K)}}else if(V!==void 0){const se=V[ne];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}v()}function S(){E();for(const I in n){const N=n[I];for(const k in N){const U=N[k];for(const H in U){const $=U[H];for(const V in $)u($[V].object),delete $[V];delete U[H]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const k in N){const U=N[k];for(const H in U){const $=U[H];for(const V in $)u($[V].object),delete $[V];delete U[H]}}delete n[I.id]}function A(I){for(const N in n){const k=n[N];for(const U in k){const H=k[U];if(H[I.id]===void 0)continue;const $=H[I.id];for(const V in $)u($[V].object),delete $[V];delete H[I.id]}}}function x(I){for(const N in n){const k=n[N],U=I.isInstancedMesh===!0?I.id:0,H=k[U];if(H!==void 0){for(const $ in H){const V=H[$];for(const ne in V)u(V[ne].object),delete V[ne];delete H[$]}delete k[U],Object.keys(k).length===0&&delete n[N]}}}function E(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function dv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yn&&A!==Qn&&!x&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function pv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new di,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const v=r?0:n,T=v*4;let y=p.clippingState||null;l.value=y,y=u(m,h,T,f);for(let S=0;S!==T;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,y=f;T!==_;++T,y+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Ts=4,mv=6,gv=20,_v=256,Ys=new Qa,oh=new Ze;let Wo=null,Xo=0,qo=0,Yo=!1;const vv=new L,Oi=new L;class Zl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=vv}=r;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:_n,format:Bn,colorSpace:Ba,depthBuffer:!1},s=lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=xv(r)),this._blurMaterial=bv(r,e,t),this._ggxMaterial=yv(r,e,t)}return s}_compileMaterial(e){const t=new ft(new Lt,e);this._renderer.compile(t,Ys)}_sceneToCubeUV(e,t,n,s,r){const l=new un(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(oh),d.toneMapping=Gn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Ji,new Pt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(oh),p=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));const S=this._cubeSize;gs(s,y*S,T>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Vi||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;gs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ys)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,f=d*h,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-Ts?n-m+Ts:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,gs(r,g,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Ys),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,gs(e,g,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Ys)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],d=3*u*(s>this._lodMax-Ts?s-this._lodMax+Ts:0),h=4*(this._cubeSize-u);gs(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(l,Ys)}}function xv(i){const e=[],t=[];let n=i;const s=i-Ts+1+mv;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,f=3,m=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){const v=p%3*2/3-1,T=p>2?0:-1,y=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];m.set(y,f*h*p);for(let S=0;S<h;S++){const M=u[S*2]*2-1,A=u[S*2+1]*2-1;p===0?Oi.set(1,A,M):p===1?Oi.set(-M,1,-A):p===2?Oi.set(-M,A,1):p===3?Oi.set(-1,A,-M):p===4?Oi.set(-M,-1,A):Oi.set(M,A,-1),Oi.toArray(_,(p*h+S)*f)}}const g=new Lt;g.setAttribute("position",new Qt(m,f)),g.setAttribute("outputDirection",new Qt(_,f)),t.push(new ft(g,null)),n>Ts&&n--}return{lodMeshes:t,sizeLods:e}}function lh(i,e,t){const n=new hn(i,e,t);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yv(i,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_v,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function bv(i,e,t){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:gv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ch(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function uh(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function eo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Hd extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Td(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ti});r.uniforms.tEquirect.value=t;const a=new ft(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=rn),new S0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function Mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===fo||f===po)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new Hd(m.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,m=f===fo||f===po,_=f===Vi||f===Ps;if(m||_){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Zl(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Zl(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===fo?h.mapping=Vi:f===po&&(h.mapping=Ps),h}function l(h){let f=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function c(h){const f=h.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function Tv(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,m=d.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const v=f.array;_=f.version;for(let T=0,y=v.length;T<y;T+=3){const S=v[T+0],M=v[T+1],A=v[T+2];h.push(S,M,M,A,A,S)}}else{const v=m.array;_=m.version;for(let T=0,y=v.length/3-1;T<y;T+=3){const S=T+0,M=T+1,A=T+2;h.push(S,M,M,A,A,S)}}const g=new(m.count>=65535?bd:yd)(h,1);g.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function wv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ev(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,e,t){const n=new WeakMap,s=new Nt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let y=o.attributes.position.count*T,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const M=new Float32Array(y*S*4*d),A=new vd(M,y,S,d);A.type=Qn,A.needsUpdate=!0;const x=T*4;for(let C=0;C<d;C++){const I=g[C],N=p[C],k=v[C],U=y*S*4*C;for(let H=0;H<I.count;H++){const $=H*x;f===!0&&(s.fromBufferAttribute(I,H),M[U+$+0]=s.x,M[U+$+1]=s.y,M[U+$+2]=s.z,M[U+$+3]=0),m===!0&&(s.fromBufferAttribute(N,H),M[U+$+4]=s.x,M[U+$+5]=s.y,M[U+$+6]=s.z,M[U+$+7]=0),_===!0&&(s.fromBufferAttribute(k,H),M[U+$+8]=s.x,M[U+$+9]=s.y,M[U+$+10]=s.z,M[U+$+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new de(y,S)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Cv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Rv={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function Pv(i,e,t,n,s,r){const a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Lt;c.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new at([0,2,0,0,2,0],2));const u=new Od({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(c,u),h=new Qa(-1,1,1,-1,0,1);let f=null,m=null,_=!1,g,p=null,v=[],T=!1;this.setSize=function(y,S){a.setSize(y,S),o!==null&&o.setSize(y,S),l!==null&&l.setSize(y,S);for(let M=0;M<v.length;M++){const A=v[M];A.setSize&&A.setSize(y,S)}},this.setEffects=function(y){v=y,T=v.length>0&&v[0].isRenderPass===!0;const S=a.width,M=a.height;v.length>0&&o===null&&(o=new hn(S,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new hn(S,M,{type:_n,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<v.length;A++){const x=v[A];x.setSize&&x.setSize(S,M)}},this.begin=function(y,S){if(_||y.toneMapping===Gn&&v.length===0)return!1;if(p=S,S!==null){const M=S.width,A=S.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return T===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Gn,!0},this.hasRenderPass=function(){return T},this.end=function(y,S){y.toneMapping=g,_=!0;let M=a,A=o;for(let x=0;x<v.length;x++){const E=v[x];E.enabled!==!1&&(E.render(y,A,M,S),E.needsSwap!==!1&&(M=A,A=A===o?l:o))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,u.defines={},lt.getTransfer(f)===_t&&(u.defines.SRGB_TRANSFER="");const x=Rv[m];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(p),y.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Gd=new jt,Kl=new Sr(1,1),Vd=new vd,Wd=new hm,Xd=new Td,hh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Fs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Uv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;mh.set(n),i.uniformMatrix2fv(this.addr,!1,mh),Xt(t,n)}}function Ov(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ph.set(n),i.uniformMatrix3fv(this.addr,!1,ph),Xt(t,n)}}function Fv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;fh.set(n),i.uniformMatrix4fv(this.addr,!1,fh),Xt(t,n)}}function Bv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Gv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function qv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=t.isReversedDepthBuffer()?wc:Tc,r=Kl):r=Gd,t.setTexture2D(e||r,s)}function Yv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function $v(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xd,s)}function Jv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vd,s)}function Zv(i){switch(i){case 5126:return Lv;case 35664:return Iv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Ov;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Jv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){const t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Qv(i,e){const t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){const t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){const t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){const t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){const t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sx(i,e){i.uniform1iv(this.addr,e)}function rx(i,e){i.uniform2iv(this.addr,e)}function ax(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function lx(i,e){i.uniform1uiv(this.addr,e)}function cx(i,e){i.uniform2uiv(this.addr,e)}function ux(i,e){i.uniform3uiv(this.addr,e)}function hx(i,e){i.uniform4uiv(this.addr,e)}function dx(i,e,t){const n=this.cache,s=e.length,r=to(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl:a=Gd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fx(i,e,t){const n=this.cache,s=e.length,r=to(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wd,r[a])}function px(i,e,t){const n=this.cache,s=e.length,r=to(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xd,r[a])}function mx(i,e,t){const n=this.cache,s=e.length,r=to(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vd,r[a])}function gx(i){switch(i){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}class _x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}}class vx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}}class xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const $o=/(\w+)(\])?(\[|\.)?/g;function gh(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){const n=i.name,s=n.length;for($o.lastIndex=0;;){const r=$o.exec(n),a=$o.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gh(t,c===void 0?new _x(o,i,e):new vx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xx(o),gh(t,d)),t=d}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function _h(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bx=37297;let Mx=0;function Sx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vh=new Ke;function Tx(i){lt._getMatrix(vh,lt.workingColorSpace,i);const e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(e),o)}else return r}function wx(i,e){const t=Tx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ex={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[$a]:"ACESFilmic",[gc]:"AgX",[_c]:"Neutral",[mc]:"Custom"};function Ax(i,e){const t=Ex[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ga=new L;function Cx(){lt.getLuminanceCoefficients(ga);const i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Px(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function yh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Ix,Dx)}const Nx=new Map;function Dx(i,e){let t=et[e];if(t===void 0){const n=Nx.get(e);if(n!==void 0)t=et[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jl(t)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(i){return i.replace(Ux,Ox)}function Ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Fx={[rr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Bx(i){return Fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zx={[Vi]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE",[Ja]:"ENVMAP_TYPE_CUBE_UV"};function kx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":zx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hx={[Ps]:"ENVMAP_MODE_REFRACTION"};function Gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vx={[od]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Bx(t),c=kx(t),u=Gx(t),d=Wx(t),h=Xx(t),f=Rx(t),m=Px(r),_=s.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(g=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[Sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?et.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=jl(a),a=yh(a,t),a=bh(a,t),o=jl(o),o=yh(o,t),o=bh(o,t),a=Mh(a),o=Mh(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=v+g+a,y=v+p+o,S=_h(s,s.VERTEX_SHADER,T),M=_h(s,s.FRAGMENT_SHADER,y);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(M)||"",H=N.trim(),$=k.trim(),V=U.trim();let ne=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{const re=xh(s,S,"vertex"),se=xh(s,M,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+re+`
`+se)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):($===""||V==="")&&(Y=!1);Y&&(I.diagnostics={runnable:ne,programLog:H,vertexShader:{log:$,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(S),s.deleteShader(M),x=new Ca(s,_),E=Lx(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,bx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}let Yx=0;class $x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jx(e),t.set(e,n)),n}}class Jx{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}}function Zx(i){return i===Wi||i===Oa||i===Fa}function Kx(i,e,t,n,s,r){const a=new Cc,o=new $x,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,C,I,N,k){const U=I.fog,H=N.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ne=e.get(x.envMap||$,V),Y=ne&&ne.mapping===Ja?ne.image.height:null,re=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ue=se!==void 0?se.length:0;let Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let $e,Je,it,K;if(re){const Et=Kn[re];$e=Et.vertexShader,Je=Et.fragmentShader}else{$e=x.vertexShader,Je=x.fragmentShader;const Et=o.getVertexShaderStage(x),mt=o.getFragmentShaderStage(x);o.update(x,Et,mt),it=Et.id,K=mt.id}const Q=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ge=N.isInstancedMesh===!0,me=N.isBatchedMesh===!0,_e=!!x.map,Oe=!!x.matcap,j=!!ne,ae=!!x.aoMap,oe=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,fe=!!x.displacementMap,ye=!!x.emissiveMap,ve=!!x.metalnessMap,We=!!x.roughnessMap,D=x.anisotropy>0,ut=x.clearcoat>0,tt=x.dispersion>0,R=x.retroreflectivity>0,b=x.iridescence>0,G=x.sheen>0,q=x.transmission>0,ee=D&&!!x.anisotropyMap,xe=ut&&!!x.clearcoatMap,be=ut&&!!x.clearcoatNormalMap,ie=ut&&!!x.clearcoatRoughnessMap,ce=b&&!!x.iridescenceMap,Me=b&&!!x.iridescenceThicknessMap,He=G&&!!x.sheenColorMap,Ee=G&&!!x.sheenRoughnessMap,Se=!!x.specularMap,Ge=!!x.specularColorMap,Xe=!!x.specularIntensityMap,je=q&&!!x.transmissionMap,z=q&&!!x.thicknessMap,Te=!!x.gradientMap,le=!!x.alphaMap,we=x.alphaTest>0,Le=!!x.alphaHash,pe=!!x.extensions;let Ve=Gn;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const ze={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:Je,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:me,batchingColor:me&&N._colorsTexture!==null,instancing:ge,instancingColor:ge&&N.instanceColor!==null,instancingMorph:ge&&N.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:Oe,envMap:j,envMapMode:j&&ne.mapping,envMapCubeUVHeight:Y,aoMap:ae,lightMap:oe,bumpMap:ue,normalMap:te,displacementMap:fe,emissiveMap:ye,normalMapObjectSpace:te&&x.normalMapType===Ip,normalMapTangentSpace:te&&x.normalMapType===Gl,packedNormalMap:te&&x.normalMapType===Gl&&Zx(x.normalMap.format),metalnessMap:ve,roughnessMap:We,anisotropy:D,anisotropyMap:ee,clearcoat:ut,clearcoatMap:xe,clearcoatNormalMap:be,clearcoatRoughnessMap:ie,dispersion:tt,retroreflection:R,iridescence:b,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:G,sheenColorMap:He,sheenRoughnessMap:Ee,specularMap:Se,specularColorMap:Ge,specularIntensityMap:Xe,transmission:q,transmissionMap:je,thicknessMap:z,gradientMap:Te,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:we,alphaHash:Le,combine:x.combine,mapUv:_e&&m(x.map.channel),aoMapUv:ae&&m(x.aoMap.channel),lightMapUv:oe&&m(x.lightMap.channel),bumpMapUv:ue&&m(x.bumpMap.channel),normalMapUv:te&&m(x.normalMap.channel),displacementMapUv:fe&&m(x.displacementMap.channel),emissiveMapUv:ye&&m(x.emissiveMap.channel),metalnessMapUv:ve&&m(x.metalnessMap.channel),roughnessMapUv:We&&m(x.roughnessMap.channel),anisotropyMapUv:ee&&m(x.anisotropyMap.channel),clearcoatMapUv:xe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:He&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(x.sheenRoughnessMap.channel),specularMapUv:Se&&m(x.specularMap.channel),specularColorMapUv:Ge&&m(x.specularColorMap.channel),specularIntensityMapUv:Xe&&m(x.specularIntensityMap.channel),transmissionMapUv:je&&m(x.transmissionMap.channel),thicknessMapUv:z&&m(x.thicknessMap.channel),alphaMapUv:le&&m(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(te||D),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(_e||le),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:ye&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function g(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)E.push(C),E.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(E,x),v(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function T(x){const E=f[x.type];let C;if(E){const I=Kn[E];C=Cr.clone(I.uniforms)}else C=x.uniforms;return C}function y(x,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new qx(i,E,x,s),c.push(C),u.set(E,C)),C}function S(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:T,acquireProgram:y,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:A}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,_,g,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=g,v.group=p),e++,v}function l(h,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);const T=o(h,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(h,f,m,_,g,p){const v=o(h,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Qx),n.length>1&&n.sort(f||Th),s.length>1&&s.sort(f||Th)}function d(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function ey(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ty(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ze};break;case"SpotLight":t={position:new L,direction:new L,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function ny(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let iy=0;function sy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ry(i){const e=new ty,t=ny(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new pt,a=new pt;function o(c){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,T=0,y=0,S=0,M=0,A=0,x=0,E=0,C=0;c.sort(sy);for(let N=0,k=c.length;N<k;N++){const U=c[N],H=U.color,$=U.intensity,V=U.distance;let ne=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Wi?ne=U.shadow.map.texture:ne=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=H.r*$,d+=H.g*$,h+=H.b*$;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],$);C++}else if(U.isSunLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[m]=se,n.sunShadowMap[m]=ne;const Ue=re.getViewportCount();for(let Pe=0;Pe<Ue;Pe++)n.sunShadowMatrix[_+Pe]=re.getMatrix(Pe),n.sunShadowCascade[_+Pe]=re._cascadeData[Pe];_+=Ue,m++}n.sun[f]=Y,f++}else if(U.isDirectionalLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=U.shadow.matrix,S++}n.directional[g]=Y,g++}else if(U.isSpotLight){const Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(H).multiplyScalar($),Y.distance=V,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[v]=Y;const re=U.shadow;if(U.map&&(n.spotLightMap[x]=U.map,x++,re.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[v]=re.matrix,U.castShadow){const se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,n.spotShadow[v]=se,n.spotShadowMap[v]=ne,A++}v++}else if(U.isRectAreaLight){const Y=e.get(U);Y.color.copy(H).multiplyScalar($),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=Y,T++}else if(U.isPointLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,se.shadowCameraNear=re.camera.near,se.shadowCameraFar=re.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=U.shadow.matrix,M++}n.point[p]=Y,p++}else if(U.isHemisphereLight){const Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar($),Y.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[y]=Y,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==T||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==A||I.numSpotMaps!==x||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=v,I.rectAreaLength=T,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=A,I.numSpotMaps=x,I.numLightProbes=C,n.version=iy++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const y=c[v];if(y.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(y.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Eh(i){const e=new ry(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function ay(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Eh(i),e.set(s,[o])):r>=a.length?(o=new Eh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,cy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],uy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Ah=new pt,$s=new L,Jo=new L;function hy(i,e,t){let n=new Lc;const s=new de,r=new de,a=new Nt,o=new f0,l=new p0,c={},u=t.maxTextureSize,d={[mi]:gn,[gn]:mi,[sn]:sn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:oy,fragmentShader:ly}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Lt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ft(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let p=this.type;this.render=function(M,A,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===cp&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const E=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ti),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==this.type;k&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=M.length;U<H;U++){const $=M[U],V=$.shadow;if(V===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ne=V.getFrameExtents();s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Qs){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:Wi,type:_n,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Sr(s.x,s.y,Qn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt}else $.isPointLight?(V.map=new Hd(s.x),V.map.depthTexture=new Pm(s.x,si)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new Sr(s.x,s.y,si)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=gi,this.type===rr?(V.map.depthTexture.compareFunction=Y?wc:Tc,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Kt,V.map.depthTexture.magFilter=Kt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const re=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,x);for(let se=0;se<re;se++){const Ue=V.getCamera(se);if($.isPointLight){const Pe=V.camera,$e=V.matrix,Je=$.distance||Pe.far;Je!==Pe.far&&(Pe.far=Je,Pe.updateProjectionMatrix()),$s.setFromMatrixPosition($.matrixWorld),Pe.position.copy($s),Jo.copy(Pe.position),Jo.add(cy[se]),Pe.up.copy(uy[se]),Pe.lookAt(Jo),Pe.updateMatrixWorld(),$e.makeTranslation(-$s.x,-$s.y,-$s.z),Ah.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ah,Pe.coordinateSystem,Pe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,se),i.clear();else{se===0&&(i.setRenderTarget(V.map),i.clear());const Pe=V.getViewport(se);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),N.viewport(a)}n=V.getFrustum(se),y(A,x,Ue,$,this.type)}V.isPointLightShadow!==!0&&this.type===Qs&&v(V,x),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,C,I)};function v(M,A){const x=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new hn(s.x,s.y,{format:Wi,type:_n}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,x,h,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,x,f,_,null)}function T(M,A,x,E){let C=null;const I=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)C=I;else if(C=x.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=C.uuid,k=A.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let H=U[k];H===void 0&&(H=C.clone(),U[k]=H,A.addEventListener("dispose",S)),C=H}if(C.visible=A.visible,C.wireframe=A.wireframe,E===Qs?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:d[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=i.properties.get(C);N.light=x}return C}function y(M,A,x,E,C){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Qs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);const k=e.update(M),U=M.material;if(Array.isArray(U)){const H=k.groups;for(let $=0,V=H.length;$<V;$++){const ne=H[$],Y=U[ne.materialIndex];if(Y&&Y.visible){const re=T(M,Y,E,C);M.onBeforeShadow(i,M,A,x,k,re,ne),i.renderBufferDirect(x,null,k,re,M,ne),M.onAfterShadow(i,M,A,x,k,re,ne)}}}else if(U.visible){const H=T(M,U,E,C);M.onBeforeShadow(i,M,A,x,k,H,null),i.renderBufferDirect(x,null,k,H,M,null),M.onAfterShadow(i,M,A,x,k,H,null)}}const N=M.children;for(let k=0,U=N.length;k<U;k++)y(N[k],A,x,E,C)}function S(M){M.target.removeEventListener("dispose",S);for(const x in c){const E=c[x],C=M.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function dy(i,e){function t(){let z=!1;const Te=new Nt;let le=null;const we=new Nt(0,0,0,0);return{setMask:function(Le){le!==Le&&!z&&(i.colorMask(Le,Le,Le,Le),le=Le)},setLocked:function(Le){z=Le},setClear:function(Le,pe,Ve,ze,Et){Et===!0&&(Le*=ze,pe*=ze,Ve*=ze),Te.set(Le,pe,Ve,ze),we.equals(Te)===!1&&(i.clearColor(Le,pe,Ve,ze),we.copy(Te))},reset:function(){z=!1,le=null,we.set(-1,0,0,0)}}}function n(){let z=!1,Te=!1,le=null,we=null,Le=null;return{setReversed:function(pe){if(Te!==pe){const Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Te=pe;const ze=Le;Le=null,this.setClear(ze)}},getReversed:function(){return Te},setTest:function(pe){pe?Q(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(pe){le!==pe&&!z&&(i.depthMask(pe),le=pe)},setFunc:function(pe){if(Te&&(pe=Vp[pe]),we!==pe){switch(pe){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=pe}},setLocked:function(pe){z=pe},setClear:function(pe){Le!==pe&&(Le=pe,Te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){z=!1,le=null,we=null,Le=null,Te=!1}}}function s(){let z=!1,Te=null,le=null,we=null,Le=null,pe=null,Ve=null,ze=null,Et=null;return{setTest:function(mt){z||(mt?Q(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(mt){Te!==mt&&!z&&(i.stencilMask(mt),Te=mt)},setFunc:function(mt,In,qn){(le!==mt||we!==In||Le!==qn)&&(i.stencilFunc(mt,In,qn),le=mt,we=In,Le=qn)},setOp:function(mt,In,qn){(pe!==mt||Ve!==In||ze!==qn)&&(i.stencilOp(mt,In,qn),pe=mt,Ve=In,ze=qn)},setLocked:function(mt){z=mt},setClear:function(mt){Et!==mt&&(i.clearStencil(mt),Et=mt)},reset:function(){z=!1,Te=null,le=null,we=null,Le=null,pe=null,Ve=null,ze=null,Et=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,y=null,S=null,M=null,A=null,x=new Ze(0,0,0),E=0,C=!1,I=null,N=null,k=null,U=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=ne>=2);let re=null,se={};const Ue=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),$e=new Nt().fromArray(Ue),Je=new Nt().fromArray(Pe);function it(z,Te,le,we){const Le=new Uint8Array(4),pe=i.createTexture();i.bindTexture(z,pe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<le;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Te+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return pe}const K={};K[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(_r),ue(!1),te(xu),Q(i.CULL_FACE),ae(ti);function Q(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function J(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function ge(z,Te){return h[z]!==Te?(i.bindFramebuffer(z,Te),h[z]=Te,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Te),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function me(z,Te){let le=m,we=!1;if(z){le=f.get(Te),le===void 0&&(le=[],f.set(Te,le));const Le=z.textures;if(le.length!==Le.length||le[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ve=Le.length;pe<Ve;pe++)le[pe]=i.COLOR_ATTACHMENT0+pe;le.length=Le.length,we=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,we=!0);we&&i.drawBuffers(le)}function _e(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const Oe={[xs]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Oe[fp]=i.MIN,Oe[pp]=i.MAX;const j={[mp]:i.ZERO,[gp]:i.ONE,[_p]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[ad]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(z,Te,le,we,Le,pe,Ve,ze,Et,mt){if(z===ti){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),z!==up){if(z!==p||mt!==C){if((v!==xs||S!==xs)&&(i.blendEquation(i.FUNC_ADD),v=xs,S=xs),mt)switch(z){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zt:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",z);break}else switch(z){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",z);break}T=null,y=null,M=null,A=null,x.set(0,0,0),E=0,p=z,C=mt}return}Le=Le||Te,pe=pe||le,Ve=Ve||we,(Te!==v||Le!==S)&&(i.blendEquationSeparate(Oe[Te],Oe[Le]),v=Te,S=Le),(le!==T||we!==y||pe!==M||Ve!==A)&&(i.blendFuncSeparate(j[le],j[we],j[pe],j[Ve]),T=le,y=we,M=pe,A=Ve),(ze.equals(x)===!1||Et!==E)&&(i.blendColor(ze.r,ze.g,ze.b,Et),x.copy(ze),E=Et),p=z,C=!1}function oe(z,Te){z.side===sn?J(i.CULL_FACE):Q(i.CULL_FACE);let le=z.side===gn;Te&&(le=!le),ue(le),z.blending===ar&&z.transparent===!1?ae(ti):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const we=z.stencilWrite;o.setTest(we),we&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function te(z){z!==op?(Q(i.CULL_FACE),z!==N&&(z===xu?i.cullFace(i.BACK):z===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),N=z}function fe(z){z!==k&&(V&&i.lineWidth(z),k=z)}function ye(z,Te,le){z?(Q(i.POLYGON_OFFSET_FILL),(U!==Te||H!==le)&&(U=Te,H=le,a.getReversed()&&(Te=-Te),i.polygonOffset(Te,le))):J(i.POLYGON_OFFSET_FILL)}function ve(z){z?Q(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function We(z){z===void 0&&(z=i.TEXTURE0+$-1),re!==z&&(i.activeTexture(z),re=z)}function D(z,Te,le){le===void 0&&(re===null?le=i.TEXTURE0+$-1:le=re);let we=se[le];we===void 0&&(we={type:void 0,texture:void 0},se[le]=we),(we.type!==z||we.texture!==Te)&&(re!==le&&(i.activeTexture(le),re=le),i.bindTexture(z,Te||K[z]),we.type=z,we.texture=Te)}function ut(){const z=se[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(z){ct("WebGLState:",z)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(z){ct("WebGLState:",z)}}function b(){try{i.texSubImage2D(...arguments)}catch(z){ct("WebGLState:",z)}}function G(){try{i.texSubImage3D(...arguments)}catch(z){ct("WebGLState:",z)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ct("WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ct("WebGLState:",z)}}function xe(){try{i.texStorage2D(...arguments)}catch(z){ct("WebGLState:",z)}}function be(){try{i.texStorage3D(...arguments)}catch(z){ct("WebGLState:",z)}}function ie(){try{i.texImage2D(...arguments)}catch(z){ct("WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){ct("WebGLState:",z)}}function Me(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function He(z,Te){d[z]!==Te&&(i.pixelStorei(z,Te),d[z]=Te)}function Ee(z){$e.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$e.copy(z))}function Se(z){Je.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Je.copy(z))}function Ge(z,Te){let le=c.get(Te);le===void 0&&(le=new WeakMap,c.set(Te,le));let we=le.get(z);we===void 0&&(we=i.getUniformBlockIndex(Te,z.name),le.set(z,we))}function Xe(z,Te){const we=c.get(Te).get(z);l.get(Te)!==we&&(i.uniformBlockBinding(Te,we,z.__bindingPointIndex),l.set(Te,we))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,se={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,y=null,S=null,M=null,A=null,x=new Ze(0,0,0),E=0,C=!1,I=null,N=null,k=null,U=null,H=null,$e.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:J,bindFramebuffer:ge,drawBuffers:me,useProgram:_e,setBlending:ae,setMaterial:oe,setFlipSided:ue,setCullFace:te,setLineWidth:fe,setPolygonOffset:ye,setScissorTest:ve,activeTexture:We,bindTexture:D,unbindTexture:ut,compressedTexImage2D:tt,compressedTexImage3D:R,texImage2D:ie,texImage3D:ce,pixelStorei:He,getParameter:Me,updateUBOMapping:Ge,uniformBlockBinding:Xe,texStorage2D:xe,texStorage3D:be,texSubImage2D:b,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:ee,scissor:Ee,viewport:Se,reset:je}}function fy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return m?new OffscreenCanvas(R,b):Mr("canvas")}function g(R,b,G){let q=1;const ee=tt(R);if((ee.width>G||ee.height>G)&&(q=G/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xe=Math.floor(q*ee.width),be=Math.floor(q*ee.height);h===void 0&&(h=_(xe,be));const ie=b?_(xe,be):h;return ie.width=xe,ie.height=be,ie.getContext("2d").drawImage(R,0,0,xe,be),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+xe+"x"+be+")."),ie}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function p(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,G,q,ee,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;q&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),G===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),b===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),G===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),G===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){const ce=xe?za:lt.getTransfer(ee);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ce===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),G===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function S(R,b){let G;return R?b===null||b===si||b===yr?G=i.DEPTH24_STENCIL8:b===Qn?G=i.DEPTH32F_STENCIL8:b===xr&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===si||b===yr?G=i.DEPTH_COMPONENT24:b===Qn?G=i.DEPTH_COMPONENT32F:b===xr&&(G=i.DEPTH_COMPONENT16),G}function M(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Kt&&R.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),E(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function x(R){const b=R.target;b.removeEventListener("dispose",x),I(b)}function E(R){const b=n.get(R);if(b.__webglInit===void 0)return;const G=R.source,q=f.get(G);if(q){const ee=q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&C(R),Object.keys(q).length===0&&f.delete(G)}n.remove(R)}function C(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const G=R.source,q=f.get(G);delete q[b.__cacheKey],a.memory.textures--}function I(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let ee=0;ee<b.__webglFramebuffer[q].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[q][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let q=0,ee=G.length;q<ee;q++){const xe=n.get(G[q]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(R)}let N=0;function k(){N=0}function U(){return N}function H(R){N=R}function $(){const R=N;return R>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function V(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ne(R,b){const G=n.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const q=R.image;if(q===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Y(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function re(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function se(R,b){const G=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version){ge(G,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const Ue={[vr]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Pe={[Kt]:i.NEAREST,[Pp]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},$e={[Dp]:i.NEVER,[zp]:i.ALWAYS,[Up]:i.LESS,[Tc]:i.LEQUAL,[Op]:i.EQUAL,[wc]:i.GEQUAL,[Fp]:i.GREATER,[Bp]:i.NOTEQUAL};function Je(R,b){if(b.type===Qn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===mo||b.magFilter===Gr||b.magFilter===zi||b.minFilter===rn||b.minFilter===mo||b.minFilter===Gr||b.minFilter===zi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==Gr&&b.minFilter!==zi||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function it(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const q=b.source;let ee=f.get(q);ee===void 0&&(ee={},f.set(q,ee));const xe=V(b);if(xe!==R.__cacheKey){ee[xe]===void 0&&(ee[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[xe].usedTimes++;const be=ee[R.__cacheKey];be!==void 0&&(ee[R.__cacheKey].usedTimes--,be.usedTimes===0&&C(b)),R.__cacheKey=xe,R.__webglTexture=ee[xe].texture}return G}function K(R,b,G){return Math.floor(Math.floor(R/G)/b)}function Q(R,b,G,q){const xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,q,b.data);else{xe.sort((He,Ee)=>He.start-Ee.start);let be=0;for(let He=1;He<xe.length;He++){const Ee=xe[be],Se=xe[He],Ge=Ee.start+Ee.count,Xe=K(Se.start,b.width,4),je=K(Ee.start,b.width,4);Se.start<=Ge+1&&Xe===je&&K(Se.start+Se.count-1,b.width,4)===Xe?Ee.count=Math.max(Ee.count,Se.start+Se.count-Ee.start):(++be,xe[be]=Se)}xe.length=be+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let He=0,Ee=xe.length;He<Ee;He++){const Se=xe[He],Ge=Math.floor(Se.start/4),Xe=Math.ceil(Se.count/4),je=Ge%b.width,z=Math.floor(Ge/b.width),Te=Xe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,je),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,je,z,Te,le,G,q,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function J(R,b,G){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const ee=it(R,b),xe=b.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+G);const be=n.get(xe);if(xe.version!==be.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const le=lt.getPrimaries(lt.workingColorSpace),we=b.colorSpace===Ci?null:lt.getPrimaries(b.colorSpace),Le=b.colorSpace===Ci||le===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ce=g(b.image,!1,s.maxTextureSize);ce=ut(b,ce);const Me=r.convert(b.format,b.colorSpace),He=r.convert(b.type);let Ee=y(b.internalFormat,Me,He,b.normalized,b.colorSpace,b.isVideoTexture);Je(q,b);let Se;const Ge=b.mipmaps,Xe=b.isVideoTexture!==!0,je=be.__version===void 0||ee===!0,z=xe.dataReady,Te=M(b,ce);if(b.isDepthTexture)Ee=S(b.format===ki,b.type),je&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Ee,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Me,He,null));else if(b.isDataTexture)if(Ge.length>0){Xe&&je&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ge[0].width,Ge[0].height);for(let le=0,we=Ge.length;le<we;le++)Se=Ge[le],Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Me,He,Se.data):t.texImage2D(i.TEXTURE_2D,le,Ee,Se.width,Se.height,0,Me,He,Se.data);b.generateMipmaps=!1}else Xe?(je&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,ce.width,ce.height),z&&Q(b,ce,Me,He)):t.texImage2D(i.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Me,He,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,Ge[0].width,Ge[0].height,ce.depth);for(let le=0,we=Ge.length;le<we;le++)if(Se=Ge[le],b.format!==Bn)if(Me!==null)if(Xe){if(z)if(b.layerUpdates.size>0){const Le=ah(Se.width,Se.height,b.format,b.type);for(const pe of b.layerUpdates){const Ve=Se.data.subarray(pe*Le/Se.data.BYTES_PER_ELEMENT,(pe+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,pe,Se.width,Se.height,1,Me,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,ce.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ee,Se.width,Se.height,ce.depth,0,Se.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,ce.depth,Me,He,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ee,Se.width,Se.height,ce.depth,0,Me,He,Se.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Xe&&je&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ge[0].width,Ge[0].height);for(let le=0,we=Ge.length;le<we;le++)Se=Ge[le],b.format!==Bn?Me!==null?Xe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ee,Se.width,Se.height,0,Se.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,Me,He,Se.data):t.texImage2D(i.TEXTURE_2D,le,Ee,Se.width,Se.height,0,Me,He,Se.data)}else if(b.isDataArrayTexture)if(Xe){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,ce.width,ce.height,ce.depth),z)if(b.layerUpdates.size>0){const le=ah(ce.width,ce.height,b.format,b.type);for(const we of b.layerUpdates){const Le=ce.data.subarray(we*le/ce.data.BYTES_PER_ELEMENT,(we+1)*le/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,ce.width,ce.height,1,Me,He,Le)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ce.width,ce.height,ce.depth,0,Me,He,ce.data);else if(b.isData3DTexture)Xe?(je&&t.texStorage3D(i.TEXTURE_3D,Te,Ee,ce.width,ce.height,ce.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ce.width,ce.height,ce.depth,0,Me,He,ce.data);else if(b.isFramebufferTexture){if(je)if(Xe)t.texStorage2D(i.TEXTURE_2D,Te,Ee,ce.width,ce.height);else{let le=ce.width,we=ce.height;for(let Le=0;Le<Te;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ee,le,we,0,Me,He,null),le>>=1,we>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ce.parentNode!==le){le.appendChild(ce),d.add(b),le.onpaint=we=>{const Le=we.changedElements;for(const pe of d)Le.includes(pe.image)&&(pe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{const Le=i.RGBA,pe=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Le,pe,Ve,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Xe&&je){const le=tt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ee,le.width,le.height)}for(let le=0,we=Ge.length;le<we;le++)Se=Ge[le],Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me,He,Se):t.texImage2D(i.TEXTURE_2D,le,Ee,Me,He,Se);b.generateMipmaps=!1}else if(Xe){if(je){const le=tt(ce);t.texStorage2D(i.TEXTURE_2D,Te,Ee,le.width,le.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Me,He,ce);p(b)&&v(q),be.__version=xe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ge(R,b,G){if(b.image.length!==6)return;const q=it(R,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const xe=n.get(ee);if(ee.version!==xe.__version||q===!0){t.activeTexture(i.TEXTURE0+G);const be=lt.getPrimaries(lt.workingColorSpace),ie=b.colorSpace===Ci?null:lt.getPrimaries(b.colorSpace),ce=b.colorSpace===Ci||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Me=b.isCompressedTexture||b.image[0].isCompressedTexture,He=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let pe=0;pe<6;pe++)!Me&&!He?Ee[pe]=g(b.image[pe],!0,s.maxCubemapSize):Ee[pe]=He?b.image[pe].image:b.image[pe],Ee[pe]=ut(b,Ee[pe]);const Se=Ee[0],Ge=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),je=y(b.internalFormat,Ge,Xe,b.normalized,b.colorSpace),z=b.isVideoTexture!==!0,Te=xe.__version===void 0||q===!0,le=ee.dataReady;let we=M(b,Se);Je(i.TEXTURE_CUBE_MAP,b);let Le;if(Me){z&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,je,Se.width,Se.height);for(let pe=0;pe<6;pe++){Le=Ee[pe].mipmaps;for(let Ve=0;Ve<Le.length;Ve++){const ze=Le[Ve];b.format!==Bn?Ge!==null?z?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ge,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,je,ze.width,ze.height,0,ze.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ge,Xe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,je,ze.width,ze.height,0,Ge,Xe,ze.data)}}}else{if(Le=b.mipmaps,z&&Te){Le.length>0&&we++;const pe=tt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,je,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(He){z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ee[pe].width,Ee[pe].height,Ge,Xe,Ee[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,Ee[pe].width,Ee[pe].height,0,Ge,Xe,Ee[pe].data);for(let Ve=0;Ve<Le.length;Ve++){const Et=Le[Ve].image[pe].image;z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,Et.width,Et.height,Ge,Xe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,je,Et.width,Et.height,0,Ge,Xe,Et.data)}}else{z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ge,Xe,Ee[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,Ge,Xe,Ee[pe]);for(let Ve=0;Ve<Le.length;Ve++){const ze=Le[Ve];z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,Ge,Xe,ze.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,je,Ge,Xe,ze.image[pe])}}}p(b)&&v(i.TEXTURE_CUBE_MAP),xe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,G,q,ee,xe){const be=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),ce=y(G.internalFormat,be,ie,G.normalized,G.colorSpace),Me=n.get(b),He=n.get(G);if(He.__renderTarget=b,!Me.__hasExternalTextures){const Ee=Math.max(1,b.width>>xe),Se=Math.max(1,b.height>>xe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,xe,ce,Ee,Se,b.depth,0,be,ie,null):t.texImage2D(ee,xe,ce,Ee,Se,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ee,He.__webglTexture,0,ve(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ee,He.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const q=b.depthTexture,ee=q&&q.isDepthTexture?q.type:null,xe=S(b.stencilBuffer,ee),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;We(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),xe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{const q=b.textures;for(let ee=0;ee<q.length;ee++){const xe=q[ee],be=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),ce=y(xe.internalFormat,be,ie,xe.normalized,xe.colorSpace);We(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),ce,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,b,G){const q=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b.depthTexture);const Me=r.convert(b.depthTexture.format),He=r.convert(b.depthTexture.type);let Ee;b.depthTexture.format===gi?Ee=i.DEPTH_COMPONENT24:b.depthTexture.format===ki&&(Ee=i.DEPTH24_STENCIL8);for(let Se=0;Se<6;Se++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ee,b.width,b.height,0,Me,He,null)}}else ne(b.depthTexture,0);const xe=ee.__webglTexture,be=ve(b),ie=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=b.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===gi)We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,xe,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,xe,0);else if(b.depthTexture.format===ki)We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,xe,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(R){const b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)Oe(b.__webglFramebuffer[q],R,q);else{const q=R.texture.mipmaps;q&&q.length>0?Oe(b.__webglFramebuffer[0],R,0):Oe(b.__webglFramebuffer,R,0)}else if(G){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),_e(b.__webglDepthbuffer[q],R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_e(b.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,b,G){const q=n.get(R);b!==void 0&&me(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&j(R)}function oe(R){const b=R.texture,G=n.get(R),q=n.get(b);R.addEventListener("dispose",x);const ee=R.textures,xe=R.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let ce=0;ce<b.mipmaps.length;ce++)G.__webglFramebuffer[ie][ce]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,ce=ee.length;ie<ce;ie++){const Me=n.get(ee[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&We(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<ee.length;ie++){const ce=ee[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const Me=r.convert(ce.format,ce.colorSpace),He=r.convert(ce.type),Ee=y(ce.internalFormat,Me,He,ce.normalized,ce.colorSpace,R.isXRRenderTarget===!0),Se=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)me(G.__webglFramebuffer[ie][ce],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else me(G.__webglFramebuffer[ie],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(b)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ie=0,ce=ee.length;ie<ce;ie++){const Me=ee[ie],He=n.get(Me);let Ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,He.__webglTexture),Je(Ee,Me),me(G.__webglFramebuffer,R,Me,i.COLOR_ATTACHMENT0+ie,Ee,0),p(Me)&&v(Ee)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Je(ie,b),b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)me(G.__webglFramebuffer[ce],R,b,i.COLOR_ATTACHMENT0,ie,ce);else me(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ie,0);p(b)&&v(ie),t.unbindTexture()}R.depthBuffer&&j(R)}function ue(R){const b=R.textures;for(let G=0,q=b.length;G<q;G++){const ee=b[G];if(p(ee)){const xe=T(R),be=n.get(ee).__webglTexture;t.bindTexture(xe,be),v(xe),t.unbindTexture()}}}const te=[],fe=[];function ye(R){if(R.samples>0){if(We(R)===!1){const b=R.textures,G=R.width,q=R.height;let ee=i.COLOR_BUFFER_BIT;const xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),ie=b.length>1;if(ie)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const ce=R.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);const He=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,ee,i.NEAREST),l===!0&&(te.length=0,fe.length=0,te.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(te.push(xe),fe.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);const He=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function We(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function D(R){const b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function ut(R,b){const G=R.colorSpace,q=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ba&&G!==Ci&&(lt.getTransfer(G)===_t?(q!==Bn||ee!==yn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),b}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=k,this.getTextureUnits=U,this.setTextureUnits=H,this.setTexture2D=ne,this.setTexture2DArray=Y,this.setTexture3D=re,this.setTextureCube=se,this.rebindTextures=ae,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=me,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function py(i,e){function t(n,s=Ci){let r;const a=lt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return i.BYTE;if(n===ud)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===pd)return i.RGB;if(n===Bn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===md)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Ta||n===wa||n===Ea||n===Aa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===vl||n===xl||n===yl||n===Oa||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===Tl||n===wl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Il||n===Nl||n===Dl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Fl||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Fa||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`;class _y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vy extends Yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new _y,p={},v=t.getContextAttributes();let T=null,y=null;const S=[],M=[],A=new de;let x=null,E=null;const C=new un;C.viewport=new Nt;const I=new un;I.viewport=new Nt;const N=[C,I],k=new T0;let U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=S[K];return Q===void 0&&(Q=new Mo,S[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=S[K];return Q===void 0&&(Q=new Mo,S[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=S[K];return Q===void 0&&(Q=new Mo,S[K]=Q),Q.getHandSpace()};function $(K){const Q=M.indexOf(K.inputSource);if(Q===-1)return;const J=S[Q];J!==void 0&&(J.update(K.inputSource,K.frame,c||a),J.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ne);for(let K=0;K<S.length;K++){const Q=M[K];Q!==null&&(M[K]=null,S[K].disconnect(Q))}U=null,H=null,g.reset();for(const K in p)delete p[K];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),E!==null){const K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ge=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?ki:gi,ge=v.stencil?yr:si);const _e={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new hn(h.textureWidth,h.textureHeight,{format:Bn,type:yn,depthTexture:new Sr(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(K){for(let Q=0;Q<K.removed.length;Q++){const J=K.removed[Q],ge=M.indexOf(J);ge>=0&&(M[ge]=null,S[ge].disconnect(J))}for(let Q=0;Q<K.added.length;Q++){const J=K.added[Q];let ge=M.indexOf(J);if(ge===-1){for(let _e=0;_e<S.length;_e++)if(_e>=M.length){M.push(J),ge=_e;break}else if(M[_e]===null){M[_e]=J,ge=_e;break}if(ge===-1)break}const me=S[ge];me&&me.connect(J)}}const Y=new L,re=new L;function se(K,Q,J){Y.setFromMatrixPosition(Q.matrixWorld),re.setFromMatrixPosition(J.matrixWorld);const ge=Y.distanceTo(re),me=Q.projectionMatrix.elements,_e=J.projectionMatrix.elements,Oe=me[14]/(me[10]-1),j=me[14]/(me[10]+1),ae=(me[9]+1)/me[5],oe=(me[9]-1)/me[5],ue=(me[8]-1)/me[0],te=(_e[8]+1)/_e[0],fe=Oe*ue,ye=Oe*te,ve=ge/(-ue+te),We=ve*-ue;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(We),K.translateZ(ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),me[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const D=Oe+ve,ut=j+ve,tt=fe-We,R=ye+(ge-We),b=ae*j/ut*D,G=oe*j/ut*D;K.projectionMatrix.makePerspective(tt,R,b,G,D,ut),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ue(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,J=K.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(J=g.depthFar)),k.near=I.near=C.near=Q,k.far=I.far=C.far=J,(U!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,H=k.far),k.layers.mask=K.layers.mask|6,C.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;const ge=K.parent,me=k.cameras;Ue(k,ge);for(let _e=0;_e<me.length;_e++)Ue(me[_e],ge);me.length===2?se(k,C,I):k.projectionMatrix.copy(C.projectionMatrix),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),Pe(K,k,ge)};function Pe(K,Q,J){J===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ls*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(K){return p[K]};let $e=null;function Je(K,Q){if(u=Q.getViewerPose(c||a),m=Q,u!==null){const J=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ge=!1;J.length!==k.cameras.length&&(k.cameras.length=0,ge=!0);for(let j=0;j<J.length;j++){const ae=J[j];let oe=null;if(f!==null)oe=f.getViewport(ae);else{const te=d.getViewSubImage(h,ae);oe=te.viewport,j===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ue=N[j];ue===void 0&&(ue=new un,ue.layers.enable(j),ue.viewport=new Nt,N[j]=ue),ue.matrix.fromArray(ae.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ae.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(oe.x,oe.y,oe.width,oe.height),j===0&&(k.matrix.copy(ue.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ge===!0&&k.cameras.push(ue)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const j=d.getDepthInformation(J[0]);j&&j.isValid&&j.texture&&g.init(j,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let j=0;j<J.length;j++){const ae=J[j].camera;if(ae){let oe=p[ae];oe||(oe=new wd,p[ae]=oe);const ue=d.getCameraImage(ae);oe.sourceTexture=ue}}}}for(let J=0;J<S.length;J++){const ge=M[J],me=S[J];ge!==null&&me!==void 0&&me.update(ge,Q,c||a)}$e&&$e(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const it=new zd;it.setAnimationLoop(Je),this.setAnimationLoop=function(K){$e=K},this.dispose=function(){}}}const xy=new pt,qd=new Ke;qd.set(-1,0,0,0,1,0,0,0,1);function yy(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ud(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),T=v.envMap,y=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;n.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",v));const A=S.program;n.updateUBOMapping(y,A);const x=e.render.frame;r[y.id]!==x&&(h(y),r[y.id]=x)}function u(y){const S=d();y.__bindingPointIndex=S;const M=i.createBuffer(),A=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return ct("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,E=M.length;x<E;x++){const C=M[x];if(Array.isArray(C))for(let I=0,N=C.length;I<N;I++)f(C[I],x,I,A);else f(C,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,M,A){if(_(y,S,M,A)===!0){const x=y.__offset,E=y.value;if(Array.isArray(E)){let C=0;for(let I=0;I<E.length;I++){const N=E[I],k=p(N);m(N,y.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function m(y,S,M){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,M)}function _(y,S,M,A){const x=y.value,E=S+"_"+M;if(A[E]===void 0)return typeof x=="number"||typeof x=="boolean"?A[E]=x:ArrayBuffer.isView(x)?A[E]=x.slice():A[E]=x.clone(),!0;{const C=A[E];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return A[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function g(y){const S=y.uniforms;let M=0;const A=16;for(let E=0,C=S.length;E<C;E++){const I=Array.isArray(S[E])?S[E]:[S[E]];for(let N=0,k=I.length;N<k;N++){const U=I[N],H=Array.isArray(U.value)?U.value:[U.value];for(let $=0,V=H.length;$<V;$++){const ne=H[$],Y=p(ne),re=M%A,se=re%Y.boundary,Ue=re+se;M+=se,Ue!==0&&A-Ue<Y.storage&&(M+=A-Ue),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=Y.storage}}}const x=M%A;return x>0&&(M+=A-x),y.__size=M,y.__cache={},this}function p(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),S}function v(y){const S=y.target;S.removeEventListener("dispose",v);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:T}}const My=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function Sy(){return Jn===null&&(Jn=new Am(My,16,16,Wi,_n),Jn.name="DFG_LUT",Jn.minFilter=rn,Jn.magFilter=rn,Jn.wrapS=Fn,Jn.wrapT=Fn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class Yd{constructor(e={}){const{canvas:t=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=f,g=new Set([Sc,Mc,bc]),p=new Set([yn,si,xr,yr,xc,yc]),v=new Uint32Array(4),T=new Int32Array(4),y=new L;let S=null,M=null;const A=[],x=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,N=null,k=null,U=null,H=null;this._outputColorSpace=$t;let $=0,V=0,ne=null,Y=-1,re=null;const se=new Nt,Ue=new Nt;let Pe=null;const $e=new Ze(0);let Je=0,it=t.width,K=t.height,Q=1,J=null,ge=null;const me=new Nt(0,0,it,K),_e=new Nt(0,0,it,K);let Oe=!1;const j=new Lc;let ae=!1,oe=!1;const ue=new pt,te=new L,fe=new Nt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function We(){return ne===null?Q:1}let D=n;function ut(w,B){return t.getContext(w,B)}let tt,R,b,G,q,ee,xe,be,ie,ce,Me,He,Ee,Se,Ge,Xe,je,z,Te,le,we,Le,pe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hc}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",In,!1),D===null){const B="webgl2";if(D=ut(B,w),D===null)throw ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(w){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",In,!1),ct("WebGLRenderer: "+w.message),w}function Ve(){tt=new Sv(D),tt.init(),we=new py(D,tt),R=new fv(D,tt,e,we),b=new dy(D,tt),R.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),k=D.createFramebuffer(),U=D.createFramebuffer(),H=D.createFramebuffer(),G=new Ev(D),q=new jx,ee=new fy(D,tt,b,q,R,we,G),xe=new Mv(C),be=new C0(D),Le=new hv(D,be),ie=new Tv(D,be,G,Le),ce=new Cv(D,ie,be,Le,G),z=new Av(D,R,ee),Ge=new pv(q),Me=new Kx(C,xe,tt,R,Le,Ge),He=new yy(C,q),Ee=new ey,Se=new ay(tt),je=new uv(C,xe,b,ce,m,l),Xe=new hy(C,ce,R),pe=new by(D,G,R,b),Te=new dv(D,tt,G),le=new wv(D,tt,G),G.programs=Me.programs,C.capabilities=R,C.extensions=tt,C.properties=q,C.renderLists=Ee,C.shadowMap=Xe,C.state=b,C.info=G}_!==yn&&(E=new Pv(_,t.width,t.height,o,s,r));const ze=new vy(C,D);this.xr=ze,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(it,K,!1))},this.getSize=function(w){return w.set(it,K)},this.setSize=function(w,B,Z=!0){if(ze.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}it=w,K=B,t.width=Math.floor(w*Q),t.height=Math.floor(B*Q),Z===!0&&(t.style.width=w+"px",t.style.height=B+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(it*Q,K*Q).floor()},this.setDrawingBufferSize=function(w,B,Z){it=w,K=B,Q=Z,t.width=Math.floor(w*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===yn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(me)},this.setViewport=function(w,B,Z,W){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,B,Z,W),b.viewport(se.copy(me).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(_e)},this.setScissor=function(w,B,Z,W){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,B,Z,W),b.scissor(Ue.copy(_e).multiplyScalar(Q).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){b.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Z=!0){let W=0;if(w){let X=!1;if(ne!==null){const Re=ne.texture.format;X=g.has(Re)}if(X){const Re=ne.texture.type,Ne=p.has(Re),Ce=je.getClearColor(),Fe=je.getClearAlpha(),ke=Ce.r,Qe=Ce.g,st=Ce.b;Ne?(v[0]=ke,v[1]=Qe,v[2]=st,v[3]=Fe,D.clearBufferuiv(D.COLOR,0,v)):(T[0]=ke,T[1]=Qe,T[2]=st,T[3]=Fe,D.clearBufferiv(D.COLOR,0,T))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",In,!1),je.dispose(),Ee.dispose(),Se.dispose(),q.dispose(),xe.dispose(),ce.dispose(),Le.dispose(),pe.dispose(),Me.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",ou),ze.removeEventListener("sessionend",lu),Li.stop()};function Et(w){w.preventDefault(),ka("WebGLRenderer: Context Lost."),I=!0}function mt(){ka("WebGLRenderer: Context Restored."),I=!1;const w=G.autoReset,B=Xe.enabled,Z=Xe.autoUpdate,W=Xe.needsUpdate,X=Xe.type;Ve(),G.autoReset=w,Xe.enabled=B,Xe.autoUpdate=Z,Xe.needsUpdate=W,Xe.type=X}function In(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qn(w){const B=w.target;B.removeEventListener("dispose",qn),Lf(B)}function Lf(w){If(w),q.remove(w)}function If(w){const B=q.get(w).programs;B!==void 0&&(B.forEach(function(Z){Me.releaseProgram(Z)}),w.isShaderMaterial&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Z,W,X,Re){B===null&&(B=ye);const Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=Uf(w,B,Z,W,X);b.setMaterial(W,Ne);let Fe=Z.index,ke=1;if(W.wireframe===!0){if(Fe=ie.getWireframeAttribute(Z),Fe===void 0)return;ke=2}const Qe=Z.drawRange,st=Z.attributes.position;let Be=Qe.start*ke,gt=(Qe.start+Qe.count)*ke;Re!==null&&(Be=Math.max(Be,Re.start*ke),gt=Math.min(gt,(Re.start+Re.count)*ke)),Fe!==null?(Be=Math.max(Be,0),gt=Math.min(gt,Fe.count)):st!=null&&(Be=Math.max(Be,0),gt=Math.min(gt,st.count));const zt=gt-Be;if(zt<0||zt===1/0)return;Le.setup(X,W,Ce,Z,Fe);let Ct,Tt=Te;if(Fe!==null&&(Ct=be.get(Fe),Tt=le,Tt.setIndex(Ct)),X.isMesh)W.wireframe===!0?(b.setLineWidth(W.wireframeLinewidth*We()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(X.isLine){let en=W.linewidth;en===void 0&&(en=1),b.setLineWidth(en*We()),X.isLineSegments?Tt.setMode(D.LINES):X.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else X.isPoints?Tt.setMode(D.POINTS):X.isSprite&&Tt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const en=X._multiDrawStarts,Ie=X._multiDrawCounts,on=X._multiDrawCount,ht=Fe?be.get(Fe).bytesPerElement:1,Mn=q.get(W).currentProgram.getUniforms();for(let Yn=0;Yn<on;Yn++)Mn.setValue(D,"_gl_DrawID",Yn),Tt.render(en[Yn]/ht,Ie[Yn])}else if(X.isInstancedMesh)Tt.renderInstances(Be,zt,X.count);else if(Z.isInstancedBufferGeometry){const en=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,en);Tt.renderInstances(Be,zt,Ie)}else Tt.render(Be,zt)};function au(w,B,Z,W){N!==null&&w.isNodeMaterial&&N.setObject(W,w),ae===!0&&Ge.setState(w,Z,!1),w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,kr(w,B,W),w.side=mi,w.needsUpdate=!0,kr(w,B,W),w.side=sn):kr(w,B,W)}this.compile=function(w,B,Z=null){Z===null&&(Z=w),N!==null&&N.renderStart(w,B,Z),M=Se.get(Z),M.init(B),x.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),w!==Z&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),oe=this.localClippingEnabled,ae=Ge.init(this.clippingPlanes,oe),ae===!0&&Ge.setGlobalState(this.clippingPlanes,B),N!==null&&Xe.render(M.state.shadowsArray,Z,B);const W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Re=X.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){const Ce=Re[Ne];au(Ce,Z,B,X),W.add(Ce)}else au(Re,Z,B,X),W.add(Re)}),M=x.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(w,B,Z=null){const W=this.compile(w,B,Z);return new Promise(X=>{function Re(){if(W.forEach(function(Ne){const Fe=q.get(Ne).currentProgram;(Fe===void 0||Fe.isReady())&&W.delete(Ne)}),W.size===0){X(w);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let uo=null;function Nf(w){uo&&uo(w)}function ou(){Li.stop()}function lu(){Li.start()}const Li=new zd;Li.setAnimationLoop(Nf),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){uo=w,ze.setAnimationLoop(w),w===null?Li.stop():Li.start()},ze.addEventListener("sessionstart",ou),ze.addEventListener("sessionend",lu),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(w,B);const Z=ze.enabled===!0&&ze.isPresenting===!0,W=E!==null&&(ne===null||Z)&&E.begin(C,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(B),B=ze.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,ne),M=Se.get(w,x.length),M.init(B),M.state.textureUnits=ee.getTextureUnits(),x.push(M),ue.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(ue,ei,B.reversedDepth),oe=this.localClippingEnabled,ae=Ge.init(this.clippingPlanes,oe),S=Ee.get(w,A.length),S.init(),A.push(S),ze.enabled===!0&&ze.isPresenting===!0){const Ne=C.xr.getDepthSensingMesh();Ne!==null&&ho(Ne,B,-1/0,C.sortObjects)}ho(w,B,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(J,ge),ve=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ve&&je.addToRenderList(S,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ge.beginShadows();const X=M.state.shadowsArray;if(Xe.render(X,w,B),ae===!0&&Ge.endShadows(),(W&&E.hasRenderPass())===!1){const Ne=S.opaque,Ce=S.transmissive;if(M.setupLights(),B.isArrayCamera){const Fe=B.cameras;if(Ce.length>0)for(let ke=0,Qe=Fe.length;ke<Qe;ke++){const st=Fe[ke];uu(Ne,Ce,w,st)}ve&&je.render(w);for(let ke=0,Qe=Fe.length;ke<Qe;ke++){const st=Fe[ke];cu(S,w,st,st.viewport)}}else Ce.length>0&&uu(Ne,Ce,w,B),ve&&je.render(w),cu(S,w,B)}ne!==null&&V===0&&(ee.updateMultisampleRenderTarget(ne),ee.updateRenderTargetMipmap(ne)),W&&E.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),Le.resetDefaultState(),Y=-1,re=null,x.pop(),x.length>0?(M=x[x.length-1],ee.setTextureUnits(M.state.textureUnits),ae===!0&&Ge.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,N!==null&&N.renderEnd()};function ho(w,B,Z,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLightProbeGrid)M.pushLightProbeGrid(w);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(j)){W&&fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);const Ne=ce.update(w),Ce=w.material;Ce.visible&&S.push(w,Ne,Ce,Z,fe.z,null,B)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(j))){const Ne=ce.update(w),Ce=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),fe.copy(w.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),fe.copy(Ne.boundingSphere.center)),fe.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(Ce)){const Fe=Ne.groups;for(let ke=0,Qe=Fe.length;ke<Qe;ke++){const st=Fe[ke],Be=Ce[st.materialIndex];Be&&Be.visible&&S.push(w,Ne,Be,Z,fe.z,st,B)}}else Ce.visible&&S.push(w,Ne,Ce,Z,fe.z,null,B)}}const Re=w.children;for(let Ne=0,Ce=Re.length;Ne<Ce;Ne++)ho(Re[Ne],B,Z,W)}function cu(w,B,Z,W){const{opaque:X,transmissive:Re,transparent:Ne}=w;M.setupLightsView(Z),ae===!0&&Ge.setGlobalState(C.clippingPlanes,Z),W&&b.viewport(se.copy(W)),X.length>0&&zr(X,B,Z),Re.length>0&&zr(Re,B,Z),Ne.length>0&&zr(Ne,B,Z),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function uu(w,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){const Be=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:Be?_n:yn,minFilter:zi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Re=M.state.transmissionRenderTarget[W.id],Ne=W.viewport||se;Re.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);const Ce=C.getRenderTarget(),Fe=C.getActiveCubeFace(),ke=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor($e),Je=C.getClearAlpha(),Je<1&&C.setClearColor(16777215,.5),C.clear(),ve&&je.render(Z);const Qe=C.toneMapping;C.toneMapping=Gn;const st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ae===!0&&Ge.setGlobalState(C.clippingPlanes,W),zr(w,Z,W),ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let gt=0,zt=B.length;gt<zt;gt++){const Ct=B[gt],{object:Tt,geometry:en,material:Ie,group:on}=Ct;if(Ie.side===sn&&Tt.layers.test(W.layers)){const ht=Ie.side;Ie.side=gn,Ie.needsUpdate=!0,hu(Tt,Z,W,en,Ie,on),Ie.side=ht,Ie.needsUpdate=!0,Be=!0}}Be===!0&&(ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ce,Fe,ke),C.setClearColor($e,Je),st!==void 0&&(W.viewport=st),C.toneMapping=Qe}function zr(w,B,Z){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Re=w.length;X<Re;X++){const Ne=w[X],{object:Ce,geometry:Fe,group:ke}=Ne;let Qe=Ne.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),Ce.layers.test(Z.layers)&&hu(Ce,B,Z,Fe,Qe,ke)}}function hu(w,B,Z,W,X,Re){N!==null&&X.isNodeMaterial&&N.setObject(w,X),w.onBeforeRender(C,B,Z,W,X,Re),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,B,Z,W,w,Re),X.transparent===!0&&X.side===sn&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,C.renderBufferDirect(Z,B,W,X,w,Re),X.side=mi,X.needsUpdate=!0,C.renderBufferDirect(Z,B,W,X,w,Re),X.side=sn):C.renderBufferDirect(Z,B,W,X,w,Re),w.onAfterRender(C,B,Z,W,X,Re)}function kr(w,B,Z){B.isScene!==!0&&(B=ye);const W=q.get(w),X=M.state.lights,Re=M.state.shadowsArray,Ne=X.state.version,Ce=Me.getParameters(w,X.state,Re,B,Z,M.state.lightProbeGridArray),Fe=Me.getProgramCacheKey(Ce);let ke=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=xe.get(w.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",qn),ke=new Map,W.programs=ke);let st=ke.get(Fe);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Ne)return fu(w,Ce),st}else Ce.uniforms=Me.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Z,Ce),w.onBeforeCompile(Ce,C),st=Me.acquireProgram(Ce,Fe),ke.set(Fe,st),W.uniforms=Ce.uniforms;const Be=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),fu(w,Ce),W.needsLights=Ff(w),W.lightsStateVersion=Ne,W.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=M.state.lightProbeGridArray.length>0,W.currentProgram=st,W.uniformsList=null,st}function du(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Ca.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function fu(w,B){const Z=q.get(w);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Df(w,B){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;y.setFromMatrixPosition(B.matrixWorld);for(let Z=0,W=w.length;Z<W;Z++){const X=w[Z];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function Uf(w,B,Z,W,X){B.isScene!==!0&&(B=ye),ee.resetTextureUnits();const Re=B.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Ce=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:lt.workingColorSpace,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ke=xe.get(W.envMap||Ne,Fe),Qe=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!Z.morphAttributes.position,gt=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color;let Ct=Gn;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ct=C.toneMapping);const Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,en=Tt!==void 0?Tt.length:0,Ie=q.get(W),on=M.state.lights;if(ae===!0&&(oe===!0||w!==re)){const At=w===re&&W.id===Y;Ge.setState(W,w,At)}let ht=!1;W.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==on.state.version||Ie.outputColorSpace!==Ce||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==ke||W.fog===!0&&Ie.fog!==Re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Ge.numPlanes||Ie.numIntersection!==Ge.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==st||Ie.morphTargets!==Be||Ie.morphNormals!==gt||Ie.morphColors!==zt||Ie.toneMapping!==Ct||Ie.morphTargetsCount!==en||!!Ie.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Ie.__version=W.version);let Mn=Ie.currentProgram;ht===!0&&(Mn=kr(W,B,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Mn,Ie));let Yn=!1,vi=!1,Zi=!1;const Mt=Mn.getUniforms(),Ot=Ie.uniforms;if(b.useProgram(Mn.program)&&(Yn=!0,vi=!0,Zi=!0),W.id!==Y&&(Y=W.id,vi=!0),Ie.needsLights){const At=Df(M.state.lightProbeGridArray,X);Ie.lightProbeGrid!==At&&(Ie.lightProbeGrid=At,vi=!0)}if(Yn||re!==w){b.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Mt.setValue(D,"projectionMatrix",w.projectionMatrix),Mt.setValue(D,"viewMatrix",w.matrixWorldInverse);const yi=Mt.map.cameraPosition;yi!==void 0&&yi.setValue(D,te.setFromMatrixPosition(w.matrixWorld)),R.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,vi=!0,Zi=!0)}if(Ie.needsLights&&(on.state.sunShadowMap.length>0&&Mt.setValue(D,"sunShadowMap",on.state.sunShadowMap,ee),on.state.directionalShadowMap.length>0&&Mt.setValue(D,"directionalShadowMap",on.state.directionalShadowMap,ee),on.state.spotShadowMap.length>0&&Mt.setValue(D,"spotShadowMap",on.state.spotShadowMap,ee),on.state.pointShadowMap.length>0&&Mt.setValue(D,"pointShadowMap",on.state.pointShadowMap,ee)),X.isSkinnedMesh){Mt.setOptional(D,X,"bindMatrix"),Mt.setOptional(D,X,"bindMatrixInverse");const At=X.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Mt.setValue(D,"boneTexture",At.boneTexture,ee))}X.isBatchedMesh&&(Mt.setOptional(D,X,"batchingTexture"),Mt.setValue(D,"batchingTexture",X._matricesTexture,ee),Mt.setOptional(D,X,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",X._indirectTexture,ee),Mt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",X._colorsTexture,ee));const xi=Z.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&z.update(X,Z,Mn),(vi||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,Mt.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ot.envMapIntensity.value=B.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Sy()),vi){if(Mt.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Of(Ot,Zi),Re&&W.fog===!0&&He.refreshFogUniforms(Ot,Re),He.refreshMaterialUniforms(Ot,W,Q,K,M.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.lightProbeGrid){const At=Ie.lightProbeGrid;Ot.probesSH.value=At.texture,Ot.probesMin.value.copy(At.boundingBox.min),Ot.probesMax.value.copy(At.boundingBox.max),Ot.probesResolution.value.copy(At.resolution)}Ca.upload(D,du(Ie),Ot,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ca.upload(D,du(Ie),Ot,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(D,"center",X.center),Mt.setValue(D,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(D,"normalMatrix",X.normalMatrix),Mt.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const At=W.uniformsGroups;for(let yi=0,Ki=At.length;yi<Ki;yi++){const mu=At[yi];pe.update(mu,Mn),pe.bind(mu,Mn)}}return Mn}function Of(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Ff(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,B,Z){const W=q.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(w.texture).__webglTexture=B,q.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const Z=q.get(w);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Z=0){ne=w,$=B,V=Z;let W=null,X=!1,Re=!1;if(w){const Ce=q.get(w);if(Ce.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(D.FRAMEBUFFER,Ce.__webglFramebuffer),se.copy(w.viewport),Ue.copy(w.scissor),Pe=w.scissorTest,b.viewport(se),b.scissor(Ue),b.setScissorTest(Pe),Y=-1;return}else if(Ce.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(Ce.__hasExternalTextures)ee.rebindTextures(w,q.get(w.texture).__webglTexture,q.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Qe=w.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&q.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Re=!0);const ke=q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?W=ke[B][Z]:W=ke[B],X=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?W=q.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[Z]:W=ke,se.copy(w.viewport),Ue.copy(w.scissor),Pe=w.scissorTest}else se.copy(me).multiplyScalar(Q).floor(),Ue.copy(_e).multiplyScalar(Q).floor(),Pe=Oe;if(Z!==0&&(W=k),b.bindFramebuffer(D.FRAMEBUFFER,W)&&b.drawBuffers(w,W),b.viewport(se),b.scissor(Ue),b.setScissorTest(Pe),X){const Ce=q.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,Z)}else if(Re){const Ce=B;for(let Fe=0;Fe<w.textures.length;Fe++){const ke=q.get(w.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,Z,Ce)}}else if(w!==null&&Z!==0){const Ce=q.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,Z)}Y=-1};function pu(w){const B=q.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=R.textureFormatReadable(w.format),B.__typeReadable=R.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Z,W,X,Re,Ne,Ce=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe){b.bindFramebuffer(D.FRAMEBUFFER,Fe);try{const ke=w.textures[Ce],Qe=ke.format,st=ke.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce);const Be=pu(ke);if(Be.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&Z>=0&&Z<=w.height-X&&D.readPixels(B,Z,W,X,we.convert(Qe),we.convert(st),Re)}finally{const ke=ne!==null?q.get(ne).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,B,Z,W,X,Re,Ne,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe)if(B>=0&&B<=w.width-W&&Z>=0&&Z<=w.height-X){b.bindFramebuffer(D.FRAMEBUFFER,Fe);const ke=w.textures[Ce],Qe=ke.format,st=ke.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce);const Be=pu(ke);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,gt),D.bufferData(D.PIXEL_PACK_BUFFER,Re.byteLength,D.STREAM_READ),D.readPixels(B,Z,W,X,we.convert(Qe),we.convert(st),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const zt=ne!==null?q.get(ne).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,zt);const Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gp(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,gt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Re),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(gt),D.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Z=0){const W=Math.pow(2,-Z),X=Math.floor(w.image.width*W),Re=Math.floor(w.image.height*W),Ne=B!==null?B.x:0,Ce=B!==null?B.y:0;ee.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ne,Ce,X,Re),b.unbindTexture()},this.copyTextureToTexture=function(w,B,Z=null,W=null,X=0,Re=0){let Ne,Ce,Fe,ke,Qe,st,Be,gt,zt;const Ct=w.isCompressedTexture?w.mipmaps[Re]:w.image;if(Z!==null)Ne=Z.max.x-Z.min.x,Ce=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,Qe=Z.min.y,st=Z.isBox3?Z.min.z:0;else{const Ot=Math.pow(2,-X);Ne=Math.floor(Ct.width*Ot),Ce=Math.floor(Ct.height*Ot),w.isDataArrayTexture?Fe=Ct.depth:w.isData3DTexture?Fe=Math.floor(Ct.depth*Ot):Fe=1,ke=0,Qe=0,st=0}W!==null?(Be=W.x,gt=W.y,zt=W.z):(Be=0,gt=0,zt=0);const Tt=we.convert(B.format),en=we.convert(B.type);let Ie;B.isData3DTexture?(ee.setTexture3D(B,0),Ie=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Ie=D.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Ie=D.TEXTURE_2D),b.activeTexture(D.TEXTURE0),b.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),b.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),b.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const on=b.getParameter(D.UNPACK_ROW_LENGTH),ht=b.getParameter(D.UNPACK_IMAGE_HEIGHT),Mn=b.getParameter(D.UNPACK_SKIP_PIXELS),Yn=b.getParameter(D.UNPACK_SKIP_ROWS),vi=b.getParameter(D.UNPACK_SKIP_IMAGES);b.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),b.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),b.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),b.pixelStorei(D.UNPACK_SKIP_IMAGES,st);const Zi=w.isDataArrayTexture||w.isData3DTexture,Mt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const Ot=q.get(w),xi=q.get(B),At=q.get(Ot.__renderTarget),yi=q.get(xi.__renderTarget);b.bindFramebuffer(D.READ_FRAMEBUFFER,At.__webglFramebuffer),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let Ki=0;Ki<Fe;Ki++)Zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(w).__webglTexture,X,st+Ki),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(B).__webglTexture,Re,zt+Ki)),D.blitFramebuffer(ke,Qe,Ne,Ce,Be,gt,Ne,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||q.has(w)){const Ot=q.get(w),xi=q.get(B);b.bindFramebuffer(D.READ_FRAMEBUFFER,U),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let At=0;At<Fe;At++)Zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,X,st+At):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ot.__webglTexture,X),Mt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xi.__webglTexture,Re,zt+At):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xi.__webglTexture,Re),X!==0?D.blitFramebuffer(ke,Qe,Ne,Ce,Be,gt,Ne,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):Mt?D.copyTexSubImage3D(Ie,Re,Be,gt,zt+At,ke,Qe,Ne,Ce):D.copyTexSubImage2D(Ie,Re,Be,gt,ke,Qe,Ne,Ce);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Mt?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ie,Re,Be,gt,zt,Ne,Ce,Fe,Tt,en,Ct.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,Re,Be,gt,zt,Ne,Ce,Fe,Tt,Ct.data):D.texSubImage3D(Ie,Re,Be,gt,zt,Ne,Ce,Fe,Tt,en,Ct):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Re,Be,gt,Ne,Ce,Tt,en,Ct.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Re,Be,gt,Ct.width,Ct.height,Tt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,Re,Be,gt,Ne,Ce,Tt,en,Ct);b.pixelStorei(D.UNPACK_ROW_LENGTH,on),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht),b.pixelStorei(D.UNPACK_SKIP_PIXELS,Mn),b.pixelStorei(D.UNPACK_SKIP_ROWS,Yn),b.pixelStorei(D.UNPACK_SKIP_IMAGES,vi),Re===0&&B.generateMipmaps&&D.generateMipmap(Ie),b.unbindTexture()},this.initRenderTarget=function(w){q.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),b.unbindTexture()},this.resetState=function(){$=0,V=0,ne=null,b.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const Ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ty=new Qa(-1,1,1,-1,0,1);class wy extends Lt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const Ey=new wy;class kc{constructor(e){this._mesh=new ft(Ey,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ay extends Bs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cr.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new kc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ch extends Bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Cy extends Bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ry{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ay(Ra),this.copyPass.material.blending=ti,this.timer=new w0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ch!==void 0&&(a instanceof Ch?n=!0:a instanceof Cy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Py extends Bs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ly={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Us extends Bs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(r,a,{type:_n,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new hn(r,a,{type:_n,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=Ly;this.highPassUniforms=Cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cr.clone(Ra.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,premultipliedAlpha:!0,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new kc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Us.BlurDirectionX=new de(1,0);Us.BlurDirectionY=new de(0,1);const _a={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Iy extends Bs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Cr.clone(_a.uniforms),this.material=new Od({name:_a.name,uniforms:this.uniforms,vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader}),this._fsQuad=new kc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Pi(i=1337){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Wn(i,e,t,{repeat:n=null,anisotropy:s=4,colorSpace:r=!0}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const l=new Rm(a);return r&&(l.colorSpace=$t),n!=null&&(l.wrapS=vr,l.wrapT=vr,l.repeat.set(n[0],n[1])),l.anisotropy=s,l.needsUpdate=!0,l}function Hi(i,e,t,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function no(i,e,t,n,s,r,a=.4,o=1.8){for(let l=0;l<s;l+=1){i.fillStyle=r[Math.floor(n()*r.length)];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function $d({seed:i=11,rows:e=8,cols:t=5,palette:n=["#24242e","#2c2935","#1f222b","#34323b","#282b31"],mortar:s="#090d11",moss:r=.22,anisotropy:a=8,repeat:o=[3,2]}={}){return Wn(512,512,(l,c,u)=>{const d=Pi(i);l.fillStyle=s,l.fillRect(0,0,c,u);const h=u/e;for(let m=0;m<e;m+=1){const _=m*h,g=m%2===0?0:-c/t/2,p=c/t;for(let v=-1;v<=t;v+=1){const T=(d()-.5)*8,y=v*p+g+3+T,S=p-6-d()*4,M=h-7-d()*4,A=n[Math.floor(d()*n.length)],x=l.createLinearGradient(y,_,y+S*.25,_+M);x.addColorStop(0,A),x.addColorStop(.55,n[Math.floor(d()*n.length)]),x.addColorStop(1,"#101219"),l.fillStyle=x,Hi(l,y,_+3,S,M,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.055)",l.lineWidth=1.2,l.beginPath(),l.moveTo(y+7,_+8),l.lineTo(y+S-7,_+8+d()*4),l.stroke(),l.strokeStyle="rgba(0,0,0,0.34)",l.beginPath(),l.moveTo(y+4,_+M+1),l.lineTo(y+S-2,_+M+1),l.stroke(),d()<.25&&(l.strokeStyle="rgba(5,7,11,0.62)",l.lineWidth=1+d()*1.2,l.beginPath(),l.moveTo(y+S*(.2+d()*.3),_+4),l.lineTo(y+S*(.35+d()*.3),_+M),l.stroke()),d()<r&&(l.fillStyle="rgba(63, 100, 71, 0.19)",l.beginPath(),l.ellipse(y+S*d(),_+M-3,12+d()*20,4+d()*5,0,0,Math.PI*2),l.fill())}}no(l,c,u,d,1050,["rgba(255,255,255,0.045)","rgba(0,0,0,0.16)","rgba(150,158,164,0.04)"],.4,1.9);const f=l.createRadialGradient(c/2,u/2,50,c/2,u/2,c*.7);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.26)"),l.fillStyle=f,l.fillRect(0,0,c,u)},{repeat:o,anisotropy:a})}function Ny(i=8){return $d({seed:73,rows:5,cols:4,palette:["#191b23","#202029","#161a21","#25232b","#1b1d25"],mortar:"#06090c",moss:.32,anisotropy:i,repeat:[4,4]})}function Dy(i=8){return Wn(512,256,(e,t,n)=>{const s=Pi(403),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#311d12"),r.addColorStop(.5,"#24150e"),r.addColorStop(1,"#1a0e0a"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<90;a+=1){const o=s()*n,l=2+s()*8,c=s()*Math.PI*2;e.strokeStyle=s()>.5?"rgba(103,62,34,0.25)":"rgba(7,4,3,0.3)",e.lineWidth=.6+s()*1.7,e.beginPath();for(let u=0;u<=t;u+=8){const d=o+Math.sin(u*.024+c)*l+Math.sin(u*.071+c*2)*l*.3;u===0?e.moveTo(u,d):e.lineTo(u,d)}e.stroke()}for(let a=0;a<6;a+=1){const o=s()*t,l=s()*n;e.strokeStyle="rgba(8,4,2,0.36)",e.lineWidth=1.4;for(let c=0;c<4;c+=1)e.beginPath(),e.ellipse(o,l,7+c*6,3+c*2.6,.2,0,Math.PI*2),e.stroke()}no(e,t,n,s,280,["rgba(255,221,180,0.045)","rgba(0,0,0,0.14)"],.4,1.4)},{repeat:[2,1],anisotropy:i})}function Uy(i=8){return Wn(1024,1024,(e,t,n)=>{const s=Pi(98),r=e.createRadialGradient(t/2,n/2,50,t/2,n/2,t*.65);r.addColorStop(0,"#16473d"),r.addColorStop(.45,"#0f3b32"),r.addColorStop(1,"#071d1b"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<5200;a+=1){const o=s()*t,l=s()*n,c=1+s()*4.5,u=s()*Math.PI;e.strokeStyle=s()>.5?"rgba(172, 234, 203, 0.025)":"rgba(0, 0, 0, 0.075)",e.lineWidth=.5+s()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(u)*c,l+Math.sin(u)*c),e.stroke()}e.save(),e.translate(t/2,n/2),e.strokeStyle="rgba(233, 195, 116, 0.16)",e.lineWidth=2;for(const a of[390,408,350,250])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<64;a+=1){const o=a/64*Math.PI*2,l=a%4===0?380:394;e.beginPath(),e.moveTo(Math.cos(o)*l,Math.sin(o)*l),e.lineTo(Math.cos(o)*408,Math.sin(o)*408),e.stroke()}e.restore(),no(e,t,n,s,1600,["rgba(255,255,255,0.025)","rgba(0,0,0,0.1)"],.3,1.2)},{anisotropy:i})}function Oy(i,e,t,n,s){i.beginPath();const r=3+Math.floor(s()*3);for(let a=0;a<r;a+=1){const o=2+Math.floor(s()*3);let l=e+(s()-.5)*n,c=t+(s()-.5)*n;i.moveTo(l,c);for(let u=0;u<o;u+=1)l=e+(s()-.5)*n,c=t+(s()-.5)*n,i.lineTo(l,c)}i.stroke()}function Fy(i=8){return Wn(1024,1024,(e,t,n)=>{const s=Pi(711),r=t/2,a=n/2;e.clearRect(0,0,t,n),e.translate(r,a),e.strokeStyle="rgba(232, 191, 108, 0.88)",e.fillStyle="rgba(232, 191, 108, 0.88)",e.shadowColor="rgba(255, 165, 63, 0.95)",e.shadowBlur=18,e.lineCap="round",e.lineJoin="round";for(const[o,l]of[[438,4],[420,1.6],[385,2.2],[300,2.8],[242,1.4],[168,2.5],[88,1.8]])e.lineWidth=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();for(let o=0;o<72;o+=1){const l=o/72*Math.PI*2;e.lineWidth=o%3===0?2.2:1,e.beginPath(),e.moveTo(Math.cos(l)*(o%3===0?385:398),Math.sin(l)*(o%3===0?385:398)),e.lineTo(Math.cos(l)*420,Math.sin(l)*420),e.stroke()}e.lineWidth=2;for(let o=0;o<24;o+=1){const l=o/24*Math.PI*2+.13;e.save(),e.rotate(l),e.translate(0,-348),Oy(e,0,0,36,s),e.restore()}for(const o of[3,3]){e.beginPath();for(let l=0;l<=o;l+=1){const c=l/o*Math.PI*2-Math.PI/2,u=Math.cos(c)*242,d=Math.sin(c)*242;l===0?e.moveTo(u,d):e.lineTo(u,d)}e.lineWidth=2.1,e.stroke(),e.rotate(Math.PI/3)}e.lineWidth=2.2;for(let o=0;o<8;o+=1){const l=o/8*Math.PI*2,c=Math.cos(l)*242,u=Math.sin(l)*242;e.beginPath(),e.arc(c,u,18,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(c,u,6,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(c,u),e.lineTo(Math.cos(l+Math.PI/3)*300,Math.sin(l+Math.PI/3)*300),e.stroke()}e.fillStyle="rgba(143, 227, 255, 0.7)",e.shadowColor="rgba(72, 191, 255, 0.9)";for(let o=0;o<12;o+=1){const l=o/12*Math.PI*2+.3,c=Math.cos(l)*168,u=Math.sin(l)*168;e.save(),e.translate(c,u),e.rotate(l+Math.PI/2),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.restore()}e.setTransform(1,0,0,1,0,0)},{anisotropy:i})}function By(i=8){return Wn(512,768,(e,t,n)=>{const s=Pi(808);e.clearRect(0,0,t,n),Hi(e,0,0,t,n,48),e.save(),e.clip();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"#0c2730"),r.addColorStop(.5,"#09151e"),r.addColorStop(1,"#24152c"),e.fillStyle=r,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n*.46,20,t/2,n*.46,t*.58);a.addColorStop(0,"rgba(72, 178, 198, 0.25)"),a.addColorStop(.55,"rgba(28, 97, 108, 0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2);for(let l=0;l<180;l+=1){const c=s()*Math.PI*2,u=100+s()*260;e.fillStyle=s()>.45?"rgba(238, 206, 140, 0.11)":"rgba(102, 210, 226, 0.1)",e.beginPath(),e.arc(Math.cos(c)*u,Math.sin(c)*u*1.35,1+s()*2.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#d4ad67",e.shadowColor="rgba(226, 182, 102, 0.65)",e.shadowBlur=12,e.lineWidth=7,Hi(e,26,26,t-52,n-52,30),e.stroke(),e.lineWidth=2,Hi(e,45,45,t-90,n-90,22),e.stroke(),e.strokeStyle="rgba(213, 171, 97, 0.5)",e.lineWidth=1.5;for(const l of[62,72])e.beginPath(),e.moveTo(l+80,l),e.lineTo(t-l-80,l),e.moveTo(l,l+90),e.lineTo(l,n-l-90),e.stroke();e.save(),e.translate(t/2,n/2),e.rotate(Math.PI/4),e.strokeStyle="#e0bb78",e.shadowColor="rgba(79, 204, 223, 0.9)",e.shadowBlur=28,e.lineWidth=7,Hi(e,-112,-112,224,224,24),e.stroke(),e.restore(),e.save(),e.translate(t/2,n/2),e.strokeStyle="#f2d694",e.fillStyle="#f2d694",e.shadowColor="rgba(242, 197, 110, 0.75)",e.shadowBlur=18,e.lineWidth=3;for(const l of[124,92,38])e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(c)*38,Math.sin(c)*38),e.lineTo(Math.cos(c)*124,Math.sin(c)*124),e.stroke()}e.beginPath(),e.ellipse(0,0,54,24,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.restore();const o=e.createLinearGradient(0,n*.64,0,n);o.addColorStop(0,"rgba(2, 7, 10, 0)"),o.addColorStop(1,"rgba(2, 7, 10, 0.64)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()},{anisotropy:i})}function zy(i=8){return Wn(512,512,(e,t,n)=>{const s=Pi(327);e.clearRect(0,0,t,n);const r=t/2,a=n/2;e.save(),e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.clip();const o=e.createRadialGradient(r,a,12,r,a,250);o.addColorStop(0,"#ffe6a1"),o.addColorStop(.18,"#f4a852"),o.addColorStop(.45,"#477fb2"),o.addColorStop(.8,"#2d397f"),o.addColorStop(1,"#231636"),e.fillStyle=o,e.fillRect(0,0,t,n);const l=["#f5c15f","#e97f47","#4dbbcf","#3e63bb","#8a5bb8","#2b7e8a","#f2d896","#bc5a5a"];for(let c=0;c<4;c+=1){const u=44+c*46,d=u+46,h=[10,14,18,22][c];for(let f=0;f<h;f+=1){const m=f/h*Math.PI*2,_=(f+1)/h*Math.PI*2;e.beginPath(),e.arc(r,a,d,m,_),e.arc(r,a,u,_,m,!0),e.closePath(),e.fillStyle=l[Math.floor(s()*l.length)],e.globalAlpha=.35+s()*.5,e.fill(),e.globalAlpha=1,e.strokeStyle="rgba(7, 8, 16, 0.9)",e.lineWidth=5,e.stroke()}}e.strokeStyle="rgba(5, 6, 12, 0.94)";for(let c=0;c<12;c+=1){const u=c/12*Math.PI*2;e.lineWidth=c%2===0?12:6,e.beginPath(),e.moveTo(r+Math.cos(u)*24,a+Math.sin(u)*24),e.lineTo(r+Math.cos(u)*250,a+Math.sin(u)*250),e.stroke()}e.restore(),e.strokeStyle="#11101a",e.lineWidth=20,e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 229, 165, 0.75)",e.beginPath(),e.arc(r,a,16,0,Math.PI*2),e.fill()},{anisotropy:i})}function va(i=0,e=8){const t=[["#291521","#100b14","#d0a55c"],["#0e2628","#081315","#c6aa72"],["#241828","#0b0912","#d3b171"]],[n,s,r]=t[i%t.length];return Wn(256,512,(a,o,l)=>{const c=Pi(100+i*37),u=a.createLinearGradient(0,0,o,l);u.addColorStop(0,n),u.addColorStop(1,s),a.fillStyle=u,a.fillRect(0,0,o,l);for(let f=0;f<130;f+=1)a.strokeStyle="rgba(255,255,255,0.025)",a.beginPath(),a.moveTo(c()*o,0),a.lineTo(c()*o,l),a.stroke();const d=a.createLinearGradient(0,0,o,0);d.addColorStop(0,"rgba(0,0,0,0.5)"),d.addColorStop(.2,"rgba(255,255,255,0.045)"),d.addColorStop(.5,"rgba(0,0,0,0)"),d.addColorStop(.8,"rgba(255,255,255,0.035)"),d.addColorStop(1,"rgba(0,0,0,0.54)"),a.fillStyle=d,a.fillRect(0,0,o,l),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(16,18,o-32,l-44),a.strokeStyle="rgba(229,191,118,0.3)",a.lineWidth=1.4,a.strokeRect(26,28,o-52,l-64),a.save(),a.translate(o/2,l*.43),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=4,a.globalAlpha=.82,a.beginPath(),a.moveTo(0,-102),a.lineTo(60,0),a.lineTo(0,102),a.lineTo(-60,0),a.closePath(),a.stroke(),a.beginPath(),a.arc(0,0,43,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,-33),a.lineTo(10,-10),a.lineTo(35,0),a.lineTo(10,10),a.lineTo(0,33),a.lineTo(-10,10),a.lineTo(-35,0),a.lineTo(-10,-10),a.closePath(),a.fill(),a.restore(),a.fillStyle=r,a.globalAlpha=.6,a.beginPath();const h=l-24;a.moveTo(o/2,h+14),a.lineTo(o/2+22,h),a.lineTo(o/2,h-14),a.lineTo(o/2-22,h),a.closePath(),a.fill(),a.globalAlpha=1},{anisotropy:e})}function ky(i=8){return Wn(256,320,(e,t,n)=>{e.fillStyle="#31181c",e.fillRect(0,0,t,n),e.strokeStyle="#c7a45f",e.lineWidth=6,e.strokeRect(16,16,t-32,n-32),e.lineWidth=2,e.beginPath(),e.arc(t/2,n/2,55,0,Math.PI*2),e.stroke(),e.beginPath();for(let s=0;s<8;s+=1){const r=s/8*Math.PI*2;e.lineTo(t/2+Math.cos(r)*(s%2===0?68:24),n/2+Math.sin(r)*(s%2===0?68:24))}e.closePath(),e.stroke(),no(e,t,n,Pi(555),300,["rgba(0,0,0,0.16)","rgba(255,230,180,0.06)"],.5,1.5)},{anisotropy:i})}function Hy(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){return Wn(128,128,(t,n,s)=>{const r=t.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.8)")),r.addColorStop(.55,i.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(0,0,n,s)},{anisotropy:1,colorSpace:!1})}function Gy(){return Wn(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,0.6)"),n.addColorStop(.45,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{anisotropy:1,colorSpace:!1})}function Vy(i=4){return Wn(256,384,(e,t,n)=>{e.clearRect(0,0,t,n);const s=t*.115,r=n*.105,a=t*.77,o=n*.79;e.save(),e.shadowColor="rgba(0, 0, 0, 0.92)",e.shadowBlur=28,e.shadowOffsetX=0,e.shadowOffsetY=10,e.fillStyle="rgba(0, 0, 0, 0.5)",Hi(e,s,r,a,o,16),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(0, 0, 0, 0.85)",e.shadowBlur=10,e.shadowOffsetX=0,e.shadowOffsetY=12,e.fillStyle="rgba(0, 0, 0, 0.4)",Hi(e,s+5,r+3,a-10,o-3,14),e.fill(),e.restore()},{anisotropy:i,colorSpace:!1})}const Js=new L;function Tn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Js.copy(e),Js[n]=0,Js.normalize();const c=.5*a/(a+o),u=1-Js.angleTo(i)/l;return Math.sign(Js[t])===1?u*c:o/(a+o)+c+c*(1-u)}class io extends Ji{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new L,g=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[v+0]=Tn(_,c,"z","y",r,n),f[v+1]=1-Tn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-Tn(_,c,"z","y",r,n),f[v+1]=1-Tn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-Tn(_,c,"x","z",r,e),f[v+1]=Tn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Tn(_,c,"x","z",r,e),f[v+1]=1-Tn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Tn(_,c,"x","y",r,e),f[v+1]=1-Tn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=Tn(_,c,"x","y",r,e),f[v+1]=1-Tn(_,c,"y","x",r,t);break}}static fromJSON(e){return new io(e.width,e.height,e.depth,e.segments,e.radius)}}function so(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Lt;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=Rh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);const m=Rh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Rh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Qt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){const _=u.getComponent(h,m);o.setComponent(h+d,m,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const Ph=Math.PI*2,Pa=[{id:"moss",robe:1858125,robeDark:796968,hat:1457213,hatBand:14858342,trim:13804886,skin:14262652,hair:12370361,glow:9171420,crystal:6943444,wood:4467227},{id:"crimson",robe:7741739,robeDark:3150364,hat:3938089,hatBand:13805148,trim:14398573,skin:12815726,hair:14078141,glow:16752740,crystal:16751450,wood:3744538},{id:"violet",robe:4992370,robeDark:2365237,hat:2628679,hatBand:15055982,trim:14201193,skin:14066565,hair:2565685,glow:13148671,crystal:12555007,wood:4008220},{id:"ocean",robe:1853546,robeDark:926264,hat:1257036,hatBand:13874029,trim:14005613,skin:13079411,hair:13621724,glow:9098751,crystal:8375295,wood:3679773},{id:"amber",robe:7949092,robeDark:3482390,hat:4008989,hatBand:15780218,trim:14794098,skin:13672574,hair:12236714,glow:16764028,crystal:16761963,wood:3022359},{id:"ash",robe:3488335,robeDark:1514281,hat:1974838,hatBand:12161632,trim:13149032,skin:12685172,hair:14737365,glow:12175871,crystal:11124735,wood:3155487}];function hi(i,e={}){return new wt({color:i,roughness:.78,metalness:.04,envMapIntensity:.45,...e})}function ot(i,e,t,n=0,s=0,r=0,a=!0){const o=new ft(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,i.add(o),o}const Wy={rough:new wt({vertexColors:!0,roughness:.87,metalness:.04,envMapIntensity:.45}),trim:new wt({vertexColors:!0,roughness:.34,metalness:.68,envMapIntensity:.85}),cheek:new wt({vertexColors:!0,roughness:.9,metalness:.04,envMapIntensity:.45,transparent:!0,opacity:.32}),glow:new Pt({vertexColors:!0,toneMapped:!1}),eye:new Pt({vertexColors:!0}),crystalCap:new Pt({vertexColors:!0,transparent:!0,opacity:.5,toneMapped:!1})};function Xy(i){return i==null?null:i.isMeshStandardMaterial?i.transparent?"cheek":(i.metalness??0)>=.3&&(i.roughness??1)<=.55?"trim":"rough":i.isMeshBasicMaterial?i.transparent?"crystalCap":i.toneMapped===!1?"glow":"eye":null}function qy(i,e){if(e.length===0)return;i.updateWorldMatrix(!0,!0);const t=new pt().copy(i.matrixWorld).invert(),n=new Map;for(const s of e){const r=Xy(s.material);if(r==null)continue;s.updateWorldMatrix(!0,!1);const a=new pt().multiplyMatrices(t,s.matrixWorld);let o=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();o.applyMatrix4(a);for(const f of Object.keys(o.attributes))f!=="position"&&f!=="normal"&&o.deleteAttribute(f);o.morphAttributes={},o.attributes.normal==null&&o.computeVertexNormals();const l=o.attributes.position.count,c=new Float32Array(l*3),{r:u,g:d,b:h}=s.material.color;for(let f=0;f<l;f+=1)c[f*3]=u,c[f*3+1]=d,c[f*3+2]=h;o.setAttribute("color",new Qt(c,3)),n.has(r)||n.set(r,[]),n.get(r).push(o)}for(const[s,r]of n){const a=r.length===1?r[0]:so(r,!1);for(const c of r)c!==a&&c.dispose();if(a==null)continue;a.computeBoundingSphere();const o=s==="rough"||s==="trim",l=new ft(a,Wy[s]);l.name=`MageBatch_${s}`,l.castShadow=o,l.receiveShadow=o,i.add(l)}}function Yy(i){return i.miniFanMaterial==null&&(i.miniFanMaterial=new Pt({map:i.cardBackTexture,transparent:!0,alphaTest:.1,side:sn,toneMapped:!1})),i.miniFanMaterial}function Lh(i,e=4){const t=new yt,n=Math.max(1,Math.min(5,e)),s=[];for(let o=0;o<n;o+=1){const l=o-(n-1)/2,c=new Gt(.24,.36),u=new pt().compose(new L(l*.095,Math.abs(l)*-.03,o*.004),new Rn().setFromEuler(new bn(0,0,-l*.19)),new L(1,1,1));c.applyMatrix4(u),s.push(c)}const r=s.length===1?s[0]:so(s,!1);for(const o of s)o!==r&&o.dispose();const a=new ft(r,Yy(i));return a.name="MageFanCards",t.add(a),t}function Ih(i,e,{variant:t=0,isLocal:n=!1,handCount:s=4}={}){const r=new yt;r.name=`Mage_${e.id}`;const a=t*2.13+(n?1.2:0),o=hi(e.robe,{roughness:.88}),l=hi(e.robeDark,{roughness:.9}),c=hi(e.hat,{roughness:.85}),u=hi(e.trim,{roughness:.34,metalness:.68,envMapIntensity:.85}),d=hi(e.skin,{roughness:.82}),h=hi(e.hair,{roughness:.92}),f=hi(2168079,{roughness:.88}),m=hi(e.wood,{roughness:.74}),_=new Pt({color:1051915}),g=new Pt({color:e.glow,toneMapped:!1}),p=new wt({color:e.crystal,emissive:e.glow,emissiveIntensity:1.8,roughness:.16,metalness:.1,transparent:!0,opacity:.94}),v=new yt;r.add(v);const T=[new de(.77,.08),new de(.7,.16),new de(.66,.52),new de(.55,.98),new de(.42,1.34),new de(.34,1.52)];ot(v,new Fc(T,14),o,0,0,0).scale.set(1,1,.82);for(let fe=0;fe<6;fe+=1){const ye=fe/6*Ph+.35,ve=ot(v,new bs(.1,.92,5),l,Math.cos(ye)*.5,.52,Math.sin(ye)*.39,!1);ve.rotation.z=Math.cos(ye)*.17,ve.rotation.x=-Math.sin(ye)*.17,ve.scale.set(1,1,.55),ve.material=o.clone(),ve.material.color.offsetHSL(0,0,fe%2===0?.035:-.04)}const S=ot(v,new Ht(.72,.035,6,32),u,0,.13,0,!1);S.rotation.x=Math.PI/2,S.scale.set(1,.82,1);const M=ot(v,new Ht(.57,.045,7,28),l,0,.91,0);M.rotation.x=Math.PI/2,M.scale.set(1,.82,1);const A=ot(v,new Ss(.09,0),u,0,.92,.48,!1);A.rotation.z=Math.PI/4,ot(v,new vt(.29,.66,.46,14),l,0,1.49,0).scale.set(1,1,.8);const E=ot(v,new Ht(.63,.028,6,28),u,0,1.27,0,!1);E.rotation.x=Math.PI/2,E.scale.set(1,.8,1);const C=ot(v,new Ss(.085,0),u,0,1.5,.48,!1);C.rotation.z=Math.PI/4;const I=ot(v,new Jt(.043,10,8),g,0,1.5,.535,!1);I.material=new Pt({color:e.glow,toneMapped:!1});for(const fe of[-1,1]){const ye=ot(v,new io(.27,.19,.48,3,.08),f,fe*.27,.1,.15);ye.rotation.y=fe*.08}const N=new yt;N.position.set(0,2.02,.025),v.add(N),ot(N,new Jt(.275,18,14),d).scale.set(.93,1.02,.94),ot(N,new Jt(.064,10,8),d,0,-.035,.26,!1).scale.set(.8,1.22,1.08);for(const fe of[-1,1]){ot(N,new Jt(.067,8,6),d,fe*.26,-.02,.005,!1).scale.set(.62,1,.72),ot(N,new Jt(.033,8,6),_,fe*.105,.045,.245,!1).scale.set(.86,1.12,.55);const We=ot(N,new Ji(.105,.023,.026),h,fe*.105,.118,.246,!1);We.rotation.z=fe*.08;const D=ot(N,new Jt(.091,8,6),hi(12086626,{roughness:.9}),fe*.15,-.055,.202,!1);D.scale.set(1,.72,.32),D.material.transparent=!0,D.material.opacity=.32}if(e.id==="crimson"||e.id==="ash"||e.id==="amber"){const fe=ot(N,new bs(.23,.55,10),h,0,-.33,.12);fe.rotation.x=Math.PI,fe.rotation.z=.05,fe.scale.set(1,1,.76);const ye=ot(N,new vt(.034,.022,.25,8),h,0,-.128,.252,!1);ye.rotation.z=Math.PI/2}const $=ot(N,new Jt(.285,14,8,0,Ph,0,Math.PI*.55),h,0,.035,-.035);$.scale.set(.96,.7,.96),$.rotation.x=-.12;const V=new yt;V.position.set(0,2.22,0),V.rotation.z=-.065,v.add(V);const ne=ot(V,new vt(.58,.64,.055,24),c);ne.rotation.z=.02;const Y=ot(V,new bs(.36,.85,16),c,-.04,.44,-.035);Y.rotation.z=-.2,Y.rotation.x=-.08,ot(V,new Jt(.058,9,7),u,-.22,.82,-.015,!1);const re=ot(V,new Ht(.335,.042,6,24),u,-.01,.075,0);re.rotation.x=Math.PI/2,re.scale.set(1,.95,1);for(const[fe,ye,ve,We]of[[.17,.22,.275,.03],[-.12,.38,.24,.022],[.11,.55,.16,.018]]){const D=ot(V,new Ss(We,0),u,fe,ye,ve,!1);D.rotation.z=Math.PI/4}const se=new yt;se.position.set(.42,1.52,.03),v.add(se);const Ue=ot(se,new Ga(.115,.42,6,10),o,.12,-.27,.13);Ue.rotation.z=-.44,Ue.rotation.x=-.24;const Pe=ot(se,new Ht(.12,.028,6,18),u,.27,-.48,.23,!1);Pe.rotation.x=Math.PI/2-.24,ot(se,new Jt(.105,12,10),d,.31,-.52,.27);const $e=new yt;$e.position.set(-.42,1.52,.03),v.add($e);const Je=ot($e,new Ga(.115,.38,6,10),o,-.12,-.16,.23);Je.rotation.z=.48,Je.rotation.x=-.95;const it=ot($e,new Ht(.11,.026,6,18),u,-.25,-.27,.47,!1);it.rotation.x=Math.PI/2-.95,ot($e,new Jt(.1,12,10),d,-.29,-.3,.54);const K=Lh(i,s);K.position.set(-.48,1.42,.68),K.rotation.set(-.12,.08,-.1),v.add(K);const Q=new yt;Q.position.set(.72,0,.25),Q.rotation.z=-.075,Q.rotation.x=.08,v.add(Q);const J=ot(Q,new vt(.038,.062,2.45,8),m,0,1.26,0);J.rotation.z=.025,ot(Q,new Jt(.09,10,8),m,.055,1.56,.01).scale.set(1.25,1.5,1);const me=ot(Q,new Ht(.18,.025,6,20),u,0,2.54,0,!1);me.rotation.y=.25;for(const fe of[-1,1]){const ye=ot(Q,new bs(.045,.31,6),u,fe*.126,2.59,0,!1);ye.rotation.z=fe*-.45}const _e=ot(Q,new Ss(.135,0),p,0,2.58,.015,!1),Oe=ot(Q,new Jt(.055,10,8),g,0,2.58,.02,!1);Oe.scale.set(.58,.58,.58),Oe.material=new Pt({color:16777215,transparent:!0,opacity:.5,toneMapped:!1});const j=new tr(e.glow,2.4,4.2,2);j.position.set(0,2.58,.25),Q.add(j);const ae=new Pt({color:15320183,transparent:!0,opacity:0,blending:Zt,depthWrite:!1,side:sn,toneMapped:!1}),oe=new ft(new Ar(.72,.79,48),ae);oe.rotation.x=-Math.PI/2,oe.position.y=.025,oe.visible=!1,r.add(oe);const ue=new ft(new Ar(.9,.92,48),ae.clone());ue.rotation.x=-Math.PI/2,ue.position.y=.026,ue.visible=!1,r.add(ue);const te={root:r,body:v,headGroup:N,hatGroup:V,armLeft:se,armRight:$e,staff:Q,staffCrystal:_e,staffCrystalMaterial:p,staffCrystalLight:j,fan:K,aura:oe,auraOuter:ue,castEnergy:0,hitEnergy:0,turn:!1,targeted:!1,isLocal:n,seed:a,palette:e,baseGlow:1.75,baseEmissive:1.35,handCount:s};te.setHandCount=fe=>{var We;const ye=Math.max(1,Math.min(5,fe));if(ye===te.handCount)return;for(te.handCount=ye;K.children.length>0;){const D=K.children[0];K.remove(D),(We=D.geometry)==null||We.dispose()}const ve=Lh(i,ye);for(;ve.children.length>0;)K.add(ve.children[0])},te.cast=(fe=1)=>{te.castEnergy=Math.max(te.castEnergy,fe)},te.hurt=()=>{te.hitEnergy=1},te.update=(fe,ye)=>{const ve=Math.sin(fe*1.28+a),We=Math.sin(fe*.62+a*1.9),D=te.castEnergy,ut=1-Math.exp(-ye*6);te.castEnergy=Math.max(0,te.castEnergy-ye*.78),te.hitEnergy=Math.max(0,te.hitEnergy-ye*1.8),v.position.y=ve*.018+Math.sin(fe*2.2+D*3)*D*.035,v.rotation.z=Math.sin(fe*.82+a*2.2)*.018,v.rotation.x=-D*.075+Math.sin(fe*.57+a)*.012,v.position.x=Math.sin(fe*38+a)*te.hitEnergy*.035,N.rotation.y=Math.sin(fe*.42+a)*.13,N.rotation.z=Math.sin(fe*.56+a*1.5)*.04+We*.015,N.position.y=2.02+ve*.007,V.rotation.z=-.065+Math.sin(fe*.9+a)*.026-D*.05,V.rotation.x=Math.sin(fe*.66+a*2)*.02,V.position.y=2.22+ve*.006,se.rotation.x=Math.sin(fe*1.03+a)*.045-D*1.22,se.rotation.z=-D*.2,$e.rotation.x=Math.sin(fe*1.03+a+1)*.032-D*.15,$e.rotation.z=Math.sin(fe*.85+a)*.025,K.position.y=1.42+ve*.02+Math.sin(fe*1.4+a)*.006,K.rotation.z=-.1+Math.sin(fe*.9+a)*.04+D*.07,K.rotation.x=-.12-D*.12,Q.rotation.x=.08-D*.5,Q.rotation.z=-.075+Math.sin(fe*.9+a)*.012-D*.04,Q.position.y=Math.sin(fe*1.05+a+.6)*.018+D*.05;const tt=.05+Math.sin(fe*1.8+a)*.025+D*.24;te.staffCrystal.rotation.y=fe*(.7+D*3.5)+a,te.staffCrystal.position.y=2.58+tt,te.staffCrystal.rotation.z=fe*.23,te.staffCrystalMaterial.emissiveIntensity=te.baseEmissive+ve*.3+D*3.2,te.staffCrystalLight.intensity=te.baseGlow+ve*.26+D*8.5;const R=te.targeted?16741978:15320183;te.aura.material.color.setHex(R),te.auraOuter.material.color.setHex(R);const b=.5+Math.sin(fe*4.2+a)*.5,G=te.targeted?.86:te.turn?.52+b*.2:0;te.aura.material.opacity+=(G-te.aura.material.opacity)*ut,te.auraOuter.material.opacity+=((te.targeted?.22+b*.22:te.turn?.15:0)-te.auraOuter.material.opacity)*ut,te.aura.visible=te.aura.material.opacity>.004,te.auraOuter.visible=te.auraOuter.material.opacity>.004,te.aura.scale.setScalar(1+(te.targeted?Math.sin(fe*4.2+a)*.04:0)),te.auraOuter.scale.setScalar(1+Math.sin(fe*2.5+a)*.025)},r.updateMatrixWorld(!0);for(const[fe,ye]of[[v,v.children.filter(ve=>ve.isMesh)],[N,N.children.filter(ve=>ve.isMesh)],[V,V.children.filter(ve=>ve.isMesh)],[se,se.children.filter(ve=>ve.isMesh)],[$e,$e.children.filter(ve=>ve.isMesh)],[Q,Q.children.filter(ve=>ve.isMesh&&ve!==_e)]]){qy(fe,ye);for(const ve of ye)fe.remove(ve),ve.geometry.dispose()}return r.updateMatrixWorld(!0),te}const dt=1.08,hr=Math.PI*2;function qe(i,e,{castShadow:t=!1,receiveShadow:n=!1}={}){const s=new ft(i,e);return s.castShadow=t,s.receiveShadow=n,s}function Jd(i){var e,t,n,s,r,a,o,l,c;return[i.type,i.color?i.color.getHexString():"",i.roughness??"",i.metalness??"",i.envMapIntensity??"",i.emissive?i.emissive.getHexString():"",i.emissiveIntensity??"",((e=i.map)==null?void 0:e.uuid)??"",((t=i.emissiveMap)==null?void 0:t.uuid)??"",((n=i.alphaMap)==null?void 0:n.uuid)??"",((s=i.normalMap)==null?void 0:s.uuid)??"",i.normalScale?`${i.normalScale.x},${i.normalScale.y}`:"",((r=i.roughnessMap)==null?void 0:r.uuid)??"",((a=i.metalnessMap)==null?void 0:a.uuid)??"",((o=i.bumpMap)==null?void 0:o.uuid)??"",i.bumpScale??"",((l=i.aoMap)==null?void 0:l.uuid)??"",i.aoMapIntensity??"",((c=i.lightMap)==null?void 0:c.uuid)??"",i.lightMapIntensity??"",i.side??"",i.flatShading?1:0,i.opacity??1,i.depthTest?1:0,i.depthWrite?1:0,i.toneMapped?1:0,i.fog?1:0,i.blending??"",i.polygonOffset?1:0].join("|")}function $y(i,e){var c,u,d;const t=new Set,n=h=>{h&&h.traverse(f=>t.add(f.id))};n(e.chandelier);for(const h of e.banners??[])n(h.mesh);for(const h of e.beams??[])n(h.mesh);n((c=e.table)==null?void 0:c.arcane),n((u=e.table)==null?void 0:u.arcaneInner),i.updateMatrixWorld(!0);const s=new Map;i.traverse(h=>{if(!h.isMesh||h.isInstancedMesh||!h.visible||t.has(h.id))return;const f=h.material;if(f==null||Array.isArray(f)||!(f.isMeshStandardMaterial||f.isMeshBasicMaterial)||f.transparent||f.isMeshPhysicalMaterial||f.vertexColors||f.alphaTest>0||f.wireframe||f.map!=null&&h.geometry.attributes.uv==null||h.geometry.morphAttributes&&Object.keys(h.geometry.morphAttributes).length>0)return;const m=[Jd(f),h.castShadow?"cast":"nocast",h.receiveShadow?"receive":"noreceive",h.renderOrder].join("|");s.has(m)||s.set(m,[]),s.get(m).push(h)});const r=new yt;r.name="StaticEnvironmentBatches";let a=0,o=0,l=0;for(const h of s.values()){if(h.length<2)continue;const f=[];for(const p of h){const v=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();v.clearGroups(),v.applyMatrix4(p.matrixWorld);for(const T of Object.keys(v.attributes))T!=="position"&&T!=="normal"&&T!=="uv"&&v.deleteAttribute(T);if(v.morphAttributes={},v.attributes.uv==null){const T=v.attributes.position.count;v.setAttribute("uv",new Qt(new Float32Array(T*2),2))}v.attributes.normal==null&&v.computeVertexNormals(),f.push(v)}const m=so(f,!1);for(const p of f)p.dispose();if(m==null)continue;m.computeBoundingSphere();const _=h[0],g=new ft(m,_.material);g.name=`EnvironmentBatch_${_.material.name||_.material.type}`,g.castShadow=_.castShadow,g.receiveShadow=_.receiveShadow,g.renderOrder=_.renderOrder,r.add(g),a+=1,o+=1,l+=h.length;for(const p of h)(d=p.parent)==null||d.remove(p),p.geometry.dispose()}a>0&&i.add(r),Jy(e.chandelier),e.batchStats={batches:a,mergedMeshes:o,sourceMeshes:l}}function Jy(i){var n;if(!i)return;i.updateWorldMatrix(!0,!0);const e=new pt().copy(i.matrixWorld).invert(),t=new Map;i.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||!s.visible)return;const r=s.material;if(r==null||Array.isArray(r)||!(r.isMeshStandardMaterial||r.isMeshBasicMaterial)||r.transparent||r.isMeshPhysicalMaterial||r.vertexColors||r.alphaTest>0||r.wireframe||r.map!=null&&s.geometry.attributes.uv==null||s.geometry.morphAttributes&&Object.keys(s.geometry.morphAttributes).length>0)return;const a=[Jd(r),s.castShadow?"cast":"nocast",s.receiveShadow?"receive":"noreceive",s.renderOrder].join("|");t.has(a)||t.set(a,[]),t.get(a).push(s)});for(const s of t.values()){if(s.length<2)continue;const r=[];for(const c of s){const u=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();u.clearGroups();const d=new pt().multiplyMatrices(e,c.matrixWorld);u.applyMatrix4(d);for(const h of Object.keys(u.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&u.deleteAttribute(h);if(u.morphAttributes={},u.attributes.uv==null){const h=u.attributes.position.count;u.setAttribute("uv",new Qt(new Float32Array(h*2),2))}u.attributes.normal==null&&u.computeVertexNormals(),r.push(u)}const a=so(r,!1);for(const c of r)c.dispose();if(a==null)continue;a.computeBoundingSphere();const o=s[0],l=new ft(a,o.material);l.name=`MovingGroupBatch_${o.material.name||o.material.type}`,l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow,l.renderOrder=o.renderOrder,i.add(l);for(const c of s)(n=c.parent)==null||n.remove(c),c.geometry.dispose()}}function Zn(i,e,t,n,s,r=0,a=0,o=0){const l=qe(new io(i,e,t,3,n),s,{castShadow:!0,receiveShadow:!0});return l.position.set(r,a,o),l}function Zy(i,e){return qe(new vt(.46,.58,i,10,1),e,{castShadow:!0,receiveShadow:!0})}function dr(i,e,t,n,s,r,a=16757082){const o=i.glowTexture,l=new Is(new Xi({map:o,color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:Zt,toneMapped:!1}));l.position.set(t,n,s),l.scale.set(r*.58,r*1,1),l.renderOrder=4,e.add(l);const c=new Is(new Xi({map:o,color:16773823,transparent:!0,opacity:.95,depthWrite:!1,blending:Zt,toneMapped:!1}));return c.position.set(t,n+r*.02,s+.01),c.scale.set(r*.22,r*.48,1),c.renderOrder=5,e.add(c),{outer:l,core:c,baseScale:r,phase:Math.random()*hr}}function Ky(i){const e=new yt;e.name="DungeonTable";const t=Dy(i.maxAniso);t.repeat.set(3,2);const n=Uy(i.maxAniso),s=new wt({color:7162415,map:t,roughness:.46,metalness:.12,envMapIntensity:.35}),r=new wt({color:13211983,roughness:.3,metalness:.9,envMapIntensity:1.1}),a=new wt({color:1973275,roughness:.64,metalness:.6,envMapIntensity:.55}),o=qe(new vt(2.32,3.15,.82,48,1),s,{castShadow:!0,receiveShadow:!0});o.scale.set(1,1,.7),o.position.set(0,.43,0),e.add(o);const l=qe(new vt(3.18,3.44,.16,48,1),s,{castShadow:!0,receiveShadow:!0});l.scale.set(1,1,.7),l.position.set(0,.13,0),e.add(l);const c=qe(new vt(1,1,.29,96,1),s,{castShadow:!0,receiveShadow:!0});c.scale.set(4.98,1,3.13),c.position.y=dt-.145,e.add(c);const u=qe(new vt(1,1,.035,96,1),new wt({map:n,color:8235158,roughness:.93,metalness:.02,envMapIntensity:.22}),{receiveShadow:!0});u.scale.set(4.57,1,2.79),u.position.y=dt+.018,e.add(u);for(const[_,g,p,v]of[[1,.055,.055,r],[.986,.026,.022,a]]){const T=qe(new Ht(_,g,12,160),v,{castShadow:!1});T.rotation.x=Math.PI/2,T.scale.set(4.82,3.04,1),T.position.y=dt+p,e.add(T)}const d=qe(new Ht(1,.075,12,160),r);d.rotation.x=Math.PI/2,d.scale.set(4.78,3,1),d.position.y=dt-.3,e.add(d);for(let _=0;_<40;_+=1){const g=_/40*hr,p=qe(new Jt(.037,8,6),r);p.position.set(Math.cos(g)*4.82,dt+.04,Math.sin(g)*3.04),e.add(p)}const h=Fy(i.maxAniso),f=qe(new Gt(2,2),new Pt({map:h,color:16767370,transparent:!0,opacity:.62,depthWrite:!1,blending:Zt,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.rotation.z=-.08,f.scale.set(3.35,2.02,1),f.position.set(0,dt+.041,0),f.renderOrder=2,e.add(f);const m=f.clone();m.material=f.material.clone(),m.material.color.set(8380415),m.material.opacity=.42,m.scale.set(2.95,1.78,1),m.position.y=dt+.044,e.add(m);for(let _=0;_<3;_+=1){const g=qe(new Ka(.18,24),new Pt({color:_===0?16762989:7329511,transparent:!0,opacity:.14,blending:Zt,depthWrite:!1,toneMapped:!1}));g.rotation.x=-Math.PI/2,g.position.set(_===0?0:_===1?-.95:.95,dt+.046,_===0?-.1:.42),e.add(g)}return{group:e,arcane:f,arcaneInner:m}}function jy(i){const e=new yt,t=new wt({color:13212757,roughness:.34,metalness:.88,envMapIntensity:1.05});new wt({color:2235674,roughness:.64,metalness:.58,envMapIntensity:.55});const n=new wt({color:15325106,roughness:.76,metalness:.02}),s=new wt({color:13285777,roughness:.94}),r=new wt({map:ky(i.maxAniso),color:12162687,roughness:.66,metalness:.08}),a=new wt({color:4920864,roughness:.88}),o=new yt,l=Zn(1,.12,1.34,.045,r);l.rotation.y=.46,o.add(l);const c=Zn(.88,.15,1.22,.04,s,.035,.02,.02);c.rotation.y=.46,o.add(c);const u=Zn(1,.055,1.34,.03,r,-.035,.12,-.03);u.rotation.y=.46,o.add(u);const d=qe(new Ht(.09,.022,6,16,Math.PI),t);d.rotation.set(0,.46,Math.PI/2),d.position.set(.17,.07,.55),o.add(d),o.position.set(-3.45,dt+.16,1.52),o.rotation.y=.08,e.add(o);const h=new yt,f=[[-3.86,.28,.62,.085,.55],[-3.66,.2,.5,.065,.39],[-3.94,.19,.27,.055,.36]];for(const[E,C,I,N]of f){const k=qe(new vt(N*.88,N,I,12),n,{castShadow:!0});k.position.set(E,dt+I/2,C),h.add(k);const U=qe(new vt(N*2.1,N*2.4,.035,16),t,{castShadow:!0});U.position.set(E,dt+.025,C),h.add(U),dr(i,h,E,dt+I+.11,C,.53)}e.add(h);const m=new yt,_=qe(new vt(.22,.33,.16,18),t,{castShadow:!0});_.position.set(3.68,dt+.1,1.16),m.add(_);const g=qe(new vt(.13,.18,.18,16),t,{castShadow:!0});g.position.set(3.68,dt+.25,1.16),m.add(g);const p=new wt({color:7327202,roughness:.07,metalness:.05,transparent:!0,opacity:.86,emissive:2069934,emissiveIntensity:.9,envMapIntensity:1.45}),v=qe(new Jt(.34,24,18),p);v.position.set(3.68,dt+.66,1.16),m.add(v);const T=new Is(new Xi({map:i.glowTexture,color:6543597,transparent:!0,opacity:.28,depthWrite:!1,blending:Zt,toneMapped:!1}));T.position.set(3.68,dt+.66,1.16),T.scale.set(1.5,1.5,1),m.add(T),e.add(m);const y=qe(new vt(.07,.095,.22,12),n,{castShadow:!0});y.position.set(3.97,dt+.105,.68),e.add(y),dr(i,e,3.97,dt+.29,.68,.48);for(let E=0;E<7;E+=1){const C=qe(new vt(.08,.08,.018,16),t),I=E*1.63,N=.28+E%3*.1;C.position.set(3.3+Math.cos(I)*N*.75,dt+.035+E%2*.014,.55+Math.sin(I)*N),C.rotation.y=E*.7,e.add(C)}const S=new yt;for(let E=0;E<3;E+=1){const C=Zn(1.1-E*.08,.16,.8,.035,E===1?a:r,(E-1)*.04,1.03+E*.155,-4.45);C.rotation.y=-.28+E*.16,S.add(C)}e.add(S);const M=new yt,A=new wt({color:4071704,roughness:.6,metalness:.1});M.add(Zn(1.22,.58,.75,.07,A,0,.37,0));const x=qe(new vt(.38,.38,1.22,20,1,!1,0,Math.PI),A,{castShadow:!0,receiveShadow:!0});x.rotation.z=Math.PI/2,x.position.y=.66,M.add(x);for(const E of[-.4,.4])M.add(Zn(.1,.64,.79,.025,t,E,.38,0));return M.add(Zn(.17,.21,.06,.025,t,0,.48,.39)),M.position.set(-4.45,.72,-3.65),M.rotation.y=.46,e.add(M),e}function Qy(i,e){const t={lights:[],flames:[],banners:[],beams:[],dust:null};i.background=new Ze(198409),i.fog=new Rc(330512,.026);const n=new v0(5602188,1970699,.42);i.add(n);const s=$d({seed:23,rows:9,cols:6,palette:["#252a34","#2c2d38","#1e242d","#33323a","#282831","#233038"],moss:.26,repeat:[4,2],anisotropy:e.maxAniso}),r=Ny(e.maxAniso),a=new wt({map:s,color:9016994,roughness:.95,metalness:.02,envMapIntensity:.3}),o=new wt({map:s,color:7238781,roughness:.92,metalness:.03,envMapIntensity:.25}),l=new wt({color:2237227,roughness:.94,metalness:.03,envMapIntensity:.22}),c=new wt({color:1973538,roughness:.62,metalness:.65,envMapIntensity:.62}),u=new wt({color:12160076,roughness:.32,metalness:.9,envMapIntensity:1.1}),d=new wt({map:r,color:8292243,roughness:.93,metalness:.04,envMapIntensity:.25}),h=qe(new Gt(30,26),d,{receiveShadow:!0});h.rotation.x=-Math.PI/2,h.position.set(0,0,-.8),i.add(h);const f=va(0,e.maxAniso),m=new wt({map:f,color:9926263,roughness:.96,metalness:.02}),_=qe(new Gt(3.6,15),m,{receiveShadow:!0});_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI,_.position.set(0,.008,-2.4),i.add(_);const g=qe(new Gt(27,12),a,{receiveShadow:!0});g.position.set(0,5.6,-7.5),i.add(g);for(const J of[-1,1]){const ge=qe(new Gt(20,12),a,{receiveShadow:!0});ge.position.set(J*11.2,5.6,-2),ge.rotation.y=J*-Math.PI/2,i.add(ge)}const p=qe(new Gt(28,24),l);p.position.set(0,11,-1.8),p.rotation.x=Math.PI/2,i.add(p);for(const J of[-6.2,-2.6,1]){const ge=qe(new Ht(8.6,.28,8,48,Math.PI),l);ge.position.set(0,3,J),ge.rotation.z=0,ge.scale.set(1,.84,1),i.add(ge)}const v=[[-6.45,-5.25,.93],[6.45,-5.25,.93],[-7.8,-1.45,1.06],[7.8,-1.45,1.06]];for(const[J,ge,me]of v){const _e=Zy(7.2*me,o);_e.position.set(J,3.6*me,ge),i.add(_e);const Oe=qe(new vt(.68,.86,.45,10),o,{receiveShadow:!0,castShadow:!0});Oe.position.set(J,.22,ge),i.add(Oe);const j=qe(new vt(.85,.55,.42,10),o,{castShadow:!0});j.position.set(J,7.22*me,ge),i.add(j);const ae=qe(new Ht(.55,.055,6,24),u);ae.rotation.x=Math.PI/2,ae.position.set(J,1.08,ge),i.add(ae);const oe=ae.clone();oe.position.y=5.92,i.add(oe)}const T=new yt,y=qe(new Ht(2.2,.3,10,64,Math.PI),o,{castShadow:!0});y.position.set(0,4.05,-7.16),T.add(y);const S=qe(new Ht(1.8,.13,8,64,Math.PI),l);S.position.set(0,4.05,-7.02),T.add(S);for(const J of[-1,1]){const ge=Zn(.6,4.1,.56,.1,o,J*2.2,2.02,-7.1);T.add(ge);const me=Zn(.82,.28,.72,.07,o,J*2.2,4.05,-7.02);T.add(me);const _e=Zn(.07,3.5,.05,.02,u,J*2.2,2,-6.78);T.add(_e)}i.add(T);const M=zy(e.maxAniso),A=qe(new Ka(1.42,64),new Pt({map:M,color:10733567,transparent:!0,toneMapped:!1}));A.position.set(0,5.14,-7.33),i.add(A);const x=new Is(new Xi({map:e.glowTexture,color:5539301,transparent:!0,opacity:.26,depthWrite:!1,blending:Zt,toneMapped:!1}));x.position.set(0,5.14,-7.18),x.scale.set(5.2,5.2,1),i.add(x);const E=qe(new Ht(1.48,.11,12,64),o);E.position.set(0,5.14,-7.32),i.add(E);const C=qe(new Ht(1.55,.025,8,64),u);C.position.set(0,5.14,-7.26),i.add(C);for(const J of[-1,1]){const ge=qe(new Gt(.66,2.25),new Pt({map:va(1,e.maxAniso),color:9353449,transparent:!0,opacity:.8,toneMapped:!1}));ge.position.set(J*3.25,5.03,-6.6),i.add(ge)}const I=[va(0,e.maxAniso),va(2,e.maxAniso)];for(const J of[-1,1]){const ge=new Gt(1.18,2.72,12,12),me=ge.attributes.position;for(let j=0;j<me.count;j+=1){const ae=me.getX(j),oe=me.getY(j);me.setZ(j,Math.sin(ae*3.4)*.07+Math.sin(oe*2.3+ae)*.035)}ge.computeVertexNormals();const _e=qe(ge,new wt({map:J<0?I[0]:I[1],roughness:.86,metalness:.1,side:sn,emissive:J<0?2362135:1707812,emissiveIntensity:.65}));_e.position.set(J*3.95,4.86,-7.02),i.add(_e),t.banners.push({mesh:_e,phase:J*1.4});const Oe=qe(new vt(.055,.055,1.42,10),u);Oe.rotation.z=Math.PI/2,Oe.position.set(J*3.95,6.25,-6.99),i.add(Oe);for(const j of[-1,1]){const ae=qe(new Jt(.075,10,8),u);ae.position.set(J*3.95+j*.73,6.25,-6.99),i.add(ae)}}for(const J of[-1,1]){const ge=new yt,me=qe(new vt(.07,.1,1.1,8),c,{castShadow:!0});me.rotation.x=Math.PI/2.6,me.position.set(J*5.95,3.52,-6.65),ge.add(me);const _e=qe(new vt(.22,.13,.25,10),c,{castShadow:!0});_e.position.set(J*5.95,3.88,-6.15),ge.add(_e),dr(e,ge,J*5.95,4.17,-6.15,.85),i.add(ge);const Oe=new tr(16750933,28,11,2);Oe.position.set(J*5.72,3.94,-5.55),i.add(Oe),t.flames.push({sprites:ge.children.filter(j=>j.isSprite),light:Oe,base:28,seed:J*2.1})}const N=new yt,k=qe(new Ht(1.58,.075,10,64),c,{castShadow:!0});k.rotation.x=Math.PI/2,k.position.y=6.24,N.add(k);const U=qe(new Ht(.98,.04,8,48),u);U.rotation.x=Math.PI/2,U.position.y=6.12,N.add(U);for(let J=0;J<4;J+=1){const ge=J/4*hr+Math.PI/4,me=qe(new vt(.018,.018,4.8,5),c);me.position.set(Math.cos(ge)*.95,8.6,Math.sin(ge)*.95),N.add(me)}for(let J=0;J<8;J+=1){const ge=J/8*hr,me=Math.cos(ge)*1.58,_e=Math.sin(ge)*1.58,Oe=qe(new vt(.05,.065,.32,10),new wt({color:14863779,roughness:.78}));Oe.position.set(me,6.43,_e),N.add(Oe),dr(e,N,me,6.65,_e,.45,16757863)}const H=qe(new vt(.06,.06,4.4,8),c);H.position.y=8.4,N.add(H);const $=qe(new Oc(.25,0),u);$.position.y=6.04,N.add($),i.add(N);for(const J of[-1,1]){const ge=J*5.15,me=-2.86,_e=new yt,Oe=qe(new vt(.12,.28,1.45,8),c,{castShadow:!0});Oe.position.set(ge,.72,me),_e.add(Oe);const j=qe(new vt(.48,.24,.32,12),c,{castShadow:!0});j.position.set(ge,1.56,me),_e.add(j);const ae=dr(e,_e,ge,1.89,me,1.08,16751183);i.add(_e);const oe=new tr(16743990,38,10,2);oe.position.set(ge*.84,1.98,me+.25),i.add(oe),t.flames.push({sprites:[ae.outer,ae.core],light:oe,base:38,seed:J*4.2,baseScale:ae.baseScale})}const V=new tr(16761979,48,18,2);V.position.set(0,5.9,.3),i.add(V),t.flames.push({sprites:[],light:V,base:48,seed:9.7}),t.chandelier=N;const ne=new nh(16767146,145,28,.72,.92,2);ne.position.set(1.2,8.5,3.4),ne.target.position.set(0,1,-.15),ne.castShadow=!0,ne.shadow.mapSize.set(e.fastMode?512:1536,e.fastMode?512:1536),ne.shadow.camera.near=2,ne.shadow.camera.far=22,ne.shadow.bias=-35e-5,ne.shadow.normalBias=.025,ne.shadow.radius=3,i.add(ne,ne.target),t.lights.push(ne);const Y=new nh(6266623,82,24,.62,.95,2);Y.position.set(-2,5.3,-6.3),Y.target.position.set(.1,1.5,.4),i.add(Y,Y.target),t.lights.push(Y);const re=new tr(16765346,7,11,2);re.position.set(-2.8,2.9,4.4),i.add(re),t.lights.push(re);const se=Ky(e);i.add(se.group),t.table=se,t.props=jy(e),i.add(t.props);const Ue=Gy();function Pe(J,ge,me,_e,Oe,j){const ae=new L(...ge),oe=new L(...J),ue=new L().subVectors(oe,ae),te=ue.length(),fe=new vt(me,_e,te,28,1,!0),ye=new Pt({map:Ue,color:Oe,transparent:!0,opacity:j,depthWrite:!1,blending:Zt,side:sn,toneMapped:!1}),ve=new ft(fe,ye);ve.position.copy(ae).add(oe).multiplyScalar(.5),ve.quaternion.setFromUnitVectors(new L(0,1,0),ue.normalize()),ve.renderOrder=1,i.add(ve),t.beams.push({mesh:ve,baseOpacity:j})}Pe([0,6.12,.3],[0,1.06,.2],.28,3.6,16760698,.115),Pe([.1,5.3,-6.6],[-1.3,1.1,.2],.16,2.15,7252223,.075),Pe([.1,5.3,-6.6],[1.65,1.1,.8],.12,1.75,7252223,.05);for(const[J,ge,me]of[[-9.5,2.8,-5.6],[9.5,2.8,-5.6],[-8.8,3.7,-3.1],[8.8,3.7,-3.1]]){const _e=new Is(new Xi({map:e.glowTexture,color:16752726,transparent:!0,opacity:.65,depthWrite:!1,blending:Zt,toneMapped:!1}));_e.position.set(J,ge,me),_e.scale.set(.4,.7,1),i.add(_e)}const $e=e.fastMode?90:230,Je=new Float32Array($e*3),it=new Float32Array($e);for(let J=0;J<$e;J+=1)Je[J*3]=(Math.random()-.5)*16,Je[J*3+1]=.5+Math.random()*6.5,Je[J*3+2]=-5.8+Math.random()*10,it[J]=Math.random()*hr;const K=new Lt;K.setAttribute("position",new Qt(Je,3));const Q=new Sd(K,new Ic({map:e.glowTexture,color:16768941,size:.06,transparent:!0,opacity:.42,depthWrite:!1,blending:Zt,sizeAttenuation:!0,toneMapped:!1}));return i.add(Q),t.dust={points:Q,positions:Je,seeds:it,count:$e},t.update=(J,ge,me)=>{for(let _e=0;_e<t.flames.length;_e+=1){const Oe=t.flames[_e],j=Math.sin(J*8.4+Oe.seed)*.1+Math.sin(J*17.3+Oe.seed*2.3)*.06+Math.sin(J*3.2+Oe.seed*.7)*.08;if(Oe.light&&(Oe.light.intensity=Oe.base*(1+j)),Oe.sprites.length>0)for(let ae=0;ae<Oe.sprites.length;ae+=1){const oe=Oe.sprites[ae],ue=Oe.seed+ae*1.7,te=Math.sin(J*11+ue)*.06,fe=1+Math.sin(J*9.2+ue)*.12;oe.userData.baseScale==null&&(oe.userData.baseScale=oe.scale.clone());const ye=oe.userData.baseScale;oe.scale.set(ye.x*(1+te),ye.y*fe,1),oe.material.opacity=(ae===0?.84:.96)+Math.sin(J*14+ue)*.08}}t.table.arcane.rotation.z=-.08+J*.028,t.table.arcane.material.opacity=.54+Math.sin(J*1.3)*.09,t.table.arcaneInner.rotation.z=.08-J*.021,t.table.arcaneInner.material.opacity=.36+Math.sin(J*1.1+1)*.08,t.chandelier.rotation.y=Math.sin(J*.17)*.03,t.chandelier.position.x=Math.sin(J*.55)*.035;for(const _e of t.banners)_e.mesh.rotation.z=Math.sin(J*.65+_e.phase)*.014;for(const _e of t.beams)_e.mesh.material.opacity=_e.baseOpacity*(.9+Math.sin(J*.45+_e.baseOpacity*80)*.1);if(t.dust){const{positions:_e,seeds:Oe,count:j,points:ae}=t.dust,oe=ae.geometry.attributes.position.array;for(let ue=0;ue<j;ue+=1){const te=Oe[ue];oe[ue*3]=_e[ue*3]+Math.sin(J*.11+te)*.35,oe[ue*3+1]=_e[ue*3+1]+Math.sin(J*.19+te*1.7)*.22+Math.sin(J*.041+te)*.18,oe[ue*3+2]=_e[ue*3+2]+Math.cos(J*.09+te)*.2}ae.geometry.attributes.position.needsUpdate=!0}},$y(i,t),t}const An=.74,pn=1.11,eb=An/.77,tb=pn/.79,xa=dt+.054,_s=5,Zo=-1.035,ir=38,ws={lobby:{position:new L(0,4.72,9.25),target:new L(0,1.55,-.95)},game:{position:new L(0,4.25,8),target:new L(0,1.08,0)}},nb=.11,ib=.26,sb=.035,rb=.14,ab=.44,ob=.055,lb=.3,Nh=1.3,Fi=.064,cb=.09,Zs=new Rn().setFromEuler(new bn(-Math.PI/2,0,0));function It(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e,t){return i+(e-i)*t}function Uh(i){const e=It(i,0,1);return e*e*(3-2*e)}function Oh(i){return 1-Math.pow(1-It(i,0,1),3)}const Fh=["A","O","CO","AD","AM","SC","SO","ST","S","E","CA"];function ub(i){return[...i??[]].sort((e,t)=>{const n=Fh.indexOf(e.categoryCode),s=Fh.indexOf(t.categoryCode);return n!==s?(n<0?99:n)-(s<0?99:s):(e.name??"").localeCompare(t.name??"")})}function hb(i){var t;let e=i;for(;e!=null;){if(((t=e.userData)==null?void 0:t.seatNumber)!=null)return e.userData.seatNumber;e=e.parent}return null}function db(i,e,t){const n=1+(Math.abs(i)+e)%(Pa.length-1);return Pa[n%Pa.length]}function Bh(i,e=1.6){if(i<=0)return[];const t=e<1.05?It(e/1.35,.24,.9):1;return i===1?[[0,-3.26]]:i===2?[[-2.58*t,-2.64],[2.58*t,-2.64]]:i===3?[[-3.38*t,-2.05],[0,-3.42],[3.38*t,-2.05]]:i===4?[[-3.95*t,-1.45],[-2.1*t,-3.12],[2.1*t,-3.12],[3.95*t,-1.45]]:Array.from({length:i},(n,s)=>{const r=Math.PI+s/(i-1)*Math.PI;return[Math.cos(r)*4.3*t,-1+Math.sin(r)*2.5]})}const Hc=4.57,Gc=2.79,fb=.065,zh=.1,pb=.9,mb=.48,gb=.06,Zd=.08,_b=.04,Ko=.05,kh=.015,Kd=.24,vb=[0,-.1,.1,-.2,.2,-.3,.3],xb={x:-3.05,z:2.86},yb={x:3.05,z:2.86},Hh=.18,bb=new L(0,1,0);function jd(i){return i<=2?.92:i<=4?.84:i<=6?.76:i<=8?.69:i<=12?.61:.54}function Qd(i){return i<=2?1:i<=8?2:i<=15?3:Math.ceil(i/5)}function ef(i,e){if(e<=1)return[[i]];const t=i>15?Math.ceil(i/e):5,n=[],s=(r,a,o)=>{if(r===e-1){a>=1&&a<=t&&a<=o[o.length-1]&&n.push([...o,a]);return}const l=Math.min(t,a-(e-1-r)),c=Math.max(1,Math.ceil(a/(e-r))),u=o.length>0?Math.min(l,o[o.length-1]):l;for(let d=u;d>=c;d-=1)s(r+1,a-d,[...o,d])};return s(0,i,[]),n}function Mb(i,e,t){const n=Math.cos(t),s=Math.sin(t);return{x:i*n-e*s,z:i*s+e*n}}function Va(i,e,t,n,s){const r=Math.cos(t)*n*.5,a=-Math.sin(t)*n*.5,o=-Math.sin(t)*s*.5,l=-Math.cos(t)*s*.5;return[{x:i-r-o,z:e-a-l},{x:i+r-o,z:e+a-l},{x:i+r+o,z:e+a+l},{x:i-r+o,z:e-a+l}]}function Sb(i,e,t,n,s=.025){const r=[[Math.cos(i.yaw),-Math.sin(i.yaw)],[-Math.sin(i.yaw),-Math.cos(i.yaw)],[Math.cos(e.yaw),-Math.sin(e.yaw)],[-Math.sin(e.yaw),-Math.cos(e.yaw)]],a=Va(i.x,i.z,i.yaw,t+s,n+s),o=Va(e.x,e.z,e.yaw,t+s,n+s);for(const[l,c]of r){let u=1/0,d=-1/0,h=1/0,f=-1/0;for(const m of a){const _=m.x*l+m.z*c;_<u&&(u=_),_>d&&(d=_)}for(const m of o){const _=m.x*l+m.z*c;_<h&&(h=_),_>f&&(f=_)}if(d<=h||f<=u)return!1}return!0}function tf(i,e,t){for(let n=0;n<i.length;n+=1)for(let s=n+1;s<i.length;s+=1)if(Sb(i[n],i[s],e,t))return!1;return!0}function Tb(i){return i.map((e,t)=>{const n=[];for(let s=0;s<i.length;s+=1){if(s===t)continue;const r=i[s],a=r.x-e.x,o=r.z-e.z,l=Math.hypot(a,o)||1;n.push({mx:(e.x+r.x)*.5,mz:(e.z+r.z)*.5,nx:a/l,nz:o/l})}return n})}function nf(i,e){const t=Math.hypot(i.x,i.z)||1,n=-i.x/t,s=-i.z/t;let r=0,a=0,o=0;for(let l=-4.4;l<=4.401;l+=.12)for(let c=-2.75;c<=2.751;c+=.12){if(l*l+c*c<1.15*1.15)continue;const u=l/(Hc-.2),d=c/(Gc-.2);if(u*u+d*d>1)continue;let h=!0;for(const f of e)if(-((l-f.mx)*f.nx+(c-f.mz)*f.nz)<.16){h=!1;break}h&&((l-i.x)*n+(c-i.z)*s<.8||(r+=l,a+=c,o+=1))}return o===0?{x:i.x*.55,z:i.z*.55}:{x:r/o,z:a/o}}function wb(i,e,t,n,s,r){for(const a of i)for(const o of Va(a.x,a.z,a.yaw,s,r)){for(const u of n)if(-((o.x-u.mx)*u.nx+(o.z-u.mz)*u.nz)<fb)return!1;const l=o.x/(Hc-zh),c=o.z/(Gc-zh);if(l*l+c*c>1||Math.hypot(o.x,o.z)<pb||(o.x-e.x)*t.x+(o.z-e.z)*t.z<mb)return!1}return!0}function Eb(i,e,t,n,s,r,a,o){const l=An*n,c=pn*n,u=Mb(e.x,e.z,o),d=-u.z,h=u.x,f=-e.z,m=e.x,_=i.x+e.x*s+f*r,g=i.z+e.z*s+m*r,p=a.length,v=[];for(let T=0;T<p;T+=1){const y=(T-(p-1)*.5)*(c+Zd),S=a[T];for(let M=0;M<S;M+=1){const A=(M-(S-1)*.5)*(l+gb);v.push({x:_+u.x*y+d*A,z:g+u.z*y+h*A,yaw:t})}}return v}function Gh({mage:i,axis:e,yaw:t,constraints:n,centreAxis:s,count:r,rows:a,splits:o,scales:l,offsets:c,angles:u}){for(const d of l){const h=An*d,f=pn*d;let m=null;for(const _ of o)for(const g of u)for(const p of c){const v=Eb(i,e,t,d,p.d,p.t,_,g);if(!wb(v,i,s,n,h,f)||!tf(v,h,f))continue;const T=_[0]-_[_.length-1],y=Math.abs(g)+T*.05+(Math.abs(p.d)+Math.abs(p.t))*.2;(m==null||y<m.score)&&(m={cards:v,score:y,scale:d,rows:a,split:_,angleOffset:g})}if(m!=null)return m}return null}function Ab(i,e,t){const n=nf(i,e),s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r)||1,o={x:s/a,z:r/a},l=Math.atan2(-(i.x-n.x),-(i.z-n.z)),c=Math.hypot(i.x,i.z)||1,u={x:-i.x/c,z:-i.z/c},d=Qd(t),h=d<3&&t>=3?[d,d+1]:[d],f=jd(t),m=[];for(let g=f;g>=Kd-1e-9;g-=.02)m.push(g);let _=null;for(const g of h){const p=ef(t,g);let v=Gh({mage:i,axis:o,yaw:l,constraints:e,centreAxis:u,count:t,rows:g,splits:p,scales:m,offsets:[{d:a,t:0}],angles:vb});if(v==null){const y=[{d:a,t:0}];for(const S of[-.5,-.25,.25,.5])y.push({d:a+S,t:0});for(const S of[-.5,-.25,.25,.5])y.push({d:a,t:S});for(const S of[-.3,.3])for(const M of[-.3,.3])y.push({d:a+S,t:M});v=Gh({mage:i,axis:o,yaw:l,constraints:e,centreAxis:u,count:t,rows:g,splits:p,scales:m,offsets:y,angles:[0,-.2,.2]})}if(v==null)continue;const T=v.scale*(g>d?.8:1);(_==null||T>_.weighted)&&(_={...v,weighted:T})}if(_==null){const p=pn*.2,v=[];for(let T=0;T<t;T+=1){const y=(T-(t-1)*.5)*(p+Zd);v.push({x:n.x+o.x*y,z:n.z+o.z*y,yaw:l})}return{yaw:l,scale:.2,rows:t,cards:v,anchor:n}}return{yaw:l,scale:_.scale,rows:_.rows,cards:_.cards,anchor:n}}const Cb=(()=>{const i=ws.game.position,e=ws.game.target,t=e.x-i.x,n=e.y-i.y,s=e.z-i.z,r=Math.hypot(t,n,s)||1;return{forwardY:n/r,forwardZ:s/r,posY:i.y,posZ:i.z,tanHalf:Math.tan(As.degToRad(ir/2))}})();function sf(i,e){const t=Cb;return((dt+Fi-t.posY)*t.forwardY+(i-t.posZ)*t.forwardZ)*t.tanHalf*e}function Rb(i,e){const t=It(e/.55,1,1.45),n=Math.max(1,Math.min(2.8,sf(-.9,e)));if(i<=1)return{centres:[0],half:Math.min(1.6,Math.max(.9,n-.34))};if(i===2){const l=Math.min(n-.3,.8*t);return{centres:[-l,l],half:l}}const s=i===3?.97:i===4?1:1.12,r=Math.min(1.95,n-.28,s*t),a=r*2/(i-1),o=[];for(let l=0;l<i;l+=1)o.push(-r+a*l);return{centres:o,half:a*.5}}function Pb(i,e,t,n,s,r){for(const a of i)for(const o of Va(a.x,a.z,a.yaw,n,s)){if(o.x<e-t+kh||o.x>e+t-kh)return!1;const l=o.x/(Hc-.08),c=o.z/(Gc-.08);if(l*l+c*c>1||Math.abs(o.x)<.55&&o.z>-.8&&o.z<.68||o.z<-2.62||o.z>.72||Math.abs(o.x)>sf(o.z,r)-.045)return!1}return!0}function Vh(i,e,t){const n=-2.45+e*.5+.02;return Math.max(n,Math.min(i.z+.05,-1.05))}function Lb(i,e,t,n,s){const r=Qd(n),a=r<3&&n>=3?[r,r+1]:n>=9?[r,r+1,r+2].filter(u=>u<=5):[r],o=jd(n);let l=null;for(const u of a){const d=ef(n,u);let h=null;for(let m=o;m>=Kd-1e-9&&h==null;m-=.01){const _=An*m,g=pn*m,p=Vh(i,g),v=p+(u-1)*.5*(g+Ko),T=Math.atan2(-(i.x-e),-(i.z-v)),y=It(T||0,-Hh,Hh);for(const S of d){const M=[];for(let x=0;x<u;x+=1){const E=p+x*(g+Ko),C=S[x];for(let I=0;I<C;I+=1)M.push({x:e+(I-(C-1)*.5)*(_+_b),z:E,yaw:y})}if(!Pb(M,e,t,_,g,s)||!tf(M,_,g))continue;const A=S[0]-S[S.length-1];(h==null||A<h.spread)&&(h={cards:M,scale:m,rows:u,split:S,spread:A,yaw:y})}}if(h==null)continue;const f=h.scale*(u>r?.8:1);(l==null||f>l.weighted)&&(l={...h,weighted:f})}if(l==null){const d=pn*.16,h=-2.45+d*.5+.02,f=[];for(let m=0;m<n;m+=1)f.push({x:e,z:h+m*(d+Ko),yaw:0});return{yaw:0,scale:.16,rows:n,cards:f,anchor:{x:e,z:h+.35}}}const c=Vh(i,pn*l.scale,l.rows);return{yaw:l.yaw,scale:l.scale,rows:l.rows,cards:l.cards,anchor:{x:e,z:c+.35}}}function Ib(i,e){const t=i.length,n=e<1.05,s=n?-.85:-1.85,r=.05,a=n?t<=2?.68:t<=4?.58:t<=6?.5:.45:1,o=(t<=2?.8:t<=4?.74:t<=6?.68:t<=8?.62:.55)*a,l=An*o,c=l*.88,u=t<=1?0:Math.max(.14,Math.min(c,(2.62-l)/(t-1))),d=[];for(let h=0;h<t;h+=1)d.push({x:s+(h-(t-1)*.5)*u,z:r,yaw:0});return{yaw:0,scale:o,rows:1,cards:d,anchor:{x:s,z:r}}}class Nb{constructor(e,{onFirstFrame:t=null,reducedMotion:n=!1,cardBackTextureUrl:s="",quality:r="auto",onFps:a=null}={}){this.canvas=e,this.reducedMotion=n,this.onFirstFrame=t,this.onFps=a,this.width=window.innerWidth,this.height=window.innerHeight,this.time=0,this.lastTimestamp=0,this.fps=0,this._fpsWindowStart=0,this._fpsFrames=0,this.mode="lobby",this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.shake=0,this.magesBySeat=new Map,this.rosterKey="",this.localLayoutSeatNumber=null,this.turnSeatNumber=null,this.targetedSeatNumber=null,this.handCards=new Map,this.handOrder=[],this.handInteraction={hoveredId:"",selectedId:"",draggingId:"",dragNdc:null,responseActive:!1,responseCardIds:new Set},this.onHandFrame=null,this.textureCache=new Map,this.centerState=null,this.diceCaption=null,this.particleCursor=0,this.enemyScreenPositions=new Map,this.seatWorldAnchors=new Map,this.cameraState={position:ws.lobby.position.clone(),target:ws.lobby.target.clone()},this.renderer=new Yd({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$t,this.renderer.toneMapping=$a,this.renderer.toneMappingExposure=1.045,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rr,this.renderer.setClearColor(198409,1);let o="";try{const u=this.renderer.getContext(),d=u.getExtension("WEBGL_debug_renderer_info");d&&(o=String(u.getParameter(d.UNMASKED_RENDERER_WEBGL)||""))}catch{o=""}this.isSoftwareRenderer=/swiftshader|llvmpipe|software/i.test(o);const l=new URLSearchParams(window.location.search),c=r==="full"||r==="fast"?r:"";this.fastMode=c?c==="fast":l.has("fast")||this.reducedMotion||this.isSoftwareRenderer&&!l.has("hq"),this.usePost=!this.fastMode,this.pixelRatio=this.fastMode?.72:Math.min(window.devicePixelRatio||1,1.55),this.renderer.shadowMap.enabled=!this.fastMode,this.maxAniso=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new Vl,this.camera=new un(ir,this.width/this.height,.05,90),this.camera.position.copy(this.cameraState.position),this.camera.lookAt(this.cameraState.target),this.scene.add(this.camera),this.glowTexture=Hy(),this.cardBackTexture=By(this.maxAniso),s&&new $l().load(s,u=>{var f;u.colorSpace=$t;const d=this.cardBackTexture.image,h=(f=d==null?void 0:d.getContext)==null?void 0:f.call(d,"2d");h&&(h.clearRect(0,0,d.width,d.height),h.drawImage(u.image,0,0,d.width,d.height),this.cardBackTexture.needsUpdate=!0)},void 0,()=>{}),this.cardShadowTexture=Vy(this.maxAniso),this.cardShadowGeometry=new Gt(eb,tb),this.textureLoader=new $l,this._buildEnvironmentMap(),this.environment=Qy(this.scene,this),this.handLayer=new yt,this.handLayer.name="PlayerHand",this.camera.add(this.handLayer),this.centerCardGroup=new yt,this.scene.add(this.centerCardGroup),this.objectLayer=new yt,this.objectLayer.name="TableObjects",this.scene.add(this.objectLayer),this.tableCardObjects=new Map,this.tableCardOrderBySeat=new Map,this.objectLayout=null,this.objectLayoutDirty=!0,this.objectLayoutKey="",this.hoveredTableCardId="",this.handScroll=0,this.handScrollTarget=0,this._buildParticles(),this._buildComposer(),this._onResize=this._onResize.bind(this),this._loop=this._loop.bind(this),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",u=>{u.pointerType!=="touch"&&(this.pointerTarget.x=It(u.clientX/this.width*2-1,-1,1),this.pointerTarget.y=It(u.clientY/this.height*2-1,-1,1))}),document.addEventListener("pointerleave",()=>{this.pointerTarget.x=0,this.pointerTarget.y=0}),this._onResize(),this.raf=requestAnimationFrame(this._loop)}_buildEnvironmentMap(){const e=new Vl;e.background=new Ze(198153);const t=[[16766881,12,[0,6.2,.5],[5.5,4.4,1]],[16750162,7,[7,2.4,-1],[3,4,1]],[5741014,7.5,[-6,3.4,-3.5],[4,6,1]],[16754268,7.5,[6,3.1,-4],[4,5,1]],[2782822,3.2,[0,.4,2.5],[12,7,1]],[6937588,2.4,[3.8,1.8,2],[2.2,2.2,1]],[2509980,4,[0,5.6,-7.5],[7,3.2,1]]];for(const[r,a,o,l]of t){const c=new Pt({color:new Ze(r).multiplyScalar(a),side:sn}),u=new ft(new Gt(1,1),c);u.position.set(...o),u.scale.set(...l),u.lookAt(0,1.4,0),e.add(u)}const n=new Zl(this.renderer);n.compileEquirectangularShader();const s=n.fromScene(e,.04,.1,60);this.envRT=s,this.scene.environment=s.texture,this.scene.environmentIntensity=.48,n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())})}_buildParticles(){this.particleCount=520,this.particleLimit=this.fastMode?220:520,this.particlePositions=new Float32Array(520*3),this.particleColors=new Float32Array(520*3),this.particleVelocity=new Float32Array(520*3),this.particleLife=new Float32Array(520),this.particleMaxLife=new Float32Array(520),this.particleBaseColor=new Float32Array(520*3);for(let s=0;s<520;s+=1)this.particlePositions[s*3+1]=-100;const t=new Lt;t.setAttribute("position",new Qt(this.particlePositions,3)),t.setAttribute("color",new Qt(this.particleColors,3)),t.setDrawRange(0,this.particleLimit);const n=new Ic({map:this.glowTexture,size:this.fastMode?.21:.17,transparent:!0,opacity:.92,vertexColors:!0,blending:Zt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.particles=new Sd(t,n),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_applyParticleBudget(e){if(!this.particles)return;const t=e?220:this.particleCount;if(t>this.particleLimit)for(let n=this.particleLimit;n<t;n+=1)this.particleLife[n]=0,this.particlePositions[n*3+1]=-100,this.particleColors[n*3]=0,this.particleColors[n*3+1]=0,this.particleColors[n*3+2]=0;this.particleLimit=t,this.particleCursor%=t,this.particles.geometry.setDrawRange(0,t),this.particles.material.size=e?.21:.17}_buildComposer(){!this.usePost||this.composer||(this.composer=new Ry(this.renderer),this.composer.addPass(new Py(this.scene,this.camera)),this.bloomPass=new Us(new de(this.width,this.height),.29,.54,.87),this.composer.addPass(this.bloomPass),this.composer.addPass(new Iy))}setQuality(e){const t=e==="fast";this.fastMode=t,this.usePost=!t,this.pixelRatio=t?.72:Math.min(window.devicePixelRatio||1,1.55);const n=this.renderer.shadowMap.enabled!==!t;this.renderer.shadowMap.enabled=!t,n&&(this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(s=>{const r=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(const a of r)a.needsUpdate=!0})),this._applyParticleBudget(t),t||this._buildComposer(),this._onResize()}_onResize(){this.objectLayoutDirty=!0;const e=this.canvas.getBoundingClientRect();this.width=Math.max(1,Math.round(e.width||window.innerWidth)),this.height=Math.max(1,Math.round(e.height||window.innerHeight)),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.repositionOpponents();const t=Math.min(window.devicePixelRatio||1,this.pixelRatio);this.renderer.setPixelRatio(t),this.renderer.setSize(this.width,this.height,!1),this.composer&&(this.composer.setPixelRatio(t),this.composer.setSize(this.width,this.height))}setMode(e){this.mode=e}setHandInteraction(e){Object.assign(this.handInteraction,e)}setTurnSeat(e){this.turnSeatNumber=e;for(const[t,n]of this.magesBySeat)n.turn=t===e}setTargetedSeat(e){this.targetedSeatNumber=e;for(const[t,n]of this.magesBySeat)n.targeted=t===e}syncRoster(e,t){var c,u,d;const n=[...e.seats].sort((h,f)=>h.seatNumber-f.seatNumber),s=t??((c=n[0])==null?void 0:c.seatNumber)??null,r=n.map(h=>`${h.seatNumber}:${h.controllerType}:${h.userId}`).join("|")+`#${s}`;if(r===this.rosterKey){for(const h of n){const f=this.magesBySeat.get(h.seatNumber);f&&f.setHandCount(h.handCount??((u=h.hand)==null?void 0:u.length)??0)}return}this.rosterKey=r,this.localLayoutSeatNumber=s;for(const h of this.magesBySeat.values())this.scene.remove(h.root);this.magesBySeat.clear();const a=n.find(h=>h.seatNumber===s)??null,o=n.filter(h=>h.seatNumber!==s);if(a){const h=Ih(this,Pa[0],{variant:a.seatNumber,isLocal:!0,handCount:a.handCount??((d=a.hand)==null?void 0:d.length)??4});this._placeMage(h,a.seatNumber,"local",-3.05,2.86),this.magesBySeat.set(a.seatNumber,h)}const l=Bh(o.length,this.camera.aspect);o.forEach((h,f)=>{var p;const m=Ih(this,db(f,f),{variant:h.seatNumber,isLocal:!1,handCount:h.handCount??((p=h.hand)==null?void 0:p.length)??4}),[_,g]=l[f]??[0,-3.2];this._placeMage(m,h.seatNumber,"opponent",_,g),this.magesBySeat.set(h.seatNumber,m)}),this.setTurnSeat(this.turnSeatNumber),this.setTargetedSeat(this.targetedSeatNumber),this.objectLayoutDirty=!0}_placeMage(e,t,n,s,r){e.root.position.set(s,0,r),e.root.rotation.y=Math.atan2(-s,-.35-r),e.root.userData.seatNumber=t,n==="local"&&(e.root.rotation.y=Math.atan2(0-s,-.35-r),e.root.visible=!1),this.scene.add(e.root)}repositionOpponents(){if(this.objectLayoutDirty=!0,this.localLayoutSeatNumber==null)return;const e=[...this.magesBySeat.keys()].filter(n=>n!==this.localLayoutSeatNumber).sort((n,s)=>n-s);if(e.length===0)return;const t=Bh(e.length,this.camera.aspect);e.forEach((n,s)=>{const r=this.magesBySeat.get(n);if(r==null)return;const[a,o]=t[s]??[0,-3.2];r.root.position.set(a,0,o),r.root.rotation.y=Math.atan2(-a,-.35-o)})}getMage(e){return this.magesBySeat.get(e)??null}getMageChestPosition(e,t=1.42){const n=this.getMage(e);return n?n.root.localToWorld(new L(0,t,.15)):new L(0,1.4,0)}_localEffectPosition(e=1.5){const t=this.camera.aspect<1.05,n=t?-2.15:-2.65,s=It((t?-.22:-.18)+(e-1.38)*.12,-.42,.04);return this.camera.localToWorld(new L(0,s,n))}getSeatEffectPosition(e,t=1.42){return e===this.localLayoutSeatNumber?this._localEffectPosition(t):this.getMageChestPosition(e,t)}_getLocalCardStart(){return this.camera.updateWorldMatrix(!0,!1),{position:this.camera.localToWorld(new L(0,-.78,-4.62)),quaternion:this.camera.quaternion.clone()}}projectSeat(e,t=2.88){if(e===this.localLayoutSeatNumber){const a=this._localEffectPosition(t-.55).project(this.camera);return{x:(a.x*.5+.5)*this.width,y:(-a.y*.5+.5)*this.height,visible:a.z<1}}const n=this.getMage(e);if(!n)return null;n.root.updateWorldMatrix(!0,!1);const r=n.root.localToWorld(new L(0,t,0)).clone().project(this.camera);return{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,visible:r.z>-1&&r.z<1}}projectPoint(e){const t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,visible:t.z>-1&&t.z<1}}_normalizePointer(e,t){const n=this.canvas.getBoundingClientRect();return new de((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}_prepareRaycaster(e,t){this.raycaster||(this.raycaster=new Bd);const n=this._normalizePointer(e,t);return this.raycaster.setFromCamera(n,this.camera),{raycaster:this.raycaster,ndc:n}}pickHandCard(e,t){const n=this.handOrder.length;if(n===0)return null;const s=this._handMetrics(),r=An/2+.015,a=pn/2+.015,o=[[-r,-a],[r,-a],[r,a],[-r,a]],l=[new L,new L,new L,new L],c=[[0,0],[0,0],[0,0],[0,0]],u=this.canvas.getBoundingClientRect();let d=null;for(let h=0;h<n;h+=1){const f=this.handCards.get(this.handOrder[h]);if(!f)continue;const m=this._handBasePose(h,n,s,this.handScroll),_=Math.cos(m.rotation),g=Math.sin(m.rotation);for(let T=0;T<4;T+=1){const[y,S]=o[T];l[T].set(m.x+y*_-S*g,m.y+y*g+S*_,m.z).applyMatrix4(this.camera.projectionMatrix),c[T][0]=u.left+(l[T].x*.5+.5)*u.width,c[T][1]=u.top+(-l[T].y*.5+.5)*u.height}let p=0,v=!0;for(let T=0;T<4;T+=1){const[y,S]=c[T],[M,A]=c[(T+1)%4],x=(M-y)*(t-S)-(A-S)*(e-y);if(Math.abs(x)<1e-4)continue;const E=x>0?1:-1;if(p===0)p=E;else if(p!==E){v=!1;break}}v&&(d=f)}return d}pickOpponent(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=[];for(const[a,o]of this.magesBySeat)a!==this.localLayoutSeatNumber&&s.push(o.root);const r=n.intersectObjects(s,!0);for(const a of r){const o=hb(a.object);if(o!=null&&o!==this.localLayoutSeatNumber)return o}return null}isOverPlayArea(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=new di(new L(0,1,0),-dt),r=new L;return n.ray.intersectPlane(s,r)?Math.abs(r.x)<4.25&&Math.abs(r.z)<2.55:!1}ndcToHandWorld(e){const t=_s-.16,n=Math.tan(As.degToRad(ir/2))*t;return new L(e.x*n*this.camera.aspect,e.y*n+.06,-t)}_getCardTexture(e){if(!e)return Promise.resolve(null);if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.textureLoader.loadAsync(e).then(n=>(n.colorSpace=$t,n.anisotropy=Math.max(4,this.maxAniso),n.needsUpdate=!0,n)).catch(()=>null);return this.textureCache.set(e,t),t}_makeCardMaterial(){return new Pt({color:16777215,transparent:!0,alphaTest:.05,side:sn,toneMapped:!1})}_makeCardShadowMaterial(e=.68){return new Pt({map:this.cardShadowTexture,transparent:!0,opacity:e,depthWrite:!1,toneMapped:!1})}getScreenRectForMesh(e){if(!e)return null;e.updateWorldMatrix(!0,!1);const t=this.canvas.getBoundingClientRect(),n=An/2,s=pn/2,r=[[-n,-s],[n,-s],[n,s],[-n,s]];let a=1/0,o=1/0,l=-1/0,c=-1/0;const u=new L;for(const[d,h]of r){u.set(d,h,0).applyMatrix4(e.matrixWorld).project(this.camera);const f=t.left+(u.x*.5+.5)*t.width,m=t.top+(-u.y*.5+.5)*t.height;a=Math.min(a,f),o=Math.min(o,m),l=Math.max(l,f),c=Math.max(c,m)}return!Number.isFinite(a)||!Number.isFinite(o)?null:{x:a,y:o,width:Math.max(1,l-a),height:Math.max(1,c-o)}}getHandCardScreenRect(e){const t=this.handCards.get(e);if(!t)return null;const n=this.getScreenRectForMesh(t.mesh);return n?{...n,rotation:-4}:null}_createHandCard(e){const t=new ft(new Gt(An,pn),this._makeCardMaterial());t.userData={kind:"hand-card",instanceId:e.instanceId},t.renderOrder=10,t.material.depthTest=!1,t.material.depthWrite=!1;const n=new Is(new Xi({map:this.glowTexture,color:6540031,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Zt,toneMapped:!1}));n.scale.set(1.28,1.8,1),n.visible=!1,n.renderOrder=4;const s=new ft(this.cardShadowGeometry,this._makeCardShadowMaterial(.66));s.material.depthTest=!1,s.renderOrder=1,this.handLayer.add(s,n,t);const r={instanceId:e.instanceId,card:e,mesh:t,glow:n,shadow:s,position:new L(0,Zo,-_s),targetPosition:new L(0,Zo,-_s),rotation:0,targetRotation:0,scale:1,targetScale:1,zIndex:0,responseUsable:!1,initialized:!1};return this._getCardTexture(e.imageUrl).then(a=>{if(a==null)return;const o=this.handCards.get(e.instanceId);o!=null&&(o.mesh.material.map=a,o.mesh.material.needsUpdate=!0)}),r}setHand(e){var h;const t=ub(e),n=new Set(this.handOrder),s=new Set(t.map(f=>f.instanceId));for(const[f,m]of[...this.handCards.entries()])s.has(f)||(this.handLayer.remove(m.mesh,m.glow,m.shadow),m.mesh.geometry.dispose(),m.mesh.material.dispose(),m.glow.material.dispose(),m.shadow.material.dispose(),this.handCards.delete(f));for(const f of t){const m=this.handCards.get(f.instanceId);if(m){if(((h=m.card)==null?void 0:h.imageUrl)!==f.imageUrl){const _=f.imageUrl;this._getCardTexture(_).then(g=>{var v;if(g==null)return;const p=this.handCards.get(f.instanceId);p==null||((v=p.card)==null?void 0:v.imageUrl)!==_||(p.mesh.material.map=g,p.mesh.material.needsUpdate=!0)})}m.card=f}else this.handCards.set(f.instanceId,this._createHandCard(f))}this.handOrder=t.map(f=>f.instanceId),s.has(this.handInteraction.hoveredId)||(this.handInteraction.hoveredId=""),s.has(this.handInteraction.selectedId)||(this.handInteraction.selectedId=""),s.has(this.handInteraction.draggingId)||(this.handInteraction.draggingId="");const r=this.handOrder.some(f=>n.has(f));if(n.size===0||!r){this.handScroll=0,this.handScrollTarget=0;return}const a=this.handOrder.filter(f=>!n.has(f));if(a.length===0)return;const o=this._handMetrics();if(o.maxShift<=1e-4)return;const l=a[a.length-1],u=(this.handOrder.indexOf(l)-(this.handOrder.length-1)/2)*o.spacing,d=u+this.handScrollTarget;if(d>o.centerLimit||d<-o.centerLimit){const f=d>o.centerLimit?o.centerLimit-u:-o.centerLimit-u;this.handScrollTarget=It(f,-o.maxShift,o.maxShift)}}_handMetrics(){const t=Math.tan(As.degToRad(ir/2))*_s*this.camera.aspect,n=this.handOrder.length,s=It(t*.16,.28,.48),r=n>1?(n-1)/2*s:0,a=Math.max(.18,t-An*.5-rb),o=Math.max(0,r-a),l=t*2/Math.max(1,this.width);return{spacing:s,visibleHalfWidth:t,total:n,contentHalf:r,centerLimit:a,maxShift:o,worldPerPixel:l}}_handBasePose(e,t,n,s){const a=(e-(t-1)/2)*n.spacing+s,o=Zo+Math.abs(a)*nb,l=-_s-Math.abs(a)*sb,c=-a*ib;return{x:a,y:o,z:l,rotation:c}}isPointInHandZone(e,t){return-(t/Math.max(1,this.height)*2-1)<-.2}scrollHandByWheel(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=It(this.handScrollTarget-e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}scrollHandByDragPixels(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=It(this.handScrollTarget+e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}stepHandScroll(e){if(this.handOrder.length===0)return!1;const t=this._handMetrics();if(t.maxShift<=1e-4)return!1;const n=Math.max(.26,t.spacing*2.4);return this.handScrollTarget=It(this.handScrollTarget-e*n,-t.maxShift,t.maxShift),!0}getHandScrollInfo(){const e=this._handMetrics(),t=e.maxShift>1e-4,n=t?this.handScrollTarget:0,s=t?this.handScroll:0;return{scrollable:t,canPrev:t&&n<e.maxShift-.002,canNext:t&&n>-e.maxShift+.002,progress:t?It((e.maxShift-s)/(2*e.maxShift),0,1):0}}_updateHand(e){var m;const t=this.handOrder,n=t.length;if(n===0){this.handScroll=0,this.handScrollTarget=0;return}const s=this.handInteraction,r=this._handMetrics();this.handScrollTarget=r.maxShift>1e-4?It(this.handScrollTarget,-r.maxShift,r.maxShift):0;const a=1-Math.exp(-e*18);this.handScroll+=(this.handScrollTarget-this.handScroll)*a,Math.abs(this.handScrollTarget-this.handScroll)<4e-4&&(this.handScroll=this.handScrollTarget),(m=this.onHandFrame)==null||m.call(this);const o=s.draggingId||s.selectedId||s.hoveredId,l=o?t.indexOf(o):-1,c=s.draggingId&&s.dragNdc?this.ndcToHandWorld(s.dragNdc):null,u=this.camera.aspect,d=Math.tan(As.degToRad(ir/2))*_s,h=d*u,f=pn/2;for(let _=0;_<n;_+=1){const g=t[_],p=this.handCards.get(g);if(!p)continue;const v=this._handBasePose(_,n,r,this.handScroll);let T=v.x,y=v.y,S=v.z,M=v.rotation,A=1;const x=s.hoveredId===g,E=s.selectedId===g||s.draggingId===g,C=s.draggingId===g;let I=0;if(!C&&!E&&l>=0){const ne=Math.abs(_-l);I=Math.exp(-(ne*ne)/(2*Nh*Nh)),I<.004&&(I=0)}if(C&&c)T=It(c.x,-h+.42,h-.42),y=It(c.y,-d+.52,d-.6),S=c.z,M=0,A=1.07;else if(E)y+=.33,S+=.44,M=0,A=1.4;else if(I>0){const ne=1+ab*I,Y=Math.sin(v.rotation),re=Math.cos(v.rotation),se=v.x+f*Y,Ue=v.y-f*re,Pe=ob*I;T=se-f*ne*Y,y=Ue+Pe+f*ne*re,S=v.z+lb*I,M=v.rotation,A=ne}p.targetPosition.set(T,y,S),p.targetRotation=M,p.targetScale=A,p.zIndex=E?2e3:x?1700:100+_,p.initialized||(this.reducedMotion?(p.position.copy(p.targetPosition),p.rotation=p.targetRotation,p.scale=p.targetScale):(p.position.set(p.targetPosition.x,p.targetPosition.y-.46,p.targetPosition.z+.12),p.rotation=p.targetRotation*.75,p.scale=p.targetScale*.9),p.initialized=!0);const N=1-Math.exp(-e*(C?28:E||x||I>.02?20:17));p.position.lerp(p.targetPosition,N),p.rotation+=(p.targetRotation-p.rotation)*N,p.scale+=(p.targetScale-p.scale)*N,p.mesh.position.copy(p.position),p.mesh.rotation.z=p.rotation;const k=x&&!C&&!s.selectedId?this.pointer.y*.055:0,U=x&&!C&&!s.selectedId?this.pointer.x*.085:0;p.mesh.rotation.x+=(k-p.mesh.rotation.x)*N,p.mesh.rotation.y+=(U-p.mesh.rotation.y)*N,p.mesh.scale.setScalar(p.scale),p.mesh.renderOrder=p.zIndex;const H=p.shadow;H.position.set(p.mesh.position.x+.05*p.scale,p.mesh.position.y-.066*p.scale,p.mesh.position.z-.012),H.rotation.z=p.mesh.rotation.z,H.scale.setScalar(p.scale),H.renderOrder=p.zIndex-.5,H.material.opacity=x||E?.8:.62;const $=s.responseActive&&s.responseCardIds.has(g),V=s.responseActive&&!$&&g!==s.hoveredId&&g!==s.selectedId;if(p.responseUsable=$,p.mesh.material.color.setScalar(V?.42:1),p.mesh.material.opacity=V?.7:1,p.glow.visible=$,$){const ne=.5+Math.sin(this.time*5+_)*.5;p.glow.material.opacity=.42+ne*.28,p.glow.position.copy(p.position),p.glow.position.z-=.035,p.glow.renderOrder=p.zIndex-1,p.glow.scale.set(1.22+ne*.06,1.72+ne*.08,1)}}}async showPlayedCard(e,t){var m,_;if(e==null){this.clearCenterCard();return}if(((_=(m=this.centerState)==null?void 0:m.card)==null?void 0:_.instanceId)===e.instanceId)return;this.clearCenterCard();const n=new ft(new Gt(An,pn),this._makeCardMaterial());n.material.color.setHex(14142905),n.renderOrder=3,this.centerCardGroup.add(n);const s=this.getMage(t),r=t===this.localLayoutSeatNumber,a=r?this._getLocalCardStart():null,o=a?a.position:s?this.getMageChestPosition(t,1.55):new L(0,2.2,-1.2),l=new L(0,dt+.07,-.08),c=new Rn().setFromEuler(new bn(-Math.PI/2,0,0)),u=a?a.quaternion:s?new Rn().setFromEuler(new bn(-.14,s.root.rotation.y,0)):c.clone();n.position.copy(o),n.quaternion.copy(u),n.scale.setScalar(.82);const d=new ft(this.cardShadowGeometry,this._makeCardShadowMaterial(0));d.quaternion.copy(Zs),d.position.set(l.x+.055,xa+.001,l.z+.07),d.scale.setScalar(.9),d.renderOrder=2,this.centerCardGroup.add(d);const h={card:e,actorSeatNumber:t,mesh:n,shadow:d,elapsed:0,duration:this.reducedMotion?1:.76,start:o.clone(),finalPosition:l,startQuaternion:u,finalQuaternion:c,arrived:!1};if(this.centerState=h,s){s.cast(1);const g=r?this.getSeatEffectPosition(t,1.6):this.getMageChestPosition(t,2.55);this.spawnBurst(g,s.palette.glow,12,{upward:!0,speed:.65,duration:.65})}const f=await this._getCardTexture(e.imageUrl);this.centerState===h&&f&&(n.material.map=f,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}clearCenterCard(){this.centerState&&(this.centerCardGroup.remove(this.centerState.mesh,this.centerState.shadow),this.centerState.mesh.geometry.dispose(),this.centerState.mesh.material.dispose(),this.centerState.shadow.material.dispose(),this.centerState=null)}refreshCenterCard(e){var s,r;const t=this.centerState;if(t==null||e==null||((s=t.card)==null?void 0:s.instanceId)!==e.instanceId||((r=t.card)==null?void 0:r.imageUrl)===e.imageUrl)return;t.card=e;const n=e.imageUrl;this._getCardTexture(n).then(a=>{var o;a==null||this.centerState!==t||((o=t.card)==null?void 0:o.imageUrl)!==n||(t.mesh.material.map=a,t.mesh.material.color.setHex(16777215),t.mesh.material.needsUpdate=!0)})}_updateCenterCard(e){const t=this.centerState;if(!t)return;t.elapsed+=e;const n=It(t.elapsed/t.duration,0,1),s=Oh(n);if(t.mesh.position.lerpVectors(t.start,t.finalPosition,s),t.mesh.position.y+=Math.sin(n*Math.PI)*.82,t.mesh.quaternion.slerpQuaternions(t.startQuaternion,t.finalQuaternion,Uh(n)),t.mesh.rotation.z+=Math.sin(n*Math.PI)*.1,t.mesh.scale.setScalar(Dh(.82,1,s)),t.shadow){const r=Uh(It((n-.12)/.72,0,1));t.shadow.material.opacity=r*.8,t.shadow.position.set(t.finalPosition.x+.055+(1-r)*.05,xa+.001,t.finalPosition.z+.07+(1-r)*.05),t.shadow.scale.setScalar(Dh(.88,1.04,r))}!t.arrived&&n>=1&&(t.arrived=!0,this.spawnBurst(t.finalPosition.clone().add(new L(0,.12,0)),16766083,16,{upward:!0,speed:.6,duration:.55}))}_ensureObjectLayout(){if(this.objectLayout!=null&&!this.objectLayoutDirty)return this.objectLayout;this.objectLayoutDirty=!1;const e=this.camera.aspect,t=new Map,n=this.localLayoutSeatNumber,s=n!=null?this.magesBySeat.get(n):null,r=s?{x:s.root.position.x,z:s.root.position.z}:{...xb},a=[...this.magesBySeat.keys()].filter(h=>h!==n).sort((h,f)=>h-f),o=a.map(h=>{const f=this.magesBySeat.get(h);return{x:f.root.position.x,z:f.root.position.z}});o.push(r,yb);const l=Tb(o),c=e<1.05,u=c?Rb(a.length,e):null,d=(h,f)=>{if(f==null||h.length===0)return;const m=new Rn().setFromAxisAngle(bb,f.yaw).multiply(Zs);h.forEach((_,g)=>{const p=f.cards[g];p!=null&&(_.targetPosition.set(p.x,dt+Fi,p.z),_.targetScale=f.scale,_.targetYaw=p.yaw,_.targetQuaternion.copy(m))})};if(a.forEach((h,f)=>{const m=this.magesBySeat.get(h);if(m==null)return;const _={x:m.root.position.x,z:m.root.position.z},g=this.tableCardOrderBySeat.get(h)??[];let p=null,v;if(c){const T=u.centres[f]??0;v={x:T,z:It(_.z+1.25,-2.45,-.75)+.35},g.length>0&&(p=Lb(_,T,u.half,g.length,e))}else{const T=l[f];v=nf(_,T),g.length>0&&(p=Ab(_,T,g.length))}p!=null&&(v=p.anchor),t.set(h,{anchor:v,yaw:p!=null?p.yaw:0,scale:p!=null?p.scale:0,cards:p!=null?p.cards:[]}),d(g,p)}),n!=null){const h=this.tableCardOrderBySeat.get(n)??[],f=Ib(h,e);t.set(n,{anchor:f.anchor,yaw:0,scale:f.scale,cards:f.cards}),d(h,f)}return this.objectLayout=t,t}_getObjectAnchor(e){if(e===this.localLayoutSeatNumber)return this.camera.aspect<1.05?new L(-.85,dt+Fi,.05):new L(-1.85,dt+Fi,.05);const n=this._ensureObjectLayout().get(e);if(n!=null)return new L(n.anchor.x,dt+Fi,n.anchor.z);const s=this.getMage(e);return s?new L(s.root.position.x*.55,dt+Fi,s.root.position.z*.55):null}_createTableObject(e,t){var d;const n=new ft(new Gt(An,pn),this._makeCardMaterial());n.userData={kind:"table-object",instanceId:e.instanceId,seatNumber:t},n.material.color.setHex(14142905);const s=this.getMage(t),r=t===this.localLayoutSeatNumber?this._getLocalCardStart():null,a=r?r.position:s?this.getMageChestPosition(t,1.55):new L(0,dt+.5,-1.2),o=r?r.quaternion:s?new Rn().setFromEuler(new bn(-.14,s.root.rotation.y,0)):Zs.clone();n.position.copy(a),n.quaternion.copy(o),n.scale.setScalar(.62),n.renderOrder=20,this.objectLayer.add(n);const l=new ft(new Gt(1,1),new Pt({map:this.glowTexture,color:((d=s==null?void 0:s.palette)==null?void 0:d.glow)??15121778,transparent:!0,opacity:0,depthWrite:!1,blending:Zt,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.renderOrder=12,this.objectLayer.add(l);const c=new ft(this.cardShadowGeometry,this._makeCardShadowMaterial(0));c.quaternion.copy(Zs),c.position.set(a.x,xa,a.z),c.renderOrder=11,c.visible=!1,this.objectLayer.add(c);const u={card:e,seatNumber:t,mesh:n,glow:l,shadow:c,position:a.clone(),targetPosition:a.clone(),targetQuaternion:Zs.clone(),targetYaw:0,scale:.62,targetScale:.74,glowOpacity:0};return this._getCardTexture(e.imageUrl).then(h=>{if(h==null)return;const f=this.tableCardObjects.get(e.instanceId);f==null||f.mesh!==n||(n.material.map=h,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}),u}_disposeTableObject(e){this.objectLayer.remove(e.mesh,e.glow,e.shadow),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.glow.geometry.dispose(),e.glow.material.dispose(),e.shadow.material.dispose()}setTableObjects(e){var r,a;const t=new Set,n=new Map;for(const o of e??[]){const l=[];for(const c of o.cards??[]){if((c==null?void 0:c.instanceId)==null)continue;t.add(c.instanceId);let u=this.tableCardObjects.get(c.instanceId);if(u){if(((r=u.card)==null?void 0:r.imageUrl)!==c.imageUrl){const d=c.imageUrl;this._getCardTexture(d).then(h=>{var m;if(h==null)return;const f=this.tableCardObjects.get(c.instanceId);f!==u||((m=f.card)==null?void 0:m.imageUrl)!==d||(u.mesh.material.map=h,u.mesh.material.color.setHex(16777215),u.mesh.material.needsUpdate=!0)})}u.card=c,u.seatNumber!==o.seatNumber&&(u.seatNumber=o.seatNumber,u.mesh.userData.seatNumber=o.seatNumber)}else u=this._createTableObject(c,o.seatNumber),this.tableCardObjects.set(c.instanceId,u);l.push(u)}l.length>0&&n.set(o.seatNumber,l)}for(const[o,l]of[...this.tableCardObjects.entries()])t.has(o)||(this._disposeTableObject(l),this.tableCardObjects.delete(o));this.tableCardOrderBySeat=n;let s="";for(const[o,l]of n){s+=`${o}:`;for(const c of l)s+=`${((a=c.card)==null?void 0:a.instanceId)??""},`;s+="|"}s!==this.objectLayoutKey&&(this.objectLayoutDirty=!0),this.objectLayoutKey=s,t.has(this.hoveredTableCardId)||(this.hoveredTableCardId="")}setTableHover(e){this.hoveredTableCardId=e||""}pickTableCard(e,t){var c,u;const{raycaster:n}=this._prepareRaycaster(e,t),s=[],r=new Map;for(const d of this.tableCardObjects.values())d.mesh.visible&&(s.push(d.mesh),r.set(d.mesh,d));if((c=this.centerState)!=null&&c.mesh&&s.push(this.centerState.mesh),s.length===0)return null;const a=n.intersectObjects(s,!1);if(a.length===0)return null;const o=a[0].object;if(((u=this.centerState)==null?void 0:u.mesh)===o)return{card:this.centerState.card,ownerSeatNumber:this.centerState.actorSeatNumber??null,source:"played",mesh:o,screenRect:this.getScreenRectForMesh(o)};const l=r.get(o);return l?{card:l.card,ownerSeatNumber:l.seatNumber,source:"object",mesh:o,screenRect:this.getScreenRectForMesh(o)}:null}_updateTableObjects(e){var n;const t=this._ensureObjectLayout();for(const[s,r]of this.tableCardOrderBySeat){if(r.length===0)continue;const a=t.get(s);if(a==null||a.scale<=0)continue;const o=this.getMage(s),l=a.scale;for(let c=0;c<r.length;c+=1){const u=r[c],d=this.hoveredTableCardId===u.card.instanceId;u.targetPosition.y=dt+Fi+(d?cb:0),u.targetScale=l*(d?1.08:1);const h=1-Math.exp(-e*(d?14:9));u.position.lerp(u.targetPosition,h),u.scale+=(u.targetScale-u.scale)*h,u.mesh.position.copy(u.position),u.mesh.scale.setScalar(u.scale),u.mesh.quaternion.slerp(u.targetQuaternion,1-Math.exp(-e*8)),u.mesh.renderOrder=d?60:20+c;const f=u.position.distanceTo(u.targetPosition),_=It(1-f/.7,0,1)*(d?.34:.2);u.glowOpacity+=(_-u.glowOpacity)*(1-Math.exp(-e*8)),((n=o==null?void 0:o.palette)==null?void 0:n.glow)!=null&&u.glow.material.color.setHex(o.palette.glow),u.glow.material.opacity=u.glowOpacity,u.glow.position.set(u.position.x,dt+.05,u.position.z),u.glow.quaternion.copy(u.targetQuaternion),u.glow.scale.set(An*u.scale*2.1,pn*u.scale*1.8,1);const g=It(1-f/.85,0,1);u.shadow.visible=g>.01;const p=u.targetYaw,v=Math.cos(p),T=Math.sin(p);u.shadow.quaternion.copy(u.targetQuaternion),u.shadow.position.set(u.targetPosition.x+v*.052+T*.07,xa+c*.0015,u.targetPosition.z-T*.052+v*.07),u.shadow.scale.setScalar(u.scale*.98),u.shadow.material.opacity=g*(d?.78:.68)}}}setSeatGlow(e,t){const n=this.getMage(e);n&&n.cast(t)}inferTone(e){const t=`${(e==null?void 0:e.name)??""} ${(e==null?void 0:e.cardId)??""}`.toLowerCase();if(/fire|flame|feu|inferno|burn|brul|dragon/.test(t))return 16747069;if(/ice|frost|glace|gel|froid|cold|freeze/.test(t))return 8315903;if(/acid|poison|venin|venom|peste|plague/.test(t))return 9298537;if(/lightning|electric|eclair|orage|storm|tempete|foudre/.test(t))return 9160959;if(/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(t))return 12483583;if(/heal|soin|potion|vital|energy|energie|resurrect/.test(t))return 8843182;if(/shield|protection|robe|anneau|ring|resistance|armure|sanctuaire/.test(t))return 15977853;switch(e==null?void 0:e.categoryCode){case"AD":return 16744261;case"AM":return 16735338;case"A":return 8381094;case"O":return 15121778;case"CA":return 7589887;case"SO":return 11110399;case"E":return 16765818;case"SC":return 12159231;default:return 10346495}}triggerCardEffect(e,t,n=[]){const s=this.getMage(t);s&&s.cast(1);const r=this.inferTone(e),a=n.length>0?n:[t];for(const o of a){if(!this.getMage(o))continue;const c=o===this.localLayoutSeatNumber,u=this.getSeatEffectPosition(o,1.52);this.spawnBurst(u,r,26,{upward:/heal|soin|potion|vital|energy|energie/i.test((e==null?void 0:e.name)??""),speed:1.15,duration:.9}),c?this.spawnRing(u,r,.065,.58,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(o,u),r,.55,.7)}}triggerDamage(e,t){const n=this.getMage(e);n&&n.hurt();const s=e===this.localLayoutSeatNumber,r=this.getSeatEffectPosition(e,1.38);this.spawnBurst(r,16735043,Math.min(46,22+t*2),{speed:1.35,duration:.95}),this.spawnBurst(r.clone().add(new L(0,.2,0)),16765850,8,{speed:.8,duration:.65}),s?this.spawnRing(r,16736840,.085,.68,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,r),16736840,.72,.75),this.shake=Math.min(1,this.shake+.55)}triggerHeal(e,t){const n=e===this.localLayoutSeatNumber,s=this.getSeatEffectPosition(e,1.45);this.spawnBurst(s,7598240,Math.min(42,18+t*2),{upward:!0,speed:.8,duration:1.1}),this.spawnBurst(s.clone().add(new L(0,.25,0)),16769953,10,{upward:!0,speed:.55,duration:.9}),n?this.spawnRing(s,8188074,.065,.72,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,s),8188074,.6,.82)}_getTargetRingPosition(e,t){const n=this._getObjectAnchor(e);return n!=null?new L(n.x,dt+.062,n.z):new L((t==null?void 0:t.x)??0,dt+.062,(t==null?void 0:t.z)??0)}spawnRing(e,t,n=.8,s=.6,{billboard:r=!1}={}){const a=new Pt({color:t,transparent:!0,opacity:.75,blending:Zt,depthWrite:!1,side:sn,toneMapped:!1}),o=new ft(new Ar(.18,.23,40),a);r?o.quaternion.copy(this.camera.quaternion):o.rotation.x=-Math.PI/2,o.position.copy(e),o.userData={kind:"ring",age:0,duration:s,grow:n},this.scene.add(o),this.rings??(this.rings=[]),this.rings.push(o)}spawnBurst(e,t,n=20,{speed:s=1,duration:r=.8,upward:a=!1}={}){const o=new Ze(t);for(let l=0;l<n;l+=1){const c=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particleLimit;const u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1),h=s*(.3+Math.random()*.9),f=Math.sin(d)*Math.cos(u)*h,m=Math.sin(d)*Math.sin(u)*h,_=a?Math.abs(Math.cos(d))*h*.85+.25:Math.cos(d)*h*.55+.36;this.particlePositions[c*3]=e.x+(Math.random()-.5)*.15,this.particlePositions[c*3+1]=e.y+(Math.random()-.5)*.18,this.particlePositions[c*3+2]=e.z+(Math.random()-.5)*.15,this.particleVelocity[c*3]=f,this.particleVelocity[c*3+1]=_,this.particleVelocity[c*3+2]=m,this.particleLife[c]=r*(.62+Math.random()*.48),this.particleMaxLife[c]=this.particleLife[c],this.particleBaseColor[c*3]=o.r,this.particleBaseColor[c*3+1]=o.g,this.particleBaseColor[c*3+2]=o.b}}_updateParticles(e){const t=this.particlePositions,n=this.particleColors;for(let s=0;s<this.particleLimit;s+=1){const r=this.particleLife[s];if(r<=0){n[s*3]=0,n[s*3+1]=0,n[s*3+2]=0;continue}const a=r-e;this.particleLife[s]=a;const o=Math.exp(-e*1.9);this.particleVelocity[s*3+1]-=e*1.3,this.particleVelocity[s*3]*=o,this.particleVelocity[s*3+1]*=o,this.particleVelocity[s*3+2]*=o,t[s*3]+=this.particleVelocity[s*3]*e,t[s*3+1]+=this.particleVelocity[s*3+1]*e,t[s*3+2]+=this.particleVelocity[s*3+2]*e;const l=Math.max(0,a/this.particleMaxLife[s]),c=.75+Math.sin(this.time*24+s*7.3)*.25;n[s*3]=this.particleBaseColor[s*3]*l*c,n[s*3+1]=this.particleBaseColor[s*3+1]*l*c,n[s*3+2]=this.particleBaseColor[s*3+2]*l*c}if(this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0,this.rings)for(let s=this.rings.length-1;s>=0;s-=1){const r=this.rings[s];r.userData.age+=e;const a=It(r.userData.age/r.userData.duration,0,1),o=r.userData.grow,l=1+Oh(a)*o*7.5;r.scale.setScalar(l),r.material.opacity=(1-a)*.75,a>=1&&(this.scene.remove(r),r.geometry.dispose(),r.material.dispose(),this.rings.splice(s,1))}}_updateCamera(e){const t=ws[this.mode]??ws.lobby,n=1-Math.exp(-e*2.1);this.cameraState.position.lerp(t.position,n),this.cameraState.target.lerp(t.target,n),this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*Math.min(1,e*2.8),this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*Math.min(1,e*2.8);const s=this.reducedMotion?0:this.pointer.x*.28,r=this.reducedMotion?0:-this.pointer.y*.14,a=this.shake,o=Math.sin(this.time*62)*.05*a,l=Math.cos(this.time*48)*.035*a;this.shake=Math.max(0,this.shake-e*2.5),this.camera.position.set(this.cameraState.position.x+s+o,this.cameraState.position.y+r+l,this.cameraState.position.z);const c=this.cameraState.target;this.camera.lookAt(c.x+s*.12,c.y+r*.15,c.z)}_sampleFps(e){if(this._fpsWindowStart===0||document.hidden){this._fpsWindowStart=e,this._fpsFrames=0;return}this._fpsFrames+=1;const t=e-this._fpsWindowStart;if(t>2500){this._fpsWindowStart=e,this._fpsFrames=0;return}if(t>=500){const n=this._fpsFrames*1e3/t;this._fpsWindowStart=e,this._fpsFrames=0,this.fps=n,this.onFps&&this.onFps(n)}}_loop(e){var n;this.raf=requestAnimationFrame(this._loop),this._sampleFps(e);const t=this.lastTimestamp===0?1/60:Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e,this.time+=t,this._updateCamera(t),this.environment.update(this.time,t,this.pointer);for(const s of this.magesBySeat.values())s.update(this.time,t);this._updateHand(t),this._updateCenterCard(t),this._updateTableObjects(t),this._updateParticles(t),this.usePost&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.firstFrameSent||(this.firstFrameSent=!0,(n=this.onFirstFrame)==null||n.call(this))}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const Ql=844/1264,ya=1,jo=1/Ql,Qo=32,Ks=5,Db=620,Wh=1.012,el=new WeakMap;function Ai(i,e,t){return Math.max(e,Math.min(t,i))}function vs(i,e,t){return i+(e-i)*t}function Ub(i){const e=Ai(i,0,1);return 1-Math.pow(1-e,3)}function Ob(i,e,t){const n=new Pd,s=i/2,r=e/2,a=Math.min(t,s,r);return n.moveTo(-s+a,-r),n.lineTo(s-a,-r),n.quadraticCurveTo(s,-r,s,-r+a),n.lineTo(s,r-a),n.quadraticCurveTo(s,r,s-a,r),n.lineTo(-s+a,r),n.quadraticCurveTo(-s,r,-s,r-a),n.lineTo(-s,-r+a),n.quadraticCurveTo(-s,-r,-s+a,-r),n}function Fb(i){if(i==null||typeof i!="object")return null;if(el.has(i))return el.get(i);try{const e=i.naturalWidth||i.width,t=i.naturalHeight||i.height;if(!e||!t)return null;const n=Math.min(1,512/Math.max(e,t)),s=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n)),a=document.createElement("canvas");a.width=s,a.height=r;const o=a.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.clearRect(0,0,s,r),o.drawImage(i,0,0,s,r);const l=o.getImageData(0,0,s,r).data;let c=s,u=r,d=-1,h=-1;for(let m=0;m<r;m+=1)for(let _=0;_<s;_+=1)l[(m*s+_)*4+3]<=200||(_<c&&(c=_),_>d&&(d=_),m<u&&(u=m),m>h&&(h=m));const f=d<0?null:{width:(d-c+1)/s,height:(h-u+1)/r};return el.set(i,f),f}catch{return null}}class Bb{constructor(e,{backTextureUrl:t="",onRequestClose:n=null}={}){this.canvas=e,this.backTextureUrl=t,this.onRequestClose=n,this.isOpen=!1,this.currentCard=null,this.raf=0,this.lastTime=0,this.width=0,this.height=0,this.visibleH=3,this.visibleW=5,this.baseScale=1,this.zoom=1,this.zoomTarget=1,this.yaw=-.16,this.pitch=.03,this.yawTarget=-.16,this.pitchTarget=.03,this.fly=null,this.drag=null,this.pointerOverCard=!1,this.textureCache=new Map,this.raycaster=new Bd,this.pointer=new de,this.renderer=new Yd({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=$t,this.renderer.toneMapping=Gn,this.scene=new Vl,this.camera=new un(Qo,1,.1,30),this.camera.position.set(0,0,Ks),this.camera.lookAt(0,0,0),this.keyLight=new Vo(16773590,3.2),this.keyLight.position.set(2.4,3.4,6),this.rimLight=new Vo(8369919,2),this.rimLight.position.set(-4,1.2,2.4),this.fillLight=new Vo(16757611,.9),this.fillLight.position.set(1.5,-3.2,4),this.scene.add(new M0(12571903,1.5),this.keyLight,this.rimLight,this.fillLight),this.cardRoot=new yt,this.cardSpin=new yt,this.cardSpin.rotation.order="YXZ",this.cardRoot.add(this.cardSpin),this.scene.add(this.cardRoot);const s=.005,r=.0015,a=Ob(ya*.98,jo*.99,.05),o=new Uc(a,{depth:s,bevelEnabled:!0,bevelThickness:r,bevelSize:0,bevelSegments:2,steps:1});o.computeBoundingBox(),o.translate(0,0,-(o.boundingBox.min.z+o.boundingBox.max.z)/2),o.computeBoundingBox();const l=o.boundingBox.max.z+5e-4;this.coreMaterial=new wt({color:727862,roughness:.52,metalness:.18}),this.coreMesh=new ft(o,this.coreMaterial),this.coreMesh.renderOrder=0;const c=new Gt(ya,jo);this.frontMaterial=new Pt({color:858930,transparent:!1,alphaTest:.5,depthWrite:!0,toneMapped:!1,side:mi}),this.frontMesh=new ft(c,this.frontMaterial),this.frontMesh.position.z=l,this.frontMesh.renderOrder=2,this.frontMesh.visible=!1,this.backMaterial=new Pt({color:858930,transparent:!1,alphaTest:.5,depthWrite:!0,toneMapped:!1,side:mi}),this.backMesh=new ft(c,this.backMaterial),this.backMesh.position.z=-l,this.backMesh.rotation.y=Math.PI,this.backMesh.renderOrder=1,this.backMesh.visible=!1,this.cardSpin.add(this.coreMesh,this.frontMesh,this.backMesh),this.cardRoot.scale.setScalar(this.baseScale),this._loadBackTexture(),this._onPointerDown=this._onPointerDown.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onPointerUp=this._onPointerUp.bind(this),this._onPointerCancel=this._onPointerCancel.bind(this),this._onPointerLeave=this._onPointerLeave.bind(this),this._onWheel=this._onWheel.bind(this),this._onWindowResize=this._onWindowResize.bind(this),e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("wheel",this._onWheel,{passive:!1}),e.addEventListener("contextmenu",u=>u.preventDefault()),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver=="function"&&(this.resizeObserver=new ResizeObserver(()=>{this.isOpen&&this._resize()}),this.resizeObserver.observe(e))}_loadTexture(e,t,n=null){if(!e)return;let s=this.textureCache.get(e);s==null&&(s={texture:null,failed:!1,callbacks:[]},this.textureCache.set(e,s),new $l().load(e,a=>{a.colorSpace=$t,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a.needsUpdate=!0,s.texture=a;const o=s.callbacks.splice(0);for(const l of o)l(a)},void 0,()=>{s.failed=!0;const a=s.callbacks.splice(0);for(const o of a)o(null);n&&n()})),s.texture!=null?t(s.texture):s.failed?n&&n():s.callbacks.push(t)}_loadBackTexture(){this.backTextureUrl&&(this._applyBack=e=>{if(e==null)return;const t=e.image,n=(t==null?void 0:t.naturalWidth)||(t==null?void 0:t.width)||0,s=(t==null?void 0:t.naturalHeight)||(t==null?void 0:t.height)||0;if(n>0&&s>0){const r=Math.min(.02,8/n),a=Math.min(.02,8/s);e.wrapS=Fn,e.wrapT=Fn,e.repeat.set(1-r*2,1-a*2),e.offset.set(r,a),e.needsUpdate=!0}this.backMaterial.map=e,this.backMaterial.color.setHex(16777215),this.backMaterial.needsUpdate=!0,this._fitFaceToCard(this.backMesh,e),this.backMesh.visible=!0},this._loadTexture(this.backTextureUrl,this._applyBack))}_fitFaceToCard(e,t){const n=Fb(t==null?void 0:t.image);if(n==null||n.width<=0||n.height<=0){e.scale.set(1.17,1.13,1);return}e.scale.set(Math.min(1.35,Wh/n.width),Math.min(1.35,Wh/n.height),1)}_setFrontCard(e){this.frontMesh.visible=!1,this.frontMesh.scale.set(1,1,1),this.frontMaterial.map=null,this.frontMaterial.color.setHex(858930),this.frontMaterial.needsUpdate=!0,e!=null&&e.imageUrl&&this._loadTexture(e.imageUrl,t=>{t!=null&&(!this.isOpen||this.currentCard!==e||(this.frontMaterial.map=t,this.frontMaterial.color.setHex(16777215),this.frontMaterial.needsUpdate=!0,this._fitFaceToCard(this.frontMesh,t),this.frontMesh.visible=!0))})}_onWindowResize(){this.isOpen&&this._resize()}_resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),n=Math.max(1,Math.round(e.height||window.innerHeight));(t!==this.width||n!==this.height)&&(this.width=t,this.height=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix());const s=Math.tan(As.degToRad(Qo/2))*Ks;this.visibleH=s*2,this.visibleW=this.visibleH*this.camera.aspect;const r=Math.min(this.visibleH*.8,this.visibleW*.84/Ql);this.baseScale=r/jo}_pixelsPerUnit(e=Ks){const t=2*Math.tan(As.degToRad(Qo/2))*e;return this.height/t}_pointerNdc(e,t){const n=this.canvas.getBoundingClientRect();return this.pointer.set((e-n.left)/Math.max(1,n.width)*2-1,-((t-n.top)/Math.max(1,n.height))*2+1),this.pointer}_hitsCard(e,t){this.scene.updateMatrixWorld(!0),this.raycaster.setFromCamera(this._pointerNdc(e,t),this.camera);const n=[this.frontMesh,this.backMesh,this.coreMesh].filter(s=>s.visible);return n.length===0?!1:this.raycaster.intersectObjects(n,!1).length>0}_setCursor(e){this.canvas.style.cursor!==e&&(this.canvas.style.cursor=e)}_onPointerDown(e){if(!this.isOpen||e.button!==0&&e.pointerType!=="touch"||this.drag!=null)return;e.preventDefault();const t=this._hitsCard(e.clientX,e.clientY);this.drag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startYaw:this.yawTarget,startPitch:this.pitchTarget,moved:!1,downOnCard:t},this.pointerOverCard=t;try{this.canvas.setPointerCapture(e.pointerId)}catch{}this._setCursor("grabbing")}_onPointerMove(e){if(!this.isOpen)return;if(this.drag==null){this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default");return}if(e.pointerId!==this.drag.pointerId)return;const t=e.clientX-this.drag.startX,n=e.clientY-this.drag.startY;!this.drag.moved&&Math.hypot(t,n)>5&&(this.drag.moved=!0),this.drag.moved&&(this.yawTarget=this.drag.startYaw+t*.0085,this.pitchTarget=Ai(this.drag.startPitch+n*.0065,-.95,.95))}_endDrag(e,t){var s;if(this.drag==null||e.pointerId!==this.drag.pointerId)return;const n=this.drag;this.drag=null;try{this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId)}catch{}this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default"),!(!t||n.moved)&&(n.downOnCard?this.flip():(s=this.onRequestClose)==null||s.call(this))}_onPointerUp(e){this._endDrag(e,!0)}_onPointerCancel(e){this._endDrag(e,!1)}_onPointerLeave(){this.drag==null&&this._setCursor("default")}_onWheel(e){if(!this.isOpen)return;e.preventDefault();const t=Math.sign(e.deltaY||0);t!==0&&(this.zoomTarget=Ai(this.zoomTarget-t*.075,.82,1.22))}flip(){if(!this.isOpen)return;if(Math.cos(this.yaw)>=0){const t=Math.round((this.yawTarget-Math.PI)/(Math.PI*2));this.yawTarget=Math.PI+t*Math.PI*2}else{const t=Math.round(this.yawTarget/(Math.PI*2));this.yawTarget=t*Math.PI*2}this.pitchTarget=0,this.zoomTarget=1}rotate(e=0,t=0){this.isOpen&&(this.yawTarget+=e,this.pitchTarget=Ai(this.pitchTarget+t,-.95,.95))}handleKey(e){if(!this.isOpen)return!1;switch(e.key){case"ArrowLeft":return this.rotate(.24,0),!0;case"ArrowRight":return this.rotate(-.24,0),!0;case"ArrowUp":return this.rotate(0,.12),!0;case"ArrowDown":return this.rotate(0,-.12),!0;case" ":case"Enter":return this.flip(),!0;case"+":case"=":return this.zoomTarget=Ai(this.zoomTarget+.08,.82,1.22),!0;case"-":case"_":return this.zoomTarget=Ai(this.zoomTarget-.08,.82,1.22),!0;default:return!1}}open(e,t=null){if(!e)return;this.currentCard=e,this.isOpen=!0,this.drag=null,this.pointerOverCard=!1,this._resize(),this._setFrontCard(e),this.zoom=1,this.zoomTarget=1,this.yawTarget=-.16,this.pitchTarget=.03;const n=-.55,s=Ks-n,r=this._pixelsPerUnit(s),a=this.baseScale*ya*this._pixelsPerUnit(Ks),o=t!=null&&Number.isFinite(t.x)&&Number.isFinite(t.y),l=o&&t.width>0?t.width:a*.3,c=o?t.x+(t.width||0)/2:this.width/2,u=o?t.y+(t.height||(t.width?t.width/Ql:0))/2:this.height*.74,d=Ai(l/Math.max(1,ya*this.baseScale*r),.06,.72);this.fly={startedAt:performance.now(),duration:Db,startX:(c-this.width/2)/r,startY:-(u-this.height/2)/r,startZ:n,startScaleFactor:d,startYaw:.08,startPitch:.05},this.yaw=this.fly.startYaw,this.pitch=this.fly.startPitch,this.cardRoot.position.set(this.fly.startX,this.fly.startY,n),this.cardRoot.scale.setScalar(this.baseScale*this.fly.startScaleFactor),this.cardSpin.rotation.set(this.pitch,this.yaw,0),this._setCursor("default"),this._startLoop()}close(){this.isOpen=!1,this.currentCard=null,this.fly=null,this.drag=null,this.raf&&(cancelAnimationFrame(this.raf),this.raf=0),this._setCursor("default")}_startLoop(){if(this.raf)return;this.lastTime=performance.now();const e=t=>{if(!this.isOpen){this.raf=0;return}this.raf=requestAnimationFrame(e);const n=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this._update(t,n),this.renderer.render(this.scene,this.camera)};this.raf=requestAnimationFrame(e)}_update(e,t){let n;if(this.fly!=null){const s=Ai((e-this.fly.startedAt)/this.fly.duration,0,1),r=Ub(s);this.cardRoot.position.set(vs(this.fly.startX,0,r),vs(this.fly.startY,0,r),vs(this.fly.startZ,0,r)),this.yaw=vs(this.fly.startYaw,this.yawTarget,r),this.pitch=vs(this.fly.startPitch,this.pitchTarget,r),this.zoom=1,n=vs(this.baseScale*this.fly.startScaleFactor,this.baseScale,r),s>=1&&(this.fly=null,this.yaw=this.yawTarget,this.pitch=this.pitchTarget)}else{const s=1-Math.exp(-t*11);this.cardRoot.position.set(0,0,0),this.yaw+=(this.yawTarget-this.yaw)*s,this.pitch+=(this.pitchTarget-this.pitch)*s,this.zoom+=(this.zoomTarget-this.zoom)*s,n=this.baseScale*this.zoom}this.cardRoot.scale.setScalar(n),this.cardSpin.rotation.set(this.pitch,this.yaw,0)}}const Vc="emerlaus.language",zb="en",kb={"document.title":["Emmerlaüs — Dungeon Table | MTLSPLAT","Emmerlaüs — Table du donjon | MTLSPLAT"],"document.description":["Emmerlaüs: Duel of Mages, reimagined as a candlelit 3D dungeon card table with living mages, arcane effects and online duels.","Emmerlaüs : Duel de mages, réinventé en une table de cartes 3D éclairée aux bougies, avec des mages vivants, des effets arcaniques et des duels en ligne."],"a11y.backToMtlsplat":["Back to MTLSPLAT","Retour à MTLSPLAT"],"a11y.tableControls":["Table controls","Contrôles de la table"],"a11y.gameLobby":["Game lobby","Salon de jeu"],"a11y.roomDetails":["Room details","Détails de la salle"],"a11y.playersAtTable":["Players at the table","Joueurs à la table"],"a11y.dungeonTable":["The Dungeon Table","La table du donjon"],"a11y.opponents":["Opponents","Adversaires"],"a11y.chronicle":["Chronicle","Chronique"],"a11y.chroniclePlayers":["Players in the chronicle","Joueurs dans la chronique"],"a11y.activeObjects":["Your active object cards","Vos objets actifs"],"a11y.discardZone":["Discard zone","Zone de défausse"],"a11y.browseHand":["Browse hand","Parcourir la main"],"a11y.cardInspection":["Card inspection","Inspection de carte"],"a11y.inspectCanvas":["3D card viewer. Drag to rotate, click the card to flip it, click outside the card or press Escape to close.","Visionneuse 3D de carte. Faites glisser pour pivoter, cliquez sur la carte pour la retourner, cliquez en dehors ou appuyez sur Échap pour fermer."],"a11y.inspectCanvasCard":["{name} card in 3D. Drag to rotate, click the card to flip it, click outside the card or press Escape to close.","Carte {name} en 3D. Faites glisser pour pivoter, cliquez sur la carte pour la retourner, cliquez en dehors ou appuyez sur Échap pour fermer."],"a11y.language":["Language","Langue"],"a11y.languageEnglish":["English","Anglais"],"a11y.languageFrench":["French","Français"],"top.dungeonTable":["THE DUNGEON TABLE","LA TABLE DU DONJON"],"top.awaitingParty":["AWAITING THE PARTY","EN ATTENTE DE LA COMPAGNIE"],"top.dustSettles":["THE DUST SETTLES","LA POUSSIÈRE RETOMBE"],"top.turn":["TURN {turn}","TOUR {turn}"],"top.winner":["WINNER · {name}","VAINQUEUR · {name}"],"top.invite":["Invite","Inviter"],"top.copyInviteTitle":["Copy an invitation link","Copier le lien d'invitation"],"top.fpsUnit":["FPS","IPS"],"top.fpsTitle":["Measured render frame rate","Fréquence d'images mesurée"],"top.soundTitle":["Toggle sound (M)","Activer ou couper le son (M)"],"top.soundOn":["Sound on","Son activé"],"top.soundOff":["Sound off","Son coupé"],"quality.full":["Full","Haute"],"quality.fast":["Fast","Rapide"],"quality.fullTitle":["Quality: Full — bloom, shadows, higher render scale. Switch to Fast.","Qualité : Haute — bloom, ombres, résolution de rendu plus élevée. Passer en Rapide."],"quality.fastTitle":["Quality: Fast — lower render scale, no bloom or shadows. Switch to Full.","Qualité : Rapide — résolution de rendu plus basse, sans bloom ni ombres. Passer en Haute."],"quality.fullAria":["Quality: Full. Switch to Fast quality.","Qualité : Haute. Passer en qualité Rapide."],"quality.fastAria":["Quality: Fast. Switch to Full quality.","Qualité : Rapide. Passer en qualité Haute."],"quality.autoFast":["Quality switched to Fast automatically to keep the table smooth.","Qualité passée automatiquement en Rapide pour garder la table fluide."],"quality.autoFull":["Quality set to Full automatically for this PC.","Qualité réglée automatiquement en Haute pour cet ordinateur."],"fallback.eyebrow":["THE DUNGEON GATE IS SEALED","LA PORTE DU DONJON EST SCELLÉE"],"fallback.title":["The table could not be opened in this browser.","La table n'a pas pu s'ouvrir dans ce navigateur."],"fallback.body":["Enable WebGL 2 or try a current version of Chrome, Edge, Firefox, or Safari.","Activez WebGL 2 ou essayez une version récente de Chrome, Edge, Firefox ou Safari."],"fallback.retry":["Try again","Réessayer"],"fallback.back":["Back to MTLSPLAT","Retour à MTLSPLAT"],"fallback.gateFailed":["The dungeon gate failed to open.","La porte du donjon n'a pas pu s'ouvrir."],"gate.eyebrow":["EMMERLAÜS · DUNGEON TABLE","EMMERLAÜS · TABLE DU DONJON"],"gate.title":["Take a seat, mage.","Prenez place, mage."],"gate.lede":["The candles are lit and the deck is restless. How will you find your rival?","Les bougies sont allumées et le deck s'impatiente. Comment trouverez-vous votre rival ?"],"gate.quickTitle":["Quick Duel","Duel rapide"],"gate.quickBody":["Meet the next wandering mage — or summon familiars for a table of up to six.","Rencontrez le prochain mage errant — ou invoquez des familiers pour une table de six sièges maximum."],"gate.privateTitle":["Private Table","Table privée"],"gate.privateBody":["Open a room for up to six mages and invite friends with a link.","Ouvrez une salle pour six mages maximum et invitez vos amis par lien."],"gate.footnote":["Original Emmerlaüs rules · four expansions · one shared deck","Règles originales d'Emmerlaüs · quatre extensions · un deck partagé"],"gate.looking":["Looking for a wandering mage…","Recherche d'un mage errant…"],"gate.opening":["Opening a private table…","Ouverture d'une table privée…"],"gate.noTable":["The dungeon did not return a table.","Le donjon n'a pas renvoyé de table."],"gate.openFailed":["The dungeon could not open a table. Try again.","Le donjon n'a pas pu ouvrir de table. Réessayez."],"gate.noOpenTable":["Unable to find an open table.","Impossible de trouver une table libre."],"gate.openTableFailed":["The table could not be opened. Try again.","La table n'a pas pu être ouverte. Réessayez."],"lobby.kicker":["A MTLSPLAT TABLE","UNE TABLE MTLSPLAT"],"lobby.titleLarge":["Dungeon Table","Table du donjon"],"lobby.lede":["Two mages. One shared deck. A chamber that has been waiting a very long time for someone to play a card.","Deux mages. Un deck partagé. Une chambre qui attend depuis très longtemps que quelqu'un joue une carte."],"lobby.yourMage":["YOUR MAGE","VOTRE MAGE"],"lobby.nameAria":["Your display name","Votre nom d'affichage"],"lobby.startingHealth":["STARTING HEALTH","SANTÉ DE DÉPART"],"lobby.healthFieldTitle":["Starting health for every mage and familiar.","Santé de départ de chaque mage et familier."],"lobby.healthDown":["Decrease starting health","Diminuer la santé de départ"],"lobby.healthUp":["Increase starting health","Augmenter la santé de départ"],"lobby.healthInputAria":["Starting health for all players","Santé de départ de tous les joueurs"],"lobby.healthInputTitle":["Starting health for every player","Santé de départ de tous les joueurs"],"lobby.invitation":["INVITATION","INVITATION"],"lobby.room":["Room","Salle"],"lobby.copyLink":["Copy invitation link","Copier le lien d'invitation"],"lobby.deckVault":["THE DECK VAULT","LE COFFRE DU DECK"],"lobby.deckVaultNote":["The host can unseal the available expansions before the first card is drawn.","L'hôte peut débloquer les extensions disponibles avant la première carte piochée."],"lobby.tonight":["Tonight's game","La partie de ce soir"],"lobby.quote":["“The cards do not care who wins. They are only curious what you will risk.”","« Les cartes ne se soucient pas de qui gagne. Elles sont seulement curieuses de ce que vous oserez risquer. »"],"lobby.credit":["— Margrave of the Unread Hand","— Margrave de la Main Non Lue"],"lobby.summonBot":["Summon a Bot","Invoquer un bot"],"lobby.enterDungeon":["Enter the Dungeon","Entrer dans le donjon"],"lobby.hintDefault":["At least two seats are needed. Summon a familiar to begin.","Il faut au moins deux sièges. Invoquez un familier pour commencer."],"lobby.connecting":["Connecting to the table…","Connexion à la table…"],"lobby.choosing":["Choosing a table…","Choix d'une table…"],"lobby.connected":["Connected to the table","Connecté à la table"],"lobby.listening":["Connected · listening to the table","Connecté · à l'écoute de la table"],"lobby.reconnecting":["Reconnecting to the table…","Reconnexion à la table…"],"lobby.unreachable":["The table is unreachable","La table est injoignable"],"lobby.joinFailed":["Could not join the table.","Impossible de rejoindre la table."],"lobby.summoningMulti":["Summoning ×{count}","Invocation ×{count}"],"lobby.summoning":["Summoning…","Invocation…"],"lobby.tableFull":["Table full","Table complète"],"lobby.waitingHost":["Waiting for the host","En attente de l'hôte"],"lobby.summoningFamiliars":["Summoning familiars…","Invocation des familiers…"],"lobby.waitingRival":["Waiting for a rival","En attente d'un rival"],"lobby.needSecondMage":["Need a second mage","Il faut un deuxième mage"],"lobby.spectatorHint":["You are watching this duel from the gallery.","Vous regardez ce duel depuis la galerie."],"lobby.summoningMore":["Summoning {count} more familiar{plural}…","Invocation de {count} familier{plural} de plus…"],"lobby.quickHostHint":["You're at a public Quick Duel table. Another wandering mage starts the duel immediately — or summon familiars for a skirmish of up to six seats, then enter when ready.","Vous êtes à une table publique de Duel rapide. Un autre mage errant lance le duel immédiatement — ou invoquez des familiers pour un affrontement jusqu'à six sièges, puis entrez quand vous êtes prêt."],"lobby.seatsClaimed":["{filled}/{max} seats claimed. The cards are getting impatient.","{filled}/{max} sièges occupés. Les cartes s'impatientent."],"lobby.quickSeatedHint":["You're seated at a public Quick Duel table. The duel begins automatically.","Vous êtes assis à une table publique de Duel rapide. Le duel commence automatiquement."],"lobby.hostOpensHint":["The host will open the table. You can share the invitation while you wait.","L'hôte ouvrira la table. Vous pouvez partager l'invitation en attendant."],"lobby.rivalTookSeat":["A rival has taken the open seat. The duel begins!","Un rival a pris le siège libre. Le duel commence !"],"lobby.wandererTookSeat":["A wandering mage has taken the open seat. The duel begins!","Un mage errant a pris le siège libre. Le duel commence !"],"lobby.seatClaimedError":["Every seat at the table is already claimed.","Tous les sièges de la table sont déjà occupés."],"lobby.familiarRefused":["The familiar refused the summons.","Le familier a refusé l'invocation."],"lobby.invitationChoose":["Choose a table first, then share its invitation.","Choisissez d'abord une table, puis partagez son invitation."],"lobby.invitationCopied":["Invitation copied. Send it to your rival.","Invitation copiée. Envoyez-la à votre rival."],"lobby.copyFailed":["Copy failed — share the room code above.","Échec de la copie — partagez le code de salle ci-dessus."],"lobby.startFailed":["The table would not open.","La table ne s'est pas ouverte."],"seat.dungeonFamiliar":["Dungeon familiar","Familier du donjon"],"seat.tableHost":["Table host","Hôte de la table"],"seat.wanderingMage":["Wandering mage","Mage errant"],"seat.lost":["Lost in the dark","Perdu dans le noir"],"seat.you":["You","Vous"],"seat.familiar":["Familiar","Familier"],"seat.host":["Host","Hôte"],"seat.guest":["Guest","Invité"],"seat.open":["Open seat","Siège libre"],"seat.openMeta":["A rival or a familiar","Un rival ou un familier"],"seat.label":["Seat {number}","Siège {number}"],"hud.chronicle":["CHRONICLE","CHRONIQUE"],"hud.turn":["Turn {turn}","Tour {turn}"],"hud.activeObjects":["ACTIVE OBJECTS","OBJETS ACTIFS"],"hud.yourMage":["YOUR MAGE","VOTRE MAGE"],"hud.hp":["HP","PV"],"hud.hpValue":["{hp} HP","{hp} PV"],"hud.discard":["Discard","Défausser"],"hud.pass":["Pass","Passer"],"hud.spectating":["Spectating","Spectateur"],"hud.expandChronicle":["Expand chronicle","Développer la chronique"],"hud.minimizeChronicle":["Minimize chronicle","Réduire la chronique"],"hud.youTag":["(you)","(vous)"],"hud.chronicleEmpty":["The cards are still deciding what to become.","Les cartes décident encore de ce qu'elles vont devenir."],"hud.inspectObject":["Inspect {name}","Inspecter {name}"],"hud.inspectObjectAria":["Inspect active object: {name}","Inspecter l'objet actif : {name}"],"hud.prev":["Show previous cards","Afficher les cartes précédentes"],"hud.next":["Show next cards","Afficher les cartes suivantes"],"banner.spectating":["SPECTATING","SPECTATEUR"],"banner.duelUnderway":["The duel is underway.","Le duel bat son plein."],"banner.findNewDuel":["Find a new duel","Trouver un nouveau duel"],"banner.defenseWard":["DEFENSE WARD","GARDE DE DÉFENSE"],"banner.riposteRequired":["RIPOSTE REQUIRED","RIPOSTE REQUISE"],"banner.resolving":["RESOLVING","RÉSOLUTION"],"banner.dungeonHoldsBreath":["The dungeon holds its breath.","Le donjon retient son souffle."],"banner.yourTurn":["YOUR TURN","À VOUS DE JOUER"],"banner.chooseCard":["Choose a card, mage.","Choisissez une carte, mage."],"banner.dragHint":["Drag a card to the table or an enemy mage.","Glissez une carte sur la table ou sur un mage ennemi."],"banner.waiting":["WAITING","EN ATTENTE"],"banner.weavingSpell":["{name} is weaving a spell…","{name} tisse un sort…"],"banner.turnOf":["{name}'s turn.","Au tour de {name}."],"banner.noCounterPass":["No counter card is in your hand — pass to face the spell.","Aucune carte de contre en main — passez pour subir le sort."],"banner.noCounter":["No counter card is available.","Aucune carte de contre n'est disponible."],"banner.useCancellations":["Use the matching number of Cancellations, or pass.","Utilisez le nombre requis d'Annulations, ou passez."],"banner.dragGlowing":["Drag a glowing card onto the table, or pass.","Glissez une carte lumineuse sur la table, ou passez."],"banner.casts":["{actor} casts {card}","{actor} lance {card}"],"banner.waitingFor":["Waiting for {names}.","En attente de {names}."],"banner.demandsReply":["{card} demands a reply.","{card} exige une riposte."],"banner.pass":["Pass","Passer"],"banner.passRiposte":["Pass riposte","Passer la riposte"],"banner.and":[" and "," et "],"choice.cancel":["Annul.","Annul."],"choice.cancelMulti":["Cancel ×{count}","Annul. ×{count}"],"choice.resAccrue":["Res. Accrue","Rés. accrue"],"choice.resist":["Resist","Résister"],"choice.mirror":["Mirror","Miroir"],"choice.ordre":["Ordre d'Emmerlaus","Ordre d'Emmerlaus"],"prompt.aMage":["A mage","Un mage"],"prompt.aSpell":["a spell","un sort"],"prompt.yourRival":["your rival","votre rival"],"prompt.ordreBody":["{actor} is weaving {card}. The supreme order can interrupt it before it lands.","{actor} tisse {card}. L'Ordre suprême peut l'interrompre avant qu'il n'aboutisse."],"prompt.interrupt":["Interrupt the spell","Interrompre le sort"],"prompt.letResolve":["Let it resolve","Laisser se résoudre"],"prompt.theirHand":["Their hand","Sa main"],"prompt.handTitle":["{name}'s hand","Main de {name}"],"prompt.handEmpty":["Their hand is empty.","Sa main est vide."],"prompt.closeWindow":["Close the window","Fermer la fenêtre"],"prompt.noCards":["no cards","aucune carte"],"prompt.handsLaidBare":["The hands are laid bare before the table.","Les mains sont dévoilées devant la table."],"prompt.ready":["Ready","Prêt"],"prompt.swapTitle":["Choose a swap","Choisir un échange"],"prompt.swapBody":["You can swap your hand with {name}, or swap your equipped objects.","Vous pouvez échanger votre main avec {name}, ou échanger vos objets équipés."],"prompt.swapHands":["Swap hands","Échanger les mains"],"prompt.swapObjects":["Swap objects","Échanger les objets"],"prompt.lossTitle":["Choose a loss · {card}","Choisir une perte · {card}"],"prompt.lossRedrawBody":["Lose 25 HP, or discard your hand and draw a fresh one.","Perdre 25 PV, ou défausser votre main et en piocher une nouvelle."],"prompt.lossObjectBody":["Lose 25 HP, or allow your rival to take one of your objects.","Perdre 25 PV, ou laisser votre rival prendre un de vos objets."],"prompt.lose25":["Lose 25 HP","Perdre 25 PV"],"prompt.discardRedraw":["Discard and redraw","Défausser et repiocher"],"prompt.loseObject":["Lose an object","Perdre un objet"],"prompt.staffBody":["Fire the staff now, or load a compatible card onto it.","Utilisez le bâton maintenant, ou chargez-y une carte compatible."],"prompt.fire":["Fire {card}","Utiliser {card}"],"prompt.load":["Load {card}","Charger {card}"],"prompt.objectDestroyTitle":["Choose an object to destroy","Choisir un objet à détruire"],"prompt.objectStealTitle":["Choose an object to steal","Choisir un objet à voler"],"prompt.ringDiscardTitle":["Choose a ring to discard","Choisir un anneau à défausser"],"prompt.ringConsumeTitle":["Choose a power ring to consume","Choisir un anneau de puissance à sacrifier"],"prompt.chooseObject":["Choose an object","Choisir un objet"],"prompt.ringDiscardBody":["You already hold 2 rings. Choose one to discard.","Vous avez déjà 2 anneaux. Choisissez-en un à défausser."],"prompt.ringConsumeBody":["Choose a power ring to sacrifice.","Choisissez un anneau de puissance à sacrifier."],"prompt.stealBody":["Choose an object to steal from {name}.","Choisissez un objet à voler à {name}."],"prompt.removeBody":["Choose an object to remove from {name}.","Choisissez un objet à retirer de {name}."],"prompt.chooseObjectBody":["Choose an object belonging to {name}.","Choisissez un objet appartenant à {name}."],"prompt.boardResetBody":["The board is swept clean. Choose {cards} to keep in your hand.","Le plateau est balayé. Choisissez {cards} à garder en main."],"prompt.cardOne":["a card","une carte"],"prompt.cardMany":["{count} cards","{count} cartes"],"prompt.pickpocketBody":["Choose {count} card{plural} from {name}.","Choisissez {count} carte{plural} à voler à {name}."],"prompt.take":["Take {count}/{total}","Prendre {count}/{total}"],"prompt.sacrificeBody":["Choose how many life points to offer — up to {max}.","Choisissez combien de points de vie offrir — jusqu'à {max}."],"prompt.offerLife":["Offer life","Offrir de la vie"],"prompt.sorcellerieBodyCard":["The witchcraft asks for a duplicate card: {card}.","La sorcellerie demande une carte en double : {card}."],"prompt.sorcellerieBodyNoCard":["The witchcraft asks for a duplicate card.","La sorcellerie demande une carte en double."],"prompt.offerDuplicate":["Offer the duplicate","Offrir le double"],"prompt.refuseSacrifice":["Refuse the sacrifice","Refuser le sacrifice"],"prompt.deathSearchBody":["Choose a card from the fallen ({count}).","Choisissez une carte parmi les morts ({count})."],"prompt.deathEmpty":["The fallen have nothing to offer. Ask another soul, or let the dead rest.","Les morts n'ont rien à offrir. Demandez à une autre âme, ou laissez les morts se reposer."],"prompt.corpse":["{name} · {count} card{plural}","{name} · {count} carte{plural}"],"prompt.letDeadRest":["Let the dead rest","Laisser les morts se reposer"],"prompt.hpValue":["{value} HP","{value} PV"],"error.objectTargeting":["Object targeting is not part of the first 3D table pass yet.","Le ciblage d'objets ne fait pas encore partie de cette première version 3D de la table."],"error.inspector":["The 3D card inspector could not open on this device.","L'inspecteur de carte 3D n'a pas pu s'ouvrir sur cet appareil."],"error.cardResisted":["The card resisted.","La carte a résisté."],"error.defenseUnanswered":["That defense did not answer the spell.","Cette défense n'a pas répondu au sort."],"error.pass":["Could not pass.","Impossible de passer."],"error.expansion":["Could not update that expansion.","Impossible de modifier cette extension."],"error.answerRefused":["The table refused that answer.","La table a refusé cette réponse."],"error.cannotAnswer":["That card cannot answer this spell.","Cette carte ne peut pas répondre à ce sort."],"error.dropDefense":["Drop a glowing defense card onto the central ward to answer the spell.","Déposez une carte de défense lumineuse sur la garde centrale pour répondre au sort."],"error.discardTurn":["You can only discard when it is your turn and no spell is resolving.","Vous ne pouvez défausser que pendant votre tour et sans sort en cours de résolution."],"error.cannotPlay":["That card cannot be played right now.","Cette carte ne peut pas être jouée maintenant."],"error.needsTarget":["This spell needs a target. Drop it onto an enemy mage.","Ce sort nécessite une cible. Déposez-le sur un mage ennemi."],"error.dropZone":["Drop the card on the table, on an enemy, or on the discard rune.","Déposez la carte sur la table, sur un ennemi ou sur la rune de défausse."],"error.requestFailed":["Request failed ({status})","Échec de la requête ({status})"],"health.fieldTitleHost":["Starting health for every player. Press Enter or leave the field to apply.","Santé de départ de tous les joueurs. Appuyez sur Entrée ou quittez le champ pour appliquer."],"health.fieldTitleGuest":["Starting health for every player, set by the host.","Santé de départ de tous les joueurs, fixée par l'hôte."],"health.onlyHost":["Only the host can change starting health.","Seul l'hôte peut modifier la santé de départ."],"health.rangeError":["Starting health must be a whole number from {min} to {max}.","La santé de départ doit être un nombre entier compris entre {min} et {max}."],"health.saveError":["Could not change starting health.","Impossible de modifier la santé de départ."],"dice.dungeon":["The dungeon","Le donjon"],"dice.you":["You","Vous"],"dice.youRoll":["You roll {notation}…","Vous lancez {notation}…"],"dice.rolls":["{name} rolls {notation}…","{name} lance {notation}…"],"dice.result":["{notation} — total {total}","{notation} — total {total}"],"dice.batchIntro":["Rolling {count} dice ({notation})…","Lancement de {count} dés ({notation})…"],"dice.batchResult":["{count} dice rolled ({notation})","{count} dés lancés ({notation})"],"victory.kickerWin":["THE TABLE IS YOURS","LA TABLE EST À VOUS"],"victory.kickerLoss":["THE TABLE IS LOST","LA TABLE EST PERDUE"],"victory.kickerNeutral":["THE DUEL IS DECIDED","LE DUEL EST DÉCIDÉ"],"victory.eyebrow":["THE DUNGEON FALLS SILENT","LE DONJON DEVIENT SILENCIEUX"],"victory.titleWin":["Victory","Victoire"],"victory.titleLoss":["Defeat","Défaite"],"victory.titleDraw":["A draw","Égalité"],"victory.titleSpectator":["The duel is decided","Le duel est décidé"],"victory.lineWin":["wins the duel — you are the last mage standing.","remporte le duel — vous êtes le dernier mage en lice."],"victory.lineLoss":["wins the duel — the table is theirs.","remporte le duel — la table lui revient."],"victory.lineOther":["wins the duel and is the last mage standing.","remporte le duel et reste le dernier mage en lice."],"victory.lineDraw":["No mage is left standing. The duel ends in a draw.","Aucun mage n'est en lice. Le duel se termine par une égalité."],"victory.again":["Return to the Antechamber","Retour à l'antichambre"],"victory.noOne":["No one","Personne"],"loading.kicker":["A MTLSPLAT TABLE","UNE TABLE MTLSPLAT"],"loading.sub":["Lighting the dungeon candles…","Allumage des bougies du donjon…"],"special.eyebrow":["THE TABLE REQUIRES AN ANSWER","LA TABLE EXIGE UNE RÉPONSE"]};function ro(i){return i==="fr"?"fr":"en"}function rf(){try{const i=window.localStorage.getItem(Vc);if(i==="fr"||i==="en")return i}catch{}return zb}function Hb(i){try{window.localStorage.setItem(Vc,ro(i))}catch{}}function ys(i,e,t={}){const n=kb[e];return n==null?e:(ro(i)==="fr"?n[1]:n[0]).replace(/\{(\w+)\}/g,(r,a)=>t[a]==null?r:String(t[a]))}function af(i){const e=ro(i);document.documentElement.lang=e,document.documentElement.dataset.language=e,document.title=ys(e,"document.title");const t=document.querySelector('meta[name="description"]');t&&t.setAttribute("content",ys(e,"document.description"));for(const n of document.querySelectorAll("[data-i18n]"))n.textContent=ys(e,n.dataset.i18n);for(const n of document.querySelectorAll("[data-i18n-title]"))n.setAttribute("title",ys(e,n.dataset.i18nTitle));for(const n of document.querySelectorAll("[data-i18n-aria-label]"))n.setAttribute("aria-label",ys(e,n.dataset.i18nAriaLabel))}const Gb=new Set(["action_start","attack_impact","hp_loss","hp_gain"]),Vb=new Set(["dice_roll","action_start","attack_impact","hp_loss","hp_gain","turn_start"]),La={normal:{timeScale:1.55,holdMs:520,extraHoldMs:90},fast:{timeScale:2.5,holdMs:320,extraHoldMs:70},busy:{timeScale:3.2,holdMs:260,extraHoldMs:55}},Ia={maxDicePerBatch:5,cardLeadMs:140,impactStaggerMs:80,beatGapMs:150},ba={maxPendingBeats:10,maxPendingDiceBatches:6,maxBatchEvents:140,maxBatchDiceBatches:8};function Wb(i){const e=i.reduce((r,a,o)=>a.type==="dice_roll"?o:r,-1);if(e===-1)return i.slice();const t=[],n=[],s=[];return i.forEach((r,a)=>{Gb.has(r.type)?n.push(r):a<=e?t.push(r):s.push(r)}),[...t,...n,...s]}function Xb(i){let e=null;const t=new Map,n=[];for(const s of i){if(!Vb.has(s.type))continue;const r="boxId"in s&&s.boxId!=null?s.boxId:null;r!=null&&(e=r);const a=r??e??"__unboxed__";t.has(a)||(t.set(a,[]),n.push(a)),t.get(a).push(s)}return n.map(s=>({key:s,events:t.get(s)}))}function qb(i){return Xb(i).flatMap(e=>Wb(e.events))}function of(i){const e=String(i??"").trim().toUpperCase().replace(/\s+/g,"");if(e.length===0)return null;const t=e.split("+").map(n=>{const s=n.match(/^(\d+)D(\d+)$/);if(s==null)return null;const r=Number(s[1]),a=Number(s[2]);return!Number.isInteger(r)||!Number.isInteger(a)||r<=0||a<=0?null:{rolls:r,sides:a}});return t.every(n=>n!=null)?t:null}function Xh(i){const e=of(i==null?void 0:i.notation);return e!=null&&e.length>0&&e.every(t=>t.sides===20)}function Yb(i){const e=of(i==null?void 0:i.notation);if(e==null)return Number((i==null?void 0:i.total)??0)>=11;let t=0,n=0;for(const s of e)t+=s.rolls,n+=s.rolls*s.sides;return Number(i.total)>=Math.ceil((t+n)/2)}function $b(i){const e=new Map;for(const t of i??[]){if(!t||typeof t!="object")continue;const n=t.boxId!=null?t.boxId:"__unboxed__";e.has(n)||e.set(n,[]),e.get(n).push(t)}return[...e.entries()]}function Jb(i){const e=new Map;for(const t of i??[]){if(!t||t.type!=="action_start"||t.boxId==null)continue;let n=e.get(t.boxId);n==null&&(n={actors:new Set,targets:new Set},e.set(t.boxId,n)),t.actorSeatNumber!=null&&n.actors.add(t.actorSeatNumber);for(const s of t.targetSeatNumbers??[])n.targets.add(s)}return e}function Zb(i,e=null,t=[]){const n=new Map,s=e??null,r=Jb(t);for(const[a,o]of $b(i)){const l=o.filter(M=>M.type==="dice_roll"&&M.id!=null);if(l.length===0)continue;const c=new Set,u=new Set,d=new Set;let h=!1,f=!1,m=!1,_=!1;for(const M of o)if(M.type==="action_start"){h=!0,M.actorSeatNumber!=null&&c.add(M.actorSeatNumber);for(const A of M.targetSeatNumbers??[])u.add(A)}else M.type==="hp_loss"||M.type==="hp_gain"?(M.seatNumber!=null&&d.add(M.seatNumber),M.type==="hp_loss"?m=!0:_=!0):M.type==="resistance_result"&&(f=!0);const g=a!=="__unboxed__"?r.get(a):null;if(g!=null){for(const M of g.actors)c.add(M);for(const M of g.targets)u.add(M);h=h||g.actors.size>0||g.targets.size>0}const p=s!=null&&c.has(s),v=s!=null&&u.has(s),T=s!=null&&d.has(s),y=p||v||T;if(f){let M=[];for(const A of o){if(A.type==="dice_roll"&&Xh(A)){M.push(A);continue}if(A.type!=="resistance_result")continue;const x=A.seatNumber;let E=M.filter(k=>k.seatNumber===x);E.length===0&&(E=M.slice());const C=new Set(E.map(k=>k.id));M=M.filter(k=>!C.has(k.id));const I=A.success!==!1;let N;s==null||x===s?N=I:p?N=!I:N=I;for(const k of E)n.set(k.id,N?"win":"lose")}}if(!f){const M=l.filter(A=>Xh(A));for(let A=0;A+1<M.length;A+=2){const x=M[A],E=M[A+1];if(Number(x.total)===Number(E.total))continue;const C=Number(x.total)>Number(E.total),I=C?x:E,N=C?E:x;let k=!0;s!=null&&(x.seatNumber===s||E.seatNumber===s)?k=I.seatNumber===s:s!=null&&y&&(k=!1),n.set(I.id,k?"win":"lose"),n.set(N.id,k?"lose":"win")}}const S=!h&&m&&!_&&d.size===1;for(const M of l){if(n.has(M.id))continue;const A=Yb(M),x=M.seatNumber??null,E=S&&x!=null&&d.has(x);let C;s!=null&&x===s?C=E?!A:A:E?C=s!=null?A:!A:s!=null&&y?C=!A:C=A,n.set(M.id,C?"win":"lose")}}return n}function Kb(i,e){var t;return((t=i.find(n=>n.seatNumber===e))==null?void 0:t.hp)??0}function lf(i,e){for(;i.size>e;)i.delete(i.values().next().value)}function jb(i,e,t=[]){var s;const n=new Set;for(const r of t)r.type!=="action_start"||!((s=r.card)!=null&&s.instanceId)||(n.add(r.card.instanceId),lf(n,64));return{ledger:new Map(i.map(r=>[r.seatNumber,r.hp])),presentedActionCardIds:n,lastPlayedKey:e!=null&&e.card?`${e.card.instanceId}:${e.resolvedAt}`:""}}function Qb({freshEvents:i,seats:e,lastPlayedCard:t,plan:n}){var c;const s=new Map(n.ledger),r=new Set(n.presentedActionCardIds);let a=n.lastPlayedKey;const o=[];for(const u of qb(i))switch(u.type){case"dice_roll":o.push({kind:"dice",roll:u,boxId:u.boxId??null});break;case"action_start":(c=u.card)!=null&&c.instanceId&&(r.add(u.card.instanceId),lf(r,64)),u.card&&o.push({kind:"card",card:u.card,actorSeatNumber:u.actorSeatNumber,targetSeatNumbers:u.targetSeatNumbers??[],boxId:u.boxId??null});break;case"turn_start":o.push({kind:"turn",seatNumber:u.seatNumber,createdAt:u.createdAt,boxId:u.boxId??null});break;case"hp_loss":case"hp_gain":{if(u.seatNumber==null)break;const d=s.get(u.seatNumber)??Kb(e,u.seatNumber),h=Math.max(0,u.amount??0),f=u.type==="hp_loss"?Math.min(h,d):h;if(f<=0)break;s.set(u.seatNumber,u.type==="hp_loss"?d-f:d+f),o.push({kind:"hp",seatNumber:u.seatNumber,delta:u.type==="hp_loss"?-f:f,boxId:u.boxId??null});break}}const l=[];for(const u of e){const d=s.get(u.seatNumber)??u.hp;d!==u.hp&&(l.push({kind:"hp",seatNumber:u.seatNumber,delta:u.hp-d}),s.set(u.seatNumber,u.hp))}if(l.length>0){const u=o.findIndex((d,h)=>d.kind==="turn"&&o.slice(0,h).some(f=>f.kind!=="turn"));u===-1?o.push(...l):o.splice(u,0,...l)}if(t!=null&&t.card){const u=`${t.card.instanceId}:${t.resolvedAt}`;if(u!==a&&(a=u,!r.has(t.card.instanceId))){const d={kind:"card",card:t.card,actorSeatNumber:t.actorSeatNumber,targetSeatNumbers:t.targetSeatNumbers??[]};let h=-1;for(let m=o.length-1;m>=0;m-=1)if(o[m].kind==="turn"){h=m;break}const f=h!==-1?o[h]:null;f!=null&&t.resolvedAt!=null&&f.createdAt!=null&&String(t.resolvedAt)<=String(f.createdAt)?o.splice(h,0,d):o.push(d)}}return{steps:o,plan:{ledger:s,presentedActionCardIds:r,lastPlayedKey:a}}}const Wc=String(window.EMMERLAUS_API_BASE||"").replace(/\/+$/,""),eM=String(window.EMMERLAUS_ASSET_BASE||Wc||".").replace(/\/+$/,""),ec="emmerlaus3d.profile.v1",cf="emmerlaus3d.chronicleCollapsed.v1",uf="emmerlaus3d.quality.v2",hf=55,tM=50,nM=38,iM=5,sM=3500,df=50,ao=1,oo=9999,rM=[["sorcellerie","Sorcellerie"],["abondance","Abondance"],["puissance","Puissance"],["communion","Communion"]],aM=[["invocation","Invocation"],["destin","Destin"],["compagnons","Compagnons"],["allies","Alliés"]];let zn=rf();function O(i,e){return ys(zn,i,e)}const De=i=>document.getElementById(i),kn=De("app"),Rt=De("stage"),rt=new ap,F={lobby:De("lobby"),gameUi:De("gameUi"),topbar:document.querySelector(".topbar"),nameInput:De("nameInput"),startingHealthField:De("startingHealthField"),startingHealthInput:De("startingHealthInput"),healthDownBtn:De("healthDownBtn"),healthUpBtn:De("healthUpBtn"),lobbySeats:De("lobbySeats"),addBotBtn:De("addBotBtn"),addBotLabel:De("addBotLabel"),startBtn:De("startBtn"),startBtnLabel:De("startBtnLabel"),lobbyHint:De("lobbyHint"),roomCode:De("roomCode"),connectionStatus:De("connectionStatus"),expansionList:De("expansionList"),copyInviteBtn:De("copyInviteBtn"),sideCopyInviteBtn:De("sideCopyInviteBtn"),soundBtn:De("soundBtn"),soundLabel:De("soundLabel"),qualityBtn:De("qualityBtn"),qualityLabel:De("qualityLabel"),fpsReadout:De("fpsReadout"),fpsValue:De("fpsValue"),topbarTableLabel:De("topbarTableLabel"),enemyTags:De("enemyTags"),turnBanner:De("turnBanner"),chronicle:De("chronicle"),chronicleBody:De("chronicleBody"),chronicleLegend:De("chronicleLegend"),chronicleToggle:De("chronicleToggle"),chronicleEntries:De("chronicleEntries"),turnCounter:De("turnCounter"),localObjects:De("localObjects"),localObjectsRow:De("localObjectsRow"),localName:De("localName"),localHp:De("localHp"),localHpBar:De("localHpBar"),localPower:De("localPower"),localPortrait:De("localPortrait"),discardZone:De("discardZone"),discardLabel:De("discardLabel"),responseActions:De("responseActions"),passBtn:De("passBtn"),floatLayer:De("floatLayer"),toast:De("toast"),handNav:De("handNav"),handPrevBtn:De("handPrevBtn"),handNextBtn:De("handNextBtn"),inspectModal:De("inspectModal"),inspectCanvas:De("inspectCanvas"),specialModal:De("specialModal"),specialTitle:De("specialTitle"),specialBody:De("specialBody"),specialOptions:De("specialOptions"),victoryModal:De("victoryModal"),victoryTitle:De("victoryTitle"),victoryBody:De("victoryBody"),victoryAgainBtn:De("victoryAgainBtn"),webglFallback:De("webglFallback"),modeGate:De("modeGate"),quickDuelBtn:De("quickDuelBtn"),privateDuelBtn:De("privateDuelBtn"),modeStatus:De("modeStatus")},Rr=new URLSearchParams(window.location.search),qh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function oM(i=5){return Array.from({length:i},()=>qh[Math.floor(Math.random()*qh.length)]).join("")}function lM(){try{const t=JSON.parse(window.localStorage.getItem(ec)||"null");if(t!=null&&t.userId&&(t!=null&&t.displayName))return t}catch{}const e={userId:typeof crypto.randomUUID=="function"?`wanderer-${crypto.randomUUID()}`:`wanderer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,displayName:`Wanderer ${Math.floor(100+Math.random()*900)}`};return window.localStorage.setItem(ec,JSON.stringify(e)),e}function cM(){try{return window.localStorage.getItem(cf)==="1"}catch{return!1}}function uM(i){return i.charAt(0).toUpperCase()+i.slice(1)}let Ut=(Rr.get("room")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,24);function Xc(i){Ut=i,Rr.set("room",Ut);const e=new URL(window.location.href);e.search=Rr.toString(),window.history.replaceState({},"",e.toString())}const Vn=lM();F.nameInput.value=Vn.displayName;const P={joined:!1,token:"",localSeatNumber:null,match:null,seenEventIds:new Set,presentedPlan:{ledger:new Map,presentedActionCardIds:new Set,lastPlayedKey:""},chronicleSignature:"",chronicleCollapsed:cM(),chronicleAutoCollapseRoom:"",lastDefenseKey:"",localHand:[],localObjects:[],responseActive:!1,responseCardIds:new Set,hoveredCardId:"",hoveredTableCardId:"",selectedCardId:"",targetingMode:!1,dragging:!1,syncInFlight:!1,syncQueued:!1,actionBusy:!1,healthSaving:!1,botSummonQueue:0,victoryShown:!1,hintDismissed:!1,inspectCardId:"",localObjectsSignature:"",specialKey:"",specialPickedIds:[],connectionStatusKey:"",connectionStatusText:""},sr=new Map;let he=null,Pn=null,Yh=null,$h=null,Jh=null,tc=0,fr=null,Ft=null,dn=null,Gi=null,tl="",nl={x:0,y:0},mn=0,Pr=Promise.resolve(),jn=0,Rs=0,pr=!1,Na=0;const Ma=i=>new Promise(e=>window.setTimeout(e,i));function nc(i){return!i||/^(https?:|data:|blob:|\/\/|\.{1,2}\/)/.test(i)?i:`${eM}${i}`}function fn(i){const e=Bf(i,zn);return{...e,imageUrl:nc(e.imageUrl)}}function En(i){return Gf(i,zn)}async function Ln(i,e={}){const t={...e.headers||{}};e.body!=null&&(t["Content-Type"]="application/json"),P.token&&e.auth!==!1&&(t["x-player-session-token"]=P.token);const n=await fetch(`${Wc}${i}`,{...e,headers:t}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||O("error.requestFailed",{status:n.status}));return s}function bt(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function qc(i){return String(i||"?").trim().split(/\s+/).slice(0,2).map(e=>{var t;return((t=e[0])==null?void 0:t.toUpperCase())||""}).join("")||"?"}function hM(i){return`<span class="${i} ${i}--familiar" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#emblem-familiar" /></svg></span>`}function dM(i,e,t,{bot:n=!1}={}){return n?hM(t):e?`<span class="${t}"><img src="${bt(e)}" alt="" /></span>`:`<span class="${t}">${bt(qc(i))}</span>`}function St(i){F.toast.textContent=i,F.toast.classList.add("is-visible"),window.clearTimeout(Yh),Yh=window.setTimeout(()=>F.toast.classList.remove("is-visible"),3600)}function _i(i=P.match){return i==null||P.localSeatNumber==null?null:i.seats.find(e=>e.seatNumber===P.localSeatNumber)??null}function Hn(i,e){return(i==null?void 0:i.seats.find(t=>t.seatNumber===e))??null}function ic(i,e){var t;return((t=Hn(i,e))==null?void 0:t.displayName)??O("seat.label",{number:e})}function fM(){const i=new URL(window.location.href);return i.searchParams.set("room",Ut),i.hash="",i.toString()}function ff(){if(!P.connectionStatusKey)return;const i=P.connectionStatusKey==="connected"||P.connectionStatusKey==="listening";F.connectionStatus.classList.toggle("is-online",i);const e=P.connectionStatusKey==="raw"?P.connectionStatusText:O(`lobby.${P.connectionStatusKey}`);F.connectionStatus.innerHTML=`<i></i> ${bt(e)}`}function Lr(i,e=""){P.connectionStatusKey=i,P.connectionStatusText=e,ff()}async function pM(){if(!Ut){St(O("lobby.invitationChoose"));return}try{await navigator.clipboard.writeText(fM()),St(O("lobby.invitationCopied"))}catch{St(O("lobby.copyFailed"))}}function pf(i,{silent:e=!1}={}){P.token=i.playerSessionToken,P.localSeatNumber=i.localSeatNumber,P.joined=!0,Lr("connected"),Xn(i.match,{initial:!0}),e||rt.shuffle(),Wa(),_M()}function mM(i){var t;const e=P.localSeatNumber;if(he){he.setTableObjects(((i==null?void 0:i.seats)??[]).filter(s=>s.seatNumber!==e).map(s=>({seatNumber:s.seatNumber,cards:(s.objects??[]).map(fn)})));const n=(t=he.centerState)==null?void 0:t.card;n&&he.refreshCenterCard(fn(xf(n)))}gM(i,e)}function gM(i,e=P.localSeatNumber){const t=e!=null?Hn(i,e):null,n=((t==null?void 0:t.objects)??[]).map(fn);if(P.localObjects=n,!F.localObjects||!F.localObjectsRow)return;const s=n.map(r=>`${r.instanceId}:${r.name}:${r.imageUrl}`).join("|");s!==P.localObjectsSignature&&(P.localObjectsSignature=s,F.localObjects.hidden=n.length===0,F.localObjectsRow.innerHTML=n.map((r,a)=>`
    <button
      type="button"
      class="local-object-card"
      data-object-id="${bt(r.instanceId)}"
      style="--object-index: ${a}"
      title="${bt(O("hud.inspectObject",{name:r.name}))}"
      aria-label="${bt(O("hud.inspectObjectAria",{name:r.name}))}"
    >
      <img src="${bt(r.imageUrl)}" alt="" draggable="false" loading="lazy" />
    </button>
  `).join(""))}async function lo({silent:i=!1}={}){try{const e=await Ln(`/api/matches/${encodeURIComponent(Ut)}/join`,{method:"POST",auth:!1,body:JSON.stringify({userId:Vn.userId,displayName:Vn.displayName||"Wanderer"})});return pf(e,{silent:i}),{ok:!0}}catch(e){P.joined=!1;const t=e.message||O("lobby.unreachable");return Lr("raw",t),St(e.message||O("lobby.joinFailed")),{ok:!1,error:t}}}let Yt=null,js=null;function Wa(){if(!(Yt&&Yt.readyState!==EventSource.CLOSED)&&!(!P.joined||!Ut))try{Yt=new EventSource(`${Wc}/api/matches/${encodeURIComponent(Ut)}/events`),Yt.onopen=()=>{window.clearTimeout(js),Lr("listening"),Ir()},Yt.onmessage=i=>{try{if(JSON.parse(i.data).type==="cursor_move")return}catch{}Ir()},Yt.onerror=()=>{Lr("reconnecting"),(Yt==null?void 0:Yt.readyState)===EventSource.CLOSED&&(Yt=null,window.clearTimeout(js),js=window.setTimeout(()=>{P.joined&&Wa()},4e3))}}catch{window.clearTimeout(js),js=window.setTimeout(()=>{P.joined&&Wa()},5e3)}}let Zh=null,Kh=0;function _M(){Zh==null&&(Zh=window.setInterval(()=>{document.hidden||(Kh+=1,(Yt==null?void 0:Yt.readyState)===EventSource.OPEN&&Kh%3!==0)||Ir()},3e3))}function Yc(){P.joined&&((!Yt||Yt.readyState===EventSource.CLOSED)&&Wa(),Na>0&&Date.now()-Na>1200&&jn>0&&P.match&&rc(P.match),Na=0,Ir())}document.addEventListener("visibilitychange",()=>{document.hidden?Na=Date.now():Yc()});window.addEventListener("focus",Yc);window.addEventListener("pageshow",Yc);async function Ir(){if(!(!P.joined||P.token==="")){if(P.syncInFlight){P.syncQueued=!0;return}P.syncInFlight=!0;try{const i=await Ln(`/api/matches/${encodeURIComponent(Ut)}`);Xn(i)}catch(i){if(/invalid player session|missing player session/i.test(String(i.message))){P.joined=!1,P.token="",lo({silent:!0});return}}finally{P.syncInFlight=!1,P.syncQueued&&(P.syncQueued=!1,Ir())}}}let $c=!1;function Nr(i,e=""){$c=i,F.quickDuelBtn.disabled=i,F.privateDuelBtn.disabled=i,F.modeGate.classList.toggle("is-busy",i),F.modeStatus.textContent=e}function vM(i=""){kn.classList.add("is-mode-gate-open"),F.modeGate.hidden=!1,Nr(!1,i)}function mf(){kn.classList.remove("is-mode-gate-open"),F.modeGate.hidden=!0}async function xM(){if(!$c){rt.unlock(),Nr(!0,O("gate.looking"));try{const i=await Ln("/api/quick-match",{method:"POST",auth:!1,body:JSON.stringify({userId:Vn.userId,displayName:Vn.displayName||"Wanderer"})});if(!i.roomId)throw new Error(O("gate.noTable"));Xc(i.roomId),mf(),pf(i),i.paired&&St(O("lobby.rivalTookSeat"))}catch(i){Nr(!1,i.message||O("gate.openFailed")),St(i.message||O("gate.noOpenTable"))}}}async function yM(){if($c)return;rt.unlock(),Nr(!0,O("gate.opening")),Xc(oM());const i=await lo();i.ok?mf():Nr(!1,i.error||O("gate.openTableFailed"))}function Xn(i,{initial:e=!1}={}){var l,c,u;const t=P.match;P.match=i,Ef(),!e&&(t==null?void 0:t.status)==="lobby"&&i.status==="in_progress"&&i.isQuickMatch===!0&&St(O("lobby.wandererTookSeat"));const n=_i(i),s=i.status==="lobby",r=i.status==="in_progress"||i.status==="finished";i.status==="in_progress"&&(i.seats.length>=3||gf())&&P.chronicleAutoCollapseRoom!==i.instanceId&&(P.chronicleAutoCollapseRoom=i.instanceId,P.chronicleCollapsed||Br(!0));const a=P.localSeatNumber??((l=i.seats[0])==null?void 0:l.seatNumber)??null;he&&(he.syncRoster(i,a),he.setMode(s?"lobby":"game"),mM(i)),kn.classList.toggle("is-playing",r),kn.dataset.phase=i.status,F.lobby.hidden=r,F.gameUi.hidden=!r;const o=i.status==="finished"?Hn(i,(c=i.game)==null?void 0:c.winnerSeatNumber):null;F.topbarTableLabel.textContent=s?O("top.awaitingParty"):i.status==="finished"?o!=null&&P.victoryShown?O("top.winner",{name:o.displayName}):O("top.dustSettles"):O("top.turn",{turn:((u=i.game)==null?void 0:u.turnNumber)??1}),F.roomCode.textContent=Ut,s?(he&&he.clearCenterCard(),bf(),Dr(i,n),P.lastDefenseKey="",P.victoryShown=!1,Jc(i),F.victoryModal.hidden=!0):(n!=null&&n.hand?P.localHand=n.hand.map(fn):P.localHand=[],he&&he.setHand(P.localHand),SM(i,n,{initial:e})),F.victoryModal.hidden=!(i.status==="finished"&&P.victoryShown)}function Dr(i,e){const t=(e==null?void 0:e.isHost)===!0,n=[...i.seats].sort((f,m)=>f.seatNumber-m.seatNumber);document.activeElement!==F.nameInput&&(F.nameInput.value=Vn.displayName);const s=n.map(f=>{const m=f.seatNumber===P.localSeatNumber,_=f.controllerType==="bot",g=_?O("seat.dungeonFamiliar"):f.isHost?O("seat.tableHost"):f.connected?O("seat.wanderingMage"):O("seat.lost"),p=m?O("seat.you"):_?O("seat.familiar"):f.isHost?O("seat.host"):O("seat.guest");return`
      <div class="seat-tile ${m?"seat-tile--you":""} ${_?"seat-tile--bot":""}">
        ${dM(f.displayName,m?null:f.avatarUrl,"seat-avatar",{bot:_&&!m})}
        <div class="seat-copy">
          <span class="seat-name">${bt(f.displayName)}</span>
          <span class="seat-meta">${bt(g)}</span>
        </div>
        <span class="seat-badge">${p}</span>
      </div>
    `}).join(""),r=Math.max(0,i.maxSeats-n.length),a=Array.from({length:r},()=>`
    <div class="seat-tile seat-tile--empty">
      <span class="seat-avatar">?</span>
      <div class="seat-copy">
        <span class="seat-name">${bt(O("seat.open"))}</span>
        <span class="seat-meta">${bt(O("seat.openMeta"))}</span>
      </div>
    </div>
  `).join("");F.lobbySeats.innerHTML=s+a;const o=P.botSummonQueue,l=Math.max(0,i.maxSeats-n.length-o);F.addBotBtn.disabled=!(t&&l>0),F.addBotBtn.classList.toggle("is-summoning",o>0),F.addBotBtn.setAttribute("aria-busy",String(o>0)),F.addBotLabel&&(F.addBotLabel.textContent=o>0?o>1?O("lobby.summoningMulti",{count:o}):O("lobby.summoning"):O(l===0?"lobby.tableFull":"lobby.summonBot"));const c=t&&n.length>=2&&o===0,u=i.isQuickMatch===!0;F.startBtn.disabled=!c,t?o>0?F.startBtnLabel.textContent=O("lobby.summoningFamiliars"):n.length<2?F.startBtnLabel.textContent=O(u?"lobby.waitingRival":"lobby.needSecondMage"):F.startBtnLabel.textContent=O("lobby.enterDungeon"):F.startBtnLabel.textContent=O("lobby.waitingHost");let d;!e&&i.status!=="lobby"?d=O("lobby.spectatorHint"):t?o>0?d=O("lobby.summoningMore",{count:o,plural:o>1?"s":""}):u&&n.length<2?d=O("lobby.quickHostHint"):n.length<2?d=O("lobby.hintDefault"):d=O("lobby.seatsClaimed",{filled:n.length,max:i.maxSeats}):u?d=O("lobby.quickSeatedHint"):d=O("lobby.hostOpensHint"),F.lobbyHint.textContent=d;const h=[...rM.map(([f,m])=>[f,m,!0]),...aM.map(([f,m])=>[f,m,!1])];F.expansionList.innerHTML=h.map(([f,m,_])=>{var p;const g=((p=i.enabledExpansions)==null?void 0:p[f])===!0;return`
      <button type="button" class="expansion-toggle ${g?"is-on":""}" data-expansion="${f}" ${_&&t?"":"disabled"} aria-pressed="${g}">
        <span>${bt(m)}</span>
        <span class="toggle-track" aria-hidden="true"></span>
      </button>
    `}).join(""),qa()}function bM(i,e){var s,r,a;const t=(s=e.game)==null?void 0:s.pendingAction,n=Math.max(1,((a=(r=t==null?void 0:t.card)==null?void 0:r.defenseBand)==null?void 0:a.annulationCardsRequired)??1);return i==="annulation"?n>1?O("choice.cancelMulti",{count:n}):O("choice.cancel"):i==="resistance_accrue"?O("choice.resAccrue"):i==="ordre-demmerlaus"?O("choice.ordre"):i==="mirror"?O("choice.mirror"):i==="resist"?O("choice.resist"):uM(String(i))}function MM(i,e){var l,c,u;const t=(l=i.game)==null?void 0:l.pendingAction,n=t==null?void 0:t.responders.find(d=>d.seatNumber===P.localSeatNumber),s=(c=i.game)==null?void 0:c.forcedFollowUp,r=(u=i.game)==null?void 0:u.pendingOrdreInterrupt,a=!!(i.status==="in_progress"&&e&&t&&(n==null?void 0:n.state)==="pending"&&r==null),o=new Set;if(a)for(const d of e.hand??[])zf(i,P.localSeatNumber,d)&&o.add(d.instanceId);return{pending:a,ids:o,pendingAction:t,localResponder:n,forced:s,pendingOrder:r}}function SM(i,e,{initial:t=!1}={}){const n=i.game,s=MM(i,e);P.responseActive=s.pending,P.responseCardIds=s.ids;const r=(n==null?void 0:n.currentTurnSeatNumber)??null;if(he&&(he.setTurnSeat(r),!P.targetingMode&&!P.dragging&&he.setTargetedSeat(null),he.setHandInteraction({responseActive:P.responseActive,responseCardIds:P.responseCardIds,selectedId:P.targetingMode?P.selectedCardId:"",hoveredId:P.hoveredCardId})),e){F.localName.textContent=e.displayName,F.localHp.textContent=String(Math.max(0,e.hp)),F.localPower.textContent=String(e.powerLevel??1);const a=Af(e.hp);F.localHpBar.style.width=`${Math.round(a*100)}%`,F.localHpBar.parentElement.classList.toggle("is-low",a<=.5&&a>.3),F.localHpBar.parentElement.classList.toggle("is-critical",a<=.3),F.localPortrait.innerHTML=e.avatarUrl?`<img src="${bt(e.avatarUrl)}" alt="" />`:bt(qc(e.displayName))}else F.localName.textContent=O("hud.spectating"),F.localHp.textContent="—",F.localPower.textContent="—",F.localHpBar.style.width="0%",F.localPortrait.textContent="?";TM(i),EM(i,e,s),LM(i),AM(),_f(i,e),IM(e),GM(i,{initial:t}),i.status==="finished"?tS():pr=!1}function TM(i){var n,s;const e=i.seats.filter(r=>r.seatNumber!==P.localSeatNumber).sort((r,a)=>r.seatNumber-a.seatNumber),t=new Set(e.map(r=>String(r.seatNumber)));for(const[r,a]of sr)t.has(r)||(a.remove(),sr.delete(r));for(const r of e){const a=String(r.seatNumber);let o=sr.get(a);o||(o=document.createElement("div"),o.className="enemy-tag",o.innerHTML=`
        <span class="enemy-avatar"></span>
        <span class="enemy-copy">
          <span class="enemy-name-row"><span data-name></span><span class="enemy-power">✦ <span data-power></span></span></span>
          <span class="enemy-hp-row"><span class="enemy-hp-bar"><i></i></span><span class="enemy-hp-value"></span></span>
        </span>
        <span class="enemy-hand-count"></span>
      `,F.enemyTags.appendChild(o),sr.set(a,o)),o.classList.toggle("enemy-tag--bot",r.controllerType==="bot"),o.classList.toggle("is-turn",((n=i.game)==null?void 0:n.currentTurnSeatNumber)===r.seatNumber),o.classList.toggle("is-target",P.targetingMode&&P.hoveredTargetSeat===r.seatNumber);const l=o.querySelector(".enemy-avatar"),c=r.controllerType==="bot";l.classList.toggle("enemy-avatar--familiar",c);const u=c?"familiar":r.avatarUrl?`url:${r.avatarUrl}`:`initials:${r.displayName}`;l.dataset.key!==u&&(l.innerHTML=c?'<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#emblem-familiar" /></svg>':r.avatarUrl?`<img src="${bt(r.avatarUrl)}" alt="" />`:bt(qc(r.displayName)),l.dataset.key=u),o.querySelector("[data-name]").textContent=r.displayName,o.querySelector("[data-power]").textContent=String(r.powerLevel??1);const d=Math.max(0,r.hp),h=Af(d),f=o.querySelector(".enemy-hp-bar");f.querySelector("i").style.width=`${Math.round(h*100)}%`,f.classList.toggle("is-low",h<=.5&&h>.3),f.classList.toggle("is-critical",h<=.3),o.querySelector(".enemy-hp-value").textContent=O("hud.hpValue",{hp:d}),o.querySelector(".enemy-hand-count").textContent=String(r.handCount??((s=r.hand)==null?void 0:s.length)??0)}}function gf(){var i;return!!((i=window.matchMedia)!=null&&i.call(window,"(orientation: landscape) and (max-height: 520px) and (pointer: coarse)").matches)}function wM(){if(!he||P.match==null||P.match.status==="lobby")return;const i=window.innerWidth,e=gf();e&&P.match.status==="in_progress"&&P.chronicleAutoCollapseRoom!==P.match.instanceId&&(P.chronicleAutoCollapseRoom=P.match.instanceId,P.chronicleCollapsed||Br(!0));const t=i<=700||e,n=[...sr.entries()];if(t){const d=F.turnBanner&&!F.turnBanner.hidden?F.turnBanner.getBoundingClientRect():null,h=e?5:8,f=e?96:112,m=d&&d.height>0?Math.max(f,Math.ceil(d.bottom+h)):e?96:122;F.enemyTags.style.top=`${m}px`;for(const[,_]of n)_.style.left="",_.style.top="",_.style.opacity="1";return}F.enemyTags.style.top="";const s=F.topbar?F.topbar.getBoundingClientRect():null,r=F.turnBanner&&!F.turnBanner.hidden?F.turnBanner.getBoundingClientRect():null,a=F.chronicle?F.chronicle.getBoundingClientRect():null,o=a!=null&&a.width>0&&!F.chronicle.classList.contains("is-collapsed"),l=[];s!=null&&s.width>0&&s.height>0&&l.push({left:s.left-6,right:s.right+6,top:s.top-6,bottom:s.bottom+6}),a!=null&&a.width>0&&a.height>0&&l.push({left:a.left-6,right:a.right+6,top:a.top-6,bottom:a.bottom+6}),r!=null&&r.width>0&&r.height>0&&l.push({left:r.left-6,right:r.right+6,top:r.top-6,bottom:r.bottom+6});const c=12,u=6;if(n.length>=3&&!o){const d=n[0][1].offsetWidth||236,h=n[0][1].offsetHeight||59,f=Math.max(1,Math.floor((i-c*2+u)/(d+u)));let m=Math.ceil((s==null?void 0:s.bottom)??0)+12;r!=null&&r.height>0&&(m=Math.max(m,Math.ceil(r.bottom)+12)),a!=null&&a.height>0&&(m=Math.max(m,Math.ceil(a.bottom)+12));for(let _=0;_<n.length;_+=1){const[,g]=n[_],p=Math.floor(_/f),v=_%f,T=Math.min(f,n.length-p*f),y=T*d+(T-1)*u,S=Math.round((i-y)/2);g.style.opacity="1",g.style.left=`${S+v*(d+u)+d/2}px`,g.style.top=`${m+p*(h+u)}px`}return}for(const[d,h]of n){const f=Number(d),m=he.projectSeat(f,3.02);if(!m||!m.visible){h.style.opacity="0";continue}const _=h.offsetWidth||236,g=h.offsetHeight||59,p=_/2,v=o&&a?Math.max(c+_,a.left-14):i-c,T=Math.min(v-p,Math.max(c+p,m.x)),y=T-p;let S=Math.max(c,m.y-12);for(let M=0;M<n.length+2;M+=1){const A=l.find(x=>y<x.right+u&&y+_>x.left-u&&S<x.bottom+u&&S+g>x.top-u);if(!A)break;S=A.bottom+u}l.push({left:y,right:y+_,top:S,bottom:S+g}),h.style.opacity="1",h.style.left=`${T}px`,h.style.top=`${S}px`}}function Ei(i,e,t,n="",s=[],r=null){F.turnBanner.hidden=!1,F.turnBanner.className=`turn-banner ${i?`turn-banner--${i}`:""}`,F.turnBanner.innerHTML=`
    <span class="turn-banner__sigil" aria-hidden="true"></span>
    <span class="turn-banner__eyebrow">${bt(e)}</span>
    <strong class="turn-banner__primary">${bt(t)}</strong>
    ${n?`<span class="turn-banner__hint">${bt(n)}</span>`:""}
    ${s.length>0?`<span class="turn-banner__chips">${s.map(a=>`<span class="turn-banner__chip">${bt(a)}</span>`).join("")}</span>`:""}
    ${r?`<button type="button" class="turn-banner__action" data-banner-action="${bt(r.action)}">${bt(r.label)}</button>`:""}
  `}function EM(i,e,t){var a,o;if(i.status!=="in_progress"||!e){i.status==="in_progress"&&!e?Ei("waiting",O("banner.spectating"),O("banner.duelUnderway"),"",[],{label:O("banner.findNewDuel"),action:"new-duel"}):F.turnBanner.hidden=!0;return}const n=i.game,s=t.pendingAction,r=Hn(i,n==null?void 0:n.currentTurnSeatNumber);if(t.pending&&s){const l=ic(i,s.actorSeatNumber),c=[...new Set((n.pendingResponseOptions??[]).map(_=>_.choice))],u=c.filter(_=>_!=="pass").map(_=>bM(_,i)),d=Math.max(1,((a=s.card.defenseBand)==null?void 0:a.annulationCardsRequired)??1),h=kf(i),f=P.responseCardIds.size===0?O(h?"banner.noCounterPass":"banner.noCounter"):c.includes("annulation")&&d>1?O("banner.useCancellations"):O("banner.dragGlowing"),m=En(s.card.name);Ei("defense",O("banner.defenseWard"),O("banner.casts",{actor:l,card:m}),f,u,h?{label:O("banner.pass"),action:"pass-defense"}:null);return}if(((o=n==null?void 0:n.forcedFollowUp)==null?void 0:o.actorSeatNumber)===P.localSeatNumber){const l=n.forcedFollowUp;Ei("defense",O("banner.riposteRequired"),O("banner.demandsReply",{card:En(l.sourceCardName)}),l.allowedCategories.join(" / "),[],l.consumeMode===!0?null:{label:O("banner.passRiposte"),action:"pass-forced"});return}if(s){const l=(s.responders??[]).filter(c=>c.state==="pending").map(c=>ic(i,c.seatNumber));l.length>0?Ei("waiting",O("banner.defenseWard"),O("banner.waitingFor",{names:l.join(O("banner.and"))}),En(s.card.name)):Ei("waiting",O("banner.resolving"),En(s.card.name),O("banner.dungeonHoldsBreath"));return}if((r==null?void 0:r.seatNumber)===P.localSeatNumber){const l=P.hintDismissed?"":O("banner.dragHint");Ei("your-turn",O("banner.yourTurn"),O("banner.chooseCard"),l)}else r?r.controllerType==="bot"?Ei("waiting",O("banner.waiting"),O("banner.weavingSpell",{name:r.displayName})):Ei("waiting",O("banner.waiting"),O("banner.turnOf",{name:r.displayName})):F.turnBanner.hidden=!0}function AM(i,e,t){F.responseActions.hidden=!0}function sc(){P.specialKey="",P.specialPickedIds=[],F.specialModal.hidden=!0,F.specialOptions.innerHTML=""}async function Vt(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Ut)}${i}`,{method:"POST",body:JSON.stringify(e)});sc(),Xn(t)}catch(t){St(t.message||O("error.answerRefused")),rt.cancel()}finally{P.actionBusy=!1}}}function wn(i,e,t,n,s={}){if(P.specialKey!==i){P.specialKey=i,s.preservePicked||(P.specialPickedIds=[]),F.specialModal.hidden=!1,F.specialTitle.textContent=e,F.specialBody.textContent=t,F.specialOptions.innerHTML="";for(const r of n){const a=document.createElement("button");if(a.type="button",a.className=`btn-${r.variant==="primary"?"primary":"ghost"}${r.objectClass?` ${r.objectClass}`:""}`,a.disabled=!!r.disabled,r.imageUrl){const l=document.createElement("img");l.src=r.imageUrl,l.alt="",a.appendChild(l)}const o=document.createElement("span");o.textContent=r.label,a.appendChild(o),a.addEventListener("click",r.onClick),F.specialOptions.appendChild(a)}if(s.range){const{min:r,max:a,value:o,label:l}=s.range,c=document.createElement("div");c.className="special-range";const u=document.createElement("input");u.type="range",u.min=String(r),u.max=String(a),u.value=String(o),u.id="specialRange";const d=document.createElement("output");d.textContent=l(o),u.addEventListener("input",()=>{d.textContent=l(Number(u.value))}),c.append(u,d),F.specialOptions.prepend(c)}}}function _f(i,e){var h,f,m,_;const t=i.game;if(i.status!=="in_progress"||!e||!t){sc();return}const n=t.pendingOrdreInterrupt;if(n!=null&&n.hidden!==!0){const g=n.actorSeatNumber!=null?ic(i,n.actorSeatNumber):O("prompt.aMage"),p=n.cardName?En(n.cardName):O("prompt.aSpell");wn(`ordre:${n.cardName??""}:${n.actorSeatNumber??""}:${n.hidden}`,O("choice.ordre"),O("prompt.ordreBody",{actor:g,card:p}),[{label:O("prompt.interrupt"),variant:"primary",onClick:()=>void Vt("/ordre-interrupt",{choice:"cancel"})},{label:O("prompt.letResolve"),onClick:()=>void Vt("/ordre-interrupt",{choice:"pass"})}]);return}const s=t.pendingHandInspection;if((s==null?void 0:s.viewerSeatNumber)===P.localSeatNumber){const g=Hn(i,s.targetSeatNumber),p=((g==null?void 0:g.hand)??[]).map(v=>fn(v).name);wn(`inspect:${s.targetSeatNumber}:${s.cardName}`,g?O("prompt.handTitle",{name:g.displayName}):O("prompt.theirHand"),p.length>0?p.join(" · "):O("prompt.handEmpty"),[{label:O("prompt.closeWindow"),variant:"primary",onClick:()=>void Vt("/hand-inspection/ack",{})}]);return}const r=t.pendingPublicHandReveal;if(r&&(r.requiredReadySeatNumbers??[]).includes(P.localSeatNumber)&&!(r.readySeatNumbers??[]).includes(P.localSeatNumber)){const g=(r.targetSeatNumbers??[]).map(p=>{const v=Hn(i,p),T=((v==null?void 0:v.hand)??[]).map(y=>fn(y).name);return`${(v==null?void 0:v.displayName)??O("seat.label",{number:p})}: ${T.join(", ")||O("prompt.noCards")}`}).join(`
`);wn(`reveal:${r.cardName}:${(r.readySeatNumbers??[]).join(",")}`,En(r.cardName),g||O("prompt.handsLaidBare"),[{label:O("prompt.ready"),variant:"primary",onClick:()=>void Vt("/public-hand-reveal/ack",{})}]);return}const a=t.pendingObjectChoice;if((a==null?void 0:a.chooserSeatNumber)===P.localSeatNumber){const g=Hn(i,a.ownerSeatNumber),p=(g==null?void 0:g.displayName)??O("prompt.yourRival"),v=En(a.cardName);if(a.mode==="choice_swap_hand_or_objects"){wn(`swap:${a.cardName}:${a.ownerSeatNumber}`,O("prompt.swapTitle"),O("prompt.swapBody",{name:p}),[{label:O("prompt.swapHands"),variant:"primary",onClick:()=>void Vt("/select-object",{objectInstanceId:"__option_hand"})},{label:O("prompt.swapObjects"),onClick:()=>void Vt("/select-object",{objectInstanceId:"__option_objects"})}]);return}if(a.mode==="choice_hp_or_object"||a.mode==="choice_hp_or_redraw"){const S=a.mode==="choice_hp_or_redraw";wn(`${a.mode}:${a.cardName}:${a.ownerSeatNumber}`,O("prompt.lossTitle",{card:v}),O(S?"prompt.lossRedrawBody":"prompt.lossObjectBody"),[{label:O("prompt.lose25"),variant:"primary",onClick:()=>void Vt("/select-object",{objectInstanceId:S?"__decision_hp":"__choix_hp"})},{label:O(S?"prompt.discardRedraw":"prompt.loseObject"),onClick:()=>void Vt("/select-object",{objectInstanceId:S?"__decision_redraw":"__choix_object"})}]);return}if(a.mode==="mass_attack_staff_turn"){const S=((h=a.objectOptions)==null?void 0:h.find(x=>x.zone==="object"))??((f=a.objectOptions)==null?void 0:f[0]),M=(a.objectOptions??[]).filter(x=>x!==S),A=[];if(S){const x=fn(S);A.push({label:O("prompt.fire",{card:x.name}),imageUrl:x.imageUrl,variant:"primary",objectClass:"object-option",disabled:S.canPlay===!1,onClick:()=>void Vt("/select-object",{objectInstanceId:S.instanceId})})}for(const x of M){const E=fn(x);A.push({label:O("prompt.load",{card:E.name}),imageUrl:E.imageUrl,objectClass:"object-option",onClick:()=>void Vt("/select-object",{objectInstanceId:x.instanceId})})}wn(`staff:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(x=>`${x.instanceId}:${x.canPlay}`).join(",")}`,v,O("prompt.staffBody"),A);return}const T={remove:O("prompt.objectDestroyTitle"),steal:O("prompt.objectStealTitle"),discard_ring:O("prompt.ringDiscardTitle"),consume_power_ring:O("prompt.ringConsumeTitle")},y=a.mode==="discard_ring"?O("prompt.ringDiscardBody"):a.mode==="consume_power_ring"?O("prompt.ringConsumeBody"):a.mode==="steal"?O("prompt.stealBody",{name:p}):a.mode==="remove"?O("prompt.removeBody",{name:p}):O("prompt.chooseObjectBody",{name:p});wn(`object:${a.mode}:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(S=>S.instanceId).join(",")}`,T[a.mode]??O("prompt.chooseObject"),y,(a.objectOptions??[]).map(S=>{const M=fn(S);return{label:M.name,imageUrl:M.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/select-object",{objectInstanceId:S.instanceId})}}));return}const o=t.pendingBoardResetKeep;if((o==null?void 0:o.chooserSeatNumber)===P.localSeatNumber){const g=o.keepCardCount>1?O("prompt.cardMany",{count:o.keepCardCount}):O("prompt.cardOne");wn(`keep:${o.cardName}:${(o.cardOptions??[]).map(p=>p.instanceId).join(",")}`,En(o.cardName),O("prompt.boardResetBody",{cards:g}),(o.cardOptions??[]).map(p=>{const v=fn(p);return{label:v.name,imageUrl:v.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/board-reset/keep",{cardInstanceId:p.instanceId})}}));return}const l=t.pendingPickpocket;if((l==null?void 0:l.chooserSeatNumber)===P.localSeatNumber){const g=Hn(i,l.targetSeatNumber),p=(g==null?void 0:g.displayName)??O("prompt.yourRival");wn(`pickpocket:${l.cardName}:${(l.cardOptions??[]).map(v=>v.instanceId).join(",")}:${P.specialPickedIds.join(",")}`,En(l.cardName),O("prompt.pickpocketBody",{count:l.takeCardCount,plural:l.takeCardCount===1?"":"s",name:p}),[...(l.cardOptions??[]).map(v=>{const T=fn(v),y=P.specialPickedIds.includes(v.instanceId);return{label:T.name,imageUrl:T.imageUrl,variant:y?"primary":"ghost",objectClass:"object-option",onClick:()=>{y?P.specialPickedIds=P.specialPickedIds.filter(S=>S!==v.instanceId):P.specialPickedIds.length<l.takeCardCount&&(P.specialPickedIds=[...P.specialPickedIds,v.instanceId]),P.specialKey="",_f(P.match,_i())}}}),{label:O("prompt.take",{count:P.specialPickedIds.length,total:l.takeCardCount}),variant:"primary",disabled:P.specialPickedIds.length!==l.takeCardCount,onClick:()=>void Vt("/pickpocket",{takeCardInstanceIds:P.specialPickedIds})}],{preservePicked:!0});return}const c=t.pendingSacrificeChoice;if((c==null?void 0:c.actorSeatNumber)===P.localSeatNumber){wn(`sacrifice:${c.cardName}:${c.maxAmount}`,En(c.cardName),O("prompt.sacrificeBody",{max:c.maxAmount}),[{label:O("prompt.offerLife"),variant:"primary",onClick:()=>{var g;return void Vt("/sacrifice-choice",{amount:Number(((g=document.getElementById("specialRange"))==null?void 0:g.value)??0)})}}],{range:{min:0,max:c.maxAmount,value:Math.min(5,c.maxAmount),label:g=>O("prompt.hpValue",{value:g})}});return}const u=t.pendingSorcellerieSacrificeChoice;if((u==null?void 0:u.actorSeatNumber)===P.localSeatNumber){wn(`sorcellerie:${u.cardName}:${((m=u.duplicateCard)==null?void 0:m.instanceId)??""}`,En(u.cardName),u.duplicateCard?O("prompt.sorcellerieBodyCard",{card:fn(u.duplicateCard).name}):O("prompt.sorcellerieBodyNoCard"),[{label:O("prompt.offerDuplicate"),variant:"primary",onClick:()=>void Vt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!1})},{label:O("prompt.refuseSacrifice"),onClick:()=>void Vt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!0})}]);return}const d=t.pendingDeathSearch;if((d==null?void 0:d.chooserSeatNumber)===P.localSeatNumber){wn(`death-search:${d.cardName}:${d.selectedCorpseSeatNumber??""}:${(d.cardOptions??[]).map(g=>g.instanceId).join(",")}`,En(d.cardName),((_=d.cardOptions)==null?void 0:_.length)>0?O("prompt.deathSearchBody",{count:d.keepCardCount}):O("prompt.deathEmpty"),[...(d.corpseOptions??[]).filter(g=>d.selectedCorpseSeatNumber==null).map(g=>({label:O("prompt.corpse",{name:g.displayName,count:g.cardCount,plural:g.cardCount===1?"":"s"}),onClick:()=>void Vt("/death-search",{corpseSeatNumber:g.seatNumber})})),...(d.cardOptions??[]).map(g=>{const p=fn(g);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/death-search",{keepCardInstanceIds:[g.instanceId]})}}),{label:O("prompt.letDeadRest"),onClick:()=>void Vt("/death-search",{decline:!0})}]);return}sc()}const jh=["#8c231c","#1f4f86","#2c6a3f","#6a3c8a","#96580f","#166b6e","#a12d5a","#59651d","#3b3f93","#8a3b16"];function CM(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgba(${n}, ${s}, ${r}, ${e})`}function RM(i){const e=new Map;return[...(i==null?void 0:i.seats)??[]].sort((n,s)=>n.seatNumber-s.seatNumber).forEach((n,s)=>{const r=jh[s%jh.length];e.set(n.seatNumber,{ink:r,soft:CM(r,.13)})}),e}function Br(i){var e;P.chronicleCollapsed=i,(e=F.chronicle)==null||e.classList.toggle("is-collapsed",i),F.chronicleToggle&&(F.chronicleToggle.setAttribute("aria-expanded",String(!i)),F.chronicleToggle.setAttribute("aria-label",O(i?"hud.expandChronicle":"hud.minimizeChronicle")),F.chronicleToggle.title=O(i?"hud.expandChronicle":"hud.minimizeChronicle"),i||F.chronicleToggle.classList.remove("has-unread"))}function PM(){const i=!P.chronicleCollapsed;Br(i);try{window.localStorage.setItem(cf,i?"1":"0")}catch{}!i&&F.chronicleEntries&&requestAnimationFrame(()=>{F.chronicleEntries.scrollTop=F.chronicleEntries.scrollHeight})}function LM(i){var c,u,d,h;const e=Hf(i,zn),t=RM(i);F.turnCounter.textContent=O("hud.turn",{turn:((c=i.game)==null?void 0:c.turnNumber)??1});const n=[...(i==null?void 0:i.seats)??[]].sort((f,m)=>f.seatNumber-m.seatNumber);F.chronicleLegend.hidden=n.length===0,F.chronicleLegend.innerHTML=n.map(f=>{const m=t.get(f.seatNumber),_=f.seatNumber===P.localSeatNumber;return`<span class="chronicle-legend__item${_?" is-you":""}" style="--seat-color: ${m.ink}" title="${bt(f.displayName)}${_?` ${bt(O("hud.youTag"))}`:""}"><i aria-hidden="true"></i><span>${bt(f.displayName)}</span></span>`}).join("");const s=`${zn}:${i.instanceId}:${((u=i.game)==null?void 0:u.startedAt)??""}:${e.length}:${((d=e.at(-1))==null?void 0:d.id)??""}:${n.map(f=>f.displayName).join(",")}`;if(s===P.chronicleSignature)return;const r=P.chronicleSignature!=="",a=F.chronicleEntries,o=a.scrollTop,l=a.scrollHeight<=a.clientHeight+4||a.scrollHeight-a.scrollTop-a.clientHeight<=36;if(P.chronicleSignature=s,P.chronicleCollapsed&&r&&((h=F.chronicleToggle)==null||h.classList.add("has-unread")),e.length===0){a.innerHTML=`<p class="chronicle-empty">${bt(O("hud.chronicleEmpty"))}</p>`,a.scrollTop=0;return}a.innerHTML=e.map((f,m)=>{const _=f.seatNumber!=null?t.get(f.seatNumber):null,g=["chronicle-entry"];m===e.length-1&&g.push("is-latest"),_&&g.push("has-seat");const p=_?` style="--seat-color: ${_.ink}; --seat-soft: ${_.soft};"`:"";return`<p class="${g.join(" ")}"${p} data-seat="${f.seatNumber??""}">${bt(f.content)}</p>`}).join(""),a.scrollTop=l?a.scrollHeight:o}function IM(i){var t,n,s,r,a;if(i==null)return;const e=new Set((i.hand??[]).map(o=>o.instanceId));if(P.hoveredCardId&&!e.has(P.hoveredCardId)&&(P.hoveredCardId=""),P.selectedCardId&&!e.has(P.selectedCardId)&&Ri(),P.inspectCardId&&F.inspectModal&&!F.inspectModal.hidden){const o=e.has(P.inspectCardId),l=(((t=P.match)==null?void 0:t.seats)??[]).some(u=>(u.objects??[]).some(d=>d.instanceId===P.inspectCardId)),c=((a=(r=(s=(n=P.match)==null?void 0:n.game)==null?void 0:s.lastPlayedCard)==null?void 0:r.card)==null?void 0:a.instanceId)===P.inspectCardId;!o&&!l&&!c&&Ri()}}function NM(i){const e=[];for(const t of i.eventLog??[])P.seenEventIds.has(t.id)||(P.seenEventIds.add(t.id),e.push(t));return e}function Jc(i){var n;mn+=1,Pr=Promise.resolve(),jn=0,Rs=0,pr=!1,uc.hide();const e=i==null?void 0:i.game,t=(e==null?void 0:e.eventLog)??[];P.seenEventIds=new Set(t.map(s=>s.id)),P.presentedPlan=jb((i==null?void 0:i.seats)??[],e==null?void 0:e.lastPlayedCard,t),P.lastDefenseKey=((n=e==null?void 0:e.pendingAction)==null?void 0:n.boxId)??""}function rc(i){Jc(i),(i==null?void 0:i.status)==="finished"&&!P.victoryShown&&Tf(i)}function DM(i,e){return i.length===0&&e===0?!1:i.length>ba.maxBatchEvents||e>ba.maxBatchDiceBatches||jn>=ba.maxPendingBeats||e>0&&Rs>0&&Rs+e>ba.maxPendingDiceBatches}function Qh(i){return String((i==null?void 0:i.notation)??"").trim().toLowerCase()}function UM(i){const e=[];for(let t=0;t<i.length;t+=1){const n=i[t];if(n.kind!=="dice"){e.push(n);continue}const s=[n.roll],r=n.boxId??null,a=Qh(n.roll);for(;t+1<i.length&&i[t+1].kind==="dice"&&s.length<Ia.maxDicePerBatch&&(i[t+1].boxId??null)===r&&Qh(i[t+1].roll)===a;)t+=1,s.push(i[t].roll);e.push({kind:"diceBatch",rolls:s,boxId:r})}return e}function vf(i){return i.reduce((e,t)=>e+(t.kind==="diceBatch"?1:0),0)}function OM(i,e){return jn>=3||e>=3?La.busy:jn>=2||e>=2||i>=2?La.fast:La.normal}function FM(i,e){if(e==null)return null;const t=i.find(s=>s.seatNumber!=null&&s.seatNumber===P.localSeatNumber);if(t!=null)return e.get(t.id)??null;const n=i.map(s=>e.get(s.id)).filter(Boolean);return n.length===0?null:n.every(s=>s===n[0])?n[0]:null}async function BM(i,e=La.normal,t=null,n=mn){var c;const s=i.seatNumber!=null&&i.seatNumber===P.localSeatNumber,r=i.seatNumber==null?O("dice.dungeon"):s?O("dice.you"):((c=Hn(P.match,i.seatNumber))==null?void 0:c.displayName)??O("seat.label",{number:i.seatNumber}),a=String(i.notation??"").toUpperCase();let o=!1;const l=()=>{o||(o=!0,n===mn&&(t==="win"?rt.diceWin():t==="lose"&&rt.diceLose()))};rt.dice();try{await uc.roll(i.notation,{resolvedResult:{total:i.total,values:i.values},themeColor:id(i.seatNumber),placement:yf(),introText:s?O("dice.youRoll",{notation:a}):O("dice.rolls",{name:r,notation:a}),resultText:O("dice.result",{notation:a,total:i.total}),timeScale:e.timeScale,holdMs:e.holdMs,waitUntilHidden:!0,onResult:l})}finally{l()}}async function zM(i,e=null,t=mn,n=1){var u;const s=OM(i.length,n);if(i.length===1){await BM(i[0],s,e,t);return}const r=String(((u=i[0])==null?void 0:u.notation)??"").toUpperCase(),a=s.holdMs+Math.max(0,i.length-1)*s.extraHoldMs,o=i.map(d=>{var m;const h=d.seatNumber!=null&&d.seatNumber===P.localSeatNumber,f=d.seatNumber==null?O("dice.dungeon"):h?O("dice.you"):((m=Hn(P.match,d.seatNumber))==null?void 0:m.displayName)??O("seat.label",{number:d.seatNumber});return{notation:d.notation,total:d.total,values:d.values,themeColor:id(d.seatNumber),label:f}});let l=!1;const c=()=>{l||(l=!0,t===mn&&(e==="win"?rt.diceWin():e==="lose"&&rt.diceLose()))};rt.dice();try{await uc.rollBatch(o,{placement:yf(),introText:O("dice.batchIntro",{count:i.length,notation:r}),resultText:O("dice.batchResult",{count:i.length,notation:r}),timeScale:s.timeScale,holdMs:a,waitUntilHidden:!0,onResult:c})}finally{c()}}function kM(i){if(i.kind==="card"){const e=fn(xf(i.card));he&&(he.showPlayedCard(e,i.actorSeatNumber),he.triggerCardEffect(e,i.actorSeatNumber,i.targetSeatNumbers??[])),rt.cast(VM(e)),P.hintDismissed=!0;return}if(i.kind==="hp"){i.delta<0?(he&&he.triggerDamage(i.seatNumber,Math.abs(i.delta)),ed(i.seatNumber,`−${Math.abs(i.delta)}`,"damage"),rt.impact(),i.seatNumber===P.localSeatNumber&&WM()):i.delta>0&&(he&&he.triggerHeal(i.seatNumber,i.delta),ed(i.seatNumber,`+${i.delta}`,"heal"),rt.heal());return}i.kind==="turn"&&i.seatNumber===P.localSeatNumber&&rt.select()}function HM(i,e=null){const t=mn,n=vf(i);jn+=1,Rs+=n,Pr=Pr.catch(()=>{}).then(async()=>{const s=jn>=3,r=s?60:Ia.cardLeadMs,a=s?45:Ia.impactStaggerMs,o=s?60:Ia.beatGapMs;for(let l=0;l<i.length;l+=1){if(t!==mn)return;const c=i[l],u=l+1<i.length;if(c.kind==="diceBatch"){try{const d=FM(c.rolls,e);await zM(c.rolls,d,t,n)}catch(d){console.warn("Dice playback unavailable:",d)}finally{t===mn&&(Rs=Math.max(0,Rs-1))}if(t!==mn)return;if(u){const d=i[l+1];await Ma(d.kind==="hp"?a:o)}}else{if(kM(c),t!==mn)return;c.kind==="card"&&u?await Ma(r):c.kind==="hp"&&u&&i[l+1].kind==="hp"&&await Ma(a)}}t===mn&&jn>1&&await Ma(o)}).catch(s=>console.warn("Presentation playback unavailable:",s)).finally(()=>{t===mn&&(jn=Math.max(0,jn-1))})}function GM(i,{initial:e=!1}={}){var l;const t=i.game;if(e||t==null){Jc(i);return}if(P.responseActive){const c=((l=t.pendingAction)==null?void 0:l.boxId)??"";c!==P.lastDefenseKey&&(P.lastDefenseKey=c,rt.ward())}else P.lastDefenseKey="";const n=NM(t);if(document.hidden){rc(i);return}const{steps:s,plan:r}=Qb({freshEvents:n,seats:i.seats,lastPlayedCard:t.lastPlayedCard,plan:P.presentedPlan}),a=UM(s),o=vf(a);if(DM(n,o)){rc(i);return}if(P.presentedPlan=r,a.length>0){const c=Zb(n,P.localSeatNumber,t.eventLog??[]);HM(a,c)}}function xf(i){return{...i,zone:i.zone??"center"}}function VM(i){const e=`${(i==null?void 0:i.name)??""} ${(i==null?void 0:i.cardId)??""}`.toLowerCase();return/fire|flame|feu|inferno|burn|brul|dragon/.test(e)?"fire":/ice|frost|glace|gel|froid|cold|freeze/.test(e)?"ice":/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(e)?"dark":"arcane"}function ed(i,e,t){if(!he)return;const n=he.projectSeat(i,1.7);if(!n||!n.visible)return;const s=document.createElement("div");s.className=`float-number ${t==="heal"?"is-heal":t==="mana"?"is-mana":""}`,s.textContent=e,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,F.floatLayer.appendChild(s),window.setTimeout(()=>s.remove(),1400)}function WM(){kn.classList.remove("is-hurt"),kn.offsetWidth,kn.classList.add("is-hurt"),window.clearTimeout(Jh),Jh=window.setTimeout(()=>kn.classList.remove("is-hurt"),720)}function yf(){const i=window.innerWidth,e=window.innerHeight,t=Math.max(280,Math.min(440,Math.round(i*.28),i-32)),n=Math.max(200,Math.min(270,Math.round(e*.27))),s=Math.round((i-t)/2),r=Math.round(Math.max(96,Math.min(e*.4-n/2+34,e-n-170)));return{left:s,top:r,width:t,height:n}}function Zc(i,e={}){var t;if(i){if(!Pn){St(O("error.inspector"));return}Ur(),P.selectedCardId="",P.inspectCardId=i.instanceId,he&&he.setHandInteraction({selectedId:""}),(t=F.inspectCanvas)==null||t.setAttribute("aria-label",O("a11y.inspectCanvasCard",{name:i.name})),document.body.classList.add("is-inspecting"),F.inspectModal.hidden=!1,Pn==null||Pn.open(i,e.origin??null),rt.select()}}function Kc(){P.inspectCardId="",document.body.classList.remove("is-inspecting"),F.inspectModal.hidden=!0,Pn==null||Pn.close()}function bf(){Kc(),P.selectedCardId="",P.targetingMode=!1,P.hoveredTargetSeat=null,he&&(he.setHandInteraction({selectedId:"",hoveredId:P.hoveredCardId}),he.setTargetedSeat(null))}function Ri(){bf()}function XM(){tc=performance.now()+380,Ri()}function Ur(){let i=!1;P.hoveredCardId&&(P.hoveredCardId="",he&&he.setHandInteraction({hoveredId:""}),i=!0),P.hoveredTableCardId&&(P.hoveredTableCardId="",he&&he.setTableHover(""),i=!0),i&&(Rt.style.cursor="default")}function qM(){P.hoveredTableCardId&&(P.hoveredTableCardId="",he&&he.setTableHover(""))}function YM(){var i;return!he||((i=P.match)==null?void 0:i.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||Ft!=null||dn!=null||P.targetingMode||P.selectedCardId!==""||!F.inspectModal.hidden||!F.specialModal.hidden||!F.victoryModal.hidden||!F.modeGate.hidden||!F.lobby.hidden}function Mf(){if(!Gi||YM())return P.hoveredCardId;const i=he.pickHandCard(Gi.x,Gi.y),e=(i==null?void 0:i.instanceId)??"";return e!==P.hoveredCardId&&(P.hoveredCardId=e,he.setHandInteraction({hoveredId:e}),Rt.style.cursor!=="grabbing"&&(Rt.style.cursor=e?"grab":"default"),e!==""&&rt.hover()),e}function $M(i,e=null){i!=null&&i.card&&(Ur(),Zc(i.card,{origin:e}))}const JM=new Set(["expulsion-temporaire","la-ceinture-qui-disparait"]);function ZM(i){var t,n;const e=sd(i,(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.viergeReplayCard);return e==="single_opponent"||e==="single_player_or_object"||JM.has(i.cardId)&&e!=="self"}function jc(i,e=""){P.targetingMode=i,P.selectedCardId=e,Kc(),he&&he.setHandInteraction({selectedId:e}),P.hoveredTargetSeat=null,he&&he.setTargetedSeat(null)}async function Sa(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Ut)}/play-card`,{method:"POST",body:JSON.stringify({cardInstanceId:i,...e})});Ri(),Xn(t),P.hoveredCardId="",P.hintDismissed=!0,he&&he.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(t){St(t.message||O("error.cardResisted")),rt.cancel()}finally{P.actionBusy=!1}}}async function KM(i){var t,n,s,r,a;if(P.actionBusy)return;const e=Wf(i);if(e!=null){P.actionBusy=!0;try{const o={choice:e};if(e==="annulation"){const c=(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.pendingAction,u=Math.max(1,((r=(s=c==null?void 0:c.card)==null?void 0:s.defenseBand)==null?void 0:r.annulationCardsRequired)??1),d=(((a=_i())==null?void 0:a.hand)??[]).filter(h=>h.cardId==="annulation").length;o.annulationCount=Math.max(1,Math.min(u,d))}const l=await Ln(`/api/matches/${encodeURIComponent(Ut)}/respond`,{method:"POST",body:JSON.stringify(o)});rt.ward(),Ri(),Xn(l),P.hoveredCardId="",he&&he.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(o){St(o.message||O("error.defenseUnanswered")),rt.cancel()}finally{P.actionBusy=!1}}}async function il(i="defense"){if(!P.actionBusy){P.actionBusy=!0;try{const e=i==="forced"?await Ln(`/api/matches/${encodeURIComponent(Ut)}/forced-follow-up/pass`,{method:"POST",body:"{}"}):await Ln(`/api/matches/${encodeURIComponent(Ut)}/respond`,{method:"POST",body:JSON.stringify({choice:"pass"})});Ri(),Xn(e)}catch(e){St(e.message||O("error.pass"))}finally{P.actionBusy=!1}}}async function jM(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await Ln(`/api/matches/${encodeURIComponent(Ut)}/host/expansion`,{method:"POST",body:JSON.stringify({expansion:i,enabled:e})});Xn(t)}catch(t){St(t.message||O("error.expansion"))}finally{P.actionBusy=!1}}}let Da=!1;async function Sf(){var i,e;if(!(Da||P.botSummonQueue<=0)){Da=!0;try{for(;P.botSummonQueue>0;){const t=P.match;if(!t||t.status!=="lobby"){P.botSummonQueue=0;break}if(t.seats.length>=t.maxSeats){P.botSummonQueue=0,St(O("lobby.seatClaimedError"));break}P.botSummonQueue-=1;try{const n=await Ln(`/api/matches/${encodeURIComponent(Ut)}/host/add-bot`,{method:"POST",body:JSON.stringify({difficulty:"normal"})});Xn(n),rt.shuffle()}catch(n){P.botSummonQueue=0,St(n.message||O("lobby.familiarRefused")),((i=P.match)==null?void 0:i.status)==="lobby"&&Dr(P.match,_i(P.match));break}}}finally{Da=!1,P.botSummonQueue>0?Sf():((e=P.match)==null?void 0:e.status)==="lobby"&&Dr(P.match,_i(P.match))}}}function QM(){const i=P.match,e=_i(i);if(!i||i.status!=="lobby"||(e==null?void 0:e.isHost)!==!0)return;if(i.seats.length+P.botSummonQueue>=i.maxSeats){St(O("lobby.seatClaimedError")),Dr(i,e);return}P.botSummonQueue=Math.min(P.botSummonQueue+1,i.maxSeats-i.seats.length),Dr(i,e),Sf()}async function eS(){var i,e;if(!(P.actionBusy||Da||P.botSummonQueue>0)){P.actionBusy=!0;try{if(((i=P.match)==null?void 0:i.status)==="lobby"&&((e=_i())==null?void 0:e.isHost)===!0&&!await Pf())return;const t=await Ln(`/api/matches/${encodeURIComponent(Ut)}/host/start`,{method:"POST",body:"{}"});Xn(t),rt.unlock(),rt.shuffle(),rt.ward()}catch(t){St(t.message||O("lobby.startFailed"))}finally{P.actionBusy=!1}}}function tS(i){if(P.victoryShown||pr)return;pr=!0;const e=mn;Pr=Pr.catch(()=>{}).then(()=>{var t;e===mn&&(pr=!1,((t=P.match)==null?void 0:t.status)==="finished"&&!P.victoryShown&&Tf(P.match))})}function Tf(i){var o,l;P.victoryShown=!0;const e=(o=i.game)==null?void 0:o.winnerSeatNumber,t=Hn(i,e),n=P.localSeatNumber??((l=_i(i))==null?void 0:l.seatNumber)??null,s=t==null?"draw":n==null?"spectator":e===n?"win":"loss",r=(t==null?void 0:t.displayName)??O("victory.noOne"),a=F.victoryModal.querySelector(".victory-card .panel-eyebrow");if(F.victoryModal.dataset.outcome=s,a&&(a.textContent=O(s==="win"?"victory.kickerWin":s==="loss"?"victory.kickerLoss":"victory.kickerNeutral")),F.victoryTitle.textContent=O(s==="win"?"victory.titleWin":s==="loss"?"victory.titleLoss":s==="spectator"?"victory.titleSpectator":"victory.titleDraw"),t){const c=O(s==="win"?"victory.lineWin":s==="loss"?"victory.lineLoss":"victory.lineOther");F.victoryBody.innerHTML=`<span class="victory-winner">${bt(r)}</span>
<span class="victory-winner-line">${c}</span>`,F.topbarTableLabel.textContent=O("top.winner",{name:r})}else F.victoryBody.innerHTML=`<span class="victory-winner-line">${bt(O("victory.lineDraw"))}</span>`,F.topbarTableLabel.textContent=O("top.dustSettles");F.victoryModal.hidden=!1,jc(!1),s==="win"?rt.victory():rt.defeat(),window.setTimeout(()=>F.victoryAgainBtn.focus({preventScroll:!0}),60)}function nS(){const i=n=>{const s=Rt.getBoundingClientRect();nl={x:(n.clientX-s.left)/Math.max(1,s.width)*2-1,y:-((n.clientY-s.top)/Math.max(1,s.height)*2-1)}};Rt.addEventListener("pointerdown",n=>{var r;if(n.button!==0&&n.pointerType!=="touch"||(rt.unlock(),((r=P.match)==null?void 0:r.status)!=="in_progress"||P.localSeatNumber==null))return;Gi=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY};const s=he.pickHandCard(n.clientX,n.clientY);if(s){n.preventDefault(),i(n),Ft={instanceId:s.instanceId,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:!1,discardOver:!1,tableOver:!1,targetSeat:null};try{Rt.setPointerCapture(n.pointerId)}catch{}return}if(!P.targetingMode){const a=he.pickTableCard(n.clientX,n.clientY);if(a){n.preventDefault();const o=a.screenRect??{x:n.clientX-65,y:n.clientY-90,width:130,height:195};$M(a,o);return}}if(P.targetingMode){const a=he.pickOpponent(n.clientX,n.clientY);if(a!=null){const o=P.localHand.find(l=>l.instanceId===P.selectedCardId);o&&(jc(!1),Sa(o.instanceId,{mode:"active",targetSeatNumber:a}))}}if(!P.targetingMode&&he.getHandScrollInfo().scrollable&&he.isPointInHandZone(n.clientX,n.clientY)){n.preventDefault(),dn={pointerId:n.pointerId,startX:n.clientX,lastX:n.clientX,moved:!1};try{Rt.setPointerCapture(n.pointerId)}catch{}Rt.style.cursor="grabbing"}}),Rt.addEventListener("pointermove",n=>{var a;if(((a=P.match)==null?void 0:a.status)!=="in_progress"||P.localSeatNumber==null)return;if(i(n),Gi=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY},dn){const o=n.clientX-dn.lastX;dn.lastX=n.clientX,!dn.moved&&Math.abs(n.clientX-dn.startX)>4&&(dn.moved=!0),dn.moved&&o!==0&&(n.cancelable&&n.preventDefault(),Ur(),he.scrollHandByDragPixels(o),Rt.style.cursor="grabbing");return}if(Ft){if(Ft.lastX=n.clientX,Ft.lastY=n.clientY,!Ft.moved&&Math.hypot(n.clientX-Ft.startX,n.clientY-Ft.startY)>8&&(Ft.moved=!0,P.dragging=!0,P.hoveredCardId="",Kc(),he&&he.setHandInteraction({draggingId:Ft.instanceId,dragNdc:nl,hoveredId:""})),Ft.moved){const o=he.pickOpponent(n.clientX,n.clientY),l=F.discardZone.getBoundingClientRect(),c=n.clientX>=l.left&&n.clientX<=l.right&&n.clientY>=l.top&&n.clientY<=l.bottom,u=o==null&&he.isOverPlayArea(n.clientX,n.clientY);Ft.discardOver=c,Ft.tableOver=u,Ft.targetSeat=o,F.discardZone.classList.toggle("is-over",c),he&&(he.setHandInteraction({dragNdc:nl}),he.setTargetedSeat(o))}return}const s=Mf();let r="";if(!s&&!P.targetingMode){const o=he.pickTableCard(n.clientX,n.clientY);r=(o==null?void 0:o.card.instanceId)??""}if(r!==P.hoveredTableCardId&&(P.hoveredTableCardId=r,he&&he.setTableHover(r)),P.targetingMode){const o=he.pickOpponent(n.clientX,n.clientY);P.hoveredTargetSeat=o,he&&he.setTargetedSeat(o)}Rt.style.cursor=s?"grab":P.targetingMode?P.hoveredTargetSeat!=null?"crosshair":"default":r?"pointer":"default"});const e=n=>{var l,c,u,d;if(!Ft)return;const s=Ft;Ft=null,P.dragging=!1,F.discardZone.classList.remove("is-over");try{(l=Rt.hasPointerCapture)!=null&&l.call(Rt,s.pointerId)&&Rt.releasePointerCapture(s.pointerId)}catch{}he&&(he.setHandInteraction({draggingId:"",dragNdc:null}),he.setTargetedSeat(null));const r=P.localHand.find(h=>h.instanceId===s.instanceId);if(!s.moved){if(r){const h=((c=he==null?void 0:he.getHandCardScreenRect)==null?void 0:c.call(he,r.instanceId))??{x:s.startX-62,y:s.startY-88,width:124,height:186};Zc(r,{origin:h})}return}if(!r)return;if(P.responseActive){if(!P.responseCardIds.has(r.instanceId)){St(O("error.cannotAnswer")),rt.cancel();return}const h=F.discardZone.getBoundingClientRect(),f=n.clientX>=h.left&&n.clientX<=h.right&&n.clientY>=h.top&&n.clientY<=h.bottom;s.tableOver||s.targetSeat!=null||f?KM(r):St(O("error.dropDefense"));return}const a=F.discardZone.getBoundingClientRect();if(n.clientX>=a.left&&n.clientX<=a.right&&n.clientY>=a.top&&n.clientY<=a.bottom){if(!Vf(P.match,P.localSeatNumber)){St(O("error.discardTurn")),rt.cancel();return}rt.discard(),Sa(r.instanceId,{mode:"inactive"});return}if(!r.canPlay){St(r.disabledReason||O("error.cannotPlay")),rt.cancel();return}if(s.targetSeat!=null){Sa(r.instanceId,{mode:"active",targetSeatNumber:s.targetSeat});return}if(s.tableOver){const h=sd(r,(d=(u=P.match)==null?void 0:u.game)==null?void 0:d.viergeReplayCard);if(ZM(r)){St(O("error.needsTarget")),rt.cancel();return}if(h==="target_object"){St(O("error.objectTargeting")),rt.cancel();return}Sa(r.instanceId,{mode:"active",targetSeatNumber:h==="self_or_single_opponent"||h==="self"?P.localSeatNumber:void 0});return}St(O("error.dropZone"))},t=()=>{var s;if(!dn)return;const n=dn;dn=null;try{(s=Rt.hasPointerCapture)!=null&&s.call(Rt,n.pointerId)&&Rt.releasePointerCapture(n.pointerId)}catch{}Rt.style.cursor="default"};window.addEventListener("pointerup",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",n=>{Ft&&(Ft=null,P.dragging=!1,F.discardZone.classList.remove("is-over"),he&&(he.setHandInteraction({draggingId:"",dragNdc:null}),he.setTargetedSeat(null)))}),window.addEventListener("pointercancel",t),Rt.addEventListener("pointerleave",()=>{Ft||dn||(Gi=null,Ur(),Rt.style.cursor="default")}),Rt.addEventListener("wheel",n=>{var r;if(((r=P.match)==null?void 0:r.status)!=="in_progress"||P.dragging||Ft||dn||!F.inspectModal.hidden||!F.specialModal.hidden||!F.victoryModal.hidden)return;let s=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;s!==0&&(n.deltaMode===1?s*=32:n.deltaMode===2&&(s*=window.innerHeight),!(!he||!he.scrollHandByWheel(s))&&(n.preventDefault(),Gi={x:n.clientX,y:n.clientY},qM()))},{passive:!1})}function iS(){try{const i=window.localStorage.getItem(uf);return i==="fast"||i==="full"?i:"auto"}catch{return"auto"}}function sS(){const i=new URL(window.location.href);!i.searchParams.has("fast")&&!i.searchParams.has("hq")||(i.searchParams.delete("fast"),i.searchParams.delete("hq"),window.history.replaceState({},"",i.toString()))}function zs(){if(!F.qualityBtn)return;const i=he!=null;F.qualityBtn.disabled=!i;const e=i&&he.fastMode===!0;F.qualityLabel&&(F.qualityLabel.textContent=O(e?"quality.fast":"quality.full")),F.qualityBtn.dataset.mode=e?"fast":"full",F.qualityBtn.title=O(e?"quality.fastTitle":"quality.fullTitle"),F.qualityBtn.setAttribute("aria-label",O(e?"quality.fastAria":"quality.fullAria"))}function rS(){if(!he)return;ii&&(ii.cancelled=!0,ii=null),Os=!1,Xa=!1,Bi=0,mr="",gr=0;const i=he.fastMode?"full":"fast";he.setQuality(i),Qc(i),sS(),zs()}function aS(i){if(!F.fpsReadout||!F.fpsValue)return;const e=Math.max(0,Math.round(Number(i)||0));F.fpsValue.textContent=`${e} ${O("top.fpsUnit")}`,F.fpsReadout.dataset.level=e>=50?"good":e>=30?"warn":"low"}let ii=null,Os=!1,Xa=!1,Bi=0,mr="",gr=0;const pi=[];function Qc(i){try{window.localStorage.setItem(uf,i)}catch{}}function oS(i){var s;if(aS(i),pi.push({at:performance.now(),fps:Number(i)||0}),pi.length>30&&pi.shift(),!Xa||!he||he.fastMode)return;const e=P.match,t=`${(e==null?void 0:e.status)??"none"}:${((s=e==null?void 0:e.seats)==null?void 0:s.length)??0}`,n=performance.now();t!==mr&&(mr=t,gr=n+sM,Bi=0),!(n<gr)&&(Bi=i<nM?Bi+1:0,Bi>=iM&&(Xa=!1,Bi=0,mr="",gr=0,he.setQuality("fast"),Qc("fast"),zs(),St(O("quality.autoFast"))))}function wf(i){return new Promise(e=>window.setTimeout(e,i))}function ac(i){return i.length===0?0:i.reduce((e,t)=>e+t,0)/i.length}async function oc(i,e){const t=performance.now();return await wf(e),i.cancelled||!he?[]:pi.filter(n=>n.at>=t).map(n=>n.fps)}async function lc(i,e){const t=performance.now();for(;!i.cancelled&&he&&performance.now()-t<e;){if(pi.length>=2){const n=pi.slice(-2);if(n[0].fps>=20&&n[1].fps>=20)return}await wf(120)}}function Ua(i,e){if(i.cancelled||!he)return;ii=null,Os=!1;const t=e!=="full";he.fastMode!==t&&he.setQuality(e),Qc(e),Xa=e==="full",Bi=0,mr="",gr=0,zs(),St(O(e==="full"?"quality.autoFull":"quality.autoFast"))}async function lS(){const i={cancelled:!1};if(ii=i,pi.length=0,await lc(i,2500),i.cancelled||!he)return;let e=await oc(i,1200);if(!(i.cancelled||!he)){if(e.length===0){ii=null,Os=!0;return}if(ac(e)<hf){Ua(i,"fast");return}he.setQuality("full"),zs(),pi.length=0,await lc(i,3e3),!(i.cancelled||!he)&&(e=await oc(i,1200),!(i.cancelled||!he)&&(e.length>0&&ac(e)>=tM?Ua(i,"full"):Ua(i,"fast")))}}function Ef(){var t;if(!Os||ii||!he)return;const i=P.match;!i||!(i.status==="in_progress"||(((t=i.seats)==null?void 0:t.length)??0)>=3)||(Os=!1,lS())}async function cS(){const i={cancelled:!1};if(ii=i,pi.length=0,await lc(i,3500),i.cancelled||!he)return;const e=await oc(i,1200);if(!(i.cancelled||!he)){if(e.length===0){ii=null;return}if(P.match==null&&ac(e)<hf){Ua(i,"fast");return}ii=null,Os=!0,Ef()}}function co(i=P.match){const e=Number(i==null?void 0:i.startingHealth);return Number.isInteger(e)&&e>=ao&&e<=oo?e:df}function Af(i,e=co()){const t=Math.max(1,Number.isFinite(e)?e:df);return Math.max(0,Math.min(1,i/Math.max(t,i)))}function Cf(){var t;const i=((t=F.startingHealthInput)==null?void 0:t.value)??"";if(String(i).trim()==="")return null;const e=Number(i);return Number.isInteger(e)&&e>=ao&&e<=oo?e:null}function qa(){var s,r,a,o;if(!F.startingHealthInput)return;const i=((s=_i())==null?void 0:s.isHost)===!0,e=((r=P.match)==null?void 0:r.status)==="lobby",t=i&&e&&!P.healthSaving,n=co();document.activeElement!==F.startingHealthInput&&(F.startingHealthInput.value=String(n)),F.startingHealthInput.disabled=!t,F.healthDownBtn&&(F.healthDownBtn.disabled=!t),F.healthUpBtn&&(F.healthUpBtn.disabled=!t),(a=F.startingHealthField)==null||a.classList.toggle("is-readonly",!i),(o=F.startingHealthField)==null||o.classList.toggle("is-saving",P.healthSaving),F.startingHealthInput.title=O(i?"health.fieldTitleHost":"health.fieldTitleGuest"),F.startingHealthField&&(F.startingHealthField.title=i?"":O("health.onlyHost"),F.startingHealthField.setAttribute("aria-busy",String(P.healthSaving)))}async function Rf(i){var t;if(((t=P.match)==null?void 0:t.status)!=="lobby")return!1;P.healthSaving=!0,qa();const e=(async()=>{try{const n=await Ln(`/api/matches/${encodeURIComponent(Ut)}/host/settings`,{method:"POST",body:JSON.stringify({startingHealth:i})});return Xn(n),!0}catch(n){return St(n.message||O("health.saveError")),!1}finally{P.healthSaving=!1,qa()}})();fr=e;try{return await e}finally{fr===e&&(fr=null)}}async function Pf(){var t;if(fr&&!await fr)return!1;if(((t=P.match)==null?void 0:t.status)!=="lobby"||!F.startingHealthInput)return!0;const i=co(),e=Cf();return e==null?(F.startingHealthInput.value=String(i),St(O("health.rangeError",{min:ao,max:oo})),!1):e===i?(F.startingHealthInput.value=String(i),!0):Rf(e)}function td(i){var s;if(((s=P.match)==null?void 0:s.status)!=="lobby"||P.healthSaving)return;const e=co(),t=Cf()??e,n=Math.max(ao,Math.min(oo,t+i));if(F.startingHealthInput&&(F.startingHealthInput.value=String(n)),n===e){qa();return}Rf(n)}function eu(){var e;const i=rt.enabled!==!1;(e=F.soundBtn)==null||e.setAttribute("aria-pressed",String(i)),F.soundLabel&&(F.soundLabel.textContent=O(i?"top.soundOn":"top.soundOff"))}function cc(){for(const i of document.querySelectorAll(".lang-toggle__btn[data-lang]"))i.setAttribute("aria-pressed",String(zn===i.dataset.lang))}async function nd(i,{persist:e=!0}={}){const t=ro(i);if(t===zn){cc();return}zn=t,e&&Hb(zn),af(zn),cc(),eu(),P.match?(P.specialKey="",Xn(P.match)):F.topbarTableLabel.textContent=O("top.awaitingParty"),zs(),ff(),Br(P.chronicleCollapsed)}function uS(){var e,t,n,s,r,a,o,l,c;document.addEventListener("click",u=>{performance.now()>=tc||(tc=0,u.preventDefault(),u.stopPropagation())},!0),F.addBotBtn.addEventListener("click",()=>void QM()),F.startBtn.addEventListener("click",()=>void eS()),F.quickDuelBtn.addEventListener("click",()=>void xM()),F.privateDuelBtn.addEventListener("click",()=>void yM());for(const u of document.querySelectorAll(".lang-toggle__btn[data-lang]"))u.addEventListener("click",()=>{u.dataset.lang&&nd(u.dataset.lang)});window.addEventListener("storage",u=>{u.key===Vc&&nd(rf(),{persist:!1})}),(e=F.chronicleToggle)==null||e.addEventListener("click",()=>PM()),Br(P.chronicleCollapsed),(t=F.localObjectsRow)==null||t.addEventListener("click",u=>{const d=u.target.closest("[data-object-id]");if(!d)return;const h=P.localObjects.find(m=>m.instanceId===d.dataset.objectId);if(!h)return;const f=d.getBoundingClientRect();Zc(h,{origin:{x:f.left,y:f.top,width:f.width,height:f.height}})});const i=u=>{he!=null&&he.stepHandScroll(u)&&Ur()};(n=F.handPrevBtn)==null||n.addEventListener("click",()=>i(-1)),(s=F.handNextBtn)==null||s.addEventListener("click",()=>i(1)),document.querySelectorAll("[data-close-modal='inspect']").forEach(u=>{u.addEventListener("click",()=>Ri())}),F.passBtn.addEventListener("click",()=>void il("defense")),F.turnBanner.addEventListener("click",u=>{const d=u.target.closest("[data-banner-action]");if(d)if(d.dataset.bannerAction==="new-duel"){const h=new URL(window.location.href);h.searchParams.delete("room"),window.location.href=h.toString()}else d.dataset.bannerAction==="pass-forced"?il("forced"):il("defense")}),F.expansionList.addEventListener("click",u=>{const d=u.target.closest("[data-expansion]");if(!d||d.disabled)return;const h=d.dataset.expansion,f=!d.classList.contains("is-on");jM(h,f)});for(const u of[F.copyInviteBtn,F.sideCopyInviteBtn])u==null||u.addEventListener("click",()=>void pM());F.soundBtn.addEventListener("click",()=>{rt.unlock(),rt.toggle(),eu()}),(r=F.qualityBtn)==null||r.addEventListener("click",()=>rS()),(a=F.startingHealthInput)==null||a.addEventListener("change",()=>void Pf()),(o=F.startingHealthInput)==null||o.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),F.startingHealthInput.blur())}),(l=F.healthDownBtn)==null||l.addEventListener("click",()=>td(-1)),(c=F.healthUpBtn)==null||c.addEventListener("click",()=>td(1));for(const u of[F.healthDownBtn,F.healthUpBtn])u==null||u.addEventListener("mousedown",d=>d.preventDefault());F.nameInput.addEventListener("change",()=>{const u=F.nameInput.value.trim().slice(0,24)||"Wanderer";F.nameInput.value=u,u!==Vn.displayName&&(Vn.displayName=u,window.localStorage.setItem(ec,JSON.stringify(Vn)),window.clearTimeout($h),$h=window.setTimeout(()=>void lo({silent:!0}),120))}),F.nameInput.addEventListener("keydown",u=>{u.key==="Enter"&&F.nameInput.blur()}),F.victoryAgainBtn.addEventListener("click",()=>{const u=new URL(window.location.href);u.searchParams.delete("room"),window.location.href=u.toString()}),document.addEventListener("pointerdown",()=>void rt.unlock(),{passive:!0}),document.addEventListener("keydown",u=>{var d;if(!F.inspectModal.hidden&&(Pn!=null&&Pn.handleKey(u))){u.preventDefault();return}if(u.key==="Escape"&&(F.inspectModal.hidden?P.targetingMode&&jc(!1):Ri()),u.key==="ArrowLeft"||u.key==="ArrowRight"){if(((d=P.match)==null?void 0:d.status)!=="in_progress"||!F.inspectModal.hidden||!F.specialModal.hidden||u.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName))return;he!=null&&he.stepHandScroll(u.key==="ArrowRight"?1:-1)&&u.preventDefault()}u.key.toLowerCase()==="m"&&F.soundBtn.click()}),window.addEventListener("beforeunload",()=>{Yt==null||Yt.close()})}function hS(){var t;const i=F.handNav;if(!i)return;if(!(!he||((t=P.match)==null?void 0:t.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||!F.inspectModal.hidden||!F.specialModal.hidden)){const n=he.getHandScrollInfo();if(n.scrollable){const s=`${n.canPrev?1:0}:${n.canNext?1:0}`;(i.hidden||s!==tl)&&(i.hidden=!1,tl=s,F.handPrevBtn&&(F.handPrevBtn.disabled=!n.canPrev),F.handNextBtn&&(F.handNextBtn.disabled=!n.canNext));return}}i.hidden||(i.hidden=!0),tl=""}function dS(){let i=0,e=0;const t=n=>{n-i>=33&&(i=n,wM()),n-e>=100&&(e=n,hS()),requestAnimationFrame(t)};requestAnimationFrame(t)}async function fS(){var n;uS(),af(zn),cc(),eu(),F.roomCode.textContent=Ut||"—",Lr(Ut?"connecting":"choosing");const e=(Rr.has("fast")?"fast":Rr.has("hq")?"full":"")||iS(),t=e==="auto";try{he=new Nb(Rt,{reducedMotion:((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,cardBackTextureUrl:nc("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),quality:t?"fast":e,onFps:oS,onFirstFrame:()=>{kn.classList.remove("is-loading")}})}catch(s){console.error("WebGL boot failed",s),kn.classList.remove("is-loading"),F.webglFallback.hidden=!1;return}try{Pn=new Bb(F.inspectCanvas,{backTextureUrl:nc("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),onRequestClose:()=>XM()})}catch(s){console.error("3D card inspector failed to initialise",s),Pn=null}zs(),he.onHandFrame=Mf,nS(),dS(),he.syncRoster({seats:[{seatNumber:1,controllerType:"human",userId:Vn.userId,displayName:Vn.displayName,handCount:0}]},1),he.setMode("lobby"),t&&cS(),Ut?(Xc(Ut),await lo()):vM()}fS().catch(i=>{console.error("The dungeon failed to open",i),kn.classList.remove("is-loading"),F.webglFallback.hidden=!1;const e=F.webglFallback.querySelector("h2");e&&(e.textContent=O("fallback.gateFailed"))});

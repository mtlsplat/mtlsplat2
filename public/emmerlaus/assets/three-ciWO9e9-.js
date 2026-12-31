import{d as Vh,l as pf,c as mf,a as gf,b as _f,e as vf,g as xf,f as yf,h as Wh,i as bf}from"./eventLog-Dd4_PHwk.js";const Sf=84,Mf=4,ou=16,Tf=.28,wf=60,lu=.32,Ef=.038,Zi={bass:{seconds:1.6,t60:1.4,brightness:.2,pluckEdge:.22,cutoff:950,level:.19},lute:{seconds:2,t60:1.8,brightness:.34,pluckEdge:.16,cutoff:3600,level:.25},harp:{seconds:2.2,t60:2.4,brightness:.46,pluckEdge:.11,cutoff:5e3,level:.18}},Af=.065,Cf=.16,Rf=.09,Pf={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Fr=i=>{const e=/^([A-G])([#b]?)(\d)$/.exec(i);if(!e)return 440;const[,t,n,s]=e,r=n==="#"?1:n==="b"?-1:0;return 440*2**(((Number(s)+1)*12+Pf[t]+r-69)/12)},If={Dm:["D2","A2","D3","F3","A3","D4","F4","A4"],C:["C2","G2","C3","E3","G3","C4","E4","G4"],G:["G2","D3","G3","B3","D4","G4","B4","D5"],F:["F2","C3","F3","A3","C4","F4","A4","C5"],Am:["A2","E3","A3","C4","E4","A4","C5","E5"],Bb:["Bb2","F3","Bb3","D4","F4","Bb4","D5","F5"]},Lf={roll:[[0,0,.8],[2,2,.6],[4,4,.62],[6,5,.6],[8,6,.54],[10,5,.58],[12,4,.62],[14,3,.56]],lilt:[[0,0,.8],[2,3,.58],[4,4,.64],[6,6,.6],[8,5,.54],[10,4,.56],[12,2,.6]],sparse:[[0,0,.84],[4,4,.62],[8,5,.66],[12,4,.6]],cascade:[[0,2,.64],[1,3,.52],[2,4,.58],[3,5,.54],[4,6,.58],[6,5,.52],[8,4,.56],[10,3,.52],[12,2,.56],[14,4,.54]]},Nf={pulse:[[0,0,.72],[8,2,.52],[14,1,.42]],walk:[[0,0,.72],[6,2,.44],[8,0,.54],[14,1,.44]],half:[[0,0,.7],[8,2,.48]]},Df={gentle:[["dum",0,.76],["tek",4,.44],["tek",6,.28],["dum",8,.66],["tek",12,.44],["tek",14,.28]],lilting:[["dum",0,.78],["tek",2,.28],["tek",4,.44],["tek",6,.3],["dum",8,.7],["tek",10,.28],["tek",12,.44],["dum",14,.34]]},Uf={soft:[[2,.3],[6,.26],[10,.3],[14,.26]],bright:[[2,.42],[4,.2],[6,.32],[10,.4],[12,.22],[14,.34]],roll:[[12,.26],[13,.34],[14,.42],[15,.3]]},Ff={lute:[{tool:"lute",scale:1}],"lute+flute":[{tool:"lute",scale:1},{tool:"flute",scale:.52}],flute:[{tool:"flute",scale:1}],"flute+lute":[{tool:"flute",scale:1},{tool:"lute",scale:.62}],"flute+lute-low":[{tool:"flute",scale:1},{tool:"lute",scale:.72,octave:-1}]},cu=[{chord:"Dm",lead:"lute",harp:"sparse",bell:"A4",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",4,.86],[12,"B4",2,.72],[14,"A4",2,.68]]},{chord:"C",lead:"lute",harp:"sparse",mel:[[0,"G4",6,.82],[6,"E4",2,.66],[8,"G4",4,.76],[12,"A4",4,.78]]},{chord:"Dm",lead:"lute",harp:"roll",perc:"gentle",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.72],[10,"G4",2,.68],[12,"F4",4,.76]]},{chord:"G",lead:"lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.8],[6,"A4",2,.68],[8,"B4",4,.82],[12,"D5",4,.86]]},{chord:"Dm",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"C5",4,.86],[4,"A4",2,.72],[6,"G4",2,.68],[8,"A4",6,.82],[14,"F4",2,.66]]},{chord:"F",lead:"lute+flute",harp:"roll",perc:"gentle",jingle:"soft",bell:"C5",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",4,.78],[12,"G4",4,.72]]},{chord:"C",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"soft",mel:[[0,"E4",4,.76],[4,"G4",4,.8],[8,"A4",2,.72],[10,"G4",2,.68],[12,"E4",4,.72]]},{chord:"Dm",lead:"lute+flute",harp:"lilt",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]},{chord:"Dm",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",bell:"D5",mel:[[0,"A4",4,.84],[4,"G4",2,.68],[6,"A4",2,.74],[8,"C5",2,.84],[10,"D5",2,.86],[12,"C5",2,.78],[14,"A4",2,.7]]},{chord:"C",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",6,.82],[6,"E4",2,.68],[8,"G4",4,.78],[12,"C5",4,.84]]},{chord:"F",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",4,.86],[8,"A4",2,.74],[10,"G4",2,.68],[12,"F4",4,.78]]},{chord:"G",lead:"flute+lute",harp:"roll",perc:"gentle",jingle:"soft",mel:[[0,"G4",4,.8],[4,"A4",2,.7],[6,"B4",2,.74],[8,"D5",4,.86],[12,"B4",2,.74],[14,"A4",2,.7]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"A4",4,.84],[4,"C5",4,.86],[8,"B4",2,.74],[10,"A4",2,.72],[12,"F4",4,.78]]},{chord:"C",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"soft",mel:[[0,"E4",4,.78],[4,"G4",4,.82],[8,"A4",2,.72],[10,"G4",2,.7],[12,"E4",4,.74]]},{chord:"G",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"bright",mel:[[0,"D5",6,.86],[6,"B4",2,.74],[8,"A4",4,.78],[12,"G4",4,.74]]},{chord:"Dm",lead:"flute+lute",harp:"lilt",perc:"lilting",jingle:"roll",mel:[[0,"A4",2,.78],[2,"G4",2,.7],[4,"F4",2,.74],[6,"E4",2,.68],[8,"D4",6,.78]]},{chord:"F",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"A4",mel:[[0,"C5",4,.84],[4,"A4",2,.7],[6,"C5",2,.74],[8,"D5",4,.86],[12,"C5",4,.8]]},{chord:"C",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",4,.78],[12,"A4",2,.7],[14,"C5",2,.76]]},{chord:"G",lead:"flute",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"D5",6,.84],[6,"C5",2,.72],[8,"B4",4,.8],[12,"G4",4,.74]]},{chord:"Am",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.7],[12,"E4",4,.76]]},{chord:"F",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",bell:"C5",mel:[[0,"F4",4,.8],[4,"A4",2,.7],[6,"C5",2,.76],[8,"A4",2,.74],[10,"C5",2,.78],[12,"D5",4,.86]]},{chord:"C",lead:"flute",harp:"cascade",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"C5",4,.82],[4,"B4",2,.72],[6,"A4",2,.72],[8,"G4",6,.8],[14,"E4",2,.7]]},{chord:"G",lead:"flute",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",2,.76],[2,"A4",2,.72],[4,"B4",4,.82],[8,"D5",4,.86],[12,"B4",2,.76],[14,"A4",2,.72]]},{chord:"Dm",lead:"flute",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",4,.8]]},{chord:"Dm",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",bell:"D5",mel:[[0,"D5",4,.86],[4,"C5",2,.74],[6,"A4",2,.72],[8,"C5",4,.82],[12,"D5",4,.86]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"E5",4,.86],[4,"D5",2,.74],[6,"C5",2,.74],[8,"G4",6,.8],[14,"A4",2,.7]]},{chord:"G",lead:"flute+lute-low",harp:"lilt",bass:"pulse",perc:"lilting",jingle:"soft",mel:[[0,"B4",4,.82],[4,"D5",4,.86],[8,"C5",2,.74],[10,"B4",2,.74],[12,"A4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"B4",2,.74],[8,"A4",4,.8],[12,"G4",2,.7],[14,"F4",2,.7]]},{chord:"Bb",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"soft",bell:"Bb4",mel:[[0,"Bb4",6,.84],[6,"A4",2,.72],[8,"F4",4,.78],[12,"G4",2,.72],[14,"F4",2,.72]]},{chord:"F",lead:"flute+lute-low",harp:"roll",bass:"walk",perc:"lilting",jingle:"bright",mel:[[0,"A4",4,.82],[4,"C5",2,.74],[6,"D5",2,.8],[8,"C5",4,.82],[12,"A4",4,.78]]},{chord:"C",lead:"flute+lute-low",harp:"roll",bass:"pulse",perc:"lilting",jingle:"bright",mel:[[0,"G4",4,.8],[4,"C5",4,.84],[8,"B4",2,.74],[10,"A4",2,.72],[12,"G4",4,.78]]},{chord:"Dm",lead:"flute+lute-low",harp:"lilt",bass:"half",perc:"gentle",jingle:"roll",mel:[[0,"F4",2,.78],[2,"E4",2,.7],[4,"D4",6,.8]]}];class Of{constructor(){this.context=null,this.enabled=!0,this.unlocked=!1,this.master=null,this.musicBus=null,this.sfxBus=null,this.reverb=null,this.noiseBuffer=null,this.whiteNoiseBuffer=null,this.scoreBuses=null,this.droneNodes=[],this.pluckBuffers=new Map,this.score=null,this.musicTimer=null,this.musicStep=0,this.musicNextTime=0,this.musicPaused=!0,this.visibilityListener=null,this.lastHoverAt=0}async unlock(){var t;if(this.unlocked){((t=this.context)==null?void 0:t.state)==="suspended"&&await this.context.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.context=new e,this._buildAudioGraph(),this.unlocked=!0,await this.context.resume().catch(()=>{}),this._startAmbient(),this._startMusic()}catch(n){console.warn("Dungeon audio unavailable",n)}}setEnabled(e){if(this.enabled=e,this.master&&this.context){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?1:0,t,.08)}e&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_buildAudioGraph(){const e=this.context;this.master=e.createGain(),this.master.gain.value=this.enabled?1:0;const t=e.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=18,t.ratio.value=3,t.attack.value=.008,t.release.value=.24,this.master.connect(t),t.connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=lu,this.musicBus.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.92,this.sfxBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.8,2.6);const n=e.createGain();n.gain.value=.44,this.reverb.connect(n),n.connect(this.master),this.noiseBuffer=this._makeNoiseBuffer(3.2),this.whiteNoiseBuffer=this._makeWhiteNoiseBuffer(2.4),this.scoreBuses={bass:this._makeScoreBus(.12),lute:this._makeScoreBus(.24),harp:this._makeScoreBus(.34),flute:this._makeScoreBus(.42),drum:this._makeScoreBus(.1)}}_makeScoreBus(e){const t=this.context.createGain();if(t.gain.value=1,t.connect(this.musicBus),this.reverb){const n=this.context.createGain();n.gain.value=e,t.connect(n),n.connect(this.reverb)}return t}_makeImpulse(e,t){const n=this.context.sampleRate,s=Math.floor(n*e),r=this.context.createBuffer(2,s,n);for(let a=0;a<2;a+=1){const o=r.getChannelData(a);for(let l=0;l<s;l+=1){const c=l/s;o[l]=(Math.random()*2-1)*Math.pow(1-c,t)*(1-c*.55)}}return r}_makeNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);let a=0;for(let o=0;o<n;o+=1){const l=Math.random()*2-1;a=(a+.02*l)/1.02,r[o]=a*3.2+l*.12}return s}_makeWhiteNoiseBuffer(e){const t=this.context.sampleRate,n=Math.floor(t*e),s=this.context.createBuffer(1,n,t),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}_startAmbient(){if(!this.context||this.droneNodes.length>0)return;const e=this.context,t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer,n.loop=!0;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=190,s.Q.value=.65;const r=e.createGain();r.gain.value=.042;const a=e.createOscillator();a.frequency.value=.075;const o=e.createGain();o.gain.value=.017,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(this.musicBus),n.start(t),a.start(t),this.droneNodes.push(n,a),[[36.71,"sine",.06,.055],[73.42,"sine",.027,.07],[110,"triangle",.012,.12],[146.83,"sine",.0135,.16],[174.61,"sine",.0072,.19],[220,"sine",.0044,.23]].forEach(([c,u,d,h],f)=>{const g=e.createOscillator();g.type=u,g.frequency.value=c,g.detune.value=(f%2===0?-1:1)*(h*100);const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=360+f*90,_.Q.value=.4;const m=e.createGain();m.gain.value=d;const p=e.createOscillator();p.frequency.value=.035+f*.013;const x=e.createGain();x.gain.value=d*.38,p.connect(x),x.connect(m.gain),g.connect(_),_.connect(m),m.connect(this.musicBus);const E=e.createGain();E.gain.value=.16,m.connect(E),E.connect(this.reverb),g.start(t),p.start(t),this.droneNodes.push(g,p)})}_buildScore(){const e=60/Sf/Mf,t=cu.length*ou,n=Array.from({length:t},()=>[]),s=(r,a)=>n[r%t].push(a);return cu.forEach((r,a)=>{const o=a*ou,l=If[r.chord];for(const[c,u,d,h]of r.mel){const f=d*e;for(const g of Ff[r.lead]){const _=Fr(u)*2**(g.octave??0);g.tool==="flute"?s(o+c,{tool:"flute",frequency:_,velocity:h*g.scale,duration:f}):s(o+c,{tool:"pluck",instrument:"lute",frequency:_,velocity:h*g.scale,ring:Math.min(1.95,f+.9)})}}if(r.harp)for(const[c,u,d]of Lf[r.harp])s(o+c,{tool:"pluck",instrument:"harp",frequency:Fr(l[u]),velocity:d,ring:1.45});if(r.bass)for(const[c,u,d]of Nf[r.bass])s(o+c,{tool:"pluck",instrument:"bass",frequency:Fr(l[u]),velocity:d,ring:.95});if(r.perc)for(const[c,u,d]of Df[r.perc])s(o+u,{tool:"drum",hit:c,velocity:d});if(r.jingle)for(const[c,u]of Uf[r.jingle])s(o+c,{tool:"jingle",velocity:u});r.bell&&s(o,{tool:"bell",frequency:Fr(r.bell),gain:Ef,duration:4.4})}),{stepDuration:e,totalSteps:t,events:n}}_startMusic(){if(!this.context||this.musicTimer!=null||typeof window>"u")return;const e=this.context;this.score=this._buildScore();for(const t of this.score.events)for(const n of t)n.tool==="pluck"&&this._pluckBuffer(n.instrument,n.frequency);this.musicStep=0,this.musicNextTime=e.currentTime+.15,this.musicPaused=!1,this.visibilityListener=()=>this._handleVisibilityChange(),typeof document<"u"&&(document.addEventListener("visibilitychange",this.visibilityListener),document.hidden&&(this.musicBus.gain.value=1e-4)),this.musicTimer=window.setInterval(()=>this._tickMusic(),wf),this._tickMusic()}_handleVisibilityChange(){if(!this.context||!this.musicBus||typeof document>"u")return;const e=this.context.currentTime,t=document.hidden;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?1e-4:lu,e,.12),!t&&this.enabled&&this.context.state!=="running"&&this.context.state!=="closed"&&this.context.resume().catch(()=>{})}_tickMusic(){const e=this.context;if(!e||!this.score||this.musicTimer==null)return;const t=typeof document<"u"&&document.hidden;if(!this.enabled||t||e.state!=="running"){this.musicPaused=!0;return}const n=e.currentTime;if(this.musicPaused)this.musicPaused=!1,this.musicStep=0,this.musicNextTime=n+.12;else if(this.musicNextTime<n-.04){const r=Math.ceil((n-.04-this.musicNextTime)/this.score.stepDuration);this.musicStep+=r,this.musicNextTime+=r*this.score.stepDuration}const s=n+Tf;for(;this.musicNextTime<s;)this._scheduleMusicStep(this.musicStep%this.score.totalSteps,this.musicNextTime),this.musicStep+=1,this.musicNextTime+=this.score.stepDuration}_scheduleMusicStep(e,t){var s;const n=(s=this.score)==null?void 0:s.events[e];if(n)for(const r of n)this._scheduleMusicEvent(r,t)}_scheduleMusicEvent(e,t){switch(e.tool){case"pluck":this._playPluck(e,t);break;case"flute":this._playFlute(e,t);break;case"drum":this._playDrum(e.hit,t,e.velocity);break;case"jingle":this._playJingle(t,e.velocity);break;case"bell":this._bell(e.frequency,e.gain,e.duration,this.musicBus,.85,t);break}}_pluckBuffer(e,t){const n=`${e}:${t.toFixed(2)}`,s=this.pluckBuffers.get(n);if(s)return s;const r=this.context;if(!r)return null;const a=Zi[e]??Zi.lute,o=r.sampleRate,l=Math.max(128,Math.floor(o*a.seconds)),c=r.createBuffer(1,l,o),u=c.getChannelData(0),d=o/t,h=Math.max(1.5,d-.5),f=Math.floor(h),g=h-f,_=Math.max(2,Math.ceil(d)),m=new Float32Array(_);let p=Math.floor(t*100)*2654435761>>>0||1;const x=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296*2-1);let E=0,y=0,w=0;const S=Math.max(1,Math.floor(_*a.pluckEdge));for(let U=0;U<_;U+=1){E+=a.brightness*(x()-E);const H=E*(U<S?.32:1);m[U]=H,w+=H,y=Math.max(y,Math.abs(H))}w/=_;for(let U=0;U<_;U+=1)m[U]=(m[U]-w)*(y>1e-9?.9/y:0);const A=Math.pow(10,-3/(a.t60*t)),v=A*(1-g),T=A*g;let C=4;for(;C<f+4;)C<<=1;const N=new Float32Array(C),L=C-1;for(let U=0;U<l;U+=1){const H=U&L,$=N[H-f&L],V=N[H-f-1&L],ne=N[H-f-2&L],Y=v*.5*($+V)+T*.5*(V+ne),re=(U<_?m[U]:0)+Y;N[H]=re,u[U]=re}const k=Math.min(l,Math.floor(o*.18));for(let U=0;U<k;U+=1)u[l-1-U]*=U/k;return this.pluckBuffers.set(n,c),c}_playPluck(e,t){var h;if(!this.context||!this.enabled)return;const n=this.context,s=Zi[e.instrument]?e.instrument:"lute",r=Zi[s],a=this._pluckBuffer(s,e.frequency);if(!a)return;const o=Math.max(.25,Math.min(e.ring??1.4,a.duration)),l=Math.max(2e-4,r.level*e.velocity),c=n.createBufferSource();c.buffer=a;const u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=r.cutoff,u.Q.value=.5;const d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(l,t+.004),d.gain.setValueAtTime(l,Math.max(t+.02,t+o-.12)),d.gain.exponentialRampToValueAtTime(1e-4,t+o),c.connect(u),u.connect(d),d.connect(((h=this.scoreBuses)==null?void 0:h[s])??this.musicBus),c.start(t),c.stop(t+o+.03),this._releaseNodes(c,[c,u,d])}_playFlute(e,t){var v,T;if(!this.context||!this.enabled)return;const n=this.context,s=Math.max(.18,e.duration),r=Math.min(.065,s*.3),a=Math.min(.16,Math.max(.09,s*.3)),o=t+s,l=o+a+.04,c=Math.max(2e-4,Af*e.velocity),u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=2300+Math.min(1,e.velocity)*900,u.Q.value=.4;const d=n.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(c,t+r),d.gain.setValueAtTime(c,Math.max(t+r+.02,o-.015)),d.gain.exponentialRampToValueAtTime(1e-4,o+a),u.connect(d),d.connect(((v=this.scoreBuses)==null?void 0:v.flute)??this.musicBus);const h=n.createOscillator();h.type="triangle",h.frequency.setValueAtTime(e.frequency,t);const f=n.createGain();f.gain.value=.42;const g=n.createOscillator();g.type="sine",g.frequency.setValueAtTime(e.frequency,t);const _=n.createGain();_.gain.value=.72,h.connect(f),f.connect(u),g.connect(_),_.connect(u);const m=n.createOscillator();m.type="sine",m.frequency.value=4.7+Math.random()*.5;const p=n.createGain();p.gain.setValueAtTime(0,t),p.gain.linearRampToValueAtTime(6.5,t+Math.max(r,Math.min(.4,s*.7))),m.connect(p),p.connect(h.detune),p.connect(g.detune);const x=n.createBufferSource();x.buffer=this.whiteNoiseBuffer,x.loop=!0;const E=n.createBiquadFilter();E.type="bandpass",E.frequency.value=Math.min(5200,Math.max(1800,e.frequency*4.2)),E.Q.value=.7;const y=n.createGain(),w=c*.38,S=c*.11,A=t+Math.min(.24,s);y.gain.setValueAtTime(1e-4,t),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,w),t+Math.min(.05,r)),y.gain.exponentialRampToValueAtTime(Math.max(2e-4,S),A),y.gain.setValueAtTime(Math.max(2e-4,S),Math.max(A+.01,o-.015)),y.gain.exponentialRampToValueAtTime(1e-4,o+a),x.connect(E),E.connect(y),y.connect(((T=this.scoreBuses)==null?void 0:T.flute)??this.musicBus),h.start(t),g.start(t),m.start(t),x.start(t,Math.random()*1.5),h.stop(l),g.stop(l),m.stop(l),x.stop(l),this._releaseNodes(h,[h,f,g,_,u,d,m,p,x,E,y])}_playDrum(e,t,n){var o;if(!this.context||!this.enabled)return;const s=this.context,r=((o=this.scoreBuses)==null?void 0:o.drum)??this.musicBus,a=Math.max(2e-4,Cf*n);if(e==="dum"){const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(116,t),l.frequency.exponentialRampToValueAtTime(72,t+.13);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a,t+.007),c.gain.exponentialRampToValueAtTime(1e-4,t+.3),l.connect(c),c.connect(r),l.start(t),l.stop(t+.32),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"lowpass",frequency:520,endFrequency:160,q:.8,peak:a*.36,attack:.005,decay:.1})}else{const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(212,t),l.frequency.exponentialRampToValueAtTime(150,t+.055);const c=s.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(a*.45,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(c),c.connect(r),l.start(t),l.stop(t+.12),this._releaseNodes(l,[l,c]),this._noiseBurst(t,{type:"bandpass",frequency:1700,q:.9,peak:a*.5,attack:.004,decay:.062}),this._noiseBurst(t,{type:"highpass",frequency:3400,q:.7,peak:a*.2,attack:.004,decay:.05})}}_playJingle(e,t){if(!this.context||!this.enabled)return;const n=Math.max(2e-4,Rf*t);this._noiseBurst(e,{type:"highpass",frequency:5200,q:.7,peak:n,attack:.008,decay:.16}),this._noiseBurst(e+.014,{type:"bandpass",frequency:7600,q:1.6,peak:n*.7,attack:.008,decay:.1})}_noiseBurst(e,{type:t="bandpass",frequency:n=1800,endFrequency:s=null,q:r=.8,peak:a=.05,attack:o=.004,decay:l=.08,destination:c=null,loop:u=!1}){var m;if(!this.context||!this.whiteNoiseBuffer)return;const d=this.context,h=d.createBufferSource();h.buffer=this.whiteNoiseBuffer,h.loop=u;const f=d.createBiquadFilter();f.type=t,f.frequency.setValueAtTime(n,e),s!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,s),e+l),f.Q.value=r;const g=d.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+Math.min(o,l*.5)),g.gain.exponentialRampToValueAtTime(1e-4,e+l),h.connect(f),f.connect(g),g.connect(c??((m=this.scoreBuses)==null?void 0:m.drum)??this.musicBus);const _=u?Math.random()*1.5:Math.random()*Math.max(0,this.whiteNoiseBuffer.duration-.5);h.start(e,_),h.stop(e+l+.03),this._releaseNodes(h,[h,f,g])}_releaseNodes(e,t){e&&e.addEventListener("ended",()=>{for(const n of t)try{n.disconnect()}catch{}},{once:!0})}_bell(e,t=.05,n=2.5,s=null,r=.5,a=null){if(!this.context||!this.enabled)return;const o=this.context,l=a??o.currentTime,c=o.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),l+.018),c.gain.exponentialRampToValueAtTime(1e-4,l+n);const u=[c];let d=null;for(const[h,f,g]of[[1,1,"sine"],[2.01,.22,"sine"],[3.99,.075,"triangle"]]){const _=o.createOscillator();_.type=g,_.frequency.value=e*h;const m=o.createGain();m.gain.value=f,_.connect(m),m.connect(c),_.start(l),_.stop(l+n+.05),d=_,u.push(_,m)}if(c.connect(s??this.sfxBus),this.reverb){const h=o.createGain();h.gain.value=r,c.connect(h),h.connect(this.reverb),u.push(h)}this._releaseNodes(d,u)}_tone({frequency:e,endFrequency:t=null,type:n="sine",duration:s=.25,gainValue:r=.08,delay:a=0,destination:o=null,attack:l=.008}){if(!this.context||!this.enabled)return;const c=this.context,u=c.currentTime+a,d=c.createOscillator();d.type=n,d.frequency.setValueAtTime(e,u),t!=null&&d.frequency.exponentialRampToValueAtTime(Math.max(1,t),u+s);const h=c.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),u+l),h.gain.exponentialRampToValueAtTime(1e-4,u+s),d.connect(h),h.connect(o??this.sfxBus);const f=[d,h];if(this.reverb){const g=c.createGain();g.gain.value=.22,h.connect(g),g.connect(this.reverb),f.push(g)}d.start(u),d.stop(u+s+.04),this._releaseNodes(d,f)}_noise({duration:e=.25,gainValue:t=.08,startFreq:n=900,endFreq:s=220,q:r=.8,type:a="bandpass",delay:o=0}){if(!this.context||!this.enabled||!this.noiseBuffer)return;const l=this.context,c=l.currentTime+o,u=l.createBufferSource();u.buffer=this.noiseBuffer;const d=l.createBiquadFilter();d.type=a,d.frequency.setValueAtTime(n,c),d.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e),d.Q.value=r;const h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(d),d.connect(h),h.connect(this.sfxBus),u.start(c,Math.random()*1.5),u.stop(c+e+.03),this._releaseNodes(u,[u,d,h])}_sfxPluck(e,t,n,s,r=.45,a=.3){if(!this.context||!this.enabled)return;const o=this.context,l=Zi[e]?e:"harp",c=Zi[l],u=this._pluckBuffer(l,t);if(!u)return;const d=Math.max(.2,Math.min(r,u.duration)),h=Math.max(2e-4,s),f=o.createBufferSource();f.buffer=u;const g=o.createBiquadFilter();g.type="lowpass",g.frequency.value=c.cutoff,g.Q.value=.5;const _=o.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(h,n+.004),_.gain.setValueAtTime(h,Math.max(n+.02,n+d-.12)),_.gain.exponentialRampToValueAtTime(1e-4,n+d),f.connect(g),g.connect(_),_.connect(this.sfxBus);const m=[f,g,_];if(this.reverb){const p=o.createGain();p.gain.value=a,_.connect(p),p.connect(this.reverb),m.push(p)}f.start(n),f.stop(n+d+.03),this._releaseNodes(f,m)}hover(){if(!this.context||!this.enabled)return;const e=performance.now();e-this.lastHoverAt<70||(this.lastHoverAt=e,this._tone({frequency:980,endFrequency:780,type:"sine",duration:.09,gainValue:.014}))}select(){this._tone({frequency:392,endFrequency:523.25,type:"triangle",duration:.16,gainValue:.045}),this._tone({frequency:784,endFrequency:1046.5,type:"sine",duration:.18,gainValue:.022,delay:.025})}cancel(){this._tone({frequency:330,endFrequency:247,type:"sine",duration:.12,gainValue:.028})}shuffle(){for(let e=0;e<5;e+=1)this._noise({duration:.09,gainValue:.04,startFreq:1600+e*180,endFreq:650,q:.7,delay:e*.065}),this._tone({frequency:300+e*75,type:"triangle",duration:.055,gainValue:.015,delay:.06+e*.07})}cardPlay(){this._noise({duration:.32,gainValue:.075,startFreq:1800,endFreq:320,q:.65}),this._tone({frequency:196,endFrequency:392,type:"triangle",duration:.34,gainValue:.065}),this._bell(587.33,.03,1.1,null,.55)}ward(){this._bell(880,.045,1.4,null,.6),this._tone({frequency:440,endFrequency:660,type:"sine",duration:.45,gainValue:.035}),this._noise({duration:.5,gainValue:.035,startFreq:3200,endFreq:1200,q:1.4})}cast(e="arcane"){e==="fire"?(this._noise({duration:.85,gainValue:.11,startFreq:2400,endFreq:160,q:.45}),this._tone({frequency:86,endFrequency:42,type:"sawtooth",duration:.58,gainValue:.065}),this._bell(196,.035,1.6,null,.6)):e==="ice"?([1480,1760,2093,2637].forEach((t,n)=>this._bell(t,.022,1.3+n*.2,null,.8)),this._noise({duration:.4,gainValue:.035,startFreq:5200,endFreq:1400,q:1.2})):e==="dark"?(this._tone({frequency:98,endFrequency:73.4,type:"sawtooth",duration:.9,gainValue:.06}),this._tone({frequency:207.65,endFrequency:155.56,type:"triangle",duration:.85,gainValue:.035}),this._noise({duration:.8,gainValue:.04,startFreq:430,endFreq:95,q:.8})):(this._bell(659.25,.032,1.4,null,.65),this._tone({frequency:220,endFrequency:440,type:"triangle",duration:.38,gainValue:.036}),this._noise({duration:.3,gainValue:.025,startFreq:2200,endFreq:700,q:1.1}))}impact(){this._noise({duration:.42,gainValue:.16,startFreq:620,endFreq:60,q:.5,type:"lowpass"}),this._tone({frequency:92,endFrequency:38,type:"sine",duration:.38,gainValue:.13}),this._noise({duration:.1,gainValue:.06,startFreq:3200,endFreq:800,q:.7})}heal(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._bell(e,.032,1.25,null,.75),this._tone({frequency:e,type:"sine",duration:.32,gainValue:.025,delay:t*.075})})}dice(){for(let e=0;e<4;e+=1)this._noise({duration:.045,gainValue:.055,startFreq:2800-e*320,endFreq:900,q:1.4,delay:e*.075}),this._tone({frequency:140+e*35,type:"square",duration:.035,gainValue:.025,delay:e*.075})}diceWin(){if(!this.context||!this.enabled)return;const e=this.context.currentTime,t=[[587.33,0,.034,.34],[739.99,.055,.034,.36],[880,.11,.04,.4],[1174.66,.165,.034,.52]];for(const[n,s,r,a]of t)this._sfxPluck("harp",n,e+s,r,a,.3);this._bell(880,.016,.5,null,.55,e+.11),this._bell(1174.66,.016,.56,null,.6,e+.165),this._tone({frequency:293.66,endFrequency:587.33,type:"triangle",duration:.34,gainValue:.014})}diceLose(){if(!this.context||!this.enabled)return;const e=[[220,0,.042,.28],[174.61,.085,.036,.32],[146.83,.17,.031,.42]];for(const[t,n,s,r]of e)this._tone({frequency:t,endFrequency:t*.94,type:"triangle",duration:r,gainValue:s,delay:n})}discard(){this._noise({duration:.25,gainValue:.055,startFreq:900,endFreq:220,q:.6}),this._tone({frequency:164.81,endFrequency:110,type:"triangle",duration:.2,gainValue:.035})}victory(){[293.66,369.99,440,587.33,739.99,880].forEach((e,t)=>{this._bell(e,.055,2.8,null,.85),this._tone({frequency:e,type:"triangle",duration:.75,gainValue:.026,delay:t*.11})})}defeat(){[146.83,123.47,98,73.42].forEach((e,t)=>{this._tone({frequency:e,endFrequency:e*.94,type:"triangle",duration:.9,gainValue:.055,delay:t*.22})})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sc="186",Bf=0,uu=1,zf=2,er=1,kf=2,Js=3,fi=0,pn=1,sn=2,Zn=0,tr=1,Kt=2,hu=3,du=4,Hf=5,vs=100,Gf=101,Vf=102,Wf=103,Xf=104,qf=200,Yf=201,$f=202,Jf=203,Xh=204,qh=205,Kf=206,Zf=207,Qf=208,jf=209,ep=210,tp=211,np=212,ip=213,sp=214,jo=0,el=1,tl=2,fr=3,nl=4,il=5,sl=6,rl=7,Yh=0,rp=1,ap=2,On=0,rc=1,ac=2,oc=3,Ga=4,lc=5,cc=6,uc=7,$h=300,Gi=301,As=302,oo=303,lo=304,Va=306,pr=1e3,Nn=1001,al=1002,Zt=1003,op=1004,Or=1005,rn=1006,co=1007,Oi=1008,vn=1009,Jh=1010,Kh=1011,mr=1012,hc=1013,ei=1014,$n=1015,mn=1016,dc=1017,fc=1018,gr=1020,Zh=35902,Qh=35899,jh=1021,ed=1022,Dn=1023,pi=1026,Bi=1027,td=1028,pc=1029,Vi=1030,mc=1031,gc=1033,ba=33776,Sa=33777,Ma=33778,Ta=33779,ol=35840,ll=35841,cl=35842,ul=35843,hl=36196,dl=37492,fl=37496,pl=37488,ml=37489,Ia=37490,gl=37491,_l=37808,vl=37809,xl=37810,yl=37811,bl=37812,Sl=37813,Ml=37814,Tl=37815,wl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Nl=36495,Dl=36283,Ul=36284,La=36285,Fl=36286,lp=3200,Ol=0,cp=1,Ai="",$t="srgb",Na="srgb-linear",Da="linear",gt="srgb",uo=7680,up=519,hp=512,dp=513,fp=514,_c=515,pp=516,mp=517,vc=518,gp=519,nd=35044,fu="300 es",Jn=2e3,_r=2001;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vp(){const i=vr("canvas");return i.style.display="block",i}const pu={};function Ua(...i){const e="THREE."+i.shift();console.log(e,...i)}function id(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=id(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=id(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){const e=i.join(" ");e in pu||(pu[e]=!0,Ye(...i))}function xp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const yp={[jo]:el,[tl]:sl,[nl]:rl,[fr]:il,[el]:jo,[sl]:tl,[rl]:nl,[il]:fr};class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mu=1234567;const nr=Math.PI/180,Cs=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function bp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sp(i,e,t){return i!==e?(t-i)/(e-i):0}function ir(i,e,t){return(1-t)*i+t*e}function Mp(i,e,t,n){return ir(i,e,1-Math.exp(-t*n))}function Tp(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cp(i,e){return i+Math.random()*(e-i)}function Rp(i){return i*(.5-Math.random())}function Pp(i){i!==void 0&&(mu=i);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(i){return i*nr}function Lp(i){return i*Cs}function Np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const sr={DEG2RAD:nr,RAD2DEG:Cs,generateUUID:Qn,clamp:nt,euclideanModulo:xc,mapLinear:bp,inverseLerp:Sp,lerp:ir,damp:Mp,pingpong:Tp,smoothstep:wp,smootherstep:Ep,randInt:Ap,randFloat:Cp,randFloatSpread:Rp,seededRandom:Pp,degToRad:Ip,radToDeg:Lp,isPowerOfTwo:Np,ceilPowerOfTwo:Dp,floorPowerOfTwo:Up,setQuaternionFromProperEuler:Fp,normalize:vt,denormalize:Ln},qc=class qc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;let de=qc;class Bn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),E=Math.sin(x);p=Math.sin(p*x)/E,o=Math.sin(o*x)/E,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yc=class Yc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;let I=Yc;const ho=new I,gu=new Bn,$c=class $c{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],E=s[4],y=s[7],w=s[2],S=s[5],A=s[8];return r[0]=a*_+o*x+l*w,r[3]=a*m+o*E+l*S,r[6]=a*p+o*y+l*A,r[1]=c*_+u*x+d*w,r[4]=c*m+u*E+d*S,r[7]=c*p+u*y+d*A,r[2]=h*_+f*x+g*w,r[5]=h*m+f*E+g*S,r[8]=h*p+f*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fo.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$c.prototype.isMatrix3=!0;let Ze=$c;const fo=new Ze,_u=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){const i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const ot=Op();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class Bp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=vr("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zp=0;class yc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let kp=0;const mo=new I;class Qt extends qi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=Nn,s=Nn,r=rn,a=Oi,o=Dn,l=vn,c=Qt.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Qn(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(mo).x}get height(){return this.source.getSize(mo).y}get depth(){return this.source.getSize(mo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=$h;Qt.DEFAULT_ANISOTROPY=1;const Jc=class Jc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(f+1)/2,w=(p+1)/2,S=(u+h)/4,A=(d+_)/4,v=(g+m)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=A/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jc.prototype.isVector4=!0;let Lt=Jc;class Hp extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new yc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Hp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sd extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gp extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ha=class Ha{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){const s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),xi.crossVectors(n,gn),xi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),xi.crossVectors(n,gn)),xi.normalize(),Br.crossVectors(gn,xi),s[0]=xi.x,s[4]=Br.x,s[8]=gn.x,s[1]=xi.y,s[5]=Br.y,s[9]=gn.y,s[2]=xi.z,s[6]=Br.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],E=n[7],y=n[11],w=n[15],S=s[0],A=s[4],v=s[8],T=s[12],C=s[1],N=s[5],L=s[9],k=s[13],U=s[2],H=s[6],$=s[10],V=s[14],ne=s[3],Y=s[7],re=s[11],se=s[15];return r[0]=a*S+o*C+l*U+c*ne,r[4]=a*A+o*N+l*H+c*Y,r[8]=a*v+o*L+l*$+c*re,r[12]=a*T+o*k+l*V+c*se,r[1]=u*S+d*C+h*U+f*ne,r[5]=u*A+d*N+h*H+f*Y,r[9]=u*v+d*L+h*$+f*re,r[13]=u*T+d*k+h*V+f*se,r[2]=g*S+_*C+m*U+p*ne,r[6]=g*A+_*N+m*H+p*Y,r[10]=g*v+_*L+m*$+p*re,r[14]=g*T+_*k+m*V+p*se,r[3]=x*S+E*C+y*U+w*ne,r[7]=x*A+E*N+y*H+w*Y,r[11]=x*v+E*L+y*$+w*re,r[15]=x*T+E*k+y*V+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*h,E=o*f-c*d,y=o*h-l*d,w=a*f-c*u,S=a*h-l*u,A=a*d-o*u;return t*(_*x-m*E+p*y)-n*(g*x-m*w+p*S)+s*(g*E-_*w+p*A)-r*(g*y-_*S+m*A)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-n*a,E=t*l-s*a,y=t*c-r*a,w=n*l-s*o,S=n*c-r*o,A=s*c-r*l,v=u*_-d*g,T=u*m-h*g,C=u*p-f*g,N=d*m-h*_,L=d*p-f*_,k=h*p-f*m,U=x*k-E*L+y*N+w*C-S*T+A*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/U;return e[0]=(o*k-l*L+c*N)*H,e[1]=(s*L-n*k-r*N)*H,e[2]=(_*A-m*S+p*w)*H,e[3]=(h*S-d*A-f*w)*H,e[4]=(l*C-a*k-c*T)*H,e[5]=(t*k-s*C+r*T)*H,e[6]=(m*y-g*A-p*E)*H,e[7]=(u*A-h*y+f*E)*H,e[8]=(a*L-o*C+c*v)*H,e[9]=(n*C-t*L-r*v)*H,e[10]=(g*S-_*y+p*x)*H,e[11]=(d*y-u*S-f*x)*H,e[12]=(o*T-a*N-l*v)*H,e[13]=(t*N-n*T+s*v)*H,e[14]=(_*E-g*w-m*x)*H,e[15]=(u*w-d*E+h*x)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,x=l*c,E=l*u,y=l*d,w=n.x,S=n.y,A=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+y)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(h+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+E)*A,s[9]=(m-x)*A,s[10]=(1-(h+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);const c=1/a,u=1/o,d=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_r)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Jn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===_r)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ha.prototype.isMatrix4=!0;let ft=Ha;const ji=new I,Rn=new ft,Vp=new I(0,0,0),Wp=new I(1,1,1),xi=new I,Br=new I,gn=new I,xu=new ft,yu=new Bn;class xn{constructor(e=0,t=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xp=0;const bu=new I,es=new Bn,ni=new ft,zr=new I,Os=new I,qp=new I,Yp=new Bn,Su=new I(1,0,0),Mu=new I(0,1,0),Tu=new I(0,0,1),wu={type:"added"},$p={type:"removed"},ts={type:"childadded",child:null},go={type:"childremoved",child:null};class Ot extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new I,t=new xn,n=new Bn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Os,zr,this.up):ni.lookAt(zr,Os,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),es.setFromRotationMatrix(ni),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),ts.child=e,this.dispatchEvent(ts),ts.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new I(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yt extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jp={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function vo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=xc(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vo(a,r,e+1/3),this.g=vo(a,r,e),this.b=vo(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ot.workingToColorSpace(nn.copy(this),e),Math.round(nt(nn.r*255,0,255))*65536+Math.round(nt(nn.g*255,0,255))*256+Math.round(nt(nn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=$t){ot.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(kr);const n=ir(yi.h,kr.h,t),s=ir(yi.s,kr.s,t),r=ir(yi.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ke;Ke.NAMES=rd;class Sc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bl extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pn=new I,ii=new I,xo=new I,si=new I,ns=new I,is=new I,Eu=new I,yo=new I,bo=new I,So=new I,Mo=new Lt,To=new Lt,wo=new Lt;class wn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ii.subVectors(n,t),xo.subVectors(e,t);const a=Pn.dot(Pn),o=Pn.dot(ii),l=Pn.dot(xo),c=ii.dot(ii),u=ii.dot(xo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mo.setScalar(0),To.setScalar(0),wo.setScalar(0),Mo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mo,r.x),a.addScaledVector(To,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ii.subVectors(e,t),Pn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ns.subVectors(s,n),is.subVectors(r,n),yo.subVectors(e,n);const l=ns.dot(yo),c=is.dot(yo);if(l<=0&&c<=0)return t.copy(n);bo.subVectors(e,s);const u=ns.dot(bo),d=is.dot(bo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(ns,a);So.subVectors(e,r);const f=ns.dot(So),g=is.dot(So);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(is,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Eu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Eu,o);const p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Lr{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Gr.subVectors(this.max,Bs),ss.subVectors(e.a,Bs),rs.subVectors(e.b,Bs),as.subVectors(e.c,Bs),bi.subVectors(rs,ss),Si.subVectors(as,rs),Ii.subVectors(ss,as);let t=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Ii.z,Ii.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Ii.z,0,-Ii.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Ii.y,Ii.x,0];return!Eo(t,ss,rs,as,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Eo(t,ss,rs,as,Gr))?!1:(Vr.crossVectors(bi,Si),t=[Vr.x,Vr.y,Vr.z],Eo(t,ss,rs,as,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,Hr=new Lr,ss=new I,rs=new I,as=new I,bi=new I,Si=new I,Ii=new I,Bs=new I,Gr=new I,Vr=new I,Li=new I;function Eo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);const o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const zt=new I,Wr=new de;let Kp=0;class jt extends qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ad extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class od extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Zp=new Lr,zs=new I,Ao=new I;class Wa{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Ao)),this.expandByPoint(zs.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qp=0;const bn=new ft,Co=new Ot,os=new I,_n=new Lr,ks=new Lr,qt=new I;class It extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?od:ad)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(_n.min,ks.min),_n.expandByPoint(qt),qt.addVectors(_n.max,ks.max),_n.expandByPoint(qt)):(_n.expandByPoint(ks.min),_n.expandByPoint(ks.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),qt.add(os)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new I,l[v]=new I;const c=new I,u=new I,d=new I,h=new de,f=new de,g=new de,_=new I,m=new I;function p(v,T,C){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),u.sub(c),d.sub(c),f.sub(h),g.sub(h);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),o[v].add(_),o[T].add(_),o[C].add(_),l[v].add(m),l[T].add(m),l[C].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,T=x.length;v<T;++v){const C=x[v],N=C.start,L=C.count;for(let k=N,U=N+L;k<U;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new I,y=new I,w=new I,S=new I;function A(v){w.fromBufferAttribute(s,v),S.copy(w);const T=o[v];E.copy(T),E.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(S,T);const N=y.dot(l[v])<0?-1:1;a.setXYZW(v,E.x,E.y,E.z,N)}for(let v=0,T=x.length;v<T;++v){const C=x[v],N=C.start,L=C.count;for(let k=N,U=N+L;k<U;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new jt(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const ln=new I;class Fa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ro=new I,em=new I,tm=new Ze;class ci{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ro.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tm.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nm=0;class Yi extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=tr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wi extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ls;const Hs=new I,cs=new I,us=new I,hs=new de,Gs=new de,ld=new ft,Xr=new I,Vs=new I,qr=new I,Au=new de,Po=new de,Cu=new de;class Rs extends Ot{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jp(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Fa(n,3,0,!1)),ls.setAttribute("uv",new Fa(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-us.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Yr(Xr.set(-.5,-.5,0),us,a,cs,s,r),Yr(Vs.set(.5,-.5,0),us,a,cs,s,r),Yr(qr.set(.5,.5,0),us,a,cs,s,r),Au.set(0,0),Po.set(1,0),Cu.set(1,1);let o=e.ray.intersectTriangle(Xr,Vs,qr,!1,Hs);if(o===null&&(Yr(Vs.set(-.5,.5,0),us,a,cs,s,r),Po.set(0,1),o=e.ray.intersectTriangle(Xr,qr,Vs,!1,Hs),o===null))return;const l=e.ray.origin.distanceTo(Hs);l<e.near||l>e.far||t.push({distance:l,point:Hs.clone(),uv:wn.getInterpolation(Hs,Xr,Vs,qr,Au,Po,Cu,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(i,e,t,n,s,r){hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Gs.x=r*hs.x-s*hs.y,Gs.y=s*hs.x+r*hs.y):Gs.copy(hs),i.copy(e),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(ld)}const ai=new I,Io=new I,$r=new I,Jr=new I;class Mc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Io);const r=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=Jr.dot(this.direction),l=-Jr.dot($r),c=Jr.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Io).addScaledVector($r,h),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,E=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(u);let A,v,T,C,N,L,k,U,H,$,V,ne;if(y>=w&&y>=S?(T=l,L=d,H=g,ne=p,l>=0?(A=c,v=u,C=h,N=f,k=_,U=m,$=x,V=E):(A=u,v=c,C=f,N=h,k=m,U=_,$=E,V=x)):w>=S?(T=c,L=h,H=_,ne=x,c>=0?(A=u,v=l,C=f,N=d,k=m,U=g,$=E,V=p):(A=l,v=u,C=d,N=f,k=g,U=m,$=p,V=E)):(T=u,L=f,H=m,ne=E,u>=0?(A=l,v=c,C=d,N=h,k=g,U=_,$=p,V=x):(A=c,v=l,C=h,N=d,k=_,U=g,$=x,V=p)),T===0)return null;const Y=A/T,re=v/T,se=1/T,Ue=C-Y*L,Pe=N-re*L,$e=k-Y*H,Je=U-re*H,it=$-Y*ne,Z=V-re*ne,j=it*Je-Z*$e,J=Ue*Z-Pe*it,ge=$e*Pe-Je*Ue;if(s){if(j<0||J<0||ge<0)return null}else if((j<0||J<0||ge<0)&&(j>0||J>0||ge>0))return null;const me=j+J+ge;if(me===0)return null;const _e=se*(j*L+J*H+ge*ne);return(me>0?_e<0:_e>0)?null:this.at(_e/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ru=new ft,Ni=new Mc,Kr=new Wa,Pu=new I,Zr=new I,Qr=new I,jr=new I,Lo=new I,ea=new I,Iu=new I,ta=new I;class dt extends Ot{constructor(e=new It,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Lo.fromBufferAttribute(d,e),a?ea.addScaledVector(Lo,u):ea.addScaledVector(Lo.sub(t),u))}t.add(ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Kr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Kr,Pu)===null||Ni.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=E;y<w;y+=3){const S=o.getX(y),A=o.getX(y+1),v=o.getX(y+2);s=na(this,p,e,n,c,u,d,S,A,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=na(this,a,e,n,c,u,d,x,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=E;y<w;y+=3){const S=y,A=y+1,v=y+2;s=na(this,p,e,n,c,u,d,S,A,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,E=m+1,y=m+2;s=na(this,a,e,n,c,u,d,x,E,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function im(i,e,t,n,s,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===fi,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,jr);const u=im(i,e,t,n,Zr,Qr,jr,Iu);if(u){const d=new I;wn.getBarycoord(Iu,Zr,Qr,jr,d),s&&(u.uv=wn.getInterpolatedAttribute(s,o,l,c,d,new de)),r&&(u.uv1=wn.getInterpolatedAttribute(r,o,l,c,d,new de)),a&&(u.normal=wn.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new I,materialIndex:0};wn.getNormal(Zr,Qr,jr,h.normal),u.face=h,u.barycoord=d}return u}class sm extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Zt,u=Zt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Di=new Wa,rm=new de(.5,.5),ia=new I;class Tc{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,p-g,w-x).normalize(),s[1].setComponents(c+a,f+u,p+g,w+x).normalize(),s[2].setComponents(c+o,f+d,p+_,w+E).normalize(),s[3].setComponents(c-o,f-d,p-_,w-E).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,f-h,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-h,p-m,w-y).normalize(),t===Jn)s[5].setComponents(c+l,f+h,p+m,w+y).normalize();else if(t===_r)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);const t=rm.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wc extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lu=new ft,zl=new Mc,sa=new Wa,ra=new I;class cd extends Ot{constructor(e=new It,t=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;Lu.copy(s).invert(),zl.copy(e.ray).applyMatrix4(Lu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){const m=c.getX(g);ra.fromBufferAttribute(d,m),Nu(ra,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)ra.fromBufferAttribute(d,g),Nu(ra,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nu(i,e,t,n,s,r,a){const o=zl.distanceSqToPoint(i);if(o<t){const l=new I;zl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ud extends Qt{constructor(e=[],t=Gi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class am extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xr extends Qt{constructor(e,t,n=ei,s,r,a,o=Zt,l=Zt,c,u=pi,d=1){if(u!==pi&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class om extends xr{constructor(e,t=ei,n=Gi,s,r,a=Zt,o=Zt,l,c=pi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hd extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends It{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function g(_,m,p,x,E,y,w,S,A,v,T){const C=y/A,N=w/v,L=y/2,k=w/2,U=S/2,H=A+1,$=v+1;let V=0,ne=0;const Y=new I;for(let re=0;re<$;re++){const se=re*N-k;for(let Ue=0;Ue<H;Ue++){const Pe=Ue*C-L;Y[_]=Pe*x,Y[m]=se*E,Y[p]=U,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ue/A),d.push(1-re/v),V+=1}}for(let re=0;re<v;re++)for(let se=0;se<A;se++){const Ue=h+se+H*re,Pe=h+se+H*(re+1),$e=h+(se+1)+H*(re+1),Je=h+(se+1)+H*re;l.push(Ue,Pe,Je),l.push(Pe,$e,Je),ne+=6}o.addGroup(f,ne,T),f+=ne,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Oa extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,_=s+1,m=new I,p=new I;for(let x=0;x<=g;x++){let E=0,y=0,w=0,S=0;if(x<=n){const T=x/n,C=T*Math.PI/2;y=-u-e*Math.cos(C),w=e*Math.sin(C),S=-e*Math.cos(C),E=T*d}else if(x<=n+r){const T=(x-n)/r;y=-u+T*t,w=e,S=0,E=d+T*h}else{const T=(x-n-r)/n,C=T*Math.PI/2;y=u+e*Math.sin(C),w=e*Math.cos(C),S=e*Math.sin(C),E=d+h+T*d}const A=Math.max(0,Math.min(1,E/f));let v=0;x===0?v=.5/s:x===g&&(v=-.5/s);for(let T=0;T<=s;T++){const C=T/s,N=C*Math.PI*2,L=Math.sin(N),k=Math.cos(N);p.x=-w*k,p.y=y,p.z=w*L,o.push(p.x,p.y,p.z),m.set(-w*k,S,w*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+v,A)}if(x>0){const T=(x-1)*_;for(let C=0;C<s;C++){const N=T+C,L=T+C+1,k=x*_+C,U=x*_+C+1;a.push(N,L,k),a.push(L,U,k)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xa extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,u=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _t extends It{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function x(){const y=new I,w=new I;let S=0;const A=(t-e)/n;for(let v=0;v<=r;v++){const T=[],C=v/r,N=C*(t-e)+e;for(let L=0;L<=s;L++){const k=L/s,U=k*l+o,H=Math.sin(U),$=Math.cos(U);w.x=N*H,w.y=-C*n+m,w.z=N*$,d.push(w.x,w.y,w.z),y.set(H,A,$).normalize(),h.push(y.x,y.y,y.z),f.push(k,1-C),T.push(g++)}_.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){const C=_[T][v],N=_[T+1][v],L=_[T+1][v+1],k=_[T][v+1];(e>0||T!==0)&&(u.push(C,N,k),S+=3),(t>0||T!==r-1)&&(u.push(N,L,k),S+=3)}c.addGroup(p,S,0),p+=S}function E(y){const w=g,S=new de,A=new I;let v=0;const T=y===!0?e:t,C=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;const N=g;for(let L=0;L<=s;L++){const U=L/s*l+o,H=Math.cos(U),$=Math.sin(U);A.x=T*$,A.y=m*C,A.z=T*H,d.push(A.x,A.y,A.z),h.push(0,C,0),S.x=H*.5+.5,S.y=$*.5*C+.5,f.push(S.x,S.y),g++}for(let L=0;L<s;L++){const k=w+L,U=N+L;y===!0?u.push(U,U+1,k):u.push(U+1,U,k),v+=3}c.addGroup(p,v,y===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ys extends _t{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ys(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const E=new I,y=new I,w=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],E),f(t[S+1],y),f(t[S+2],w),l(E,y,w,x)}function l(x,E,y,w){const S=w+1,A=[];for(let v=0;v<=S;v++){A[v]=[];const T=x.clone().lerp(y,v/S),C=E.clone().lerp(y,v/S),N=S-v;for(let L=0;L<=N;L++)L===0&&v===S?A[v][L]=T:A[v][L]=T.clone().lerp(C,L/N)}for(let v=0;v<S;v++)for(let T=0;T<2*(S-v)-1;T++){const C=Math.floor(T/2);T%2===0?(h(A[v][C+1]),h(A[v+1][C]),h(A[v][C])):(h(A[v][C+1]),h(A[v+1][C+1]),h(A[v+1][C]))}}function c(x){const E=new I;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(x),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function u(){const x=new I;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];const y=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(y,1-w)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const E=a[x+0],y=a[x+2],w=a[x+4],S=Math.max(E,y,w),A=Math.min(E,y,w);S>.9&&A<.1&&(E<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,E){const y=x*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){const x=new I,E=new I,y=new I,w=new I,S=new de,A=new de,v=new de;for(let T=0,C=0;T<r.length;T+=9,C+=6){x.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),S.set(a[C+0],a[C+1]),A.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),w.copy(x).add(E).add(y).divideScalar(3);const N=m(w);_(S,C+0,x,N),_(A,C+2,E,N),_(v,C+4,y,N)}}function _(x,E,y,w){w<0&&x.x===1&&(a[E]=x.x-1),y.x===0&&y.z===0&&(a[E]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.vertices,e.indices,e.radius,e.detail)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],a=[],o=new I,l=new ft;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ec extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lm extends Ec{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ac(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Du=new I,Uu=new I,No=new Ac,Do=new Ac,Uo=new Ac;class cm extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Du),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),No.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),Do.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),Uo.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Do.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Uo.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(No.calc(l),Do.calc(l),Uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fu(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function um(i,e){const t=1-i;return t*t*e}function hm(i,e){return 2*(1-i)*i*e}function dm(i,e){return i*i*e}function rr(i,e,t,n){return um(i,e)+hm(i,t)+dm(i,n)}function fm(i,e){const t=1-i;return t*t*t*e}function pm(i,e){const t=1-i;return 3*t*t*i*e}function mm(i,e){return 3*(1-i)*i*i*e}function gm(i,e){return i*i*i*e}function ar(i,e,t,n,s){return fm(i,e)+pm(i,t)+mm(i,n)+gm(i,s)}class dd extends ti{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _m extends ti{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fd extends ti{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vm extends ti{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pd extends ti{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xm extends ti{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class md extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Fu(o,l.x,c.x,u.x,d.x),Fu(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var kl=Object.freeze({__proto__:null,ArcCurve:lm,CatmullRomCurve3:cm,CubicBezierCurve:dd,CubicBezierCurve3:_m,EllipseCurve:Ec,LineCurve:fd,LineCurve3:vm,QuadraticBezierCurve:pd,QuadraticBezierCurve3:xm,SplineCurve:md});class ym extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new kl[s.type]().fromJSON(s))}return this}}class Ou extends ym{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new fd(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new pd(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new dd(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new md(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Ec(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gd extends Ou{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ou().fromJSON(s))}return this}}function bm(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=_d(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Em(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<s;h+=t){const f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return yr(r,a,t,o,l,c,0),a}function _d(i,e,t,n,s){let r;if(s===Om(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bu(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(Sr(r),r=r.next),r}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Im(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Mm(i,n,s,r):Sm(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tm(Xi(i),e),yr(i,e,t,n,s,r,2)):a===2&&wm(i,e,t,n,s,r):yr(Xi(i),e,t,n,s,r,1);break}}}function Sm(i){const e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Ks(s,o,r,l,a,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mm(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),m=Math.max(u,d,h),p=Hl(f,g,e,t,n),x=Hl(_,m,e,t,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Ks(o,u,l,d,c,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ks(o,u,l,d,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Ks(o,u,l,d,c,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ks(o,u,l,d,c,h,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tm(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ps(n,s)&&xd(n,t,t.next,s)&&br(n,s)&&br(s,n)&&(e.push(n.i,t.i,s.i),Sr(t),Sr(t.next),t=i=s),t=t.next}while(t!==i);return Xi(t)}function wm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dm(a,o)){let l=yd(a,o);a=Xi(a,a.next),l=Xi(l,l.next),yr(a,e,t,n,s,r,0),yr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Em(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=_d(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nm(c))}s.sort(Am);for(let r=0;r<s.length;r++)t=Cm(s[r],t);return t}function Am(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cm(i,e){const t=Rm(i,e);if(!t)return e;const n=yd(t,i);return Xi(n,n.next),Xi(t,t.next)}function Rm(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);br(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Pm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Pm(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Im(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vd(i,e,t,n,s,r,a,o)}function Dm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Um(i,e)&&(br(i,e)&&br(e,i)&&Fm(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Ps(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){const s=oa(Nt(i,e,t)),r=oa(Nt(i,e,n)),a=oa(Nt(t,n,i)),o=oa(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&aa(i,t,e)||r===0&&aa(i,n,e)||a===0&&aa(t,i,n)||o===0&&aa(t,e,n))}function aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function Um(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Fm(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){const t=Gl(i.i,i.x,i.y),n=Gl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){const s=Gl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Bm{static triangulate(e,t,n=2){return bm(e,t,n)}}class bs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return bs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];zu(e),ku(n,e);let a=e.length;t.forEach(zu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ku(n,t[l]);const o=Bm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function zu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Cc extends It{constructor(e=new gd([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:zm;let E,y=!1,w,S,A,v;if(p){E=p.getSpacedPoints(u),y=!0,h=!1;const Q=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,Q),S=new I,A=new I,v=new I}h||(m=0,f=0,g=0,_=0);const T=o.extractPoints(c);let C=T.shape;const N=T.holes;if(!bs.isClockWise(C)){C=C.reverse();for(let Q=0,ae=N.length;Q<ae;Q++){const oe=N[Q];bs.isClockWise(oe)&&(N[Q]=oe.reverse())}}function k(Q){const oe=10000000000000001e-36;let ue=Q[0];for(let te=1;te<=Q.length;te++){const fe=te%Q.length,ye=Q[fe],ve=ye.x-ue.x,We=ye.y-ue.y,D=ve*ve+We*We,ut=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ue.x),Math.abs(ue.y)),tt=oe*ut*ut;if(D<=tt){Q.splice(fe,1),te--;continue}ue=ye}}k(C),N.forEach(k);const U=N.length,H=C;for(let Q=0;Q<U;Q++){const ae=N[Q];C=C.concat(ae)}function $(Q,ae,oe){return ae||lt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ae,oe)}const V=C.length;function ne(Q,ae,oe){let ue,te,fe;const ye=Q.x-ae.x,ve=Q.y-ae.y,We=oe.x-Q.x,D=oe.y-Q.y,ut=ye*ye+ve*ve,tt=ye*D-ve*We;if(Math.abs(tt)>Number.EPSILON){const R=Math.sqrt(ut),b=Math.sqrt(We*We+D*D),G=ae.x-ve/R,q=ae.y+ye/R,ee=oe.x-D/b,xe=oe.y+We/b,be=((ee-G)*D-(xe-q)*We)/(ye*D-ve*We);ue=G+ye*be-Q.x,te=q+ve*be-Q.y;const ie=ue*ue+te*te;if(ie<=2)return new de(ue,te);fe=Math.sqrt(ie/2)}else{let R=!1;ye>Number.EPSILON?We>Number.EPSILON&&(R=!0):ye<-Number.EPSILON?We<-Number.EPSILON&&(R=!0):Math.sign(ve)===Math.sign(D)&&(R=!0),R?(ue=-ve,te=ye,fe=Math.sqrt(ut)):(ue=ye,te=ve,fe=Math.sqrt(ut/2))}return new de(ue/fe,te/fe)}const Y=[];for(let Q=0,ae=H.length,oe=ae-1,ue=Q+1;Q<ae;Q++,oe++,ue++)oe===ae&&(oe=0),ue===ae&&(ue=0),Y[Q]=ne(H[Q],H[oe],H[ue]);const re=[];let se,Ue=Y.concat();for(let Q=0,ae=U;Q<ae;Q++){const oe=N[Q];se=[];for(let ue=0,te=oe.length,fe=te-1,ye=ue+1;ue<te;ue++,fe++,ye++)fe===te&&(fe=0),ye===te&&(ye=0),se[ue]=ne(oe[ue],oe[fe],oe[ye]);re.push(se),Ue=Ue.concat(se)}let Pe;if(m===0)Pe=bs.triangulateShape(H,N);else{const Q=[],ae=[];for(let oe=0;oe<m;oe++){const ue=oe/m,te=f*Math.cos(ue*Math.PI/2),fe=g*Math.sin(ue*Math.PI/2)+_;for(let ye=0,ve=H.length;ye<ve;ye++){const We=$(H[ye],Y[ye],fe);J(We.x,We.y,-te),ue===0&&Q.push(We)}for(let ye=0,ve=U;ye<ve;ye++){const We=N[ye];se=re[ye];const D=[];for(let ut=0,tt=We.length;ut<tt;ut++){const R=$(We[ut],se[ut],fe);J(R.x,R.y,-te),ue===0&&D.push(R)}ue===0&&ae.push(D)}}Pe=bs.triangulateShape(Q,ae)}const $e=Pe.length,Je=g+_;for(let Q=0;Q<V;Q++){const ae=h?$(C[Q],Ue[Q],Je):C[Q];y?(A.copy(w.normals[0]).multiplyScalar(ae.x),S.copy(w.binormals[0]).multiplyScalar(ae.y),v.copy(E[0]).add(A).add(S),J(v.x,v.y,v.z)):J(ae.x,ae.y,0)}for(let Q=1;Q<=u;Q++)for(let ae=0;ae<V;ae++){const oe=h?$(C[ae],Ue[ae],Je):C[ae];y?(A.copy(w.normals[Q]).multiplyScalar(oe.x),S.copy(w.binormals[Q]).multiplyScalar(oe.y),v.copy(E[Q]).add(A).add(S),J(v.x,v.y,v.z)):J(oe.x,oe.y,d/u*Q)}for(let Q=m-1;Q>=0;Q--){const ae=Q/m,oe=f*Math.cos(ae*Math.PI/2),ue=g*Math.sin(ae*Math.PI/2)+_;for(let te=0,fe=H.length;te<fe;te++){const ye=$(H[te],Y[te],ue);J(ye.x,ye.y,d+oe)}for(let te=0,fe=N.length;te<fe;te++){const ye=N[te];se=re[te];for(let ve=0,We=ye.length;ve<We;ve++){const D=$(ye[ve],se[ve],ue);y?J(D.x,D.y+E[u-1].y,E[u-1].x+oe):J(D.x,D.y,d+oe)}}}it(),Z();function it(){const Q=s.length/3;if(h){let ae=0,oe=V*ae;for(let ue=0;ue<$e;ue++){const te=Pe[ue];ge(te[2]+oe,te[1]+oe,te[0]+oe)}ae=u+m*2,oe=V*ae;for(let ue=0;ue<$e;ue++){const te=Pe[ue];ge(te[0]+oe,te[1]+oe,te[2]+oe)}}else{for(let ae=0;ae<$e;ae++){const oe=Pe[ae];ge(oe[2],oe[1],oe[0])}for(let ae=0;ae<$e;ae++){const oe=Pe[ae];ge(oe[0]+V*u,oe[1]+V*u,oe[2]+V*u)}}n.addGroup(Q,s.length/3-Q,0)}function Z(){const Q=s.length/3;let ae=0;j(H,ae),ae+=H.length;for(let oe=0,ue=N.length;oe<ue;oe++){const te=N[oe];j(te,ae),ae+=te.length}n.addGroup(Q,s.length/3-Q,1)}function j(Q,ae){let oe=Q.length;for(;--oe>=0;){const ue=oe;let te=oe-1;te<0&&(te=Q.length-1);for(let fe=0,ye=u+m*2;fe<ye;fe++){const ve=V*fe,We=V*(fe+1),D=ae+ue+ve,ut=ae+te+ve,tt=ae+te+We,R=ae+ue+We;me(D,ut,tt,R)}}}function J(Q,ae,oe){l.push(Q),l.push(ae),l.push(oe)}function ge(Q,ae,oe){_e(Q),_e(ae),_e(oe);const ue=s.length/3,te=x.generateTopUV(n,s,ue-3,ue-2,ue-1);Fe(te[0]),Fe(te[1]),Fe(te[2])}function me(Q,ae,oe,ue){_e(Q),_e(ae),_e(ue),_e(ae),_e(oe),_e(ue);const te=s.length/3,fe=x.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Fe(fe[0]),Fe(fe[1]),Fe(fe[3]),Fe(fe[1]),Fe(fe[2]),Fe(fe[3])}function _e(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Fe(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return km(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kl[s.type]().fromJSON(s)),new Cc(n,e.options)}}const zm={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(h,1-g),new de(_,1-p)]:[new de(o,1-l),new de(u,1-d),new de(f,1-g),new de(m,1-p)]}};function km(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Rc extends qa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rc(e.radius,e.detail)}}class Pc extends It{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,d=new I,h=new de,f=new I,g=new I,_=new I;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){const E=n+x*u*s,y=Math.sin(E),w=Math.cos(E);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*w,a.push(d.x,d.y,d.z),h.x=x/t,h.y=S/(e.length-1),o.push(h.x,h.y);const A=l[3*S+0]*y,v=l[3*S+1],T=l[3*S+0]*w;c.push(A,v,T)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){const y=E+x*e.length,w=y,S=y+e.length,A=y+e.length+1,v=y+1;r.push(w,S,v),r.push(A,v,S)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ss extends qa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Gt extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*h-a;for(let E=0;E<c;E++){const y=E*d-r;g.push(y,-x,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const E=x+c*p,y=x+c*(p+1),w=x+1+c*(p+1),S=x+1+c*p;f.push(E,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mr extends It{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,f=new I,g=new de;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,E=x,y=x+n+1,w=x+n+2,S=x+1;o.push(E,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jt extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new I,h=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],E=p/n,y=a+E*o,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w);let A=0;p===0&&a===0?A=.5/t:p===n&&l===Math.PI&&(A=-.5/t);for(let v=0;v<=t;v++){const T=v/t,C=s+T*r;d.x=-S*Math.cos(C),d.y=w,d.z=S*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(T+A,1-E),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const E=u[p][x+1],y=u[p][x],w=u[p+1][x],S=u[p+1][x+1];(p!==0||a>0)&&f.push(E,y,S),(p!==n-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ht extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new I,f=new I,g=new I;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let p=0;p<=s;p++){const x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const p=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(p,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Is(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Hu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=Is(i[t]);for(const s in n)e[s]=n[s]}return e}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Tr={clone:Is,merge:cn};var Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Sd extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wm extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xm extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class qm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ym=new qm;class Ic{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";const ds=new WeakMap;class $m extends Ic{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ds.get(a);d===void 0&&(d=[],ds.set(a,d)),d.push({onLoad:t,onError:s})}return a}const o=vr("img");function l(){u(),t&&t(this);const d=ds.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Fo.remove(`image:${e}`);const h=ds.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Vl extends Ic{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,a=new $m(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Nr extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Jm extends Nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Oo=new ft,Vu=new I,Wu=new I;class Lc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const la=new I,ca=new Bn,Wn=new I;class Md extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ca,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new I,Xu=new de,qu=new de;class un extends Md{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,qu),t.subVectors(qu,Xu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Km extends Lc{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Yu extends Nr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Km}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Zm extends Lc{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class Zs extends Nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ya extends Md{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qm extends Lc{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bo extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Qm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class jm extends Nr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const fs=-90,ps=1;class e0 extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(fs,ps,e,t);s.layers=this.layers,this.add(s);const r=new un(fs,ps,e,t);r.layers=this.layers,this.add(r);const a=new un(fs,ps,e,t);a.layers=this.layers,this.add(a);const o=new un(fs,ps,e,t);o.layers=this.layers,this.add(o);const l=new un(fs,ps,e,t);l.layers=this.layers,this.add(l);const c=new un(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class t0 extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class n0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=i0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function i0(){this._document.hidden===!1&&this.reset()}const $u=new ft;class Td{constructor(e,t,n=0,s=1/0){this.ray=new Mc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(Ju),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wl(e[s],this,n,t);return n.sort(Ju),n}}function Ju(i,e){return i.distance-e.distance}function Wl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Wl(r[a],e,t,!0)}}const Kc=class Kc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Kc.prototype.isMatrix2=!0;let Ku=Kc;function Zu(i,e,t,n){const s=s0(n);switch(t){case jh:return i*e;case td:return i*e/s.components*s.byteLength;case pc:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case mc:return i*e*2/s.components*s.byteLength;case ed:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case gc:return i*e*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case hl:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case Ia:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(i){switch(i){case vn:case Jh:return{byteLength:1,components:1};case mr:case Kh:case mn:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case ei:case hc:case $n:return{byteLength:4,components:1};case Zh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function r0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,N_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:u0,alphatest_pars_fragment:h0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:_0,bsdfs:v0,iridescence_fragment:x0,bumpmap_pars_fragment:y0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:T0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:A0,color_vertex:C0,common:R0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:k0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:Z0,lights_toon_fragment:j0,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:dg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:xg,morphcolor_vertex:yg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Mg,normal_fragment_begin:Tg,normal_fragment_maps:wg,normal_pars_fragment:Eg,normal_pars_vertex:Ag,normal_vertex:Cg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Ng,opaque_fragment:Dg,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:qg,skinning_pars_vertex:Yg,skinning_vertex:$g,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:Zg,tonemapping_fragment:Qg,tonemapping_pars_fragment:jg,transmission_fragment:e_,transmission_pars_fragment:t_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:a_,background_frag:o_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:u_,cube_frag:h_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:b_,meshlambert_vert:S_,meshlambert_frag:M_,meshmatcap_vert:T_,meshmatcap_frag:w_,meshnormal_vert:E_,meshnormal_frag:A_,meshphong_vert:C_,meshphong_frag:R_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:N_,points_vert:D_,points_frag:U_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:z_},Ae={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Yn={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Yn.physical={uniforms:cn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const ua={r:0,b:0,g:0},k_=new ft,Ed=new Ze;Ed.set(-1,0,0,0,1,0,0,0,1);function H_(i,e,t,n,s,r){const a=new Ke(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){const y=x.backgroundBlurriness>0;E=e.get(E,y)}return E}function g(x){let E=!1;const y=f(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,E){const y=f(E);y&&(y.isCubeTexture||y.mapping===Va)?(c===void 0&&(c=new dt(new $i(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Is(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Gt(2,2),new an({name:"BackgroundMaterial",uniforms:Is(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(ua,bd(i)),t.buffers.color.setClear(ua.r,ua.g,ua.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function G_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(N,L,k,U,H){let $=!1;const V=d(N,U,k,L);r!==V&&(r=V,c(r.object)),$=f(N,U,k,H),$&&g(N,U,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(N,L,k,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,L,k,U){const H=U.wireframe===!0;let $=n[L.id];$===void 0&&($={},n[L.id]=$);const V=N.isInstancedMesh===!0?N.id:0;let ne=$[V];ne===void 0&&(ne={},$[V]=ne);let Y=ne[k.id];Y===void 0&&(Y={},ne[k.id]=Y);let re=Y[H];return re===void 0&&(re=h(l()),Y[H]=re),re}function h(N){const L=[],k=[],U=[];for(let H=0;H<t;H++)L[H]=0,k[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:U,object:N,attributes:{},index:null}}function f(N,L,k,U){const H=r.attributes,$=L.attributes;let V=0;const ne=k.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const se=H[Y];let Ue=$[Y];if(Ue===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ue=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ue=N.instanceColor)),se===void 0||se.attribute!==Ue||Ue&&se.data!==Ue.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(N,L,k,U){const H={},$=L.attributes;let V=0;const ne=k.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let se=$[Y];se===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));const Ue={};Ue.attribute=se,se&&se.data&&(Ue.data=se.data),H[Y]=Ue,V++}r.attributes=H,r.attributesNum=V,r.index=U}function _(){const N=r.newAttributes;for(let L=0,k=N.length;L<k;L++)N[L]=0}function m(N){p(N,0)}function p(N,L){const k=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;k[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),H[N]!==L&&(i.vertexAttribDivisor(N,L),H[N]=L)}function x(){const N=r.newAttributes,L=r.enabledAttributes;for(let k=0,U=L.length;k<U;k++)L[k]!==N[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function E(N,L,k,U,H,$,V){V===!0?i.vertexAttribIPointer(N,L,k,H,$):i.vertexAttribPointer(N,L,k,U,H,$)}function y(N,L,k,U){_();const H=U.attributes,$=k.getAttributes(),V=L.defaultAttributeValues;for(const ne in $){const Y=$[ne];if(Y.location>=0){let re=H[ne];if(re===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),re!==void 0){const se=re.normalized,Ue=re.itemSize,Pe=e.get(re);if(Pe===void 0)continue;const $e=Pe.buffer,Je=Pe.type,it=Pe.bytesPerElement,Z=Je===i.INT||Je===i.UNSIGNED_INT||re.gpuType===hc;if(re.isInterleavedBufferAttribute){const j=re.data,J=j.stride,ge=re.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<Y.locationSize;me++)p(Y.location+me,j.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<Y.locationSize;me++)m(Y.location+me);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let me=0;me<Y.locationSize;me++)E(Y.location+me,Ue/Y.locationSize,Je,se,J*it,(ge+Ue/Y.locationSize*me)*it,Z)}else{if(re.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)p(Y.location+j,re.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let j=0;j<Y.locationSize;j++)m(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let j=0;j<Y.locationSize;j++)E(Y.location+j,Ue/Y.locationSize,Je,se,Ue*it,Ue/Y.locationSize*j*it,Z)}}else if(V!==void 0){const se=V[ne];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}x()}function w(){T();for(const N in n){const L=n[N];for(const k in L){const U=L[k];for(const H in U){const $=U[H];for(const V in $)u($[V].object),delete $[V];delete U[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const L=n[N.id];for(const k in L){const U=L[k];for(const H in U){const $=U[H];for(const V in $)u($[V].object),delete $[V];delete U[H]}}delete n[N.id]}function A(N){for(const L in n){const k=n[L];for(const U in k){const H=k[U];if(H[N.id]===void 0)continue;const $=H[N.id];for(const V in $)u($[V].object),delete $[V];delete H[N.id]}}}function v(N){for(const L in n){const k=n[L],U=N.isInstancedMesh===!0?N.id:0,H=k[U];if(H!==void 0){for(const $ in H){const V=H[$];for(const ne in V)u(V[ne].object),delete V[ne];delete H[$]}delete k[U],Object.keys(k).length===0&&delete n[L]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function V_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const v=A===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==vn&&A!==$n&&!v&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:S}}function X_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ci,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,E=x*4;let y=p.clippingState||null;l.value=y,y=u(g,h,E,f);for(let w=0;w!==E;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==_;++E,y+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const Ms=4,q_=6,Y_=20,$_=256,Ws=new Ya,Qu=new Ke;let zo=null,ko=0,Ho=0,Go=!1;const J_=new I,Ui=new I;class Xl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=J_}=r;zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zo,ko,Ho),this._renderer.xr.enabled=Go,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:mn,format:Dn,colorSpace:Na,depthBuffer:!1},s=ju(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=K_(r)),this._blurMaterial=Q_(r,e,t),this._ggxMaterial=Z_(r,e,t)}return s}_compileMaterial(e){const t=new dt(new It,e);this._renderer.compile(t,Ws)}_sceneToCubeUV(e,t,n,s,r){const l=new un(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Qu),d.toneMapping=On,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new $i,new Pt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Qu),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));const w=this._cubeSize;ms(s,y*w,E>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Gi||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ms(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ws)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Ms?n-g+Ms:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ms(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Ws),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ms(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Ws)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;const u=this._sizeLods[s],d=3*u*(s>this._lodMax-Ms?s-this._lodMax+Ms:0),h=4*(this._cubeSize-u);ms(t,d,h,3*u,2*u),a.setRenderTarget(t),a.render(l,Ws)}}function K_(i){const e=[],t=[];let n=i;const s=i-Ms+1+q_;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,f=3,g=new Float32Array(f*h*d),_=new Float32Array(f*h*d);for(let p=0;p<d;p++){const x=p%3*2/3-1,E=p>2?0:-1,y=[x,E,0,x+2/3,E,0,x+2/3,E+1,0,x,E,0,x+2/3,E+1,0,x,E+1,0];g.set(y,f*h*p);for(let w=0;w<h;w++){const S=u[w*2]*2-1,A=u[w*2+1]*2-1;p===0?Ui.set(1,A,S):p===1?Ui.set(-S,1,-A):p===2?Ui.set(-S,A,1):p===3?Ui.set(-1,A,-S):p===4?Ui.set(-S,-1,A):Ui.set(S,A,-1),Ui.toArray(_,(p*h+w)*f)}}const m=new It;m.setAttribute("position",new jt(g,f)),m.setAttribute("outputDirection",new jt(_,f)),t.push(new dt(m,null)),n>Ms&&n--}return{lodMeshes:t,sizeLods:e}}function ju(i,e,t){const n=new hn(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z_(i,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Q_(i,e,t){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:Y_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function eh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function th(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function $a(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ad extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ud(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Zn});r.uniforms.tEquirect.value=t;const a=new dt(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=rn),new e0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function j_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===oo||f===lo)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new Ad(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const f=h.mapping,g=f===oo||f===lo,_=f===Gi||f===As;if(g||_){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===oo?h.mapping=Gi:f===lo&&(h.mapping=As),h}function l(h){let f=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ev(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const x=f.array;_=f.version;for(let E=0,y=x.length;E<y;E+=3){const w=x[E+0],S=x[E+1],A=x[E+2];h.push(w,S,S,A,A,w)}}else{const x=g.array;_=g.version;for(let E=0,y=x.length/3-1;E<y;E+=3){const w=E+0,S=E+1,A=E+2;h.push(w,S,S,A,A,w)}}const m=new(g.count>=65535?od:ad)(h,1);m.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function nv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function iv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){const n=new WeakMap,s=new Lt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let y=o.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*w*4*d),A=new sd(S,y,w,d);A.type=$n,A.needsUpdate=!0;const v=E*4;for(let C=0;C<d;C++){const N=m[C],L=p[C],k=x[C],U=y*w*4*C;for(let H=0;H<N.count;H++){const $=H*v;f===!0&&(s.fromBufferAttribute(N,H),S[U+$+0]=s.x,S[U+$+1]=s.y,S[U+$+2]=s.z,S[U+$+3]=0),g===!0&&(s.fromBufferAttribute(L,H),S[U+$+4]=s.x,S[U+$+5]=s.y,S[U+$+6]=s.z,S[U+$+7]=0),_===!0&&(s.fromBufferAttribute(k,H),S[U+$+8]=s.x,S[U+$+9]=s.y,S[U+$+10]=s.z,S[U+$+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new de(y,w)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const av={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function ov(i,e,t,n,s,r){const a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new It;c.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new rt([0,2,0,0,2,0],2));const u=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(c,u),h=new Ya(-1,1,1,-1,0,1);let f=null,g=null,_=!1,m,p=null,x=[],E=!1;this.setSize=function(y,w){a.setSize(y,w),o!==null&&o.setSize(y,w),l!==null&&l.setSize(y,w);for(let S=0;S<x.length;S++){const A=x[S];A.setSize&&A.setSize(y,w)}},this.setEffects=function(y){x=y,E=x.length>0&&x[0].isRenderPass===!0;const w=a.width,S=a.height;x.length>0&&o===null&&(o=new hn(w,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(w,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){const v=x[A];v.setSize&&v.setSize(w,S)}},this.begin=function(y,w){if(_||y.toneMapping===On&&x.length===0)return!1;if(p=w,w!==null){const S=w.width,A=w.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return E===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=On,!0},this.hasRenderPass=function(){return E},this.end=function(y,w){y.toneMapping=m,_=!0;let S=a,A=o;for(let v=0;v<x.length;v++){const T=x[v];T.enabled!==!1&&(T.render(y,A,S,w),T.needsSwap!==!1&&(S=A,A=A===o?l:o))}if(f!==y.outputColorSpace||g!==y.toneMapping){f=y.outputColorSpace,g=y.toneMapping,u.defines={},ot.getTransfer(f)===gt&&(u.defines.SRGB_TRANSFER="");const v=av[g];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(p),y.render(d,h),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Cd=new Qt,ql=new xr(1,1),Rd=new sd,Pd=new Gp,Id=new ud,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function Ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function dv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),Xt(t,n)}}function fv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Xt(t,n)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Xt(t,n)}}function mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function xv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Mv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=t.isReversedDepthBuffer()?vc:_c,r=ql):r=Cd,t.setTexture2D(e||r,s)}function Tv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pd,s)}function wv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Id,s)}function Ev(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rd,s)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return uv;case 35666:return hv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return xv;case 36294:return yv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Cv(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){const t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){const t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){const t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){const t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nv(i,e){const t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){const t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function zv(i,e){i.uniform1uiv(this.addr,e)}function kv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql:a=Cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wv(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pd,r[a])}function Xv(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Id,r[a])}function qv(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Rv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}class $v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}}class Jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Kv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function Zv(i,e,t){const n=i.name,s=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),a=Vo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){oh(t,c===void 0?new $v(o,i,e):new Jv(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Kv(o),oh(t,d)),t=d}}}class wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Zv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qv=37297;let jv=0;function ex(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ch=new Ze;function tx(i){ot._getMatrix(ch,ot.workingColorSpace,i);const e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Da:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ex(i.getShaderSource(e),o)}else return r}function nx(i,e){const t=tx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ix={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Ga]:"ACESFilmic",[cc]:"AgX",[uc]:"Neutral",[lc]:"Custom"};function sx(i,e){const t=ix[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new I;function rx(){ot.getLuminanceCoefficients(ha);const i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function ox(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qs(i){return i!==""}function hh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(cx,hx)}const ux=new Map;function hx(i,e){let t=et[e];if(t===void 0){const n=ux.get(e);if(n!==void 0)t=et[n],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Yl(t)}const dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(dx,fx)}function fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const px={[er]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function mx(i){return px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gx={[Gi]:"ENVMAP_TYPE_CUBE",[As]:"ENVMAP_TYPE_CUBE",[Va]:"ENVMAP_TYPE_CUBE_UV"};function _x(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":gx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const vx={[As]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yx={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mx(t),c=_x(t),u=xx(t),d=bx(t),h=Sx(t),f=ax(t),g=ox(r),_=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?et.tonemapping_pars_fragment:"",t.toneMapping!==On?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,nx("linearToOutputTexel",t.outputColorSpace),rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Yl(a),a=hh(a,t),a=dh(a,t),o=Yl(o),o=hh(o,t),o=dh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=x+m+a,y=x+p+o,w=lh(s,s.VERTEX_SHADER,E),S=lh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(N){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(S)||"",H=L.trim(),$=k.trim(),V=U.trim();let ne=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,S);else{const re=uh(s,w,"vertex"),se=uh(s,S,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+re+`
`+se)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):($===""||V==="")&&(Y=!1);Y&&(N.diagnostics={runnable:ne,programLog:H,vertexShader:{log:$,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(S),v=new wa(s,_),T=lx(s,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,Qv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}let Tx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ex(e),t.set(e,n)),n}}class Ex{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}}function Ax(i){return i===Vi||i===Ia||i===La}function Cx(i,e,t,n,s,r){const a=new bc,o=new wx,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,C,N,L,k){const U=N.fog,H=L.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ne=e.get(v.envMap||$,V),Y=ne&&ne.mapping===Va?ne.image.height:null,re=f[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ue=se!==void 0?se.length:0;let Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let $e,Je,it,Z;if(re){const Et=Yn[re];$e=Et.vertexShader,Je=Et.fragmentShader}else{$e=v.vertexShader,Je=v.fragmentShader;const Et=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Et,pt),it=Et.id,Z=pt.id}const j=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,_e=!!v.map,Fe=!!v.matcap,Q=!!ne,ae=!!v.aoMap,oe=!!v.lightMap,ue=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,fe=!!v.displacementMap,ye=!!v.emissiveMap,ve=!!v.metalnessMap,We=!!v.roughnessMap,D=v.anisotropy>0,ut=v.clearcoat>0,tt=v.dispersion>0,R=v.retroreflectivity>0,b=v.iridescence>0,G=v.sheen>0,q=v.transmission>0,ee=D&&!!v.anisotropyMap,xe=ut&&!!v.clearcoatMap,be=ut&&!!v.clearcoatNormalMap,ie=ut&&!!v.clearcoatRoughnessMap,ce=b&&!!v.iridescenceMap,Se=b&&!!v.iridescenceThicknessMap,He=G&&!!v.sheenColorMap,Ee=G&&!!v.sheenRoughnessMap,Me=!!v.specularMap,Ge=!!v.specularColorMap,Xe=!!v.specularIntensityMap,Qe=q&&!!v.transmissionMap,z=q&&!!v.thicknessMap,Te=!!v.gradientMap,le=!!v.alphaMap,we=v.alphaTest>0,Ie=!!v.alphaHash,pe=!!v.extensions;let Ve=On;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const ze={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:$e,fragmentShader:Je,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_e,matcap:Fe,envMap:Q,envMapMode:Q&&ne.mapping,envMapCubeUVHeight:Y,aoMap:ae,lightMap:oe,bumpMap:ue,normalMap:te,displacementMap:fe,emissiveMap:ye,normalMapObjectSpace:te&&v.normalMapType===cp,normalMapTangentSpace:te&&v.normalMapType===Ol,packedNormalMap:te&&v.normalMapType===Ol&&Ax(v.normalMap.format),metalnessMap:ve,roughnessMap:We,anisotropy:D,anisotropyMap:ee,clearcoat:ut,clearcoatMap:xe,clearcoatNormalMap:be,clearcoatRoughnessMap:ie,dispersion:tt,retroreflection:R,iridescence:b,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:G,sheenColorMap:He,sheenRoughnessMap:Ee,specularMap:Me,specularColorMap:Ge,specularIntensityMap:Xe,transmission:q,transmissionMap:Qe,thicknessMap:z,gradientMap:Te,opaque:v.transparent===!1&&v.blending===tr&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:we,alphaHash:Ie,combine:v.combine,mapUv:_e&&g(v.map.channel),aoMapUv:ae&&g(v.aoMap.channel),lightMapUv:oe&&g(v.lightMap.channel),bumpMapUv:ue&&g(v.bumpMap.channel),normalMapUv:te&&g(v.normalMap.channel),displacementMapUv:fe&&g(v.displacementMap.channel),emissiveMapUv:ye&&g(v.emissiveMap.channel),metalnessMapUv:ve&&g(v.metalnessMap.channel),roughnessMapUv:We&&g(v.roughnessMap.channel),anisotropyMapUv:ee&&g(v.anisotropyMap.channel),clearcoatMapUv:xe&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(v.sheenRoughnessMap.channel),specularMapUv:Me&&g(v.specularMap.channel),specularColorMapUv:Ge&&g(v.specularColorMap.channel),specularIntensityMapUv:Xe&&g(v.specularIntensityMap.channel),transmissionMapUv:Qe&&g(v.transmissionMap.channel),thicknessMapUv:z&&g(v.thicknessMap.channel),alphaMapUv:le&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(te||D),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(_e||le),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:_e&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:ye&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(T,v),x(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function E(v){const T=f[v.type];let C;if(T){const N=Yn[T];C=Tr.clone(N.uniforms)}else C=v.uniforms;return C}function y(v,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new Mx(i,T,v,s),c.push(C),u.set(T,C)),C}function w(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:y,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:A}}function Rx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Px(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function l(h,f,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);const E=o(h,f,g,_,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(h,f,g,_,m,p){const x=o(h,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||Px),n.length>1&&n.sort(f||mh),s.length>1&&s.sort(f||mh)}function d(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Ix(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new gh,i.set(n,[a])):s>=r.length?(a=new gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ke};break;case"SpotLight":t={position:new I,direction:new I,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Nx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Dx=0;function Ux(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fx(i){const e=new Lx,t=Nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new ft,a=new ft;function o(c){let u=0,d=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,E=0,y=0,w=0,S=0,A=0,v=0,T=0,C=0;c.sort(Ux);for(let L=0,k=c.length;L<k;L++){const U=c[L],H=U.color,$=U.intensity,V=U.distance;let ne=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Vi?ne=U.shadow.map.texture:ne=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=H.r*$,d+=H.g*$,h+=H.b*$;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],$);C++}else if(U.isSunLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=ne;const Ue=re.getViewportCount();for(let Pe=0;Pe<Ue;Pe++)n.sunShadowMatrix[_+Pe]=re.getMatrix(Pe),n.sunShadowCascade[_+Pe]=re._cascadeData[Pe];_+=Ue,g++}n.sun[f]=Y,f++}else if(U.isDirectionalLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=U.shadow.matrix,w++}n.directional[m]=Y,m++}else if(U.isSpotLight){const Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(H).multiplyScalar($),Y.distance=V,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[x]=Y;const re=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,re.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[x]=re.matrix,U.castShadow){const se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,n.spotShadow[x]=se,n.spotShadowMap[x]=ne,A++}x++}else if(U.isRectAreaLight){const Y=e.get(U);Y.color.copy(H).multiplyScalar($),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Y,E++}else if(U.isPointLight){const Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const re=U.shadow,se=t.get(U);se.shadowIntensity=re.intensity,se.shadowBias=re.bias,se.shadowNormalBias=re.normalBias,se.shadowRadius=re.radius,se.shadowMapSize=re.mapSize,se.shadowCameraNear=re.camera.near,se.shadowCameraFar=re.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=Y,p++}else if(U.isHemisphereLight){const Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar($),Y.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[y]=Y,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==E||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==S||N.numSpotShadows!==A||N.numSpotMaps!==v||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=E,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=S,N.numSpotShadows=A,N.numSpotMaps=v,N.numLightProbes=C,n.version=Dx++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=0;const p=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){const y=c[x];if(y.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(y.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function _h(i){const e=new Fx(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Ox(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new _h(i),e.set(s,[o])):r>=a.length?(o=new _h(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`,kx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Hx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],vh=new ft,Xs=new I,Wo=new I;function Gx(i,e,t){let n=new Tc;const s=new de,r=new de,a=new Lt,o=new Wm,l=new Xm,c={},u=t.maxTextureSize,d={[fi]:pn,[pn]:fi,[sn]:sn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new dt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(S,A,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===kf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const T=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Zn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const k=p!==this.type;k&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=S.length;U<H;U++){const $=S[U],V=$.shadow;if(V===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ne=V.getFrameExtents();s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Js){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new hn(s.x,s.y,{format:Vi,type:mn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new xr(s.x,s.y,$n),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else $.isPointLight?(V.map=new Ad(s.x),V.map.depthTexture=new om(s.x,ei)):(V.map=new hn(s.x,s.y),V.map.depthTexture=new xr(s.x,s.y,ei)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=pi,this.type===er?(V.map.depthTexture.compareFunction=Y?vc:_c,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const re=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,v);for(let se=0;se<re;se++){const Ue=V.getCamera(se);if($.isPointLight){const Pe=V.camera,$e=V.matrix,Je=$.distance||Pe.far;Je!==Pe.far&&(Pe.far=Je,Pe.updateProjectionMatrix()),Xs.setFromMatrixPosition($.matrixWorld),Pe.position.copy(Xs),Wo.copy(Pe.position),Wo.add(kx[se]),Pe.up.copy(Hx[se]),Pe.lookAt(Wo),Pe.updateMatrixWorld(),$e.makeTranslation(-Xs.x,-Xs.y,-Xs.z),vh.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(vh,Pe.coordinateSystem,Pe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,se),i.clear();else{se===0&&(i.setRenderTarget(V.map),i.clear());const Pe=V.getViewport(se);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),L.viewport(a)}n=V.getFrustum(se),y(A,v,Ue,$,this.type)}V.isPointLightShadow!==!0&&this.type===Js&&x(V,v),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,C,N)};function x(S,A){const v=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Vi,type:mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,v,h,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,v,f,_,null)}function E(S,A,v,T){let C=null;const N=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=C.uuid,k=A.uuid;let U=c[L];U===void 0&&(U={},c[L]=U);let H=U[k];H===void 0&&(H=C.clone(),U[k]=H,A.addEventListener("dispose",w)),C=H}if(C.visible=A.visible,C.wireframe=A.wireframe,T===Js?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:d[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const L=i.properties.get(C);L.light=v}return C}function y(S,A,v,T,C){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);const k=e.update(S),U=S.material;if(Array.isArray(U)){const H=k.groups;for(let $=0,V=H.length;$<V;$++){const ne=H[$],Y=U[ne.materialIndex];if(Y&&Y.visible){const re=E(S,Y,T,C);S.onBeforeShadow(i,S,A,v,k,re,ne),i.renderBufferDirect(v,null,k,re,S,ne),S.onAfterShadow(i,S,A,v,k,re,ne)}}}else if(U.visible){const H=E(S,U,T,C);S.onBeforeShadow(i,S,A,v,k,H,null),i.renderBufferDirect(v,null,k,H,S,null),S.onAfterShadow(i,S,A,v,k,H,null)}}const L=S.children;for(let k=0,U=L.length;k<U;k++)y(L[k],A,v,T,C)}function w(S){S.target.removeEventListener("dispose",w);for(const v in c){const T=c[v],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Vx(i,e){function t(){let z=!1;const Te=new Lt;let le=null;const we=new Lt(0,0,0,0);return{setMask:function(Ie){le!==Ie&&!z&&(i.colorMask(Ie,Ie,Ie,Ie),le=Ie)},setLocked:function(Ie){z=Ie},setClear:function(Ie,pe,Ve,ze,Et){Et===!0&&(Ie*=ze,pe*=ze,Ve*=ze),Te.set(Ie,pe,Ve,ze),we.equals(Te)===!1&&(i.clearColor(Ie,pe,Ve,ze),we.copy(Te))},reset:function(){z=!1,le=null,we.set(-1,0,0,0)}}}function n(){let z=!1,Te=!1,le=null,we=null,Ie=null;return{setReversed:function(pe){if(Te!==pe){const Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Te=pe;const ze=Ie;Ie=null,this.setClear(ze)}},getReversed:function(){return Te},setTest:function(pe){pe?j(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(pe){le!==pe&&!z&&(i.depthMask(pe),le=pe)},setFunc:function(pe){if(Te&&(pe=yp[pe]),we!==pe){switch(pe){case jo:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=pe}},setLocked:function(pe){z=pe},setClear:function(pe){Ie!==pe&&(Ie=pe,Te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){z=!1,le=null,we=null,Ie=null,Te=!1}}}function s(){let z=!1,Te=null,le=null,we=null,Ie=null,pe=null,Ve=null,ze=null,Et=null;return{setTest:function(pt){z||(pt?j(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(pt){Te!==pt&&!z&&(i.stencilMask(pt),Te=pt)},setFunc:function(pt,Cn,Gn){(le!==pt||we!==Cn||Ie!==Gn)&&(i.stencilFunc(pt,Cn,Gn),le=pt,we=Cn,Ie=Gn)},setOp:function(pt,Cn,Gn){(pe!==pt||Ve!==Cn||ze!==Gn)&&(i.stencilOp(pt,Cn,Gn),pe=pt,Ve=Cn,ze=Gn)},setLocked:function(pt){z=pt},setClear:function(pt){Et!==pt&&(i.clearStencil(pt),Et=pt)},reset:function(){z=!1,Te=null,le=null,we=null,Ie=null,pe=null,Ve=null,ze=null,Et=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,E=null,y=null,w=null,S=null,A=null,v=new Ke(0,0,0),T=0,C=!1,N=null,L=null,k=null,U=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=ne>=2);let re=null,se={};const Ue=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),$e=new Lt().fromArray(Ue),Je=new Lt().fromArray(Pe);function it(z,Te,le,we){const Ie=new Uint8Array(4),pe=i.createTexture();i.bindTexture(z,pe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<le;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Te+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return pe}const Z={};Z[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(fr),ue(!1),te(uu),j(i.CULL_FACE),ae(Zn);function j(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function J(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function ge(z,Te){return h[z]!==Te?(i.bindFramebuffer(z,Te),h[z]=Te,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Te),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function me(z,Te){let le=g,we=!1;if(z){le=f.get(Te),le===void 0&&(le=[],f.set(Te,le));const Ie=z.textures;if(le.length!==Ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ve=Ie.length;pe<Ve;pe++)le[pe]=i.COLOR_ATTACHMENT0+pe;le.length=Ie.length,we=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,we=!0);we&&i.drawBuffers(le)}function _e(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const Fe={[vs]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};Fe[Wf]=i.MIN,Fe[Xf]=i.MAX;const Q={[qf]:i.ZERO,[Yf]:i.ONE,[$f]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(z,Te,le,we,Ie,pe,Ve,ze,Et,pt){if(z===Zn){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),z!==Hf){if(z!==p||pt!==C){if((x!==vs||w!==vs)&&(i.blendEquation(i.FUNC_ADD),x=vs,w=vs),pt)switch(z){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",z);break}else switch(z){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",z);break}E=null,y=null,S=null,A=null,v.set(0,0,0),T=0,p=z,C=pt}return}Ie=Ie||Te,pe=pe||le,Ve=Ve||we,(Te!==x||Ie!==w)&&(i.blendEquationSeparate(Fe[Te],Fe[Ie]),x=Te,w=Ie),(le!==E||we!==y||pe!==S||Ve!==A)&&(i.blendFuncSeparate(Q[le],Q[we],Q[pe],Q[Ve]),E=le,y=we,S=pe,A=Ve),(ze.equals(v)===!1||Et!==T)&&(i.blendColor(ze.r,ze.g,ze.b,Et),v.copy(ze),T=Et),p=z,C=!1}function oe(z,Te){z.side===sn?J(i.CULL_FACE):j(i.CULL_FACE);let le=z.side===pn;Te&&(le=!le),ue(le),z.blending===tr&&z.transparent===!1?ae(Zn):ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const we=z.stencilWrite;o.setTest(we),we&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){N!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),N=z)}function te(z){z!==Bf?(j(i.CULL_FACE),z!==L&&(z===uu?i.cullFace(i.BACK):z===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),L=z}function fe(z){z!==k&&(V&&i.lineWidth(z),k=z)}function ye(z,Te,le){z?(j(i.POLYGON_OFFSET_FILL),(U!==Te||H!==le)&&(U=Te,H=le,a.getReversed()&&(Te=-Te),i.polygonOffset(Te,le))):J(i.POLYGON_OFFSET_FILL)}function ve(z){z?j(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function We(z){z===void 0&&(z=i.TEXTURE0+$-1),re!==z&&(i.activeTexture(z),re=z)}function D(z,Te,le){le===void 0&&(re===null?le=i.TEXTURE0+$-1:le=re);let we=se[le];we===void 0&&(we={type:void 0,texture:void 0},se[le]=we),(we.type!==z||we.texture!==Te)&&(re!==le&&(i.activeTexture(le),re=le),i.bindTexture(z,Te||Z[z]),we.type=z,we.texture=Te)}function ut(){const z=se[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function b(){try{i.texSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function G(){try{i.texSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function xe(){try{i.texStorage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function be(){try{i.texStorage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function ie(){try{i.texImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function Se(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function He(z,Te){d[z]!==Te&&(i.pixelStorei(z,Te),d[z]=Te)}function Ee(z){$e.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$e.copy(z))}function Me(z){Je.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Je.copy(z))}function Ge(z,Te){let le=c.get(Te);le===void 0&&(le=new WeakMap,c.set(Te,le));let we=le.get(z);we===void 0&&(we=i.getUniformBlockIndex(Te,z.name),le.set(z,we))}function Xe(z,Te){const we=c.get(Te).get(z);l.get(Te)!==we&&(i.uniformBlockBinding(Te,we,z.__bindingPointIndex),l.set(Te,we))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,se={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,E=null,y=null,w=null,S=null,A=null,v=new Ke(0,0,0),T=0,C=!1,N=null,L=null,k=null,U=null,H=null,$e.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:J,bindFramebuffer:ge,drawBuffers:me,useProgram:_e,setBlending:ae,setMaterial:oe,setFlipSided:ue,setCullFace:te,setLineWidth:fe,setPolygonOffset:ye,setScissorTest:ve,activeTexture:We,bindTexture:D,unbindTexture:ut,compressedTexImage2D:tt,compressedTexImage3D:R,texImage2D:ie,texImage3D:ce,pixelStorei:He,getParameter:Se,updateUBOMapping:Ge,uniformBlockBinding:Xe,texStorage2D:xe,texStorage3D:be,texSubImage2D:b,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:ee,scissor:Ee,viewport:Me,reset:Qe}}function Wx(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return g?new OffscreenCanvas(R,b):vr("canvas")}function m(R,b,G){let q=1;const ee=tt(R);if((ee.width>G||ee.height>G)&&(q=G/Math.max(ee.width,ee.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const xe=Math.floor(q*ee.width),be=Math.floor(q*ee.height);h===void 0&&(h=_(xe,be));const ie=b?_(xe,be):h;return ie.width=xe,ie.height=be,ie.getContext("2d").drawImage(R,0,0,xe,be),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+xe+"x"+be+")."),ie}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function p(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,G,q,ee,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;q&&(be=e.get("EXT_texture_norm16"),be||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&be&&(ie=be.R16_EXT),G===i.SHORT&&be&&(ie=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),b===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&be&&(ie=be.RG16_EXT),G===i.SHORT&&be&&(ie=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&be&&(ie=be.RGB16_EXT),G===i.SHORT&&be&&(ie=be.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){const ce=xe?Da:ot.getTransfer(ee);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=ce===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&be&&(ie=be.RGBA16_EXT),G===i.SHORT&&be&&(ie=be.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function w(R,b){let G;return R?b===null||b===ei||b===gr?G=i.DEPTH24_STENCIL8:b===$n?G=i.DEPTH32F_STENCIL8:b===mr&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ei||b===gr?G=i.DEPTH_COMPONENT24:b===$n?G=i.DEPTH_COMPONENT32F:b===mr&&(G=i.DEPTH_COMPONENT16),G}function S(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=R.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function v(R){const b=R.target;b.removeEventListener("dispose",v),N(b)}function T(R){const b=n.get(R);if(b.__webglInit===void 0)return;const G=R.source,q=f.get(G);if(q){const ee=q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&C(R),Object.keys(q).length===0&&f.delete(G)}n.remove(R)}function C(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const G=R.source,q=f.get(G);delete q[b.__cacheKey],a.memory.textures--}function N(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let ee=0;ee<b.__webglFramebuffer[q].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[q][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let q=0,ee=G.length;q<ee;q++){const xe=n.get(G[q]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(R)}let L=0;function k(){L=0}function U(){return L}function H(R){L=R}function $(){const R=L;return R>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function V(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ne(R,b){const G=n.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const q=R.image;if(q===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Y(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function re(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function se(R,b){const G=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version){ge(G,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}const Ue={[pr]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},Pe={[Zt]:i.NEAREST,[op]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},$e={[hp]:i.NEVER,[gp]:i.ALWAYS,[dp]:i.LESS,[_c]:i.LEQUAL,[fp]:i.EQUAL,[vc]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function Je(R,b){if(b.type===$n&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===co||b.magFilter===Or||b.magFilter===Oi||b.minFilter===rn||b.minFilter===co||b.minFilter===Or||b.minFilter===Oi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Or&&b.minFilter!==Oi||b.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function it(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));const q=b.source;let ee=f.get(q);ee===void 0&&(ee={},f.set(q,ee));const xe=V(b);if(xe!==R.__cacheKey){ee[xe]===void 0&&(ee[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[xe].usedTimes++;const be=ee[R.__cacheKey];be!==void 0&&(ee[R.__cacheKey].usedTimes--,be.usedTimes===0&&C(b)),R.__cacheKey=xe,R.__webglTexture=ee[xe].texture}return G}function Z(R,b,G){return Math.floor(Math.floor(R/G)/b)}function j(R,b,G,q){const xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,q,b.data);else{xe.sort((He,Ee)=>He.start-Ee.start);let be=0;for(let He=1;He<xe.length;He++){const Ee=xe[be],Me=xe[He],Ge=Ee.start+Ee.count,Xe=Z(Me.start,b.width,4),Qe=Z(Ee.start,b.width,4);Me.start<=Ge+1&&Xe===Qe&&Z(Me.start+Me.count-1,b.width,4)===Xe?Ee.count=Math.max(Ee.count,Me.start+Me.count-Ee.start):(++be,xe[be]=Me)}xe.length=be+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let He=0,Ee=xe.length;He<Ee;He++){const Me=xe[He],Ge=Math.floor(Me.start/4),Xe=Math.ceil(Me.count/4),Qe=Ge%b.width,z=Math.floor(Ge/b.width),Te=Xe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Qe,z,Te,le,G,q,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function J(R,b,G){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const ee=it(R,b),xe=b.source;t.bindTexture(q,R.__webglTexture,i.TEXTURE0+G);const be=n.get(xe);if(xe.version!==be.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const le=ot.getPrimaries(ot.workingColorSpace),we=b.colorSpace===Ai?null:ot.getPrimaries(b.colorSpace),Ie=b.colorSpace===Ai||le===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ce=m(b.image,!1,s.maxTextureSize);ce=ut(b,ce);const Se=r.convert(b.format,b.colorSpace),He=r.convert(b.type);let Ee=y(b.internalFormat,Se,He,b.normalized,b.colorSpace,b.isVideoTexture);Je(q,b);let Me;const Ge=b.mipmaps,Xe=b.isVideoTexture!==!0,Qe=be.__version===void 0||ee===!0,z=xe.dataReady,Te=S(b,ce);if(b.isDepthTexture)Ee=w(b.format===Bi,b.type),Qe&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,Ee,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Se,He,null));else if(b.isDataTexture)if(Ge.length>0){Xe&&Qe&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ge[0].width,Ge[0].height);for(let le=0,we=Ge.length;le<we;le++)Me=Ge[le],Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Se,He,Me.data);b.generateMipmaps=!1}else Xe?(Qe&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,ce.width,ce.height),z&&j(b,ce,Se,He)):t.texImage2D(i.TEXTURE_2D,0,Ee,ce.width,ce.height,0,Se,He,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,Ge[0].width,Ge[0].height,ce.depth);for(let le=0,we=Ge.length;le<we;le++)if(Me=Ge[le],b.format!==Dn)if(Se!==null)if(Xe){if(z)if(b.layerUpdates.size>0){const Ie=Zu(Me.width,Me.height,b.format,b.type);for(const pe of b.layerUpdates){const Ve=Me.data.subarray(pe*Ie/Me.data.BYTES_PER_ELEMENT,(pe+1)*Ie/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,pe,Me.width,Me.height,1,Se,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ce.depth,Se,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ee,Me.width,Me.height,ce.depth,0,Me.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,ce.depth,Se,He,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ee,Me.width,Me.height,ce.depth,0,Se,He,Me.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Xe&&Qe&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ge[0].width,Ge[0].height);for(let le=0,we=Ge.length;le<we;le++)Me=Ge[le],b.format!==Dn?Se!==null?Xe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Me.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,He,Me.data):t.texImage2D(i.TEXTURE_2D,le,Ee,Me.width,Me.height,0,Se,He,Me.data)}else if(b.isDataArrayTexture)if(Xe){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,ce.width,ce.height,ce.depth),z)if(b.layerUpdates.size>0){const le=Zu(ce.width,ce.height,b.format,b.type);for(const we of b.layerUpdates){const Ie=ce.data.subarray(we*le/ce.data.BYTES_PER_ELEMENT,(we+1)*le/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,ce.width,ce.height,1,Se,He,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isData3DTexture)Xe?(Qe&&t.texStorage3D(i.TEXTURE_3D,Te,Ee,ce.width,ce.height,ce.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ce.width,ce.height,ce.depth,0,Se,He,ce.data);else if(b.isFramebufferTexture){if(Qe)if(Xe)t.texStorage2D(i.TEXTURE_2D,Te,Ee,ce.width,ce.height);else{let le=ce.width,we=ce.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Ee,le,we,0,Se,He,null),le>>=1,we>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ce.parentNode!==le){le.appendChild(ce),d.add(b),le.onpaint=we=>{const Ie=we.changedElements;for(const pe of d)Ie.includes(pe.image)&&(pe.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{const Ie=i.RGBA,pe=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,pe,Ve,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Xe&&Qe){const le=tt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ee,le.width,le.height)}for(let le=0,we=Ge.length;le<we;le++)Me=Ge[le],Xe?z&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,He,Me):t.texImage2D(i.TEXTURE_2D,le,Ee,Se,He,Me);b.generateMipmaps=!1}else if(Xe){if(Qe){const le=tt(ce);t.texStorage2D(i.TEXTURE_2D,Te,Ee,le.width,le.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Se,He,ce);p(b)&&x(q),be.__version=xe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ge(R,b,G){if(b.image.length!==6)return;const q=it(R,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const xe=n.get(ee);if(ee.version!==xe.__version||q===!0){t.activeTexture(i.TEXTURE0+G);const be=ot.getPrimaries(ot.workingColorSpace),ie=b.colorSpace===Ai?null:ot.getPrimaries(b.colorSpace),ce=b.colorSpace===Ai||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,He=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let pe=0;pe<6;pe++)!Se&&!He?Ee[pe]=m(b.image[pe],!0,s.maxCubemapSize):Ee[pe]=He?b.image[pe].image:b.image[pe],Ee[pe]=ut(b,Ee[pe]);const Me=Ee[0],Ge=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),Qe=y(b.internalFormat,Ge,Xe,b.normalized,b.colorSpace),z=b.isVideoTexture!==!0,Te=xe.__version===void 0||q===!0,le=ee.dataReady;let we=S(b,Me);Je(i.TEXTURE_CUBE_MAP,b);let Ie;if(Se){z&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Qe,Me.width,Me.height);for(let pe=0;pe<6;pe++){Ie=Ee[pe].mipmaps;for(let Ve=0;Ve<Ie.length;Ve++){const ze=Ie[Ve];b.format!==Dn?Ge!==null?z?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ge,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,Qe,ze.width,ze.height,0,ze.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,0,0,ze.width,ze.height,Ge,Xe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve,Qe,ze.width,ze.height,0,Ge,Xe,ze.data)}}}else{if(Ie=b.mipmaps,z&&Te){Ie.length>0&&we++;const pe=tt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Qe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(He){z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ee[pe].width,Ee[pe].height,Ge,Xe,Ee[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,Ee[pe].width,Ee[pe].height,0,Ge,Xe,Ee[pe].data);for(let Ve=0;Ve<Ie.length;Ve++){const Et=Ie[Ve].image[pe].image;z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,Et.width,Et.height,Ge,Xe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,Qe,Et.width,Et.height,0,Ge,Xe,Et.data)}}else{z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ge,Xe,Ee[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Qe,Ge,Xe,Ee[pe]);for(let Ve=0;Ve<Ie.length;Ve++){const ze=Ie[Ve];z?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,0,0,Ge,Xe,ze.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ve+1,Qe,Ge,Xe,ze.image[pe])}}}p(b)&&x(i.TEXTURE_CUBE_MAP),xe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,G,q,ee,xe){const be=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),ce=y(G.internalFormat,be,ie,G.normalized,G.colorSpace),Se=n.get(b),He=n.get(G);if(He.__renderTarget=b,!Se.__hasExternalTextures){const Ee=Math.max(1,b.width>>xe),Me=Math.max(1,b.height>>xe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,xe,ce,Ee,Me,b.depth,0,be,ie,null):t.texImage2D(ee,xe,ce,Ee,Me,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ee,He.__webglTexture,0,ve(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ee,He.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const q=b.depthTexture,ee=q&&q.isDepthTexture?q.type:null,xe=w(b.stencilBuffer,ee),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;We(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),xe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{const q=b.textures;for(let ee=0;ee<q.length;ee++){const xe=q[ee],be=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),ce=y(xe.internalFormat,be,ie,xe.normalized,xe.colorSpace);We(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),ce,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(R,b,G){const q=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b.depthTexture);const Se=r.convert(b.depthTexture.format),He=r.convert(b.depthTexture.type);let Ee;b.depthTexture.format===pi?Ee=i.DEPTH_COMPONENT24:b.depthTexture.format===Bi&&(Ee=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ee,b.width,b.height,0,Se,He,null)}}else ne(b.depthTexture,0);const xe=ee.__webglTexture,be=ve(b),ie=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=b.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===pi)We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,xe,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,xe,0);else if(b.depthTexture.format===Bi)We(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,xe,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(R){const b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",ee)};q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)Fe(b.__webglFramebuffer[q],R,q);else{const q=R.texture.mipmaps;q&&q.length>0?Fe(b.__webglFramebuffer[0],R,0):Fe(b.__webglFramebuffer,R,0)}else if(G){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),_e(b.__webglDepthbuffer[q],R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_e(b.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,xe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,b,G){const q=n.get(R);b!==void 0&&me(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Q(R)}function oe(R){const b=R.texture,G=n.get(R),q=n.get(b);R.addEventListener("dispose",v);const ee=R.textures,xe=R.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let ce=0;ce<b.mipmaps.length;ce++)G.__webglFramebuffer[ie][ce]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,ce=ee.length;ie<ce;ie++){const Se=n.get(ee[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&We(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<ee.length;ie++){const ce=ee[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const Se=r.convert(ce.format,ce.colorSpace),He=r.convert(ce.type),Ee=y(ce.internalFormat,Se,He,ce.normalized,ce.colorSpace,R.isXRRenderTarget===!0),Me=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)me(G.__webglFramebuffer[ie][ce],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else me(G.__webglFramebuffer[ie],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(b)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ie=0,ce=ee.length;ie<ce;ie++){const Se=ee[ie],He=n.get(Se);let Ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,He.__webglTexture),Je(Ee,Se),me(G.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+ie,Ee,0),p(Se)&&x(Ee)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Je(ie,b),b.mipmaps&&b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)me(G.__webglFramebuffer[ce],R,b,i.COLOR_ATTACHMENT0,ie,ce);else me(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ie,0);p(b)&&x(ie),t.unbindTexture()}R.depthBuffer&&Q(R)}function ue(R){const b=R.textures;for(let G=0,q=b.length;G<q;G++){const ee=b[G];if(p(ee)){const xe=E(R),be=n.get(ee).__webglTexture;t.bindTexture(xe,be),x(xe),t.unbindTexture()}}}const te=[],fe=[];function ye(R){if(R.samples>0){if(We(R)===!1){const b=R.textures,G=R.width,q=R.height;let ee=i.COLOR_BUFFER_BIT;const xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),ie=b.length>1;if(ie)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const ce=R.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const He=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,ee,i.NEAREST),l===!0&&(te.length=0,fe.length=0,te.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(te.push(xe),fe.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const He=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function We(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function D(R){const b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function ut(R,b){const G=R.colorSpace,q=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Na&&G!==Ai&&(ot.getTransfer(G)===gt?(q!==Dn||ee!==vn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",G)),b}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=k,this.getTextureUnits=U,this.setTextureUnits=H,this.setTexture2D=ne,this.setTexture2DArray=Y,this.setTexture3D=re,this.setTextureCube=se,this.rebindTextures=ae,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=me,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Xx(i,e){function t(n,s=Ai){let r;const a=ot.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===ed)return i.RGB;if(n===Dn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===td)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===ba||n===Sa||n===Ma||n===Ta)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===dl||n===fl||n===pl||n===ml||n===Ia||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===dl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===vl||n===xl||n===yl||n===bl||n===Sl||n===Ml||n===Tl||n===wl||n===El||n===Al||n===Cl||n===Rl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===La||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`;class $x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new hd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new $x,p={},x=t.getContextAttributes();let E=null,y=null;const w=[],S=[],A=new de;let v=null,T=null;const C=new un;C.viewport=new Lt;const N=new un;N.viewport=new Lt;const L=[C,N],k=new t0;let U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=w[Z];return j===void 0&&(j=new _o,w[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=w[Z];return j===void 0&&(j=new _o,w[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=w[Z];return j===void 0&&(j=new _o,w[Z]=j),j.getHandSpace()};function $(Z){const j=S.indexOf(Z.inputSource);if(j===-1)return;const J=w[j];J!==void 0&&(J.update(Z.inputSource,Z.frame,c||a),J.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ne);for(let Z=0;Z<w.length;Z++){const j=S[Z];j!==null&&(S[Z]=null,w[Z].disconnect(j))}U=null,H=null,m.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,y=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),T!==null){const Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ge=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?Bi:pi,ge=x.stencil?gr:ei);const _e={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new hn(h.textureWidth,h.textureHeight,{format:Dn,type:vn,depthTexture:new xr(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Z){for(let j=0;j<Z.removed.length;j++){const J=Z.removed[j],ge=S.indexOf(J);ge>=0&&(S[ge]=null,w[ge].disconnect(J))}for(let j=0;j<Z.added.length;j++){const J=Z.added[j];let ge=S.indexOf(J);if(ge===-1){for(let _e=0;_e<w.length;_e++)if(_e>=S.length){S.push(J),ge=_e;break}else if(S[_e]===null){S[_e]=J,ge=_e;break}if(ge===-1)break}const me=w[ge];me&&me.connect(J)}}const Y=new I,re=new I;function se(Z,j,J){Y.setFromMatrixPosition(j.matrixWorld),re.setFromMatrixPosition(J.matrixWorld);const ge=Y.distanceTo(re),me=j.projectionMatrix.elements,_e=J.projectionMatrix.elements,Fe=me[14]/(me[10]-1),Q=me[14]/(me[10]+1),ae=(me[9]+1)/me[5],oe=(me[9]-1)/me[5],ue=(me[8]-1)/me[0],te=(_e[8]+1)/_e[0],fe=Fe*ue,ye=Fe*te,ve=ge/(-ue+te),We=ve*-ue;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(We),Z.translateZ(ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),me[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const D=Fe+ve,ut=Q+ve,tt=fe-We,R=ye+(ge-We),b=ae*Q/ut*D,G=oe*Q/ut*D;Z.projectionMatrix.makePerspective(tt,R,b,G,D,ut),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ue(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,J=Z.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(J=m.depthFar)),k.near=N.near=C.near=j,k.far=N.far=C.far=J,(U!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),U=k.near,H=k.far),k.layers.mask=Z.layers.mask|6,C.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;const ge=Z.parent,me=k.cameras;Ue(k,ge);for(let _e=0;_e<me.length;_e++)Ue(me[_e],ge);me.length===2?se(k,C,N):k.projectionMatrix.copy(C.projectionMatrix),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),Pe(Z,k,ge)};function Pe(Z,j,J){J===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(J.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let $e=null;function Je(Z,j){if(u=j.getViewerPose(c||a),g=j,u!==null){const J=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ge=!1;J.length!==k.cameras.length&&(k.cameras.length=0,ge=!0);for(let Q=0;Q<J.length;Q++){const ae=J[Q];let oe=null;if(f!==null)oe=f.getViewport(ae);else{const te=d.getViewSubImage(h,ae);oe=te.viewport,Q===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ue=L[Q];ue===void 0&&(ue=new un,ue.layers.enable(Q),ue.viewport=new Lt,L[Q]=ue),ue.matrix.fromArray(ae.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ae.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(oe.x,oe.y,oe.width,oe.height),Q===0&&(k.matrix.copy(ue.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ge===!0&&k.cameras.push(ue)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Q=d.getDepthInformation(J[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Q=0;Q<J.length;Q++){const ae=J[Q].camera;if(ae){let oe=p[ae];oe||(oe=new hd,p[ae]=oe);const ue=d.getCameraImage(ae);oe.sourceTexture=ue}}}}for(let J=0;J<w.length;J++){const ge=S[J],me=w[J];ge!==null&&me!==void 0&&me.update(ge,j,c||a)}$e&&$e(Z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const it=new wd;it.setAnimationLoop(Je),this.setAnimationLoop=function(Z){$e=Z},this.dispose=function(){}}}const Kx=new ft,Ld=new Ze;Ld.set(-1,0,0,0,1,0,0,0,1);function Zx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),E=x.envMap,y=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ld),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const S=w.program;n.uniformBlockBinding(y,S)}function c(y,w){let S=s[y.id];S===void 0&&(m(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",x));const A=w.program;n.updateUBOMapping(y,A);const v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function u(y){const w=d();y.__bindingPointIndex=w;const S=i.createBuffer(),A=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const w=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,T=S.length;v<T;v++){const C=S[v];if(Array.isArray(C))for(let N=0,L=C.length;N<L;N++)f(C[N],v,N,A);else f(C,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,S,A){if(_(y,w,S,A)===!0){const v=y.__offset,T=y.value;if(Array.isArray(T)){let C=0;for(let N=0;N<T.length;N++){const L=T[N],k=p(L);g(L,y.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,w,S){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,S)}function _(y,w,S,A){const v=y.value,T=w+"_"+S;if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:ArrayBuffer.isView(v)?A[T]=v.slice():A[T]=v.clone(),!0;{const C=A[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(y){const w=y.uniforms;let S=0;const A=16;for(let T=0,C=w.length;T<C;T++){const N=Array.isArray(w[T])?w[T]:[w[T]];for(let L=0,k=N.length;L<k;L++){const U=N[L],H=Array.isArray(U.value)?U.value:[U.value];for(let $=0,V=H.length;$<V;$++){const ne=H[$],Y=p(ne),re=S%A,se=re%Y.boundary,Ue=re+se;S+=se,Ue!==0&&A-Ue<Y.storage&&(S+=A-Ue),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=Y.storage}}}const v=S%A;return v>0&&(S+=A-v),y.__size=S,y.__cache={},this}function p(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),w}function x(y){const w=y.target;w.removeEventListener("dispose",x);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function E(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}const jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function ey(){return Xn===null&&(Xn=new sm(jx,16,16,Vi,mn),Xn.name="DFG_LUT",Xn.minFilter=rn,Xn.magFilter=rn,Xn.wrapS=Nn,Xn.wrapT=Nn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class Nd{constructor(e={}){const{canvas:t=vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,m=new Set([gc,mc,pc]),p=new Set([vn,ei,mr,gr,dc,fc]),x=new Uint32Array(4),E=new Int32Array(4),y=new I;let w=null,S=null;const A=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,L=null,k=null,U=null,H=null;this._outputColorSpace=$t;let $=0,V=0,ne=null,Y=-1,re=null;const se=new Lt,Ue=new Lt;let Pe=null;const $e=new Ke(0);let Je=0,it=t.width,Z=t.height,j=1,J=null,ge=null;const me=new Lt(0,0,it,Z),_e=new Lt(0,0,it,Z);let Fe=!1;const Q=new Tc;let ae=!1,oe=!1;const ue=new ft,te=new I,fe=new Lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function We(){return ne===null?j:1}let D=n;function ut(M,B){return t.getContext(M,B)}let tt,R,b,G,q,ee,xe,be,ie,ce,Se,He,Ee,Me,Ge,Xe,Qe,z,Te,le,we,Ie,pe;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Cn,!1),D===null){const B="webgl2";if(D=ut(B,M),D===null)throw ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),lt("WebGLRenderer: "+M.message),M}function Ve(){tt=new ev(D),tt.init(),we=new Xx(D,tt),R=new W_(D,tt,e,we),b=new Vx(D,tt),R.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),k=D.createFramebuffer(),U=D.createFramebuffer(),H=D.createFramebuffer(),G=new iv(D),q=new Rx,ee=new Wx(D,tt,b,q,R,we,G),xe=new j_(C),be=new r0(D),Ie=new G_(D,be),ie=new tv(D,be,G,Ie),ce=new rv(D,ie,be,Ie,G),z=new sv(D,R,ee),Ge=new X_(q),Se=new Cx(C,xe,tt,R,Ie,Ge),He=new Zx(C,q),Ee=new Ix,Me=new Ox(tt),Qe=new H_(C,xe,b,ce,g,l),Xe=new Gx(C,ce,R),pe=new Qx(D,G,R,b),Te=new V_(D,tt,G),le=new nv(D,tt,G),G.programs=Se.programs,C.capabilities=R,C.extensions=tt,C.properties=q,C.renderLists=Ee,C.shadowMap=Xe,C.state=b,C.info=G}_!==vn&&(T=new ov(_,t.width,t.height,o,s,r));const ze=new Jx(C,D);this.xr=ze,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const M=tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize(it,Z,!1))},this.getSize=function(M){return M.set(it,Z)},this.setSize=function(M,B,K=!0){if(ze.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}it=M,Z=B,t.width=Math.floor(M*j),t.height=Math.floor(B*j),K===!0&&(t.style.width=M+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(it*j,Z*j).floor()},this.setDrawingBufferSize=function(M,B,K){it=M,Z=B,j=K,t.width=Math.floor(M*K),t.height=Math.floor(B*K),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(_===vn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(se)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,B,K,W){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,B,K,W),b.viewport(se.copy(me).multiplyScalar(j).round())},this.getScissor=function(M){return M.copy(_e)},this.setScissor=function(M,B,K,W){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,B,K,W),b.scissor(Ue.copy(_e).multiplyScalar(j).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(M){b.setScissorTest(Fe=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){ge=M},this.getClearColor=function(M){return M.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,K=!0){let W=0;if(M){let X=!1;if(ne!==null){const Re=ne.texture.format;X=m.has(Re)}if(X){const Re=ne.texture.type,Ne=p.has(Re),Ce=Qe.getClearColor(),Oe=Qe.getClearAlpha(),ke=Ce.r,je=Ce.g,st=Ce.b;Ne?(x[0]=ke,x[1]=je,x[2]=st,x[3]=Oe,D.clearBufferuiv(D.COLOR,0,x)):(E[0]=ke,E[1]=je,E[2]=st,E[3]=Oe,D.clearBufferiv(D.COLOR,0,E))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),Qe.dispose(),Ee.dispose(),Me.dispose(),q.dispose(),xe.dispose(),ce.dispose(),Ie.dispose(),pe.dispose(),Se.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Qc),ze.removeEventListener("sessionend",jc),Pi.stop()};function Et(M){M.preventDefault(),Ua("WebGLRenderer: Context Lost."),N=!0}function pt(){Ua("WebGLRenderer: Context Restored."),N=!1;const M=G.autoReset,B=Xe.enabled,K=Xe.autoUpdate,W=Xe.needsUpdate,X=Xe.type;Ve(),G.autoReset=M,Xe.enabled=B,Xe.autoUpdate=K,Xe.needsUpdate=W,Xe.type=X}function Cn(M){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Gn(M){const B=M.target;B.removeEventListener("dispose",Gn),of(B)}function of(M){lf(M),q.remove(M)}function lf(M){const B=q.get(M).programs;B!==void 0&&(B.forEach(function(K){Se.releaseProgram(K)}),M.isShaderMaterial&&Se.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,K,W,X,Re){B===null&&(B=ye);const Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=hf(M,B,K,W,X);b.setMaterial(W,Ne);let Oe=K.index,ke=1;if(W.wireframe===!0){if(Oe=ie.getWireframeAttribute(K),Oe===void 0)return;ke=2}const je=K.drawRange,st=K.attributes.position;let Be=je.start*ke,mt=(je.start+je.count)*ke;Re!==null&&(Be=Math.max(Be,Re.start*ke),mt=Math.min(mt,(Re.start+Re.count)*ke)),Oe!==null?(Be=Math.max(Be,0),mt=Math.min(mt,Oe.count)):st!=null&&(Be=Math.max(Be,0),mt=Math.min(mt,st.count));const Bt=mt-Be;if(Bt<0||Bt===1/0)return;Ie.setup(X,W,Ce,K,Oe);let Ct,Tt=Te;if(Oe!==null&&(Ct=be.get(Oe),Tt=le,Tt.setIndex(Ct)),X.isMesh)W.wireframe===!0?(b.setLineWidth(W.wireframeLinewidth*We()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(X.isLine){let en=W.linewidth;en===void 0&&(en=1),b.setLineWidth(en*We()),X.isLineSegments?Tt.setMode(D.LINES):X.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else X.isPoints?Tt.setMode(D.POINTS):X.isSprite&&Tt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const en=X._multiDrawStarts,Le=X._multiDrawCounts,on=X._multiDrawCount,ht=Oe?be.get(Oe).bytesPerElement:1,yn=q.get(W).currentProgram.getUniforms();for(let Vn=0;Vn<on;Vn++)yn.setValue(D,"_gl_DrawID",Vn),Tt.render(en[Vn]/ht,Le[Vn])}else if(X.isInstancedMesh)Tt.renderInstances(Be,Bt,X.count);else if(K.isInstancedBufferGeometry){const en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Le=Math.min(K.instanceCount,en);Tt.renderInstances(Be,Bt,Le)}else Tt.render(Be,Bt)};function Zc(M,B,K,W){L!==null&&M.isNodeMaterial&&L.setObject(W,M),ae===!0&&Ge.setState(M,K,!1),M.transparent===!0&&M.side===sn&&M.forceSinglePass===!1?(M.side=pn,M.needsUpdate=!0,Ur(M,B,W),M.side=fi,M.needsUpdate=!0,Ur(M,B,W),M.side=sn):Ur(M,B,W)}this.compile=function(M,B,K=null){K===null&&(K=M),L!==null&&L.renderStart(M,B,K),S=Me.get(K),S.init(B),v.push(S),K.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==K&&M.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),oe=this.localClippingEnabled,ae=Ge.init(this.clippingPlanes,oe),ae===!0&&Ge.setGlobalState(this.clippingPlanes,B),L!==null&&Xe.render(S.state.shadowsArray,K,B);const W=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Re=X.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){const Ce=Re[Ne];Zc(Ce,K,B,X),W.add(Ce)}else Zc(Re,K,B,X),W.add(Re)}),S=v.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(M,B,K=null){const W=this.compile(M,B,K);return new Promise(X=>{function Re(){if(W.forEach(function(Ne){const Oe=q.get(Ne).currentProgram;(Oe===void 0||Oe.isReady())&&W.delete(Ne)}),W.size===0){X(M);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let ro=null;function cf(M){ro&&ro(M)}function Qc(){Pi.stop()}function jc(){Pi.start()}const Pi=new wd;Pi.setAnimationLoop(cf),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(M){ro=M,ze.setAnimationLoop(M),M===null?Pi.stop():Pi.start()},ze.addEventListener("sessionstart",Qc),ze.addEventListener("sessionend",jc),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(M,B);const K=ze.enabled===!0&&ze.isPresenting===!0,W=T!==null&&(ne===null||K)&&T.begin(C,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(B),B=ze.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,B,ne),S=Me.get(M,v.length),S.init(B),S.state.textureUnits=ee.getTextureUnits(),v.push(S),ue.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Q.setFromProjectionMatrix(ue,Jn,B.reversedDepth),oe=this.localClippingEnabled,ae=Ge.init(this.clippingPlanes,oe),w=Ee.get(M,A.length),w.init(),A.push(w),ze.enabled===!0&&ze.isPresenting===!0){const Ne=C.xr.getDepthSensingMesh();Ne!==null&&ao(Ne,B,-1/0,C.sortObjects)}ao(M,B,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(J,ge),ve=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ve&&Qe.addToRenderList(w,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ge.beginShadows();const X=S.state.shadowsArray;if(Xe.render(X,M,B),ae===!0&&Ge.endShadows(),(W&&T.hasRenderPass())===!1){const Ne=w.opaque,Ce=w.transmissive;if(S.setupLights(),B.isArrayCamera){const Oe=B.cameras;if(Ce.length>0)for(let ke=0,je=Oe.length;ke<je;ke++){const st=Oe[ke];tu(Ne,Ce,M,st)}ve&&Qe.render(M);for(let ke=0,je=Oe.length;ke<je;ke++){const st=Oe[ke];eu(w,M,st,st.viewport)}}else Ce.length>0&&tu(Ne,Ce,M,B),ve&&Qe.render(M),eu(w,M,B)}ne!==null&&V===0&&(ee.updateMultisampleRenderTarget(ne),ee.updateRenderTargetMipmap(ne)),W&&T.end(C),M.isScene===!0&&M.onAfterRender(C,M,B),Ie.resetDefaultState(),Y=-1,re=null,v.pop(),v.length>0?(S=v[v.length-1],ee.setTextureUnits(S.state.textureUnits),ae===!0&&Ge.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,L!==null&&L.renderEnd()};function ao(M,B,K,W){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLightProbeGrid)S.pushLightProbeGrid(M);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(Q)){W&&fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ue);const Ne=ce.update(M),Ce=M.material;Ce.visible&&w.push(M,Ne,Ce,K,fe.z,null,B)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(Q))){const Ne=ce.update(M),Ce=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),fe.copy(M.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),fe.copy(Ne.boundingSphere.center)),fe.applyMatrix4(M.matrixWorld).applyMatrix4(ue)),Array.isArray(Ce)){const Oe=Ne.groups;for(let ke=0,je=Oe.length;ke<je;ke++){const st=Oe[ke],Be=Ce[st.materialIndex];Be&&Be.visible&&w.push(M,Ne,Be,K,fe.z,st,B)}}else Ce.visible&&w.push(M,Ne,Ce,K,fe.z,null,B)}}const Re=M.children;for(let Ne=0,Ce=Re.length;Ne<Ce;Ne++)ao(Re[Ne],B,K,W)}function eu(M,B,K,W){const{opaque:X,transmissive:Re,transparent:Ne}=M;S.setupLightsView(K),ae===!0&&Ge.setGlobalState(C.clippingPlanes,K),W&&b.viewport(se.copy(W)),X.length>0&&Dr(X,B,K),Re.length>0&&Dr(Re,B,K),Ne.length>0&&Dr(Ne,B,K),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function tu(M,B,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){const Be=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:Be?mn:vn,minFilter:Oi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Re=S.state.transmissionRenderTarget[W.id],Ne=W.viewport||se;Re.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);const Ce=C.getRenderTarget(),Oe=C.getActiveCubeFace(),ke=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor($e),Je=C.getClearAlpha(),Je<1&&C.setClearColor(16777215,.5),C.clear(),ve&&Qe.render(K);const je=C.toneMapping;C.toneMapping=On;const st=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ae===!0&&Ge.setGlobalState(C.clippingPlanes,W),Dr(M,K,W),ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let mt=0,Bt=B.length;mt<Bt;mt++){const Ct=B[mt],{object:Tt,geometry:en,material:Le,group:on}=Ct;if(Le.side===sn&&Tt.layers.test(W.layers)){const ht=Le.side;Le.side=pn,Le.needsUpdate=!0,nu(Tt,K,W,en,Le,on),Le.side=ht,Le.needsUpdate=!0,Be=!0}}Be===!0&&(ee.updateMultisampleRenderTarget(Re),ee.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ce,Oe,ke),C.setClearColor($e,Je),st!==void 0&&(W.viewport=st),C.toneMapping=je}function Dr(M,B,K){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Re=M.length;X<Re;X++){const Ne=M[X],{object:Ce,geometry:Oe,group:ke}=Ne;let je=Ne.material;je.allowOverride===!0&&W!==null&&(je=W),Ce.layers.test(K.layers)&&nu(Ce,B,K,Oe,je,ke)}}function nu(M,B,K,W,X,Re){L!==null&&X.isNodeMaterial&&L.setObject(M,X),M.onBeforeRender(C,B,K,W,X,Re),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(C,B,K,W,M,Re),X.transparent===!0&&X.side===sn&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,C.renderBufferDirect(K,B,W,X,M,Re),X.side=fi,X.needsUpdate=!0,C.renderBufferDirect(K,B,W,X,M,Re),X.side=sn):C.renderBufferDirect(K,B,W,X,M,Re),M.onAfterRender(C,B,K,W,X,Re)}function Ur(M,B,K){B.isScene!==!0&&(B=ye);const W=q.get(M),X=S.state.lights,Re=S.state.shadowsArray,Ne=X.state.version,Ce=Se.getParameters(M,X.state,Re,B,K,S.state.lightProbeGridArray),Oe=Se.getProgramCacheKey(Ce);let ke=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const je=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=xe.get(M.envMap||W.environment,je),W.envMapRotation=W.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",Gn),ke=new Map,W.programs=ke);let st=ke.get(Oe);if(st!==void 0){if(W.currentProgram===st&&W.lightsStateVersion===Ne)return su(M,Ce),st}else Ce.uniforms=Se.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,K,Ce),M.onBeforeCompile(Ce,C),st=Se.acquireProgram(Ce,Oe),ke.set(Oe,st),W.uniforms=Ce.uniforms;const Be=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),su(M,Ce),W.needsLights=ff(M),W.lightsStateVersion=Ne,W.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=st,W.uniformsList=null,st}function iu(M){if(M.uniformsList===null){const B=M.currentProgram.getUniforms();M.uniformsList=wa.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function su(M,B){const K=q.get(M);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function uf(M,B){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;y.setFromMatrixPosition(B.matrixWorld);for(let K=0,W=M.length;K<W;K++){const X=M[K];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function hf(M,B,K,W,X){B.isScene!==!0&&(B=ye),ee.resetTextureUnits();const Re=B.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Ce=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ot.workingColorSpace,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ke=xe.get(W.envMap||Ne,Oe),je=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,st=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Bt=!!K.morphAttributes.color;let Ct=On;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ct=C.toneMapping);const Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=Tt!==void 0?Tt.length:0,Le=q.get(W),on=S.state.lights;if(ae===!0&&(oe===!0||M!==re)){const At=M===re&&W.id===Y;Ge.setState(W,M,At)}let ht=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==on.state.version||Le.outputColorSpace!==Ce||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==ke||W.fog===!0&&Le.fog!==Re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Ge.numPlanes||Le.numIntersection!==Ge.numIntersection)||Le.vertexAlphas!==je||Le.vertexTangents!==st||Le.morphTargets!==Be||Le.morphNormals!==mt||Le.morphColors!==Bt||Le.toneMapping!==Ct||Le.morphTargetsCount!==en||!!Le.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Le.__version=W.version);let yn=Le.currentProgram;ht===!0&&(yn=Ur(W,B,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,yn,Le));let Vn=!1,gi=!1,Ji=!1;const St=yn.getUniforms(),Ut=Le.uniforms;if(b.useProgram(yn.program)&&(Vn=!0,gi=!0,Ji=!0),W.id!==Y&&(Y=W.id,gi=!0),Le.needsLights){const At=uf(S.state.lightProbeGridArray,X);Le.lightProbeGrid!==At&&(Le.lightProbeGrid=At,gi=!0)}if(Vn||re!==M){b.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",M.projectionMatrix),St.setValue(D,"viewMatrix",M.matrixWorldInverse);const vi=St.map.cameraPosition;vi!==void 0&&vi.setValue(D,te.setFromMatrixPosition(M.matrixWorld)),R.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),re!==M&&(re=M,gi=!0,Ji=!0)}if(Le.needsLights&&(on.state.sunShadowMap.length>0&&St.setValue(D,"sunShadowMap",on.state.sunShadowMap,ee),on.state.directionalShadowMap.length>0&&St.setValue(D,"directionalShadowMap",on.state.directionalShadowMap,ee),on.state.spotShadowMap.length>0&&St.setValue(D,"spotShadowMap",on.state.spotShadowMap,ee),on.state.pointShadowMap.length>0&&St.setValue(D,"pointShadowMap",on.state.pointShadowMap,ee)),X.isSkinnedMesh){St.setOptional(D,X,"bindMatrix"),St.setOptional(D,X,"bindMatrixInverse");const At=X.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),St.setValue(D,"boneTexture",At.boneTexture,ee))}X.isBatchedMesh&&(St.setOptional(D,X,"batchingTexture"),St.setValue(D,"batchingTexture",X._matricesTexture,ee),St.setOptional(D,X,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",X._indirectTexture,ee),St.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",X._colorsTexture,ee));const _i=K.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&z.update(X,K,yn),(gi||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,St.setValue(D,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ut.envMapIntensity.value=B.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=ey()),gi){if(St.setValue(D,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&df(Ut,Ji),Re&&W.fog===!0&&He.refreshFogUniforms(Ut,Re),He.refreshMaterialUniforms(Ut,W,j,Z,S.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.lightProbeGrid){const At=Le.lightProbeGrid;Ut.probesSH.value=At.texture,Ut.probesMin.value.copy(At.boundingBox.min),Ut.probesMax.value.copy(At.boundingBox.max),Ut.probesResolution.value.copy(At.resolution)}wa.upload(D,iu(Le),Ut,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wa.upload(D,iu(Le),Ut,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(D,"center",X.center),St.setValue(D,"modelViewMatrix",X.modelViewMatrix),St.setValue(D,"normalMatrix",X.normalMatrix),St.setValue(D,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const At=W.uniformsGroups;for(let vi=0,Ki=At.length;vi<Ki;vi++){const au=At[vi];pe.update(au,yn),pe.bind(au,yn)}}return yn}function df(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function ff(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,B,K){const W=q.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(M.texture).__webglTexture=B,q.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){const K=q.get(M);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,K=0){ne=M,$=B,V=K;let W=null,X=!1,Re=!1;if(M){const Ce=q.get(M);if(Ce.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(D.FRAMEBUFFER,Ce.__webglFramebuffer),se.copy(M.viewport),Ue.copy(M.scissor),Pe=M.scissorTest,b.viewport(se),b.scissor(Ue),b.setScissorTest(Pe),Y=-1;return}else if(Ce.__webglFramebuffer===void 0)ee.setupRenderTarget(M);else if(Ce.__hasExternalTextures)ee.rebindTextures(M,q.get(M.texture).__webglTexture,q.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const je=M.depthTexture;if(Ce.__boundDepthTexture!==je){if(je!==null&&q.has(je)&&(M.width!==je.image.width||M.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(M)}}const Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Re=!0);const ke=q.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?W=ke[B][K]:W=ke[B],X=!0):M.samples>0&&ee.useMultisampledRTT(M)===!1?W=q.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[K]:W=ke,se.copy(M.viewport),Ue.copy(M.scissor),Pe=M.scissorTest}else se.copy(me).multiplyScalar(j).floor(),Ue.copy(_e).multiplyScalar(j).floor(),Pe=Fe;if(K!==0&&(W=k),b.bindFramebuffer(D.FRAMEBUFFER,W)&&b.drawBuffers(M,W),b.viewport(se),b.scissor(Ue),b.setScissorTest(Pe),X){const Ce=q.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,K)}else if(Re){const Ce=B;for(let Oe=0;Oe<M.textures.length;Oe++){const ke=q.get(M.textures[Oe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,K,Ce)}}else if(M!==null&&K!==0){const Ce=q.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,K)}Y=-1};function ru(M){const B=q.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=R.textureFormatReadable(M.format),B.__typeReadable=R.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,K,W,X,Re,Ne,Ce=0){if(!(M&&M.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){b.bindFramebuffer(D.FRAMEBUFFER,Oe);try{const ke=M.textures[Ce],je=ke.format,st=ke.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce);const Be=ru(ke);if(Be.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-W&&K>=0&&K<=M.height-X&&D.readPixels(B,K,W,X,we.convert(je),we.convert(st),Re)}finally{const ke=ne!==null?q.get(ne).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(M,B,K,W,X,Re,Ne,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(B>=0&&B<=M.width-W&&K>=0&&K<=M.height-X){b.bindFramebuffer(D.FRAMEBUFFER,Oe);const ke=M.textures[Ce],je=ke.format,st=ke.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce);const Be=ru(ke);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.bufferData(D.PIXEL_PACK_BUFFER,Re.byteLength,D.STREAM_READ),D.readPixels(B,K,W,X,we.convert(je),we.convert(st),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const Bt=ne!==null?q.get(ne).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,Bt);const Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xp(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Re),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(mt),D.deleteSync(Ct),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,K=0){const W=Math.pow(2,-K),X=Math.floor(M.image.width*W),Re=Math.floor(M.image.height*W),Ne=B!==null?B.x:0,Ce=B!==null?B.y:0;ee.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ne,Ce,X,Re),b.unbindTexture()},this.copyTextureToTexture=function(M,B,K=null,W=null,X=0,Re=0){let Ne,Ce,Oe,ke,je,st,Be,mt,Bt;const Ct=M.isCompressedTexture?M.mipmaps[Re]:M.image;if(K!==null)Ne=K.max.x-K.min.x,Ce=K.max.y-K.min.y,Oe=K.isBox3?K.max.z-K.min.z:1,ke=K.min.x,je=K.min.y,st=K.isBox3?K.min.z:0;else{const Ut=Math.pow(2,-X);Ne=Math.floor(Ct.width*Ut),Ce=Math.floor(Ct.height*Ut),M.isDataArrayTexture?Oe=Ct.depth:M.isData3DTexture?Oe=Math.floor(Ct.depth*Ut):Oe=1,ke=0,je=0,st=0}W!==null?(Be=W.x,mt=W.y,Bt=W.z):(Be=0,mt=0,Bt=0);const Tt=we.convert(B.format),en=we.convert(B.type);let Le;B.isData3DTexture?(ee.setTexture3D(B,0),Le=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Le=D.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Le=D.TEXTURE_2D),b.activeTexture(D.TEXTURE0),b.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),b.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),b.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const on=b.getParameter(D.UNPACK_ROW_LENGTH),ht=b.getParameter(D.UNPACK_IMAGE_HEIGHT),yn=b.getParameter(D.UNPACK_SKIP_PIXELS),Vn=b.getParameter(D.UNPACK_SKIP_ROWS),gi=b.getParameter(D.UNPACK_SKIP_IMAGES);b.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),b.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),b.pixelStorei(D.UNPACK_SKIP_ROWS,je),b.pixelStorei(D.UNPACK_SKIP_IMAGES,st);const Ji=M.isDataArrayTexture||M.isData3DTexture,St=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){const Ut=q.get(M),_i=q.get(B),At=q.get(Ut.__renderTarget),vi=q.get(_i.__renderTarget);b.bindFramebuffer(D.READ_FRAMEBUFFER,At.__webglFramebuffer),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Ki=0;Ki<Oe;Ki++)Ji&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(M).__webglTexture,X,st+Ki),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(B).__webglTexture,Re,Bt+Ki)),D.blitFramebuffer(ke,je,Ne,Ce,Be,mt,Ne,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||q.has(M)){const Ut=q.get(M),_i=q.get(B);b.bindFramebuffer(D.READ_FRAMEBUFFER,U),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let At=0;At<Oe;At++)Ji?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.__webglTexture,X,st+At):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,X),St?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_i.__webglTexture,Re,Bt+At):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_i.__webglTexture,Re),X!==0?D.blitFramebuffer(ke,je,Ne,Ce,Be,mt,Ne,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):St?D.copyTexSubImage3D(Le,Re,Be,mt,Bt+At,ke,je,Ne,Ce):D.copyTexSubImage2D(Le,Re,Be,mt,ke,je,Ne,Ce);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else St?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Le,Re,Be,mt,Bt,Ne,Ce,Oe,Tt,en,Ct.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Le,Re,Be,mt,Bt,Ne,Ce,Oe,Tt,Ct.data):D.texSubImage3D(Le,Re,Be,mt,Bt,Ne,Ce,Oe,Tt,en,Ct):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Re,Be,mt,Ne,Ce,Tt,en,Ct.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Re,Be,mt,Ct.width,Ct.height,Tt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,Re,Be,mt,Ne,Ce,Tt,en,Ct);b.pixelStorei(D.UNPACK_ROW_LENGTH,on),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht),b.pixelStorei(D.UNPACK_SKIP_PIXELS,yn),b.pixelStorei(D.UNPACK_SKIP_ROWS,Vn),b.pixelStorei(D.UNPACK_SKIP_IMAGES,gi),Re===0&&B.generateMipmaps&&D.generateMipmap(Le),b.unbindTexture()},this.initRenderTarget=function(M){q.get(M).__webglFramebuffer===void 0&&ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ee.setTextureCube(M,0):M.isData3DTexture?ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ee.setTexture2DArray(M,0):ee.setTexture2D(M,0),b.unbindTexture()},this.resetState=function(){$=0,V=0,ne=null,b.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ty=new Ya(-1,1,1,-1,0,1);class ny extends It{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const iy=new ny;class Nc{constructor(e){this._mesh=new dt(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sy extends Us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ry extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ay{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sy(Ea),this.copyPass.material.blending=Zn,this.timer=new n0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(a instanceof xh?n=!0:a instanceof ry&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oy extends Us{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const ly={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ls extends Us{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(r,a,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new hn(r,a,{type:mn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=ly;this.highPassUniforms=Tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tr.clone(Ea.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,premultipliedAlpha:!0,blending:Kt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new Nc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ls.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ls.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}Ls.BlurDirectionX=new de(1,0);Ls.BlurDirectionY=new de(0,1);const da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cy extends Us{constructor(){super(),this.isOutputPass=!0,this.uniforms=Tr.clone(da.uniforms),this.material=new Sd({name:da.name,uniforms:this.uniforms,vertexShader:da.vertexShader,fragmentShader:da.fragmentShader}),this._fsQuad=new Nc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Ri(i=1337){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function kn(i,e,t,{repeat:n=null,anisotropy:s=4,colorSpace:r=!0}={}){const a=document.createElement("canvas");a.width=i,a.height=e;const o=a.getContext("2d");t(o,i,e);const l=new am(a);return r&&(l.colorSpace=$t),n!=null&&(l.wrapS=pr,l.wrapT=pr,l.repeat.set(n[0],n[1])),l.anisotropy=s,l.needsUpdate=!0,l}function zi(i,e,t,n,s,r){const a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Ka(i,e,t,n,s,r,a=.4,o=1.8){for(let l=0;l<s;l+=1){i.fillStyle=r[Math.floor(n()*r.length)];const c=a+n()*(o-a);i.beginPath(),i.arc(n()*e,n()*t,c,0,Math.PI*2),i.fill()}}function Dd({seed:i=11,rows:e=8,cols:t=5,palette:n=["#24242e","#2c2935","#1f222b","#34323b","#282b31"],mortar:s="#090d11",moss:r=.22,anisotropy:a=8,repeat:o=[3,2]}={}){return kn(512,512,(l,c,u)=>{const d=Ri(i);l.fillStyle=s,l.fillRect(0,0,c,u);const h=u/e;for(let g=0;g<e;g+=1){const _=g*h,m=g%2===0?0:-c/t/2,p=c/t;for(let x=-1;x<=t;x+=1){const E=(d()-.5)*8,y=x*p+m+3+E,w=p-6-d()*4,S=h-7-d()*4,A=n[Math.floor(d()*n.length)],v=l.createLinearGradient(y,_,y+w*.25,_+S);v.addColorStop(0,A),v.addColorStop(.55,n[Math.floor(d()*n.length)]),v.addColorStop(1,"#101219"),l.fillStyle=v,zi(l,y,_+3,w,S,7),l.fill(),l.strokeStyle="rgba(255,255,255,0.055)",l.lineWidth=1.2,l.beginPath(),l.moveTo(y+7,_+8),l.lineTo(y+w-7,_+8+d()*4),l.stroke(),l.strokeStyle="rgba(0,0,0,0.34)",l.beginPath(),l.moveTo(y+4,_+S+1),l.lineTo(y+w-2,_+S+1),l.stroke(),d()<.25&&(l.strokeStyle="rgba(5,7,11,0.62)",l.lineWidth=1+d()*1.2,l.beginPath(),l.moveTo(y+w*(.2+d()*.3),_+4),l.lineTo(y+w*(.35+d()*.3),_+S),l.stroke()),d()<r&&(l.fillStyle="rgba(63, 100, 71, 0.19)",l.beginPath(),l.ellipse(y+w*d(),_+S-3,12+d()*20,4+d()*5,0,0,Math.PI*2),l.fill())}}Ka(l,c,u,d,1050,["rgba(255,255,255,0.045)","rgba(0,0,0,0.16)","rgba(150,158,164,0.04)"],.4,1.9);const f=l.createRadialGradient(c/2,u/2,50,c/2,u/2,c*.7);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.26)"),l.fillStyle=f,l.fillRect(0,0,c,u)},{repeat:o,anisotropy:a})}function uy(i=8){return Dd({seed:73,rows:5,cols:4,palette:["#191b23","#202029","#161a21","#25232b","#1b1d25"],mortar:"#06090c",moss:.32,anisotropy:i,repeat:[4,4]})}function hy(i=8){return kn(512,256,(e,t,n)=>{const s=Ri(403),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#311d12"),r.addColorStop(.5,"#24150e"),r.addColorStop(1,"#1a0e0a"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<90;a+=1){const o=s()*n,l=2+s()*8,c=s()*Math.PI*2;e.strokeStyle=s()>.5?"rgba(103,62,34,0.25)":"rgba(7,4,3,0.3)",e.lineWidth=.6+s()*1.7,e.beginPath();for(let u=0;u<=t;u+=8){const d=o+Math.sin(u*.024+c)*l+Math.sin(u*.071+c*2)*l*.3;u===0?e.moveTo(u,d):e.lineTo(u,d)}e.stroke()}for(let a=0;a<6;a+=1){const o=s()*t,l=s()*n;e.strokeStyle="rgba(8,4,2,0.36)",e.lineWidth=1.4;for(let c=0;c<4;c+=1)e.beginPath(),e.ellipse(o,l,7+c*6,3+c*2.6,.2,0,Math.PI*2),e.stroke()}Ka(e,t,n,s,280,["rgba(255,221,180,0.045)","rgba(0,0,0,0.14)"],.4,1.4)},{repeat:[2,1],anisotropy:i})}function dy(i=8){return kn(1024,1024,(e,t,n)=>{const s=Ri(98),r=e.createRadialGradient(t/2,n/2,50,t/2,n/2,t*.65);r.addColorStop(0,"#16473d"),r.addColorStop(.45,"#0f3b32"),r.addColorStop(1,"#071d1b"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<5200;a+=1){const o=s()*t,l=s()*n,c=1+s()*4.5,u=s()*Math.PI;e.strokeStyle=s()>.5?"rgba(172, 234, 203, 0.025)":"rgba(0, 0, 0, 0.075)",e.lineWidth=.5+s()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+Math.cos(u)*c,l+Math.sin(u)*c),e.stroke()}e.save(),e.translate(t/2,n/2),e.strokeStyle="rgba(233, 195, 116, 0.16)",e.lineWidth=2;for(const a of[390,408,350,250])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();for(let a=0;a<64;a+=1){const o=a/64*Math.PI*2,l=a%4===0?380:394;e.beginPath(),e.moveTo(Math.cos(o)*l,Math.sin(o)*l),e.lineTo(Math.cos(o)*408,Math.sin(o)*408),e.stroke()}e.restore(),Ka(e,t,n,s,1600,["rgba(255,255,255,0.025)","rgba(0,0,0,0.1)"],.3,1.2)},{anisotropy:i})}function fy(i,e,t,n,s){i.beginPath();const r=3+Math.floor(s()*3);for(let a=0;a<r;a+=1){const o=2+Math.floor(s()*3);let l=e+(s()-.5)*n,c=t+(s()-.5)*n;i.moveTo(l,c);for(let u=0;u<o;u+=1)l=e+(s()-.5)*n,c=t+(s()-.5)*n,i.lineTo(l,c)}i.stroke()}function py(i=8){return kn(1024,1024,(e,t,n)=>{const s=Ri(711),r=t/2,a=n/2;e.clearRect(0,0,t,n),e.translate(r,a),e.strokeStyle="rgba(232, 191, 108, 0.88)",e.fillStyle="rgba(232, 191, 108, 0.88)",e.shadowColor="rgba(255, 165, 63, 0.95)",e.shadowBlur=18,e.lineCap="round",e.lineJoin="round";for(const[o,l]of[[438,4],[420,1.6],[385,2.2],[300,2.8],[242,1.4],[168,2.5],[88,1.8]])e.lineWidth=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke();for(let o=0;o<72;o+=1){const l=o/72*Math.PI*2;e.lineWidth=o%3===0?2.2:1,e.beginPath(),e.moveTo(Math.cos(l)*(o%3===0?385:398),Math.sin(l)*(o%3===0?385:398)),e.lineTo(Math.cos(l)*420,Math.sin(l)*420),e.stroke()}e.lineWidth=2;for(let o=0;o<24;o+=1){const l=o/24*Math.PI*2+.13;e.save(),e.rotate(l),e.translate(0,-348),fy(e,0,0,36,s),e.restore()}for(const o of[3,3]){e.beginPath();for(let l=0;l<=o;l+=1){const c=l/o*Math.PI*2-Math.PI/2,u=Math.cos(c)*242,d=Math.sin(c)*242;l===0?e.moveTo(u,d):e.lineTo(u,d)}e.lineWidth=2.1,e.stroke(),e.rotate(Math.PI/3)}e.lineWidth=2.2;for(let o=0;o<8;o+=1){const l=o/8*Math.PI*2,c=Math.cos(l)*242,u=Math.sin(l)*242;e.beginPath(),e.arc(c,u,18,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(c,u,6,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(c,u),e.lineTo(Math.cos(l+Math.PI/3)*300,Math.sin(l+Math.PI/3)*300),e.stroke()}e.fillStyle="rgba(143, 227, 255, 0.7)",e.shadowColor="rgba(72, 191, 255, 0.9)";for(let o=0;o<12;o+=1){const l=o/12*Math.PI*2+.3,c=Math.cos(l)*168,u=Math.sin(l)*168;e.save(),e.translate(c,u),e.rotate(l+Math.PI/2),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.closePath(),e.fill(),e.restore()}e.setTransform(1,0,0,1,0,0)},{anisotropy:i})}function my(i=8){return kn(512,768,(e,t,n)=>{const s=Ri(808);e.clearRect(0,0,t,n),zi(e,0,0,t,n,48),e.save(),e.clip();const r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,"#0c2730"),r.addColorStop(.5,"#09151e"),r.addColorStop(1,"#24152c"),e.fillStyle=r,e.fillRect(0,0,t,n);const a=e.createRadialGradient(t/2,n*.46,20,t/2,n*.46,t*.58);a.addColorStop(0,"rgba(72, 178, 198, 0.25)"),a.addColorStop(.55,"rgba(28, 97, 108, 0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n/2);for(let l=0;l<180;l+=1){const c=s()*Math.PI*2,u=100+s()*260;e.fillStyle=s()>.45?"rgba(238, 206, 140, 0.11)":"rgba(102, 210, 226, 0.1)",e.beginPath(),e.arc(Math.cos(c)*u,Math.sin(c)*u*1.35,1+s()*2.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#d4ad67",e.shadowColor="rgba(226, 182, 102, 0.65)",e.shadowBlur=12,e.lineWidth=7,zi(e,26,26,t-52,n-52,30),e.stroke(),e.lineWidth=2,zi(e,45,45,t-90,n-90,22),e.stroke(),e.strokeStyle="rgba(213, 171, 97, 0.5)",e.lineWidth=1.5;for(const l of[62,72])e.beginPath(),e.moveTo(l+80,l),e.lineTo(t-l-80,l),e.moveTo(l,l+90),e.lineTo(l,n-l-90),e.stroke();e.save(),e.translate(t/2,n/2),e.rotate(Math.PI/4),e.strokeStyle="#e0bb78",e.shadowColor="rgba(79, 204, 223, 0.9)",e.shadowBlur=28,e.lineWidth=7,zi(e,-112,-112,224,224,24),e.stroke(),e.restore(),e.save(),e.translate(t/2,n/2),e.strokeStyle="#f2d694",e.fillStyle="#f2d694",e.shadowColor="rgba(242, 197, 110, 0.75)",e.shadowBlur=18,e.lineWidth=3;for(const l of[124,92,38])e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.stroke();for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;e.beginPath(),e.moveTo(Math.cos(c)*38,Math.sin(c)*38),e.lineTo(Math.cos(c)*124,Math.sin(c)*124),e.stroke()}e.beginPath(),e.ellipse(0,0,54,24,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.restore();const o=e.createLinearGradient(0,n*.64,0,n);o.addColorStop(0,"rgba(2, 7, 10, 0)"),o.addColorStop(1,"rgba(2, 7, 10, 0.64)"),e.fillStyle=o,e.fillRect(0,0,t,n),e.restore()},{anisotropy:i})}function gy(i=8){return kn(512,512,(e,t,n)=>{const s=Ri(327);e.clearRect(0,0,t,n);const r=t/2,a=n/2;e.save(),e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.clip();const o=e.createRadialGradient(r,a,12,r,a,250);o.addColorStop(0,"#ffe6a1"),o.addColorStop(.18,"#f4a852"),o.addColorStop(.45,"#477fb2"),o.addColorStop(.8,"#2d397f"),o.addColorStop(1,"#231636"),e.fillStyle=o,e.fillRect(0,0,t,n);const l=["#f5c15f","#e97f47","#4dbbcf","#3e63bb","#8a5bb8","#2b7e8a","#f2d896","#bc5a5a"];for(let c=0;c<4;c+=1){const u=44+c*46,d=u+46,h=[10,14,18,22][c];for(let f=0;f<h;f+=1){const g=f/h*Math.PI*2,_=(f+1)/h*Math.PI*2;e.beginPath(),e.arc(r,a,d,g,_),e.arc(r,a,u,_,g,!0),e.closePath(),e.fillStyle=l[Math.floor(s()*l.length)],e.globalAlpha=.35+s()*.5,e.fill(),e.globalAlpha=1,e.strokeStyle="rgba(7, 8, 16, 0.9)",e.lineWidth=5,e.stroke()}}e.strokeStyle="rgba(5, 6, 12, 0.94)";for(let c=0;c<12;c+=1){const u=c/12*Math.PI*2;e.lineWidth=c%2===0?12:6,e.beginPath(),e.moveTo(r+Math.cos(u)*24,a+Math.sin(u)*24),e.lineTo(r+Math.cos(u)*250,a+Math.sin(u)*250),e.stroke()}e.restore(),e.strokeStyle="#11101a",e.lineWidth=20,e.beginPath(),e.arc(r,a,250,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 229, 165, 0.75)",e.beginPath(),e.arc(r,a,16,0,Math.PI*2),e.fill()},{anisotropy:i})}function fa(i=0,e=8){const t=[["#291521","#100b14","#d0a55c"],["#0e2628","#081315","#c6aa72"],["#241828","#0b0912","#d3b171"]],[n,s,r]=t[i%t.length];return kn(256,512,(a,o,l)=>{const c=Ri(100+i*37),u=a.createLinearGradient(0,0,o,l);u.addColorStop(0,n),u.addColorStop(1,s),a.fillStyle=u,a.fillRect(0,0,o,l);for(let f=0;f<130;f+=1)a.strokeStyle="rgba(255,255,255,0.025)",a.beginPath(),a.moveTo(c()*o,0),a.lineTo(c()*o,l),a.stroke();const d=a.createLinearGradient(0,0,o,0);d.addColorStop(0,"rgba(0,0,0,0.5)"),d.addColorStop(.2,"rgba(255,255,255,0.045)"),d.addColorStop(.5,"rgba(0,0,0,0)"),d.addColorStop(.8,"rgba(255,255,255,0.035)"),d.addColorStop(1,"rgba(0,0,0,0.54)"),a.fillStyle=d,a.fillRect(0,0,o,l),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(16,18,o-32,l-44),a.strokeStyle="rgba(229,191,118,0.3)",a.lineWidth=1.4,a.strokeRect(26,28,o-52,l-64),a.save(),a.translate(o/2,l*.43),a.strokeStyle=r,a.fillStyle=r,a.lineWidth=4,a.globalAlpha=.82,a.beginPath(),a.moveTo(0,-102),a.lineTo(60,0),a.lineTo(0,102),a.lineTo(-60,0),a.closePath(),a.stroke(),a.beginPath(),a.arc(0,0,43,0,Math.PI*2),a.stroke(),a.beginPath(),a.moveTo(0,-33),a.lineTo(10,-10),a.lineTo(35,0),a.lineTo(10,10),a.lineTo(0,33),a.lineTo(-10,10),a.lineTo(-35,0),a.lineTo(-10,-10),a.closePath(),a.fill(),a.restore(),a.fillStyle=r,a.globalAlpha=.6,a.beginPath();const h=l-24;a.moveTo(o/2,h+14),a.lineTo(o/2+22,h),a.lineTo(o/2,h-14),a.lineTo(o/2-22,h),a.closePath(),a.fill(),a.globalAlpha=1},{anisotropy:e})}function _y(i=8){return kn(256,320,(e,t,n)=>{e.fillStyle="#31181c",e.fillRect(0,0,t,n),e.strokeStyle="#c7a45f",e.lineWidth=6,e.strokeRect(16,16,t-32,n-32),e.lineWidth=2,e.beginPath(),e.arc(t/2,n/2,55,0,Math.PI*2),e.stroke(),e.beginPath();for(let s=0;s<8;s+=1){const r=s/8*Math.PI*2;e.lineTo(t/2+Math.cos(r)*(s%2===0?68:24),n/2+Math.sin(r)*(s%2===0?68:24))}e.closePath(),e.stroke(),Ka(e,t,n,Ri(555),300,["rgba(0,0,0,0.16)","rgba(255,230,180,0.06)"],.5,1.5)},{anisotropy:i})}function vy(i="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){return kn(128,128,(t,n,s)=>{const r=t.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.8)")),r.addColorStop(.55,i.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(0,0,n,s)},{anisotropy:1,colorSpace:!1})}function xy(){return kn(32,256,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.08,"rgba(255,255,255,0.6)"),n.addColorStop(.45,"rgba(255,255,255,0.24)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{anisotropy:1,colorSpace:!1})}function yy(i=4){return kn(256,384,(e,t,n)=>{e.clearRect(0,0,t,n);const s=t*.115,r=n*.105,a=t*.77,o=n*.79;e.save(),e.shadowColor="rgba(0, 0, 0, 0.92)",e.shadowBlur=28,e.shadowOffsetX=0,e.shadowOffsetY=10,e.fillStyle="rgba(0, 0, 0, 0.5)",zi(e,s,r,a,o,16),e.fill(),e.restore(),e.save(),e.shadowColor="rgba(0, 0, 0, 0.85)",e.shadowBlur=10,e.shadowOffsetX=0,e.shadowOffsetY=12,e.fillStyle="rgba(0, 0, 0, 0.4)",zi(e,s+5,r+3,a-10,o-3,14),e.fill(),e.restore()},{anisotropy:i,colorSpace:!1})}const qs=new I;function Sn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;qs.copy(e),qs[n]=0,qs.normalize();const c=.5*a/(a+o),u=1-qs.angleTo(i)/l;return Math.sign(qs[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Za extends $i{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new I,c=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new I,m=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[x+0]=Sn(_,c,"z","y",r,n),f[x+1]=1-Sn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[x+0]=1-Sn(_,c,"z","y",r,n),f[x+1]=1-Sn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[x+0]=1-Sn(_,c,"x","z",r,e),f[x+1]=Sn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Sn(_,c,"x","z",r,e),f[x+1]=1-Sn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Sn(_,c,"x","y",r,e),f[x+1]=1-Sn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[x+0]=Sn(_,c,"x","y",r,e),f[x+1]=1-Sn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Za(e.width,e.height,e.depth,e.segments,e.radius)}}function Qa(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new It;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=yh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);const g=yh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function yh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new jt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){const _=u.getComponent(h,g);o.setComponent(h+d,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const bh=Math.PI*2,Aa=[{id:"moss",robe:1858125,robeDark:796968,hat:1457213,hatBand:14858342,trim:13804886,skin:14262652,hair:12370361,glow:9171420,crystal:6943444,wood:4467227},{id:"crimson",robe:7741739,robeDark:3150364,hat:3938089,hatBand:13805148,trim:14398573,skin:12815726,hair:14078141,glow:16752740,crystal:16751450,wood:3744538},{id:"violet",robe:4992370,robeDark:2365237,hat:2628679,hatBand:15055982,trim:14201193,skin:14066565,hair:2565685,glow:13148671,crystal:12555007,wood:4008220},{id:"ocean",robe:1853546,robeDark:926264,hat:1257036,hatBand:13874029,trim:14005613,skin:13079411,hair:13621724,glow:9098751,crystal:8375295,wood:3679773},{id:"amber",robe:7949092,robeDark:3482390,hat:4008989,hatBand:15780218,trim:14794098,skin:13672574,hair:12236714,glow:16764028,crystal:16761963,wood:3022359},{id:"ash",robe:3488335,robeDark:1514281,hat:1974838,hatBand:12161632,trim:13149032,skin:12685172,hair:14737365,glow:12175871,crystal:11124735,wood:3155487}];function oi(i,e={}){return new wt({color:i,roughness:.78,metalness:.04,envMapIntensity:.45,...e})}function at(i,e,t,n=0,s=0,r=0,a=!0){const o=new dt(e,t);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,i.add(o),o}const by={rough:new wt({vertexColors:!0,roughness:.87,metalness:.04,envMapIntensity:.45}),trim:new wt({vertexColors:!0,roughness:.34,metalness:.68,envMapIntensity:.85}),cheek:new wt({vertexColors:!0,roughness:.9,metalness:.04,envMapIntensity:.45,transparent:!0,opacity:.32}),glow:new Pt({vertexColors:!0,toneMapped:!1}),eye:new Pt({vertexColors:!0}),crystalCap:new Pt({vertexColors:!0,transparent:!0,opacity:.5,toneMapped:!1})};function Sy(i){return i==null?null:i.isMeshStandardMaterial?i.transparent?"cheek":(i.metalness??0)>=.3&&(i.roughness??1)<=.55?"trim":"rough":i.isMeshBasicMaterial?i.transparent?"crystalCap":i.toneMapped===!1?"glow":"eye":null}function My(i,e){if(e.length===0)return;i.updateWorldMatrix(!0,!0);const t=new ft().copy(i.matrixWorld).invert(),n=new Map;for(const s of e){const r=Sy(s.material);if(r==null)continue;s.updateWorldMatrix(!0,!1);const a=new ft().multiplyMatrices(t,s.matrixWorld);let o=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();o.applyMatrix4(a);for(const f of Object.keys(o.attributes))f!=="position"&&f!=="normal"&&o.deleteAttribute(f);o.morphAttributes={},o.attributes.normal==null&&o.computeVertexNormals();const l=o.attributes.position.count,c=new Float32Array(l*3),{r:u,g:d,b:h}=s.material.color;for(let f=0;f<l;f+=1)c[f*3]=u,c[f*3+1]=d,c[f*3+2]=h;o.setAttribute("color",new jt(c,3)),n.has(r)||n.set(r,[]),n.get(r).push(o)}for(const[s,r]of n){const a=r.length===1?r[0]:Qa(r,!1);for(const c of r)c!==a&&c.dispose();if(a==null)continue;a.computeBoundingSphere();const o=s==="rough"||s==="trim",l=new dt(a,by[s]);l.name=`MageBatch_${s}`,l.castShadow=o,l.receiveShadow=o,i.add(l)}}function Ty(i){return i.miniFanMaterial==null&&(i.miniFanMaterial=new Pt({map:i.cardBackTexture,transparent:!0,alphaTest:.1,side:sn,toneMapped:!1})),i.miniFanMaterial}function Sh(i,e=4){const t=new yt,n=Math.max(1,Math.min(5,e)),s=[];for(let o=0;o<n;o+=1){const l=o-(n-1)/2,c=new Gt(.24,.36),u=new ft().compose(new I(l*.095,Math.abs(l)*-.03,o*.004),new Bn().setFromEuler(new xn(0,0,-l*.19)),new I(1,1,1));c.applyMatrix4(u),s.push(c)}const r=s.length===1?s[0]:Qa(s,!1);for(const o of s)o!==r&&o.dispose();const a=new dt(r,Ty(i));return a.name="MageFanCards",t.add(a),t}function Mh(i,e,{variant:t=0,isLocal:n=!1,handCount:s=4}={}){const r=new yt;r.name=`Mage_${e.id}`;const a=t*2.13+(n?1.2:0),o=oi(e.robe,{roughness:.88}),l=oi(e.robeDark,{roughness:.9}),c=oi(e.hat,{roughness:.85}),u=oi(e.trim,{roughness:.34,metalness:.68,envMapIntensity:.85}),d=oi(e.skin,{roughness:.82}),h=oi(e.hair,{roughness:.92}),f=oi(2168079,{roughness:.88}),g=oi(e.wood,{roughness:.74}),_=new Pt({color:1051915}),m=new Pt({color:e.glow,toneMapped:!1}),p=new wt({color:e.crystal,emissive:e.glow,emissiveIntensity:1.8,roughness:.16,metalness:.1,transparent:!0,opacity:.94}),x=new yt;r.add(x);const E=[new de(.77,.08),new de(.7,.16),new de(.66,.52),new de(.55,.98),new de(.42,1.34),new de(.34,1.52)];at(x,new Pc(E,14),o,0,0,0).scale.set(1,1,.82);for(let fe=0;fe<6;fe+=1){const ye=fe/6*bh+.35,ve=at(x,new ys(.1,.92,5),l,Math.cos(ye)*.5,.52,Math.sin(ye)*.39,!1);ve.rotation.z=Math.cos(ye)*.17,ve.rotation.x=-Math.sin(ye)*.17,ve.scale.set(1,1,.55),ve.material=o.clone(),ve.material.color.offsetHSL(0,0,fe%2===0?.035:-.04)}const w=at(x,new Ht(.72,.035,6,32),u,0,.13,0,!1);w.rotation.x=Math.PI/2,w.scale.set(1,.82,1);const S=at(x,new Ht(.57,.045,7,28),l,0,.91,0);S.rotation.x=Math.PI/2,S.scale.set(1,.82,1);const A=at(x,new Ss(.09,0),u,0,.92,.48,!1);A.rotation.z=Math.PI/4,at(x,new _t(.29,.66,.46,14),l,0,1.49,0).scale.set(1,1,.8);const T=at(x,new Ht(.63,.028,6,28),u,0,1.27,0,!1);T.rotation.x=Math.PI/2,T.scale.set(1,.8,1);const C=at(x,new Ss(.085,0),u,0,1.5,.48,!1);C.rotation.z=Math.PI/4;const N=at(x,new Jt(.043,10,8),m,0,1.5,.535,!1);N.material=new Pt({color:e.glow,toneMapped:!1});for(const fe of[-1,1]){const ye=at(x,new Za(.27,.19,.48,3,.08),f,fe*.27,.1,.15);ye.rotation.y=fe*.08}const L=new yt;L.position.set(0,2.02,.025),x.add(L),at(L,new Jt(.275,18,14),d).scale.set(.93,1.02,.94),at(L,new Jt(.064,10,8),d,0,-.035,.26,!1).scale.set(.8,1.22,1.08);for(const fe of[-1,1]){at(L,new Jt(.067,8,6),d,fe*.26,-.02,.005,!1).scale.set(.62,1,.72),at(L,new Jt(.033,8,6),_,fe*.105,.045,.245,!1).scale.set(.86,1.12,.55);const We=at(L,new $i(.105,.023,.026),h,fe*.105,.118,.246,!1);We.rotation.z=fe*.08;const D=at(L,new Jt(.091,8,6),oi(12086626,{roughness:.9}),fe*.15,-.055,.202,!1);D.scale.set(1,.72,.32),D.material.transparent=!0,D.material.opacity=.32}if(e.id==="crimson"||e.id==="ash"||e.id==="amber"){const fe=at(L,new ys(.23,.55,10),h,0,-.33,.12);fe.rotation.x=Math.PI,fe.rotation.z=.05,fe.scale.set(1,1,.76);const ye=at(L,new _t(.034,.022,.25,8),h,0,-.128,.252,!1);ye.rotation.z=Math.PI/2}const $=at(L,new Jt(.285,14,8,0,bh,0,Math.PI*.55),h,0,.035,-.035);$.scale.set(.96,.7,.96),$.rotation.x=-.12;const V=new yt;V.position.set(0,2.22,0),V.rotation.z=-.065,x.add(V);const ne=at(V,new _t(.58,.64,.055,24),c);ne.rotation.z=.02;const Y=at(V,new ys(.36,.85,16),c,-.04,.44,-.035);Y.rotation.z=-.2,Y.rotation.x=-.08,at(V,new Jt(.058,9,7),u,-.22,.82,-.015,!1);const re=at(V,new Ht(.335,.042,6,24),u,-.01,.075,0);re.rotation.x=Math.PI/2,re.scale.set(1,.95,1);for(const[fe,ye,ve,We]of[[.17,.22,.275,.03],[-.12,.38,.24,.022],[.11,.55,.16,.018]]){const D=at(V,new Ss(We,0),u,fe,ye,ve,!1);D.rotation.z=Math.PI/4}const se=new yt;se.position.set(.42,1.52,.03),x.add(se);const Ue=at(se,new Oa(.115,.42,6,10),o,.12,-.27,.13);Ue.rotation.z=-.44,Ue.rotation.x=-.24;const Pe=at(se,new Ht(.12,.028,6,18),u,.27,-.48,.23,!1);Pe.rotation.x=Math.PI/2-.24,at(se,new Jt(.105,12,10),d,.31,-.52,.27);const $e=new yt;$e.position.set(-.42,1.52,.03),x.add($e);const Je=at($e,new Oa(.115,.38,6,10),o,-.12,-.16,.23);Je.rotation.z=.48,Je.rotation.x=-.95;const it=at($e,new Ht(.11,.026,6,18),u,-.25,-.27,.47,!1);it.rotation.x=Math.PI/2-.95,at($e,new Jt(.1,12,10),d,-.29,-.3,.54);const Z=Sh(i,s);Z.position.set(-.48,1.42,.68),Z.rotation.set(-.12,.08,-.1),x.add(Z);const j=new yt;j.position.set(.72,0,.25),j.rotation.z=-.075,j.rotation.x=.08,x.add(j);const J=at(j,new _t(.038,.062,2.45,8),g,0,1.26,0);J.rotation.z=.025,at(j,new Jt(.09,10,8),g,.055,1.56,.01).scale.set(1.25,1.5,1);const me=at(j,new Ht(.18,.025,6,20),u,0,2.54,0,!1);me.rotation.y=.25;for(const fe of[-1,1]){const ye=at(j,new ys(.045,.31,6),u,fe*.126,2.59,0,!1);ye.rotation.z=fe*-.45}const _e=at(j,new Ss(.135,0),p,0,2.58,.015,!1),Fe=at(j,new Jt(.055,10,8),m,0,2.58,.02,!1);Fe.scale.set(.58,.58,.58),Fe.material=new Pt({color:16777215,transparent:!0,opacity:.5,toneMapped:!1});const Q=new Zs(e.glow,2.4,4.2,2);Q.position.set(0,2.58,.25),j.add(Q);const ae=new Pt({color:15320183,transparent:!0,opacity:0,blending:Kt,depthWrite:!1,side:sn,toneMapped:!1}),oe=new dt(new Mr(.72,.79,48),ae);oe.rotation.x=-Math.PI/2,oe.position.y=.025,oe.visible=!1,r.add(oe);const ue=new dt(new Mr(.9,.92,48),ae.clone());ue.rotation.x=-Math.PI/2,ue.position.y=.026,ue.visible=!1,r.add(ue);const te={root:r,body:x,headGroup:L,hatGroup:V,armLeft:se,armRight:$e,staff:j,staffCrystal:_e,staffCrystalMaterial:p,staffCrystalLight:Q,fan:Z,aura:oe,auraOuter:ue,castEnergy:0,hitEnergy:0,turn:!1,targeted:!1,isLocal:n,seed:a,palette:e,baseGlow:1.75,baseEmissive:1.35,handCount:s};te.setHandCount=fe=>{var We;const ye=Math.max(1,Math.min(5,fe));if(ye===te.handCount)return;for(te.handCount=ye;Z.children.length>0;){const D=Z.children[0];Z.remove(D),(We=D.geometry)==null||We.dispose()}const ve=Sh(i,ye);for(;ve.children.length>0;)Z.add(ve.children[0])},te.cast=(fe=1)=>{te.castEnergy=Math.max(te.castEnergy,fe)},te.hurt=()=>{te.hitEnergy=1},te.update=(fe,ye)=>{const ve=Math.sin(fe*1.28+a),We=Math.sin(fe*.62+a*1.9),D=te.castEnergy,ut=1-Math.exp(-ye*6);te.castEnergy=Math.max(0,te.castEnergy-ye*.78),te.hitEnergy=Math.max(0,te.hitEnergy-ye*1.8),x.position.y=ve*.018+Math.sin(fe*2.2+D*3)*D*.035,x.rotation.z=Math.sin(fe*.82+a*2.2)*.018,x.rotation.x=-D*.075+Math.sin(fe*.57+a)*.012,x.position.x=Math.sin(fe*38+a)*te.hitEnergy*.035,L.rotation.y=Math.sin(fe*.42+a)*.13,L.rotation.z=Math.sin(fe*.56+a*1.5)*.04+We*.015,L.position.y=2.02+ve*.007,V.rotation.z=-.065+Math.sin(fe*.9+a)*.026-D*.05,V.rotation.x=Math.sin(fe*.66+a*2)*.02,V.position.y=2.22+ve*.006,se.rotation.x=Math.sin(fe*1.03+a)*.045-D*1.22,se.rotation.z=-D*.2,$e.rotation.x=Math.sin(fe*1.03+a+1)*.032-D*.15,$e.rotation.z=Math.sin(fe*.85+a)*.025,Z.position.y=1.42+ve*.02+Math.sin(fe*1.4+a)*.006,Z.rotation.z=-.1+Math.sin(fe*.9+a)*.04+D*.07,Z.rotation.x=-.12-D*.12,j.rotation.x=.08-D*.5,j.rotation.z=-.075+Math.sin(fe*.9+a)*.012-D*.04,j.position.y=Math.sin(fe*1.05+a+.6)*.018+D*.05;const tt=.05+Math.sin(fe*1.8+a)*.025+D*.24;te.staffCrystal.rotation.y=fe*(.7+D*3.5)+a,te.staffCrystal.position.y=2.58+tt,te.staffCrystal.rotation.z=fe*.23,te.staffCrystalMaterial.emissiveIntensity=te.baseEmissive+ve*.3+D*3.2,te.staffCrystalLight.intensity=te.baseGlow+ve*.26+D*8.5;const R=te.targeted?16741978:15320183;te.aura.material.color.setHex(R),te.auraOuter.material.color.setHex(R);const b=.5+Math.sin(fe*4.2+a)*.5,G=te.targeted?.86:te.turn?.52+b*.2:0;te.aura.material.opacity+=(G-te.aura.material.opacity)*ut,te.auraOuter.material.opacity+=((te.targeted?.22+b*.22:te.turn?.15:0)-te.auraOuter.material.opacity)*ut,te.aura.visible=te.aura.material.opacity>.004,te.auraOuter.visible=te.auraOuter.material.opacity>.004,te.aura.scale.setScalar(1+(te.targeted?Math.sin(fe*4.2+a)*.04:0)),te.auraOuter.scale.setScalar(1+Math.sin(fe*2.5+a)*.025)},r.updateMatrixWorld(!0);for(const[fe,ye]of[[x,x.children.filter(ve=>ve.isMesh)],[L,L.children.filter(ve=>ve.isMesh)],[V,V.children.filter(ve=>ve.isMesh)],[se,se.children.filter(ve=>ve.isMesh)],[$e,$e.children.filter(ve=>ve.isMesh)],[j,j.children.filter(ve=>ve.isMesh&&ve!==_e)]]){My(fe,ye);for(const ve of ye)fe.remove(ve),ve.geometry.dispose()}return r.updateMatrixWorld(!0),te}const xt=1.08,or=Math.PI*2;function qe(i,e,{castShadow:t=!1,receiveShadow:n=!1}={}){const s=new dt(i,e);return s.castShadow=t,s.receiveShadow=n,s}function Ud(i){var e,t,n,s,r,a,o,l,c;return[i.type,i.color?i.color.getHexString():"",i.roughness??"",i.metalness??"",i.envMapIntensity??"",i.emissive?i.emissive.getHexString():"",i.emissiveIntensity??"",((e=i.map)==null?void 0:e.uuid)??"",((t=i.emissiveMap)==null?void 0:t.uuid)??"",((n=i.alphaMap)==null?void 0:n.uuid)??"",((s=i.normalMap)==null?void 0:s.uuid)??"",i.normalScale?`${i.normalScale.x},${i.normalScale.y}`:"",((r=i.roughnessMap)==null?void 0:r.uuid)??"",((a=i.metalnessMap)==null?void 0:a.uuid)??"",((o=i.bumpMap)==null?void 0:o.uuid)??"",i.bumpScale??"",((l=i.aoMap)==null?void 0:l.uuid)??"",i.aoMapIntensity??"",((c=i.lightMap)==null?void 0:c.uuid)??"",i.lightMapIntensity??"",i.side??"",i.flatShading?1:0,i.opacity??1,i.depthTest?1:0,i.depthWrite?1:0,i.toneMapped?1:0,i.fog?1:0,i.blending??"",i.polygonOffset?1:0].join("|")}function wy(i,e){var c,u,d;const t=new Set,n=h=>{h&&h.traverse(f=>t.add(f.id))};n(e.chandelier);for(const h of e.banners??[])n(h.mesh);for(const h of e.beams??[])n(h.mesh);n((c=e.table)==null?void 0:c.arcane),n((u=e.table)==null?void 0:u.arcaneInner),i.updateMatrixWorld(!0);const s=new Map;i.traverse(h=>{if(!h.isMesh||h.isInstancedMesh||!h.visible||t.has(h.id))return;const f=h.material;if(f==null||Array.isArray(f)||!(f.isMeshStandardMaterial||f.isMeshBasicMaterial)||f.transparent||f.isMeshPhysicalMaterial||f.vertexColors||f.alphaTest>0||f.wireframe||f.map!=null&&h.geometry.attributes.uv==null||h.geometry.morphAttributes&&Object.keys(h.geometry.morphAttributes).length>0)return;const g=[Ud(f),h.castShadow?"cast":"nocast",h.receiveShadow?"receive":"noreceive",h.renderOrder].join("|");s.has(g)||s.set(g,[]),s.get(g).push(h)});const r=new yt;r.name="StaticEnvironmentBatches";let a=0,o=0,l=0;for(const h of s.values()){if(h.length<2)continue;const f=[];for(const p of h){const x=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();x.clearGroups(),x.applyMatrix4(p.matrixWorld);for(const E of Object.keys(x.attributes))E!=="position"&&E!=="normal"&&E!=="uv"&&x.deleteAttribute(E);if(x.morphAttributes={},x.attributes.uv==null){const E=x.attributes.position.count;x.setAttribute("uv",new jt(new Float32Array(E*2),2))}x.attributes.normal==null&&x.computeVertexNormals(),f.push(x)}const g=Qa(f,!1);for(const p of f)p.dispose();if(g==null)continue;g.computeBoundingSphere();const _=h[0],m=new dt(g,_.material);m.name=`EnvironmentBatch_${_.material.name||_.material.type}`,m.castShadow=_.castShadow,m.receiveShadow=_.receiveShadow,m.renderOrder=_.renderOrder,r.add(m),a+=1,o+=1,l+=h.length;for(const p of h)(d=p.parent)==null||d.remove(p),p.geometry.dispose()}a>0&&i.add(r),Ey(e.chandelier),e.batchStats={batches:a,mergedMeshes:o,sourceMeshes:l}}function Ey(i){var n;if(!i)return;i.updateWorldMatrix(!0,!0);const e=new ft().copy(i.matrixWorld).invert(),t=new Map;i.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||!s.visible)return;const r=s.material;if(r==null||Array.isArray(r)||!(r.isMeshStandardMaterial||r.isMeshBasicMaterial)||r.transparent||r.isMeshPhysicalMaterial||r.vertexColors||r.alphaTest>0||r.wireframe||r.map!=null&&s.geometry.attributes.uv==null||s.geometry.morphAttributes&&Object.keys(s.geometry.morphAttributes).length>0)return;const a=[Ud(r),s.castShadow?"cast":"nocast",s.receiveShadow?"receive":"noreceive",s.renderOrder].join("|");t.has(a)||t.set(a,[]),t.get(a).push(s)});for(const s of t.values()){if(s.length<2)continue;const r=[];for(const c of s){const u=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();u.clearGroups();const d=new ft().multiplyMatrices(e,c.matrixWorld);u.applyMatrix4(d);for(const h of Object.keys(u.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&u.deleteAttribute(h);if(u.morphAttributes={},u.attributes.uv==null){const h=u.attributes.position.count;u.setAttribute("uv",new jt(new Float32Array(h*2),2))}u.attributes.normal==null&&u.computeVertexNormals(),r.push(u)}const a=Qa(r,!1);for(const c of r)c.dispose();if(a==null)continue;a.computeBoundingSphere();const o=s[0],l=new dt(a,o.material);l.name=`MovingGroupBatch_${o.material.name||o.material.type}`,l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow,l.renderOrder=o.renderOrder,i.add(l);for(const c of s)(n=c.parent)==null||n.remove(c),c.geometry.dispose()}}function qn(i,e,t,n,s,r=0,a=0,o=0){const l=qe(new Za(i,e,t,3,n),s,{castShadow:!0,receiveShadow:!0});return l.position.set(r,a,o),l}function Ay(i,e){return qe(new _t(.46,.58,i,10,1),e,{castShadow:!0,receiveShadow:!0})}function lr(i,e,t,n,s,r,a=16757082){const o=i.glowTexture,l=new Rs(new Wi({map:o,color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:Kt,toneMapped:!1}));l.position.set(t,n,s),l.scale.set(r*.58,r*1,1),l.renderOrder=4,e.add(l);const c=new Rs(new Wi({map:o,color:16773823,transparent:!0,opacity:.95,depthWrite:!1,blending:Kt,toneMapped:!1}));return c.position.set(t,n+r*.02,s+.01),c.scale.set(r*.22,r*.48,1),c.renderOrder=5,e.add(c),{outer:l,core:c,baseScale:r,phase:Math.random()*or}}function Cy(i){const e=new yt;e.name="DungeonTable";const t=hy(i.maxAniso);t.repeat.set(3,2);const n=dy(i.maxAniso),s=new wt({color:7162415,map:t,roughness:.46,metalness:.12,envMapIntensity:.35}),r=new wt({color:13211983,roughness:.3,metalness:.9,envMapIntensity:1.1}),a=new wt({color:1973275,roughness:.64,metalness:.6,envMapIntensity:.55}),o=qe(new _t(2.32,3.15,.82,48,1),s,{castShadow:!0,receiveShadow:!0});o.scale.set(1,1,.7),o.position.set(0,.43,0),e.add(o);const l=qe(new _t(3.18,3.44,.16,48,1),s,{castShadow:!0,receiveShadow:!0});l.scale.set(1,1,.7),l.position.set(0,.13,0),e.add(l);const c=qe(new _t(1,1,.29,96,1),s,{castShadow:!0,receiveShadow:!0});c.scale.set(4.98,1,3.13),c.position.y=xt-.145,e.add(c);const u=qe(new _t(1,1,.035,96,1),new wt({map:n,color:8235158,roughness:.93,metalness:.02,envMapIntensity:.22}),{receiveShadow:!0});u.scale.set(4.57,1,2.79),u.position.y=xt+.018,e.add(u);for(const[_,m,p,x]of[[1,.055,.055,r],[.986,.026,.022,a]]){const E=qe(new Ht(_,m,12,160),x,{castShadow:!1});E.rotation.x=Math.PI/2,E.scale.set(4.82,3.04,1),E.position.y=xt+p,e.add(E)}const d=qe(new Ht(1,.075,12,160),r);d.rotation.x=Math.PI/2,d.scale.set(4.78,3,1),d.position.y=xt-.3,e.add(d);for(let _=0;_<40;_+=1){const m=_/40*or,p=qe(new Jt(.037,8,6),r);p.position.set(Math.cos(m)*4.82,xt+.04,Math.sin(m)*3.04),e.add(p)}const h=py(i.maxAniso),f=qe(new Gt(2,2),new Pt({map:h,color:16767370,transparent:!0,opacity:.62,depthWrite:!1,blending:Kt,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.rotation.z=-.08,f.scale.set(3.35,2.02,1),f.position.set(0,xt+.041,0),f.renderOrder=2,e.add(f);const g=f.clone();g.material=f.material.clone(),g.material.color.set(8380415),g.material.opacity=.42,g.scale.set(2.95,1.78,1),g.position.y=xt+.044,e.add(g);for(let _=0;_<3;_+=1){const m=qe(new Xa(.18,24),new Pt({color:_===0?16762989:7329511,transparent:!0,opacity:.14,blending:Kt,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.set(_===0?0:_===1?-.95:.95,xt+.046,_===0?-.1:.42),e.add(m)}return{group:e,arcane:f,arcaneInner:g}}function Ry(i){const e=new yt,t=new wt({color:13212757,roughness:.34,metalness:.88,envMapIntensity:1.05});new wt({color:2235674,roughness:.64,metalness:.58,envMapIntensity:.55});const n=new wt({color:15325106,roughness:.76,metalness:.02}),s=new wt({color:13285777,roughness:.94}),r=new wt({map:_y(i.maxAniso),color:12162687,roughness:.66,metalness:.08}),a=new wt({color:4920864,roughness:.88}),o=new yt,l=qn(1,.12,1.34,.045,r);l.rotation.y=.46,o.add(l);const c=qn(.88,.15,1.22,.04,s,.035,.02,.02);c.rotation.y=.46,o.add(c);const u=qn(1,.055,1.34,.03,r,-.035,.12,-.03);u.rotation.y=.46,o.add(u);const d=qe(new Ht(.09,.022,6,16,Math.PI),t);d.rotation.set(0,.46,Math.PI/2),d.position.set(.17,.07,.55),o.add(d),o.position.set(-3.45,xt+.16,1.52),o.rotation.y=.08,e.add(o);const h=new yt,f=[[-3.86,.28,.62,.085,.55],[-3.66,.2,.5,.065,.39],[-3.94,.19,.27,.055,.36]];for(const[T,C,N,L]of f){const k=qe(new _t(L*.88,L,N,12),n,{castShadow:!0});k.position.set(T,xt+N/2,C),h.add(k);const U=qe(new _t(L*2.1,L*2.4,.035,16),t,{castShadow:!0});U.position.set(T,xt+.025,C),h.add(U),lr(i,h,T,xt+N+.11,C,.53)}e.add(h);const g=new yt,_=qe(new _t(.22,.33,.16,18),t,{castShadow:!0});_.position.set(3.68,xt+.1,1.16),g.add(_);const m=qe(new _t(.13,.18,.18,16),t,{castShadow:!0});m.position.set(3.68,xt+.25,1.16),g.add(m);const p=new wt({color:7327202,roughness:.07,metalness:.05,transparent:!0,opacity:.86,emissive:2069934,emissiveIntensity:.9,envMapIntensity:1.45}),x=qe(new Jt(.34,24,18),p);x.position.set(3.68,xt+.66,1.16),g.add(x);const E=new Rs(new Wi({map:i.glowTexture,color:6543597,transparent:!0,opacity:.28,depthWrite:!1,blending:Kt,toneMapped:!1}));E.position.set(3.68,xt+.66,1.16),E.scale.set(1.5,1.5,1),g.add(E),e.add(g);const y=qe(new _t(.07,.095,.22,12),n,{castShadow:!0});y.position.set(3.97,xt+.105,.68),e.add(y),lr(i,e,3.97,xt+.29,.68,.48);for(let T=0;T<7;T+=1){const C=qe(new _t(.08,.08,.018,16),t),N=T*1.63,L=.28+T%3*.1;C.position.set(3.3+Math.cos(N)*L*.75,xt+.035+T%2*.014,.55+Math.sin(N)*L),C.rotation.y=T*.7,e.add(C)}const w=new yt;for(let T=0;T<3;T+=1){const C=qn(1.1-T*.08,.16,.8,.035,T===1?a:r,(T-1)*.04,1.03+T*.155,-4.45);C.rotation.y=-.28+T*.16,w.add(C)}e.add(w);const S=new yt,A=new wt({color:4071704,roughness:.6,metalness:.1});S.add(qn(1.22,.58,.75,.07,A,0,.37,0));const v=qe(new _t(.38,.38,1.22,20,1,!1,0,Math.PI),A,{castShadow:!0,receiveShadow:!0});v.rotation.z=Math.PI/2,v.position.y=.66,S.add(v);for(const T of[-.4,.4])S.add(qn(.1,.64,.79,.025,t,T,.38,0));return S.add(qn(.17,.21,.06,.025,t,0,.48,.39)),S.position.set(-4.45,.72,-3.65),S.rotation.y=.46,e.add(S),e}function Py(i,e){const t={lights:[],flames:[],banners:[],beams:[],dust:null};i.background=new Ke(198409),i.fog=new Sc(330512,.026);const n=new Jm(5602188,1970699,.42);i.add(n);const s=Dd({seed:23,rows:9,cols:6,palette:["#252a34","#2c2d38","#1e242d","#33323a","#282831","#233038"],moss:.26,repeat:[4,2],anisotropy:e.maxAniso}),r=uy(e.maxAniso),a=new wt({map:s,color:9016994,roughness:.95,metalness:.02,envMapIntensity:.3}),o=new wt({map:s,color:7238781,roughness:.92,metalness:.03,envMapIntensity:.25}),l=new wt({color:2237227,roughness:.94,metalness:.03,envMapIntensity:.22}),c=new wt({color:1973538,roughness:.62,metalness:.65,envMapIntensity:.62}),u=new wt({color:12160076,roughness:.32,metalness:.9,envMapIntensity:1.1}),d=new wt({map:r,color:8292243,roughness:.93,metalness:.04,envMapIntensity:.25}),h=qe(new Gt(30,26),d,{receiveShadow:!0});h.rotation.x=-Math.PI/2,h.position.set(0,0,-.8),i.add(h);const f=fa(0,e.maxAniso),g=new wt({map:f,color:9926263,roughness:.96,metalness:.02}),_=qe(new Gt(3.6,15),g,{receiveShadow:!0});_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI,_.position.set(0,.008,-2.4),i.add(_);const m=qe(new Gt(27,12),a,{receiveShadow:!0});m.position.set(0,5.6,-7.5),i.add(m);for(const J of[-1,1]){const ge=qe(new Gt(20,12),a,{receiveShadow:!0});ge.position.set(J*11.2,5.6,-2),ge.rotation.y=J*-Math.PI/2,i.add(ge)}const p=qe(new Gt(28,24),l);p.position.set(0,11,-1.8),p.rotation.x=Math.PI/2,i.add(p);for(const J of[-6.2,-2.6,1]){const ge=qe(new Ht(8.6,.28,8,48,Math.PI),l);ge.position.set(0,3,J),ge.rotation.z=0,ge.scale.set(1,.84,1),i.add(ge)}const x=[[-6.45,-5.25,.93],[6.45,-5.25,.93],[-7.8,-1.45,1.06],[7.8,-1.45,1.06]];for(const[J,ge,me]of x){const _e=Ay(7.2*me,o);_e.position.set(J,3.6*me,ge),i.add(_e);const Fe=qe(new _t(.68,.86,.45,10),o,{receiveShadow:!0,castShadow:!0});Fe.position.set(J,.22,ge),i.add(Fe);const Q=qe(new _t(.85,.55,.42,10),o,{castShadow:!0});Q.position.set(J,7.22*me,ge),i.add(Q);const ae=qe(new Ht(.55,.055,6,24),u);ae.rotation.x=Math.PI/2,ae.position.set(J,1.08,ge),i.add(ae);const oe=ae.clone();oe.position.y=5.92,i.add(oe)}const E=new yt,y=qe(new Ht(2.2,.3,10,64,Math.PI),o,{castShadow:!0});y.position.set(0,4.05,-7.16),E.add(y);const w=qe(new Ht(1.8,.13,8,64,Math.PI),l);w.position.set(0,4.05,-7.02),E.add(w);for(const J of[-1,1]){const ge=qn(.6,4.1,.56,.1,o,J*2.2,2.02,-7.1);E.add(ge);const me=qn(.82,.28,.72,.07,o,J*2.2,4.05,-7.02);E.add(me);const _e=qn(.07,3.5,.05,.02,u,J*2.2,2,-6.78);E.add(_e)}i.add(E);const S=gy(e.maxAniso),A=qe(new Xa(1.42,64),new Pt({map:S,color:10733567,transparent:!0,toneMapped:!1}));A.position.set(0,5.14,-7.33),i.add(A);const v=new Rs(new Wi({map:e.glowTexture,color:5539301,transparent:!0,opacity:.26,depthWrite:!1,blending:Kt,toneMapped:!1}));v.position.set(0,5.14,-7.18),v.scale.set(5.2,5.2,1),i.add(v);const T=qe(new Ht(1.48,.11,12,64),o);T.position.set(0,5.14,-7.32),i.add(T);const C=qe(new Ht(1.55,.025,8,64),u);C.position.set(0,5.14,-7.26),i.add(C);for(const J of[-1,1]){const ge=qe(new Gt(.66,2.25),new Pt({map:fa(1,e.maxAniso),color:9353449,transparent:!0,opacity:.8,toneMapped:!1}));ge.position.set(J*3.25,5.03,-6.6),i.add(ge)}const N=[fa(0,e.maxAniso),fa(2,e.maxAniso)];for(const J of[-1,1]){const ge=new Gt(1.18,2.72,12,12),me=ge.attributes.position;for(let Q=0;Q<me.count;Q+=1){const ae=me.getX(Q),oe=me.getY(Q);me.setZ(Q,Math.sin(ae*3.4)*.07+Math.sin(oe*2.3+ae)*.035)}ge.computeVertexNormals();const _e=qe(ge,new wt({map:J<0?N[0]:N[1],roughness:.86,metalness:.1,side:sn,emissive:J<0?2362135:1707812,emissiveIntensity:.65}));_e.position.set(J*3.95,4.86,-7.02),i.add(_e),t.banners.push({mesh:_e,phase:J*1.4});const Fe=qe(new _t(.055,.055,1.42,10),u);Fe.rotation.z=Math.PI/2,Fe.position.set(J*3.95,6.25,-6.99),i.add(Fe);for(const Q of[-1,1]){const ae=qe(new Jt(.075,10,8),u);ae.position.set(J*3.95+Q*.73,6.25,-6.99),i.add(ae)}}for(const J of[-1,1]){const ge=new yt,me=qe(new _t(.07,.1,1.1,8),c,{castShadow:!0});me.rotation.x=Math.PI/2.6,me.position.set(J*5.95,3.52,-6.65),ge.add(me);const _e=qe(new _t(.22,.13,.25,10),c,{castShadow:!0});_e.position.set(J*5.95,3.88,-6.15),ge.add(_e),lr(e,ge,J*5.95,4.17,-6.15,.85),i.add(ge);const Fe=new Zs(16750933,28,11,2);Fe.position.set(J*5.72,3.94,-5.55),i.add(Fe),t.flames.push({sprites:ge.children.filter(Q=>Q.isSprite),light:Fe,base:28,seed:J*2.1})}const L=new yt,k=qe(new Ht(1.58,.075,10,64),c,{castShadow:!0});k.rotation.x=Math.PI/2,k.position.y=6.24,L.add(k);const U=qe(new Ht(.98,.04,8,48),u);U.rotation.x=Math.PI/2,U.position.y=6.12,L.add(U);for(let J=0;J<4;J+=1){const ge=J/4*or+Math.PI/4,me=qe(new _t(.018,.018,4.8,5),c);me.position.set(Math.cos(ge)*.95,8.6,Math.sin(ge)*.95),L.add(me)}for(let J=0;J<8;J+=1){const ge=J/8*or,me=Math.cos(ge)*1.58,_e=Math.sin(ge)*1.58,Fe=qe(new _t(.05,.065,.32,10),new wt({color:14863779,roughness:.78}));Fe.position.set(me,6.43,_e),L.add(Fe),lr(e,L,me,6.65,_e,.45,16757863)}const H=qe(new _t(.06,.06,4.4,8),c);H.position.y=8.4,L.add(H);const $=qe(new Rc(.25,0),u);$.position.y=6.04,L.add($),i.add(L);for(const J of[-1,1]){const ge=J*5.15,me=-2.86,_e=new yt,Fe=qe(new _t(.12,.28,1.45,8),c,{castShadow:!0});Fe.position.set(ge,.72,me),_e.add(Fe);const Q=qe(new _t(.48,.24,.32,12),c,{castShadow:!0});Q.position.set(ge,1.56,me),_e.add(Q);const ae=lr(e,_e,ge,1.89,me,1.08,16751183);i.add(_e);const oe=new Zs(16743990,38,10,2);oe.position.set(ge*.84,1.98,me+.25),i.add(oe),t.flames.push({sprites:[ae.outer,ae.core],light:oe,base:38,seed:J*4.2,baseScale:ae.baseScale})}const V=new Zs(16761979,48,18,2);V.position.set(0,5.9,.3),i.add(V),t.flames.push({sprites:[],light:V,base:48,seed:9.7}),t.chandelier=L;const ne=new Yu(16767146,145,28,.72,.92,2);ne.position.set(1.2,8.5,3.4),ne.target.position.set(0,1,-.15),ne.castShadow=!0,ne.shadow.mapSize.set(e.fastMode?512:1536,e.fastMode?512:1536),ne.shadow.camera.near=2,ne.shadow.camera.far=22,ne.shadow.bias=-35e-5,ne.shadow.normalBias=.025,ne.shadow.radius=3,i.add(ne,ne.target),t.lights.push(ne);const Y=new Yu(6266623,82,24,.62,.95,2);Y.position.set(-2,5.3,-6.3),Y.target.position.set(.1,1.5,.4),i.add(Y,Y.target),t.lights.push(Y);const re=new Zs(16765346,7,11,2);re.position.set(-2.8,2.9,4.4),i.add(re),t.lights.push(re);const se=Cy(e);i.add(se.group),t.table=se,t.props=Ry(e),i.add(t.props);const Ue=xy();function Pe(J,ge,me,_e,Fe,Q){const ae=new I(...ge),oe=new I(...J),ue=new I().subVectors(oe,ae),te=ue.length(),fe=new _t(me,_e,te,28,1,!0),ye=new Pt({map:Ue,color:Fe,transparent:!0,opacity:Q,depthWrite:!1,blending:Kt,side:sn,toneMapped:!1}),ve=new dt(fe,ye);ve.position.copy(ae).add(oe).multiplyScalar(.5),ve.quaternion.setFromUnitVectors(new I(0,1,0),ue.normalize()),ve.renderOrder=1,i.add(ve),t.beams.push({mesh:ve,baseOpacity:Q})}Pe([0,6.12,.3],[0,1.06,.2],.28,3.6,16760698,.115),Pe([.1,5.3,-6.6],[-1.3,1.1,.2],.16,2.15,7252223,.075),Pe([.1,5.3,-6.6],[1.65,1.1,.8],.12,1.75,7252223,.05);for(const[J,ge,me]of[[-9.5,2.8,-5.6],[9.5,2.8,-5.6],[-8.8,3.7,-3.1],[8.8,3.7,-3.1]]){const _e=new Rs(new Wi({map:e.glowTexture,color:16752726,transparent:!0,opacity:.65,depthWrite:!1,blending:Kt,toneMapped:!1}));_e.position.set(J,ge,me),_e.scale.set(.4,.7,1),i.add(_e)}const $e=e.fastMode?90:230,Je=new Float32Array($e*3),it=new Float32Array($e);for(let J=0;J<$e;J+=1)Je[J*3]=(Math.random()-.5)*16,Je[J*3+1]=.5+Math.random()*6.5,Je[J*3+2]=-5.8+Math.random()*10,it[J]=Math.random()*or;const Z=new It;Z.setAttribute("position",new jt(Je,3));const j=new cd(Z,new wc({map:e.glowTexture,color:16768941,size:.06,transparent:!0,opacity:.42,depthWrite:!1,blending:Kt,sizeAttenuation:!0,toneMapped:!1}));return i.add(j),t.dust={points:j,positions:Je,seeds:it,count:$e},t.update=(J,ge,me)=>{for(let _e=0;_e<t.flames.length;_e+=1){const Fe=t.flames[_e],Q=Math.sin(J*8.4+Fe.seed)*.1+Math.sin(J*17.3+Fe.seed*2.3)*.06+Math.sin(J*3.2+Fe.seed*.7)*.08;if(Fe.light&&(Fe.light.intensity=Fe.base*(1+Q)),Fe.sprites.length>0)for(let ae=0;ae<Fe.sprites.length;ae+=1){const oe=Fe.sprites[ae],ue=Fe.seed+ae*1.7,te=Math.sin(J*11+ue)*.06,fe=1+Math.sin(J*9.2+ue)*.12;oe.userData.baseScale==null&&(oe.userData.baseScale=oe.scale.clone());const ye=oe.userData.baseScale;oe.scale.set(ye.x*(1+te),ye.y*fe,1),oe.material.opacity=(ae===0?.84:.96)+Math.sin(J*14+ue)*.08}}t.table.arcane.rotation.z=-.08+J*.028,t.table.arcane.material.opacity=.54+Math.sin(J*1.3)*.09,t.table.arcaneInner.rotation.z=.08-J*.021,t.table.arcaneInner.material.opacity=.36+Math.sin(J*1.1+1)*.08,t.chandelier.rotation.y=Math.sin(J*.17)*.03,t.chandelier.position.x=Math.sin(J*.55)*.035;for(const _e of t.banners)_e.mesh.rotation.z=Math.sin(J*.65+_e.phase)*.014;for(const _e of t.beams)_e.mesh.material.opacity=_e.baseOpacity*(.9+Math.sin(J*.45+_e.baseOpacity*80)*.1);if(t.dust){const{positions:_e,seeds:Fe,count:Q,points:ae}=t.dust,oe=ae.geometry.attributes.position.array;for(let ue=0;ue<Q;ue+=1){const te=Fe[ue];oe[ue*3]=_e[ue*3]+Math.sin(J*.11+te)*.35,oe[ue*3+1]=_e[ue*3+1]+Math.sin(J*.19+te*1.7)*.22+Math.sin(J*.041+te)*.18,oe[ue*3+2]=_e[ue*3+2]+Math.cos(J*.09+te)*.2}ae.geometry.attributes.position.needsUpdate=!0}},wy(i,t),t}const li=.74,wi=1.11,Iy=li/.77,Ly=wi/.79,pa=xt+.054,gs=5,Xo=-1.035,ma=38,ga={lobby:{position:new I(0,4.72,9.25),target:new I(0,1.55,-.95)},game:{position:new I(0,4.25,8),target:new I(0,1.08,0)}},Ny=.11,Dy=.26,Uy=.035,Fy=.14,Oy=.44,By=.055,zy=.3,Th=1.3,qo=.064,ky=1.62,Hy=2.62,Gy=.09,_a=new Bn().setFromEuler(new xn(-Math.PI/2,0,0));function kt(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e,t){return i+(e-i)*t}function Eh(i){const e=kt(i,0,1);return e*e*(3-2*e)}function Ah(i){return 1-Math.pow(1-kt(i,0,1),3)}const Ch=["A","O","CO","AD","AM","SC","SO","ST","S","E","CA"];function Vy(i){return[...i??[]].sort((e,t)=>{const n=Ch.indexOf(e.categoryCode),s=Ch.indexOf(t.categoryCode);return n!==s?(n<0?99:n)-(s<0?99:s):(e.name??"").localeCompare(t.name??"")})}function Wy(i){var t;let e=i;for(;e!=null;){if(((t=e.userData)==null?void 0:t.seatNumber)!=null)return e.userData.seatNumber;e=e.parent}return null}function Xy(i,e,t){const n=1+(Math.abs(i)+e)%(Aa.length-1);return Aa[n%Aa.length]}function Rh(i,e=1.6){if(i<=0)return[];const t=e<1.05?kt(e/1.35,.24,.9):1;return i===1?[[0,-3.26]]:i===2?[[-2.58*t,-2.64],[2.58*t,-2.64]]:i===3?[[-3.38*t,-2.05],[0,-3.42],[3.38*t,-2.05]]:i===4?[[-3.95*t,-1.45],[-2.1*t,-3.12],[2.1*t,-3.12],[3.95*t,-1.45]]:Array.from({length:i},(n,s)=>{const r=Math.PI+s/(i-1)*Math.PI;return[Math.cos(r)*4.3*t,-1+Math.sin(r)*2.5]})}class qy{constructor(e,{onFirstFrame:t=null,reducedMotion:n=!1,cardBackTextureUrl:s="",quality:r="auto",onFps:a=null}={}){this.canvas=e,this.reducedMotion=n,this.onFirstFrame=t,this.onFps=a,this.width=window.innerWidth,this.height=window.innerHeight,this.time=0,this.lastTimestamp=0,this.fps=0,this._fpsWindowStart=0,this._fpsFrames=0,this.mode="lobby",this.pointer={x:0,y:0},this.pointerTarget={x:0,y:0},this.shake=0,this.magesBySeat=new Map,this.rosterKey="",this.localLayoutSeatNumber=null,this.turnSeatNumber=null,this.targetedSeatNumber=null,this.handCards=new Map,this.handOrder=[],this.handInteraction={hoveredId:"",selectedId:"",draggingId:"",dragNdc:null,responseActive:!1,responseCardIds:new Set},this.onHandFrame=null,this.textureCache=new Map,this.centerState=null,this.diceCaption=null,this.particleCursor=0,this.enemyScreenPositions=new Map,this.seatWorldAnchors=new Map,this.cameraState={position:ga.lobby.position.clone(),target:ga.lobby.target.clone()},this.renderer=new Nd({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$t,this.renderer.toneMapping=Ga,this.renderer.toneMappingExposure=1.045,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=er,this.renderer.setClearColor(198409,1);let o="";try{const u=this.renderer.getContext(),d=u.getExtension("WEBGL_debug_renderer_info");d&&(o=String(u.getParameter(d.UNMASKED_RENDERER_WEBGL)||""))}catch{o=""}this.isSoftwareRenderer=/swiftshader|llvmpipe|software/i.test(o);const l=new URLSearchParams(window.location.search),c=r==="full"||r==="fast"?r:"";this.fastMode=c?c==="fast":l.has("fast")||this.reducedMotion||this.isSoftwareRenderer&&!l.has("hq"),this.usePost=!this.fastMode,this.pixelRatio=this.fastMode?.72:Math.min(window.devicePixelRatio||1,1.55),this.renderer.shadowMap.enabled=!this.fastMode,this.maxAniso=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new Bl,this.camera=new un(ma,this.width/this.height,.05,90),this.camera.position.copy(this.cameraState.position),this.camera.lookAt(this.cameraState.target),this.scene.add(this.camera),this.glowTexture=vy(),this.cardBackTexture=my(this.maxAniso),s&&new Vl().load(s,u=>{var f;u.colorSpace=$t;const d=this.cardBackTexture.image,h=(f=d==null?void 0:d.getContext)==null?void 0:f.call(d,"2d");h&&(h.clearRect(0,0,d.width,d.height),h.drawImage(u.image,0,0,d.width,d.height),this.cardBackTexture.needsUpdate=!0)},void 0,()=>{}),this.cardShadowTexture=yy(this.maxAniso),this.cardShadowGeometry=new Gt(Iy,Ly),this.textureLoader=new Vl,this._buildEnvironmentMap(),this.environment=Py(this.scene,this),this.handLayer=new yt,this.handLayer.name="PlayerHand",this.camera.add(this.handLayer),this.centerCardGroup=new yt,this.scene.add(this.centerCardGroup),this.objectLayer=new yt,this.objectLayer.name="TableObjects",this.scene.add(this.objectLayer),this.tableCardObjects=new Map,this.tableCardOrderBySeat=new Map,this.hoveredTableCardId="",this.handScroll=0,this.handScrollTarget=0,this._buildParticles(),this._buildComposer(),this._onResize=this._onResize.bind(this),this._loop=this._loop.bind(this),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",u=>{u.pointerType!=="touch"&&(this.pointerTarget.x=kt(u.clientX/this.width*2-1,-1,1),this.pointerTarget.y=kt(u.clientY/this.height*2-1,-1,1))}),document.addEventListener("pointerleave",()=>{this.pointerTarget.x=0,this.pointerTarget.y=0}),this._onResize(),this.raf=requestAnimationFrame(this._loop)}_buildEnvironmentMap(){const e=new Bl;e.background=new Ke(198153);const t=[[16766881,12,[0,6.2,.5],[5.5,4.4,1]],[16750162,7,[7,2.4,-1],[3,4,1]],[5741014,7.5,[-6,3.4,-3.5],[4,6,1]],[16754268,7.5,[6,3.1,-4],[4,5,1]],[2782822,3.2,[0,.4,2.5],[12,7,1]],[6937588,2.4,[3.8,1.8,2],[2.2,2.2,1]],[2509980,4,[0,5.6,-7.5],[7,3.2,1]]];for(const[r,a,o,l]of t){const c=new Pt({color:new Ke(r).multiplyScalar(a),side:sn}),u=new dt(new Gt(1,1),c);u.position.set(...o),u.scale.set(...l),u.lookAt(0,1.4,0),e.add(u)}const n=new Xl(this.renderer);n.compileEquirectangularShader();const s=n.fromScene(e,.04,.1,60);this.envRT=s,this.scene.environment=s.texture,this.scene.environmentIntensity=.48,n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())})}_buildParticles(){this.particleCount=520,this.particleLimit=this.fastMode?220:520,this.particlePositions=new Float32Array(520*3),this.particleColors=new Float32Array(520*3),this.particleVelocity=new Float32Array(520*3),this.particleLife=new Float32Array(520),this.particleMaxLife=new Float32Array(520),this.particleBaseColor=new Float32Array(520*3);for(let s=0;s<520;s+=1)this.particlePositions[s*3+1]=-100;const t=new It;t.setAttribute("position",new jt(this.particlePositions,3)),t.setAttribute("color",new jt(this.particleColors,3)),t.setDrawRange(0,this.particleLimit);const n=new wc({map:this.glowTexture,size:this.fastMode?.21:.17,transparent:!0,opacity:.92,vertexColors:!0,blending:Kt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1});this.particles=new cd(t,n),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_applyParticleBudget(e){if(!this.particles)return;const t=e?220:this.particleCount;if(t>this.particleLimit)for(let n=this.particleLimit;n<t;n+=1)this.particleLife[n]=0,this.particlePositions[n*3+1]=-100,this.particleColors[n*3]=0,this.particleColors[n*3+1]=0,this.particleColors[n*3+2]=0;this.particleLimit=t,this.particleCursor%=t,this.particles.geometry.setDrawRange(0,t),this.particles.material.size=e?.21:.17}_buildComposer(){!this.usePost||this.composer||(this.composer=new ay(this.renderer),this.composer.addPass(new oy(this.scene,this.camera)),this.bloomPass=new Ls(new de(this.width,this.height),.29,.54,.87),this.composer.addPass(this.bloomPass),this.composer.addPass(new cy))}setQuality(e){const t=e==="fast";this.fastMode=t,this.usePost=!t,this.pixelRatio=t?.72:Math.min(window.devicePixelRatio||1,1.55);const n=this.renderer.shadowMap.enabled!==!t;this.renderer.shadowMap.enabled=!t,n&&(this.renderer.shadowMap.needsUpdate=!0,this.scene.traverse(s=>{const r=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(const a of r)a.needsUpdate=!0})),this._applyParticleBudget(t),t||this._buildComposer(),this._onResize()}_onResize(){const e=this.canvas.getBoundingClientRect();this.width=Math.max(1,Math.round(e.width||window.innerWidth)),this.height=Math.max(1,Math.round(e.height||window.innerHeight)),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.repositionOpponents();const t=Math.min(window.devicePixelRatio||1,this.pixelRatio);this.renderer.setPixelRatio(t),this.renderer.setSize(this.width,this.height,!1),this.composer&&(this.composer.setPixelRatio(t),this.composer.setSize(this.width,this.height))}setMode(e){this.mode=e}setHandInteraction(e){Object.assign(this.handInteraction,e)}setTurnSeat(e){this.turnSeatNumber=e;for(const[t,n]of this.magesBySeat)n.turn=t===e}setTargetedSeat(e){this.targetedSeatNumber=e;for(const[t,n]of this.magesBySeat)n.targeted=t===e}syncRoster(e,t){var c,u,d;const n=[...e.seats].sort((h,f)=>h.seatNumber-f.seatNumber),s=t??((c=n[0])==null?void 0:c.seatNumber)??null,r=n.map(h=>`${h.seatNumber}:${h.controllerType}:${h.userId}`).join("|")+`#${s}`;if(r===this.rosterKey){for(const h of n){const f=this.magesBySeat.get(h.seatNumber);f&&f.setHandCount(h.handCount??((u=h.hand)==null?void 0:u.length)??0)}return}this.rosterKey=r,this.localLayoutSeatNumber=s;for(const h of this.magesBySeat.values())this.scene.remove(h.root);this.magesBySeat.clear();const a=n.find(h=>h.seatNumber===s)??null,o=n.filter(h=>h.seatNumber!==s);if(a){const h=Mh(this,Aa[0],{variant:a.seatNumber,isLocal:!0,handCount:a.handCount??((d=a.hand)==null?void 0:d.length)??4});this._placeMage(h,a.seatNumber,"local",-3.05,2.86),this.magesBySeat.set(a.seatNumber,h)}const l=Rh(o.length,this.camera.aspect);o.forEach((h,f)=>{var p;const g=Mh(this,Xy(f,f),{variant:h.seatNumber,isLocal:!1,handCount:h.handCount??((p=h.hand)==null?void 0:p.length)??4}),[_,m]=l[f]??[0,-3.2];this._placeMage(g,h.seatNumber,"opponent",_,m),this.magesBySeat.set(h.seatNumber,g)}),this.setTurnSeat(this.turnSeatNumber),this.setTargetedSeat(this.targetedSeatNumber)}_placeMage(e,t,n,s,r){e.root.position.set(s,0,r),e.root.rotation.y=Math.atan2(-s,-.35-r),e.root.userData.seatNumber=t,n==="local"&&(e.root.rotation.y=Math.atan2(0-s,-.35-r),e.root.visible=!1),this.scene.add(e.root)}repositionOpponents(){if(this.localLayoutSeatNumber==null)return;const e=[...this.magesBySeat.keys()].filter(n=>n!==this.localLayoutSeatNumber).sort((n,s)=>n-s);if(e.length===0)return;const t=Rh(e.length,this.camera.aspect);e.forEach((n,s)=>{const r=this.magesBySeat.get(n);if(r==null)return;const[a,o]=t[s]??[0,-3.2];r.root.position.set(a,0,o),r.root.rotation.y=Math.atan2(-a,-.35-o)})}getMage(e){return this.magesBySeat.get(e)??null}getMageChestPosition(e,t=1.42){const n=this.getMage(e);return n?n.root.localToWorld(new I(0,t,.15)):new I(0,1.4,0)}_localEffectPosition(e=1.5){const t=this.camera.aspect<1.05,n=t?-2.15:-2.65,s=kt((t?-.22:-.18)+(e-1.38)*.12,-.42,.04);return this.camera.localToWorld(new I(0,s,n))}getSeatEffectPosition(e,t=1.42){return e===this.localLayoutSeatNumber?this._localEffectPosition(t):this.getMageChestPosition(e,t)}_getLocalCardStart(){return this.camera.updateWorldMatrix(!0,!1),{position:this.camera.localToWorld(new I(0,-.78,-4.62)),quaternion:this.camera.quaternion.clone()}}projectSeat(e,t=2.88){if(e===this.localLayoutSeatNumber){const a=this._localEffectPosition(t-.55).project(this.camera);return{x:(a.x*.5+.5)*this.width,y:(-a.y*.5+.5)*this.height,visible:a.z<1}}const n=this.getMage(e);if(!n)return null;n.root.updateWorldMatrix(!0,!1);const r=n.root.localToWorld(new I(0,t,0)).clone().project(this.camera);return{x:(r.x*.5+.5)*this.width,y:(-r.y*.5+.5)*this.height,visible:r.z>-1&&r.z<1}}projectPoint(e){const t=e.clone().project(this.camera);return{x:(t.x*.5+.5)*this.width,y:(-t.y*.5+.5)*this.height,visible:t.z>-1&&t.z<1}}_normalizePointer(e,t){const n=this.canvas.getBoundingClientRect();return new de((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}_prepareRaycaster(e,t){this.raycaster||(this.raycaster=new Td);const n=this._normalizePointer(e,t);return this.raycaster.setFromCamera(n,this.camera),{raycaster:this.raycaster,ndc:n}}pickHandCard(e,t){const n=this.handOrder.length;if(n===0)return null;const s=this._handMetrics(),r=li/2+.015,a=wi/2+.015,o=[[-r,-a],[r,-a],[r,a],[-r,a]],l=[new I,new I,new I,new I],c=[[0,0],[0,0],[0,0],[0,0]],u=this.canvas.getBoundingClientRect();let d=null;for(let h=0;h<n;h+=1){const f=this.handCards.get(this.handOrder[h]);if(!f)continue;const g=this._handBasePose(h,n,s,this.handScroll),_=Math.cos(g.rotation),m=Math.sin(g.rotation);for(let E=0;E<4;E+=1){const[y,w]=o[E];l[E].set(g.x+y*_-w*m,g.y+y*m+w*_,g.z).applyMatrix4(this.camera.projectionMatrix),c[E][0]=u.left+(l[E].x*.5+.5)*u.width,c[E][1]=u.top+(-l[E].y*.5+.5)*u.height}let p=0,x=!0;for(let E=0;E<4;E+=1){const[y,w]=c[E],[S,A]=c[(E+1)%4],v=(S-y)*(t-w)-(A-w)*(e-y);if(Math.abs(v)<1e-4)continue;const T=v>0?1:-1;if(p===0)p=T;else if(p!==T){x=!1;break}}x&&(d=f)}return d}pickOpponent(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=[];for(const[a,o]of this.magesBySeat)a!==this.localLayoutSeatNumber&&s.push(o.root);const r=n.intersectObjects(s,!0);for(const a of r){const o=Wy(a.object);if(o!=null&&o!==this.localLayoutSeatNumber)return o}return null}isOverPlayArea(e,t){const{raycaster:n}=this._prepareRaycaster(e,t),s=new ci(new I(0,1,0),-xt),r=new I;return n.ray.intersectPlane(s,r)?Math.abs(r.x)<4.25&&Math.abs(r.z)<2.55:!1}ndcToHandWorld(e){const t=gs-.16,n=Math.tan(sr.degToRad(ma/2))*t;return new I(e.x*n*this.camera.aspect,e.y*n+.06,-t)}_getCardTexture(e){if(!e)return Promise.resolve(null);if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.textureLoader.loadAsync(e).then(n=>(n.colorSpace=$t,n.anisotropy=Math.max(4,this.maxAniso),n.needsUpdate=!0,n)).catch(()=>null);return this.textureCache.set(e,t),t}_makeCardMaterial(){return new Pt({color:16777215,transparent:!0,alphaTest:.05,side:sn,toneMapped:!1})}_makeCardShadowMaterial(e=.68){return new Pt({map:this.cardShadowTexture,transparent:!0,opacity:e,depthWrite:!1,toneMapped:!1})}getScreenRectForMesh(e){if(!e)return null;e.updateWorldMatrix(!0,!1);const t=this.canvas.getBoundingClientRect(),n=li/2,s=wi/2,r=[[-n,-s],[n,-s],[n,s],[-n,s]];let a=1/0,o=1/0,l=-1/0,c=-1/0;const u=new I;for(const[d,h]of r){u.set(d,h,0).applyMatrix4(e.matrixWorld).project(this.camera);const f=t.left+(u.x*.5+.5)*t.width,g=t.top+(-u.y*.5+.5)*t.height;a=Math.min(a,f),o=Math.min(o,g),l=Math.max(l,f),c=Math.max(c,g)}return!Number.isFinite(a)||!Number.isFinite(o)?null:{x:a,y:o,width:Math.max(1,l-a),height:Math.max(1,c-o)}}getHandCardScreenRect(e){const t=this.handCards.get(e);if(!t)return null;const n=this.getScreenRectForMesh(t.mesh);return n?{...n,rotation:-4}:null}_createHandCard(e){const t=new dt(new Gt(li,wi),this._makeCardMaterial());t.userData={kind:"hand-card",instanceId:e.instanceId},t.renderOrder=10,t.material.depthTest=!1,t.material.depthWrite=!1;const n=new Rs(new Wi({map:this.glowTexture,color:6540031,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Kt,toneMapped:!1}));n.scale.set(1.28,1.8,1),n.visible=!1,n.renderOrder=4;const s=new dt(this.cardShadowGeometry,this._makeCardShadowMaterial(.66));s.material.depthTest=!1,s.renderOrder=1,this.handLayer.add(s,n,t);const r={instanceId:e.instanceId,card:e,mesh:t,glow:n,shadow:s,position:new I(0,Xo,-gs),targetPosition:new I(0,Xo,-gs),rotation:0,targetRotation:0,scale:1,targetScale:1,zIndex:0,responseUsable:!1,initialized:!1};return this._getCardTexture(e.imageUrl).then(a=>{if(a==null)return;const o=this.handCards.get(e.instanceId);o!=null&&(o.mesh.material.map=a,o.mesh.material.needsUpdate=!0)}),r}setHand(e){var h;const t=Vy(e),n=new Set(this.handOrder),s=new Set(t.map(f=>f.instanceId));for(const[f,g]of[...this.handCards.entries()])s.has(f)||(this.handLayer.remove(g.mesh,g.glow,g.shadow),g.mesh.geometry.dispose(),g.mesh.material.dispose(),g.glow.material.dispose(),g.shadow.material.dispose(),this.handCards.delete(f));for(const f of t){const g=this.handCards.get(f.instanceId);if(g){if(((h=g.card)==null?void 0:h.imageUrl)!==f.imageUrl){const _=f.imageUrl;this._getCardTexture(_).then(m=>{var x;if(m==null)return;const p=this.handCards.get(f.instanceId);p==null||((x=p.card)==null?void 0:x.imageUrl)!==_||(p.mesh.material.map=m,p.mesh.material.needsUpdate=!0)})}g.card=f}else this.handCards.set(f.instanceId,this._createHandCard(f))}this.handOrder=t.map(f=>f.instanceId),s.has(this.handInteraction.hoveredId)||(this.handInteraction.hoveredId=""),s.has(this.handInteraction.selectedId)||(this.handInteraction.selectedId=""),s.has(this.handInteraction.draggingId)||(this.handInteraction.draggingId="");const r=this.handOrder.some(f=>n.has(f));if(n.size===0||!r){this.handScroll=0,this.handScrollTarget=0;return}const a=this.handOrder.filter(f=>!n.has(f));if(a.length===0)return;const o=this._handMetrics();if(o.maxShift<=1e-4)return;const l=a[a.length-1],u=(this.handOrder.indexOf(l)-(this.handOrder.length-1)/2)*o.spacing,d=u+this.handScrollTarget;if(d>o.centerLimit||d<-o.centerLimit){const f=d>o.centerLimit?o.centerLimit-u:-o.centerLimit-u;this.handScrollTarget=kt(f,-o.maxShift,o.maxShift)}}_handMetrics(){const t=Math.tan(sr.degToRad(ma/2))*gs*this.camera.aspect,n=this.handOrder.length,s=kt(t*.16,.28,.48),r=n>1?(n-1)/2*s:0,a=Math.max(.18,t-li*.5-Fy),o=Math.max(0,r-a),l=t*2/Math.max(1,this.width);return{spacing:s,visibleHalfWidth:t,total:n,contentHalf:r,centerLimit:a,maxShift:o,worldPerPixel:l}}_handBasePose(e,t,n,s){const a=(e-(t-1)/2)*n.spacing+s,o=Xo+Math.abs(a)*Ny,l=-gs-Math.abs(a)*Uy,c=-a*Dy;return{x:a,y:o,z:l,rotation:c}}isPointInHandZone(e,t){return-(t/Math.max(1,this.height)*2-1)<-.2}scrollHandByWheel(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=kt(this.handScrollTarget-e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}scrollHandByDragPixels(e){if(this.handOrder.length===0||!Number.isFinite(e))return!1;const t=this._handMetrics();return t.maxShift<=1e-4?!1:(this.handScrollTarget=kt(this.handScrollTarget+e*t.worldPerPixel,-t.maxShift,t.maxShift),!0)}stepHandScroll(e){if(this.handOrder.length===0)return!1;const t=this._handMetrics();if(t.maxShift<=1e-4)return!1;const n=Math.max(.26,t.spacing*2.4);return this.handScrollTarget=kt(this.handScrollTarget-e*n,-t.maxShift,t.maxShift),!0}getHandScrollInfo(){const e=this._handMetrics(),t=e.maxShift>1e-4,n=t?this.handScrollTarget:0,s=t?this.handScroll:0;return{scrollable:t,canPrev:t&&n<e.maxShift-.002,canNext:t&&n>-e.maxShift+.002,progress:t?kt((e.maxShift-s)/(2*e.maxShift),0,1):0}}_updateHand(e){var g;const t=this.handOrder,n=t.length;if(n===0){this.handScroll=0,this.handScrollTarget=0;return}const s=this.handInteraction,r=this._handMetrics();this.handScrollTarget=r.maxShift>1e-4?kt(this.handScrollTarget,-r.maxShift,r.maxShift):0;const a=1-Math.exp(-e*18);this.handScroll+=(this.handScrollTarget-this.handScroll)*a,Math.abs(this.handScrollTarget-this.handScroll)<4e-4&&(this.handScroll=this.handScrollTarget),(g=this.onHandFrame)==null||g.call(this);const o=s.draggingId||s.selectedId||s.hoveredId,l=o?t.indexOf(o):-1,c=s.draggingId&&s.dragNdc?this.ndcToHandWorld(s.dragNdc):null,u=this.camera.aspect,d=Math.tan(sr.degToRad(ma/2))*gs,h=d*u,f=wi/2;for(let _=0;_<n;_+=1){const m=t[_],p=this.handCards.get(m);if(!p)continue;const x=this._handBasePose(_,n,r,this.handScroll);let E=x.x,y=x.y,w=x.z,S=x.rotation,A=1;const v=s.hoveredId===m,T=s.selectedId===m||s.draggingId===m,C=s.draggingId===m;let N=0;if(!C&&!T&&l>=0){const ne=Math.abs(_-l);N=Math.exp(-(ne*ne)/(2*Th*Th)),N<.004&&(N=0)}if(C&&c)E=kt(c.x,-h+.42,h-.42),y=kt(c.y,-d+.52,d-.6),w=c.z,S=0,A=1.07;else if(T)y+=.33,w+=.44,S=0,A=1.4;else if(N>0){const ne=1+Oy*N,Y=Math.sin(x.rotation),re=Math.cos(x.rotation),se=x.x+f*Y,Ue=x.y-f*re,Pe=By*N;E=se-f*ne*Y,y=Ue+Pe+f*ne*re,w=x.z+zy*N,S=x.rotation,A=ne}p.targetPosition.set(E,y,w),p.targetRotation=S,p.targetScale=A,p.zIndex=T?2e3:v?1700:100+_,p.initialized||(this.reducedMotion?(p.position.copy(p.targetPosition),p.rotation=p.targetRotation,p.scale=p.targetScale):(p.position.set(p.targetPosition.x,p.targetPosition.y-.46,p.targetPosition.z+.12),p.rotation=p.targetRotation*.75,p.scale=p.targetScale*.9),p.initialized=!0);const L=1-Math.exp(-e*(C?28:T||v||N>.02?20:17));p.position.lerp(p.targetPosition,L),p.rotation+=(p.targetRotation-p.rotation)*L,p.scale+=(p.targetScale-p.scale)*L,p.mesh.position.copy(p.position),p.mesh.rotation.z=p.rotation;const k=v&&!C&&!s.selectedId?this.pointer.y*.055:0,U=v&&!C&&!s.selectedId?this.pointer.x*.085:0;p.mesh.rotation.x+=(k-p.mesh.rotation.x)*L,p.mesh.rotation.y+=(U-p.mesh.rotation.y)*L,p.mesh.scale.setScalar(p.scale),p.mesh.renderOrder=p.zIndex;const H=p.shadow;H.position.set(p.mesh.position.x+.05*p.scale,p.mesh.position.y-.066*p.scale,p.mesh.position.z-.012),H.rotation.z=p.mesh.rotation.z,H.scale.setScalar(p.scale),H.renderOrder=p.zIndex-.5,H.material.opacity=v||T?.8:.62;const $=s.responseActive&&s.responseCardIds.has(m),V=s.responseActive&&!$&&m!==s.hoveredId&&m!==s.selectedId;if(p.responseUsable=$,p.mesh.material.color.setScalar(V?.42:1),p.mesh.material.opacity=V?.7:1,p.glow.visible=$,$){const ne=.5+Math.sin(this.time*5+_)*.5;p.glow.material.opacity=.42+ne*.28,p.glow.position.copy(p.position),p.glow.position.z-=.035,p.glow.renderOrder=p.zIndex-1,p.glow.scale.set(1.22+ne*.06,1.72+ne*.08,1)}}}async showPlayedCard(e,t){var g,_;if(e==null){this.clearCenterCard();return}if(((_=(g=this.centerState)==null?void 0:g.card)==null?void 0:_.instanceId)===e.instanceId)return;this.clearCenterCard();const n=new dt(new Gt(li,wi),this._makeCardMaterial());n.material.color.setHex(14142905),n.renderOrder=3,this.centerCardGroup.add(n);const s=this.getMage(t),r=t===this.localLayoutSeatNumber,a=r?this._getLocalCardStart():null,o=a?a.position:s?this.getMageChestPosition(t,1.55):new I(0,2.2,-1.2),l=new I(0,xt+.07,-.08),c=new Bn().setFromEuler(new xn(-Math.PI/2,0,0)),u=a?a.quaternion:s?new Bn().setFromEuler(new xn(-.14,s.root.rotation.y,0)):c.clone();n.position.copy(o),n.quaternion.copy(u),n.scale.setScalar(.82);const d=new dt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));d.quaternion.copy(_a),d.position.set(l.x+.055,pa+.001,l.z+.07),d.scale.setScalar(.9),d.renderOrder=2,this.centerCardGroup.add(d);const h={card:e,actorSeatNumber:t,mesh:n,shadow:d,elapsed:0,duration:this.reducedMotion?1:.76,start:o.clone(),finalPosition:l,startQuaternion:u,finalQuaternion:c,arrived:!1};if(this.centerState=h,s){s.cast(1);const m=r?this.getSeatEffectPosition(t,1.6):this.getMageChestPosition(t,2.55);this.spawnBurst(m,s.palette.glow,12,{upward:!0,speed:.65,duration:.65})}const f=await this._getCardTexture(e.imageUrl);this.centerState===h&&f&&(n.material.map=f,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}clearCenterCard(){this.centerState&&(this.centerCardGroup.remove(this.centerState.mesh,this.centerState.shadow),this.centerState.mesh.geometry.dispose(),this.centerState.mesh.material.dispose(),this.centerState.shadow.material.dispose(),this.centerState=null)}refreshCenterCard(e){var s,r;const t=this.centerState;if(t==null||e==null||((s=t.card)==null?void 0:s.instanceId)!==e.instanceId||((r=t.card)==null?void 0:r.imageUrl)===e.imageUrl)return;t.card=e;const n=e.imageUrl;this._getCardTexture(n).then(a=>{var o;a==null||this.centerState!==t||((o=t.card)==null?void 0:o.imageUrl)!==n||(t.mesh.material.map=a,t.mesh.material.color.setHex(16777215),t.mesh.material.needsUpdate=!0)})}_updateCenterCard(e){const t=this.centerState;if(!t)return;t.elapsed+=e;const n=kt(t.elapsed/t.duration,0,1),s=Ah(n);if(t.mesh.position.lerpVectors(t.start,t.finalPosition,s),t.mesh.position.y+=Math.sin(n*Math.PI)*.82,t.mesh.quaternion.slerpQuaternions(t.startQuaternion,t.finalQuaternion,Eh(n)),t.mesh.rotation.z+=Math.sin(n*Math.PI)*.1,t.mesh.scale.setScalar(wh(.82,1,s)),t.shadow){const r=Eh(kt((n-.12)/.72,0,1));t.shadow.material.opacity=r*.8,t.shadow.position.set(t.finalPosition.x+.055+(1-r)*.05,pa+.001,t.finalPosition.z+.07+(1-r)*.05),t.shadow.scale.setScalar(wh(.88,1.04,r))}!t.arrived&&n>=1&&(t.arrived=!0,this.spawnBurst(t.finalPosition.clone().add(new I(0,.12,0)),16766083,16,{upward:!0,speed:.6,duration:.55}))}_getObjectAnchor(e){if(e===this.localLayoutSeatNumber)return this.camera.aspect<1.05?new I(-.85,xt+qo,.05):new I(-1.85,xt+qo,.05);const t=this.getMage(e);if(!t)return null;const n=t.root.position.x,s=t.root.position.z,r=Math.hypot(n,s)||1,a=Math.min(ky,Math.max(.45,r-.2));return new I(n-n/r*a,xt+qo,s-s/r*a)}_createTableObject(e,t){var d;const n=new dt(new Gt(li,wi),this._makeCardMaterial());n.userData={kind:"table-object",instanceId:e.instanceId,seatNumber:t},n.material.color.setHex(14142905);const s=this.getMage(t),r=t===this.localLayoutSeatNumber?this._getLocalCardStart():null,a=r?r.position:s?this.getMageChestPosition(t,1.55):new I(0,xt+.5,-1.2),o=r?r.quaternion:s?new Bn().setFromEuler(new xn(-.14,s.root.rotation.y,0)):_a.clone();n.position.copy(a),n.quaternion.copy(o),n.scale.setScalar(.62),n.renderOrder=20,this.objectLayer.add(n);const l=new dt(new Gt(1,1),new Pt({map:this.glowTexture,color:((d=s==null?void 0:s.palette)==null?void 0:d.glow)??15121778,transparent:!0,opacity:0,depthWrite:!1,blending:Kt,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.renderOrder=12,this.objectLayer.add(l);const c=new dt(this.cardShadowGeometry,this._makeCardShadowMaterial(0));c.quaternion.copy(_a),c.position.set(a.x,pa,a.z),c.renderOrder=11,c.visible=!1,this.objectLayer.add(c);const u={card:e,seatNumber:t,mesh:n,glow:l,shadow:c,position:a.clone(),targetPosition:a.clone(),scale:.62,targetScale:.74,glowOpacity:0};return this._getCardTexture(e.imageUrl).then(h=>{if(h==null)return;const f=this.tableCardObjects.get(e.instanceId);f==null||f.mesh!==n||(n.material.map=h,n.material.color.setHex(16777215),n.material.needsUpdate=!0)}),u}_disposeTableObject(e){this.objectLayer.remove(e.mesh,e.glow,e.shadow),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.glow.geometry.dispose(),e.glow.material.dispose(),e.shadow.material.dispose()}setTableObjects(e){var s;const t=new Set,n=new Map;for(const r of e??[]){const a=[];for(const o of r.cards??[]){if((o==null?void 0:o.instanceId)==null)continue;t.add(o.instanceId);let l=this.tableCardObjects.get(o.instanceId);if(l){if(((s=l.card)==null?void 0:s.imageUrl)!==o.imageUrl){const c=o.imageUrl;this._getCardTexture(c).then(u=>{var h;if(u==null)return;const d=this.tableCardObjects.get(o.instanceId);d!==l||((h=d.card)==null?void 0:h.imageUrl)!==c||(l.mesh.material.map=u,l.mesh.material.color.setHex(16777215),l.mesh.material.needsUpdate=!0)})}l.card=o,l.seatNumber!==r.seatNumber&&(l.seatNumber=r.seatNumber,l.mesh.userData.seatNumber=r.seatNumber)}else l=this._createTableObject(o,r.seatNumber),this.tableCardObjects.set(o.instanceId,l);a.push(l)}a.length>0&&n.set(r.seatNumber,a)}for(const[r,a]of[...this.tableCardObjects.entries()])t.has(r)||(this._disposeTableObject(a),this.tableCardObjects.delete(r));this.tableCardOrderBySeat=n,t.has(this.hoveredTableCardId)||(this.hoveredTableCardId="")}setTableHover(e){this.hoveredTableCardId=e||""}pickTableCard(e,t){var c,u;const{raycaster:n}=this._prepareRaycaster(e,t),s=[],r=new Map;for(const d of this.tableCardObjects.values())d.mesh.visible&&(s.push(d.mesh),r.set(d.mesh,d));if((c=this.centerState)!=null&&c.mesh&&s.push(this.centerState.mesh),s.length===0)return null;const a=n.intersectObjects(s,!1);if(a.length===0)return null;const o=a[0].object;if(((u=this.centerState)==null?void 0:u.mesh)===o)return{card:this.centerState.card,ownerSeatNumber:this.centerState.actorSeatNumber??null,source:"played",mesh:o,screenRect:this.getScreenRectForMesh(o)};const l=r.get(o);return l?{card:l.card,ownerSeatNumber:l.seatNumber,source:"object",mesh:o,screenRect:this.getScreenRectForMesh(o)}:null}_updateTableObjects(e){var t;for(const[n,s]of this.tableCardOrderBySeat){if(s.length===0)continue;const r=this._getObjectAnchor(n);if(r==null)continue;const a=s.length,l=n===this.localLayoutSeatNumber&&this.camera.aspect<1.05?a<=2?.68:a<=4?.58:a<=6?.5:.45:1,c=(a<=2?.8:a<=4?.74:a<=6?.68:a<=8?.62:.55)*l,u=li*c,d=u*.88,h=a<=1?0:Math.max(.14,Math.min(d,(Hy-u)/(a-1))),f=this.getMage(n);for(let g=0;g<a;g+=1){const _=s[g],m=this.hoveredTableCardId===_.card.instanceId,p=r.x+(g-(a-1)/2)*h,x=r.y+g*.006+(m?Gy:0);_.targetPosition.set(p,x,r.z),_.targetScale=c*(m?1.08:1);const E=1-Math.exp(-e*(m?14:9));_.position.lerp(_.targetPosition,E),_.scale+=(_.targetScale-_.scale)*E,_.mesh.position.copy(_.position),_.mesh.scale.setScalar(_.scale),_.mesh.quaternion.slerp(_a,1-Math.exp(-e*8)),_.mesh.renderOrder=m?60:20+g;const y=_.position.distanceTo(_.targetPosition),S=kt(1-y/.7,0,1)*(m?.34:.2);_.glowOpacity+=(S-_.glowOpacity)*(1-Math.exp(-e*8)),((t=f==null?void 0:f.palette)==null?void 0:t.glow)!=null&&_.glow.material.color.setHex(f.palette.glow),_.glow.material.opacity=_.glowOpacity,_.glow.position.set(_.position.x,xt+.05,_.position.z),_.glow.scale.set(li*_.scale*2.1,wi*_.scale*1.8,1);const A=kt(1-y/.85,0,1);_.shadow.visible=A>.01,_.shadow.position.set(p+.052,pa+g*.0015,r.z+.07),_.shadow.scale.setScalar(c*(m?1.06:.98)),_.shadow.material.opacity=A*(m?.78:.68)}}}setSeatGlow(e,t){const n=this.getMage(e);n&&n.cast(t)}inferTone(e){const t=`${(e==null?void 0:e.name)??""} ${(e==null?void 0:e.cardId)??""}`.toLowerCase();if(/fire|flame|feu|inferno|burn|brul|dragon/.test(t))return 16747069;if(/ice|frost|glace|gel|froid|cold|freeze/.test(t))return 8315903;if(/acid|poison|venin|venom|peste|plague/.test(t))return 9298537;if(/lightning|electric|eclair|orage|storm|tempete|foudre/.test(t))return 9160959;if(/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(t))return 12483583;if(/heal|soin|potion|vital|energy|energie|resurrect/.test(t))return 8843182;if(/shield|protection|robe|anneau|ring|resistance|armure|sanctuaire/.test(t))return 15977853;switch(e==null?void 0:e.categoryCode){case"AD":return 16744261;case"AM":return 16735338;case"A":return 8381094;case"O":return 15121778;case"CA":return 7589887;case"SO":return 11110399;case"E":return 16765818;case"SC":return 12159231;default:return 10346495}}triggerCardEffect(e,t,n=[]){const s=this.getMage(t);s&&s.cast(1);const r=this.inferTone(e),a=n.length>0?n:[t];for(const o of a){if(!this.getMage(o))continue;const c=o===this.localLayoutSeatNumber,u=this.getSeatEffectPosition(o,1.52);this.spawnBurst(u,r,26,{upward:/heal|soin|potion|vital|energy|energie/i.test((e==null?void 0:e.name)??""),speed:1.15,duration:.9}),c?this.spawnRing(u,r,.065,.58,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(o,u),r,.55,.7)}}triggerDamage(e,t){const n=this.getMage(e);n&&n.hurt();const s=e===this.localLayoutSeatNumber,r=this.getSeatEffectPosition(e,1.38);this.spawnBurst(r,16735043,Math.min(46,22+t*2),{speed:1.35,duration:.95}),this.spawnBurst(r.clone().add(new I(0,.2,0)),16765850,8,{speed:.8,duration:.65}),s?this.spawnRing(r,16736840,.085,.68,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,r),16736840,.72,.75),this.shake=Math.min(1,this.shake+.55)}triggerHeal(e,t){const n=e===this.localLayoutSeatNumber,s=this.getSeatEffectPosition(e,1.45);this.spawnBurst(s,7598240,Math.min(42,18+t*2),{upward:!0,speed:.8,duration:1.1}),this.spawnBurst(s.clone().add(new I(0,.25,0)),16769953,10,{upward:!0,speed:.55,duration:.9}),n?this.spawnRing(s,8188074,.065,.72,{billboard:!0}):this.spawnRing(this._getTargetRingPosition(e,s),8188074,.6,.82)}_getTargetRingPosition(e,t){const n=this._getObjectAnchor(e);return n!=null?new I(n.x,xt+.062,n.z):new I((t==null?void 0:t.x)??0,xt+.062,(t==null?void 0:t.z)??0)}spawnRing(e,t,n=.8,s=.6,{billboard:r=!1}={}){const a=new Pt({color:t,transparent:!0,opacity:.75,blending:Kt,depthWrite:!1,side:sn,toneMapped:!1}),o=new dt(new Mr(.18,.23,40),a);r?o.quaternion.copy(this.camera.quaternion):o.rotation.x=-Math.PI/2,o.position.copy(e),o.userData={kind:"ring",age:0,duration:s,grow:n},this.scene.add(o),this.rings??(this.rings=[]),this.rings.push(o)}spawnBurst(e,t,n=20,{speed:s=1,duration:r=.8,upward:a=!1}={}){const o=new Ke(t);for(let l=0;l<n;l+=1){const c=this.particleCursor;this.particleCursor=(this.particleCursor+1)%this.particleLimit;const u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1),h=s*(.3+Math.random()*.9),f=Math.sin(d)*Math.cos(u)*h,g=Math.sin(d)*Math.sin(u)*h,_=a?Math.abs(Math.cos(d))*h*.85+.25:Math.cos(d)*h*.55+.36;this.particlePositions[c*3]=e.x+(Math.random()-.5)*.15,this.particlePositions[c*3+1]=e.y+(Math.random()-.5)*.18,this.particlePositions[c*3+2]=e.z+(Math.random()-.5)*.15,this.particleVelocity[c*3]=f,this.particleVelocity[c*3+1]=_,this.particleVelocity[c*3+2]=g,this.particleLife[c]=r*(.62+Math.random()*.48),this.particleMaxLife[c]=this.particleLife[c],this.particleBaseColor[c*3]=o.r,this.particleBaseColor[c*3+1]=o.g,this.particleBaseColor[c*3+2]=o.b}}_updateParticles(e){const t=this.particlePositions,n=this.particleColors;for(let s=0;s<this.particleLimit;s+=1){const r=this.particleLife[s];if(r<=0){n[s*3]=0,n[s*3+1]=0,n[s*3+2]=0;continue}const a=r-e;this.particleLife[s]=a;const o=Math.exp(-e*1.9);this.particleVelocity[s*3+1]-=e*1.3,this.particleVelocity[s*3]*=o,this.particleVelocity[s*3+1]*=o,this.particleVelocity[s*3+2]*=o,t[s*3]+=this.particleVelocity[s*3]*e,t[s*3+1]+=this.particleVelocity[s*3+1]*e,t[s*3+2]+=this.particleVelocity[s*3+2]*e;const l=Math.max(0,a/this.particleMaxLife[s]),c=.75+Math.sin(this.time*24+s*7.3)*.25;n[s*3]=this.particleBaseColor[s*3]*l*c,n[s*3+1]=this.particleBaseColor[s*3+1]*l*c,n[s*3+2]=this.particleBaseColor[s*3+2]*l*c}if(this.particles.geometry.attributes.position.needsUpdate=!0,this.particles.geometry.attributes.color.needsUpdate=!0,this.rings)for(let s=this.rings.length-1;s>=0;s-=1){const r=this.rings[s];r.userData.age+=e;const a=kt(r.userData.age/r.userData.duration,0,1),o=r.userData.grow,l=1+Ah(a)*o*7.5;r.scale.setScalar(l),r.material.opacity=(1-a)*.75,a>=1&&(this.scene.remove(r),r.geometry.dispose(),r.material.dispose(),this.rings.splice(s,1))}}_updateCamera(e){const t=ga[this.mode]??ga.lobby,n=1-Math.exp(-e*2.1);this.cameraState.position.lerp(t.position,n),this.cameraState.target.lerp(t.target,n),this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*Math.min(1,e*2.8),this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*Math.min(1,e*2.8);const s=this.reducedMotion?0:this.pointer.x*.28,r=this.reducedMotion?0:-this.pointer.y*.14,a=this.shake,o=Math.sin(this.time*62)*.05*a,l=Math.cos(this.time*48)*.035*a;this.shake=Math.max(0,this.shake-e*2.5),this.camera.position.set(this.cameraState.position.x+s+o,this.cameraState.position.y+r+l,this.cameraState.position.z);const c=this.cameraState.target;this.camera.lookAt(c.x+s*.12,c.y+r*.15,c.z)}_sampleFps(e){if(this._fpsWindowStart===0||document.hidden){this._fpsWindowStart=e,this._fpsFrames=0;return}this._fpsFrames+=1;const t=e-this._fpsWindowStart;if(t>2500){this._fpsWindowStart=e,this._fpsFrames=0;return}if(t>=500){const n=this._fpsFrames*1e3/t;this._fpsWindowStart=e,this._fpsFrames=0,this.fps=n,this.onFps&&this.onFps(n)}}_loop(e){var n;this.raf=requestAnimationFrame(this._loop),this._sampleFps(e);const t=this.lastTimestamp===0?1/60:Math.min(.05,(e-this.lastTimestamp)/1e3);this.lastTimestamp=e,this.time+=t,this._updateCamera(t),this.environment.update(this.time,t,this.pointer);for(const s of this.magesBySeat.values())s.update(this.time,t);this._updateHand(t),this._updateCenterCard(t),this._updateTableObjects(t),this._updateParticles(t),this.usePost&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),this.firstFrameSent||(this.firstFrameSent=!0,(n=this.onFirstFrame)==null||n.call(this))}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}const $l=844/1264,va=1,Yo=1/$l,$o=32,Ys=5,Yy=620,Ph=1.012,Jo=new WeakMap;function Ei(i,e,t){return Math.max(e,Math.min(t,i))}function _s(i,e,t){return i+(e-i)*t}function $y(i){const e=Ei(i,0,1);return 1-Math.pow(1-e,3)}function Jy(i,e,t){const n=new gd,s=i/2,r=e/2,a=Math.min(t,s,r);return n.moveTo(-s+a,-r),n.lineTo(s-a,-r),n.quadraticCurveTo(s,-r,s,-r+a),n.lineTo(s,r-a),n.quadraticCurveTo(s,r,s-a,r),n.lineTo(-s+a,r),n.quadraticCurveTo(-s,r,-s,r-a),n.lineTo(-s,-r+a),n.quadraticCurveTo(-s,-r,-s+a,-r),n}function Ky(i){if(i==null||typeof i!="object")return null;if(Jo.has(i))return Jo.get(i);try{const e=i.naturalWidth||i.width,t=i.naturalHeight||i.height;if(!e||!t)return null;const n=Math.min(1,512/Math.max(e,t)),s=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n)),a=document.createElement("canvas");a.width=s,a.height=r;const o=a.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.clearRect(0,0,s,r),o.drawImage(i,0,0,s,r);const l=o.getImageData(0,0,s,r).data;let c=s,u=r,d=-1,h=-1;for(let g=0;g<r;g+=1)for(let _=0;_<s;_+=1)l[(g*s+_)*4+3]<=200||(_<c&&(c=_),_>d&&(d=_),g<u&&(u=g),g>h&&(h=g));const f=d<0?null:{width:(d-c+1)/s,height:(h-u+1)/r};return Jo.set(i,f),f}catch{return null}}class Zy{constructor(e,{backTextureUrl:t="",onRequestClose:n=null}={}){this.canvas=e,this.backTextureUrl=t,this.onRequestClose=n,this.isOpen=!1,this.currentCard=null,this.raf=0,this.lastTime=0,this.width=0,this.height=0,this.visibleH=3,this.visibleW=5,this.baseScale=1,this.zoom=1,this.zoomTarget=1,this.yaw=-.16,this.pitch=.03,this.yawTarget=-.16,this.pitchTarget=.03,this.fly=null,this.drag=null,this.pointerOverCard=!1,this.textureCache=new Map,this.raycaster=new Td,this.pointer=new de,this.renderer=new Nd({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=$t,this.renderer.toneMapping=On,this.scene=new Bl,this.camera=new un($o,1,.1,30),this.camera.position.set(0,0,Ys),this.camera.lookAt(0,0,0),this.keyLight=new Bo(16773590,3.2),this.keyLight.position.set(2.4,3.4,6),this.rimLight=new Bo(8369919,2),this.rimLight.position.set(-4,1.2,2.4),this.fillLight=new Bo(16757611,.9),this.fillLight.position.set(1.5,-3.2,4),this.scene.add(new jm(12571903,1.5),this.keyLight,this.rimLight,this.fillLight),this.cardRoot=new yt,this.cardSpin=new yt,this.cardSpin.rotation.order="YXZ",this.cardRoot.add(this.cardSpin),this.scene.add(this.cardRoot);const s=.005,r=.0015,a=Jy(va*.98,Yo*.99,.05),o=new Cc(a,{depth:s,bevelEnabled:!0,bevelThickness:r,bevelSize:0,bevelSegments:2,steps:1});o.computeBoundingBox(),o.translate(0,0,-(o.boundingBox.min.z+o.boundingBox.max.z)/2),o.computeBoundingBox();const l=o.boundingBox.max.z+5e-4;this.coreMaterial=new wt({color:727862,roughness:.52,metalness:.18}),this.coreMesh=new dt(o,this.coreMaterial),this.coreMesh.renderOrder=0;const c=new Gt(va,Yo);this.frontMaterial=new Pt({color:858930,transparent:!1,alphaTest:.5,depthWrite:!0,toneMapped:!1,side:fi}),this.frontMesh=new dt(c,this.frontMaterial),this.frontMesh.position.z=l,this.frontMesh.renderOrder=2,this.frontMesh.visible=!1,this.backMaterial=new Pt({color:858930,transparent:!1,alphaTest:.5,depthWrite:!0,toneMapped:!1,side:fi}),this.backMesh=new dt(c,this.backMaterial),this.backMesh.position.z=-l,this.backMesh.rotation.y=Math.PI,this.backMesh.renderOrder=1,this.backMesh.visible=!1,this.cardSpin.add(this.coreMesh,this.frontMesh,this.backMesh),this.cardRoot.scale.setScalar(this.baseScale),this._loadBackTexture(),this._onPointerDown=this._onPointerDown.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onPointerUp=this._onPointerUp.bind(this),this._onPointerCancel=this._onPointerCancel.bind(this),this._onPointerLeave=this._onPointerLeave.bind(this),this._onWheel=this._onWheel.bind(this),this._onWindowResize=this._onWindowResize.bind(this),e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("pointercancel",this._onPointerCancel),e.addEventListener("pointerleave",this._onPointerLeave),e.addEventListener("wheel",this._onWheel,{passive:!1}),e.addEventListener("contextmenu",u=>u.preventDefault()),window.addEventListener("resize",this._onWindowResize),typeof ResizeObserver=="function"&&(this.resizeObserver=new ResizeObserver(()=>{this.isOpen&&this._resize()}),this.resizeObserver.observe(e))}_loadTexture(e,t,n=null){if(!e)return;let s=this.textureCache.get(e);s==null&&(s={texture:null,failed:!1,callbacks:[]},this.textureCache.set(e,s),new Vl().load(e,a=>{a.colorSpace=$t,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),a.needsUpdate=!0,s.texture=a;const o=s.callbacks.splice(0);for(const l of o)l(a)},void 0,()=>{s.failed=!0;const a=s.callbacks.splice(0);for(const o of a)o(null);n&&n()})),s.texture!=null?t(s.texture):s.failed?n&&n():s.callbacks.push(t)}_loadBackTexture(){this.backTextureUrl&&(this._applyBack=e=>{if(e==null)return;const t=e.image,n=(t==null?void 0:t.naturalWidth)||(t==null?void 0:t.width)||0,s=(t==null?void 0:t.naturalHeight)||(t==null?void 0:t.height)||0;if(n>0&&s>0){const r=Math.min(.02,8/n),a=Math.min(.02,8/s);e.wrapS=Nn,e.wrapT=Nn,e.repeat.set(1-r*2,1-a*2),e.offset.set(r,a),e.needsUpdate=!0}this.backMaterial.map=e,this.backMaterial.color.setHex(16777215),this.backMaterial.needsUpdate=!0,this._fitFaceToCard(this.backMesh,e),this.backMesh.visible=!0},this._loadTexture(this.backTextureUrl,this._applyBack))}_fitFaceToCard(e,t){const n=Ky(t==null?void 0:t.image);if(n==null||n.width<=0||n.height<=0){e.scale.set(1.17,1.13,1);return}e.scale.set(Math.min(1.35,Ph/n.width),Math.min(1.35,Ph/n.height),1)}_setFrontCard(e){this.frontMesh.visible=!1,this.frontMesh.scale.set(1,1,1),this.frontMaterial.map=null,this.frontMaterial.color.setHex(858930),this.frontMaterial.needsUpdate=!0,e!=null&&e.imageUrl&&this._loadTexture(e.imageUrl,t=>{t!=null&&(!this.isOpen||this.currentCard!==e||(this.frontMaterial.map=t,this.frontMaterial.color.setHex(16777215),this.frontMaterial.needsUpdate=!0,this._fitFaceToCard(this.frontMesh,t),this.frontMesh.visible=!0))})}_onWindowResize(){this.isOpen&&this._resize()}_resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),n=Math.max(1,Math.round(e.height||window.innerHeight));(t!==this.width||n!==this.height)&&(this.width=t,this.height=n,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix());const s=Math.tan(sr.degToRad($o/2))*Ys;this.visibleH=s*2,this.visibleW=this.visibleH*this.camera.aspect;const r=Math.min(this.visibleH*.8,this.visibleW*.84/$l);this.baseScale=r/Yo}_pixelsPerUnit(e=Ys){const t=2*Math.tan(sr.degToRad($o/2))*e;return this.height/t}_pointerNdc(e,t){const n=this.canvas.getBoundingClientRect();return this.pointer.set((e-n.left)/Math.max(1,n.width)*2-1,-((t-n.top)/Math.max(1,n.height))*2+1),this.pointer}_hitsCard(e,t){this.scene.updateMatrixWorld(!0),this.raycaster.setFromCamera(this._pointerNdc(e,t),this.camera);const n=[this.frontMesh,this.backMesh,this.coreMesh].filter(s=>s.visible);return n.length===0?!1:this.raycaster.intersectObjects(n,!1).length>0}_setCursor(e){this.canvas.style.cursor!==e&&(this.canvas.style.cursor=e)}_onPointerDown(e){if(!this.isOpen||e.button!==0&&e.pointerType!=="touch"||this.drag!=null)return;e.preventDefault();const t=this._hitsCard(e.clientX,e.clientY);this.drag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startYaw:this.yawTarget,startPitch:this.pitchTarget,moved:!1,downOnCard:t},this.pointerOverCard=t;try{this.canvas.setPointerCapture(e.pointerId)}catch{}this._setCursor("grabbing")}_onPointerMove(e){if(!this.isOpen)return;if(this.drag==null){this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default");return}if(e.pointerId!==this.drag.pointerId)return;const t=e.clientX-this.drag.startX,n=e.clientY-this.drag.startY;!this.drag.moved&&Math.hypot(t,n)>5&&(this.drag.moved=!0),this.drag.moved&&(this.yawTarget=this.drag.startYaw+t*.0085,this.pitchTarget=Ei(this.drag.startPitch+n*.0065,-.95,.95))}_endDrag(e,t){var s;if(this.drag==null||e.pointerId!==this.drag.pointerId)return;const n=this.drag;this.drag=null;try{this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId)}catch{}this.pointerOverCard=this._hitsCard(e.clientX,e.clientY),this._setCursor(this.pointerOverCard?"grab":"default"),!(!t||n.moved)&&(n.downOnCard?this.flip():(s=this.onRequestClose)==null||s.call(this))}_onPointerUp(e){this._endDrag(e,!0)}_onPointerCancel(e){this._endDrag(e,!1)}_onPointerLeave(){this.drag==null&&this._setCursor("default")}_onWheel(e){if(!this.isOpen)return;e.preventDefault();const t=Math.sign(e.deltaY||0);t!==0&&(this.zoomTarget=Ei(this.zoomTarget-t*.075,.82,1.22))}flip(){if(!this.isOpen)return;if(Math.cos(this.yaw)>=0){const t=Math.round((this.yawTarget-Math.PI)/(Math.PI*2));this.yawTarget=Math.PI+t*Math.PI*2}else{const t=Math.round(this.yawTarget/(Math.PI*2));this.yawTarget=t*Math.PI*2}this.pitchTarget=0,this.zoomTarget=1}rotate(e=0,t=0){this.isOpen&&(this.yawTarget+=e,this.pitchTarget=Ei(this.pitchTarget+t,-.95,.95))}handleKey(e){if(!this.isOpen)return!1;switch(e.key){case"ArrowLeft":return this.rotate(.24,0),!0;case"ArrowRight":return this.rotate(-.24,0),!0;case"ArrowUp":return this.rotate(0,.12),!0;case"ArrowDown":return this.rotate(0,-.12),!0;case" ":case"Enter":return this.flip(),!0;case"+":case"=":return this.zoomTarget=Ei(this.zoomTarget+.08,.82,1.22),!0;case"-":case"_":return this.zoomTarget=Ei(this.zoomTarget-.08,.82,1.22),!0;default:return!1}}open(e,t=null){if(!e)return;this.currentCard=e,this.isOpen=!0,this.drag=null,this.pointerOverCard=!1,this._resize(),this._setFrontCard(e),this.zoom=1,this.zoomTarget=1,this.yawTarget=-.16,this.pitchTarget=.03;const n=-.55,s=Ys-n,r=this._pixelsPerUnit(s),a=this.baseScale*va*this._pixelsPerUnit(Ys),o=t!=null&&Number.isFinite(t.x)&&Number.isFinite(t.y),l=o&&t.width>0?t.width:a*.3,c=o?t.x+(t.width||0)/2:this.width/2,u=o?t.y+(t.height||(t.width?t.width/$l:0))/2:this.height*.74,d=Ei(l/Math.max(1,va*this.baseScale*r),.06,.72);this.fly={startedAt:performance.now(),duration:Yy,startX:(c-this.width/2)/r,startY:-(u-this.height/2)/r,startZ:n,startScaleFactor:d,startYaw:.08,startPitch:.05},this.yaw=this.fly.startYaw,this.pitch=this.fly.startPitch,this.cardRoot.position.set(this.fly.startX,this.fly.startY,n),this.cardRoot.scale.setScalar(this.baseScale*this.fly.startScaleFactor),this.cardSpin.rotation.set(this.pitch,this.yaw,0),this._setCursor("default"),this._startLoop()}close(){this.isOpen=!1,this.currentCard=null,this.fly=null,this.drag=null,this.raf&&(cancelAnimationFrame(this.raf),this.raf=0),this._setCursor("default")}_startLoop(){if(this.raf)return;this.lastTime=performance.now();const e=t=>{if(!this.isOpen){this.raf=0;return}this.raf=requestAnimationFrame(e);const n=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t,this._update(t,n),this.renderer.render(this.scene,this.camera)};this.raf=requestAnimationFrame(e)}_update(e,t){let n;if(this.fly!=null){const s=Ei((e-this.fly.startedAt)/this.fly.duration,0,1),r=$y(s);this.cardRoot.position.set(_s(this.fly.startX,0,r),_s(this.fly.startY,0,r),_s(this.fly.startZ,0,r)),this.yaw=_s(this.fly.startYaw,this.yawTarget,r),this.pitch=_s(this.fly.startPitch,this.pitchTarget,r),this.zoom=1,n=_s(this.baseScale*this.fly.startScaleFactor,this.baseScale,r),s>=1&&(this.fly=null,this.yaw=this.yawTarget,this.pitch=this.pitchTarget)}else{const s=1-Math.exp(-t*11);this.cardRoot.position.set(0,0,0),this.yaw+=(this.yawTarget-this.yaw)*s,this.pitch+=(this.pitchTarget-this.pitch)*s,this.zoom+=(this.zoomTarget-this.zoom)*s,n=this.baseScale*this.zoom}this.cardRoot.scale.setScalar(n),this.cardSpin.rotation.set(this.pitch,this.yaw,0)}}const Dc="emerlaus.language",Qy="en",jy={"document.title":["Emmerlaüs — Dungeon Table | MTLSPLAT","Emmerlaüs — Table du donjon | MTLSPLAT"],"document.description":["Emmerlaüs: Duel of Mages, reimagined as a candlelit 3D dungeon card table with living mages, arcane effects and online duels.","Emmerlaüs : Duel de mages, réinventé en une table de cartes 3D éclairée aux bougies, avec des mages vivants, des effets arcaniques et des duels en ligne."],"a11y.backToMtlsplat":["Back to MTLSPLAT","Retour à MTLSPLAT"],"a11y.tableControls":["Table controls","Contrôles de la table"],"a11y.gameLobby":["Game lobby","Salon de jeu"],"a11y.roomDetails":["Room details","Détails de la salle"],"a11y.playersAtTable":["Players at the table","Joueurs à la table"],"a11y.dungeonTable":["The Dungeon Table","La table du donjon"],"a11y.opponents":["Opponents","Adversaires"],"a11y.chronicle":["Chronicle","Chronique"],"a11y.chroniclePlayers":["Players in the chronicle","Joueurs dans la chronique"],"a11y.activeObjects":["Your active object cards","Vos objets actifs"],"a11y.discardZone":["Discard zone","Zone de défausse"],"a11y.browseHand":["Browse hand","Parcourir la main"],"a11y.cardInspection":["Card inspection","Inspection de carte"],"a11y.inspectCanvas":["3D card viewer. Drag to rotate, click the card to flip it, click outside the card or press Escape to close.","Visionneuse 3D de carte. Faites glisser pour pivoter, cliquez sur la carte pour la retourner, cliquez en dehors ou appuyez sur Échap pour fermer."],"a11y.inspectCanvasCard":["{name} card in 3D. Drag to rotate, click the card to flip it, click outside the card or press Escape to close.","Carte {name} en 3D. Faites glisser pour pivoter, cliquez sur la carte pour la retourner, cliquez en dehors ou appuyez sur Échap pour fermer."],"a11y.language":["Language","Langue"],"a11y.languageEnglish":["English","Anglais"],"a11y.languageFrench":["French","Français"],"top.dungeonTable":["THE DUNGEON TABLE","LA TABLE DU DONJON"],"top.awaitingParty":["AWAITING THE PARTY","EN ATTENTE DE LA COMPAGNIE"],"top.dustSettles":["THE DUST SETTLES","LA POUSSIÈRE RETOMBE"],"top.turn":["TURN {turn}","TOUR {turn}"],"top.winner":["WINNER · {name}","VAINQUEUR · {name}"],"top.invite":["Invite","Inviter"],"top.copyInviteTitle":["Copy an invitation link","Copier le lien d'invitation"],"top.fpsUnit":["FPS","IPS"],"top.fpsTitle":["Measured render frame rate","Fréquence d'images mesurée"],"top.soundTitle":["Toggle sound (M)","Activer ou couper le son (M)"],"top.soundOn":["Sound on","Son activé"],"top.soundOff":["Sound off","Son coupé"],"quality.full":["Full","Haute"],"quality.fast":["Fast","Rapide"],"quality.fullTitle":["Quality: Full — bloom, shadows, higher render scale. Switch to Fast.","Qualité : Haute — bloom, ombres, résolution de rendu plus élevée. Passer en Rapide."],"quality.fastTitle":["Quality: Fast — lower render scale, no bloom or shadows. Switch to Full.","Qualité : Rapide — résolution de rendu plus basse, sans bloom ni ombres. Passer en Haute."],"quality.fullAria":["Quality: Full. Switch to Fast quality.","Qualité : Haute. Passer en qualité Rapide."],"quality.fastAria":["Quality: Fast. Switch to Full quality.","Qualité : Rapide. Passer en qualité Haute."],"quality.autoFast":["Quality switched to Fast automatically to keep the table smooth.","Qualité passée automatiquement en Rapide pour garder la table fluide."],"quality.autoFull":["Quality set to Full automatically for this PC.","Qualité réglée automatiquement en Haute pour cet ordinateur."],"fallback.eyebrow":["THE DUNGEON GATE IS SEALED","LA PORTE DU DONJON EST SCELLÉE"],"fallback.title":["The table could not be opened in this browser.","La table n'a pas pu s'ouvrir dans ce navigateur."],"fallback.body":["Enable WebGL 2 or try a current version of Chrome, Edge, Firefox, or Safari.","Activez WebGL 2 ou essayez une version récente de Chrome, Edge, Firefox ou Safari."],"fallback.retry":["Try again","Réessayer"],"fallback.back":["Back to MTLSPLAT","Retour à MTLSPLAT"],"fallback.gateFailed":["The dungeon gate failed to open.","La porte du donjon n'a pas pu s'ouvrir."],"gate.eyebrow":["EMMERLAÜS · DUNGEON TABLE","EMMERLAÜS · TABLE DU DONJON"],"gate.title":["Take a seat, mage.","Prenez place, mage."],"gate.lede":["The candles are lit and the deck is restless. How will you find your rival?","Les bougies sont allumées et le deck s'impatiente. Comment trouverez-vous votre rival ?"],"gate.quickTitle":["Quick Duel","Duel rapide"],"gate.quickBody":["Meet the next wandering mage — or summon familiars for a table of up to six.","Rencontrez le prochain mage errant — ou invoquez des familiers pour une table de six sièges maximum."],"gate.privateTitle":["Private Table","Table privée"],"gate.privateBody":["Open a room for up to six mages and invite friends with a link.","Ouvrez une salle pour six mages maximum et invitez vos amis par lien."],"gate.footnote":["Original Emmerlaüs rules · four expansions · one shared deck","Règles originales d'Emmerlaüs · quatre extensions · un deck partagé"],"gate.looking":["Looking for a wandering mage…","Recherche d'un mage errant…"],"gate.opening":["Opening a private table…","Ouverture d'une table privée…"],"gate.noTable":["The dungeon did not return a table.","Le donjon n'a pas renvoyé de table."],"gate.openFailed":["The dungeon could not open a table. Try again.","Le donjon n'a pas pu ouvrir de table. Réessayez."],"gate.noOpenTable":["Unable to find an open table.","Impossible de trouver une table libre."],"gate.openTableFailed":["The table could not be opened. Try again.","La table n'a pas pu être ouverte. Réessayez."],"lobby.kicker":["A MTLSPLAT TABLE","UNE TABLE MTLSPLAT"],"lobby.titleLarge":["Dungeon Table","Table du donjon"],"lobby.lede":["Two mages. One shared deck. A chamber that has been waiting a very long time for someone to play a card.","Deux mages. Un deck partagé. Une chambre qui attend depuis très longtemps que quelqu'un joue une carte."],"lobby.yourMage":["YOUR MAGE","VOTRE MAGE"],"lobby.nameAria":["Your display name","Votre nom d'affichage"],"lobby.startingHealth":["STARTING HEALTH","SANTÉ DE DÉPART"],"lobby.healthFieldTitle":["Starting health for every mage and familiar.","Santé de départ de chaque mage et familier."],"lobby.healthDown":["Decrease starting health","Diminuer la santé de départ"],"lobby.healthUp":["Increase starting health","Augmenter la santé de départ"],"lobby.healthInputAria":["Starting health for all players","Santé de départ de tous les joueurs"],"lobby.healthInputTitle":["Starting health for every player","Santé de départ de tous les joueurs"],"lobby.invitation":["INVITATION","INVITATION"],"lobby.room":["Room","Salle"],"lobby.copyLink":["Copy invitation link","Copier le lien d'invitation"],"lobby.deckVault":["THE DECK VAULT","LE COFFRE DU DECK"],"lobby.deckVaultNote":["The host can unseal the available expansions before the first card is drawn.","L'hôte peut débloquer les extensions disponibles avant la première carte piochée."],"lobby.tonight":["Tonight's game","La partie de ce soir"],"lobby.quote":["“The cards do not care who wins. They are only curious what you will risk.”","« Les cartes ne se soucient pas de qui gagne. Elles sont seulement curieuses de ce que vous oserez risquer. »"],"lobby.credit":["— Margrave of the Unread Hand","— Margrave de la Main Non Lue"],"lobby.summonBot":["Summon a Bot","Invoquer un bot"],"lobby.enterDungeon":["Enter the Dungeon","Entrer dans le donjon"],"lobby.hintDefault":["At least two seats are needed. Summon a familiar to begin.","Il faut au moins deux sièges. Invoquez un familier pour commencer."],"lobby.connecting":["Connecting to the table…","Connexion à la table…"],"lobby.choosing":["Choosing a table…","Choix d'une table…"],"lobby.connected":["Connected to the table","Connecté à la table"],"lobby.listening":["Connected · listening to the table","Connecté · à l'écoute de la table"],"lobby.reconnecting":["Reconnecting to the table…","Reconnexion à la table…"],"lobby.unreachable":["The table is unreachable","La table est injoignable"],"lobby.joinFailed":["Could not join the table.","Impossible de rejoindre la table."],"lobby.summoningMulti":["Summoning ×{count}","Invocation ×{count}"],"lobby.summoning":["Summoning…","Invocation…"],"lobby.tableFull":["Table full","Table complète"],"lobby.waitingHost":["Waiting for the host","En attente de l'hôte"],"lobby.summoningFamiliars":["Summoning familiars…","Invocation des familiers…"],"lobby.waitingRival":["Waiting for a rival","En attente d'un rival"],"lobby.needSecondMage":["Need a second mage","Il faut un deuxième mage"],"lobby.spectatorHint":["You are watching this duel from the gallery.","Vous regardez ce duel depuis la galerie."],"lobby.summoningMore":["Summoning {count} more familiar{plural}…","Invocation de {count} familier{plural} de plus…"],"lobby.quickHostHint":["You're at a public Quick Duel table. Another wandering mage starts the duel immediately — or summon familiars for a skirmish of up to six seats, then enter when ready.","Vous êtes à une table publique de Duel rapide. Un autre mage errant lance le duel immédiatement — ou invoquez des familiers pour un affrontement jusqu'à six sièges, puis entrez quand vous êtes prêt."],"lobby.seatsClaimed":["{filled}/{max} seats claimed. The cards are getting impatient.","{filled}/{max} sièges occupés. Les cartes s'impatientent."],"lobby.quickSeatedHint":["You're seated at a public Quick Duel table. The duel begins automatically.","Vous êtes assis à une table publique de Duel rapide. Le duel commence automatiquement."],"lobby.hostOpensHint":["The host will open the table. You can share the invitation while you wait.","L'hôte ouvrira la table. Vous pouvez partager l'invitation en attendant."],"lobby.rivalTookSeat":["A rival has taken the open seat. The duel begins!","Un rival a pris le siège libre. Le duel commence !"],"lobby.wandererTookSeat":["A wandering mage has taken the open seat. The duel begins!","Un mage errant a pris le siège libre. Le duel commence !"],"lobby.seatClaimedError":["Every seat at the table is already claimed.","Tous les sièges de la table sont déjà occupés."],"lobby.familiarRefused":["The familiar refused the summons.","Le familier a refusé l'invocation."],"lobby.invitationChoose":["Choose a table first, then share its invitation.","Choisissez d'abord une table, puis partagez son invitation."],"lobby.invitationCopied":["Invitation copied. Send it to your rival.","Invitation copiée. Envoyez-la à votre rival."],"lobby.copyFailed":["Copy failed — share the room code above.","Échec de la copie — partagez le code de salle ci-dessus."],"lobby.startFailed":["The table would not open.","La table ne s'est pas ouverte."],"seat.dungeonFamiliar":["Dungeon familiar","Familier du donjon"],"seat.tableHost":["Table host","Hôte de la table"],"seat.wanderingMage":["Wandering mage","Mage errant"],"seat.lost":["Lost in the dark","Perdu dans le noir"],"seat.you":["You","Vous"],"seat.familiar":["Familiar","Familier"],"seat.host":["Host","Hôte"],"seat.guest":["Guest","Invité"],"seat.open":["Open seat","Siège libre"],"seat.openMeta":["A rival or a familiar","Un rival ou un familier"],"seat.label":["Seat {number}","Siège {number}"],"hud.chronicle":["CHRONICLE","CHRONIQUE"],"hud.turn":["Turn {turn}","Tour {turn}"],"hud.activeObjects":["ACTIVE OBJECTS","OBJETS ACTIFS"],"hud.yourMage":["YOUR MAGE","VOTRE MAGE"],"hud.hp":["HP","PV"],"hud.hpValue":["{hp} HP","{hp} PV"],"hud.discard":["Discard","Défausser"],"hud.pass":["Pass","Passer"],"hud.spectating":["Spectating","Spectateur"],"hud.expandChronicle":["Expand chronicle","Développer la chronique"],"hud.minimizeChronicle":["Minimize chronicle","Réduire la chronique"],"hud.youTag":["(you)","(vous)"],"hud.chronicleEmpty":["The cards are still deciding what to become.","Les cartes décident encore de ce qu'elles vont devenir."],"hud.inspectObject":["Inspect {name}","Inspecter {name}"],"hud.inspectObjectAria":["Inspect active object: {name}","Inspecter l'objet actif : {name}"],"hud.prev":["Show previous cards","Afficher les cartes précédentes"],"hud.next":["Show next cards","Afficher les cartes suivantes"],"banner.spectating":["SPECTATING","SPECTATEUR"],"banner.duelUnderway":["The duel is underway.","Le duel bat son plein."],"banner.findNewDuel":["Find a new duel","Trouver un nouveau duel"],"banner.defenseWard":["DEFENSE WARD","GARDE DE DÉFENSE"],"banner.riposteRequired":["RIPOSTE REQUIRED","RIPOSTE REQUISE"],"banner.resolving":["RESOLVING","RÉSOLUTION"],"banner.dungeonHoldsBreath":["The dungeon holds its breath.","Le donjon retient son souffle."],"banner.yourTurn":["YOUR TURN","À VOUS DE JOUER"],"banner.chooseCard":["Choose a card, mage.","Choisissez une carte, mage."],"banner.dragHint":["Drag a card to the table or an enemy mage.","Glissez une carte sur la table ou sur un mage ennemi."],"banner.waiting":["WAITING","EN ATTENTE"],"banner.weavingSpell":["{name} is weaving a spell…","{name} tisse un sort…"],"banner.turnOf":["{name}'s turn.","Au tour de {name}."],"banner.noCounterPass":["No counter card is in your hand — pass to face the spell.","Aucune carte de contre en main — passez pour subir le sort."],"banner.noCounter":["No counter card is available.","Aucune carte de contre n'est disponible."],"banner.useCancellations":["Use the matching number of Cancellations, or pass.","Utilisez le nombre requis d'Annulations, ou passez."],"banner.dragGlowing":["Drag a glowing card onto the table, or pass.","Glissez une carte lumineuse sur la table, ou passez."],"banner.casts":["{actor} casts {card}","{actor} lance {card}"],"banner.waitingFor":["Waiting for {names}.","En attente de {names}."],"banner.demandsReply":["{card} demands a reply.","{card} exige une riposte."],"banner.pass":["Pass","Passer"],"banner.passRiposte":["Pass riposte","Passer la riposte"],"banner.and":[" and "," et "],"choice.cancel":["Annul.","Annul."],"choice.cancelMulti":["Cancel ×{count}","Annul. ×{count}"],"choice.resAccrue":["Res. Accrue","Rés. accrue"],"choice.resist":["Resist","Résister"],"choice.mirror":["Mirror","Miroir"],"choice.ordre":["Ordre d'Emmerlaus","Ordre d'Emmerlaus"],"prompt.aMage":["A mage","Un mage"],"prompt.aSpell":["a spell","un sort"],"prompt.yourRival":["your rival","votre rival"],"prompt.ordreBody":["{actor} is weaving {card}. The supreme order can interrupt it before it lands.","{actor} tisse {card}. L'Ordre suprême peut l'interrompre avant qu'il n'aboutisse."],"prompt.interrupt":["Interrupt the spell","Interrompre le sort"],"prompt.letResolve":["Let it resolve","Laisser se résoudre"],"prompt.theirHand":["Their hand","Sa main"],"prompt.handTitle":["{name}'s hand","Main de {name}"],"prompt.handEmpty":["Their hand is empty.","Sa main est vide."],"prompt.closeWindow":["Close the window","Fermer la fenêtre"],"prompt.noCards":["no cards","aucune carte"],"prompt.handsLaidBare":["The hands are laid bare before the table.","Les mains sont dévoilées devant la table."],"prompt.ready":["Ready","Prêt"],"prompt.swapTitle":["Choose a swap","Choisir un échange"],"prompt.swapBody":["You can swap your hand with {name}, or swap your equipped objects.","Vous pouvez échanger votre main avec {name}, ou échanger vos objets équipés."],"prompt.swapHands":["Swap hands","Échanger les mains"],"prompt.swapObjects":["Swap objects","Échanger les objets"],"prompt.lossTitle":["Choose a loss · {card}","Choisir une perte · {card}"],"prompt.lossRedrawBody":["Lose 25 HP, or discard your hand and draw a fresh one.","Perdre 25 PV, ou défausser votre main et en piocher une nouvelle."],"prompt.lossObjectBody":["Lose 25 HP, or allow your rival to take one of your objects.","Perdre 25 PV, ou laisser votre rival prendre un de vos objets."],"prompt.lose25":["Lose 25 HP","Perdre 25 PV"],"prompt.discardRedraw":["Discard and redraw","Défausser et repiocher"],"prompt.loseObject":["Lose an object","Perdre un objet"],"prompt.staffBody":["Fire the staff now, or load a compatible card onto it.","Utilisez le bâton maintenant, ou chargez-y une carte compatible."],"prompt.fire":["Fire {card}","Utiliser {card}"],"prompt.load":["Load {card}","Charger {card}"],"prompt.objectDestroyTitle":["Choose an object to destroy","Choisir un objet à détruire"],"prompt.objectStealTitle":["Choose an object to steal","Choisir un objet à voler"],"prompt.ringDiscardTitle":["Choose a ring to discard","Choisir un anneau à défausser"],"prompt.ringConsumeTitle":["Choose a power ring to consume","Choisir un anneau de puissance à sacrifier"],"prompt.chooseObject":["Choose an object","Choisir un objet"],"prompt.ringDiscardBody":["You already hold 2 rings. Choose one to discard.","Vous avez déjà 2 anneaux. Choisissez-en un à défausser."],"prompt.ringConsumeBody":["Choose a power ring to sacrifice.","Choisissez un anneau de puissance à sacrifier."],"prompt.stealBody":["Choose an object to steal from {name}.","Choisissez un objet à voler à {name}."],"prompt.removeBody":["Choose an object to remove from {name}.","Choisissez un objet à retirer de {name}."],"prompt.chooseObjectBody":["Choose an object belonging to {name}.","Choisissez un objet appartenant à {name}."],"prompt.boardResetBody":["The board is swept clean. Choose {cards} to keep in your hand.","Le plateau est balayé. Choisissez {cards} à garder en main."],"prompt.cardOne":["a card","une carte"],"prompt.cardMany":["{count} cards","{count} cartes"],"prompt.pickpocketBody":["Choose {count} card{plural} from {name}.","Choisissez {count} carte{plural} à voler à {name}."],"prompt.take":["Take {count}/{total}","Prendre {count}/{total}"],"prompt.sacrificeBody":["Choose how many life points to offer — up to {max}.","Choisissez combien de points de vie offrir — jusqu'à {max}."],"prompt.offerLife":["Offer life","Offrir de la vie"],"prompt.sorcellerieBodyCard":["The witchcraft asks for a duplicate card: {card}.","La sorcellerie demande une carte en double : {card}."],"prompt.sorcellerieBodyNoCard":["The witchcraft asks for a duplicate card.","La sorcellerie demande une carte en double."],"prompt.offerDuplicate":["Offer the duplicate","Offrir le double"],"prompt.refuseSacrifice":["Refuse the sacrifice","Refuser le sacrifice"],"prompt.deathSearchBody":["Choose a card from the fallen ({count}).","Choisissez une carte parmi les morts ({count})."],"prompt.deathEmpty":["The fallen have nothing to offer. Ask another soul, or let the dead rest.","Les morts n'ont rien à offrir. Demandez à une autre âme, ou laissez les morts se reposer."],"prompt.corpse":["{name} · {count} card{plural}","{name} · {count} carte{plural}"],"prompt.letDeadRest":["Let the dead rest","Laisser les morts se reposer"],"prompt.hpValue":["{value} HP","{value} PV"],"error.objectTargeting":["Object targeting is not part of the first 3D table pass yet.","Le ciblage d'objets ne fait pas encore partie de cette première version 3D de la table."],"error.inspector":["The 3D card inspector could not open on this device.","L'inspecteur de carte 3D n'a pas pu s'ouvrir sur cet appareil."],"error.cardResisted":["The card resisted.","La carte a résisté."],"error.defenseUnanswered":["That defense did not answer the spell.","Cette défense n'a pas répondu au sort."],"error.pass":["Could not pass.","Impossible de passer."],"error.expansion":["Could not update that expansion.","Impossible de modifier cette extension."],"error.answerRefused":["The table refused that answer.","La table a refusé cette réponse."],"error.cannotAnswer":["That card cannot answer this spell.","Cette carte ne peut pas répondre à ce sort."],"error.dropDefense":["Drop a glowing defense card onto the central ward to answer the spell.","Déposez une carte de défense lumineuse sur la garde centrale pour répondre au sort."],"error.discardTurn":["You can only discard when it is your turn and no spell is resolving.","Vous ne pouvez défausser que pendant votre tour et sans sort en cours de résolution."],"error.cannotPlay":["That card cannot be played right now.","Cette carte ne peut pas être jouée maintenant."],"error.needsTarget":["This spell needs a target. Drop it onto an enemy mage.","Ce sort nécessite une cible. Déposez-le sur un mage ennemi."],"error.dropZone":["Drop the card on the table, on an enemy, or on the discard rune.","Déposez la carte sur la table, sur un ennemi ou sur la rune de défausse."],"error.requestFailed":["Request failed ({status})","Échec de la requête ({status})"],"health.fieldTitleHost":["Starting health for every player. Press Enter or leave the field to apply.","Santé de départ de tous les joueurs. Appuyez sur Entrée ou quittez le champ pour appliquer."],"health.fieldTitleGuest":["Starting health for every player, set by the host.","Santé de départ de tous les joueurs, fixée par l'hôte."],"health.onlyHost":["Only the host can change starting health.","Seul l'hôte peut modifier la santé de départ."],"health.rangeError":["Starting health must be a whole number from {min} to {max}.","La santé de départ doit être un nombre entier compris entre {min} et {max}."],"health.saveError":["Could not change starting health.","Impossible de modifier la santé de départ."],"dice.dungeon":["The dungeon","Le donjon"],"dice.you":["You","Vous"],"dice.youRoll":["You roll {notation}…","Vous lancez {notation}…"],"dice.rolls":["{name} rolls {notation}…","{name} lance {notation}…"],"dice.result":["{notation} — total {total}","{notation} — total {total}"],"victory.kickerWin":["THE TABLE IS YOURS","LA TABLE EST À VOUS"],"victory.kickerLoss":["THE TABLE IS LOST","LA TABLE EST PERDUE"],"victory.kickerNeutral":["THE DUEL IS DECIDED","LE DUEL EST DÉCIDÉ"],"victory.eyebrow":["THE DUNGEON FALLS SILENT","LE DONJON DEVIENT SILENCIEUX"],"victory.titleWin":["Victory","Victoire"],"victory.titleLoss":["Defeat","Défaite"],"victory.titleDraw":["A draw","Égalité"],"victory.titleSpectator":["The duel is decided","Le duel est décidé"],"victory.lineWin":["wins the duel — you are the last mage standing.","remporte le duel — vous êtes le dernier mage en lice."],"victory.lineLoss":["wins the duel — the table is theirs.","remporte le duel — la table lui revient."],"victory.lineOther":["wins the duel and is the last mage standing.","remporte le duel et reste le dernier mage en lice."],"victory.lineDraw":["No mage is left standing. The duel ends in a draw.","Aucun mage n'est en lice. Le duel se termine par une égalité."],"victory.again":["Return to the Antechamber","Retour à l'antichambre"],"victory.noOne":["No one","Personne"],"loading.kicker":["A MTLSPLAT TABLE","UNE TABLE MTLSPLAT"],"loading.sub":["Lighting the dungeon candles…","Allumage des bougies du donjon…"],"special.eyebrow":["THE TABLE REQUIRES AN ANSWER","LA TABLE EXIGE UNE RÉPONSE"]};function ja(i){return i==="fr"?"fr":"en"}function Fd(){try{const i=window.localStorage.getItem(Dc);if(i==="fr"||i==="en")return i}catch{}return Qy}function eb(i){try{window.localStorage.setItem(Dc,ja(i))}catch{}}function xs(i,e,t={}){const n=jy[e];return n==null?e:(ja(i)==="fr"?n[1]:n[0]).replace(/\{(\w+)\}/g,(r,a)=>t[a]==null?r:String(t[a]))}function Od(i){const e=ja(i);document.documentElement.lang=e,document.documentElement.dataset.language=e,document.title=xs(e,"document.title");const t=document.querySelector('meta[name="description"]');t&&t.setAttribute("content",xs(e,"document.description"));for(const n of document.querySelectorAll("[data-i18n]"))n.textContent=xs(e,n.dataset.i18n);for(const n of document.querySelectorAll("[data-i18n-title]"))n.setAttribute("title",xs(e,n.dataset.i18nTitle));for(const n of document.querySelectorAll("[data-i18n-aria-label]"))n.setAttribute("aria-label",xs(e,n.dataset.i18nAriaLabel))}const tb=new Set(["action_start","attack_impact","hp_loss","hp_gain"]),nb=new Set(["dice_roll","action_start","attack_impact","hp_loss","hp_gain","turn_start"]),Ih={normal:{timeScale:1.25,holdMs:650},fast:{timeScale:2.2,holdMs:350}},xa={maxPendingBeats:6,maxPendingDice:4,maxBatchEvents:60,maxBatchDice:8};function ib(i){const e=i.reduce((r,a,o)=>a.type==="dice_roll"?o:r,-1);if(e===-1)return i.slice();const t=[],n=[],s=[];return i.forEach((r,a)=>{tb.has(r.type)?n.push(r):a<=e?t.push(r):s.push(r)}),[...t,...n,...s]}function sb(i){let e=null;const t=new Map,n=[];for(const s of i){if(!nb.has(s.type))continue;const r="boxId"in s&&s.boxId!=null?s.boxId:null;r!=null&&(e=r);const a=r??e??"__unboxed__";t.has(a)||(t.set(a,[]),n.push(a)),t.get(a).push(s)}return n.map(s=>({key:s,events:t.get(s)}))}function rb(i){return sb(i).flatMap(e=>ib(e.events))}function ab(i){let e=0;for(const t of i)t.type==="dice_roll"&&(e+=1);return e}function Bd(i){const e=String(i??"").trim().toUpperCase().replace(/\s+/g,"");if(e.length===0)return null;const t=e.split("+").map(n=>{const s=n.match(/^(\d+)D(\d+)$/);if(s==null)return null;const r=Number(s[1]),a=Number(s[2]);return!Number.isInteger(r)||!Number.isInteger(a)||r<=0||a<=0?null:{rolls:r,sides:a}});return t.every(n=>n!=null)?t:null}function Lh(i){const e=Bd(i==null?void 0:i.notation);return e!=null&&e.length>0&&e.every(t=>t.sides===20)}function ob(i){const e=Bd(i==null?void 0:i.notation);if(e==null)return Number((i==null?void 0:i.total)??0)>=11;let t=0,n=0;for(const s of e)t+=s.rolls,n+=s.rolls*s.sides;return Number(i.total)>=Math.ceil((t+n)/2)}function lb(i){const e=new Map;for(const t of i??[]){if(!t||typeof t!="object")continue;const n=t.boxId!=null?t.boxId:"__unboxed__";e.has(n)||e.set(n,[]),e.get(n).push(t)}return[...e.entries()]}function cb(i){const e=new Map;for(const t of i??[]){if(!t||t.type!=="action_start"||t.boxId==null)continue;let n=e.get(t.boxId);n==null&&(n={actors:new Set,targets:new Set},e.set(t.boxId,n)),t.actorSeatNumber!=null&&n.actors.add(t.actorSeatNumber);for(const s of t.targetSeatNumbers??[])n.targets.add(s)}return e}function ub(i,e=null,t=[]){const n=new Map,s=e??null,r=cb(t);for(const[a,o]of lb(i)){const l=o.filter(S=>S.type==="dice_roll"&&S.id!=null);if(l.length===0)continue;const c=new Set,u=new Set,d=new Set;let h=!1,f=!1,g=!1,_=!1;for(const S of o)if(S.type==="action_start"){h=!0,S.actorSeatNumber!=null&&c.add(S.actorSeatNumber);for(const A of S.targetSeatNumbers??[])u.add(A)}else S.type==="hp_loss"||S.type==="hp_gain"?(S.seatNumber!=null&&d.add(S.seatNumber),S.type==="hp_loss"?g=!0:_=!0):S.type==="resistance_result"&&(f=!0);const m=a!=="__unboxed__"?r.get(a):null;if(m!=null){for(const S of m.actors)c.add(S);for(const S of m.targets)u.add(S);h=h||m.actors.size>0||m.targets.size>0}const p=s!=null&&c.has(s),x=s!=null&&u.has(s),E=s!=null&&d.has(s),y=p||x||E;if(f){let S=[];for(const A of o){if(A.type==="dice_roll"&&Lh(A)){S.push(A);continue}if(A.type!=="resistance_result")continue;const v=A.seatNumber;let T=S.filter(k=>k.seatNumber===v);T.length===0&&(T=S.slice());const C=new Set(T.map(k=>k.id));S=S.filter(k=>!C.has(k.id));const N=A.success!==!1;let L;s==null||v===s?L=N:p?L=!N:L=N;for(const k of T)n.set(k.id,L?"win":"lose")}}if(!f){const S=l.filter(A=>Lh(A));for(let A=0;A+1<S.length;A+=2){const v=S[A],T=S[A+1];if(Number(v.total)===Number(T.total))continue;const C=Number(v.total)>Number(T.total),N=C?v:T,L=C?T:v;let k=!0;s!=null&&(v.seatNumber===s||T.seatNumber===s)?k=N.seatNumber===s:s!=null&&y&&(k=!1),n.set(N.id,k?"win":"lose"),n.set(L.id,k?"lose":"win")}}const w=!h&&g&&!_&&d.size===1;for(const S of l){if(n.has(S.id))continue;const A=ob(S),v=S.seatNumber??null,T=w&&v!=null&&d.has(v);let C;s!=null&&v===s?C=T?!A:A:T?C=s!=null?A:!A:s!=null&&y?C=!A:C=A,n.set(S.id,C?"win":"lose")}}return n}function hb(i,e){var t;return((t=i.find(n=>n.seatNumber===e))==null?void 0:t.hp)??0}function zd(i,e){for(;i.size>e;)i.delete(i.values().next().value)}function db(i,e,t=[]){var s;const n=new Set;for(const r of t)r.type!=="action_start"||!((s=r.card)!=null&&s.instanceId)||(n.add(r.card.instanceId),zd(n,64));return{ledger:new Map(i.map(r=>[r.seatNumber,r.hp])),presentedActionCardIds:n,lastPlayedKey:e!=null&&e.card?`${e.card.instanceId}:${e.resolvedAt}`:""}}function fb({freshEvents:i,seats:e,lastPlayedCard:t,plan:n}){var c;const s=new Map(n.ledger),r=new Set(n.presentedActionCardIds);let a=n.lastPlayedKey;const o=[];for(const u of rb(i))switch(u.type){case"dice_roll":o.push({kind:"dice",roll:u});break;case"action_start":(c=u.card)!=null&&c.instanceId&&(r.add(u.card.instanceId),zd(r,64)),u.card&&o.push({kind:"card",card:u.card,actorSeatNumber:u.actorSeatNumber,targetSeatNumbers:u.targetSeatNumbers??[]});break;case"turn_start":o.push({kind:"turn",seatNumber:u.seatNumber,createdAt:u.createdAt});break;case"hp_loss":case"hp_gain":{if(u.seatNumber==null)break;const d=s.get(u.seatNumber)??hb(e,u.seatNumber),h=Math.max(0,u.amount??0),f=u.type==="hp_loss"?Math.min(h,d):h;if(f<=0)break;s.set(u.seatNumber,u.type==="hp_loss"?d-f:d+f),o.push({kind:"hp",seatNumber:u.seatNumber,delta:u.type==="hp_loss"?-f:f});break}}const l=[];for(const u of e){const d=s.get(u.seatNumber)??u.hp;d!==u.hp&&(l.push({kind:"hp",seatNumber:u.seatNumber,delta:u.hp-d}),s.set(u.seatNumber,u.hp))}if(l.length>0){const u=o.findIndex((d,h)=>d.kind==="turn"&&o.slice(0,h).some(f=>f.kind!=="turn"));u===-1?o.push(...l):o.splice(u,0,...l)}if(t!=null&&t.card){const u=`${t.card.instanceId}:${t.resolvedAt}`;if(u!==a&&(a=u,!r.has(t.card.instanceId))){const d={kind:"card",card:t.card,actorSeatNumber:t.actorSeatNumber,targetSeatNumbers:t.targetSeatNumbers??[]};let h=-1;for(let g=o.length-1;g>=0;g-=1)if(o[g].kind==="turn"){h=g;break}const f=h!==-1?o[h]:null;f!=null&&t.resolvedAt!=null&&f.createdAt!=null&&String(t.resolvedAt)<=String(f.createdAt)?o.splice(h,0,d):o.push(d)}}return{steps:o,plan:{ledger:s,presentedActionCardIds:r,lastPlayedKey:a}}}const Uc=String(window.EMMERLAUS_API_BASE||"").replace(/\/+$/,""),pb=String(window.EMMERLAUS_ASSET_BASE||Uc||".").replace(/\/+$/,""),Jl="emmerlaus3d.profile.v1",kd="emmerlaus3d.chronicleCollapsed.v1",Hd="emmerlaus3d.quality.v2",Gd=55,mb=50,gb=38,_b=5,vb=3500,Vd=50,eo=1,to=9999,xb=[["sorcellerie","Sorcellerie"],["abondance","Abondance"],["puissance","Puissance"],["communion","Communion"]],yb=[["invocation","Invocation"],["destin","Destin"],["compagnons","Compagnons"],["allies","Alliés"]];let Un=Fd();function F(i,e){return xs(Un,i,e)}const De=i=>document.getElementById(i),Fn=De("app"),Rt=De("stage"),ct=new Of,O={lobby:De("lobby"),gameUi:De("gameUi"),topbar:document.querySelector(".topbar"),nameInput:De("nameInput"),startingHealthField:De("startingHealthField"),startingHealthInput:De("startingHealthInput"),healthDownBtn:De("healthDownBtn"),healthUpBtn:De("healthUpBtn"),lobbySeats:De("lobbySeats"),addBotBtn:De("addBotBtn"),addBotLabel:De("addBotLabel"),startBtn:De("startBtn"),startBtnLabel:De("startBtnLabel"),lobbyHint:De("lobbyHint"),roomCode:De("roomCode"),connectionStatus:De("connectionStatus"),expansionList:De("expansionList"),copyInviteBtn:De("copyInviteBtn"),sideCopyInviteBtn:De("sideCopyInviteBtn"),soundBtn:De("soundBtn"),soundLabel:De("soundLabel"),qualityBtn:De("qualityBtn"),qualityLabel:De("qualityLabel"),fpsReadout:De("fpsReadout"),fpsValue:De("fpsValue"),topbarTableLabel:De("topbarTableLabel"),enemyTags:De("enemyTags"),turnBanner:De("turnBanner"),chronicle:De("chronicle"),chronicleBody:De("chronicleBody"),chronicleLegend:De("chronicleLegend"),chronicleToggle:De("chronicleToggle"),chronicleEntries:De("chronicleEntries"),turnCounter:De("turnCounter"),localObjects:De("localObjects"),localObjectsRow:De("localObjectsRow"),localName:De("localName"),localHp:De("localHp"),localHpBar:De("localHpBar"),localPower:De("localPower"),localPortrait:De("localPortrait"),discardZone:De("discardZone"),discardLabel:De("discardLabel"),responseActions:De("responseActions"),passBtn:De("passBtn"),floatLayer:De("floatLayer"),toast:De("toast"),handNav:De("handNav"),handPrevBtn:De("handPrevBtn"),handNextBtn:De("handNextBtn"),inspectModal:De("inspectModal"),inspectCanvas:De("inspectCanvas"),specialModal:De("specialModal"),specialTitle:De("specialTitle"),specialBody:De("specialBody"),specialOptions:De("specialOptions"),victoryModal:De("victoryModal"),victoryTitle:De("victoryTitle"),victoryBody:De("victoryBody"),victoryAgainBtn:De("victoryAgainBtn"),webglFallback:De("webglFallback"),modeGate:De("modeGate"),quickDuelBtn:De("quickDuelBtn"),privateDuelBtn:De("privateDuelBtn"),modeStatus:De("modeStatus")},wr=new URLSearchParams(window.location.search),Nh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function bb(i=5){return Array.from({length:i},()=>Nh[Math.floor(Math.random()*Nh.length)]).join("")}function Sb(){try{const t=JSON.parse(window.localStorage.getItem(Jl)||"null");if(t!=null&&t.userId&&(t!=null&&t.displayName))return t}catch{}const e={userId:typeof crypto.randomUUID=="function"?`wanderer-${crypto.randomUUID()}`:`wanderer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,displayName:`Wanderer ${Math.floor(100+Math.random()*900)}`};return window.localStorage.setItem(Jl,JSON.stringify(e)),e}function Mb(){try{return window.localStorage.getItem(kd)==="1"}catch{return!1}}function Tb(i){return i.charAt(0).toUpperCase()+i.slice(1)}let Dt=(wr.get("room")||"").trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"").slice(0,24);function Fc(i){Dt=i,wr.set("room",Dt);const e=new URL(window.location.href);e.search=wr.toString(),window.history.replaceState({},"",e.toString())}const zn=Sb();O.nameInput.value=zn.displayName;const P={joined:!1,token:"",localSeatNumber:null,match:null,seenEventIds:new Set,presentedPlan:{ledger:new Map,presentedActionCardIds:new Set,lastPlayedKey:""},chronicleSignature:"",chronicleCollapsed:Mb(),chronicleAutoCollapseRoom:"",lastDefenseKey:"",localHand:[],localObjects:[],responseActive:!1,responseCardIds:new Set,hoveredCardId:"",hoveredTableCardId:"",selectedCardId:"",targetingMode:!1,dragging:!1,syncInFlight:!1,syncQueued:!1,actionBusy:!1,healthSaving:!1,botSummonQueue:0,victoryShown:!1,hintDismissed:!1,inspectCardId:"",localObjectsSignature:"",specialKey:"",specialPickedIds:[],connectionStatusKey:"",connectionStatusText:""},js=new Map;let he=null,En=null,Dh=null,Uh=null,Fh=null,Kl=0,cr=null,Ft=null,dn=null,ki=null,Ko="",Zo={x:0,y:0},ui=0,Er=Promise.resolve(),Es=0,Hi=0,ur=!1,Ca=0;function Zl(i){return!i||/^(https?:|data:|blob:|\/\/|\.{1,2}\/)/.test(i)?i:`${pb}${i}`}function fn(i){const e=pf(i,Un);return{...e,imageUrl:Zl(e.imageUrl)}}function Tn(i){return vf(i,Un)}async function An(i,e={}){const t={...e.headers||{}};e.body!=null&&(t["Content-Type"]="application/json"),P.token&&e.auth!==!1&&(t["x-player-session-token"]=P.token);const n=await fetch(`${Uc}${i}`,{...e,headers:t}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||F("error.requestFailed",{status:n.status}));return s}function bt(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Oc(i){return String(i||"?").trim().split(/\s+/).slice(0,2).map(e=>{var t;return((t=e[0])==null?void 0:t.toUpperCase())||""}).join("")||"?"}function wb(i){return`<span class="${i} ${i}--familiar" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#emblem-familiar" /></svg></span>`}function Eb(i,e,t,{bot:n=!1}={}){return n?wb(t):e?`<span class="${t}"><img src="${bt(e)}" alt="" /></span>`:`<span class="${t}">${bt(Oc(i))}</span>`}function Mt(i){O.toast.textContent=i,O.toast.classList.add("is-visible"),window.clearTimeout(Dh),Dh=window.setTimeout(()=>O.toast.classList.remove("is-visible"),3600)}function mi(i=P.match){return i==null||P.localSeatNumber==null?null:i.seats.find(e=>e.seatNumber===P.localSeatNumber)??null}function Kn(i,e){return(i==null?void 0:i.seats.find(t=>t.seatNumber===e))??null}function Ql(i,e){var t;return((t=Kn(i,e))==null?void 0:t.displayName)??F("seat.label",{number:e})}function Ab(){const i=new URL(window.location.href);return i.searchParams.set("room",Dt),i.hash="",i.toString()}function Wd(){if(!P.connectionStatusKey)return;const i=P.connectionStatusKey==="connected"||P.connectionStatusKey==="listening";O.connectionStatus.classList.toggle("is-online",i);const e=P.connectionStatusKey==="raw"?P.connectionStatusText:F(`lobby.${P.connectionStatusKey}`);O.connectionStatus.innerHTML=`<i></i> ${bt(e)}`}function Ar(i,e=""){P.connectionStatusKey=i,P.connectionStatusText=e,Wd()}async function Cb(){if(!Dt){Mt(F("lobby.invitationChoose"));return}try{await navigator.clipboard.writeText(Ab()),Mt(F("lobby.invitationCopied"))}catch{Mt(F("lobby.copyFailed"))}}function Xd(i,{silent:e=!1}={}){P.token=i.playerSessionToken,P.localSeatNumber=i.localSeatNumber,P.joined=!0,Ar("connected"),Hn(i.match,{initial:!0}),e||ct.shuffle(),Ba(),Ib()}function Rb(i){var t;const e=P.localSeatNumber;if(he){he.setTableObjects(((i==null?void 0:i.seats)??[]).filter(s=>s.seatNumber!==e).map(s=>({seatNumber:s.seatNumber,cards:(s.objects??[]).map(fn)})));const n=(t=he.centerState)==null?void 0:t.card;n&&he.refreshCenterCard(fn(Jd(n)))}Pb(i,e)}function Pb(i,e=P.localSeatNumber){const t=e!=null?Kn(i,e):null,n=((t==null?void 0:t.objects)??[]).map(fn);if(P.localObjects=n,!O.localObjects||!O.localObjectsRow)return;const s=n.map(r=>`${r.instanceId}:${r.name}:${r.imageUrl}`).join("|");s!==P.localObjectsSignature&&(P.localObjectsSignature=s,O.localObjects.hidden=n.length===0,O.localObjectsRow.innerHTML=n.map((r,a)=>`
    <button
      type="button"
      class="local-object-card"
      data-object-id="${bt(r.instanceId)}"
      style="--object-index: ${a}"
      title="${bt(F("hud.inspectObject",{name:r.name}))}"
      aria-label="${bt(F("hud.inspectObjectAria",{name:r.name}))}"
    >
      <img src="${bt(r.imageUrl)}" alt="" draggable="false" loading="lazy" />
    </button>
  `).join(""))}async function no({silent:i=!1}={}){try{const e=await An(`/api/matches/${encodeURIComponent(Dt)}/join`,{method:"POST",auth:!1,body:JSON.stringify({userId:zn.userId,displayName:zn.displayName||"Wanderer"})});return Xd(e,{silent:i}),{ok:!0}}catch(e){P.joined=!1;const t=e.message||F("lobby.unreachable");return Ar("raw",t),Mt(e.message||F("lobby.joinFailed")),{ok:!1,error:t}}}let Yt=null,$s=null;function Ba(){if(!(Yt&&Yt.readyState!==EventSource.CLOSED)&&!(!P.joined||!Dt))try{Yt=new EventSource(`${Uc}/api/matches/${encodeURIComponent(Dt)}/events`),Yt.onopen=()=>{window.clearTimeout($s),Ar("listening"),Cr()},Yt.onmessage=i=>{try{if(JSON.parse(i.data).type==="cursor_move")return}catch{}Cr()},Yt.onerror=()=>{Ar("reconnecting"),(Yt==null?void 0:Yt.readyState)===EventSource.CLOSED&&(Yt=null,window.clearTimeout($s),$s=window.setTimeout(()=>{P.joined&&Ba()},4e3))}}catch{window.clearTimeout($s),$s=window.setTimeout(()=>{P.joined&&Ba()},5e3)}}let Oh=null,Bh=0;function Ib(){Oh==null&&(Oh=window.setInterval(()=>{document.hidden||(Bh+=1,(Yt==null?void 0:Yt.readyState)===EventSource.OPEN&&Bh%3!==0)||Cr()},3e3))}function Bc(){P.joined&&((!Yt||Yt.readyState===EventSource.CLOSED)&&Ba(),Ca>0&&Date.now()-Ca>1200&&Es>0&&P.match&&$d(P.match),Ca=0,Cr())}document.addEventListener("visibilitychange",()=>{document.hidden?Ca=Date.now():Bc()});window.addEventListener("focus",Bc);window.addEventListener("pageshow",Bc);async function Cr(){if(!(!P.joined||P.token==="")){if(P.syncInFlight){P.syncQueued=!0;return}P.syncInFlight=!0;try{const i=await An(`/api/matches/${encodeURIComponent(Dt)}`);Hn(i)}catch(i){if(/invalid player session|missing player session/i.test(String(i.message))){P.joined=!1,P.token="",no({silent:!0});return}}finally{P.syncInFlight=!1,P.syncQueued&&(P.syncQueued=!1,Cr())}}}let zc=!1;function Rr(i,e=""){zc=i,O.quickDuelBtn.disabled=i,O.privateDuelBtn.disabled=i,O.modeGate.classList.toggle("is-busy",i),O.modeStatus.textContent=e}function Lb(i=""){Fn.classList.add("is-mode-gate-open"),O.modeGate.hidden=!1,Rr(!1,i)}function qd(){Fn.classList.remove("is-mode-gate-open"),O.modeGate.hidden=!0}async function Nb(){if(!zc){ct.unlock(),Rr(!0,F("gate.looking"));try{const i=await An("/api/quick-match",{method:"POST",auth:!1,body:JSON.stringify({userId:zn.userId,displayName:zn.displayName||"Wanderer"})});if(!i.roomId)throw new Error(F("gate.noTable"));Fc(i.roomId),qd(),Xd(i),i.paired&&Mt(F("lobby.rivalTookSeat"))}catch(i){Rr(!1,i.message||F("gate.openFailed")),Mt(i.message||F("gate.noOpenTable"))}}}async function Db(){if(zc)return;ct.unlock(),Rr(!0,F("gate.opening")),Fc(bb());const i=await no();i.ok?qd():Rr(!1,i.error||F("gate.openTableFailed"))}function Hn(i,{initial:e=!1}={}){var l,c,u;const t=P.match;P.match=i,tf(),!e&&(t==null?void 0:t.status)==="lobby"&&i.status==="in_progress"&&i.isQuickMatch===!0&&Mt(F("lobby.wandererTookSeat"));const n=mi(i),s=i.status==="lobby",r=i.status==="in_progress"||i.status==="finished";i.status==="in_progress"&&i.seats.length>=3&&P.chronicleAutoCollapseRoom!==i.instanceId&&(P.chronicleAutoCollapseRoom=i.instanceId,P.chronicleCollapsed||io(!0));const a=P.localSeatNumber??((l=i.seats[0])==null?void 0:l.seatNumber)??null;he&&(he.syncRoster(i,a),he.setMode(s?"lobby":"game"),Rb(i)),Fn.classList.toggle("is-playing",r),Fn.dataset.phase=i.status,O.lobby.hidden=r,O.gameUi.hidden=!r;const o=i.status==="finished"?Kn(i,(c=i.game)==null?void 0:c.winnerSeatNumber):null;O.topbarTableLabel.textContent=s?F("top.awaitingParty"):i.status==="finished"?o!=null&&P.victoryShown?F("top.winner",{name:o.displayName}):F("top.dustSettles"):F("top.turn",{turn:((u=i.game)==null?void 0:u.turnNumber)??1}),O.roomCode.textContent=Dt,s?(he&&he.clearCenterCard(),Kd(),Pr(i,n),P.lastDefenseKey="",P.victoryShown=!1,kc(i),O.victoryModal.hidden=!0):(n!=null&&n.hand?P.localHand=n.hand.map(fn):P.localHand=[],he&&he.setHand(P.localHand),Ob(i,n,{initial:e})),O.victoryModal.hidden=!(i.status==="finished"&&P.victoryShown)}function Pr(i,e){const t=(e==null?void 0:e.isHost)===!0,n=[...i.seats].sort((f,g)=>f.seatNumber-g.seatNumber);document.activeElement!==O.nameInput&&(O.nameInput.value=zn.displayName);const s=n.map(f=>{const g=f.seatNumber===P.localSeatNumber,_=f.controllerType==="bot",m=_?F("seat.dungeonFamiliar"):f.isHost?F("seat.tableHost"):f.connected?F("seat.wanderingMage"):F("seat.lost"),p=g?F("seat.you"):_?F("seat.familiar"):f.isHost?F("seat.host"):F("seat.guest");return`
      <div class="seat-tile ${g?"seat-tile--you":""} ${_?"seat-tile--bot":""}">
        ${Eb(f.displayName,g?null:f.avatarUrl,"seat-avatar",{bot:_&&!g})}
        <div class="seat-copy">
          <span class="seat-name">${bt(f.displayName)}</span>
          <span class="seat-meta">${bt(m)}</span>
        </div>
        <span class="seat-badge">${p}</span>
      </div>
    `}).join(""),r=Math.max(0,i.maxSeats-n.length),a=Array.from({length:r},()=>`
    <div class="seat-tile seat-tile--empty">
      <span class="seat-avatar">?</span>
      <div class="seat-copy">
        <span class="seat-name">${bt(F("seat.open"))}</span>
        <span class="seat-meta">${bt(F("seat.openMeta"))}</span>
      </div>
    </div>
  `).join("");O.lobbySeats.innerHTML=s+a;const o=P.botSummonQueue,l=Math.max(0,i.maxSeats-n.length-o);O.addBotBtn.disabled=!(t&&l>0),O.addBotBtn.classList.toggle("is-summoning",o>0),O.addBotBtn.setAttribute("aria-busy",String(o>0)),O.addBotLabel&&(O.addBotLabel.textContent=o>0?o>1?F("lobby.summoningMulti",{count:o}):F("lobby.summoning"):F(l===0?"lobby.tableFull":"lobby.summonBot"));const c=t&&n.length>=2&&o===0,u=i.isQuickMatch===!0;O.startBtn.disabled=!c,t?o>0?O.startBtnLabel.textContent=F("lobby.summoningFamiliars"):n.length<2?O.startBtnLabel.textContent=F(u?"lobby.waitingRival":"lobby.needSecondMage"):O.startBtnLabel.textContent=F("lobby.enterDungeon"):O.startBtnLabel.textContent=F("lobby.waitingHost");let d;!e&&i.status!=="lobby"?d=F("lobby.spectatorHint"):t?o>0?d=F("lobby.summoningMore",{count:o,plural:o>1?"s":""}):u&&n.length<2?d=F("lobby.quickHostHint"):n.length<2?d=F("lobby.hintDefault"):d=F("lobby.seatsClaimed",{filled:n.length,max:i.maxSeats}):u?d=F("lobby.quickSeatedHint"):d=F("lobby.hostOpensHint"),O.lobbyHint.textContent=d;const h=[...xb.map(([f,g])=>[f,g,!0]),...yb.map(([f,g])=>[f,g,!1])];O.expansionList.innerHTML=h.map(([f,g,_])=>{var p;const m=((p=i.enabledExpansions)==null?void 0:p[f])===!0;return`
      <button type="button" class="expansion-toggle ${m?"is-on":""}" data-expansion="${f}" ${_&&t?"":"disabled"} aria-pressed="${m}">
        <span>${bt(g)}</span>
        <span class="toggle-track" aria-hidden="true"></span>
      </button>
    `}).join(""),ka()}function Ub(i,e){var s,r,a;const t=(s=e.game)==null?void 0:s.pendingAction,n=Math.max(1,((a=(r=t==null?void 0:t.card)==null?void 0:r.defenseBand)==null?void 0:a.annulationCardsRequired)??1);return i==="annulation"?n>1?F("choice.cancelMulti",{count:n}):F("choice.cancel"):i==="resistance_accrue"?F("choice.resAccrue"):i==="ordre-demmerlaus"?F("choice.ordre"):i==="mirror"?F("choice.mirror"):i==="resist"?F("choice.resist"):Tb(String(i))}function Fb(i,e){var l,c,u;const t=(l=i.game)==null?void 0:l.pendingAction,n=t==null?void 0:t.responders.find(d=>d.seatNumber===P.localSeatNumber),s=(c=i.game)==null?void 0:c.forcedFollowUp,r=(u=i.game)==null?void 0:u.pendingOrdreInterrupt,a=!!(i.status==="in_progress"&&e&&t&&(n==null?void 0:n.state)==="pending"&&r==null),o=new Set;if(a)for(const d of e.hand??[])mf(i,P.localSeatNumber,d)&&o.add(d.instanceId);return{pending:a,ids:o,pendingAction:t,localResponder:n,forced:s,pendingOrder:r}}function Ob(i,e,{initial:t=!1}={}){const n=i.game,s=Fb(i,e);P.responseActive=s.pending,P.responseCardIds=s.ids;const r=(n==null?void 0:n.currentTurnSeatNumber)??null;if(he&&(he.setTurnSeat(r),!P.targetingMode&&!P.dragging&&he.setTargetedSeat(null),he.setHandInteraction({responseActive:P.responseActive,responseCardIds:P.responseCardIds,selectedId:P.targetingMode?P.selectedCardId:"",hoveredId:P.hoveredCardId})),e){O.localName.textContent=e.displayName,O.localHp.textContent=String(Math.max(0,e.hp)),O.localPower.textContent=String(e.powerLevel??1);const a=nf(e.hp);O.localHpBar.style.width=`${Math.round(a*100)}%`,O.localHpBar.parentElement.classList.toggle("is-low",a<=.5&&a>.3),O.localHpBar.parentElement.classList.toggle("is-critical",a<=.3),O.localPortrait.innerHTML=e.avatarUrl?`<img src="${bt(e.avatarUrl)}" alt="" />`:bt(Oc(e.displayName))}else O.localName.textContent=F("hud.spectating"),O.localHp.textContent="—",O.localPower.textContent="—",O.localHpBar.style.width="0%",O.localPortrait.textContent="?";Bb(i),kb(i,e,s),Xb(i),Hb(),Yd(i,e),qb(e),Qb(i,{initial:t}),i.status==="finished"?dS():ur=!1}function Bb(i){var n,s;const e=i.seats.filter(r=>r.seatNumber!==P.localSeatNumber).sort((r,a)=>r.seatNumber-a.seatNumber),t=new Set(e.map(r=>String(r.seatNumber)));for(const[r,a]of js)t.has(r)||(a.remove(),js.delete(r));for(const r of e){const a=String(r.seatNumber);let o=js.get(a);o||(o=document.createElement("div"),o.className="enemy-tag",o.innerHTML=`
        <span class="enemy-avatar"></span>
        <span class="enemy-copy">
          <span class="enemy-name-row"><span data-name></span><span class="enemy-power">✦ <span data-power></span></span></span>
          <span class="enemy-hp-row"><span class="enemy-hp-bar"><i></i></span><span class="enemy-hp-value"></span></span>
        </span>
        <span class="enemy-hand-count"></span>
      `,O.enemyTags.appendChild(o),js.set(a,o)),o.classList.toggle("enemy-tag--bot",r.controllerType==="bot"),o.classList.toggle("is-turn",((n=i.game)==null?void 0:n.currentTurnSeatNumber)===r.seatNumber),o.classList.toggle("is-target",P.targetingMode&&P.hoveredTargetSeat===r.seatNumber);const l=o.querySelector(".enemy-avatar"),c=r.controllerType==="bot";l.classList.toggle("enemy-avatar--familiar",c);const u=c?"familiar":r.avatarUrl?`url:${r.avatarUrl}`:`initials:${r.displayName}`;l.dataset.key!==u&&(l.innerHTML=c?'<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#emblem-familiar" /></svg>':r.avatarUrl?`<img src="${bt(r.avatarUrl)}" alt="" />`:bt(Oc(r.displayName)),l.dataset.key=u),o.querySelector("[data-name]").textContent=r.displayName,o.querySelector("[data-power]").textContent=String(r.powerLevel??1);const d=Math.max(0,r.hp),h=nf(d),f=o.querySelector(".enemy-hp-bar");f.querySelector("i").style.width=`${Math.round(h*100)}%`,f.classList.toggle("is-low",h<=.5&&h>.3),f.classList.toggle("is-critical",h<=.3),o.querySelector(".enemy-hp-value").textContent=F("hud.hpValue",{hp:d}),o.querySelector(".enemy-hand-count").textContent=String(r.handCount??((s=r.hand)==null?void 0:s.length)??0)}}function zb(){if(!he||P.match==null||P.match.status==="lobby")return;const i=window.innerWidth,e=i<=700,t=[...js.entries()];if(e){const u=O.turnBanner&&!O.turnBanner.hidden?O.turnBanner.getBoundingClientRect():null,d=u&&u.height>0?Math.max(112,Math.ceil(u.bottom+8)):122;O.enemyTags.style.top=`${d}px`;for(const[,h]of t)h.style.left="",h.style.top="",h.style.opacity="1";return}O.enemyTags.style.top="";const n=O.topbar?O.topbar.getBoundingClientRect():null,s=O.turnBanner&&!O.turnBanner.hidden?O.turnBanner.getBoundingClientRect():null,r=O.chronicle?O.chronicle.getBoundingClientRect():null,a=r!=null&&r.width>0&&!O.chronicle.classList.contains("is-collapsed"),o=[];n!=null&&n.width>0&&n.height>0&&o.push({left:n.left-6,right:n.right+6,top:n.top-6,bottom:n.bottom+6}),r!=null&&r.width>0&&r.height>0&&o.push({left:r.left-6,right:r.right+6,top:r.top-6,bottom:r.bottom+6}),s!=null&&s.width>0&&s.height>0&&o.push({left:s.left-6,right:s.right+6,top:s.top-6,bottom:s.bottom+6});const l=12,c=6;if(t.length>=3&&!a){const u=t[0][1].offsetWidth||236,d=t[0][1].offsetHeight||59,h=Math.max(1,Math.floor((i-l*2+c)/(u+c)));let f=Math.ceil((n==null?void 0:n.bottom)??0)+12;s!=null&&s.height>0&&(f=Math.max(f,Math.ceil(s.bottom)+12)),r!=null&&r.height>0&&(f=Math.max(f,Math.ceil(r.bottom)+12));for(let g=0;g<t.length;g+=1){const[,_]=t[g],m=Math.floor(g/h),p=g%h,x=Math.min(h,t.length-m*h),E=x*u+(x-1)*c,y=Math.round((i-E)/2);_.style.opacity="1",_.style.left=`${y+p*(u+c)+u/2}px`,_.style.top=`${f+m*(d+c)}px`}return}for(const[u,d]of t){const h=Number(u),f=he.projectSeat(h,3.02);if(!f||!f.visible){d.style.opacity="0";continue}const g=d.offsetWidth||236,_=d.offsetHeight||59,m=g/2,p=a&&r?Math.max(l+g,r.left-14):i-l,x=Math.min(p-m,Math.max(l+m,f.x)),E=x-m;let y=Math.max(l,f.y-12);for(let w=0;w<t.length+2;w+=1){const S=o.find(A=>E<A.right+c&&E+g>A.left-c&&y<A.bottom+c&&y+_>A.top-c);if(!S)break;y=S.bottom+c}o.push({left:E,right:E+g,top:y,bottom:y+_}),d.style.opacity="1",d.style.left=`${x}px`,d.style.top=`${y}px`}}function Ti(i,e,t,n="",s=[],r=null){O.turnBanner.hidden=!1,O.turnBanner.className=`turn-banner ${i?`turn-banner--${i}`:""}`,O.turnBanner.innerHTML=`
    <span class="turn-banner__sigil" aria-hidden="true"></span>
    <span class="turn-banner__eyebrow">${bt(e)}</span>
    <strong class="turn-banner__primary">${bt(t)}</strong>
    ${n?`<span class="turn-banner__hint">${bt(n)}</span>`:""}
    ${s.length>0?`<span class="turn-banner__chips">${s.map(a=>`<span class="turn-banner__chip">${bt(a)}</span>`).join("")}</span>`:""}
    ${r?`<button type="button" class="turn-banner__action" data-banner-action="${bt(r.action)}">${bt(r.label)}</button>`:""}
  `}function kb(i,e,t){var a,o;if(i.status!=="in_progress"||!e){i.status==="in_progress"&&!e?Ti("waiting",F("banner.spectating"),F("banner.duelUnderway"),"",[],{label:F("banner.findNewDuel"),action:"new-duel"}):O.turnBanner.hidden=!0;return}const n=i.game,s=t.pendingAction,r=Kn(i,n==null?void 0:n.currentTurnSeatNumber);if(t.pending&&s){const l=Ql(i,s.actorSeatNumber),c=[...new Set((n.pendingResponseOptions??[]).map(_=>_.choice))],u=c.filter(_=>_!=="pass").map(_=>Ub(_,i)),d=Math.max(1,((a=s.card.defenseBand)==null?void 0:a.annulationCardsRequired)??1),h=gf(i),f=P.responseCardIds.size===0?F(h?"banner.noCounterPass":"banner.noCounter"):c.includes("annulation")&&d>1?F("banner.useCancellations"):F("banner.dragGlowing"),g=Tn(s.card.name);Ti("defense",F("banner.defenseWard"),F("banner.casts",{actor:l,card:g}),f,u,h?{label:F("banner.pass"),action:"pass-defense"}:null);return}if(((o=n==null?void 0:n.forcedFollowUp)==null?void 0:o.actorSeatNumber)===P.localSeatNumber){const l=n.forcedFollowUp;Ti("defense",F("banner.riposteRequired"),F("banner.demandsReply",{card:Tn(l.sourceCardName)}),l.allowedCategories.join(" / "),[],l.consumeMode===!0?null:{label:F("banner.passRiposte"),action:"pass-forced"});return}if(s){const l=(s.responders??[]).filter(c=>c.state==="pending").map(c=>Ql(i,c.seatNumber));l.length>0?Ti("waiting",F("banner.defenseWard"),F("banner.waitingFor",{names:l.join(F("banner.and"))}),Tn(s.card.name)):Ti("waiting",F("banner.resolving"),Tn(s.card.name),F("banner.dungeonHoldsBreath"));return}if((r==null?void 0:r.seatNumber)===P.localSeatNumber){const l=P.hintDismissed?"":F("banner.dragHint");Ti("your-turn",F("banner.yourTurn"),F("banner.chooseCard"),l)}else r?r.controllerType==="bot"?Ti("waiting",F("banner.waiting"),F("banner.weavingSpell",{name:r.displayName})):Ti("waiting",F("banner.waiting"),F("banner.turnOf",{name:r.displayName})):O.turnBanner.hidden=!0}function Hb(i,e,t){O.responseActions.hidden=!0}function jl(){P.specialKey="",P.specialPickedIds=[],O.specialModal.hidden=!0,O.specialOptions.innerHTML=""}async function Vt(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await An(`/api/matches/${encodeURIComponent(Dt)}${i}`,{method:"POST",body:JSON.stringify(e)});jl(),Hn(t)}catch(t){Mt(t.message||F("error.answerRefused")),ct.cancel()}finally{P.actionBusy=!1}}}function Mn(i,e,t,n,s={}){if(P.specialKey!==i){P.specialKey=i,s.preservePicked||(P.specialPickedIds=[]),O.specialModal.hidden=!1,O.specialTitle.textContent=e,O.specialBody.textContent=t,O.specialOptions.innerHTML="";for(const r of n){const a=document.createElement("button");if(a.type="button",a.className=`btn-${r.variant==="primary"?"primary":"ghost"}${r.objectClass?` ${r.objectClass}`:""}`,a.disabled=!!r.disabled,r.imageUrl){const l=document.createElement("img");l.src=r.imageUrl,l.alt="",a.appendChild(l)}const o=document.createElement("span");o.textContent=r.label,a.appendChild(o),a.addEventListener("click",r.onClick),O.specialOptions.appendChild(a)}if(s.range){const{min:r,max:a,value:o,label:l}=s.range,c=document.createElement("div");c.className="special-range";const u=document.createElement("input");u.type="range",u.min=String(r),u.max=String(a),u.value=String(o),u.id="specialRange";const d=document.createElement("output");d.textContent=l(o),u.addEventListener("input",()=>{d.textContent=l(Number(u.value))}),c.append(u,d),O.specialOptions.prepend(c)}}}function Yd(i,e){var h,f,g,_;const t=i.game;if(i.status!=="in_progress"||!e||!t){jl();return}const n=t.pendingOrdreInterrupt;if(n!=null&&n.hidden!==!0){const m=n.actorSeatNumber!=null?Ql(i,n.actorSeatNumber):F("prompt.aMage"),p=n.cardName?Tn(n.cardName):F("prompt.aSpell");Mn(`ordre:${n.cardName??""}:${n.actorSeatNumber??""}:${n.hidden}`,F("choice.ordre"),F("prompt.ordreBody",{actor:m,card:p}),[{label:F("prompt.interrupt"),variant:"primary",onClick:()=>void Vt("/ordre-interrupt",{choice:"cancel"})},{label:F("prompt.letResolve"),onClick:()=>void Vt("/ordre-interrupt",{choice:"pass"})}]);return}const s=t.pendingHandInspection;if((s==null?void 0:s.viewerSeatNumber)===P.localSeatNumber){const m=Kn(i,s.targetSeatNumber),p=((m==null?void 0:m.hand)??[]).map(x=>fn(x).name);Mn(`inspect:${s.targetSeatNumber}:${s.cardName}`,m?F("prompt.handTitle",{name:m.displayName}):F("prompt.theirHand"),p.length>0?p.join(" · "):F("prompt.handEmpty"),[{label:F("prompt.closeWindow"),variant:"primary",onClick:()=>void Vt("/hand-inspection/ack",{})}]);return}const r=t.pendingPublicHandReveal;if(r&&(r.requiredReadySeatNumbers??[]).includes(P.localSeatNumber)&&!(r.readySeatNumbers??[]).includes(P.localSeatNumber)){const m=(r.targetSeatNumbers??[]).map(p=>{const x=Kn(i,p),E=((x==null?void 0:x.hand)??[]).map(y=>fn(y).name);return`${(x==null?void 0:x.displayName)??F("seat.label",{number:p})}: ${E.join(", ")||F("prompt.noCards")}`}).join(`
`);Mn(`reveal:${r.cardName}:${(r.readySeatNumbers??[]).join(",")}`,Tn(r.cardName),m||F("prompt.handsLaidBare"),[{label:F("prompt.ready"),variant:"primary",onClick:()=>void Vt("/public-hand-reveal/ack",{})}]);return}const a=t.pendingObjectChoice;if((a==null?void 0:a.chooserSeatNumber)===P.localSeatNumber){const m=Kn(i,a.ownerSeatNumber),p=(m==null?void 0:m.displayName)??F("prompt.yourRival"),x=Tn(a.cardName);if(a.mode==="choice_swap_hand_or_objects"){Mn(`swap:${a.cardName}:${a.ownerSeatNumber}`,F("prompt.swapTitle"),F("prompt.swapBody",{name:p}),[{label:F("prompt.swapHands"),variant:"primary",onClick:()=>void Vt("/select-object",{objectInstanceId:"__option_hand"})},{label:F("prompt.swapObjects"),onClick:()=>void Vt("/select-object",{objectInstanceId:"__option_objects"})}]);return}if(a.mode==="choice_hp_or_object"||a.mode==="choice_hp_or_redraw"){const w=a.mode==="choice_hp_or_redraw";Mn(`${a.mode}:${a.cardName}:${a.ownerSeatNumber}`,F("prompt.lossTitle",{card:x}),F(w?"prompt.lossRedrawBody":"prompt.lossObjectBody"),[{label:F("prompt.lose25"),variant:"primary",onClick:()=>void Vt("/select-object",{objectInstanceId:w?"__decision_hp":"__choix_hp"})},{label:F(w?"prompt.discardRedraw":"prompt.loseObject"),onClick:()=>void Vt("/select-object",{objectInstanceId:w?"__decision_redraw":"__choix_object"})}]);return}if(a.mode==="mass_attack_staff_turn"){const w=((h=a.objectOptions)==null?void 0:h.find(v=>v.zone==="object"))??((f=a.objectOptions)==null?void 0:f[0]),S=(a.objectOptions??[]).filter(v=>v!==w),A=[];if(w){const v=fn(w);A.push({label:F("prompt.fire",{card:v.name}),imageUrl:v.imageUrl,variant:"primary",objectClass:"object-option",disabled:w.canPlay===!1,onClick:()=>void Vt("/select-object",{objectInstanceId:w.instanceId})})}for(const v of S){const T=fn(v);A.push({label:F("prompt.load",{card:T.name}),imageUrl:T.imageUrl,objectClass:"object-option",onClick:()=>void Vt("/select-object",{objectInstanceId:v.instanceId})})}Mn(`staff:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(v=>`${v.instanceId}:${v.canPlay}`).join(",")}`,x,F("prompt.staffBody"),A);return}const E={remove:F("prompt.objectDestroyTitle"),steal:F("prompt.objectStealTitle"),discard_ring:F("prompt.ringDiscardTitle"),consume_power_ring:F("prompt.ringConsumeTitle")},y=a.mode==="discard_ring"?F("prompt.ringDiscardBody"):a.mode==="consume_power_ring"?F("prompt.ringConsumeBody"):a.mode==="steal"?F("prompt.stealBody",{name:p}):a.mode==="remove"?F("prompt.removeBody",{name:p}):F("prompt.chooseObjectBody",{name:p});Mn(`object:${a.mode}:${a.cardName}:${a.ownerSeatNumber}:${(a.objectOptions??[]).map(w=>w.instanceId).join(",")}`,E[a.mode]??F("prompt.chooseObject"),y,(a.objectOptions??[]).map(w=>{const S=fn(w);return{label:S.name,imageUrl:S.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/select-object",{objectInstanceId:w.instanceId})}}));return}const o=t.pendingBoardResetKeep;if((o==null?void 0:o.chooserSeatNumber)===P.localSeatNumber){const m=o.keepCardCount>1?F("prompt.cardMany",{count:o.keepCardCount}):F("prompt.cardOne");Mn(`keep:${o.cardName}:${(o.cardOptions??[]).map(p=>p.instanceId).join(",")}`,Tn(o.cardName),F("prompt.boardResetBody",{cards:m}),(o.cardOptions??[]).map(p=>{const x=fn(p);return{label:x.name,imageUrl:x.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/board-reset/keep",{cardInstanceId:p.instanceId})}}));return}const l=t.pendingPickpocket;if((l==null?void 0:l.chooserSeatNumber)===P.localSeatNumber){const m=Kn(i,l.targetSeatNumber),p=(m==null?void 0:m.displayName)??F("prompt.yourRival");Mn(`pickpocket:${l.cardName}:${(l.cardOptions??[]).map(x=>x.instanceId).join(",")}:${P.specialPickedIds.join(",")}`,Tn(l.cardName),F("prompt.pickpocketBody",{count:l.takeCardCount,plural:l.takeCardCount===1?"":"s",name:p}),[...(l.cardOptions??[]).map(x=>{const E=fn(x),y=P.specialPickedIds.includes(x.instanceId);return{label:E.name,imageUrl:E.imageUrl,variant:y?"primary":"ghost",objectClass:"object-option",onClick:()=>{y?P.specialPickedIds=P.specialPickedIds.filter(w=>w!==x.instanceId):P.specialPickedIds.length<l.takeCardCount&&(P.specialPickedIds=[...P.specialPickedIds,x.instanceId]),P.specialKey="",Yd(P.match,mi())}}}),{label:F("prompt.take",{count:P.specialPickedIds.length,total:l.takeCardCount}),variant:"primary",disabled:P.specialPickedIds.length!==l.takeCardCount,onClick:()=>void Vt("/pickpocket",{takeCardInstanceIds:P.specialPickedIds})}],{preservePicked:!0});return}const c=t.pendingSacrificeChoice;if((c==null?void 0:c.actorSeatNumber)===P.localSeatNumber){Mn(`sacrifice:${c.cardName}:${c.maxAmount}`,Tn(c.cardName),F("prompt.sacrificeBody",{max:c.maxAmount}),[{label:F("prompt.offerLife"),variant:"primary",onClick:()=>{var m;return void Vt("/sacrifice-choice",{amount:Number(((m=document.getElementById("specialRange"))==null?void 0:m.value)??0)})}}],{range:{min:0,max:c.maxAmount,value:Math.min(5,c.maxAmount),label:m=>F("prompt.hpValue",{value:m})}});return}const u=t.pendingSorcellerieSacrificeChoice;if((u==null?void 0:u.actorSeatNumber)===P.localSeatNumber){Mn(`sorcellerie:${u.cardName}:${((g=u.duplicateCard)==null?void 0:g.instanceId)??""}`,Tn(u.cardName),u.duplicateCard?F("prompt.sorcellerieBodyCard",{card:fn(u.duplicateCard).name}):F("prompt.sorcellerieBodyNoCard"),[{label:F("prompt.offerDuplicate"),variant:"primary",onClick:()=>void Vt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!1})},{label:F("prompt.refuseSacrifice"),onClick:()=>void Vt("/sorcellerie-sacrifice-choice",{waiveSacrifice:!0})}]);return}const d=t.pendingDeathSearch;if((d==null?void 0:d.chooserSeatNumber)===P.localSeatNumber){Mn(`death-search:${d.cardName}:${d.selectedCorpseSeatNumber??""}:${(d.cardOptions??[]).map(m=>m.instanceId).join(",")}`,Tn(d.cardName),((_=d.cardOptions)==null?void 0:_.length)>0?F("prompt.deathSearchBody",{count:d.keepCardCount}):F("prompt.deathEmpty"),[...(d.corpseOptions??[]).filter(m=>d.selectedCorpseSeatNumber==null).map(m=>({label:F("prompt.corpse",{name:m.displayName,count:m.cardCount,plural:m.cardCount===1?"":"s"}),onClick:()=>void Vt("/death-search",{corpseSeatNumber:m.seatNumber})})),...(d.cardOptions??[]).map(m=>{const p=fn(m);return{label:p.name,imageUrl:p.imageUrl,variant:"ghost",objectClass:"object-option",onClick:()=>void Vt("/death-search",{keepCardInstanceIds:[m.instanceId]})}}),{label:F("prompt.letDeadRest"),onClick:()=>void Vt("/death-search",{decline:!0})}]);return}jl()}const zh=["#8c231c","#1f4f86","#2c6a3f","#6a3c8a","#96580f","#166b6e","#a12d5a","#59651d","#3b3f93","#8a3b16"];function Gb(i,e){const t=parseInt(i.slice(1),16),n=t>>16&255,s=t>>8&255,r=t&255;return`rgba(${n}, ${s}, ${r}, ${e})`}function Vb(i){const e=new Map;return[...(i==null?void 0:i.seats)??[]].sort((n,s)=>n.seatNumber-s.seatNumber).forEach((n,s)=>{const r=zh[s%zh.length];e.set(n.seatNumber,{ink:r,soft:Gb(r,.13)})}),e}function io(i){var e;P.chronicleCollapsed=i,(e=O.chronicle)==null||e.classList.toggle("is-collapsed",i),O.chronicleToggle&&(O.chronicleToggle.setAttribute("aria-expanded",String(!i)),O.chronicleToggle.setAttribute("aria-label",F(i?"hud.expandChronicle":"hud.minimizeChronicle")),O.chronicleToggle.title=F(i?"hud.expandChronicle":"hud.minimizeChronicle"),i||O.chronicleToggle.classList.remove("has-unread"))}function Wb(){const i=!P.chronicleCollapsed;io(i);try{window.localStorage.setItem(kd,i?"1":"0")}catch{}!i&&O.chronicleEntries&&requestAnimationFrame(()=>{O.chronicleEntries.scrollTop=O.chronicleEntries.scrollHeight})}function Xb(i){var c,u,d,h;const e=_f(i,Un),t=Vb(i);O.turnCounter.textContent=F("hud.turn",{turn:((c=i.game)==null?void 0:c.turnNumber)??1});const n=[...(i==null?void 0:i.seats)??[]].sort((f,g)=>f.seatNumber-g.seatNumber);O.chronicleLegend.hidden=n.length===0,O.chronicleLegend.innerHTML=n.map(f=>{const g=t.get(f.seatNumber),_=f.seatNumber===P.localSeatNumber;return`<span class="chronicle-legend__item${_?" is-you":""}" style="--seat-color: ${g.ink}" title="${bt(f.displayName)}${_?` ${bt(F("hud.youTag"))}`:""}"><i aria-hidden="true"></i><span>${bt(f.displayName)}</span></span>`}).join("");const s=`${Un}:${i.instanceId}:${((u=i.game)==null?void 0:u.startedAt)??""}:${e.length}:${((d=e.at(-1))==null?void 0:d.id)??""}:${n.map(f=>f.displayName).join(",")}`;if(s===P.chronicleSignature)return;const r=P.chronicleSignature!=="",a=O.chronicleEntries,o=a.scrollTop,l=a.scrollHeight<=a.clientHeight+4||a.scrollHeight-a.scrollTop-a.clientHeight<=36;if(P.chronicleSignature=s,P.chronicleCollapsed&&r&&((h=O.chronicleToggle)==null||h.classList.add("has-unread")),e.length===0){a.innerHTML=`<p class="chronicle-empty">${bt(F("hud.chronicleEmpty"))}</p>`,a.scrollTop=0;return}a.innerHTML=e.map((f,g)=>{const _=f.seatNumber!=null?t.get(f.seatNumber):null,m=["chronicle-entry"];g===e.length-1&&m.push("is-latest"),_&&m.push("has-seat");const p=_?` style="--seat-color: ${_.ink}; --seat-soft: ${_.soft};"`:"";return`<p class="${m.join(" ")}"${p} data-seat="${f.seatNumber??""}">${bt(f.content)}</p>`}).join(""),a.scrollTop=l?a.scrollHeight:o}function qb(i){var t,n,s,r,a;if(i==null)return;const e=new Set((i.hand??[]).map(o=>o.instanceId));if(P.hoveredCardId&&!e.has(P.hoveredCardId)&&(P.hoveredCardId=""),P.selectedCardId&&!e.has(P.selectedCardId)&&Ci(),P.inspectCardId&&O.inspectModal&&!O.inspectModal.hidden){const o=e.has(P.inspectCardId),l=(((t=P.match)==null?void 0:t.seats)??[]).some(u=>(u.objects??[]).some(d=>d.instanceId===P.inspectCardId)),c=((a=(r=(s=(n=P.match)==null?void 0:n.game)==null?void 0:s.lastPlayedCard)==null?void 0:r.card)==null?void 0:a.instanceId)===P.inspectCardId;!o&&!l&&!c&&Ci()}}function Yb(i){const e=[];for(const t of i.eventLog??[])P.seenEventIds.has(t.id)||(P.seenEventIds.add(t.id),e.push(t));return e}function kc(i){var n;ui+=1,Er=Promise.resolve(),Es=0,Hi=0,ur=!1,Vh.hide();const e=i==null?void 0:i.game,t=(e==null?void 0:e.eventLog)??[];P.seenEventIds=new Set(t.map(s=>s.id)),P.presentedPlan=db((i==null?void 0:i.seats)??[],e==null?void 0:e.lastPlayedCard,t),P.lastDefenseKey=((n=e==null?void 0:e.pendingAction)==null?void 0:n.boxId)??""}function $d(i){kc(i),(i==null?void 0:i.status)==="finished"&&!P.victoryShown&&jd(i)}function $b(i){const e=ab(i);return i.length>xa.maxBatchEvents||e>xa.maxBatchDice||Es>=xa.maxPendingBeats||Hi>0&&Hi+e>xa.maxPendingDice}async function Jb(i,e=!1,t=null,n=ui){var u;const s=i.seatNumber!=null&&i.seatNumber===P.localSeatNumber,r=i.seatNumber==null?F("dice.dungeon"):s?F("dice.you"):((u=Kn(P.match,i.seatNumber))==null?void 0:u.displayName)??F("seat.label",{number:i.seatNumber}),a=String(i.notation??"").toUpperCase(),o=e?Ih.fast:Ih.normal;let l=!1;const c=()=>{l||(l=!0,n===ui&&(t==="win"?ct.diceWin():t==="lose"&&ct.diceLose()))};ct.dice();try{await Vh.roll(i.notation,{resolvedResult:{total:i.total,values:i.values},themeColor:xf(i.seatNumber),placement:tS(),introText:s?F("dice.youRoll",{notation:a}):F("dice.rolls",{name:r,notation:a}),resultText:F("dice.result",{notation:a,total:i.total}),timeScale:o.timeScale,holdMs:o.holdMs,waitUntilHidden:!0,onResult:c})}finally{c()}}function Kb(i){if(i.kind==="card"){const e=fn(Jd(i.card));he&&(he.showPlayedCard(e,i.actorSeatNumber),he.triggerCardEffect(e,i.actorSeatNumber,i.targetSeatNumbers??[])),ct.cast(jb(e)),P.hintDismissed=!0;return}if(i.kind==="hp"){i.delta<0?(he&&he.triggerDamage(i.seatNumber,Math.abs(i.delta)),kh(i.seatNumber,`−${Math.abs(i.delta)}`,"damage"),ct.impact(),i.seatNumber===P.localSeatNumber&&eS()):i.delta>0&&(he&&he.triggerHeal(i.seatNumber,i.delta),kh(i.seatNumber,`+${i.delta}`,"heal"),ct.heal());return}i.kind==="turn"&&i.seatNumber===P.localSeatNumber&&ct.select()}function Zb(i,e=null){const t=ui,n=i.reduce((s,r)=>s+(r.kind==="dice"?1:0),0);Es+=1,Hi+=n,Er=Er.catch(()=>{}).then(async()=>{for(const s of i){if(t!==ui)return;if(s.kind==="dice"){const r=Hi>=2;try{await Jb(s.roll,r,(e==null?void 0:e.get(s.roll.id))??null,t)}catch(a){console.warn("Dice playback unavailable:",a)}if(t!==ui)return;Hi=Math.max(0,Hi-1)}else Kb(s)}}).catch(s=>console.warn("Presentation playback unavailable:",s)).finally(()=>{t===ui&&(Es=Math.max(0,Es-1))})}function Qb(i,{initial:e=!1}={}){var a;const t=i.game;if(e||t==null){kc(i);return}if(P.responseActive){const o=((a=t.pendingAction)==null?void 0:a.boxId)??"";o!==P.lastDefenseKey&&(P.lastDefenseKey=o,ct.ward())}else P.lastDefenseKey="";const n=Yb(t);if(document.hidden||$b(n)){$d(i);return}const{steps:s,plan:r}=fb({freshEvents:n,seats:i.seats,lastPlayedCard:t.lastPlayedCard,plan:P.presentedPlan});if(P.presentedPlan=r,s.length>0){const o=ub(n,P.localSeatNumber,t.eventLog??[]);Zb(s,o)}}function Jd(i){return{...i,zone:i.zone??"center"}}function jb(i){const e=`${(i==null?void 0:i.name)??""} ${(i==null?void 0:i.cardId)??""}`.toLowerCase();return/fire|flame|feu|inferno|burn|brul|dragon/.test(e)?"fire":/ice|frost|glace|gel|froid|cold|freeze/.test(e)?"ice":/death|mort|dark|tenebre|curse|malediction|demon|vampir|sang|blood|sacrifice/.test(e)?"dark":"arcane"}function kh(i,e,t){if(!he)return;const n=he.projectSeat(i,1.7);if(!n||!n.visible)return;const s=document.createElement("div");s.className=`float-number ${t==="heal"?"is-heal":t==="mana"?"is-mana":""}`,s.textContent=e,s.style.left=`${n.x}px`,s.style.top=`${n.y}px`,O.floatLayer.appendChild(s),window.setTimeout(()=>s.remove(),1400)}function eS(){Fn.classList.remove("is-hurt"),Fn.offsetWidth,Fn.classList.add("is-hurt"),window.clearTimeout(Fh),Fh=window.setTimeout(()=>Fn.classList.remove("is-hurt"),720)}function tS(){const i=window.innerWidth,e=window.innerHeight,t=Math.max(280,Math.min(440,Math.round(i*.28),i-32)),n=Math.max(200,Math.min(270,Math.round(e*.27))),s=Math.round((i-t)/2),r=Math.round(Math.max(96,Math.min(e*.4-n/2+34,e-n-170)));return{left:s,top:r,width:t,height:n}}function Hc(i,e={}){var t;if(i){if(!En){Mt(F("error.inspector"));return}Ir(),P.selectedCardId="",P.inspectCardId=i.instanceId,he&&he.setHandInteraction({selectedId:""}),(t=O.inspectCanvas)==null||t.setAttribute("aria-label",F("a11y.inspectCanvasCard",{name:i.name})),document.body.classList.add("is-inspecting"),O.inspectModal.hidden=!1,En==null||En.open(i,e.origin??null),ct.select()}}function Gc(){P.inspectCardId="",document.body.classList.remove("is-inspecting"),O.inspectModal.hidden=!0,En==null||En.close()}function Kd(){Gc(),P.selectedCardId="",P.targetingMode=!1,P.hoveredTargetSeat=null,he&&(he.setHandInteraction({selectedId:"",hoveredId:P.hoveredCardId}),he.setTargetedSeat(null))}function Ci(){Kd()}function nS(){Kl=performance.now()+380,Ci()}function Ir(){let i=!1;P.hoveredCardId&&(P.hoveredCardId="",he&&he.setHandInteraction({hoveredId:""}),i=!0),P.hoveredTableCardId&&(P.hoveredTableCardId="",he&&he.setTableHover(""),i=!0),i&&(Rt.style.cursor="default")}function iS(){P.hoveredTableCardId&&(P.hoveredTableCardId="",he&&he.setTableHover(""))}function sS(){var i;return!he||((i=P.match)==null?void 0:i.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||Ft!=null||dn!=null||P.targetingMode||P.selectedCardId!==""||!O.inspectModal.hidden||!O.specialModal.hidden||!O.victoryModal.hidden||!O.modeGate.hidden||!O.lobby.hidden}function Zd(){if(!ki||sS())return P.hoveredCardId;const i=he.pickHandCard(ki.x,ki.y),e=(i==null?void 0:i.instanceId)??"";return e!==P.hoveredCardId&&(P.hoveredCardId=e,he.setHandInteraction({hoveredId:e}),Rt.style.cursor!=="grabbing"&&(Rt.style.cursor=e?"grab":"default"),e!==""&&ct.hover()),e}function rS(i,e=null){i!=null&&i.card&&(Ir(),Hc(i.card,{origin:e}))}const aS=new Set(["expulsion-temporaire","la-ceinture-qui-disparait"]);function oS(i){var t,n;const e=Wh(i,(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.viergeReplayCard);return e==="single_opponent"||e==="single_player_or_object"||aS.has(i.cardId)&&e!=="self"}function Vc(i,e=""){P.targetingMode=i,P.selectedCardId=e,Gc(),he&&he.setHandInteraction({selectedId:e}),P.hoveredTargetSeat=null,he&&he.setTargetedSeat(null)}async function ya(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await An(`/api/matches/${encodeURIComponent(Dt)}/play-card`,{method:"POST",body:JSON.stringify({cardInstanceId:i,...e})});Ci(),Hn(t),P.hoveredCardId="",P.hintDismissed=!0,he&&he.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(t){Mt(t.message||F("error.cardResisted")),ct.cancel()}finally{P.actionBusy=!1}}}async function lS(i){var t,n,s,r,a;if(P.actionBusy)return;const e=bf(i);if(e!=null){P.actionBusy=!0;try{const o={choice:e};if(e==="annulation"){const c=(n=(t=P.match)==null?void 0:t.game)==null?void 0:n.pendingAction,u=Math.max(1,((r=(s=c==null?void 0:c.card)==null?void 0:s.defenseBand)==null?void 0:r.annulationCardsRequired)??1),d=(((a=mi())==null?void 0:a.hand)??[]).filter(h=>h.cardId==="annulation").length;o.annulationCount=Math.max(1,Math.min(u,d))}const l=await An(`/api/matches/${encodeURIComponent(Dt)}/respond`,{method:"POST",body:JSON.stringify(o)});ct.ward(),Ci(),Hn(l),P.hoveredCardId="",he&&he.setHandInteraction({hoveredId:"",selectedId:"",draggingId:"",dragNdc:null})}catch(o){Mt(o.message||F("error.defenseUnanswered")),ct.cancel()}finally{P.actionBusy=!1}}}async function Qo(i="defense"){if(!P.actionBusy){P.actionBusy=!0;try{const e=i==="forced"?await An(`/api/matches/${encodeURIComponent(Dt)}/forced-follow-up/pass`,{method:"POST",body:"{}"}):await An(`/api/matches/${encodeURIComponent(Dt)}/respond`,{method:"POST",body:JSON.stringify({choice:"pass"})});Ci(),Hn(e)}catch(e){Mt(e.message||F("error.pass"))}finally{P.actionBusy=!1}}}async function cS(i,e){if(!P.actionBusy){P.actionBusy=!0;try{const t=await An(`/api/matches/${encodeURIComponent(Dt)}/host/expansion`,{method:"POST",body:JSON.stringify({expansion:i,enabled:e})});Hn(t)}catch(t){Mt(t.message||F("error.expansion"))}finally{P.actionBusy=!1}}}let Ra=!1;async function Qd(){var i,e;if(!(Ra||P.botSummonQueue<=0)){Ra=!0;try{for(;P.botSummonQueue>0;){const t=P.match;if(!t||t.status!=="lobby"){P.botSummonQueue=0;break}if(t.seats.length>=t.maxSeats){P.botSummonQueue=0,Mt(F("lobby.seatClaimedError"));break}P.botSummonQueue-=1;try{const n=await An(`/api/matches/${encodeURIComponent(Dt)}/host/add-bot`,{method:"POST",body:JSON.stringify({difficulty:"normal"})});Hn(n),ct.shuffle()}catch(n){P.botSummonQueue=0,Mt(n.message||F("lobby.familiarRefused")),((i=P.match)==null?void 0:i.status)==="lobby"&&Pr(P.match,mi(P.match));break}}}finally{Ra=!1,P.botSummonQueue>0?Qd():((e=P.match)==null?void 0:e.status)==="lobby"&&Pr(P.match,mi(P.match))}}}function uS(){const i=P.match,e=mi(i);if(!i||i.status!=="lobby"||(e==null?void 0:e.isHost)!==!0)return;if(i.seats.length+P.botSummonQueue>=i.maxSeats){Mt(F("lobby.seatClaimedError")),Pr(i,e);return}P.botSummonQueue=Math.min(P.botSummonQueue+1,i.maxSeats-i.seats.length),Pr(i,e),Qd()}async function hS(){var i,e;if(!(P.actionBusy||Ra||P.botSummonQueue>0)){P.actionBusy=!0;try{if(((i=P.match)==null?void 0:i.status)==="lobby"&&((e=mi())==null?void 0:e.isHost)===!0&&!await af())return;const t=await An(`/api/matches/${encodeURIComponent(Dt)}/host/start`,{method:"POST",body:"{}"});Hn(t),ct.unlock(),ct.shuffle(),ct.ward()}catch(t){Mt(t.message||F("lobby.startFailed"))}finally{P.actionBusy=!1}}}function dS(i){if(P.victoryShown||ur)return;ur=!0;const e=ui;Er=Er.catch(()=>{}).then(()=>{var t;e===ui&&(ur=!1,((t=P.match)==null?void 0:t.status)==="finished"&&!P.victoryShown&&jd(P.match))})}function jd(i){var o,l;P.victoryShown=!0;const e=(o=i.game)==null?void 0:o.winnerSeatNumber,t=Kn(i,e),n=P.localSeatNumber??((l=mi(i))==null?void 0:l.seatNumber)??null,s=t==null?"draw":n==null?"spectator":e===n?"win":"loss",r=(t==null?void 0:t.displayName)??F("victory.noOne"),a=O.victoryModal.querySelector(".victory-card .panel-eyebrow");if(O.victoryModal.dataset.outcome=s,a&&(a.textContent=F(s==="win"?"victory.kickerWin":s==="loss"?"victory.kickerLoss":"victory.kickerNeutral")),O.victoryTitle.textContent=F(s==="win"?"victory.titleWin":s==="loss"?"victory.titleLoss":s==="spectator"?"victory.titleSpectator":"victory.titleDraw"),t){const c=F(s==="win"?"victory.lineWin":s==="loss"?"victory.lineLoss":"victory.lineOther");O.victoryBody.innerHTML=`<span class="victory-winner">${bt(r)}</span>
<span class="victory-winner-line">${c}</span>`,O.topbarTableLabel.textContent=F("top.winner",{name:r})}else O.victoryBody.innerHTML=`<span class="victory-winner-line">${bt(F("victory.lineDraw"))}</span>`,O.topbarTableLabel.textContent=F("top.dustSettles");O.victoryModal.hidden=!1,Vc(!1),s==="win"?ct.victory():ct.defeat(),window.setTimeout(()=>O.victoryAgainBtn.focus({preventScroll:!0}),60)}function fS(){const i=n=>{const s=Rt.getBoundingClientRect();Zo={x:(n.clientX-s.left)/Math.max(1,s.width)*2-1,y:-((n.clientY-s.top)/Math.max(1,s.height)*2-1)}};Rt.addEventListener("pointerdown",n=>{var r;if(n.button!==0&&n.pointerType!=="touch"||(ct.unlock(),((r=P.match)==null?void 0:r.status)!=="in_progress"||P.localSeatNumber==null))return;ki=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY};const s=he.pickHandCard(n.clientX,n.clientY);if(s){n.preventDefault(),i(n),Ft={instanceId:s.instanceId,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,lastX:n.clientX,lastY:n.clientY,moved:!1,discardOver:!1,tableOver:!1,targetSeat:null};try{Rt.setPointerCapture(n.pointerId)}catch{}return}if(!P.targetingMode){const a=he.pickTableCard(n.clientX,n.clientY);if(a){n.preventDefault();const o=a.screenRect??{x:n.clientX-65,y:n.clientY-90,width:130,height:195};rS(a,o);return}}if(P.targetingMode){const a=he.pickOpponent(n.clientX,n.clientY);if(a!=null){const o=P.localHand.find(l=>l.instanceId===P.selectedCardId);o&&(Vc(!1),ya(o.instanceId,{mode:"active",targetSeatNumber:a}))}}if(!P.targetingMode&&he.getHandScrollInfo().scrollable&&he.isPointInHandZone(n.clientX,n.clientY)){n.preventDefault(),dn={pointerId:n.pointerId,startX:n.clientX,lastX:n.clientX,moved:!1};try{Rt.setPointerCapture(n.pointerId)}catch{}Rt.style.cursor="grabbing"}}),Rt.addEventListener("pointermove",n=>{var a;if(((a=P.match)==null?void 0:a.status)!=="in_progress"||P.localSeatNumber==null)return;if(i(n),ki=n.pointerType==="touch"?null:{x:n.clientX,y:n.clientY},dn){const o=n.clientX-dn.lastX;dn.lastX=n.clientX,!dn.moved&&Math.abs(n.clientX-dn.startX)>4&&(dn.moved=!0),dn.moved&&o!==0&&(n.cancelable&&n.preventDefault(),Ir(),he.scrollHandByDragPixels(o),Rt.style.cursor="grabbing");return}if(Ft){if(Ft.lastX=n.clientX,Ft.lastY=n.clientY,!Ft.moved&&Math.hypot(n.clientX-Ft.startX,n.clientY-Ft.startY)>8&&(Ft.moved=!0,P.dragging=!0,P.hoveredCardId="",Gc(),he&&he.setHandInteraction({draggingId:Ft.instanceId,dragNdc:Zo,hoveredId:""})),Ft.moved){const o=he.pickOpponent(n.clientX,n.clientY),l=O.discardZone.getBoundingClientRect(),c=n.clientX>=l.left&&n.clientX<=l.right&&n.clientY>=l.top&&n.clientY<=l.bottom,u=o==null&&he.isOverPlayArea(n.clientX,n.clientY);Ft.discardOver=c,Ft.tableOver=u,Ft.targetSeat=o,O.discardZone.classList.toggle("is-over",c),he&&(he.setHandInteraction({dragNdc:Zo}),he.setTargetedSeat(o))}return}const s=Zd();let r="";if(!s&&!P.targetingMode){const o=he.pickTableCard(n.clientX,n.clientY);r=(o==null?void 0:o.card.instanceId)??""}if(r!==P.hoveredTableCardId&&(P.hoveredTableCardId=r,he&&he.setTableHover(r)),P.targetingMode){const o=he.pickOpponent(n.clientX,n.clientY);P.hoveredTargetSeat=o,he&&he.setTargetedSeat(o)}Rt.style.cursor=s?"grab":P.targetingMode?P.hoveredTargetSeat!=null?"crosshair":"default":r?"pointer":"default"});const e=n=>{var l,c,u,d;if(!Ft)return;const s=Ft;Ft=null,P.dragging=!1,O.discardZone.classList.remove("is-over");try{(l=Rt.hasPointerCapture)!=null&&l.call(Rt,s.pointerId)&&Rt.releasePointerCapture(s.pointerId)}catch{}he&&(he.setHandInteraction({draggingId:"",dragNdc:null}),he.setTargetedSeat(null));const r=P.localHand.find(h=>h.instanceId===s.instanceId);if(!s.moved){if(r){const h=((c=he==null?void 0:he.getHandCardScreenRect)==null?void 0:c.call(he,r.instanceId))??{x:s.startX-62,y:s.startY-88,width:124,height:186};Hc(r,{origin:h})}return}if(!r)return;if(P.responseActive){if(!P.responseCardIds.has(r.instanceId)){Mt(F("error.cannotAnswer")),ct.cancel();return}const h=O.discardZone.getBoundingClientRect(),f=n.clientX>=h.left&&n.clientX<=h.right&&n.clientY>=h.top&&n.clientY<=h.bottom;s.tableOver||s.targetSeat!=null||f?lS(r):Mt(F("error.dropDefense"));return}const a=O.discardZone.getBoundingClientRect();if(n.clientX>=a.left&&n.clientX<=a.right&&n.clientY>=a.top&&n.clientY<=a.bottom){if(!yf(P.match,P.localSeatNumber)){Mt(F("error.discardTurn")),ct.cancel();return}ct.discard(),ya(r.instanceId,{mode:"inactive"});return}if(!r.canPlay){Mt(r.disabledReason||F("error.cannotPlay")),ct.cancel();return}if(s.targetSeat!=null){ya(r.instanceId,{mode:"active",targetSeatNumber:s.targetSeat});return}if(s.tableOver){const h=Wh(r,(d=(u=P.match)==null?void 0:u.game)==null?void 0:d.viergeReplayCard);if(oS(r)){Mt(F("error.needsTarget")),ct.cancel();return}if(h==="target_object"){Mt(F("error.objectTargeting")),ct.cancel();return}ya(r.instanceId,{mode:"active",targetSeatNumber:h==="self_or_single_opponent"||h==="self"?P.localSeatNumber:void 0});return}Mt(F("error.dropZone"))},t=()=>{var s;if(!dn)return;const n=dn;dn=null;try{(s=Rt.hasPointerCapture)!=null&&s.call(Rt,n.pointerId)&&Rt.releasePointerCapture(n.pointerId)}catch{}Rt.style.cursor="default"};window.addEventListener("pointerup",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",n=>{Ft&&(Ft=null,P.dragging=!1,O.discardZone.classList.remove("is-over"),he&&(he.setHandInteraction({draggingId:"",dragNdc:null}),he.setTargetedSeat(null)))}),window.addEventListener("pointercancel",t),Rt.addEventListener("pointerleave",()=>{Ft||dn||(ki=null,Ir(),Rt.style.cursor="default")}),Rt.addEventListener("wheel",n=>{var r;if(((r=P.match)==null?void 0:r.status)!=="in_progress"||P.dragging||Ft||dn||!O.inspectModal.hidden||!O.specialModal.hidden||!O.victoryModal.hidden)return;let s=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;s!==0&&(n.deltaMode===1?s*=32:n.deltaMode===2&&(s*=window.innerHeight),!(!he||!he.scrollHandByWheel(s))&&(n.preventDefault(),ki={x:n.clientX,y:n.clientY},iS()))},{passive:!1})}function pS(){try{const i=window.localStorage.getItem(Hd);return i==="fast"||i==="full"?i:"auto"}catch{return"auto"}}function mS(){const i=new URL(window.location.href);!i.searchParams.has("fast")&&!i.searchParams.has("hq")||(i.searchParams.delete("fast"),i.searchParams.delete("hq"),window.history.replaceState({},"",i.toString()))}function Fs(){if(!O.qualityBtn)return;const i=he!=null;O.qualityBtn.disabled=!i;const e=i&&he.fastMode===!0;O.qualityLabel&&(O.qualityLabel.textContent=F(e?"quality.fast":"quality.full")),O.qualityBtn.dataset.mode=e?"fast":"full",O.qualityBtn.title=F(e?"quality.fastTitle":"quality.fullTitle"),O.qualityBtn.setAttribute("aria-label",F(e?"quality.fastAria":"quality.fullAria"))}function gS(){if(!he)return;jn&&(jn.cancelled=!0,jn=null),Ns=!1,za=!1,Fi=0,hr="",dr=0;const i=he.fastMode?"full":"fast";he.setQuality(i),Wc(i),mS(),Fs()}function _S(i){if(!O.fpsReadout||!O.fpsValue)return;const e=Math.max(0,Math.round(Number(i)||0));O.fpsValue.textContent=`${e} ${F("top.fpsUnit")}`,O.fpsReadout.dataset.level=e>=50?"good":e>=30?"warn":"low"}let jn=null,Ns=!1,za=!1,Fi=0,hr="",dr=0;const di=[];function Wc(i){try{window.localStorage.setItem(Hd,i)}catch{}}function vS(i){var s;if(_S(i),di.push({at:performance.now(),fps:Number(i)||0}),di.length>30&&di.shift(),!za||!he||he.fastMode)return;const e=P.match,t=`${(e==null?void 0:e.status)??"none"}:${((s=e==null?void 0:e.seats)==null?void 0:s.length)??0}`,n=performance.now();t!==hr&&(hr=t,dr=n+vb,Fi=0),!(n<dr)&&(Fi=i<gb?Fi+1:0,Fi>=_b&&(za=!1,Fi=0,hr="",dr=0,he.setQuality("fast"),Wc("fast"),Fs(),Mt(F("quality.autoFast"))))}function ef(i){return new Promise(e=>window.setTimeout(e,i))}function ec(i){return i.length===0?0:i.reduce((e,t)=>e+t,0)/i.length}async function tc(i,e){const t=performance.now();return await ef(e),i.cancelled||!he?[]:di.filter(n=>n.at>=t).map(n=>n.fps)}async function nc(i,e){const t=performance.now();for(;!i.cancelled&&he&&performance.now()-t<e;){if(di.length>=2){const n=di.slice(-2);if(n[0].fps>=20&&n[1].fps>=20)return}await ef(120)}}function Pa(i,e){if(i.cancelled||!he)return;jn=null,Ns=!1;const t=e!=="full";he.fastMode!==t&&he.setQuality(e),Wc(e),za=e==="full",Fi=0,hr="",dr=0,Fs(),Mt(F(e==="full"?"quality.autoFull":"quality.autoFast"))}async function xS(){const i={cancelled:!1};if(jn=i,di.length=0,await nc(i,2500),i.cancelled||!he)return;let e=await tc(i,1200);if(!(i.cancelled||!he)){if(e.length===0){jn=null,Ns=!0;return}if(ec(e)<Gd){Pa(i,"fast");return}he.setQuality("full"),Fs(),di.length=0,await nc(i,3e3),!(i.cancelled||!he)&&(e=await tc(i,1200),!(i.cancelled||!he)&&(e.length>0&&ec(e)>=mb?Pa(i,"full"):Pa(i,"fast")))}}function tf(){var t;if(!Ns||jn||!he)return;const i=P.match;!i||!(i.status==="in_progress"||(((t=i.seats)==null?void 0:t.length)??0)>=3)||(Ns=!1,xS())}async function yS(){const i={cancelled:!1};if(jn=i,di.length=0,await nc(i,3500),i.cancelled||!he)return;const e=await tc(i,1200);if(!(i.cancelled||!he)){if(e.length===0){jn=null;return}if(P.match==null&&ec(e)<Gd){Pa(i,"fast");return}jn=null,Ns=!0,tf()}}function so(i=P.match){const e=Number(i==null?void 0:i.startingHealth);return Number.isInteger(e)&&e>=eo&&e<=to?e:Vd}function nf(i,e=so()){const t=Math.max(1,Number.isFinite(e)?e:Vd);return Math.max(0,Math.min(1,i/Math.max(t,i)))}function sf(){var t;const i=((t=O.startingHealthInput)==null?void 0:t.value)??"";if(String(i).trim()==="")return null;const e=Number(i);return Number.isInteger(e)&&e>=eo&&e<=to?e:null}function ka(){var s,r,a,o;if(!O.startingHealthInput)return;const i=((s=mi())==null?void 0:s.isHost)===!0,e=((r=P.match)==null?void 0:r.status)==="lobby",t=i&&e&&!P.healthSaving,n=so();document.activeElement!==O.startingHealthInput&&(O.startingHealthInput.value=String(n)),O.startingHealthInput.disabled=!t,O.healthDownBtn&&(O.healthDownBtn.disabled=!t),O.healthUpBtn&&(O.healthUpBtn.disabled=!t),(a=O.startingHealthField)==null||a.classList.toggle("is-readonly",!i),(o=O.startingHealthField)==null||o.classList.toggle("is-saving",P.healthSaving),O.startingHealthInput.title=F(i?"health.fieldTitleHost":"health.fieldTitleGuest"),O.startingHealthField&&(O.startingHealthField.title=i?"":F("health.onlyHost"),O.startingHealthField.setAttribute("aria-busy",String(P.healthSaving)))}async function rf(i){var t;if(((t=P.match)==null?void 0:t.status)!=="lobby")return!1;P.healthSaving=!0,ka();const e=(async()=>{try{const n=await An(`/api/matches/${encodeURIComponent(Dt)}/host/settings`,{method:"POST",body:JSON.stringify({startingHealth:i})});return Hn(n),!0}catch(n){return Mt(n.message||F("health.saveError")),!1}finally{P.healthSaving=!1,ka()}})();cr=e;try{return await e}finally{cr===e&&(cr=null)}}async function af(){var t;if(cr&&!await cr)return!1;if(((t=P.match)==null?void 0:t.status)!=="lobby"||!O.startingHealthInput)return!0;const i=so(),e=sf();return e==null?(O.startingHealthInput.value=String(i),Mt(F("health.rangeError",{min:eo,max:to})),!1):e===i?(O.startingHealthInput.value=String(i),!0):rf(e)}function Hh(i){var s;if(((s=P.match)==null?void 0:s.status)!=="lobby"||P.healthSaving)return;const e=so(),t=sf()??e,n=Math.max(eo,Math.min(to,t+i));if(O.startingHealthInput&&(O.startingHealthInput.value=String(n)),n===e){ka();return}rf(n)}function Xc(){var e;const i=ct.enabled!==!1;(e=O.soundBtn)==null||e.setAttribute("aria-pressed",String(i)),O.soundLabel&&(O.soundLabel.textContent=F(i?"top.soundOn":"top.soundOff"))}function ic(){for(const i of document.querySelectorAll(".lang-toggle__btn[data-lang]"))i.setAttribute("aria-pressed",String(Un===i.dataset.lang))}async function Gh(i,{persist:e=!0}={}){const t=ja(i);if(t===Un){ic();return}Un=t,e&&eb(Un),Od(Un),ic(),Xc(),P.match?(P.specialKey="",Hn(P.match)):O.topbarTableLabel.textContent=F("top.awaitingParty"),Fs(),Wd(),io(P.chronicleCollapsed)}function bS(){var e,t,n,s,r,a,o,l,c;document.addEventListener("click",u=>{performance.now()>=Kl||(Kl=0,u.preventDefault(),u.stopPropagation())},!0),O.addBotBtn.addEventListener("click",()=>void uS()),O.startBtn.addEventListener("click",()=>void hS()),O.quickDuelBtn.addEventListener("click",()=>void Nb()),O.privateDuelBtn.addEventListener("click",()=>void Db());for(const u of document.querySelectorAll(".lang-toggle__btn[data-lang]"))u.addEventListener("click",()=>{u.dataset.lang&&Gh(u.dataset.lang)});window.addEventListener("storage",u=>{u.key===Dc&&Gh(Fd(),{persist:!1})}),(e=O.chronicleToggle)==null||e.addEventListener("click",()=>Wb()),io(P.chronicleCollapsed),(t=O.localObjectsRow)==null||t.addEventListener("click",u=>{const d=u.target.closest("[data-object-id]");if(!d)return;const h=P.localObjects.find(g=>g.instanceId===d.dataset.objectId);if(!h)return;const f=d.getBoundingClientRect();Hc(h,{origin:{x:f.left,y:f.top,width:f.width,height:f.height}})});const i=u=>{he!=null&&he.stepHandScroll(u)&&Ir()};(n=O.handPrevBtn)==null||n.addEventListener("click",()=>i(-1)),(s=O.handNextBtn)==null||s.addEventListener("click",()=>i(1)),document.querySelectorAll("[data-close-modal='inspect']").forEach(u=>{u.addEventListener("click",()=>Ci())}),O.passBtn.addEventListener("click",()=>void Qo("defense")),O.turnBanner.addEventListener("click",u=>{const d=u.target.closest("[data-banner-action]");if(d)if(d.dataset.bannerAction==="new-duel"){const h=new URL(window.location.href);h.searchParams.delete("room"),window.location.href=h.toString()}else d.dataset.bannerAction==="pass-forced"?Qo("forced"):Qo("defense")}),O.expansionList.addEventListener("click",u=>{const d=u.target.closest("[data-expansion]");if(!d||d.disabled)return;const h=d.dataset.expansion,f=!d.classList.contains("is-on");cS(h,f)});for(const u of[O.copyInviteBtn,O.sideCopyInviteBtn])u==null||u.addEventListener("click",()=>void Cb());O.soundBtn.addEventListener("click",()=>{ct.unlock(),ct.toggle(),Xc()}),(r=O.qualityBtn)==null||r.addEventListener("click",()=>gS()),(a=O.startingHealthInput)==null||a.addEventListener("change",()=>void af()),(o=O.startingHealthInput)==null||o.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),O.startingHealthInput.blur())}),(l=O.healthDownBtn)==null||l.addEventListener("click",()=>Hh(-1)),(c=O.healthUpBtn)==null||c.addEventListener("click",()=>Hh(1));for(const u of[O.healthDownBtn,O.healthUpBtn])u==null||u.addEventListener("mousedown",d=>d.preventDefault());O.nameInput.addEventListener("change",()=>{const u=O.nameInput.value.trim().slice(0,24)||"Wanderer";O.nameInput.value=u,u!==zn.displayName&&(zn.displayName=u,window.localStorage.setItem(Jl,JSON.stringify(zn)),window.clearTimeout(Uh),Uh=window.setTimeout(()=>void no({silent:!0}),120))}),O.nameInput.addEventListener("keydown",u=>{u.key==="Enter"&&O.nameInput.blur()}),O.victoryAgainBtn.addEventListener("click",()=>{const u=new URL(window.location.href);u.searchParams.delete("room"),window.location.href=u.toString()}),document.addEventListener("pointerdown",()=>void ct.unlock(),{passive:!0}),document.addEventListener("keydown",u=>{var d;if(!O.inspectModal.hidden&&(En!=null&&En.handleKey(u))){u.preventDefault();return}if(u.key==="Escape"&&(O.inspectModal.hidden?P.targetingMode&&Vc(!1):Ci()),u.key==="ArrowLeft"||u.key==="ArrowRight"){if(((d=P.match)==null?void 0:d.status)!=="in_progress"||!O.inspectModal.hidden||!O.specialModal.hidden||u.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(u.target.tagName))return;he!=null&&he.stepHandScroll(u.key==="ArrowRight"?1:-1)&&u.preventDefault()}u.key.toLowerCase()==="m"&&O.soundBtn.click()}),window.addEventListener("beforeunload",()=>{Yt==null||Yt.close()})}function SS(){var t;const i=O.handNav;if(!i)return;if(!(!he||((t=P.match)==null?void 0:t.status)!=="in_progress"||P.localSeatNumber==null||P.dragging||!O.inspectModal.hidden||!O.specialModal.hidden)){const n=he.getHandScrollInfo();if(n.scrollable){const s=`${n.canPrev?1:0}:${n.canNext?1:0}`;(i.hidden||s!==Ko)&&(i.hidden=!1,Ko=s,O.handPrevBtn&&(O.handPrevBtn.disabled=!n.canPrev),O.handNextBtn&&(O.handNextBtn.disabled=!n.canNext));return}}i.hidden||(i.hidden=!0),Ko=""}function MS(){let i=0,e=0;const t=n=>{n-i>=33&&(i=n,zb()),n-e>=100&&(e=n,SS()),requestAnimationFrame(t)};requestAnimationFrame(t)}async function TS(){var n;bS(),Od(Un),ic(),Xc(),O.roomCode.textContent=Dt||"—",Ar(Dt?"connecting":"choosing");const e=(wr.has("fast")?"fast":wr.has("hq")?"full":"")||pS(),t=e==="auto";try{he=new qy(Rt,{reducedMotion:((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,cardBackTextureUrl:Zl("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),quality:t?"fast":e,onFps:vS,onFirstFrame:()=>{Fn.classList.remove("is-loading")}})}catch(s){console.error("WebGL boot failed",s),Fn.classList.remove("is-loading"),O.webglFallback.hidden=!1;return}try{En=new Zy(O.inspectCanvas,{backTextureUrl:Zl("/assets/cards/base-en-webp/emmerlaus-card-back.webp"),onRequestClose:()=>nS()})}catch(s){console.error("3D card inspector failed to initialise",s),En=null}Fs(),he.onHandFrame=Zd,fS(),MS(),he.syncRoster({seats:[{seatNumber:1,controllerType:"human",userId:zn.userId,displayName:zn.displayName,handCount:0}]},1),he.setMode("lobby"),t&&yS(),Dt?(Fc(Dt),await no()):Lb()}TS().catch(i=>{console.error("The dungeon failed to open",i),Fn.classList.remove("is-loading"),O.webglFallback.hidden=!1;const e=O.webglFallback.querySelector("h2");e&&(e.textContent=F("fallback.gateFailed"))});

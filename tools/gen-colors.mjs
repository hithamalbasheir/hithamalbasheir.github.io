import {argbFromHex,hexFromArgb,Hct,SchemeFidelity,MaterialDynamicColors as M} from '@material/material-color-utilities';
// Wallpapers: Dubai's skyline in four moods. Seed colour -> Material You scheme (SchemeFidelity keeps the seed vivid).
const seeds={dubai:'#f2bd4b',marina:'#1b6a8a',sunset:'#c4502f',oasis:'#4f7d3a'};
const roles=['primary','onPrimary','primaryContainer','onPrimaryContainer','secondary','onSecondary','secondaryContainer','onSecondaryContainer','tertiary','onTertiary','tertiaryContainer','onTertiaryContainer','surface','onSurface','onSurfaceVariant','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','outline','outlineVariant','inverseSurface','inverseOnSurface','inversePrimary'];
const kebab=s=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
const out={};
for(const [k,h] of Object.entries(seeds)){out[k]={};for(const dark of [false,true]){
  const s=new SchemeFidelity(Hct.fromInt(argbFromHex(h)),dark,0);const o={};
  for(const r of roles)o[kebab(r)]=hexFromArgb(M[r].getArgb(s));
  const P=s.primaryPalette,T=s.tertiaryPalette,S=s.secondaryPalette,N=s.neutralPalette,t=(p,n)=>hexFromArgb(p.tone(n));
  // w1 sky top, w2 horizon, w3 sun, w4 far towers, w5 near towers, w6 Burj Khalifa, w7 water, w8 dunes
  Object.assign(o,dark
   ?{w1:t(T,8),w2:t(P,35),w3:t(P,92),w4:t(N,22),w5:t(N,14),w6:t(N,8),w7:t(T,22),w8:t(P,14)}
   :{w1:t(T,62),w2:t(P,88),w3:t(P,97),w4:t(S,70),w5:t(S,52),w6:t(P,30),w7:t(T,55),w8:t(P,62)});
  out[k][dark?'dark':'light']=o;}}
console.log(JSON.stringify(out));

import {argbFromHex,hexFromArgb,Hct,SchemeTonalSpot,SchemeFidelity,SchemeVibrant,MaterialDynamicColors as M} from '@material/material-color-utilities';
const seeds={khartoum:'#f2bd4b',nile:'#1b6a8a',clay:'#b63d24',garden:'#4f7d3a'};
const roles=['primary','onPrimary','primaryContainer','onPrimaryContainer','secondary','onSecondary','secondaryContainer','onSecondaryContainer','tertiary','onTertiary','tertiaryContainer','onTertiaryContainer','surface','onSurface','onSurfaceVariant','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','outline','outlineVariant','inverseSurface','inverseOnSurface','inversePrimary'];
const kebab=s=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
const out={};
for(const [k,h] of Object.entries(seeds)){out[k]={};for(const dark of [false,true]){
  const s=new SchemeFidelity(Hct.fromInt(argbFromHex(h)),dark,0);const o={};
  for(const r of roles)o[kebab(r)]=hexFromArgb(M[r].getArgb(s));
  const P=s.primaryPalette,T=s.tertiaryPalette,S=s.secondaryPalette,N=s.neutralPalette,t=(p,n)=>hexFromArgb(p.tone(n));
  // wallpaper tones
  Object.assign(o,{w1:t(P,dark?30:45),w2:t(T,dark?40:75),w3:t(P,dark?80:88),w4:t(S,dark?35:55),w5:t(S,dark?25:40),w6:t(P,dark?25:35),w7:t(N,dark?70:90),w8:t(P,dark?15:20)});
  out[k][dark?'dark':'light']=o;}}
console.log(JSON.stringify(out));

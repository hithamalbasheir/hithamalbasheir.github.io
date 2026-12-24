import {argbFromHex,hexFromArgb,Hct,SchemeTonalSpot,MaterialDynamicColors as M} from '@material/material-color-utilities';
// Wallpapers: four cities, calm colours. SchemeTonalSpot is Android's default (calm) dynamic colour style.
const seeds={dubai:'#2f6f8f',sharjah:'#3f7f7a',khartoum:'#9a7b4f',medina:'#5e7f5b'};
const roles=['primary','onPrimary','primaryContainer','onPrimaryContainer','secondary','onSecondary','secondaryContainer','onSecondaryContainer','tertiary','onTertiary','tertiaryContainer','onTertiaryContainer','surface','onSurface','onSurfaceVariant','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','outline','outlineVariant','inverseSurface','inverseOnSurface','inversePrimary'];
const kebab=s=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
const out={};
for(const [k,h] of Object.entries(seeds)){out[k]={};for(const dark of [false,true]){
  const s=new SchemeTonalSpot(Hct.fromInt(argbFromHex(h)),dark,0);const o={};
  for(const r of roles)o[kebab(r)]=hexFromArgb(M[r].getArgb(s));
  const P=s.primaryPalette,T=s.tertiaryPalette,S=s.secondaryPalette,N=s.neutralPalette,t=(p,n)=>hexFromArgb(p.tone(n));
  // w1 sky top, w2 horizon, w3 sun, w4 far shapes, w5 near shapes, w6 landmark, w7 water, w8 ground
  Object.assign(o,dark
   ?{w1:t(P,10),w2:t(T,30),w3:t(T,90),w4:t(N,24),w5:t(N,16),w6:t(N,8),w7:t(P,25),w8:t(S,14)}
   :{w1:t(P,70),w2:t(T,90),w3:t(T,98),w4:t(S,78),w5:t(S,60),w6:t(P,35),w7:t(P,60),w8:t(S,45)});
  out[k][dark?'dark':'light']=o;}}
console.log(JSON.stringify(out));

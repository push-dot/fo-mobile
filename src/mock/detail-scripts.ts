export const HOLD_FIT_SCRIPT =
  "(()=>{const st=window.setTimeout;window.setTimeout=(f,ms,...rest)=>{const top=(new Error().stack||'').split('\\n').slice(0,3).join('\\n');return st.apply(window,[f,ms===0&&/fit-card/.test(top)?60000:ms].concat(rest))}})();"

export const SOON_FIT_SCRIPT =
  "import(location.origin+'/src/shared/api/mock.ts').then((m)=>{Object.defineProperty(m.mockFit,'score',{get:()=>{throw new Error('mock fit soon')},configurable:true})});"

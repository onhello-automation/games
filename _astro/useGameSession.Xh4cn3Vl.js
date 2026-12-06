import{t as e}from"./site.jbaA8iTu.js";import{i as t,t as n}from"./stats.sweGKuv-.js";import{t as r}from"./storage.BxPKLVDB.js";import{t as i}from"./react.BRuyTisD.js";import{t as a}from"./types.DWKFP0GQ.js";import{n as o,r as s,t as c}from"./registry.C7Pyl9sF.js";import{t as l}from"./jsx-runtime.CoNu3EF9.js";import{l as u}from"./settings.DtlW3SwR.js";import{a as d,i as f,n as p,o as m,s as h,t as g}from"./streaks.D3CHhjX8.js";import{r as _}from"./analytics.DHugrz4m.js";var v=i();async function y(e,t=navigator){let n={text:e.text,title:e.title,url:e.url};if(t.share!==void 0&&(t.canShare?.(n)??!0))try{return await t.share(n),`share-sheet`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`cancelled`}return t.clipboard===void 0?`unavailable`:(await t.clipboard.writeText(`${e.text}\n${e.url}`),`clipboard`)}function b(e,t,n){return[e,t,n.join(` · `)].filter(e=>e!==``).join(`
`)}function x(e,t){let n=o.indexOf(e.gameId),r=[...o.slice(n),...o.slice(0,n)],i=[e.difficulty,...a.filter(t=>t!==e.difficulty)],s=[];for(let e of r)for(let n of i){let r={difficulty:n,gameId:e};t(r)||s.push(r)}return s}function S(e){let t=new Map;for(let{difficulty:n,gameId:r}of e){let e=t.get(r);e===void 0?t.set(r,[n]):e.push(n)}return Array.from(t,([e,t])=>({difficulties:t,gameId:e}))}var C={lineup:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="2">
    <rect x="3" y="3" width="24" height="24" rx="4" />
    <rect x="37" y="3" width="24" height="24" rx="4" />
    <rect x="3" y="37" width="24" height="24" rx="4" />
    <rect x="37" y="37" width="24" height="24" rx="4" />
  </g>
  <circle cx="15" cy="15" r="7" fill="var(--color-gem-1)" />
  <path d="M49 7L57 21H41Z" fill="var(--color-gem-3)" />
  <path d="M8 42H22V56H8Z" fill="var(--color-gem-4)" />
  <path d="M39 49Q49 42 59 49Q49 56 39 49Z" fill="var(--color-gem-2)" />
  <path d="M34 11L30 15L34 19" fill="none" stroke="var(--color-muted)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" />
  <path d="M45 30L49 34L53 30" fill="none" stroke="var(--color-muted)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" />
</svg>
`,snug:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M6 10V58H58V10" fill="none" stroke="var(--color-muted)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <g fill="var(--color-absent)">
    <rect x="10" y="46" width="9" height="9" rx="1.5" />
    <rect x="21" y="46" width="9" height="9" rx="1.5" />
    <rect x="45" y="46" width="9" height="9" rx="1.5" />
    <rect x="10" y="35" width="9" height="9" rx="1.5" />
    <rect x="45" y="35" width="9" height="9" rx="1.5" />
  </g>
  <g fill="var(--color-gem-2)">
    <rect x="33" y="46" width="9" height="9" rx="1.5" />
    <rect x="33" y="35" width="9" height="9" rx="1.5" />
    <rect x="21" y="35" width="9" height="9" rx="1.5" />
  </g>
  <g fill="var(--color-gem-4)">
    <rect x="21" y="8" width="9" height="9" rx="1.5" />
    <rect x="33" y="8" width="9" height="9" rx="1.5" />
    <rect x="33" y="19" width="9" height="9" rx="1.5" />
    <rect x="45" y="19" width="9" height="9" rx="1.5" />
  </g>
</svg>
`,stretch:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="2" y="9" width="18" height="22" rx="3" fill="var(--color-correct)" />
  <rect x="23" y="9" width="18" height="22" rx="3" fill="var(--color-present)" />
  <rect x="44" y="9" width="18" height="22" rx="3" fill="var(--color-absent)" />
  <g fill="#fff" font-family="system-ui, sans-serif" font-size="15" font-weight="800" text-anchor="middle">
    <text x="11" y="25.5">S</text>
    <text x="32" y="25.5">T</text>
    <text x="53" y="25.5">R</text>
  </g>
  <path d="M6 46H58M6 46L13 39M6 46L13 53M58 46L51 39M58 46L51 53" fill="none" stroke="var(--color-muted)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" />
</svg>
`,tally:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="27" fill="none" stroke="var(--color-accent)" stroke-width="4" />
  <circle cx="32" cy="32" r="17" fill="none" stroke="var(--color-accent)" stroke-width="4" opacity="0.55" />
  <circle cx="32" cy="32" r="7" fill="var(--color-accent)" />
  <rect x="2" y="2" width="20" height="20" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="2" />
  <path d="M12 7V17M7 12H17" stroke="var(--color-text)" stroke-linecap="round" stroke-width="3" />
  <rect x="42" y="42" width="20" height="20" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="2" />
  <path d="M48 48L56 56M56 48L48 56" stroke="var(--color-text)" stroke-linecap="round" stroke-width="3" />
</svg>
`},w={card:`_card_1gd9d_1`,iconWrap:`_iconWrap_1gd9d_21`,icon:`_icon_1gd9d_21`,text:`_text_1gd9d_38`,name:`_name_1gd9d_43`,tagline:`_tagline_1gd9d_67`,tags:`_tags_1gd9d_71`,tag:`_tag_1gd9d_67`,difficulties:`_difficulties_1gd9d_88`,difficulty:`_difficulty_1gd9d_99`},T=l();function E({children:e,difficulties:t=a,gameId:n,mainDifficulty:r}){let i=s[n],o=a.filter(e=>t.includes(e)),l=[...i.skills,D(o.map(e=>i.difficulties[e].minutes))];return(0,T.jsxs)(`div`,{className:w.card,children:[(0,T.jsxs)(`span`,{className:w.iconWrap,children:[(0,T.jsx)(`span`,{"aria-hidden":!0,className:w.icon,dangerouslySetInnerHTML:{__html:C[n]}}),e]}),(0,T.jsxs)(`span`,{className:w.text,children:[(0,T.jsx)(`a`,{className:w.name,href:d(n,r),children:i.name}),(0,T.jsx)(`span`,{className:w.tagline,children:i.tagline}),(0,T.jsx)(`span`,{className:w.tags,children:l.map(e=>(0,T.jsx)(`span`,{className:w.tag,children:e},e))}),(0,T.jsx)(`span`,{className:w.difficulties,children:o.map(e=>(0,T.jsxs)(`a`,{"aria-label":`Play ${i.name} ${c(n,e)}`,className:w.difficulty,"data-difficulty":e,href:d(n,e),children:[c(n,e),` ▶`]},e))})]})]})}function D(e){let t=Math.min(...e),n=Math.max(...e);return t===n?`${t} min`:`${t}–${n} min`}var O={panel:`_panel_99lis_1`,details:`_details_99lis_14`,actions:`_actions_99lis_19`,streak:`_streak_99lis_27`,upNext:`_upNext_99lis_34`,feedback:`_feedback_99lis_51`},k={cancelled:void 0,clipboard:`Copied to your clipboard.`,"share-sheet":void 0,unavailable:`This browser cannot share or copy. Try another browser.`};function A({children:i,difficulty:a,gameId:o,hintsUsed:l,outcome:x,puzzleNumber:C,seconds:w,shareSummary:D}){let[A,M]=(0,v.useState)(),[N]=(0,v.useState)(()=>j({difficulty:a,gameId:o},C)),[P]=(0,v.useState)(()=>f(t(new n(r()).plays(),o),C)),F=u(o),I=s[o],L=l===1?`1 hint`:`${l} hints`,R=x===`won`?F?h(w):`Solved`:`Not solved`,z=async()=>{let t=await y({text:b(`${e.name} · ${I.name} #${C} (${c(o,a)})`,D,[R,L]),title:e.name,url:new URL(d(o),window.location.origin).href});M(k[t]),(t===`clipboard`||t===`share-sheet`)&&_(`result_shared`,{difficulty:a,game_id:o,method:t})};return(0,T.jsxs)(`section`,{className:O.panel,"aria-labelledby":`result-heading`,children:[(0,T.jsx)(`h2`,{id:`result-heading`,children:x===`won`?`🎉 Solved!`:`Not this time`}),(0,T.jsx)(`p`,{className:O.details,children:F?`${h(w)} · ${L}`:L}),i,(0,T.jsx)(`p`,{className:O.streak,children:p(P)}),(0,T.jsx)(`p`,{className:O.details,children:g(P)}),(0,T.jsxs)(`div`,{className:O.actions,children:[(0,T.jsx)(`button`,{className:`button button--primary`,onClick:()=>void z(),type:`button`,children:`Share result`}),(0,T.jsx)(`a`,{className:`button button--quiet`,href:m(`stats/`),children:`Your stats`})]}),(0,T.jsx)(`p`,{"aria-live":`polite`,className:O.feedback,children:A}),N.length===0?(0,T.jsx)(`p`,{className:O.details,children:`You finished every puzzle today. 🎉`}):(0,T.jsxs)(`section`,{"aria-labelledby":`up-next-heading`,className:O.upNext,children:[(0,T.jsx)(`h3`,{id:`up-next-heading`,children:`Up next today`}),(0,T.jsx)(`ul`,{children:S(N).map(e=>(0,T.jsx)(`li`,{children:(0,T.jsx)(E,{difficulties:e.difficulties,gameId:e.gameId,mainDifficulty:e.difficulties[0]})},e.gameId))})]}),(0,T.jsx)(`p`,{className:O.details,children:`A new puzzle arrives at midnight.`})]})}function j(e,t){let i=new n(r()).plays();return x(e,e=>i.some(n=>n.gameId===e.gameId&&n.difficulty===e.difficulty&&n.puzzleNumber===t))}var M={bar:`_bar_rwi80_1`,timer:`_timer_rwi80_10`,hints:`_hints_rwi80_16`,actions:`_actions_rwi80_20`};function N({canHint:e,gameId:t,hintsUsed:n,isPlaying:r,maxHints:i,onHint:a,seconds:o}){let s=u(t);return(0,T.jsxs)(`div`,{className:M.bar,children:[s&&(0,T.jsxs)(`span`,{className:M.timer,"aria-label":`Time ${h(o)}`,role:`timer`,children:[`⏱ `,h(o)]}),(0,T.jsxs)(`span`,{className:M.hints,children:[`Hints `,n,`/`,i]}),r&&(0,T.jsx)(`span`,{className:M.actions,children:(0,T.jsx)(`button`,{className:`button`,disabled:!e,onClick:a,type:`button`,children:`💡 Hint`})})]})}var P={bankedMs:0,runningSince:void 0};function F(e,t){return e.bankedMs+(e.runningSince===void 0?0:t-e.runningSince)}function I(e,t){return e.runningSince===void 0?e:{bankedMs:F(e,t),runningSince:void 0}}function L(e,t){return e.runningSince===void 0?{...e,runningSince:t}:e}var R=250;function z({createState:e,difficulty:t,engine:n,gameId:i,puzzleNumber:a}){let o=`session:${i}:${t}:${a}`,[s]=(0,v.useState)(()=>V(o,n,e)),[c,l]=(0,v.useState)(s.session),[u,d]=(0,v.useState)(()=>Date.now()),f=(0,v.useRef)(!1),p=n.outcome(c.state),m=c.stopwatch.runningSince!==void 0;(0,v.useEffect)(()=>{s.isNew&&!f.current&&(f.current=!0,_(`game_start`,{difficulty:t,game_id:i,puzzle_number:a}))},[t,i,a,s.isNew]),(0,v.useEffect)(()=>{r().write(o,c)},[o,c]),(0,v.useEffect)(()=>{if(!m)return;let e=window.setInterval(()=>d(Date.now()),R);return()=>window.clearInterval(e)},[m]),(0,v.useEffect)(()=>{let e=()=>l(e=>H(e,n,Date.now()));return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,e)}},[n]);let h=e=>{let r=n.reduce(c.state,e);if(r===c.state)return;let o=Date.now();n.hintsUsed(r)>n.hintsUsed(c.state)&&_(`hint_used`,{difficulty:t,game_id:i,puzzle_number:a});let s=L(c.stopwatch,o),u=n.outcome(r);u!==`playing`&&(s=I(s,o),B({difficulty:t,gameId:i,hintsUsed:n.hintsUsed(r),puzzleNumber:a,seconds:Math.round(s.bankedMs/1e3),solved:u===`won`})),l({state:r,stopwatch:s}),d(o)},g=Math.max(u,c.stopwatch.runningSince??u);return{dispatch:h,hintsUsed:n.hintsUsed(c.state),outcome:p,seconds:Math.floor(F(c.stopwatch,g)/1e3),state:c.state}}function B(e){let t=new n(r());t.find(e.gameId,e.difficulty,e.puzzleNumber)===void 0&&(t.record({...e,completedAt:new Date().toISOString()}),_(`game_complete`,{difficulty:e.difficulty,game_id:e.gameId,hints_used:e.hintsUsed,puzzle_number:e.puzzleNumber,seconds:e.seconds,solved:e.solved}))}function V(e,t,n){let i=r().read(e),a=i===void 0?{state:n(),stopwatch:P}:{state:i.state,stopwatch:{bankedMs:i.stopwatch.bankedMs,runningSince:void 0}};return{isNew:i===void 0,session:H(a,t,Date.now())}}function H(e,t,n){let r=t.outcome(e.state)===`playing`&&document.visibilityState===`visible`?L(e.stopwatch,n):I(e.stopwatch,n);return r===e.stopwatch?e:{...e,stopwatch:r}}export{N as n,A as r,z as t};
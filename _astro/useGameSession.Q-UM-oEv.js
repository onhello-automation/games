import{t as e}from"./site.jbaA8iTu.js";import{a as t,t as n}from"./stats.DTihVk08.js";import{t as r}from"./storage.ydRQaV1s.js";import{t as i}from"./react.BRuyTisD.js";import{t as a}from"./types.DWKFP0GQ.js";import{n as o,t as s}from"./paths.BGjaPDzt.js";import{r as c,t as l}from"./registry.8kndWkf7.js";import{t as u}from"./jsx-runtime.CoNu3EF9.js";import{r as d,u as f}from"./settings.B1eZE5mo.js";import{a as p,i as m,n as h,t as g}from"./streaks.CxGOdrmG.js";import{r as _}from"./analytics.DHugrz4m.js";import{t as v}from"./gameOrder.DSAvhica.js";var y=i();async function b(e,t=navigator){let n={text:e.text,title:e.title,url:e.url};if(t.share!==void 0&&(t.canShare?.(n)??!0))try{return await t.share(n),`share-sheet`}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return`cancelled`}return t.clipboard===void 0?`unavailable`:(await t.clipboard.writeText(`${e.text}\n${e.url}`),`clipboard`)}function x(e,t,n){return[e,t,n.join(` · `)].filter(e=>e!==``).join(`
`)}function S(e,t,n){let r=[e.gameId,...t.filter(t=>t!==e.gameId)],i=[e.difficulty,...a.filter(t=>t!==e.difficulty)],o=[];for(let e of r)for(let t of i){let r={difficulty:t,gameId:e};n(r)||o.push(r)}return o}function C(e){let t=new Map;for(let{difficulty:n,gameId:r}of e){let e=t.get(r);e===void 0?t.set(r,[n]):e.push(n)}return Array.from(t,([e,t])=>({difficulties:t,gameId:e}))}var w={clump:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g fill="var(--color-gem-1)">
    <rect x="4" y="4" width="17" height="17" rx="3" />
    <rect x="4" y="23" width="17" height="17" rx="3" />
    <rect x="23" y="42" width="17" height="17" rx="3" />
    <rect x="4" y="42" width="17" height="17" rx="3" />
  </g>
  <g fill="var(--color-gem-2)">
    <rect x="23" y="4" width="17" height="17" rx="3" />
    <rect x="42" y="23" width="17" height="17" rx="3" />
    <rect x="42" y="42" width="17" height="17" rx="3" />
  </g>
  <g fill="var(--color-gem-3)">
    <rect x="42" y="4" width="17" height="17" rx="3" />
    <rect x="23" y="23" width="17" height="17" rx="3" />
  </g>
</svg>
`,lineup:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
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
`,ripple:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="27" fill="none" stroke="var(--color-gem-2)" stroke-opacity="0.35" stroke-width="3" />
  <circle cx="32" cy="32" r="18" fill="none" stroke="var(--color-gem-2)" stroke-opacity="0.65" stroke-width="3" />
  <circle cx="32" cy="32" r="10" fill="var(--color-gem-2)" />
  <text x="32" y="37" fill="var(--color-surface)" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle">0</text>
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
`,timber:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="5" y="26" width="16" height="30" rx="3" fill="var(--color-gem-4)" />
  <path d="M10 37L13 34L16 37" fill="none" stroke="#3d2a00" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" />
  <rect x="26" y="26" width="16" height="30" rx="3" fill="var(--color-gem-4)" transform="rotate(30 42 56)" />
  <circle cx="53" cy="49" r="7" fill="var(--color-gem-3)" />
  <path d="M8 60H58" stroke="var(--color-muted)" stroke-linecap="round" stroke-width="3" />
</svg>
`,wisp:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="2">
    <rect x="4" y="4" width="17" height="17" rx="3" />
    <rect x="23" y="4" width="17" height="17" rx="3" />
    <rect x="42" y="4" width="17" height="17" rx="3" />
    <rect x="4" y="23" width="17" height="17" rx="3" />
    <rect x="42" y="23" width="17" height="17" rx="3" />
    <rect x="4" y="42" width="17" height="17" rx="3" />
    <rect x="23" y="42" width="17" height="17" rx="3" />
    <rect x="42" y="42" width="17" height="17" rx="3" />
  </g>
  <rect x="23" y="23" width="17" height="17" rx="3" fill="var(--color-absent)" />
  <text x="31.5" y="37" fill="#ffffff" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle">2</text>
  <g fill="#38c79c" opacity="0.35">
    <circle cx="12.5" cy="12.5" r="7" />
    <circle cx="50.5" cy="50.5" r="7" />
  </g>
  <g fill="#c3f7e6" stroke="#38c79c" stroke-width="2">
    <circle cx="12.5" cy="12.5" r="4" />
    <circle cx="50.5" cy="50.5" r="4" />
  </g>
</svg>
`},T={card:`_card_1gd9d_1`,iconWrap:`_iconWrap_1gd9d_21`,icon:`_icon_1gd9d_21`,text:`_text_1gd9d_38`,name:`_name_1gd9d_43`,tagline:`_tagline_1gd9d_67`,tags:`_tags_1gd9d_71`,tag:`_tag_1gd9d_67`,difficulties:`_difficulties_1gd9d_88`,difficulty:`_difficulty_1gd9d_99`},E=u();function D({children:e,difficulties:t=a,gameId:n,mainDifficulty:r}){let i=c[n],o=a.filter(e=>t.includes(e)),u=[...i.skills,O(o.map(e=>i.difficulties[e].minutes))];return(0,E.jsxs)(`div`,{className:T.card,children:[(0,E.jsxs)(`span`,{className:T.iconWrap,children:[(0,E.jsx)(`span`,{"aria-hidden":!0,className:T.icon,dangerouslySetInnerHTML:{__html:w[n]}}),e]}),(0,E.jsxs)(`span`,{className:T.text,children:[(0,E.jsx)(`a`,{className:T.name,href:s(n,r),children:i.name}),(0,E.jsx)(`span`,{className:T.tagline,children:i.tagline}),(0,E.jsx)(`span`,{className:T.tags,children:u.map(e=>(0,E.jsx)(`span`,{className:T.tag,children:e},e))}),(0,E.jsx)(`span`,{className:T.difficulties,children:o.map(e=>(0,E.jsxs)(`a`,{"aria-label":`Play ${i.name} ${l(n,e)}`,className:T.difficulty,"data-difficulty":e,href:s(n,e),children:[l(n,e),` ▶`]},e))})]})]})}function O(e){let t=Math.min(...e),n=Math.max(...e);return t===n?`${t} min`:`${t}–${n} min`}var k={panel:`_panel_99lis_1`,details:`_details_99lis_14`,actions:`_actions_99lis_19`,streak:`_streak_99lis_27`,upNext:`_upNext_99lis_34`,feedback:`_feedback_99lis_51`},A={cancelled:void 0,clipboard:`Copied to your clipboard.`,"share-sheet":void 0,unavailable:`This browser cannot share or copy. Try another browser.`};function j({children:i,difficulty:a,gameId:u,hintsUsed:f,outcome:v,puzzleNumber:S,seconds:w,shareSummary:T}){let[O,j]=(0,y.useState)(),[N]=(0,y.useState)(()=>M({difficulty:a,gameId:u},S)),[P]=(0,y.useState)(()=>m(t(new n(r()).plays(),u),S)),F=d(u),I=c[u],L=f===1?`1 hint`:`${f} hints`,R=v===`won`?F?p(w):`Solved`:`Not solved`,z=async()=>{let t=await b({text:x(`${e.name} · ${I.name} #${S} (${l(u,a)})`,T,[R,L]),title:e.name,url:new URL(s(u),window.location.origin).href});j(A[t]),(t===`clipboard`||t===`share-sheet`)&&_(`result_shared`,{difficulty:a,game_id:u,method:t})};return(0,E.jsxs)(`section`,{className:k.panel,"aria-labelledby":`result-heading`,children:[(0,E.jsx)(`h2`,{id:`result-heading`,children:v===`won`?`🎉 Solved!`:`Not this time`}),(0,E.jsx)(`p`,{className:k.details,children:F?`${p(w)} · ${L}`:L}),i,(0,E.jsx)(`p`,{className:k.streak,children:h(P)}),(0,E.jsx)(`p`,{className:k.details,children:g(P)}),(0,E.jsxs)(`div`,{className:k.actions,children:[(0,E.jsx)(`button`,{className:`button button--primary`,onClick:()=>void z(),type:`button`,children:`Share result`}),(0,E.jsx)(`a`,{className:`button button--quiet`,href:o(`stats/`),children:`Your stats`})]}),(0,E.jsx)(`p`,{"aria-live":`polite`,className:k.feedback,children:O}),N.length===0?(0,E.jsx)(`p`,{className:k.details,children:`You finished every puzzle today. 🎉`}):(0,E.jsxs)(`section`,{"aria-labelledby":`up-next-heading`,className:k.upNext,children:[(0,E.jsx)(`h3`,{id:`up-next-heading`,children:`Up next today`}),(0,E.jsx)(`ul`,{children:C(N).map(e=>(0,E.jsx)(`li`,{children:(0,E.jsx)(D,{difficulties:e.difficulties,gameId:e.gameId,mainDifficulty:e.difficulties[0]})},e.gameId))})]}),(0,E.jsx)(`p`,{className:k.details,children:`New puzzles arrive at midnight.`})]})}function M(e,t){let i=new n(r()).plays();return S(e,v(i,new Date),e=>i.some(n=>n.gameId===e.gameId&&n.difficulty===e.difficulty&&n.puzzleNumber===t))}var N={bar:`_bar_1m69h_1`,timer:`_timer_1m69h_10`,hints:`_hints_1m69h_16`,actions:`_actions_1m69h_20`,hintList:`_hintList_1m69h_26`,nothingToHint:`_nothingToHint_1m69h_37`};function P({canHint:e,gameId:t,hints:n,hintsUsed:r,isPlaying:i,maxHints:a,onHint:o,seconds:s}){let c=f(t),l=i&&!e&&r<a;return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:N.bar,children:[c&&(0,E.jsxs)(`span`,{className:N.timer,"aria-label":`Time ${p(s)}`,role:`timer`,children:[`⏱ `,p(s)]}),(0,E.jsxs)(`span`,{className:N.hints,children:[`Hints `,r,`/`,a]}),i&&(0,E.jsx)(`span`,{className:N.actions,children:(0,E.jsx)(`button`,{className:`button`,disabled:!e,onClick:o,type:`button`,children:`💡 Hint`})})]}),(0,E.jsx)(`ol`,{"aria-label":`Hints`,"aria-live":`polite`,className:N.hintList,children:n.map((e,t)=>(0,E.jsxs)(`li`,{children:[`💡 `,e]},t))}),(0,E.jsx)(`p`,{"aria-live":`polite`,className:N.nothingToHint,children:l&&`There is nothing left to hint. You have all you need to finish.`})]})}var F={bankedMs:0,runningSince:void 0};function I(e,t){return e.bankedMs+(e.runningSince===void 0?0:t-e.runningSince)}function L(e,t){return e.runningSince===void 0?e:{bankedMs:I(e,t),runningSince:void 0}}function R(e,t){return e.runningSince===void 0?{...e,runningSince:t}:e}var z=250;function B({createState:e,difficulty:t,engine:n,gameId:i,puzzleNumber:a}){let o=`session:${i}:${t}:${a}`,[s]=(0,y.useState)(()=>H(o,n,e)),[c,l]=(0,y.useState)(s.session),u=(0,y.useRef)(c),[d,f]=(0,y.useState)(()=>Date.now()),p=(0,y.useRef)(!1),m=n.outcome(c.state),h=c.stopwatch.runningSince!==void 0;(0,y.useEffect)(()=>{s.isNew&&!p.current&&(p.current=!0,_(`game_start`,{difficulty:t,game_id:i,puzzle_number:a}))},[t,i,a,s.isNew]),(0,y.useEffect)(()=>{r().write(o,c)},[o,c]),(0,y.useEffect)(()=>{if(!h)return;let e=window.setInterval(()=>f(Date.now()),z);return()=>window.clearInterval(e)},[h]),(0,y.useEffect)(()=>{let e=()=>{u.current=U(u.current,n,Date.now()),l(u.current)};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,e)}},[n]);let g=e=>{let r=u.current,o=n.reduce(r.state,e);if(o===r.state)return;let s=Date.now();n.hintsUsed(o)>n.hintsUsed(r.state)&&_(`hint_used`,{difficulty:t,game_id:i,puzzle_number:a});let c=R(r.stopwatch,s),d=n.outcome(o);d!==`playing`&&(c=L(c,s),V({difficulty:t,gameId:i,hintsUsed:n.hintsUsed(o),puzzleNumber:a,seconds:Math.round(c.bankedMs/1e3),solved:d===`won`})),u.current={state:o,stopwatch:c},l(u.current),f(s)},v=Math.max(d,c.stopwatch.runningSince??d);return{dispatch:g,hintsUsed:n.hintsUsed(c.state),outcome:m,seconds:Math.floor(I(c.stopwatch,v)/1e3),state:c.state}}function V(e){let t=new n(r());t.find(e.gameId,e.difficulty,e.puzzleNumber)===void 0&&(t.record({...e,completedAt:new Date().toISOString()}),_(`game_complete`,{difficulty:e.difficulty,game_id:e.gameId,hints_used:e.hintsUsed,puzzle_number:e.puzzleNumber,seconds:e.seconds,solved:e.solved}))}function H(e,t,n){let i=r().read(e),a=i===void 0?{state:n(),stopwatch:F}:{state:{...n(),...i.state},stopwatch:{bankedMs:i.stopwatch.bankedMs,runningSince:void 0}};return{isNew:i===void 0,session:U(a,t,Date.now())}}function U(e,t,n){let r=t.outcome(e.state)===`playing`&&document.visibilityState===`visible`?R(e.stopwatch,n):L(e.stopwatch,n);return r===e.stopwatch?e:{...e,stopwatch:r}}export{P as n,j as r,B as t};
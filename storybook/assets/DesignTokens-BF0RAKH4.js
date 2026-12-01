import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{a as t,b as a}from"./blocks-DyRssgAw.js";import"./iframe-DTFHVBTY.js";import"./preload-helper-C1FmrZbK.js";import"./index-CGxZd2Ms.js";const o=[["Canvas","--griffinui-canvas"],["Subtle surface","--griffinui-muted"],["Border","--griffinui-border"],["Text","--griffinui-text"],["Muted text","--griffinui-text-muted"],["Accent","--griffinui-accent"],["Focus ring","--griffinui-focus-ring"],["Link","--gl-text-color-link"],["Success","--gl-text-color-success"],["Warning","--gl-text-color-warning"],["Danger","--gl-text-color-danger"]],c=[["2","0.25rem"],["3","0.5rem"],["4","0.75rem"],["5","1rem"],["6","1.5rem"],["7","2rem"]];function l(){return e.jsxs(e.Fragment,{children:[e.jsx("h2",{children:"Color"}),e.jsx("div",{className:"token-palettes",children:["Light","Dark"].map(n=>e.jsxs("section",{"aria-label":`${n} palette`,className:`token-palette gl-${n.toLowerCase()}-scope`,children:[e.jsx("strong",{children:n}),e.jsx("ul",{className:"token-swatches",children:o.map(([s,r])=>e.jsxs("li",{children:[e.jsx("span",{className:"token-swatch",style:{backgroundColor:`var(${r})`}}),e.jsx("span",{children:s}),e.jsx("code",{children:r})]},r))})]},n))}),e.jsx("h2",{children:"Spacing"}),e.jsx("div",{className:"token-spacing",children:c.map(([n,s])=>e.jsxs("div",{children:[e.jsx("span",{className:"token-spacing-mark",style:{"--sample-size":`var(--gl-spacing-scale-${n})`}}),e.jsxs("code",{children:["--gl-spacing-scale-",n]}),e.jsx("span",{children:s})]},n))})]})}function i(n){const s={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Foundations/Design tokens"}),`
`,e.jsx(s.h1,{id:"design-tokens",children:"Design tokens"}),`
`,e.jsx(s.p,{children:"GriffinUI's semantic tokens draw from the same palette as its components. The same token names work in both themes."}),`
`,e.jsx(l,{}),`
`,e.jsx(s.h2,{id:"use-the-tokens-in-your-application",children:"Use the tokens in your application"}),`
`,e.jsxs(s.p,{children:["Import ",e.jsx(s.code,{children:"griffinui/styles.css"}),", then reference the tokens in your styles. Apply ",e.jsx(s.code,{children:"gl-dark"})," to the document root for the dark theme."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-css",children:`.panel {
  background: var(--griffinui-surface);
  border: 1px solid var(--griffinui-border);
  border-radius: var(--griffinui-radius);
  color: var(--griffinui-text);
  padding: var(--gl-spacing-scale-5);
}
`})})]})}function h(n={}){const{wrapper:s}={...t(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(i,{...n})}):i(n)}export{h as default};

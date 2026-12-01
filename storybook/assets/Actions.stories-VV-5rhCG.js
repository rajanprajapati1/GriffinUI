import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as d}from"./iframe-DTFHVBTY.js";import{B as V,a as u,F as G,C as R,b as y,c as N,d as W,L as F,S as _}from"./StackedColumnChart-MV-jZEfH.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";const K={title:"Actions"},n={render:()=>e.jsxs(V,{"aria-label":"Text alignment",children:[e.jsx(u,{children:"Left"}),e.jsx(u,{children:"Center"}),e.jsx(u,{children:"Right"})]})},s={render:function(){const[r,t]=d.useState("week");return e.jsx(_,{value:r,onChange:t,options:[{value:"week",text:"Week"},{value:"month",text:"Month"}]})}},o={render:()=>e.jsx(F,{href:"#details",children:"View order details"})},a={render:function(){const[r,t]=d.useState(!0);return r?e.jsxs("div",{children:["Dismiss this message ",e.jsx(N,{onClick:()=>t(!1)})]}):e.jsx(u,{onClick:()=>t(!0),children:"Restore message"})}},l={render:function(){const[r,t]=d.useState("Desk lamp");return e.jsxs("div",{className:"gl-flex gl-items-center gl-gap-2",children:[e.jsx(G,{"aria-label":"Search query",value:r,onInput:m=>t(String(m))}),e.jsx(R,{onClick:()=>t("")})]})}},c={render:()=>e.jsx(y,{text:"WELCOME20",title:"Copy discount code"})},i={render:function(){const[r,t]=d.useState(!1);return e.jsxs("div",{className:"gl-flex gl-items-center gl-gap-3",children:[e.jsx(W,{isDarkMode:r,onToggle:()=>t(m=>!m)}),e.jsx("span",{children:r?"Dark mode selected":"Light mode selected"})]})}},P=["ButtonGroup","SegmentedControl","Link","CloseButton","ClearIconButton","ClipboardButton","ColorModeToggle"];var g,x,k;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <UI.ButtonGroup aria-label="Text alignment">
      <UI.Button>Left</UI.Button>
      <UI.Button>Center</UI.Button>
      <UI.Button>Right</UI.Button>
    </UI.ButtonGroup>
}`,...(k=(x=n.parameters)==null?void 0:x.docs)==null?void 0:k.source}}};var C,h,B;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: function Example() {
    const [checked, setChecked] = useState<string | number | boolean>('week');
    return <UI.SegmentedControl value={checked} onChange={setChecked} options={[{
      value: 'week',
      text: 'Week'
    }, {
      value: 'month',
      text: 'Month'
    }]} />;
  }
}`,...(B=(h=s.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};var I,f,S;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <UI.Link href="#details">View order details</UI.Link>
}`,...(S=(f=o.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var v,j,U;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: function Example() {
    const [open, setOpen] = useState(true);
    return open ? <div>
        Dismiss this message <UI.CloseButton onClick={() => setOpen(false)} />
      </div> : <UI.Button onClick={() => setOpen(true)}>Restore message</UI.Button>;
  }
}`,...(U=(j=a.parameters)==null?void 0:j.docs)==null?void 0:U.source}}};var E,D,L;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: function Example() {
    const [value, setValue] = useState('Desk lamp');
    return <div className="gl-flex gl-items-center gl-gap-2">
        <UI.FormInput aria-label="Search query" value={value} onInput={next => setValue(String(next))} />
        <UI.ClearIconButton onClick={() => setValue('')} />
      </div>;
  }
}`,...(L=(D=l.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var b,M,T;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <UI.ClipboardButton text="WELCOME20" title="Copy discount code" />
}`,...(T=(M=c.parameters)==null?void 0:M.docs)==null?void 0:T.source}}};var O,$,w;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: function Example() {
    const [dark, setDark] = useState(false);
    return <div className="gl-flex gl-items-center gl-gap-3">
        <UI.ColorModeToggle isDarkMode={dark} onToggle={() => setDark(isDark => !isDark)} />
        <span>{dark ? 'Dark mode selected' : 'Light mode selected'}</span>
      </div>;
  }
}`,...(w=($=i.parameters)==null?void 0:$.docs)==null?void 0:w.source}}};export{n as ButtonGroup,l as ClearIconButton,c as ClipboardButton,a as CloseButton,i as ColorModeToggle,o as Link,s as SegmentedControl,P as __namedExportsOrder,K as default};

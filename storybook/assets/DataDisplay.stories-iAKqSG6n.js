import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as B}from"./iframe-DTFHVBTY.js";import{O as Ke,Q as Pe,R as w,i as Qe,k as z,a as Re,l as Xe,U as Ye,V as qe,W as er,n as rr,X as ar,Y as sr,Z as tr,_ as nr,$ as or,a0 as ir,a1 as cr,L as lr,a2 as dr,a3 as mr,a4 as pr,o as ur,a5 as br}from"./StackedColumnChart-MV-jZEfH.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";const xr={16:"sm",24:"md",32:"lg"};function gr({avatars:r,maxVisible:s,avatarSize:a,collapsed:n=!1,badgeSrOnlyText:Ve,badgeTooltipProp:A="",badgeTooltipMaxChars:M=null,renderAvatar:N}){const D=B.useRef(null),L=r.slice(s),Ge=L.length>0,_e=n?r.slice(0,s):r,W=xr[a]||"lg",Ze=`+${L.length}`,He=(()=>{if(!A)return"";const t=L.map(U=>{const Je=Ke(U,A,"");return String(Je).trim()}).join(", ");return M?Pe(t,{length:M}):t})();return e.jsxs("div",{className:z("gl-avatars-inline",`gl-avatars-inline-${W}`),children:[_e.map((t,U)=>e.jsx("div",{className:"gl-avatars-inline-child",children:N?N(t):e.jsx(w,{...t,size:a})},U)),n&&Ge&&e.jsxs("div",{className:"gl-avatars-inline-child",children:[A?e.jsx(Qe,{target:D,children:He}):null,e.jsx("span",{ref:D,"data-testid":"collapsed-avatars-badge",className:z("gl-avatars-inline-badge",W),"aria-hidden":"true",children:Ze}),e.jsx("span",{"data-testid":"badge-sr-only-text",className:"gl-sr-only",children:Ve})]})]})}const Sr={title:"Data Display"},y=[{entityId:1,entityName:"Ada Lovelace"},{entityId:2,entityName:"Grace Hopper"},{entityId:3,entityName:"Katherine Johnson"}],$=[{key:"name",sortable:!0},{key:"role",sortable:!0}],E=[{name:"Grace",role:"Member"},{name:"Ada",role:"Manager"}],o={render:function(){const[s,a]=B.useState(125);return e.jsxs("div",{className:"gl-flex gl-items-center gl-gap-4",children:[e.jsx(Re,{onClick:()=>a(n=>n+25),children:"Add 25"}),e.jsx(Xe,{number:s})]})}},i={render:()=>e.jsx(Ye,{items:[{label:"Owner",text:"Design systems"},{label:"License",text:"MIT"}]})},c={render:()=>e.jsx(w,{...y[0],size:48})},l={render:()=>e.jsx(qe,{...y[0],size:48,label:"Ada Lovelace",subLabel:"Manager"})},d={render:()=>e.jsx(er,{href:"#ada","aria-label":"Ada Lovelace",children:e.jsx(w,{...y[0],size:48})})},m={render:()=>e.jsx(gr,{avatars:y,avatarSize:32,maxVisible:2,collapsed:!0,badgeSrOnlyText:"More team members"})},p={render:()=>e.jsx(rr,{variant:"success",icon:"check",children:"Published"})},u={render:()=>e.jsx(sr,{type:"beta"})},b={render:()=>e.jsx(or,{title:"team::design",backgroundColor:"#c7e7ff",scoped:!0})},x={render:function(){const[s,a]=B.useState(!0);return s?e.jsx(pr,{onClose:()=>a(!1),children:"Design"}):e.jsx(Re,{onClick:()=>a(!0),children:"Restore token"})}},g={render:()=>e.jsx(ar,{fields:$,items:E})},h={render:()=>e.jsx(mr,{fields:$,items:E})},v={render:()=>e.jsx(dr,{fields:$,items:E,sortBy:"name"})},I={render:()=>e.jsx("div",{style:{maxWidth:240},children:e.jsx(tr,{text:"Documents/Travel/2026/Summer itinerary.pdf"})})},f={render:()=>e.jsx("div",{style:{width:200},children:e.jsx(ur,{text:"A long event title that overflows the available space",withTooltip:!0})})},j={render:()=>e.jsx("div",{style:{maxWidth:280},children:e.jsx(br,{lines:2,mobileLines:2,children:"GriffinUI provides accessible React building blocks for forms, menus, feedback, and data visualization. Use the examples to explore their interactions."})})},S={render:()=>e.jsxs(ir,{children:[e.jsx("h2",{children:"Class schedule"}),e.jsxs("p",{children:["Bring a ",e.jsx("strong",{children:"water bottle"})," and comfortable shoes."]}),e.jsxs("ul",{children:[e.jsx("li",{children:"Monday · Introduction to pottery"}),e.jsx("li",{children:"Wednesday · Wheel throwing"})]})]})},k={render:()=>e.jsxs(nr,{separator:" · ",children:[e.jsx("span",{children:"Docs"}),e.jsx("span",{children:"Examples"}),e.jsx("span",{children:"Source"})]})},T={render:()=>e.jsx(cr,{message:"Open the %{linkStart}account preferences%{linkEnd} to continue.",slots:{link:({content:r})=>e.jsx(lr,{href:"#settings",children:r})}})},kr=["AnimatedNumber","AttributeList","Avatar","AvatarLabeled","AvatarLink","AvatarsInline","Badge","ExperimentBadge","Label","Token","BaseTable","TableLite","Table","FriendlyWrap","Truncate","TruncateText","Markdown","Intersperse","Sprintf"];var C,F,O;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: function Example() {
    const [value, setValue] = useState(125);
    return <div className="gl-flex gl-items-center gl-gap-4">
        <UI.Button onClick={() => setValue(current => current + 25)}>Add 25</UI.Button>
        <UI.AnimatedNumber number={value} />
      </div>;
  }
}`,...(O=(F=o.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var R,V,G;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <UI.AttributeList items={[{
    label: 'Owner',
    text: 'Design systems'
  }, {
    label: 'License',
    text: 'MIT'
  }]} />
}`,...(G=(V=i.parameters)==null?void 0:V.docs)==null?void 0:G.source}}};var _,Z,H;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <UI.Avatar {...people[0]} size={48} />
}`,...(H=(Z=c.parameters)==null?void 0:Z.docs)==null?void 0:H.source}}};var J,K,P;l.parameters={...l.parameters,docs:{...(J=l.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <UI.AvatarLabeled {...people[0]} size={48} label="Ada Lovelace" subLabel="Manager" />
}`,...(P=(K=l.parameters)==null?void 0:K.docs)==null?void 0:P.source}}};var Q,X,Y;d.parameters={...d.parameters,docs:{...(Q=d.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <UI.AvatarLink href="#ada" aria-label="Ada Lovelace">
      <UI.Avatar {...people[0]} size={48} />
    </UI.AvatarLink>
}`,...(Y=(X=d.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var q,ee,re;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <UI.AvatarsInline avatars={people} avatarSize={32} maxVisible={2} collapsed badgeSrOnlyText="More team members" />
}`,...(re=(ee=m.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,se,te;p.parameters={...p.parameters,docs:{...(ae=p.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => <UI.Badge variant="success" icon="check">
      Published
    </UI.Badge>
}`,...(te=(se=p.parameters)==null?void 0:se.docs)==null?void 0:te.source}}};var ne,oe,ie;u.parameters={...u.parameters,docs:{...(ne=u.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => <UI.ExperimentBadge type="beta" />
}`,...(ie=(oe=u.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var ce,le,de;b.parameters={...b.parameters,docs:{...(ce=b.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <UI.Label title="team::design" backgroundColor="#c7e7ff" scoped />
}`,...(de=(le=b.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var me,pe,ue;x.parameters={...x.parameters,docs:{...(me=x.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: function Example() {
    const [shown, setShown] = useState(true);
    return shown ? <UI.Token onClose={() => setShown(false)}>Design</UI.Token> : <UI.Button onClick={() => setShown(true)}>Restore token</UI.Button>;
  }
}`,...(ue=(pe=x.parameters)==null?void 0:pe.docs)==null?void 0:ue.source}}};var be,xe,ge;g.parameters={...g.parameters,docs:{...(be=g.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: () => <UI.BaseTable fields={tableFields} items={tableItems} />
}`,...(ge=(xe=g.parameters)==null?void 0:xe.docs)==null?void 0:ge.source}}};var he,ve,Ie;h.parameters={...h.parameters,docs:{...(he=h.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: () => <UI.TableLite fields={tableFields} items={tableItems} />
}`,...(Ie=(ve=h.parameters)==null?void 0:ve.docs)==null?void 0:Ie.source}}};var fe,je,Se;v.parameters={...v.parameters,docs:{...(fe=v.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => <UI.Table fields={tableFields} items={tableItems} sortBy="name" />
}`,...(Se=(je=v.parameters)==null?void 0:je.docs)==null?void 0:Se.source}}};var ke,Te,ye;I.parameters={...I.parameters,docs:{...(ke=I.parameters)==null?void 0:ke.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 240
  }}>
      <UI.FriendlyWrap text="Documents/Travel/2026/Summer itinerary.pdf" />
    </div>
}`,...(ye=(Te=I.parameters)==null?void 0:Te.docs)==null?void 0:ye.source}}};var Ae,Le,Ue;f.parameters={...f.parameters,docs:{...(Ae=f.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 200
  }}>
      <UI.Truncate text="A long event title that overflows the available space" withTooltip />
    </div>
}`,...(Ue=(Le=f.parameters)==null?void 0:Le.docs)==null?void 0:Ue.source}}};var Be,we,$e;j.parameters={...j.parameters,docs:{...(Be=j.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 280
  }}>
      <UI.TruncateText lines={2} mobileLines={2}>
        GriffinUI provides accessible React building blocks for forms, menus, feedback, and data
        visualization. Use the examples to explore their interactions.
      </UI.TruncateText>
    </div>
}`,...($e=(we=j.parameters)==null?void 0:we.docs)==null?void 0:$e.source}}};var Ee,Me,Ne;S.parameters={...S.parameters,docs:{...(Ee=S.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  render: () => <UI.Markdown>
      <h2>Class schedule</h2>
      <p>
        Bring a <strong>water bottle</strong> and comfortable shoes.
      </p>
      <ul>
        <li>Monday · Introduction to pottery</li>
        <li>Wednesday · Wheel throwing</li>
      </ul>
    </UI.Markdown>
}`,...(Ne=(Me=S.parameters)==null?void 0:Me.docs)==null?void 0:Ne.source}}};var De,We,ze;k.parameters={...k.parameters,docs:{...(De=k.parameters)==null?void 0:De.docs,source:{originalSource:`{
  render: () => <UI.Intersperse separator=" · ">
      <span>Docs</span>
      <span>Examples</span>
      <span>Source</span>
    </UI.Intersperse>
}`,...(ze=(We=k.parameters)==null?void 0:We.docs)==null?void 0:ze.source}}};var Ce,Fe,Oe;T.parameters={...T.parameters,docs:{...(Ce=T.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  render: () => <UI.Sprintf message="Open the %{linkStart}account preferences%{linkEnd} to continue." slots={{
    link: ({
      content
    }) => <UI.Link href="#settings">{content}</UI.Link>
  }} />
}`,...(Oe=(Fe=T.parameters)==null?void 0:Fe.docs)==null?void 0:Oe.source}}};export{o as AnimatedNumber,i as AttributeList,c as Avatar,l as AvatarLabeled,d as AvatarLink,m as AvatarsInline,p as Badge,g as BaseTable,u as ExperimentBadge,I as FriendlyWrap,k as Intersperse,b as Label,S as Markdown,T as Sprintf,v as Table,h as TableLite,x as Token,f as Truncate,j as TruncateText,kr as __namedExportsOrder,Sr as default};

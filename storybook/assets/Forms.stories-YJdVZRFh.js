import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as a}from"./iframe-DTFHVBTY.js";import{k as A,an as Z,a7 as ee,F as z,au as Yr,b5 as Jr,b6 as ve,b7 as Qr,b8 as Ie,I as Xr,i as Zr,a6 as et,a as rt,b9 as tt,ba as at,bb as st,bc as Vr,bd as Lr,be as nt,bf as Br,bg as je,bh as ot,bi as ct,a8 as lt}from"./StackedColumnChart-MV-jZEfH.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";const re=c=>(c==null?void 0:c.length)||0;function ut({value:c="",limit:n,countTextId:o,renderRemainingCountText:l,renderOverLimitText:i,className:p}){const[g,h]=a.useState(()=>n-re(c)),[x,y]=a.useState(()=>n-re(c)),d=a.useRef(null),D=a.useRef(!0);a.useEffect(()=>{if(D.current){D.current=!1;return}return h(n-re(c)),d.current&&clearTimeout(d.current),d.current=setTimeout(()=>{y(n-re(c))},1e3),()=>{d.current&&clearTimeout(d.current)}},[c,n]);const V=g<0,U=x<0,L=V?i==null?void 0:i({count:Math.abs(g)}):l==null?void 0:l({count:g}),P=U?i==null?void 0:i({count:Math.abs(x)}):l==null?void 0:l({count:x});return e.jsxs("div",{className:A(p),children:[e.jsx("small",{className:A("form-text",V?"gl-text-danger":"gl-text-subtle"),"aria-hidden":"true",children:L}),e.jsx("div",{id:o,className:"gl-sr-only","aria-live":"polite","data-testid":"count-text-sr-only",children:P})]})}function it({labelText:c,labelSrOnly:n=!1,tokenList:o,actionList:l=[],value:i,matchValueToAttr:p,autofocus:g=!1,placeholder:h,renderResult:x,renderAction:y,onInput:d,onValueSelected:D}){const V=a.useRef(null),U=a.useRef(null),L=a.useRef(null),[P,C]=a.useState([]),[S,I]=a.useState(-1),[E,B]=a.useState(!1),[F]=a.useState(()=>Z("token-suggestions-")),[R]=a.useState(()=>Z("token-input-")),v=[...P,...l],O=String(i).length>0&&v.length>0,q=O&&!E,N=O?"off":"on",Y=p&&typeof i=="object"&&i[p]?i[p]:i,$=()=>{C([]),I(-1),B(!0)},w=a.useRef(o);a.useEffect(()=>{w.current!==o&&(w.current=o,o.length?C([...o]):(C([]),I(-1)))},[o]),a.useEffect(()=>{const t=u=>{var f;(f=V.current)!=null&&f.contains(u.target)||(C([]),I(-1),B(!0))};return document.addEventListener("click",t),()=>document.removeEventListener("click",t)},[]);const K=t=>{var u,f,j;(j=(f=(u=L.current)==null?void 0:u.querySelectorAll(".gl-dropdown-item")[t])==null?void 0:f.querySelector("button"))==null||j.focus()},_=t=>{t.preventDefault();const u=S+1>=v.length?0:S+1;I(u),K(u)},M=t=>{t.preventDefault();const u=S-1<0?v.length-1:S-1;I(u),K(u)},J=()=>{var t;return(t=U.current)==null?void 0:t.focus()},b=()=>{var t;return(t=U.current)==null?void 0:t.focus()},W=t=>{t.stopPropagation(),O||d==null||d(""),$()},r=t=>{const u=String(t);if(d==null||d(u),B(!1),u.length<1){$();return}const f=o.filter(j=>p?String(j[p]).toLowerCase().includes(u.toLowerCase()):String(j).toLowerCase().includes(u.toLowerCase()));f.length?C(f):(C([]),I(-1))},s=t=>{d==null||d(t),$(),D==null||D(t)},m=t=>{t.fn(),d==null||d(i),$()},k=t=>{switch(t.key){case"ArrowDown":_(t);break;case"ArrowUp":M(t);break;case"ArrowLeft":J();break;case"ArrowRight":b();break;case"Escape":W(t);break}},G=(t,u,f)=>{const j=u===S,H=f?(y==null?void 0:y({item:t}))??t.label:(x==null?void 0:x({item:t}))??(typeof t=="object"&&t!==null?String(t[p??""]??""):t);return e.jsx("li",{id:`${F}-option-${u}`,role:"option","aria-selected":j,className:A("gl-dropdown-item",{active:j}),tabIndex:-1,"data-testid":f?"combobox-action":"combobox-result",children:e.jsx("button",{type:"button",className:A("dropdown-item",{active:j}),onClick:()=>f?m(t):s(t),onKeyDown:Q=>{var X;Q.key==="Enter"?f?m(t):s(t):f&&(Q.key==="ArrowLeft"||Q.key==="ArrowRight")&&((X=U.current)==null||X.focus())},children:H})},f?`action-${u}`:`result-${u}`)};return e.jsxs("div",{className:"gl-form-combobox dropdown",ref:V,children:[e.jsx(ee,{label:c,labelFor:R,labelSrOnly:n,children:e.jsx(z,{id:R,ref:U,value:Y,type:"text",role:"combobox","aria-expanded":q?"true":"false","aria-controls":F,"aria-owns":q?F:void 0,"aria-autocomplete":"list","aria-haspopup":"listbox","aria-activedescendant":S>=0?`${F}-option-${S}`:void 0,autofocus:g,autocomplete:N,placeholder:h,onInput:r,onFocus:()=>I(-1),onKeyDown:t=>{switch(t.key){case"ArrowDown":_(t);break;case"ArrowUp":M(t);break;case"ArrowLeft":J();break;case"ArrowRight":b();break;case"Escape":W(t);break;case"Tab":$();break}}})}),e.jsxs("div",{hidden:!q,id:F,ref:L,"data-testid":"combobox-dropdown",role:"listbox",className:"gl-form-combobox-inner -gl-mt-3 gl-mb-0 gl-flex gl-w-full gl-list-none gl-flex-col gl-bg-dropdown gl-pl-0 gl-drop-shadow-md",onKeyDown:k,children:[e.jsx("div",{className:"gl-overflow-y-auto",children:P.map((t,u)=>G(t,u,!1))}),P.length>0&&l.length>0&&e.jsx(Yr,{"aria-hidden":"true"}),e.jsx("div",{children:l.map((t,u)=>G(t,u+P.length,!0))})]})]})}function Or({value:c,validators:n=[],shouldValidate:o=!1,onUpdate:l}){let i="";o&&(i=n.reduce((x,y)=>x||y(c),"")||"");const p=a.useRef(i),g=a.useRef(l);return g.current=l,a.useEffect(()=>{var h;p.current!==i&&(p.current=i,(h=g.current)==null||h.call(g,i))},[i]),null}function Mr({fields:c,children:n}){return e.jsx("div",{children:Object.entries(c).map(([o,l])=>e.jsx(a.Fragment,{children:n({fieldName:o,field:l})},l.id))})}function dt({fields:c,values:n,formId:o,serverValidations:l=mt,validateOnBlur:i=!0,renderInput:p,renderGroupContent:g,renderAfter:h,onInput:x,onInputField:y,onFieldValidation:d,onSubmit:D}){const[V,U]=a.useState({}),[L,P]=a.useState({}),C=a.useRef({}),S=a.useRef({}),I=a.useRef(!1),E=a.useMemo(()=>Object.keys(c),[c]),B=(r,s)=>{const m=c[r];return typeof(m==null?void 0:m.mapValue)=="function"?m.mapValue(s):s},F=a.useMemo(()=>{const r={};for(const s of E)r[s]=s in n?n[s]:B(s,void 0);return r},[c,n,E]),R=a.useMemo(()=>{const r={};for(const s of E){const m=l[s]||L[s]||"";r[s]={invalidFeedback:m,state:m?!1:null}}return r},[E,l,L]),v=a.useRef(x);v.current=x;const O=a.useRef(F);O.current=F,a.useEffect(()=>{var r;(r=v.current)==null||r.call(v,O.current)},[]);const q=(r,s)=>{P(m=>({...m,[r]:s})),d==null||d({fieldName:r,invalidFeedback:l[r]||s||"",state:l[r]||s?!1:null})},N=r=>{U(s=>({...s,[r]:!0}))},Y=r=>{i&&N(r)},$=a.useRef(n);$.current=n;const w=(r,s)=>{const m=B(r,s);y==null||y({name:r,value:m}),S.current={...S.current,[r]:m},!I.current&&(I.current=!0,queueMicrotask(()=>{var k;(k=v.current)==null||k.call(v,{...$.current,...S.current}),S.current={},I.current=!1}))},K=a.useRef(c);K.current=c;const _=a.useRef(E);_.current=E;const M=a.useRef(D);M.current=D,a.useEffect(()=>{const r=document.getElementById(o);if(!r)return;const s=m=>{var G;m.preventDefault(),U(_.current.reduce((t,u)=>({...t,[u]:!0}),{})),_.current.every(t=>{var f;return!(((f=K.current[t])==null?void 0:f.validators)??[]).reduce((j,H)=>j||H(O.current[t]),"")})&&((G=M.current)==null||G.call(M,m))};return r.addEventListener("submit",s),()=>r.removeEventListener("submit",s)},[o]);const J=(r,s)=>{const m=C.current[s];if(m)return m;const k=r.id||Z("gl-form-field-");return C.current[s]=k,k},b=(r,s)=>{if(r.label!==null)return r.label||s},W=Object.fromEntries(E.map(r=>{const s=c[r],m=J(s,r);return[r,{...s,id:m,label:b(s,r)}]}));return e.jsx(Mr,{fields:W,children:({fieldName:r,field:s})=>{var m,k,G;return e.jsxs(e.Fragment,{children:[a.createElement(ee,{...s.groupAttrs,key:s.id,label:s.label,labelFor:s.fieldset?void 0:s.id,invalidFeedback:(m=R[r])==null?void 0:m.invalidFeedback,state:((k=R[r])==null?void 0:k.state)??null},e.jsx(Or,{value:F[r],validators:s.validators,shouldValidate:!!V[r],onUpdate:t=>q(r,t)}),g==null?void 0:g(r,"default"),p?p(r,{value:F[r],onInput:t=>w(r,t),onBlur:()=>Y(r),validation:R[r],id:s.id}):e.jsx(z,{id:s.id,value:F[r],state:((G=R[r])==null?void 0:G.state)??null,...s.inputAttrs,onInput:t=>w(r,t),onBlur:()=>Y(r)})),h==null?void 0:h(r)]})}})}const mt={},Ee=["gl-flex","gl-items-baseline","gl-flex-wrap","@sm:gl-flex-nowrap","@sm:gl-gap-3"];function pt({fromLabel:c="From",toLabel:n="To",fromAriaLabel:o="From date",toAriaLabel:l="To date",value:i=null,i18n:p=null,defaultMinDate:g=null,defaultMaxDate:h=null,defaultStartDate:x=null,defaultEndDate:y=null,maxDateRange:d=0,startPickerClass:D="",startPickerTarget:V="",startPickerContainer:U="",startPickerState:L=null,endPickerClass:P="",endPickerTarget:C="",endPickerContainer:S="",endPickerState:I=null,labelClass:E="",theme:B="",sameDaySelection:F=!1,tooltip:R="",dateRangeIndicatorClass:v="",startOpened:O=!1,width:q=null,children:N,renderAfterStart:Y,renderAfterEnd:$,onInput:w,onStartPickerOpen:K,onStartPickerClose:_,onEndPickerOpen:M,onEndPickerClose:J}){const[b,W]=a.useState(x),[r,s]=a.useState(y),[m,k]=a.useState(!1),[G]=a.useState(()=>Z("date-from-field-")),[t]=a.useState(()=>Z("date-to-field-")),u=a.useRef(null),f=h?Jr(h,1):null;a.useEffect(()=>{i&&(W(i.startDate),s(i.endDate))},[i]);const j=F?d-1:d,H=b?F?b:ve(b,1):null,Q=(()=>{if(!b||!d)return h;const T=ve(b,j);return new Date(Math.min(T.getTime(),h?h.getTime():Number.POSITIVE_INFINITY))})(),X=(()=>{if(!b||!r)return-1;const T=Qr(b,r);return F?T+1:T})(),qr=X<0?!1:!!d&&X>d,Nr=!!(b&&r&&b>=r)||qr,_r=r||H,zr=!!(N||R),Kr=T=>{W(T),Nr?(k(!0),s(null)):w==null||w({startDate:T,endDate:r})},Wr=T=>{k(!1),s(T),w==null||w({startDate:b,endDate:T})},Hr=typeof N=="function"?N({daysSelected:X}):N;return e.jsxs("div",{className:"gl-daterange-picker gl-flex gl-gap-5",children:[e.jsxs("div",{className:A(D,Ee),"data-testid":"daterange-picker-start-container",children:[e.jsx("label",{className:A(E),htmlFor:G,children:c}),e.jsx(Ie,{value:b,inputId:G,inputLabel:o,minDate:g,maxDate:f,startRange:g,endRange:f,theme:B,i18n:p,target:V,container:U,startOpened:O,state:L,width:q,onInput:Kr,onOpen:K,onClose:_,renderAfter:Y})]}),e.jsxs("div",{className:A(P,Ee),"data-testid":"daterange-picker-end-container",children:[e.jsx("label",{className:A(E),htmlFor:t,children:n}),e.jsx(Ie,{value:r,inputId:t,inputLabel:l,minDate:H,maxDate:Q,startRange:H,endRange:Q,theme:B,i18n:p,target:C,container:S,startOpened:m,defaultDate:_r,width:q,state:I,onInput:Wr,onOpen:M,onClose:J,renderAfter:$},b?b.getTime():"unset")]}),zr&&e.jsxs("div",{className:A("gl-daterange-picker-indicator",v),"data-testid":"daterange-picker-indicator",children:[Hr,R&&e.jsxs(e.Fragment,{children:[e.jsx(Xr,{ref:u,name:"information-o",size:16,variant:"info"}),e.jsx(Zr,{target:u,title:R,triggers:"hover focus"})]})]})]})}const St={title:"Forms"},ft={name:{label:"Display name",inputAttrs:{placeholder:"Avery Morgan"}}},Ar=["Email","Text message"],te={render:function(){const[n,o]=a.useState(!1);return e.jsxs(et,{onSubmit:l=>{l.preventDefault(),o(!0)},children:[e.jsx(ee,{label:"Display name",labelFor:"display-name",children:e.jsx(z,{id:"display-name",required:!0})}),e.jsx(rt,{type:"submit",variant:"confirm",children:"Save"}),n&&e.jsx("p",{role:"status",children:"Profile saved"})]})}},ae={render:()=>e.jsx(ee,{label:"Username",labelFor:"package-name",labelDescription:"Use lowercase letters.",children:e.jsx(z,{id:"package-name",defaultValue:"avery-morgan"})})},se={render:()=>e.jsx(z,{"aria-label":"Display name",placeholder:"Enter a display name"})},ne={render:()=>e.jsx(Vr,{label:"Profile handle",prepend:e.jsx(Lr,{children:"example.com/"})})},oe={render:()=>e.jsx(Vr,{label:"Storage",type:"number",append:e.jsx(Lr,{children:"GB"})})},ce={render:()=>e.jsx(nt,{"aria-label":"Password",placeholder:"Enter a password"})},le={render:()=>e.jsx(ct,{"aria-label":"Feedback",rows:4,placeholder:"Tell us how we can help"})},ue={render:function(){const[n,o]=a.useState("Weekend classes");return e.jsxs(e.Fragment,{children:[e.jsx(z,{"aria-label":"Short title","aria-describedby":"title-count",value:n,onInput:l=>o(String(l))}),e.jsx(ut,{countTextId:"title-count",limit:30,value:n})]})}},ie={render:()=>e.jsx(ot,{"aria-label":"Profile visibility",options:["Private","Members only","Public"]})},de={render:function(){const[n,o]=a.useState(!0);return e.jsx(tt,{checked:n,onChange:l=>o(!!l),children:"Send me a copy by email"})}},me={render:function(){const[n,o]=a.useState(["Email"]);return e.jsx(at,{"aria-label":"Notification channels",options:Ar,checked:n,onChange:o})}},pe={render:()=>e.jsxs(Br,{name:"frequency",children:[e.jsx(je,{value:"daily",children:"Daily digest"}),e.jsx(je,{value:"weekly",children:"Weekly digest"})]})},fe={render:function(){const[n,o]=a.useState("Email");return e.jsx(Br,{"aria-label":"Preferred notification channel",options:Ar,checked:n,onChange:o})}},be={render:function(){const[n,o]=a.useState("");return e.jsx(it,{labelText:"City",tokenList:["Oslo","Lisbon","Toronto"],value:n,onInput:l=>o(String(l))})}},ge={render:()=>e.jsx(st,{"aria-label":"Start date"})},he={render:function(){const[n,o]=a.useState(null);return e.jsx(Ie,{value:n,onInput:o,inputLabel:"Due date"})}},xe={render:function(){const[n,o]=a.useState(null);return e.jsx(pt,{value:n,onInput:o,fromLabel:"Start date",toLabel:"End date"})}},Fe={render:function(){const[n,o]=a.useState({});return e.jsx(dt,{formId:"profile-fields",fields:ft,values:n,onInput:o})}},Se={render:()=>e.jsx(Mr,{fields:{Name:{id:"name"},Bio:{id:"bio"}},children:({field:c,fieldName:n})=>e.jsx(ee,{label:n,labelFor:c.id,children:e.jsx(z,{id:c.id})})})},ke={render:function(){const[n,o]=a.useState("avery-morgan"),[l,i]=a.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(z,{"aria-label":"Profile handle","aria-describedby":"handle-help",value:n,onInput:p=>o(String(p))}),e.jsx(Or,{value:n,shouldValidate:!0,onUpdate:i,validators:[p=>/^[a-z0-9-]+$/.test(p)?void 0:"Enter lowercase letters, numbers, or hyphens."]}),e.jsx("p",{id:"handle-help",role:"status",children:l||"Handle is valid."})]})}},ye={render:function(){const[n,o]=a.useState(!1);return e.jsx(lt,{value:n,onChange:o,label:"Enable notifications"})}},kt=["Form","FormGroup","FormInput","FormInputGroup","InputGroupText","FormPasswordInput","FormTextarea","FormCharacterCount","FormSelect","FormCheckbox","FormCheckboxGroup","FormRadio","FormRadioGroup","FormCombobox","FormDate","Datepicker","DaterangePicker","FormFields","FormFieldsLoop","FormFieldValidator","Toggle"];var we,De,Ue;te.parameters={...te.parameters,docs:{...(we=te.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: function Example() {
    const [submitted, setSubmitted] = useState(false);
    return <UI.Form onSubmit={event => {
      event.preventDefault();
      setSubmitted(true);
    }}>
        <UI.FormGroup label="Display name" labelFor="display-name">
          <UI.FormInput id="display-name" required />
        </UI.FormGroup>
        <UI.Button type="submit" variant="confirm">
          Save
        </UI.Button>
        {submitted && <p role="status">Profile saved</p>}
      </UI.Form>;
  }
}`,...(Ue=(De=te.parameters)==null?void 0:De.docs)==null?void 0:Ue.source}}};var Ce,Re,Ge;ae.parameters={...ae.parameters,docs:{...(Ce=ae.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  render: () => <UI.FormGroup label="Username" labelFor="package-name" labelDescription="Use lowercase letters.">
      <UI.FormInput id="package-name" defaultValue="avery-morgan" />
    </UI.FormGroup>
}`,...(Ge=(Re=ae.parameters)==null?void 0:Re.docs)==null?void 0:Ge.source}}};var Pe,$e,Te;se.parameters={...se.parameters,docs:{...(Pe=se.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  render: () => <UI.FormInput aria-label="Display name" placeholder="Enter a display name" />
}`,...(Te=($e=se.parameters)==null?void 0:$e.docs)==null?void 0:Te.source}}};var Ve,Le,Be;ne.parameters={...ne.parameters,docs:{...(Ve=ne.parameters)==null?void 0:Ve.docs,source:{originalSource:`{
  render: () => <UI.FormInputGroup label="Profile handle" prepend={<UI.InputGroupText>example.com/</UI.InputGroupText>} />
}`,...(Be=(Le=ne.parameters)==null?void 0:Le.docs)==null?void 0:Be.source}}};var Oe,Me,Ae;oe.parameters={...oe.parameters,docs:{...(Oe=oe.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  render: () => <UI.FormInputGroup label="Storage" type="number" append={<UI.InputGroupText>GB</UI.InputGroupText>} />
}`,...(Ae=(Me=oe.parameters)==null?void 0:Me.docs)==null?void 0:Ae.source}}};var qe,Ne,_e;ce.parameters={...ce.parameters,docs:{...(qe=ce.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  render: () => <UI.FormPasswordInput aria-label="Password" placeholder="Enter a password" />
}`,...(_e=(Ne=ce.parameters)==null?void 0:Ne.docs)==null?void 0:_e.source}}};var ze,Ke,We;le.parameters={...le.parameters,docs:{...(ze=le.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  render: () => <UI.FormTextarea aria-label="Feedback" rows={4} placeholder="Tell us how we can help" />
}`,...(We=(Ke=le.parameters)==null?void 0:Ke.docs)==null?void 0:We.source}}};var He,Ye,Je;ue.parameters={...ue.parameters,docs:{...(He=ue.parameters)==null?void 0:He.docs,source:{originalSource:`{
  render: function Example() {
    const [value, setValue] = useState('Weekend classes');
    return <>
        <UI.FormInput aria-label="Short title" aria-describedby="title-count" value={value} onInput={next => setValue(String(next))} />
        <UI.FormCharacterCount countTextId="title-count" limit={30} value={value} />
      </>;
  }
}`,...(Je=(Ye=ue.parameters)==null?void 0:Ye.docs)==null?void 0:Je.source}}};var Qe,Xe,Ze;ie.parameters={...ie.parameters,docs:{...(Qe=ie.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  render: () => <UI.FormSelect aria-label="Profile visibility" options={['Private', 'Members only', 'Public']} />
}`,...(Ze=(Xe=ie.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var er,rr,tr;de.parameters={...de.parameters,docs:{...(er=de.parameters)==null?void 0:er.docs,source:{originalSource:`{
  render: function Example() {
    const [checked, setChecked] = useState(true);
    return <UI.FormCheckbox checked={checked} onChange={next => setChecked(Boolean(next))}>
        Send me a copy by email
      </UI.FormCheckbox>;
  }
}`,...(tr=(rr=de.parameters)==null?void 0:rr.docs)==null?void 0:tr.source}}};var ar,sr,nr;me.parameters={...me.parameters,docs:{...(ar=me.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  render: function Example() {
    const [checked, setChecked] = useState<unknown[]>(['Email']);
    return <UI.FormCheckboxGroup aria-label="Notification channels" options={deliveryOptions} checked={checked} onChange={setChecked} />;
  }
}`,...(nr=(sr=me.parameters)==null?void 0:sr.docs)==null?void 0:nr.source}}};var or,cr,lr;pe.parameters={...pe.parameters,docs:{...(or=pe.parameters)==null?void 0:or.docs,source:{originalSource:`{
  render: () => <UI.FormRadioGroup name="frequency">
      <UI.FormRadio value="daily">Daily digest</UI.FormRadio>
      <UI.FormRadio value="weekly">Weekly digest</UI.FormRadio>
    </UI.FormRadioGroup>
}`,...(lr=(cr=pe.parameters)==null?void 0:cr.docs)==null?void 0:lr.source}}};var ur,ir,dr;fe.parameters={...fe.parameters,docs:{...(ur=fe.parameters)==null?void 0:ur.docs,source:{originalSource:`{
  render: function Example() {
    const [checked, setChecked] = useState<unknown>('Email');
    return <UI.FormRadioGroup aria-label="Preferred notification channel" options={deliveryOptions} checked={checked} onChange={setChecked} />;
  }
}`,...(dr=(ir=fe.parameters)==null?void 0:ir.docs)==null?void 0:dr.source}}};var mr,pr,fr;be.parameters={...be.parameters,docs:{...(mr=be.parameters)==null?void 0:mr.docs,source:{originalSource:`{
  render: function Example() {
    const [value, setValue] = useState('');
    return <UI.FormCombobox labelText="City" tokenList={['Oslo', 'Lisbon', 'Toronto']} value={value} onInput={next => setValue(String(next))} />;
  }
}`,...(fr=(pr=be.parameters)==null?void 0:pr.docs)==null?void 0:fr.source}}};var br,gr,hr;ge.parameters={...ge.parameters,docs:{...(br=ge.parameters)==null?void 0:br.docs,source:{originalSource:`{
  render: () => <UI.FormDate aria-label="Start date" />
}`,...(hr=(gr=ge.parameters)==null?void 0:gr.docs)==null?void 0:hr.source}}};var xr,Fr,Sr;he.parameters={...he.parameters,docs:{...(xr=he.parameters)==null?void 0:xr.docs,source:{originalSource:`{
  render: function Example() {
    const [date, setDate] = useState<Date | null>(null);
    return <UI.Datepicker value={date} onInput={setDate} inputLabel="Due date" />;
  }
}`,...(Sr=(Fr=he.parameters)==null?void 0:Fr.docs)==null?void 0:Sr.source}}};var kr,yr,Ir;xe.parameters={...xe.parameters,docs:{...(kr=xe.parameters)==null?void 0:kr.docs,source:{originalSource:`{
  render: function Example() {
    const [range, setRange] = useState<UI.DaterangeValue | null>(null);
    return <UI.DaterangePicker value={range} onInput={setRange} fromLabel="Start date" toLabel="End date" />;
  }
}`,...(Ir=(yr=xe.parameters)==null?void 0:yr.docs)==null?void 0:Ir.source}}};var vr,jr,Er;Fe.parameters={...Fe.parameters,docs:{...(vr=Fe.parameters)==null?void 0:vr.docs,source:{originalSource:`{
  render: function Example() {
    const [values, setValues] = useState<Record<string, unknown>>({});
    return <UI.FormFields formId="profile-fields" fields={displayNameFields} values={values} onInput={setValues} />;
  }
}`,...(Er=(jr=Fe.parameters)==null?void 0:jr.docs)==null?void 0:Er.source}}};var wr,Dr,Ur;Se.parameters={...Se.parameters,docs:{...(wr=Se.parameters)==null?void 0:wr.docs,source:{originalSource:`{
  render: () => <UI.FormFieldsLoop fields={{
    Name: {
      id: 'name'
    },
    Bio: {
      id: 'bio'
    }
  }}>
      {({
      field,
      fieldName
    }) => <UI.FormGroup label={fieldName} labelFor={field.id}>
          <UI.FormInput id={field.id} />
        </UI.FormGroup>}
    </UI.FormFieldsLoop>
}`,...(Ur=(Dr=Se.parameters)==null?void 0:Dr.docs)==null?void 0:Ur.source}}};var Cr,Rr,Gr;ke.parameters={...ke.parameters,docs:{...(Cr=ke.parameters)==null?void 0:Cr.docs,source:{originalSource:`{
  render: function Example() {
    const [value, setValue] = useState('avery-morgan');
    const [feedback, setFeedback] = useState('');
    return <>
        <UI.FormInput aria-label="Profile handle" aria-describedby="handle-help" value={value} onInput={next => setValue(String(next))} />
        <UI.FormFieldValidator value={value} shouldValidate onUpdate={setFeedback} validators={[handle => /^[a-z0-9-]+$/.test(handle) ? undefined : 'Enter lowercase letters, numbers, or hyphens.']} />
        <p id="handle-help" role="status">
          {feedback || 'Handle is valid.'}
        </p>
      </>;
  }
}`,...(Gr=(Rr=ke.parameters)==null?void 0:Rr.docs)==null?void 0:Gr.source}}};var Pr,$r,Tr;ye.parameters={...ye.parameters,docs:{...(Pr=ye.parameters)==null?void 0:Pr.docs,source:{originalSource:`{
  render: function Example() {
    const [enabled, setEnabled] = useState(false);
    return <UI.Toggle value={enabled} onChange={setEnabled} label="Enable notifications" />;
  }
}`,...(Tr=($r=ye.parameters)==null?void 0:$r.docs)==null?void 0:Tr.source}}};export{he as Datepicker,xe as DaterangePicker,te as Form,ue as FormCharacterCount,de as FormCheckbox,me as FormCheckboxGroup,be as FormCombobox,ge as FormDate,ke as FormFieldValidator,Fe as FormFields,Se as FormFieldsLoop,ae as FormGroup,se as FormInput,ne as FormInputGroup,ce as FormPasswordInput,pe as FormRadio,fe as FormRadioGroup,ie as FormSelect,le as FormTextarea,oe as InputGroupText,ye as Toggle,kt as __namedExportsOrder,St as default};

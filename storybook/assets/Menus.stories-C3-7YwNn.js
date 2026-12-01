import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as a}from"./iframe-DTFHVBTY.js";import{k as $,an as Y,a9 as u,B as ze,ao as Ce,a as Je,ap as Ke,aa as N,aq as Oe,ar as Pe,as as p,at as m,au as Qe,a7 as We,F as Xe,av as Ze,aw as Ne,ax as er}from"./StackedColumnChart-MV-jZEfH.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";function rr({className:n,children:r,...o}){return e.jsx("li",{role:"presentation",children:e.jsx("p",{...o,className:$("b-dropdown-text","gl-dropdown-text",n),children:r})})}function or({className:n,children:r,...o}){return e.jsx("li",{role:"presentation",children:e.jsx("header",{...o,className:$("dropdown-header","gl-dropdown-section-header",n),children:r})})}function nr({className:n,formClass:r="gl-p-0",disabled:o=!1,children:t,...l}){return e.jsx("li",{role:"presentation",className:n,children:e.jsx("form",{...l,disabled:o,tabIndex:o?void 0:-1,className:$("b-dropdown-form",r,{disabled:o}),children:t})})}function tr({text:n="",sortOptions:r=[],sortBy:o=null,isAscending:t=!1,sortDirectionToolTip:l=null,dropdownClass:x="",dropdownToggleClass:c="",sortDirectionToggleClass:g="",block:Me=!0,disabled:i=!1,onSortByChange:T,onSortDirectionChange:C}){const E=a.useRef(null),He=a.useRef(Y("sorting-listbox-")),Re=a.useRef(Y("sorting-toggle-")),M=He.current,H=Re.current,R=u("GlSorting.sortingUnavailable","Sorting is unavailable"),_e=i?R:u("GlSorting.sortByLabel","Sort by:"),qe=t?"sort-lowest":"sort-highest",d=r.find(s=>s.value===o),_=(d==null?void 0:d.text)??"",D=i||!!(d!=null&&d.directionToggleDisabled),q=l&&!i?l:D?_?u("GlSorting.sortDirectionUnavailableFor","Sorting is unavailable for %{sortField}",{sortField:_}):R:t?u("GlSorting.sortAscending","Sort direction: ascending"):u("GlSorting.sortDescending","Sort direction: descending");a.useEffect(()=>{var s;i&&((s=E.current)==null||s.close())},[i]);const Ye=s=>{i||T==null||T(s)},Ve=()=>{D||C==null||C(!t)};return e.jsxs(ze,{className:"gl-sorting gl-flex",children:[e.jsx(Ce,{ref:E,className:$("gl-w-full",x),toggleText:n??"",items:r,selected:o,toggleClass:c,placement:"bottom-end",block:Me,disabled:i,toggleId:H,toggleAriaLabelledBy:`${M} ${H}`,onSelect:s=>Ye(Array.isArray(s)?s[0]??null:s)}),e.jsx("span",{id:M,className:"gl-sr-only",children:_e}),e.jsx(Je,{icon:qe,title:q,"aria-label":q,disabled:D,accessibleDisabled:D,className:`sorting-direction-button ${g}`.trim(),onClick:Ve})]})}const dr={title:"Menus"},y=[{value:"manager",text:"Manager"},{value:"member",text:"Member"}],Ee=[{text:"Overview",href:"#overview"},{text:"Settings",href:"#settings"}],I={render:()=>e.jsx(Ke,{toggleId:"account-dropdown",toggleText:"More actions",children:e.jsx("p",{className:"gl-p-3 gl-m-0",children:"Dropdown content"})})},w={render:()=>e.jsx(N,{toggleText:"Account navigation",items:Ee})},h={render:()=>e.jsx(N,{toggleText:"Grouped actions",children:e.jsx(Oe,{group:{name:"Account",items:Ee}})})},b={render:()=>e.jsx(N,{toggleText:"File actions",children:e.jsx(Pe,{item:{text:"Settings",href:"#settings"}})})},S={render:()=>e.jsx(p,{text:"File actions",children:e.jsx(m,{href:"#archive",children:"Archive"})})},f={render:()=>e.jsxs(p,{text:"File actions",children:[e.jsx(m,{href:"#settings",children:"Settings"}),e.jsx(Qe,{}),e.jsx(m,{href:"#archive",children:"Archive"})]})},U={render:()=>e.jsx(p,{text:"Edit filter",children:e.jsx(nr,{onSubmit:n=>n.preventDefault(),children:e.jsx(We,{label:"Filter name",labelFor:"filter-name",children:e.jsx(Xe,{id:"filter-name"})})})})},j={render:function(){const[r,o]=a.useState("No action selected");return e.jsxs(e.Fragment,{children:[e.jsx(p,{text:"File actions",children:e.jsx(m,{onClick:()=>o("File archived"),children:"Archive"})}),e.jsx("p",{role:"status",children:r})]})}},v={render:()=>e.jsxs(p,{text:"Choose a role",children:[e.jsx(or,{children:"Account roles"}),e.jsx(m,{children:"Manager"})]})},F={render:()=>e.jsx(p,{text:"Booking information",children:e.jsx(rr,{children:"Scheduled for Friday"})})},L={render:function(){const[r,o]=a.useState("member");return e.jsx(Ce,{items:y,selected:r,onSelect:o})}},A={render:()=>e.jsx("div",{role:"listbox","aria-label":"Account roles",children:e.jsx(Ze,{name:"Account roles",children:y.map(n=>e.jsx(Ne,{children:n.text},n.value))})})},G={render:()=>e.jsx("div",{role:"listbox","aria-label":"Account roles",children:e.jsx("ul",{className:"gl-p-0",children:e.jsx(Ne,{isSelected:!0,children:y[0].text})})})},k={render:function(){const[r,o]=a.useState("");return e.jsxs(e.Fragment,{children:[e.jsx(er,{value:r,onInput:o,placeholder:"Find a role"}),e.jsx("ul",{children:y.filter(t=>t.text.toLowerCase().includes(r.toLowerCase())).map(t=>e.jsx("li",{children:t.text},t.value))})]})}},B={render:function(){const[r,o]=a.useState("name"),[t,l]=a.useState(!0),x=[{name:"Music class",updated:3},{name:"Yoga session",updated:1},{name:"Cooking workshop",updated:2}];return x.sort((c,g)=>(r==="name"?c.name.localeCompare(g.name):c.updated-g.updated)*(t?1:-1)),e.jsxs(e.Fragment,{children:[e.jsx(tr,{sortBy:r,sortOptions:[{value:"name",text:"Name"},{value:"updated",text:"Updated"}],isAscending:t,onSortByChange:o,onSortDirectionChange:l}),e.jsx("ol",{children:x.map(c=>e.jsx("li",{children:c.name},c.name))})]})}},pr=["BaseDropdown","DisclosureDropdown","DisclosureDropdownGroup","DisclosureDropdownItem","Dropdown","DropdownDivider","DropdownForm","DropdownItem","DropdownSectionHeader","DropdownText","CollapsibleListbox","ListboxGroup","ListboxItem","ListboxSearchInput","Sorting"];var V,z,J;I.parameters={...I.parameters,docs:{...(V=I.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <UI.BaseDropdown toggleId="account-dropdown" toggleText="More actions">
      <p className="gl-p-3 gl-m-0">Dropdown content</p>
    </UI.BaseDropdown>
}`,...(J=(z=I.parameters)==null?void 0:z.docs)==null?void 0:J.source}}};var K,O,P;w.parameters={...w.parameters,docs:{...(K=w.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => <UI.DisclosureDropdown toggleText="Account navigation" items={accountItems} />
}`,...(P=(O=w.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var Q,W,X;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <UI.DisclosureDropdown toggleText="Grouped actions">
      <UI.DisclosureDropdownGroup group={{
      name: 'Account',
      items: accountItems
    }} />
    </UI.DisclosureDropdown>
}`,...(X=(W=h.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Z,ee,re;b.parameters={...b.parameters,docs:{...(Z=b.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => <UI.DisclosureDropdown toggleText="File actions">
      <UI.DisclosureDropdownItem item={{
      text: 'Settings',
      href: '#settings'
    }} />
    </UI.DisclosureDropdown>
}`,...(re=(ee=b.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var oe,ne,te;S.parameters={...S.parameters,docs:{...(oe=S.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <UI.Dropdown text="File actions">
      <UI.DropdownItem href="#archive">Archive</UI.DropdownItem>
    </UI.Dropdown>
}`,...(te=(ne=S.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var se,ae,ce;f.parameters={...f.parameters,docs:{...(se=f.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <UI.Dropdown text="File actions">
      <UI.DropdownItem href="#settings">Settings</UI.DropdownItem>
      <UI.DropdownDivider />
      <UI.DropdownItem href="#archive">Archive</UI.DropdownItem>
    </UI.Dropdown>
}`,...(ce=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:ce.source}}};var ie,le,de;U.parameters={...U.parameters,docs:{...(ie=U.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <UI.Dropdown text="Edit filter">
      <UI.DropdownForm onSubmit={event => event.preventDefault()}>
        <UI.FormGroup label="Filter name" labelFor="filter-name">
          <UI.FormInput id="filter-name" />
        </UI.FormGroup>
      </UI.DropdownForm>
    </UI.Dropdown>
}`,...(de=(le=U.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,ue,me;j.parameters={...j.parameters,docs:{...(pe=j.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: function Example() {
    const [action, setAction] = useState('No action selected');
    return <>
        <UI.Dropdown text="File actions">
          <UI.DropdownItem onClick={() => setAction('File archived')}>Archive</UI.DropdownItem>
        </UI.Dropdown>
        <p role="status">{action}</p>
      </>;
  }
}`,...(me=(ue=j.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var xe,ge,De;v.parameters={...v.parameters,docs:{...(xe=v.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: () => <UI.Dropdown text="Choose a role">
      <UI.DropdownSectionHeader>Account roles</UI.DropdownSectionHeader>
      <UI.DropdownItem>Manager</UI.DropdownItem>
    </UI.Dropdown>
}`,...(De=(ge=v.parameters)==null?void 0:ge.docs)==null?void 0:De.source}}};var Ie,we,he;F.parameters={...F.parameters,docs:{...(Ie=F.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => <UI.Dropdown text="Booking information">
      <UI.DropdownText>Scheduled for Friday</UI.DropdownText>
    </UI.Dropdown>
}`,...(he=(we=F.parameters)==null?void 0:we.docs)==null?void 0:he.source}}};var be,Se,fe;L.parameters={...L.parameters,docs:{...(be=L.parameters)==null?void 0:be.docs,source:{originalSource:`{
  render: function Example() {
    const [selected, setSelected] = useState<UI.ListboxSelected>('member');
    return <UI.CollapsibleListbox items={roles} selected={selected} onSelect={setSelected} />;
  }
}`,...(fe=(Se=L.parameters)==null?void 0:Se.docs)==null?void 0:fe.source}}};var Ue,je,ve;A.parameters={...A.parameters,docs:{...(Ue=A.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => <div role="listbox" aria-label="Account roles">
      <UI.ListboxGroup name="Account roles">
        {roles.map(role => <UI.ListboxItem key={role.value}>{role.text}</UI.ListboxItem>)}
      </UI.ListboxGroup>
    </div>
}`,...(ve=(je=A.parameters)==null?void 0:je.docs)==null?void 0:ve.source}}};var Fe,Le,Ae;G.parameters={...G.parameters,docs:{...(Fe=G.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  render: () => <div role="listbox" aria-label="Account roles">
      <ul className="gl-p-0">
        <UI.ListboxItem isSelected>{roles[0].text}</UI.ListboxItem>
      </ul>
    </div>
}`,...(Ae=(Le=G.parameters)==null?void 0:Le.docs)==null?void 0:Ae.source}}};var Ge,ke,Be;k.parameters={...k.parameters,docs:{...(Ge=k.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  render: function Example() {
    const [search, setSearch] = useState('');
    return <>
        <UI.ListboxSearchInput value={search} onInput={setSearch} placeholder="Find a role" />
        <ul>
          {roles.filter(role => role.text.toLowerCase().includes(search.toLowerCase())).map(role => <li key={role.value}>{role.text}</li>)}
        </ul>
      </>;
  }
}`,...(Be=(ke=k.parameters)==null?void 0:ke.docs)==null?void 0:Be.source}}};var $e,ye,Te;B.parameters={...B.parameters,docs:{...($e=B.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  render: function Example() {
    const [sortBy, setSortBy] = useState<UI.ListboxValue>('name');
    const [ascending, setAscending] = useState(true);
    const bookings = [{
      name: 'Music class',
      updated: 3
    }, {
      name: 'Yoga session',
      updated: 1
    }, {
      name: 'Cooking workshop',
      updated: 2
    }];
    bookings.sort((a, b) => (sortBy === 'name' ? a.name.localeCompare(b.name) : a.updated - b.updated) * (ascending ? 1 : -1));
    return <>
        <UI.Sorting sortBy={sortBy} sortOptions={[{
        value: 'name',
        text: 'Name'
      }, {
        value: 'updated',
        text: 'Updated'
      }]} isAscending={ascending} onSortByChange={setSortBy} onSortDirectionChange={setAscending} />
        <ol>
          {bookings.map(booking => <li key={booking.name}>{booking.name}</li>)}
        </ol>
      </>;
  }
}`,...(Te=(ye=B.parameters)==null?void 0:ye.docs)==null?void 0:Te.source}}};export{I as BaseDropdown,L as CollapsibleListbox,w as DisclosureDropdown,h as DisclosureDropdownGroup,b as DisclosureDropdownItem,S as Dropdown,f as DropdownDivider,U as DropdownForm,j as DropdownItem,v as DropdownSectionHeader,F as DropdownText,A as ListboxGroup,G as ListboxItem,k as ListboxSearchInput,B as Sorting,pr as __namedExportsOrder,dr as default};

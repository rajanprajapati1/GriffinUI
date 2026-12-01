import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as n}from"./iframe-DTFHVBTY.js";import{A as ee,e as re,f as te,a as s,D as ne,E as se,M as oe,P as ae,g as ie,T as ce,h as le,i as ue}from"./StackedColumnChart-MV-jZEfH.js";import{S as de}from"./SkeletonLoader-Bjf-dlRD.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";const ve={title:"Feedback"},a={render:()=>e.jsx(ee,{variant:"warning",title:"Review required",dismissible:!1,children:"Check your delivery address before placing your order."})},i={render:()=>e.jsx(re,{title:"Share your membership",illustrationName:"add-user-sm",buttonText:"Invite someone",buttonLink:"#invite",children:"Invite others to share your membership."})},c={render:function(){const[r,t]=n.useState(!0);return r?e.jsx(te,{dismissible:!0,onDismiss:()=>t(!1),children:"Scheduled maintenance starts at 18:00 UTC."}):e.jsx(s,{onClick:()=>t(!0),children:"Show announcement"})}},l={render:function(){const[r,t]=n.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>t(!0),children:"Open drawer"}),e.jsx(ne,{open:r,onClose:()=>t(!1),title:"Account preferences",children:e.jsx("p",{children:"Choose how you receive updates."})})]})}},u={render:()=>e.jsx(se,{title:"No saved items yet",description:"Save items to find them here later.",illustrationName:"empty-search-md",primaryButtonText:"Browse items",primaryButtonLink:"#browse"})},d={render:function(){const[r,t]=n.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>t(!0),children:"Open confirmation"}),e.jsx(oe,{modalId:"confirm-action",visible:r,title:"Confirm appointment?",actionPrimary:{text:"Confirm booking"},actionCancel:{text:"Cancel"},onHide:()=>t(!1),children:"Book a 30-minute consultation on Friday at 2:30 PM?"})]})}},p={parameters:{layout:"centered"},render:function(){const r=n.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(s,{ref:r,children:"Profile visibility"}),e.jsx(ae,{target:r,title:"Permissions",placement:"bottom",showCloseButton:!0,children:"Only people you approve can see your full profile."})]})}},m={render:()=>e.jsx(ie,{value:65,ariaLabel:"Photo upload progress"})},f={render:()=>e.jsx(de,{width:320,height:72,lines:3})},h={render:()=>e.jsx(ce,{toastId:"saved",message:"Account preferences saved"})},g={render:function(){const r=n.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(s,{onClick:()=>{var t;return(t=r.current)==null?void 0:t.addToast({id:"saved",message:"Account preferences saved"})},children:"Show toast"}),e.jsx(le,{ref:r})]})}},x={parameters:{layout:"centered"},render:function(){const r=n.useRef(null);return e.jsxs(e.Fragment,{children:[e.jsx(s,{ref:r,children:"Hover or focus"}),e.jsx(ue,{target:r,children:"Use your order reference to contact support."})]})}},ye=["Alert","Banner","BroadcastMessage","Drawer","EmptyState","Modal","Popover","ProgressBar","SkeletonLoader","Toast","Toaster","Tooltip"];var v,y,I;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <UI.Alert variant="warning" title="Review required" dismissible={false}>
      Check your delivery address before placing your order.
    </UI.Alert>
}`,...(I=(y=a.parameters)==null?void 0:y.docs)==null?void 0:I.source}}};var B,S,U;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <UI.Banner title="Share your membership" illustrationName="add-user-sm" buttonText="Invite someone" buttonLink="#invite">
      Invite others to share your membership.
    </UI.Banner>
}`,...(U=(S=i.parameters)==null?void 0:S.docs)==null?void 0:U.source}}};var b,j,C;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: function Example() {
    const [visible, setVisible] = useState(true);
    return visible ? <UI.BroadcastMessage dismissible onDismiss={() => setVisible(false)}>
        Scheduled maintenance starts at 18:00 UTC.
      </UI.BroadcastMessage> : <UI.Button onClick={() => setVisible(true)}>Show announcement</UI.Button>;
  }
}`,...(C=(j=c.parameters)==null?void 0:j.docs)==null?void 0:C.source}}};var w,T,k;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: function Example() {
    const [open, setOpen] = useState(false);
    return <>
        <UI.Button onClick={() => setOpen(true)}>Open drawer</UI.Button>
        <UI.Drawer open={open} onClose={() => setOpen(false)} title="Account preferences">
          <p>Choose how you receive updates.</p>
        </UI.Drawer>
      </>;
  }
}`,...(k=(T=l.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};var E,P,M;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <UI.EmptyState title="No saved items yet" description="Save items to find them here later." illustrationName="empty-search-md" primaryButtonText="Browse items" primaryButtonLink="#browse" />
}`,...(M=(P=u.parameters)==null?void 0:P.docs)==null?void 0:M.source}}};var O,A,L;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: function Example() {
    const [open, setOpen] = useState(false);
    return <>
        <UI.Button onClick={() => setOpen(true)}>Open confirmation</UI.Button>
        <UI.Modal modalId="confirm-action" visible={open} title="Confirm appointment?" actionPrimary={{
        text: 'Confirm booking'
      }} actionCancel={{
        text: 'Cancel'
      }} onHide={() => setOpen(false)}>
          Book a 30-minute consultation on Friday at 2:30 PM?
        </UI.Modal>
      </>;
  }
}`,...(L=(A=d.parameters)==null?void 0:A.docs)==null?void 0:L.source}}};var $,F,R;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    layout: 'centered'
  },
  render: function Example() {
    const target = useRef<HTMLButtonElement>(null);
    return <>
        <UI.Button ref={target}>Profile visibility</UI.Button>
        <UI.Popover target={target} title="Permissions" placement="bottom" showCloseButton>
          Only people you approve can see your full profile.
        </UI.Popover>
      </>;
  }
}`,...(R=(F=p.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var D,H,N;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <UI.ProgressBar value={65} ariaLabel="Photo upload progress" />
}`,...(N=(H=m.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var V,_,q;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <UI.SkeletonLoader width={320} height={72} lines={3} />
}`,...(q=(_=f.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};var z,G,J;h.parameters={...h.parameters,docs:{...(z=h.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <UI.Toast toastId="saved" message="Account preferences saved" />
}`,...(J=(G=h.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,Q,W;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: function Example() {
    const toaster = useRef<UI.ToasterHandle>(null);
    return <>
        <UI.Button onClick={() => toaster.current?.addToast({
        id: 'saved',
        message: 'Account preferences saved'
      })}>
          Show toast
        </UI.Button>
        <UI.Toaster ref={toaster} />
      </>;
  }
}`,...(W=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:W.source}}};var X,Y,Z;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  parameters: {
    layout: 'centered'
  },
  render: function Example() {
    const target = useRef<HTMLButtonElement>(null);
    return <>
        <UI.Button ref={target}>Hover or focus</UI.Button>
        <UI.Tooltip target={target}>Use your order reference to contact support.</UI.Tooltip>
      </>;
  }
}`,...(Z=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};export{a as Alert,i as Banner,c as BroadcastMessage,l as Drawer,u as EmptyState,d as Modal,p as Popover,m as ProgressBar,f as SkeletonLoader,h as Toast,g as Toaster,x as Tooltip,ye as __namedExportsOrder,ve as default};

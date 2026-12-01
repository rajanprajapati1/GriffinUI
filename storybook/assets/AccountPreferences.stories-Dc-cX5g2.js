import{j as e}from"./jsx-runtime-DLfYcVjq.js";import{r as s}from"./iframe-DTFHVBTY.js";import{a6 as v,a7 as g,F as x,a8 as y,a as S,A as b}from"./StackedColumnChart-MV-jZEfH.js";import"./index-CGxZd2Ms.js";import"./preload-helper-C1FmrZbK.js";function F(){const o=s.useId(),[t,i]=s.useState("Avery Morgan"),[l,f]=s.useState(!0),[u,n]=s.useState("");return e.jsxs(v,{className:"gl-space-y-5 gl-max-w-md",onSubmit:a=>{a.preventDefault();const m=t.trim();m&&(i(m),n(`Preferences saved for ${m}. Email reminders are ${l?"on":"off"}.`))},children:[e.jsx(g,{label:"Display name",labelFor:o,children:e.jsx(x,{id:o,value:t,autoComplete:"name",required:!0,onInput:a=>{i(String(a)),n("")}})}),e.jsx(y,{label:"Email reminders",help:"Get an email the day before an appointment.",value:l,onChange:a=>{f(a),n("")}}),e.jsx(S,{type:"submit",variant:"confirm",disabled:!t.trim(),children:"Save preferences"}),u&&e.jsx(b,{variant:"success",dismissible:!1,children:u})]})}const E=`import { useId, useState } from 'react';
import { Alert, Button, Form, FormGroup, FormInput, Toggle } from '@/index';

export function AccountPreferencesExample() {
  const nameId = useId();
  const [displayName, setDisplayName] = useState('Avery Morgan');
  const [emailReminders, setEmailReminders] = useState(true);
  const [savedMessage, setSavedMessage] = useState('');

  return (
    <Form
      className="gl-space-y-5 gl-max-w-md"
      onSubmit={(event) => {
        event.preventDefault();
        const name = displayName.trim();
        if (!name) return;
        setDisplayName(name);
        setSavedMessage(
          \`Preferences saved for \${name}. Email reminders are \${emailReminders ? 'on' : 'off'}.\`
        );
      }}
    >
      <FormGroup label="Display name" labelFor={nameId}>
        <FormInput
          id={nameId}
          value={displayName}
          autoComplete="name"
          required
          onInput={(value) => {
            setDisplayName(String(value));
            setSavedMessage('');
          }}
        />
      </FormGroup>
      <Toggle
        label="Email reminders"
        help="Get an email the day before an appointment."
        value={emailReminders}
        onChange={(value) => {
          setEmailReminders(value);
          setSavedMessage('');
        }}
      />
      <Button type="submit" variant="confirm" disabled={!displayName.trim()}>
        Save preferences
      </Button>
      {savedMessage && (
        <Alert variant="success" dismissible={false}>
          {savedMessage}
        </Alert>
      )}
    </Form>
  );
}
`,D={title:"Usage Examples/Account Preferences",component:F,tags:["autodocs"],parameters:{docs:{source:{code:E.replace("'@/index'","'griffinui'")}}}},r={},j=["Default"];var d,c,p;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};export{r as Default,j as __namedExportsOrder,D as default};

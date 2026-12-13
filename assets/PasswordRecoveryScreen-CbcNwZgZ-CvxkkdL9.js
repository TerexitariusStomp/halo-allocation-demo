import{d3 as a,d9 as E,da as T,d1 as _,d6 as e,eK as I,eL as O,e8 as U,d7 as p,ei as W}from"./index-C9Gu4EkB.js";import{F as N}from"./ShieldCheckIcon-B4Ur25mz.js";import{n as V}from"./ModalHeader-BJM3m1AA-DqLf6u58.js";import{l as F}from"./Layouts-CaU-iybi-C8hpjmAQ.js";import{g as H,h as z,y as B,w as D,k as K}from"./shared-DHCXBpBN-tzKK00JJ.js";import{w as t}from"./Screen-DxJmUkvO-C3VDlGQ3.js";import"./index-CWARkn2w-CRM7UNh1.js";const re={component:()=>{let[o,y]=a.useState(!0),{authenticated:m,user:j}=E(),{walletProxy:i,closePrivyModal:v,createAnalyticsEvent:x,client:b}=T(),{navigate:k,data:A,onUserCloseViaDialogOrKeybindRef:C}=_(),[n,S]=a.useState(void 0),[f,d]=a.useState(""),[c,w]=a.useState(!1),{entropyId:u,entropyIdVerifier:P,onCompleteNavigateTo:g,onSuccess:h,onFailure:R}=A.recoverWallet,l=(r="User exited before their wallet could be recovered")=>{v({shouldCallAuthOnSuccess:!1}),R(typeof r=="string"?new U(r):r)};return C.current=l,a.useEffect((()=>{if(!m)return l("User must be authenticated and have a Privy wallet before it can be recovered")}),[m]),e.jsxs(t,{children:[e.jsx(t.Header,{icon:N,title:"Enter your password",subtitle:"Please provision your account on this new device. To continue, enter your recovery password.",showClose:!0,onClose:l}),e.jsx(t.Body,{children:e.jsx(L,{children:e.jsxs("div",{children:[e.jsxs(H,{children:[e.jsx(z,{type:o?"password":"text",onChange:r=>(s=>{s&&S(s)})(r.target.value),disabled:c,style:{paddingRight:"2.3rem"}}),e.jsx(B,{style:{right:"0.75rem"},children:o?e.jsx(D,{onClick:()=>y(!1)}):e.jsx(K,{onClick:()=>y(!0)})})]}),!!f&&e.jsx(M,{children:f})]})})}),e.jsxs(t.Footer,{children:[e.jsx(t.HelpText,{children:e.jsxs(F,{children:[e.jsx("h4",{children:"Why is this necessary?"}),e.jsx("p",{children:"You previously set a password for this wallet. This helps ensure only you can access it"})]})}),e.jsx(t.Actions,{children:e.jsx(Y,{loading:c||!i,disabled:!n,onClick:async()=>{w(!0);let r=await b.getAccessToken(),s=I(j,u);if(!r||!s||n===null)return l("User must be authenticated and have a Privy wallet before it can be recovered");try{x({eventName:"embedded_wallet_recovery_started",payload:{walletAddress:s.address}}),await(i==null?void 0:i.recover({accessToken:r,entropyId:u,entropyIdVerifier:P,recoveryPassword:n})),d(""),g?k(g):v({shouldCallAuthOnSuccess:!1}),h==null||h(s),x({eventName:"embedded_wallet_recovery_completed",payload:{walletAddress:s.address}})}catch($){O($)?d("Invalid recovery password, please try again."):d("An error has occurred, please try again.")}finally{w(!1)}},$hideAnimations:!u&&c,children:"Recover your account"})}),e.jsx(t.Watermark,{})]})]})}};let L=p.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,M=p.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`,Y=p(V)`
  ${({$hideAnimations:o})=>o&&W`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;export{re as PasswordRecoveryScreen,re as default};

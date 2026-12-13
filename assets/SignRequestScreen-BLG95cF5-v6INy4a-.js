import{d9 as M,da as U,d1 as I,d3 as r,e9 as z,dG as E,eZ as _,e_ as b,d6 as a,dy as $,dX as k,fI as q,d7 as u,ci as F,cf as P,fJ as J}from"./index-DVNvAZJI.js";import{h as V}from"./CopyToClipboard-i_OQSBJr-D9DCGSJk.js";import{d as G}from"./Layouts-CaU-iybi-zQIderzc.js";import{a as H,i as K}from"./JsonTree-BHzNC-ic-BVT0adHU.js";import{a as Q}from"./ScreenLayout-CtGM8O7S-DCUc6QKB.js";import{c as W}from"./createLucideIcon-DeFTH6zd.js";import"./ModalHeader-BJM3m1AA-DO9EWeQ5.js";import"./Screen-DxJmUkvO-CWpTQ_LY.js";import"./index-CWARkn2w-BPiAbhQw.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],Z=W("square-pen",X),B=u.img`
  && {
    height: ${e=>e.size==="sm"?"65px":"140px"};
    width: ${e=>e.size==="sm"?"65px":"140px"};
    border-radius: 16px;
    margin-bottom: 12px;
  }
`;let Y=e=>{if(!F(e))return e;try{let i=P(e);return i.includes("�")?e:i}catch{return e}},O=e=>{try{let i=J.decode(e),n=new TextDecoder().decode(i);return n.includes("�")?e:n}catch{return e}},ee=e=>{let{types:i,primaryType:n,...l}=e.typedData;return a.jsxs(a.Fragment,{children:[a.jsx(ie,{data:l}),a.jsx(V,{text:(o=e.typedData,JSON.stringify(o,null,2)),itemName:"full payload to clipboard"})," "]});var o};const te=({method:e,messageData:i,copy:n,iconUrl:l,isLoading:o,success:p,walletProxyIsLoading:g,errorMessage:m,isCancellable:x,onSign:c,onCancel:y,onClose:d})=>a.jsx(Q,{title:n.title,subtitle:n.description,showClose:!0,onClose:d,icon:Z,iconVariant:"subtle",helpText:m?a.jsx(se,{children:m}):void 0,primaryCta:{label:n.buttonText,onClick:c,disabled:o||p||g,loading:o},secondaryCta:x?{label:"Not now",onClick:y,disabled:o||p||g}:void 0,watermark:!0,children:a.jsxs(G,{children:[l?a.jsx(B,{style:{alignSelf:"center"},size:"sm",src:l,alt:"app image"}):null,a.jsxs(ae,{children:[e==="personal_sign"&&a.jsx(T,{children:Y(i)}),e==="eth_signTypedData_v4"&&a.jsx(ee,{typedData:i}),e==="solana_signMessage"&&a.jsx(T,{children:O(i)})]})]})}),me={component:()=>{let{authenticated:e}=M(),{initializeWalletProxy:i,closePrivyModal:n}=U(),{navigate:l,data:o,onUserCloseViaDialogOrKeybindRef:p}=I(),[g,m]=r.useState(!0),[x,c]=r.useState(""),[y,d]=r.useState(),[f,w]=r.useState(null),[R,S]=r.useState(!1);r.useEffect((()=>{e||l("LandingScreen")}),[e]),r.useEffect((()=>{i(z).then((s=>{m(!1),s||(c("An error has occurred, please try again."),d(new E(new _(x,b.E32603_DEFAULT_INTERNAL_ERROR.eipCode))))}))}),[]);let{method:j,data:v,confirmAndSign:D,onSuccess:L,onFailure:N,uiOptions:t}=o.signMessage,A={title:(t==null?void 0:t.title)||"Sign message",description:(t==null?void 0:t.description)||"Signing this message will not cost you any fees.",buttonText:(t==null?void 0:t.buttonText)||"Sign and continue"},h=s=>{s?L(s):N(y||new E(new _("The user rejected the request.",b.E4001_USER_REJECTED_REQUEST.eipCode))),n({shouldCallAuthOnSuccess:!1}),setTimeout((()=>{w(null),c(""),d(void 0)}),200)};return p.current=()=>{h(f)},a.jsx(te,{method:j,messageData:v,copy:A,iconUrl:t!=null&&t.iconUrl&&typeof t.iconUrl=="string"?t.iconUrl:void 0,isLoading:R,success:f!==null,walletProxyIsLoading:g,errorMessage:x,isCancellable:t==null?void 0:t.isCancellable,onSign:async()=>{S(!0),c("");try{let s=await D();w(s),S(!1),setTimeout((()=>{h(s)}),$)}catch(s){console.error(s);let C=s instanceof k&&s.code===q.MISSING_MFA_ENROLLMENT?s.message:"An error has occurred, please try again.";c(C),d(new E(new _(C,b.E32603_DEFAULT_INTERNAL_ERROR.eipCode))),S(!1)}},onCancel:()=>h(null),onClose:()=>h(f)})}};let ae=u.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,se=u.p`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-error-dark);
    font-size: 14px;
    line-height: 22px;
  }
`,ie=u(H)`
  margin-top: 0;
`,T=u(K)`
  margin-top: 0;
`;export{me as SignRequestScreen,te as SignRequestView,me as default};

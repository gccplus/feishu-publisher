var De=Object.defineProperty;var Yi=Object.getOwnPropertyDescriptor;var Xi=Object.getOwnPropertyNames;var Ji=Object.prototype.hasOwnProperty;var er=(t,n)=>{for(var e in n)De(t,e,{get:n[e],enumerable:!0})},Ki=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Xi(n))!Ji.call(t,o)&&o!==e&&De(t,o,{get:()=>n[o],enumerable:!(r=Yi(n,o))||r.enumerable});return t};var to=t=>Ki(De({},"__esModule",{value:!0}),t);var _s={};er(_s,{default:()=>Pe});module.exports=to(_s);var R=require("obsidian");function nr(t,n,e,r){let o=Object.entries(e.headers??{}).find(([l])=>l.toLowerCase()==="x-tt-logid")?.[1],a=(Array.isArray(r?.error?.field_violations)?r.error.field_violations:[]).map(l=>l?.field).filter(l=>typeof l=="string"&&/^[a-zA-Z_][\w.[\]-]{0,199}$/.test(l)).slice(0,20),i={time:new Date().toISOString(),stage:t,httpStatus:e.status,code:Number.isInteger(r?.code)?r.code:null,requestId:typeof o=="string"&&/^[\w-]{1,128}$/.test(o)?o:void 0,fields:a};if(new URL(n.url).pathname.endsWith("/descendant"))try{let l=JSON.parse(n.body);if(Array.isArray(l.descendants)){let s={},f=0,c=new Set;for(let u of l.descendants){Number.isSafeInteger(u.block_type)&&(s[u.block_type]=(s[u.block_type]??0)+1);for(let h of["parent_id","revision_id","comment_ids"])Object.hasOwn(u,h)&&c.add(h);u.table?.cells&&c.add("table.cells"),u.table?.property?.merge_info&&c.add("table.property.merge_info");for(let h of Object.values(u))for(let p of h?.elements??[])typeof p.text_run?.content=="string"&&(f=Math.max(f,p.text_run.content.length))}i.blocks={roots:Array.isArray(l.children_id)?l.children_id.length:null,total:l.descendants.length,types:s,maxTextRunLength:f,readOnlyFields:[...c],imageTokens:{present:l.descendants.filter(u=>u.block_type===27&&Object.hasOwn(u.image??{},"token")).length,empty:l.descendants.filter(u=>u.block_type===27&&u.image?.token==="").length},tables:l.descendants.flatMap((u,h)=>u.block_type===31?[{index:h,rows:Number.isSafeInteger(u.table?.property?.row_size)?u.table.property.row_size:null,columns:Number.isSafeInteger(u.table?.property?.column_size)?u.table.property.column_size:null,children:Array.isArray(u.children)?u.children.length:null,widths:Array.isArray(u.table?.property?.column_width)?u.table.property.column_width.slice(0,100).map(p=>Number.isSafeInteger(p)?p:null):null}]:[]).slice(0,100)}}}catch{}return i}function rr(t,n){let e=[];if(!t.includes("=="))return{source:t,highlights:e};let r=n(t),o=[];function a(l){let s=[];function f(u){if(u.type==="text"&&u.position){let h=u.position.start.offset,p=t.slice(h,u.position.end.offset);for(let d of p.matchAll(/(?<!=)==(?!=)/g)){let w=h+d.index,b=w;for(;b>0&&t[b-1]==="\\";)b--;(w-b)%2||s.push({offset:w,open:/\S/.test(t[w+2]??"")&&t[w+2]!=="=",close:/\S/.test(t[w-1]??"")&&t[w-1]!=="="})}}else u.type==="link"&&u.position&&!t.slice(u.position.start.offset,u.position.end.offset).startsWith("[")||(["image","imageReference","html"].includes(u.type)?s.push({barrier:!0}):u.children&&u.children.forEach(f))}l.children.forEach(f);let c;for(let u of s){if(u.barrier){c=void 0;continue}if(c&&u.close){let h=crypto.randomUUID(),p={start:`\u27E6fh-${h}-start\u27E7`,end:`\u27E6fh-${h}-end\u27E7`};e.push(p),o.push({offset:c.offset,token:p.start},{offset:u.offset,token:p.end}),c=void 0}else!c&&u.open&&(c=u)}}function i(l){["paragraph","heading","tableCell"].includes(l.type)?a(l):l.children?.forEach(i)}i(r);for(let{offset:l,token:s}of o.sort((f,c)=>c.offset-f.offset))t=t.slice(0,l)+s+t.slice(l+2);return{source:t,highlights:e}}var eo=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function Be(t,n=[]){if(!n.length)return t;let e=structuredClone(t),r=new Map(n.flatMap((i,l)=>[[i.start,{id:l,kind:"start"}],[i.end,{id:l,kind:"end"}]])),o=new RegExp([...r.keys()].map(eo).join("|"),"gu"),a=new Set;for(let i of e.blocks)for(let l of Object.values(i)){if(!Array.isArray(l?.elements))continue;let s=0,f=l.elements.map(d=>{let w=d.text_run?.content??"\uFFFC",b={element:d,content:w,start:s,end:s+w.length};return s=b.end,b}),c=f.map(d=>d.content).join(""),u=[],h,p=0;for(let d of c.matchAll(o)){if(a.has(d[0]))throw new Error("\u98DE\u4E66\u9AD8\u4EAE\u6807\u8BB0\u91CD\u590D\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\u3002");a.add(d[0]),u.push({start:p,end:d.index,highlighted:h!==void 0});let w=r.get(d[0]);if(w.kind==="start"){if(h!==void 0)throw new Error("\u98DE\u4E66\u9AD8\u4EAE\u8FB9\u754C\u5F02\u5E38\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\u3002");h=w.id}else{if(h!==w.id)throw new Error("\u98DE\u4E66\u9AD8\u4EAE\u8FB9\u754C\u65E0\u6CD5\u5339\u914D\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\u3002");h=void 0}p=d.index+d[0].length}if(h!==void 0)throw new Error("\u98DE\u4E66\u8F6C\u6362\u540E\u9AD8\u4EAE\u8DE8\u8D8A\u4E86\u4E0D\u652F\u6301\u7684\u5757\u8FB9\u754C\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\u3002");u.push({start:p,end:c.length,highlighted:!1}),l.elements=f.flatMap(d=>d.element.text_run?u.flatMap(w=>{let b=Math.max(d.start,w.start),k=Math.min(d.end,w.end);if(b>=k)return[];let C={...d.element.text_run,content:d.content.slice(b-d.start,k-d.start)};return w.highlighted&&(C.text_element_style={...C.text_element_style,background_color:3}),[{...d.element,text_run:C}]}):[d.element])}if(a.size!==r.size)throw new Error("\u98DE\u4E66\u8F6C\u6362\u540E\u672A\u4FDD\u7559\u5168\u90E8\u9AD8\u4EAE\u6807\u8BB0\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\uFF1B\u539F\u6B63\u6587\u5C1A\u672A\u66FF\u6362\u3002");return e}var no={summary:"abstract",tldr:"abstract",hint:"tip",important:"tip",check:"success",done:"success",help:"question",faq:"question",caution:"warning",attention:"warning",fail:"failure",missing:"failure",error:"danger",cite:"quote"},ro={note:"memo",abstract:"clipboard",info:"information_source",todo:"ballot_box_with_check",tip:"bulb",success:"white_check_mark",question:"question",warning:"warning",failure:"x",danger:"no_entry",bug:"bug",example:"pushpin",quote:"speech_balloon"},io=new Set([2,3,4,5,6,7,8,9,10,11,12,13,15,17,34]);function Re(t,n=[],e=[]){if(!n.length)return t;let r=structuredClone(t.blocks),o=new Map(r.map(h=>[h.block_id,h])),a=new Map(n.map(h=>[h.start,h])),i=new Set(n.map(h=>h.end)),l=new Set,s=new Set;function f(h){return h.block_type!==2?"":(h.text?.elements??[]).map(p=>p.text_run?.content??"").join("")}function c(h){let p=[],d=[],w;function b(k){if(!w){p.push(k);return}let C=o.get(k);if(!io.has(C.block_type)){w=void 0,e.push("Callout \u4E2D\u7684\u56FE\u7247\u3001\u8868\u683C\u3001\u4EE3\u7801\u6216\u5D4C\u5957\u5361\u7247\u6309\u539F\u987A\u5E8F\u653E\u5728\u76F8\u90BB\u4F4D\u7F6E\u3002"),p.push(k);return}if(!w.id){w.id=crypto.randomUUID();let x=no[w.kind]??w.kind,E={block_id:w.id,block_type:19,callout:{emoji_id:ro[x]??"memo",background_color:1,border_color:1},children:[]};r.push(E),o.set(E.block_id,E),p.push(E.block_id)}o.get(w.id).children.push(k)}for(let k of h){let C=o.get(k);if(!C)throw new Error("Callout \u8F6C\u6362\u7F3A\u5C11\u6587\u6863\u5757\u3002");let x=f(C);if(a.has(x))s.add(k),l.add(x),d.length&&e.push("\u5D4C\u5957 Callout \u5728\u98DE\u4E66\u4E2D\u6309\u987A\u5E8F\u5C55\u5F00\u4E3A\u72EC\u7ACB\u5361\u7247\u3002"),d.push({...a.get(x)}),w=d.at(-1);else if(i.has(x)){if(s.add(k),d.at(-1)?.end!==x)throw new Error("Callout \u8F6C\u6362\u540E\u7684\u8FB9\u754C\u65E0\u6CD5\u5339\u914D\u3002");d.pop(),w=d.length?{...d.at(-1),id:void 0}:void 0}else C.children?.length&&(C.children=c(C.children)),b(k),!w&&d.length&&(w={...d.at(-1),id:void 0})}if(d.length)throw new Error("Callout \u8F6C\u6362\u540E\u7684\u7ED3\u675F\u6807\u8BB0\u7F3A\u5931\u3002");return p}let u=c(t.first_level_block_ids);if(l.size!==n.length)throw new Error("\u98DE\u4E66\u8F6C\u6362\u540E\u672A\u80FD\u5B9A\u4F4D\u5168\u90E8 Callout\uFF0C\u8BF7\u68C0\u67E5\u5F15\u7528\u683C\u5F0F\u3002");return{first_level_block_ids:u,blocks:r.filter(h=>!s.has(h.block_id))}}var oo="blk_631fefbbae02400430b8f9f4";function Oe(t,n){let{first_level_block_ids:e,blocks:r}=t??{};if(!Array.isArray(e)||!e.length||!Array.isArray(r))throw new Error("\u98DE\u4E66\u672A\u8FD4\u56DE\u53EF\u5199\u5165\u7684\u6587\u6863\u5757\u3002");let o=new Map(r.map(h=>[h.block_id,h])),a=new Set,i=[],l=[],s={children_id:[],descendants:[]};for(let h of e){let p=[],d=[h];for(;d.length;){let w=d.pop(),b=o.get(w);if(!w||!b||a.has(w))throw new Error("\u98DE\u4E66\u8FD4\u56DE\u4E86\u65E0\u6548\u7684\u6587\u6863\u5757\u7ED3\u6784\u3002");a.add(w);let{parent_id:k,revision_id:C,...x}=b;if(x.table){let{cells:E,...A}=x.table;if(A.property){let{merge_info:S,...L}=A.property;A.property=L}x.table=A}if(x.block_type===27&&(i.push({id:w,token:x.image?.token}),x.image={}),x.block_type===32&&!x.children?.length){let E=crypto.randomUUID();x.children=[E],o.set(E,{block_id:E,block_type:2,text:{elements:[]}})}if(p.push(x),p.length>1e3)throw new Error("\u5355\u4E2A\u8868\u683C\u6216\u5D4C\u5957\u7ED3\u6784\u8D85\u8FC7\u98DE\u4E66\u7684\u5199\u5165\u4E0A\u9650\uFF0C\u8BF7\u62C6\u5C0F\u540E\u518D\u53D1\u5E03\u3002");for(let E of(x.children??[]).slice().reverse())d.push(E)}s.descendants.length+p.length>1e3&&(l.push(s),s={children_id:[],descendants:[]}),s.children_id.push(h),s.descendants.push(...p)}if(l.push(s),i.length!==n.length)throw new Error("\u98DE\u4E66\u8F6C\u6362\u540E\u7684\u56FE\u7247\u6570\u91CF\u4E0E\u539F\u7B14\u8BB0\u4E0D\u540C\uFF08\u542B Mermaid \u5360\u4F4D\uFF09\u3002\u8BF7\u5C1D\u8BD5\u5C06\u56FE\u7247\u5355\u72EC\u653E\u5728\u4E00\u884C\u3002");let f=new Map(n.map(h=>[h.placeholder,h])),c=i.some(({token:h})=>/^https?:\/\//i.test(h??"")),u=new Map(i.map(({id:h,token:p},d)=>[h,c?f.get(p):n[d]]));if(new Set(u.values()).size!==n.length||[...u.values()].some(h=>!h))throw new Error("\u98DE\u4E66\u8FD4\u56DE\u7684\u56FE\u7247\u6216 Mermaid \u4F4D\u7F6E\u65E0\u6CD5\u4E0E\u539F\u7B14\u8BB0\u5339\u914D\u3002");for(let h of l)for(let[p,d]of h.descendants.entries()){let w=u.get(d.block_id);w?.mermaid!==void 0&&(h.descendants[p]={block_id:d.block_id,block_type:40,add_ons:{component_type_id:oo,record:JSON.stringify({data:w.mermaid,theme:"default",view:"chart"})}},u.delete(d.block_id))}return{batches:l,assetByBlock:u}}var ir="https://open.feishu.cn/open-apis",ao="https://accounts.feishu.cn/oauth/v3/token";function Xt(t,n){if(typeof t!="string"||!/^[\w-]+$/.test(t))throw new Error(`\u98DE\u4E66\u672A\u8FD4\u56DE\u6709\u6548\u7684${n}\u3002`);return t}function ar(t){let n=t.trim(),e;try{e=new URL(n.includes("://")?n:"https://"+n)}catch{throw new Error("\u8BF7\u586B\u5199\u98DE\u4E66\u5DE5\u4F5C\u533A\u57DF\u540D\u6216\u8BE5\u5DE5\u4F5C\u533A\u5185\u4EFB\u610F\u6587\u6863\u94FE\u63A5\u3002")}if(e.protocol!=="https:"||!/(?:^|\.)feishu\.cn$/.test(e.hostname)||e.username||e.password||e.port)throw new Error("\u8BF7\u586B\u5199 HTTPS \u98DE\u4E66\u5DE5\u4F5C\u533A\u57DF\u540D\u6216\u6587\u6863\u94FE\u63A5\uFF08feishu.cn\uFF09\u3002");return e.origin}function Ot(t,n){let e;try{e=new URL(t)}catch{throw new Error("feishu_url \u987B\u4E3A\u5DF2\u914D\u7F6E\u5DE5\u4F5C\u533A\u5185\u7684\u98DE\u4E66\u6587\u6863\u94FE\u63A5\u3002")}let r=/^\/docx\/([\w-]+)\/?$/.exec(e.pathname);if(!r||e.origin!==n||e.username||e.password)throw new Error("feishu_url \u987B\u4E3A\u5DF2\u914D\u7F6E\u5DE5\u4F5C\u533A\u5185\u7684\u98DE\u4E66\u6587\u6863\u94FE\u63A5\u3002");return{id:r[1],url:`${n}/docx/${r[1]}`}}function or(t){let n=t?.document_revision_id;if(!Number.isSafeInteger(n)||n<0)throw new Error("\u98DE\u4E66\u672A\u8FD4\u56DE\u6709\u6548\u7684\u6587\u6863\u7248\u672C\uFF0C\u5DF2\u505C\u6B62\u66F4\u65B0\uFF0C\u8BF7\u68C0\u67E5\u539F\u6587\u6863\u3002");return n}function lr(t){if(/^ou_[\w-]+$/.test(t))return{member_type:"openid",member_id:t};if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return{member_type:"email",member_id:t};throw new Error("\u8BF7\u5728 Feishu Publisher \u8BBE\u7F6E\u4E2D\u586B\u5199\u98DE\u4E66\u4F01\u4E1A\u90AE\u7BB1\u6216\u5F53\u524D\u5E94\u7528\u7684 Open ID\u3002")}var wt=class extends Error{constructor(n,e,r){super(n,{cause:r}),this.url=e}},ce=class{constructor(n,{appId:e,appSecret:r,diagnostic:o=()=>{}}){this.request=n,this.appId=e,this.appSecret=r,this.diagnostic=o}async send(n,e,r,o,a="application/json; charset=utf-8"){let i;try{i=await this.request({url:e,method:r,contentType:a,body:o,throw:!1,headers:this.token?{Authorization:`Bearer ${this.token}`}:{}})}catch{throw new Error(`${n}\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u3002`)}let l;try{l=i.json}catch{throw new Error(`${n}\u5931\u8D25\uFF0C\u98DE\u4E66\u8FD4\u56DE\u4E86\u65E0\u6CD5\u8BFB\u53D6\u7684\u54CD\u5E94\uFF08HTTP ${i.status}\uFF09\u3002`)}if(i.status>=300||l?.code!==0){let s=Object.entries(i.headers??{}).find(([w])=>w.toLowerCase()==="x-tt-logid")?.[1],f=Number.isInteger(l?.code)?`\uFF0C\u98DE\u4E66\u9519\u8BEF\u7801 ${l.code}`:"",c=s&&/^[\w-]+$/.test(s)?`\uFF0C\u8BF7\u6C42 ID ${s}`:"",u=nr(n,{url:e,body:o},i,l);try{await this.diagnostic(u)}catch{}let h=l?.code===1770001?"\u98DE\u4E66\u8FD4\u56DE\u8BF7\u6C42\u53C2\u6570\u65E0\u6548\u3002":"\u8BF7\u6838\u5BF9\u5BF9\u5E94\u7684\u98DE\u4E66\u5E94\u7528\u6743\u9650\u53CA\u53D1\u5E03\u72B6\u6001\u3002",p=u.fields.length?`\u53C2\u6570\u5B57\u6BB5\uFF1A${u.fields.join("\u3001")}\u3002`:"",d=new Error(`${n}\u5931\u8D25\uFF08HTTP ${i.status}${f}${c}\uFF09\u3002${h}${p}\u53EF\u5728\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u590D\u5236\u8BCA\u65AD\u65E5\u5FD7\u3002`);throw d.definiteFailure=i.status<500&&Number.isInteger(l?.code)&&l.code!==0,d}return l}async authenticate(){let n=new URLSearchParams({grant_type:"client_credentials",client_id:this.appId,client_secret:this.appSecret}),r=(await this.send("\u83B7\u53D6\u98DE\u4E66\u8BBF\u95EE\u51ED\u8BC1",ao,"POST",n.toString(),"application/x-www-form-urlencoded")).access_token;if(typeof r!="string"||!/^[A-Za-z0-9._~+/-]+=*$/.test(r)||/\s/.test(r))throw new Error("\u98DE\u4E66\u672A\u8FD4\u56DE\u6709\u6548\u7684\u8BBF\u95EE\u51ED\u8BC1\u3002");this.token=r}async waitForEdit(){let n=(this.lastEditAt??0)+360-Date.now();n>0&&await new Promise(e=>setTimeout(e,n)),this.lastEditAt=Date.now()}async json(n,e,r,o){return r!=="GET"&&/\/docx\/v1\/documents\/[^/]+\/blocks\//.test(e)&&await this.waitForEdit(),(await this.send(n,ir+e,r,JSON.stringify(o))).data}convert(n){return this.json("\u8F6C\u6362 Markdown","/docx/v1/documents/blocks/convert","POST",{content_type:"markdown",content:n})}async enablePublicReading(n,e){let r;try{r=new URL(n)}catch{throw new Error("\u8BF7\u5728\u7B14\u8BB0\u7684 feishu_url \u5C5E\u6027\u4E2D\u586B\u5199\u98DE\u4E66\u6587\u6863\u94FE\u63A5\u3002")}let o=/^\/docx\/([\w-]+)\/?$/.exec(r.pathname);if(!o||r.origin!==e||r.username||r.password)throw new Error("feishu_url \u5FC5\u987B\u662F\u5DF2\u914D\u7F6E\u5DE5\u4F5C\u533A\u5185\u7684\u98DE\u4E66\u6587\u6863\u94FE\u63A5\u3002");this.token||await this.authenticate();let a=await this.json("\u5F00\u542F\u4E92\u8054\u7F51\u53EA\u8BFB\u5206\u4EAB",`/drive/v1/permissions/${o[1]}/public?type=docx`,"PATCH",{external_access:!0,link_share_entity:"anyone_readable"});if(a?.permission_public?.link_share_entity!=="anyone_readable"||a.permission_public.external_access===!1)throw new Error("\u98DE\u4E66\u672A\u786E\u8BA4\u4E92\u8054\u7F51\u53EA\u8BFB\u6743\u9650\u3002\u8BF7\u5728\u6587\u6863\u7684\u5206\u4EAB\u9762\u677F\u68C0\u67E5\uFF0C\u6216\u7528\u65E0\u75D5\u7A97\u53E3\u9A8C\u8BC1\u3002");return`${e}/docx/${o[1]}`}async uploadImage(n,e,r,o=-1){let a=new FormData;a.append("file_name",n.name),a.append("parent_type","docx_image"),a.append("parent_node",r),a.append("size",String(n.data.byteLength)),a.append("file",new Blob([n.data],{type:n.mime}),n.name);let i=new Response(a),l=await i.arrayBuffer(),s=(this.lastUploadAt??0)+220-Date.now();s>0&&await new Promise(u=>setTimeout(u,s)),this.lastUploadAt=Date.now();let f=await this.send("\u4E0A\u4F20\u672C\u5730\u56FE\u7247",ir+"/drive/v1/medias/upload_all","POST",l,i.headers.get("content-type")),c=Xt(f.data?.file_token,"\u56FE\u7247\u7D20\u6750 ID");return this.json("\u5199\u5165\u56FE\u7247\u5757",`${e}/blocks/${r}?document_revision_id=${o}`,"PATCH",{replace_image:{token:c,align:2}})}async listVersions(n,e){let{id:r}=Ot(n,e);this.token||await this.authenticate();let o=[],a=new Set,i;do{let l=new URLSearchParams({obj_type:"docx",page_size:"100",...i?{page_token:i}:{}}),s=await this.json("\u8BFB\u53D6\u98DE\u4E66\u547D\u540D\u7248\u672C",`/drive/v1/files/${r}/versions?${l}`,"GET");if(!s||s.items!=null&&!Array.isArray(s.items))throw new Error("\u98DE\u4E66\u672A\u8FD4\u56DE\u6709\u6548\u7684\u7248\u672C\u5217\u8868\uFF0C\u8BF7\u68C0\u67E5\u7248\u672C\u7BA1\u7406\u6743\u9650\u3002");if(o.push(...s.items??[]),i=s.has_more?s.page_token:null,s.has_more&&(!i||a.has(i)))throw new Error("\u98DE\u4E66\u7248\u672C\u5217\u8868\u5206\u9875\u5F02\u5E38\uFF0C\u5DF2\u505C\u6B62\u53D1\u5E03\u3002");i&&a.add(i)}while(i);return o}async versionDelay(){await new Promise(n=>setTimeout(n,1e3))}async ensureNamedVersion(n,e,r,o){let{id:a,url:i}=Ot(n,e),l=h=>String(h.status)==="0"&&h.name===r&&typeof h.version=="string"&&h.version.length>0,s=await this.listVersions(i,e),f=s.find(h=>l(h)&&(!o?.id||h.version===o.id));if(f)return{created:!1,version:f.version};let c=o?.id,u=(h,p)=>{let d=new wt(h,i,p);return d.snapshot={name:r,id:c||"",url:i},d};if(o&&!c)throw u("\u4E0A\u6B21\u7248\u672C\u4FDD\u5B58\u8BF7\u6C42\u7ED3\u679C\u4E0D\u660E\uFF0C\u76EE\u524D\u672A\u67E5\u5230\u5BF9\u5E94\u547D\u540D\u7248\u672C\u3002\u8BF7\u5148\u5728\u98DE\u4E66\u201C\u67E5\u770B\u5DF2\u5B58\u7248\u672C\u201D\u4E2D\u6838\u5BF9\uFF0C\u907F\u514D\u91CD\u590D\u521B\u5EFA\u7248\u672C\u3002");if(!c){let h;try{h=await this.json("\u4FDD\u5B58\u98DE\u4E66\u547D\u540D\u7248\u672C",`/drive/v1/files/${a}/versions`,"POST",{name:r,obj_type:"docx"})}catch(p){throw p.definiteFailure?new wt("\u6B63\u6587\u5DF2\u53D1\u5E03\uFF0C\u4F46\u98DE\u4E66\u62D2\u7EDD\u4FDD\u5B58\u547D\u540D\u7248\u672C\u3002"+p.message,i,p):u("\u6B63\u6587\u5DF2\u53D1\u5E03\uFF0C\u4F46\u98DE\u4E66\u547D\u540D\u7248\u672C\u4FDD\u5B58\u672A\u786E\u8BA4\u3002"+p.message,p)}if(c=h?.version,typeof c!="string"||!c)throw u("\u98DE\u4E66\u5DF2\u63A5\u6536\u7248\u672C\u4FDD\u5B58\u8BF7\u6C42\uFF0C\u4F46\u672A\u8FD4\u56DE\u53EF\u6838\u5BF9\u7684\u7248\u672C\u6807\u8BC6\uFF0C\u8BF7\u5148\u5728\u98DE\u4E66\u68C0\u67E5\u3002")}for(let h=0;h<8;h++){try{s=await this.listVersions(i,e)}catch(d){throw u("\u7248\u672C\u4FDD\u5B58\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF0C\u4F46\u67E5\u8BE2\u72B6\u6001\u5931\u8D25\u3002"+d.message,d)}if(s.find(d=>l(d)&&d.version===c))return{created:!o,version:c};h<7&&await this.versionDelay()}throw u("\u98DE\u4E66\u7248\u672C\u4FDD\u5B58\u4ECD\u672A\u786E\u8BA4\u3002\u63D2\u4EF6\u5DF2\u8BB0\u5F55\u5F85\u5B8C\u6210\u7684\u7248\u672C\u6807\u8BC6\uFF1B\u518D\u6B21\u53D1\u5E03\u4F1A\u5148\u67E5\u8BE2\u8BE5\u8BF7\u6C42\uFF0C\u4E0D\u4F1A\u91CD\u590D\u63D0\u4EA4\u3002")}async writePlan(n,e,r,o){let a=`/docx/v1/documents/${n}`,i=[];for(let l of e){let s=await this.json("\u5199\u5165\u6587\u6863\u5757",`${a}/blocks/${n}/descendant?document_revision_id=${o}&client_token=${crypto.randomUUID()}`,"POST",{...l,index:-1});o=or(s);let f=new Map((s.block_id_relations??[]).map(({temporary_block_id:c,block_id:u})=>[c,u]));for(let c of l.children_id)i.push(Xt(f.get(c),"\u65B0\u589E\u6587\u6863\u5757 ID"));for(let c of l.descendants){let u=r.get(c.block_id);if(!u)continue;let h=await this.uploadImage(u,a,Xt(f.get(c.block_id),"\u56FE\u7247\u5757 ID"),o);o=or(h)}}return{revision:o,roots:i}}async update({url:n,title:e,markdown:r,assets:o,origin:a,collaborator:i,callouts:l=[],highlights:s=[],warnings:f=[]}){let{id:c,url:u}=Ot(n,a);await this.authenticate();let{batches:h,assetByBlock:p}=Oe(Be(Re(await this.convert(r),l,f),s),o),d=`/docx/v1/documents/${c}`,w=await this.json("\u8BFB\u53D6\u539F\u6587\u6863\u7248\u672C",d,"GET"),b=w?.document?.revision_id;if(!Number.isSafeInteger(b)||b<0)throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u98DE\u4E66\u539F\u6587\u6863\u7248\u672C\uFF0C\u672A\u66F4\u65B0\u6B63\u6587\u3002");let k=await this.json("\u8BFB\u53D6\u539F\u6587\u6863\u6B63\u6587",`${d}/blocks/${c}?document_revision_id=${b}`,"GET");if(!k?.block||typeof k.block!="object")throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u539F\u6587\u6863\u6B63\u6587\uFF0C\u672A\u6267\u884C\u66F4\u65B0\u3002");let C=k.block.children??[];if(!Array.isArray(C)||C.some(x=>typeof x!="string"))throw new Error("\u539F\u6587\u6863\u5757\u7ED3\u6784\u5F02\u5E38\uFF0C\u672A\u66F4\u65B0\u6B63\u6587\u3002");w.document.title!==e&&f.push("\u672C\u6B21\u4FDD\u7559\u98DE\u4E66\u539F\u6587\u6863\u6807\u9898\uFF0C\u4E3B\u94FE\u63A5\u4FDD\u6301\u4E0D\u53D8\u3002");try{let x=await this.writePlan(c,h,p,b);if((await this.json("\u6821\u9A8C\u66F4\u65B0\u540E\u7684\u6587\u6863\u7248\u672C",d,"GET"))?.document?.revision_id!==x.revision)throw new Error("\u53D1\u5E03\u8FC7\u7A0B\u4E2D\u539F\u6587\u6863\u7248\u672C\u53D1\u751F\u53D8\u5316\uFF0C\u672A\u5220\u9664\u65E7\u6B63\u6587\u3002");let A=await this.json("\u6821\u9A8C\u66F4\u65B0\u540E\u7684\u6B63\u6587",`${d}/blocks/${c}?document_revision_id=${x.revision}`,"GET"),S=[...C,...x.roots];if(!Array.isArray(A?.block?.children)||A.block.children.length!==S.length||A.block.children.some((L,M)=>L!==S[M]))throw new Error("\u53D1\u5E03\u8FC7\u7A0B\u4E2D\u539F\u6587\u6863\u53D1\u751F\u53D8\u5316\uFF0C\u672A\u5220\u9664\u65E7\u6B63\u6587\uFF0C\u8BF7\u6253\u5F00\u539F\u94FE\u63A5\u68C0\u67E5\u540E\u91CD\u8BD5\u3002");C.length&&await this.json("\u66FF\u6362\u65E7\u6B63\u6587",`${d}/blocks/${c}/children/batch_delete?document_revision_id=${x.revision}&client_token=${crypto.randomUUID()}`,"DELETE",{start_index:0,end_index:C.length})}catch(x){throw new wt("\u539F\u6587\u6863\u66F4\u65B0\u672A\u5B8C\u6210\uFF0C\u53EF\u80FD\u4FDD\u7559\u65E7\u6B63\u6587\u548C\u90E8\u5206\u65B0\u5185\u5BB9\u3002"+x.message,u,x)}if(i)try{await this.json("\u6388\u4E88\u98DE\u4E66\u8D26\u53F7\u53EF\u7BA1\u7406\u6743\u9650",`/drive/v1/permissions/${c}/members?type=docx`,"POST",{...i,perm:"full_access"})}catch(x){throw new wt("\u539F\u6587\u6863\u6B63\u6587\u5DF2\u66F4\u65B0\uFF0C\u4F46\u534F\u4F5C\u8005\u53EF\u7BA1\u7406\u6743\u9650\u672A\u786E\u8BA4\u3002"+x.message,u,x)}return u}async publish({title:n,markdown:e,assets:r,origin:o,collaborator:a,callouts:i=[],highlights:l=[],warnings:s=[]}){await this.authenticate();let{batches:f,assetByBlock:c}=Oe(Be(Re(await this.convert(e),i,s),l),r),u=await this.json("\u521B\u5EFA\u6587\u6863","/docx/v1/documents","POST",{title:n}),h=Xt(u?.document?.document_id,"\u6587\u6863 ID"),p=`/docx/v1/documents/${h}`,d=`${o}/docx/${h}`;try{for(let w of f){let b=await this.json("\u5199\u5165\u6587\u6863\u5757",`${p}/blocks/${h}/descendant?document_revision_id=-1`,"POST",{...w,index:-1}),k=new Map((b?.block_id_relations??[]).map(({temporary_block_id:C,block_id:x})=>[C,x]));for(let C of w.descendants){let x=c.get(C.block_id);if(!x)continue;let E=Xt(k.get(C.block_id),"\u56FE\u7247\u5757 ID");await this.uploadImage(x,p,E)}}}catch(w){throw new wt("\u98DE\u4E66\u5DF2\u521B\u5EFA\u6587\u6863\uFF0C\u4F46\u5185\u5BB9\u53EF\u80FD\u4E0D\u5B8C\u6574\u3002"+w.message,d,w)}try{await this.json("\u6388\u4E88\u98DE\u4E66\u8D26\u53F7\u53EF\u7BA1\u7406\u6743\u9650",`/drive/v1/permissions/${h}/members?type=docx`,"POST",{...a,perm:"full_access"})}catch(w){throw new wt("\u6587\u6863\u5185\u5BB9\u5DF2\u5199\u5165\uFF0C\u8D26\u53F7\u6388\u6743\u5931\u8D25\uFF0C\u94FE\u63A5\u53EF\u80FD\u6682\u65F6\u65E0\u6CD5\u6253\u5F00\u3002"+w.message,d,w)}return d}};function lo(t){if(typeof t=="string"&&[...t.trim()].length>1024)throw new Error("version \u5C5E\u6027\u4E0D\u80FD\u8D85\u8FC7 1024 \u4E2A\u5B57\u7B26\u3002");if(t==null||t==="")return"1.0";if(typeof t=="number"&&Number.isFinite(t))return String(t);if(typeof t=="string"&&t.trim())return t.trim();throw new Error('\u7B14\u8BB0 version \u5C5E\u6027\u987B\u4E3A\u6587\u672C\u6216\u6570\u5B57\uFF0C\u4F8B\u5982 version: "1.0"\u3002')}function sr(t,n,e=!1){let r=lo(t.version),o=typeof t.feishu_url=="string"?t.feishu_url.trim():"";if(t.feishu_url!=null&&typeof t.feishu_url!="string")throw new Error("feishu_url \u987B\u4E3A\u98DE\u4E66\u6587\u6863\u94FE\u63A5\u6587\u672C\u3002");let a;return!e&&o?a=Ot(o,n).url:!e&&typeof t.feishu_pending_url=="string"&&(a=Ot(t.feishu_pending_url,n).url),{action:a?"update":"create",url:a,version:r,initialUrl:o}}function je(t,n,e,r=!0){if((typeof t.feishu_url=="string"?t.feishu_url.trim():"")!==n.initialUrl)throw new Error("\u53D1\u5E03\u671F\u95F4 feishu_url \u88AB\u4FEE\u6539\uFF0C\u672A\u8986\u76D6\u7B14\u8BB0\u5C5E\u6027\uFF0C\u8BF7\u4ECE\u53D1\u5E03\u7ED3\u679C\u624B\u52A8\u4FDD\u5B58\u94FE\u63A5\u3002");(t.version==null||t.version==="")&&(t.version=n.version),r?(t.feishu_url=e,delete t.feishu_published_version,delete t.feishu_pending_url,delete t.feishu_pending_version,delete t.feishu_pending_snapshot):(t.feishu_pending_url=e,t.feishu_pending_version=n.version)}var so={};function dt(t,n){let e=n||so,r=typeof e.includeImageAlt=="boolean"?e.includeImageAlt:!0,o=typeof e.includeHtml=="boolean"?e.includeHtml:!0;return cr(t,r,o)}function cr(t,n,e){if(uo(t)){if("value"in t)return t.type==="html"&&!e?"":t.value;if(n&&"alt"in t&&t.alt)return t.alt;if("children"in t)return ur(t.children,n,e)}return Array.isArray(t)?ur(t,n,e):""}function ur(t,n,e){let r=[],o=-1;for(;++o<t.length;)r[o]=cr(t[o],n,e);return r.join("")}function uo(t){return!!(t&&typeof t=="object")}var fr=document.createElement("i");function jt(t){let n="&"+t+";";fr.innerHTML=n;let e=fr.textContent;return e.charCodeAt(e.length-1)===59&&t!=="semi"||e===n?!1:e}function G(t,n,e,r){let o=t.length,a=0,i;if(n<0?n=-n>o?0:o+n:n=n>o?o:n,e=e>0?e:0,r.length<1e4)i=Array.from(r),i.unshift(n,e),t.splice(...i);else for(e&&t.splice(n,e);a<r.length;)i=r.slice(a,a+1e4),i.unshift(n,0),t.splice(...i),a+=1e4,n+=1e4}function J(t,n){return t.length>0?(G(t,t.length,0,n),t):n}var hr={}.hasOwnProperty;function fe(t){let n={},e=-1;for(;++e<t.length;)co(n,t[e]);return n}function co(t,n){let e;for(e in n){let o=(hr.call(t,e)?t[e]:void 0)||(t[e]={}),a=n[e],i;if(a)for(i in a){hr.call(o,i)||(o[i]=[]);let l=a[i];fo(o[i],Array.isArray(l)?l:l?[l]:[])}}}function fo(t,n){let e=-1,r=[];for(;++e<n.length;)(n[e].add==="after"?t:r).push(n[e]);G(t,0,0,r)}function he(t,n){let e=Number.parseInt(t,n);return e<9||e===11||e>13&&e<32||e>126&&e<160||e>55295&&e<57344||e>64975&&e<65008||(e&65535)===65535||(e&65535)===65534||e>1114111?"\uFFFD":String.fromCodePoint(e)}function Y(t){return t.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var W=bt(/[A-Za-z]/),Q=bt(/[\dA-Za-z]/),pr=bt(/[#-'*+\--9=?A-Z^-~]/);function Tt(t){return t!==null&&(t<32||t===127)}var Jt=bt(/\d/),mr=bt(/[\dA-Fa-f]/),dr=bt(/[!-/:-@[-`{-~]/);function T(t){return t!==null&&t<-2}function j(t){return t!==null&&(t<0||t===32)}function z(t){return t===-2||t===-1||t===32}var At=bt(/\p{P}|\p{S}/u),lt=bt(/\s/);function bt(t){return n;function n(e){return e!==null&&e>-1&&t.test(String.fromCharCode(e))}}function P(t,n,e,r){let o=r?r-1:1/0,a=0;return i;function i(s){return z(s)?(t.enter(e),l(s)):n(s)}function l(s){return z(s)&&a++<o?(t.consume(s),l):(t.exit(e),n(s))}}function Ne(t,n,e,r,o,a){let i=0;return l;function l(c){return a>0&&z(c)?(t.enter(r),s(c)):f(c)}function s(c){return z(c)&&i<a?(t.consume(c),i++,s):(t.exit(r),f(c))}function f(c){return i>=o?n(c):e(c)}}var gr={tokenize:ho};function ho(t){let n=t.attempt(this.parser.constructs.contentInitial,r,o),e;return n;function r(l){if(l===null){t.consume(l);return}return t.enter("lineEnding"),t.consume(l),t.exit("lineEnding"),P(t,n,"linePrefix")}function o(l){return t.enter("paragraph"),a(l)}function a(l){let s=t.enter("chunkText",{contentType:"text",previous:e});return e&&(e.next=s),e=s,i(l)}function i(l){if(l===null){t.exit("chunkText"),t.exit("paragraph"),t.consume(l);return}return T(l)?(t.consume(l),t.exit("chunkText"),a):(t.consume(l),i)}}var gt=class{constructor(){this.index=new Map,this.map=[]}add(n,e,r){kr(this,n,e,r,!1)}addBefore(n,e,r){kr(this,n,e,r,!0)}consume(n){if(this.map.sort(function(a,i){return a[0]-i[0]}),this.map.length===0)return;let e=this.map.length,r=[];for(;e>0;)e-=1,r.push(n.slice(this.map[e][0]+this.map[e][1]),this.map[e][2]),n.length=this.map[e][0];r.push(n.slice()),n.length=0;let o=r.pop();for(;o;){for(let a of o)n.push(a);o=r.pop()}this.map.length=0,this.index.clear()}};function kr(t,n,e,r,o){if(e===0&&r.length===0)return;let a=t.index.get(n);if(a){a[1]+=e,o?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let i=[n,e,r];t.map.push(i),t.index.set(n,i)}var wr={tokenize:po},xr={tokenize:mo};function po(t){let n=this,e=[],r=0,o,a,i;return l;function l(x){if(r<e.length){let E=e[r];return n.containerState=E[1],t.attempt(E[0].continuation,s,f)(x)}return f(x)}function s(x){if(r++,n.containerState._closeFlow){n.containerState._closeFlow=void 0,o&&C();let E=n.events.length,A=E,S;for(;A--;)if(n.events[A][0]==="exit"&&n.events[A][1].type==="chunkFlow"){S=n.events[A][1].end;break}k(r);let L=E;for(;L<n.events.length;)n.events[L][1].end={...S},L++;let M=new gt;return M.add(A+1,0,n.events.slice(E)),M.add(E,L-E,[]),M.consume(n.events),f(x)}return l(x)}function f(x){if(r===e.length){if(!o)return h(x);if(o.currentConstruct&&o.currentConstruct.concrete)return d(x);n.interrupt=!!(o.currentConstruct&&!o._gfmTableDynamicInterruptHack)}return n.containerState={},t.check(xr,c,u)(x)}function c(x){return o&&C(),k(r),h(x)}function u(x){return n.parser.lazy[n.now().line]=r!==e.length,i=n.now().offset,d(x)}function h(x){return n.containerState={},t.attempt(xr,p,d)(x)}function p(x){return r++,e.push([n.currentConstruct,n.containerState]),h(x)}function d(x){if(x===null){o&&C(),k(0),t.consume(x);return}return o=o||n.parser.flow(n.now()),t.enter("chunkFlow",{_tokenizer:o,contentType:"flow",previous:a}),w(x)}function w(x){if(x===null){b(t.exit("chunkFlow"),!0),k(0),t.consume(x);return}return T(x)?(t.consume(x),b(t.exit("chunkFlow")),r=0,n.interrupt=void 0,l):(t.consume(x),w)}function b(x,E){let A=n.sliceStream(x);if(E&&A.push(null),x.previous=a,a&&(a.next=x),a=x,o.defineSkip(x.start),o.write(A),n.parser.lazy[x.start.line]){let S=o.events.length;for(;S--;)if(o.events[S][1].start.offset<i&&(!o.events[S][1].end||o.events[S][1].end.offset>i))return;let L=n.events.length,M=L,B,y;for(;M--;)if(n.events[M][0]==="exit"&&n.events[M][1].type==="chunkFlow"){if(B){y=n.events[M][1].end;break}B=!0}for(k(r),S=L;S<n.events.length;)n.events[S][1].end={...y},S++;let $=new gt;$.add(M+1,0,n.events.slice(L)),$.add(L,S-L,[]),$.consume(n.events)}}function k(x){let E=e.length;for(;E-- >x;){let A=e[E];n.containerState=A[1],A[0].exit.call(n,t)}e.length=x}function C(){o.write([null]),a=void 0,o=void 0,n.containerState._closeFlow=void 0}}function mo(t,n,e){return P(t,t.attempt(this.parser.constructs.document,n,e),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function kt(t){if(t===null||j(t)||lt(t))return 1;if(At(t))return 2}function yt(t,n,e){let r=[],o=-1;for(;++o<t.length;){let a=t[o].resolveAll;a&&!r.includes(a)&&(n=a(n,e),r.push(a))}return n}var Kt={name:"attention",resolveAll:go,tokenize:ko};function go(t,n){let e=-1,r;for(;++e<t.length;)if(t[e][0]==="enter"&&t[e][1].type==="attentionSequence"&&t[e][1]._close){let o=e;for(;o--;)if(t[o][0]==="exit"&&t[o][1].type==="attentionSequence"&&t[o][1]._open&&n.sliceSerialize(t[o][1]).charCodeAt(0)===n.sliceSerialize(t[e][1]).charCodeAt(0)){if((t[o][1]._close||t[e][1]._open)&&(t[e][1].end.offset-t[e][1].start.offset)%3&&!((t[o][1].end.offset-t[o][1].start.offset+t[e][1].end.offset-t[e][1].start.offset)%3))continue;let a=t[o][1].end.offset-t[o][1].start.offset>1&&t[e][1].end.offset-t[e][1].start.offset>1?2:1,i={...t[o][1].end},l={...t[e][1].start};br(i,-a),br(l,a);let s={type:a>1?"strongSequence":"emphasisSequence",start:i,end:{...t[o][1].end}},f={type:a>1?"strongSequence":"emphasisSequence",start:{...t[e][1].start},end:l},c={type:a>1?"strongText":"emphasisText",start:{...t[o][1].end},end:{...t[e][1].start}},u={type:a>1?"strong":"emphasis",start:{...s.start},end:{...f.end}};t[o][1].end={...s.start},t[e][1].start={...f.end},r=[],t[o][1].end.offset-t[o][1].start.offset&&(r=J(r,[["enter",t[o][1],n],["exit",t[o][1],n]])),r=J(r,[["enter",u,n],["enter",s,n],["exit",s,n],["enter",c,n]]),r=J(r,yt(n.parser.constructs.insideSpan.null,t.slice(o+1,e),n)),r=J(r,[["exit",c,n],["enter",f,n],["exit",f,n],["exit",u,n]]);let h=0;t[e][1].end.offset-t[e][1].start.offset&&(h=2,r=J(r,[["enter",t[e][1],n],["exit",t[e][1],n]])),G(t,o-1,e-o+3,r),e=o+r.length-h-2;break}}for(e=-1;++e<t.length;)t[e][1].type==="attentionSequence"&&(t[e][1].type="data");return t}function ko(t,n){let e=this.parser.constructs.attentionMarkers.null,r=this.previous,o=kt(r),a;return i;function i(s){return a=s,t.enter("attentionSequence"),l(s)}function l(s){if(s===a)return t.consume(s),l;let f=t.exit("attentionSequence"),c=kt(s),u=!c||c===2&&o||e.includes(s)&&s!==42&&s!==95,h=!o||o===2&&c||e.includes(r)&&r!==42&&r!==95;return f._open=!!(a===42?u:u&&(o||!h)),f._close=!!(a===42?h:h&&(c||!u)),n(s)}}function br(t,n){t.column+=n,t.offset+=n,t._bufferIndex+=n}var He={name:"autolink",tokenize:xo};function xo(t,n,e){let r=0;return o;function o(p){return t.enter("autolink"),t.enter("autolinkMarker"),t.consume(p),t.exit("autolinkMarker"),t.enter("autolinkProtocol"),a}function a(p){return W(p)?(t.consume(p),i):p===64?e(p):f(p)}function i(p){return p===43||p===45||p===46||Q(p)?(r=1,l(p)):f(p)}function l(p){return p===58?(t.consume(p),r=0,s):(p===43||p===45||p===46||Q(p))&&r++<32?(t.consume(p),l):(r=0,f(p))}function s(p){return p===62?(t.exit("autolinkProtocol"),t.enter("autolinkMarker"),t.consume(p),t.exit("autolinkMarker"),t.exit("autolink"),n):p===null||p===32||p===60||Tt(p)?e(p):(t.consume(p),s)}function f(p){return p===64?(t.consume(p),c):pr(p)?(t.consume(p),f):e(p)}function c(p){return Q(p)?u(p):e(p)}function u(p){return p===46?(t.consume(p),r=0,c):p===62?(t.exit("autolinkProtocol").type="autolinkEmail",t.enter("autolinkMarker"),t.consume(p),t.exit("autolinkMarker"),t.exit("autolink"),n):h(p)}function h(p){if((p===45||Q(p))&&r++<63){let d=p===45?h:u;return t.consume(p),d}return e(p)}}var st={partial:!0,tokenize:wo};function wo(t,n,e){return r;function r(a){return z(a)?P(t,o,"linePrefix")(a):o(a)}function o(a){return a===null||T(a)?n(a):e(a)}}var pe={continuation:{tokenize:yo},exit:So,name:"blockQuote",tokenize:bo};function bo(t,n,e){let r=this;return o;function o(i){if(i===62){let l=r.containerState;return l.open||(t.enter("blockQuote",{_container:!0}),l.open=!0),t.enter("blockQuotePrefix"),t.enter("blockQuoteMarker"),t.consume(i),t.exit("blockQuoteMarker"),a}return e(i)}function a(i){return z(i)?(t.enter("blockQuotePrefixWhitespace"),t.consume(i),t.exit("blockQuotePrefixWhitespace"),t.exit("blockQuotePrefix"),n):(t.exit("blockQuotePrefix"),n(i))}}function yo(t,n,e){let r=this;return o;function o(i){return z(i)?P(t,a,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(i):a(i)}function a(i){return t.attempt(pe,n,e)(i)}}function So(t){t.exit("blockQuote")}var me={name:"characterEscape",tokenize:Co};function Co(t,n,e){return r;function r(a){return t.enter("characterEscape"),t.enter("escapeMarker"),t.consume(a),t.exit("escapeMarker"),o}function o(a){return dr(a)?(t.enter("characterEscapeValue"),t.consume(a),t.exit("characterEscapeValue"),t.exit("characterEscape"),n):e(a)}}var de={name:"characterReference",tokenize:Io};function Io(t,n,e){let r=this,o=0,a,i;return l;function l(u){return t.enter("characterReference"),t.enter("characterReferenceMarker"),t.consume(u),t.exit("characterReferenceMarker"),s}function s(u){return u===35?(t.enter("characterReferenceMarkerNumeric"),t.consume(u),t.exit("characterReferenceMarkerNumeric"),f):(t.enter("characterReferenceValue"),a=31,i=Q,c(u))}function f(u){return u===88||u===120?(t.enter("characterReferenceMarkerHexadecimal"),t.consume(u),t.exit("characterReferenceMarkerHexadecimal"),t.enter("characterReferenceValue"),a=6,i=mr,c):(t.enter("characterReferenceValue"),a=7,i=Jt,c(u))}function c(u){if(u===59&&o){let h=t.exit("characterReferenceValue");return i===Q&&!jt(r.sliceSerialize(h))?e(u):(t.enter("characterReferenceMarker"),t.consume(u),t.exit("characterReferenceMarker"),t.exit("characterReference"),n)}return i(u)&&o++<a?(t.consume(u),c):e(u)}}var te={partial:!0,tokenize:Eo};function Eo(t,n,e){let r=this;return o;function o(i){return i===null?e(i):(t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),a)}function a(i){return r.parser.lazy[r.now().line]?e(i):n(i)}}var ge={concrete:!0,name:"codeFenced",tokenize:_o};function _o(t,n,e){let r=this,o={partial:!0,tokenize:A},a=0,i=0,l;return s;function s(S){return f(S)}function f(S){let L=r.events[r.events.length-1];return a=L&&L[1].type==="linePrefix"?L[2].sliceSerialize(L[1],!0).length:0,l=S,t.enter("codeFenced"),t.enter("codeFencedFence"),t.enter("codeFencedFenceSequence"),c(S)}function c(S){return S===l?(i++,t.consume(S),c):i<3?e(S):(t.exit("codeFencedFenceSequence"),z(S)?P(t,u,"whitespace")(S):u(S))}function u(S){return S===null||T(S)?(t.exit("codeFencedFence"),r.interrupt?n(S):t.check(te,w,E)(S)):(t.enter("codeFencedFenceInfo"),t.enter("chunkString",{contentType:"string"}),h(S))}function h(S){return S===null||T(S)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),u(S)):z(S)?(t.exit("chunkString"),t.exit("codeFencedFenceInfo"),P(t,p,"whitespace")(S)):S===96&&S===l?e(S):(t.consume(S),h)}function p(S){return S===null||T(S)?u(S):(t.enter("codeFencedFenceMeta"),t.enter("chunkString",{contentType:"string"}),d(S))}function d(S){return S===null||T(S)?(t.exit("chunkString"),t.exit("codeFencedFenceMeta"),u(S)):S===96&&S===l?e(S):(t.consume(S),d)}function w(S){return t.attempt(o,E,b)(S)}function b(S){return t.enter("lineEnding"),t.consume(S),t.exit("lineEnding"),k}function k(S){return a>0&&z(S)?P(t,C,"linePrefix",a+1)(S):C(S)}function C(S){return S===null||T(S)?t.check(te,w,E)(S):(t.enter("codeFlowValue"),x(S))}function x(S){return S===null||T(S)?(t.exit("codeFlowValue"),C(S)):(t.consume(S),x)}function E(S){return t.exit("codeFenced"),n(S)}function A(S,L,M){let B=0;return y;function y(O){return S.enter("lineEnding"),S.consume(O),S.exit("lineEnding"),$}function $(O){return S.enter("codeFencedFence"),z(O)?P(S,v,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(O):v(O)}function v(O){return O===l?(S.enter("codeFencedFenceSequence"),F(O)):M(O)}function F(O){return O===l?(B++,S.consume(O),F):B>=i?(S.exit("codeFencedFenceSequence"),z(O)?P(S,N,"whitespace")(O):N(O)):M(O)}function N(O){return O===null||T(O)?(S.exit("codeFencedFence"),L(O)):M(O)}}}var ee={name:"codeIndented",tokenize:Ao},To={partial:!0,tokenize:Fo};function Ao(t,n,e){return r;function r(l){return t.enter("codeIndented"),Ne(t,o,e,"linePrefix",4,4)(l)}function o(l){return l===null?i(l):T(l)?t.attempt(To,o,i)(l):(t.enter("codeFlowValue"),a(l))}function a(l){return l===null||T(l)?(t.exit("codeFlowValue"),o(l)):(t.consume(l),a)}function i(l){return t.exit("codeIndented"),n(l)}}function Fo(t,n,e){let r=this;return o;function o(i){return r.parser.lazy[r.now().line]?e(i):T(i)?(t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),o):Ne(t,n,a,"linePrefix",4,4)(i)}function a(i){return T(i)?o(i):e(i)}}var $e={name:"codeText",previous:zo,resolve:Lo,tokenize:Po};function Lo(t){let n=t.length-4,e=3,r,o;if((t[e][1].type==="lineEnding"||t[e][1].type==="space")&&(t[n][1].type==="lineEnding"||t[n][1].type==="space")){for(r=e;++r<n;)if(t[r][1].type==="codeTextData"){t[e][1].type="codeTextPadding",t[n][1].type="codeTextPadding",e+=2,n-=2;break}}for(r=e-1,n++;++r<=n;)o===void 0?r!==n&&t[r][1].type!=="lineEnding"&&(o=r):(r===n||t[r][1].type==="lineEnding")&&(t[o][1].type="codeTextData",r!==o+2&&(t[o][1].end=t[r-1][1].end,t.splice(o+2,r-o-2),n-=r-o-2,r=o+2),o=void 0);return t}function zo(t){return t!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Po(t,n,e){let r=this,o=0,a,i;return l;function l(h){return t.enter("codeText"),t.enter("codeTextSequence"),s(h)}function s(h){return h===96?(t.consume(h),o++,s):(t.exit("codeTextSequence"),f(h))}function f(h){return h===null?e(h):h===32?(t.enter("space"),t.consume(h),t.exit("space"),f):h===96?(i=t.enter("codeTextSequence"),a=0,u(h)):T(h)?(t.enter("lineEnding"),t.consume(h),t.exit("lineEnding"),f):(t.enter("codeTextData"),c(h))}function c(h){return h===null||h===32||h===96||T(h)?(t.exit("codeTextData"),f(h)):(t.consume(h),c)}function u(h){return h===96?(t.consume(h),a++,u):a===o?(t.exit("codeTextSequence"),t.exit("codeText"),n(h)):(i.type="codeTextData",c(h))}}var ke=class{constructor(n){this.left=n?[...n]:[],this.right=[]}get(n){if(n<0||n>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+n+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return n<this.left.length?this.left[n]:this.right[this.right.length-n+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(n,e){let r=e??Number.POSITIVE_INFINITY;return r<this.left.length?this.left.slice(n,r):n>this.left.length?this.right.slice(this.right.length-r+this.left.length,this.right.length-n+this.left.length).reverse():this.left.slice(n).concat(this.right.slice(this.right.length-r+this.left.length).reverse())}splice(n,e,r){let o=e||0;this.setCursor(Math.trunc(n));let a=this.right.splice(this.right.length-o,Number.POSITIVE_INFINITY);return r&&ne(this.left,r),a.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(n){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(n)}pushMany(n){this.setCursor(Number.POSITIVE_INFINITY),ne(this.left,n)}unshift(n){this.setCursor(0),this.right.push(n)}unshiftMany(n){this.setCursor(0),ne(this.right,n.reverse())}setCursor(n){if(!(n===this.left.length||n>this.left.length&&this.right.length===0||n<0&&this.left.length===0))if(n<this.left.length){let e=this.left.splice(n,Number.POSITIVE_INFINITY);ne(this.right,e.reverse())}else{let e=this.right.splice(this.left.length+this.right.length-n,Number.POSITIVE_INFINITY);ne(this.left,e.reverse())}}};function ne(t,n){let e=0;if(n.length<1e4)t.push(...n);else for(;e<n.length;)t.push(...n.slice(e,e+1e4)),e+=1e4}function xe(t){let n={},e=-1,r,o,a,i,l,s,f,c=new ke(t);for(;++e<c.length;){for(;e in n;)e=n[e];if(r=c.get(e),e&&r[1].type==="chunkFlow"&&c.get(e-1)[1].type==="listItemPrefix"&&(s=r[1]._tokenizer.events,a=0,a<s.length&&s[a][1].type==="lineEndingBlank"&&(a+=2),a<s.length&&s[a][1].type==="content"))for(;++a<s.length&&s[a][1].type!=="content";)s[a][1].type==="chunkText"&&(s[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]==="enter")r[1].contentType&&(Object.assign(n,vo(c,e)),e=n[e],f=!0);else if(r[1]._container){for(a=e,o=void 0;a--;)if(i=c.get(a),i[1].type==="lineEnding"||i[1].type==="lineEndingBlank")i[0]==="enter"&&(o&&(c.get(o)[1].type="lineEndingBlank"),i[1].type="lineEnding",o=a);else if(!(i[1].type==="linePrefix"||i[1].type==="listItemIndent"))break;o&&(r[1].end={...c.get(o)[1].start},l=c.slice(o,e),l.unshift(r),c.splice(o,e-o+1,l))}}return G(t,0,Number.POSITIVE_INFINITY,c.slice(0)),!f}function vo(t,n){let e=t.get(n)[1],r=t.get(n)[2],o=n-1,a=[],i=e._tokenizer;i||(i=r.parser[e.contentType](e.start),e._contentTypeTextTrailing&&(i._contentTypeTextTrailing=!0));let l=i.events,s=[],f={},c,u,h=-1,p=e,d=0,w=0,b=[w];for(;p;){for(;t.get(++o)[1]!==p;);a.push(o),p._tokenizer||(c=r.sliceStream(p),p.next||c.push(null),u&&i.defineSkip(p.start),p._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=!0),i.write(c),p._isInFirstContentOfListItem&&(i._gfmTasklistFirstContentOfListItem=void 0)),u=p,p=p.next}for(p=e;++h<l.length;)l[h][0]==="exit"&&l[h-1][0]==="enter"&&l[h][1].type===l[h-1][1].type&&l[h][1].start.line!==l[h][1].end.line&&(w=h+1,b.push(w),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(i.events=[],p?(p._tokenizer=void 0,p.previous=void 0):b.pop(),h=b.length;h--;){let k=l.slice(b[h],b[h+1]),C=a.pop();s.push([C,C+k.length-1]),t.splice(C,2,k)}for(s.reverse(),h=-1;++h<s.length;)f[d+s[h][0]]=d+s[h][1],d+=s[h][1]-s[h][0]-1;return f}var qe={resolve:Do,tokenize:Bo},Mo={partial:!0,tokenize:Ro};function Do(t){return xe(t),t}function Bo(t,n){let e;return r;function r(l){return t.enter("content"),e=t.enter("chunkContent",{contentType:"content"}),o(l)}function o(l){return l===null?a(l):T(l)?t.check(Mo,i,a)(l):(t.consume(l),o)}function a(l){return t.exit("chunkContent"),t.exit("content"),n(l)}function i(l){return t.consume(l),t.exit("chunkContent"),e.next=t.enter("chunkContent",{contentType:"content",previous:e}),e=e.next,o}}function Ro(t,n,e){let r=this;return o;function o(i){return t.exit("chunkContent"),t.enter("lineEnding"),t.consume(i),t.exit("lineEnding"),P(t,a,"linePrefix")}function a(i){if(i===null||T(i))return e(i);let l=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],!0).length>=4?n(i):t.interrupt(r.parser.constructs.flow,e,n)(i)}}function we(t,n,e,r,o,a,i,l,s){let f=s||Number.POSITIVE_INFINITY,c=0;return u;function u(k){return k===60?(t.enter(r),t.enter(o),t.enter(a),t.consume(k),t.exit(a),h):k===null||k===32||k===41||Tt(k)?e(k):(t.enter(r),t.enter(i),t.enter(l),t.enter("chunkString",{contentType:"string"}),w(k))}function h(k){return k===62?(t.enter(a),t.consume(k),t.exit(a),t.exit(o),t.exit(r),n):(t.enter(l),t.enter("chunkString",{contentType:"string"}),p(k))}function p(k){return k===62?(t.exit("chunkString"),t.exit(l),h(k)):k===null||k===60||T(k)?e(k):(t.consume(k),k===92?d:p)}function d(k){return k===60||k===62||k===92?(t.consume(k),p):p(k)}function w(k){return!c&&(k===null||k===41||j(k))?(t.exit("chunkString"),t.exit(l),t.exit(i),t.exit(r),n(k)):c<f&&k===40?(t.consume(k),c++,w):k===41?(t.consume(k),c--,w):k===null||k===32||k===40||Tt(k)?e(k):(t.consume(k),k===92?b:w)}function b(k){return k===40||k===41||k===92?(t.consume(k),w):w(k)}}function be(t,n,e,r,o,a){let i=this,l=0,s;return f;function f(p){return t.enter(r),t.enter(o),t.consume(p),t.exit(o),t.enter(a),c}function c(p){return l>999||p===null||p===91||p===93&&!s||p===94&&!l&&"_hiddenFootnoteSupport"in i.parser.constructs?e(p):p===93?(t.exit(a),t.enter(o),t.consume(p),t.exit(o),t.exit(r),n):T(p)?(t.enter("lineEnding"),t.consume(p),t.exit("lineEnding"),c):(t.enter("chunkString",{contentType:"string"}),u(p))}function u(p){return p===null||p===91||p===93||T(p)||l++>999?(t.exit("chunkString"),c(p)):(t.consume(p),s||(s=!z(p)),p===92?h:u)}function h(p){return p===91||p===92||p===93?(t.consume(p),l++,u):u(p)}}function ye(t,n,e,r,o,a){let i;return l;function l(h){return h===34||h===39||h===40?(t.enter(r),t.enter(o),t.consume(h),t.exit(o),i=h===40?41:h,s):e(h)}function s(h){return h===i?(t.enter(o),t.consume(h),t.exit(o),t.exit(r),n):(t.enter(a),f(h))}function f(h){return h===i?(t.exit(a),s(i)):h===null?e(h):T(h)?(t.enter("lineEnding"),t.consume(h),t.exit("lineEnding"),P(t,f,"linePrefix")):(t.enter("chunkString",{contentType:"string"}),c(h))}function c(h){return h===i||h===null||T(h)?(t.exit("chunkString"),f(h)):(t.consume(h),h===92?u:c)}function u(h){return h===i||h===92?(t.consume(h),c):c(h)}}function Ft(t,n){let e;return r;function r(o){return T(o)?(t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),e=!0,r):z(o)?P(t,r,e?"linePrefix":"lineSuffix")(o):n(o)}}var Ue={name:"definition",tokenize:jo},Oo={partial:!0,tokenize:No};function jo(t,n,e){let r=this,o;return a;function a(p){return t.enter("definition"),i(p)}function i(p){return be.call(r,t,l,e,"definitionLabel","definitionLabelMarker","definitionLabelString")(p)}function l(p){return o=Y(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),p===58?(t.enter("definitionMarker"),t.consume(p),t.exit("definitionMarker"),s):e(p)}function s(p){return j(p)?Ft(t,f)(p):f(p)}function f(p){return we(t,c,e,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(p)}function c(p){return t.attempt(Oo,u,u)(p)}function u(p){return z(p)?P(t,h,"whitespace")(p):h(p)}function h(p){return p===null||T(p)?(t.exit("definition"),r.parser.defined.push(o),n(p)):e(p)}}function No(t,n,e){return r;function r(l){return j(l)?Ft(t,o)(l):e(l)}function o(l){return ye(t,a,e,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function a(l){return z(l)?P(t,i,"whitespace")(l):i(l)}function i(l){return l===null||T(l)?n(l):e(l)}}var Ve={name:"hardBreakEscape",tokenize:Ho};function Ho(t,n,e){return r;function r(a){return t.enter("hardBreakEscape"),t.consume(a),o}function o(a){return T(a)?(t.exit("hardBreakEscape"),n(a)):e(a)}}var We={name:"headingAtx",resolve:$o,tokenize:qo};function $o(t,n){let e=t.length-2,r=3;if(t[r][1].type==="whitespace"&&(r+=2),e-2>r&&t[e][1].type==="whitespace"&&(e-=2),t[e][1].type==="atxHeadingSequence"&&(r===e-1||e-4>r&&t[e-2][1].type==="whitespace")&&(e-=r+1===e?2:4),e>r){let o={type:"atxHeadingText",start:t[r][1].start,end:t[e][1].end},a={type:"chunkText",start:t[r][1].start,end:t[e][1].end,contentType:"text"};G(t,r,e-r+1,[["enter",o,n],["enter",a,n],["exit",a,n],["exit",o,n]])}return t}function qo(t,n,e){let r=0;return o;function o(c){return t.enter("atxHeading"),a(c)}function a(c){return t.enter("atxHeadingSequence"),i(c)}function i(c){return c===35&&r++<6?(t.consume(c),i):c===null||j(c)?(t.exit("atxHeadingSequence"),l(c)):e(c)}function l(c){return c===35?(t.enter("atxHeadingSequence"),s(c)):c===null||T(c)?(t.exit("atxHeading"),n(c)):z(c)?P(t,l,"whitespace")(c):(t.enter("atxHeadingText"),f(c))}function s(c){return c===35?(t.consume(c),s):(t.exit("atxHeadingSequence"),l(c))}function f(c){return c===null||c===35||j(c)?(t.exit("atxHeadingText"),l(c)):(t.consume(c),f)}}var yr=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],Qe=["pre","script","style","textarea"];var Ge={concrete:!0,name:"htmlFlow",resolveTo:Vo,tokenize:Wo},Uo={partial:!0,tokenize:Qo};function Vo(t){let n=t.length;for(;n--&&!(t[n][0]==="enter"&&t[n][1].type==="htmlFlow"););return n>1&&t[n-2][1].type==="linePrefix"&&(t[n][1].start=t[n-2][1].start,t[n+1][1].start=t[n-2][1].start,t.splice(n-2,2)),t}function Wo(t,n,e){let r=this,o,a,i,l,s;return f;function f(g){return c(g)}function c(g){return t.enter("htmlFlow"),t.enter("htmlFlowData"),t.consume(g),u}function u(g){return g===33?(t.consume(g),h):g===47?(t.consume(g),a=!0,w):g===63?(t.consume(g),o=3,r.interrupt?n:m):W(g)?(t.consume(g),i=String.fromCharCode(g),b):e(g)}function h(g){return g===45?(t.consume(g),o=2,p):g===91?(t.consume(g),o=5,l=0,d):W(g)?(t.consume(g),o=4,r.interrupt?n:m):e(g)}function p(g){return g===45?(t.consume(g),r.interrupt?n:m):e(g)}function d(g){let K="CDATA[";return g===K.charCodeAt(l++)?(t.consume(g),l===K.length?r.interrupt?n:v:d):e(g)}function w(g){return W(g)?(t.consume(g),i=String.fromCharCode(g),b):e(g)}function b(g){if(g===null||g===47||g===62||j(g)){let K=g===47,It=i.toLowerCase();return!K&&!a&&Qe.includes(It)?(o=1,r.interrupt?n(g):v(g)):yr.includes(i.toLowerCase())?(o=6,K?(t.consume(g),k):r.interrupt?n(g):v(g)):(o=7,r.interrupt&&!r.parser.lazy[r.now().line]?e(g):a?C(g):x(g))}return g===45||Q(g)?(t.consume(g),i+=String.fromCharCode(g),b):e(g)}function k(g){return g===62?(t.consume(g),r.interrupt?n:v):e(g)}function C(g){return z(g)?(t.consume(g),C):y(g)}function x(g){return g===47?(t.consume(g),y):g===58||g===95||W(g)?(t.consume(g),E):z(g)?(t.consume(g),x):y(g)}function E(g){return g===45||g===46||g===58||g===95||Q(g)?(t.consume(g),E):A(g)}function A(g){return g===61?(t.consume(g),S):z(g)?(t.consume(g),A):x(g)}function S(g){return g===null||g===60||g===61||g===62||g===96?e(g):g===34||g===39?(t.consume(g),s=g,L):z(g)?(t.consume(g),S):M(g)}function L(g){return g===s?(t.consume(g),s=null,B):g===null||T(g)?e(g):(t.consume(g),L)}function M(g){return g===null||g===34||g===39||g===47||g===60||g===61||g===62||g===96||j(g)?A(g):(t.consume(g),M)}function B(g){return g===47||g===62||z(g)?x(g):e(g)}function y(g){return g===62?(t.consume(g),$):e(g)}function $(g){return g===null||T(g)?v(g):z(g)?(t.consume(g),$):e(g)}function v(g){return g===45&&o===2?(t.consume(g),U):g===60&&o===1?(t.consume(g),V):g===62&&o===4?(t.consume(g),rt):g===63&&o===3?(t.consume(g),m):g===93&&o===5?(t.consume(g),at):T(g)&&(o===6||o===7)?(t.exit("htmlFlowData"),t.check(Uo,ft,F)(g)):g===null||T(g)?(t.exit("htmlFlowData"),F(g)):(t.consume(g),v)}function F(g){return t.check(te,N,ft)(g)}function N(g){return t.enter("lineEnding"),t.consume(g),t.exit("lineEnding"),O}function O(g){return g===null||T(g)?F(g):(t.enter("htmlFlowData"),v(g))}function U(g){return g===45?(t.consume(g),m):v(g)}function V(g){return g===47?(t.consume(g),i="",it):v(g)}function it(g){if(g===62){let K=i.toLowerCase();return Qe.includes(K)?(t.consume(g),rt):v(g)}return W(g)&&i.length<8?(t.consume(g),i+=String.fromCharCode(g),it):v(g)}function at(g){return g===93?(t.consume(g),m):v(g)}function m(g){return g===62?(t.consume(g),rt):g===45&&o===2?(t.consume(g),m):v(g)}function rt(g){return g===null||T(g)?(t.exit("htmlFlowData"),ft(g)):(t.consume(g),rt)}function ft(g){return t.exit("htmlFlow"),n(g)}}function Qo(t,n,e){return r;function r(o){return t.enter("lineEnding"),t.consume(o),t.exit("lineEnding"),t.attempt(st,n,e)}}var Ze={name:"htmlText",tokenize:Go};function Go(t,n,e){let r=this,o,a,i;return l;function l(m){return t.enter("htmlText"),t.enter("htmlTextData"),t.consume(m),s}function s(m){return m===33?(t.consume(m),f):m===47?(t.consume(m),A):m===63?(t.consume(m),x):W(m)?(t.consume(m),M):e(m)}function f(m){return m===45?(t.consume(m),c):m===91?(t.consume(m),a=0,d):W(m)?(t.consume(m),C):e(m)}function c(m){return m===45?(t.consume(m),p):e(m)}function u(m){return m===null?e(m):m===45?(t.consume(m),h):T(m)?(i=u,V(m)):(t.consume(m),u)}function h(m){return m===45?(t.consume(m),p):u(m)}function p(m){return m===62?U(m):m===45?h(m):u(m)}function d(m){let rt="CDATA[";return m===rt.charCodeAt(a++)?(t.consume(m),a===rt.length?w:d):e(m)}function w(m){return m===null?e(m):m===93?(t.consume(m),b):T(m)?(i=w,V(m)):(t.consume(m),w)}function b(m){return m===93?(t.consume(m),k):w(m)}function k(m){return m===62?U(m):m===93?(t.consume(m),k):w(m)}function C(m){return m===null||m===62?U(m):T(m)?(i=C,V(m)):(t.consume(m),C)}function x(m){return m===null?e(m):m===63?(t.consume(m),E):T(m)?(i=x,V(m)):(t.consume(m),x)}function E(m){return m===62?U(m):x(m)}function A(m){return W(m)?(t.consume(m),S):e(m)}function S(m){return m===45||Q(m)?(t.consume(m),S):L(m)}function L(m){return T(m)?(i=L,V(m)):z(m)?(t.consume(m),L):U(m)}function M(m){return m===45||Q(m)?(t.consume(m),M):m===47||m===62||j(m)?B(m):e(m)}function B(m){return m===47?(t.consume(m),U):m===58||m===95||W(m)?(t.consume(m),y):T(m)?(i=B,V(m)):z(m)?(t.consume(m),B):U(m)}function y(m){return m===45||m===46||m===58||m===95||Q(m)?(t.consume(m),y):$(m)}function $(m){return m===61?(t.consume(m),v):T(m)?(i=$,V(m)):z(m)?(t.consume(m),$):B(m)}function v(m){return m===null||m===60||m===61||m===62||m===96?e(m):m===34||m===39?(t.consume(m),o=m,F):T(m)?(i=v,V(m)):z(m)?(t.consume(m),v):(t.consume(m),N)}function F(m){return m===o?(t.consume(m),o=void 0,O):m===null?e(m):T(m)?(i=F,V(m)):(t.consume(m),F)}function N(m){return m===null||m===34||m===39||m===60||m===61||m===96?e(m):m===47||m===62||j(m)?B(m):(t.consume(m),N)}function O(m){return m===47||m===62||j(m)?B(m):e(m)}function U(m){return m===62?(t.consume(m),t.exit("htmlTextData"),t.exit("htmlText"),n):e(m)}function V(m){return t.exit("htmlTextData"),t.enter("lineEnding"),t.consume(m),t.exit("lineEnding"),it}function it(m){return z(m)?P(t,at,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(m):at(m)}function at(m){return t.enter("htmlTextData"),i(m)}}var Lt={name:"labelEnd",resolveAll:Jo,resolveTo:Ko,tokenize:ta},Zo={tokenize:ea},Yo={tokenize:na},Xo={tokenize:ra};function Jo(t){let n=-1,e=[];for(;++n<t.length;){let r=t[n][1];if(e.push(t[n]),r.type==="labelImage"||r.type==="labelLink"||r.type==="labelEnd"){let o=r.type==="labelImage"?4:2;r.type="data",n+=o}}return t.length!==e.length&&G(t,0,t.length,e),t}function Ko(t,n){let e=t.length,r=0,o,a,i;for(;e--;){let c=t[e][1];if(o){if(c.type==="link"||c.type==="labelLink"&&c._inactive)break;t[e][0]==="enter"&&c.type==="labelLink"&&(c._inactive=!0)}else if(a){if(t[e][0]==="enter"&&(c.type==="labelImage"||c.type==="labelLink")&&!c._balanced&&(o=e,c.type!=="labelLink")){r=2;break}}else c.type==="labelEnd"&&(a=e)}let l={type:t[o][1].type==="labelLink"?"link":"image",start:{...t[o][1].start},end:{...t[t.length-1][1].end}},s={type:"label",start:{...t[o][1].start},end:{...t[a][1].end}},f={type:"labelText",start:{...t[o+r+2][1].end},end:{...t[a-2][1].start}};return i=[["enter",l,n],["enter",s,n]],i=J(i,t.slice(o+1,o+r+3)),i=J(i,[["enter",f,n]]),i=J(i,yt(n.parser.constructs.insideSpan.null,t.slice(o+r+4,a-3),n)),i=J(i,[["exit",f,n],t[a-2],t[a-1],["exit",s,n]]),i=J(i,t.slice(a+1)),i=J(i,[["exit",l,n]]),G(t,o,t.length,i),t}function ta(t,n,e){let r=this,o=r._labelStarts,a,i;if(o){for(;o.length>0&&o[o.length-1]._balanced;)o.pop();a=o[o.length-1]}return l;function l(h){return a?a._inactive?u(h):(i=r.parser.defined.includes(Y(r.sliceSerialize({start:a.end,end:r.now()}))),t.enter("labelEnd"),t.enter("labelMarker"),t.consume(h),t.exit("labelMarker"),t.exit("labelEnd"),s):e(h)}function s(h){return h===40?t.attempt(Zo,c,i?c:u)(h):h===91?t.attempt(Yo,c,i?f:u)(h):i?c(h):u(h)}function f(h){return t.attempt(Xo,c,u)(h)}function c(h){return o.pop(),n(h)}function u(h){return a._balanced=!0,e(h)}}function ea(t,n,e){return r;function r(u){return t.enter("resource"),t.enter("resourceMarker"),t.consume(u),t.exit("resourceMarker"),o}function o(u){return j(u)?Ft(t,a)(u):a(u)}function a(u){return u===41?c(u):we(t,i,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(u)}function i(u){return j(u)?Ft(t,s)(u):c(u)}function l(u){return e(u)}function s(u){return u===34||u===39||u===40?ye(t,f,e,"resourceTitle","resourceTitleMarker","resourceTitleString")(u):c(u)}function f(u){return j(u)?Ft(t,c)(u):c(u)}function c(u){return u===41?(t.enter("resourceMarker"),t.consume(u),t.exit("resourceMarker"),t.exit("resource"),n):e(u)}}function na(t,n,e){let r=this;return o;function o(l){return be.call(r,t,a,i,"reference","referenceMarker","referenceString")(l)}function a(l){return r.parser.defined.includes(Y(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?n(l):e(l)}function i(l){return e(l)}}function ra(t,n,e){return r;function r(a){return t.enter("reference"),t.enter("referenceMarker"),t.consume(a),t.exit("referenceMarker"),o}function o(a){return a===93?(t.enter("referenceMarker"),t.consume(a),t.exit("referenceMarker"),t.exit("reference"),n):e(a)}}var Ye={name:"labelStartImage",resolveAll:Lt.resolveAll,tokenize:ia};function ia(t,n,e){let r=this,o;return a;function a(s){return t.enter("labelImage"),t.enter("labelImageMarker"),t.consume(s),t.exit("labelImageMarker"),i}function i(s){return s===91?(t.enter("labelMarker"),t.consume(s),t.exit("labelMarker"),o=t.exit("labelImage"),l):e(s)}function l(s){return s===94&&"_hiddenFootnoteSupport"in r.parser.constructs?e(s):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(o),n(s))}}var Xe={name:"labelStartLink",resolveAll:Lt.resolveAll,tokenize:oa};function oa(t,n,e){let r=this,o;return a;function a(l){return t.enter("labelLink"),t.enter("labelMarker"),t.consume(l),t.exit("labelMarker"),o=t.exit("labelLink"),i}function i(l){return l===94&&"_hiddenFootnoteSupport"in r.parser.constructs?e(l):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(o),n(l))}}var re={name:"lineEnding",tokenize:aa};function aa(t,n){return e;function e(r){return t.enter("lineEnding"),t.consume(r),t.exit("lineEnding"),P(t,n,"linePrefix")}}var zt={name:"thematicBreak",tokenize:la};function la(t,n,e){let r=0,o;return a;function a(f){return t.enter("thematicBreak"),i(f)}function i(f){return o=f,l(f)}function l(f){return f===o?(t.enter("thematicBreakSequence"),s(f)):r>=3&&(f===null||T(f))?(t.exit("thematicBreak"),n(f)):e(f)}function s(f){return f===o?(t.consume(f),r++,s):(t.exit("thematicBreakSequence"),z(f)?P(t,l,"whitespace")(f):l(f))}}var X={continuation:{tokenize:fa},exit:pa,name:"list",tokenize:ca},sa={partial:!0,tokenize:ma},ua={partial:!0,tokenize:ha};function ca(t,n,e){let r=this,o=r.events[r.events.length-1],a=o&&o[1].type==="linePrefix"?o[2].sliceSerialize(o[1],!0).length:0,i=0;return l;function l(p){let d=r.containerState.type||(p===42||p===43||p===45?"listUnordered":"listOrdered");if(d==="listUnordered"?!r.containerState.marker||p===r.containerState.marker:Jt(p)){if(r.containerState.type||(r.containerState.type=d,t.enter(d,{_container:!0})),d==="listUnordered")return t.enter("listItemPrefix"),p===42||p===45?t.check(zt,e,f)(p):f(p);if(!r.interrupt||p===49)return t.enter("listItemPrefix"),t.enter("listItemValue"),s(p)}return e(p)}function s(p){return Jt(p)&&++i<10?(t.consume(p),s):(!r.interrupt||i<2)&&(r.containerState.marker?p===r.containerState.marker:p===41||p===46)?(t.exit("listItemValue"),f(p)):e(p)}function f(p){return t.enter("listItemMarker"),t.consume(p),t.exit("listItemMarker"),r.containerState.marker=r.containerState.marker||p,t.check(st,r.interrupt?e:c,t.attempt(sa,h,u))}function c(p){return r.containerState.initialBlankLine=!0,a++,h(p)}function u(p){return z(p)?(t.enter("listItemPrefixWhitespace"),t.consume(p),t.exit("listItemPrefixWhitespace"),h):e(p)}function h(p){return r.containerState.size=a+r.sliceSerialize(t.exit("listItemPrefix"),!0).length,n(p)}}function fa(t,n,e){let r=this;return r.containerState._closeFlow=void 0,t.check(st,o,a);function o(l){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,P(t,n,"listItemIndent",r.containerState.size+1)(l)}function a(l){return r.containerState.furtherBlankLines||!z(l)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,i(l)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,t.attempt(ua,n,i)(l))}function i(l){return r.containerState._closeFlow=!0,r.interrupt=void 0,P(t,t.attempt(X,n,e),"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function ha(t,n,e){let r=this;return P(t,o,"listItemIndent",r.containerState.size+1);function o(a){let i=r.events[r.events.length-1];return i&&i[1].type==="listItemIndent"&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?n(a):e(a)}}function pa(t){t.exit(this.containerState.type)}function ma(t,n,e){let r=this;return P(t,o,"listItemPrefixWhitespace",r.parser.constructs.disable.null.includes("codeIndented")?void 0:5);function o(a){let i=r.events[r.events.length-1];return!z(a)&&i&&i[1].type==="listItemPrefixWhitespace"?n(a):e(a)}}var Se={name:"setextUnderline",resolveTo:da,tokenize:ga};function da(t,n){let e=new gt,r=t.length,o,a,i;for(;r--;)if(t[r][0]==="enter"){if(t[r][1].type==="content"){o=r;break}t[r][1].type==="paragraph"&&(a=r)}else t[r][1].type==="content"&&e.add(r,1,[]),!i&&t[r][1].type==="definition"&&(i=r);let l={type:"setextHeading",start:{...t[o][1].start},end:{...t[t.length-1][1].end}};return t[a][1].type="setextHeadingText",i?(e.add(a,0,[["enter",l,n]]),e.add(i+1,0,[["exit",t[o][1],n]]),t[o][1].end={...t[i][1].end}):t[o][1]=l,e.add(t.length,0,[["exit",l,n]]),e.consume(t),t}function ga(t,n,e){let r=this,o;return a;function a(f){let c=r.events.length,u;for(;c--;)if(r.events[c][1].type!=="lineEnding"&&r.events[c][1].type!=="linePrefix"&&r.events[c][1].type!=="content"){u=r.events[c][1].type==="paragraph";break}return!r.parser.lazy[r.now().line]&&(r.interrupt||u)?(t.enter("setextHeadingLine"),o=f,i(f)):e(f)}function i(f){return t.enter("setextHeadingLineSequence"),l(f)}function l(f){return f===o?(t.consume(f),l):(t.exit("setextHeadingLineSequence"),z(f)?P(t,s,"lineSuffix")(f):s(f))}function s(f){return f===null||T(f)?(t.exit("setextHeadingLine"),n(f)):e(f)}}var Sr={tokenize:ka};function ka(t){let n=this,e=t.attempt(st,r,t.attempt(this.parser.constructs.flowInitial,o,P(t,t.attempt(this.parser.constructs.flow,o,t.attempt(qe,o)),"linePrefix")));return e;function r(a){if(a===null){t.consume(a);return}return t.enter("lineEndingBlank"),t.consume(a),t.exit("lineEndingBlank"),n.currentConstruct=void 0,e}function o(a){if(a===null){t.consume(a);return}return t.enter("lineEnding"),t.consume(a),t.exit("lineEnding"),n.currentConstruct=void 0,e}}var Cr={resolveAll:Tr()},Ir=_r("string"),Er=_r("text");function _r(t){return{resolveAll:Tr(t==="text"?xa:void 0),tokenize:n};function n(e){let r=this,o=this.parser.constructs[t],a=e.attempt(o,i,l);return i;function i(c){return f(c)?a(c):l(c)}function l(c){if(c===null){e.consume(c);return}return e.enter("data"),e.consume(c),s}function s(c){return f(c)?(e.exit("data"),a(c)):(e.consume(c),s)}function f(c){if(c===null)return!0;let u=o[c],h=-1;if(u)for(;++h<u.length;){let p=u[h];if(!p.previous||p.previous.call(r,r.previous))return!0}return!1}}}function Tr(t){return n;function n(e,r){let o=-1,a;for(;++o<=e.length;)a===void 0?e[o]&&e[o][1].type==="data"&&(a=o,o++):(!e[o]||e[o][1].type!=="data")&&(o!==a+2&&(e[a][1].end=e[o-1][1].end,e.splice(a+2,o-a-2),o=a+2),a=void 0);return t?t(e,r):e}}function xa(t,n){let e=new gt,r=0;for(;++r<=t.length;)if((r===t.length||t[r][1].type==="lineEnding")&&t[r-1][1].type==="data"){let o=t[r-1][1],a=n.sliceStream(o),i=a.length,l=-1,s=0,f;for(;i--;){let c=a[i];if(typeof c=="string"){for(l=c.length;c.charCodeAt(l-1)===32;)s++,l--;if(l)break;l=-1}else if(c===-2)f=!0,s++;else if(c!==-1){i++;break}}if(n._contentTypeTextTrailing&&r===t.length&&(s=0),s){let c={type:r===t.length||f||s<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:i?l:o.start._bufferIndex+l,_index:o.start._index+i,line:o.end.line,column:o.end.column-s,offset:o.end.offset-s},end:{...o.end}};o.end={...c.start},o.start.offset===o.end.offset?Object.assign(o,c):e.add(r,0,[["enter",c,n],["exit",c,n]])}r++}return e.consume(t),t}var Je={};er(Je,{attentionMarkers:()=>_a,contentInitial:()=>ba,disable:()=>Ta,document:()=>wa,flow:()=>Sa,flowInitial:()=>ya,insideSpan:()=>Ea,string:()=>Ca,text:()=>Ia});var wa={42:X,43:X,45:X,48:X,49:X,50:X,51:X,52:X,53:X,54:X,55:X,56:X,57:X,62:pe},ba={91:Ue},ya={[-2]:ee,[-1]:ee,32:ee},Sa={35:We,42:zt,45:[Se,zt],60:Ge,61:Se,95:zt,96:ge,126:ge},Ca={38:de,92:me},Ia={[-5]:re,[-4]:re,[-3]:re,33:Ye,38:de,42:Kt,60:[He,Ze],91:Xe,92:[Ve,me],93:Lt,95:Kt,96:$e},Ea={null:[Kt,Cr]},_a={null:[42,95]},Ta={null:[]};function Ar(t,n,e){let r={_bufferIndex:-1,_index:0,line:e&&e.line||1,column:e&&e.column||1,offset:e&&e.offset||0},o={},a=[],i=[],l=[],s=!0,f={attempt:B(L),check:B(M),consume:E,enter:A,exit:S,interrupt:B(M,{interrupt:!0})},c={code:null,containerState:{},defineSkip:k,events:[],now:b,parser:t,previous:null,sliceSerialize:d,sliceStream:w,write:p},u=n.tokenize.call(c,f),h;return n.resolveAll&&a.push(n),c;function p(F){return i=J(i,F),C(),i[i.length-1]!==null?[]:(y(n,0),c.events=yt(a,c.events,c),c.events)}function d(F,N){return Fa(w(F),N)}function w(F){return Aa(i,F)}function b(){let{_bufferIndex:F,_index:N,line:O,column:U,offset:V}=r;return{_bufferIndex:F,_index:N,line:O,column:U,offset:V}}function k(F){o[F.line]=F.column,v()}function C(){for(;r._index<i.length;){let F=i[r._index];if(typeof F=="string"){let N=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===N&&r._bufferIndex<F.length;)x(F.charCodeAt(r._bufferIndex))}else x(F)}}function x(F){s=void 0,h=F,u=u(F)}function E(F){T(F)?(r.line++,r.column=1,r.offset+=F===-3?2:1,v()):F!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===i[r._index].length&&(r._bufferIndex=-1,r._index++)),c.previous=F,s=!0}function A(F,N){let O=N||{};return O.type=F,O.start=b(),c.events.push(["enter",O,c]),l.push(O),O}function S(F){let N=l.pop();return N.end=b(),c.events.push(["exit",N,c]),N}function L(F,N){y(F,N.from)}function M(F,N){N.restore()}function B(F,N){return O;function O(U,V,it){let at,m,rt,ft;return Array.isArray(U)?K(U):"tokenize"in U?K([U]):g(U);function g(Z){return Gt;function Gt(ht){let Et=ht!==null&&Z[ht],Bt=ht!==null&&Z.null,Me=[...Array.isArray(Et)?Et:Et?[Et]:[],...Array.isArray(Bt)?Bt:Bt?[Bt]:[]];return K(Me)(ht)}}function K(Z){return at=Z,m=0,Z.length===0?it:It(Z[m])}function It(Z){return Gt;function Gt(ht){return ft=$(),rt=Z,Z.partial||(c.currentConstruct=Z),Z.name&&c.parser.constructs.disable.null.includes(Z.name)?ue(ht):Z.tokenize.call(N?Object.assign(Object.create(c),N):c,f,ve,ue)(ht)}}function ve(Z){return s=!0,F(rt,ft),V}function ue(Z){return s=!0,ft.restore(),++m<at.length?It(at[m]):it}}}function y(F,N){F.resolveAll&&!a.includes(F)&&a.push(F),F.resolve&&G(c.events,N,c.events.length-N,F.resolve(c.events.slice(N),c)),F.resolveTo&&(c.events=F.resolveTo(c.events,c))}function $(){let F=b(),N=c.previous,O=c.currentConstruct,U=c.events.length,V=Array.from(l);return{from:U,restore:it};function it(){r=F,c.previous=N,c.currentConstruct=O,c.events.length=U,l=V,v()}}function v(){r.line in o&&r.column<2&&(r.column=o[r.line],r.offset+=o[r.line]-1)}}function Aa(t,n){let e=n.start._index,r=n.start._bufferIndex,o=n.end._index,a=n.end._bufferIndex,i;if(e===o)i=[t[e].slice(r,a)];else{if(i=t.slice(e,o),r>-1){let l=i[0];typeof l=="string"?i[0]=l.slice(r):i.shift()}a>0&&i.push(t[o].slice(0,a))}return i}function Fa(t,n){let e=-1,r=[],o;for(;++e<t.length;){let a=t[e],i;if(typeof a=="string")i=a;else switch(a){case-5:{i="\r";break}case-4:{i=`
`;break}case-3:{i=`\r
`;break}case-2:{i=n?" ":"	";break}case-1:{if(!n&&o)continue;i=" ";break}default:i=String.fromCharCode(a)}o=a===-2,r.push(i)}return r.join("")}function Ke(t){let r={constructs:fe([Je,...(t||{}).extensions||[]]),content:o(gr),defined:[],document:o(wr),flow:o(Sr),lazy:{},string:o(Ir),text:o(Er)};return r;function o(a){return i;function i(l){return Ar(r,a,l)}}}function tn(t){for(;!xe(t););return t}var Fr=/[\0\t\n\r]/g;function en(){let t=1,n="",e=!0,r;return o;function o(a,i,l){a=n+(typeof a=="string"?a.toString():new TextDecoder(i||void 0).decode(a));let s=[],f=0;for(n="",e&&(a.charCodeAt(0)===65279&&f++,e=void 0);f<a.length;){Fr.lastIndex=f;let c=Fr.exec(a),u=c&&c.index!==void 0?c.index:a.length,h=a.charCodeAt(u);if(!c){n=a.slice(f);break}if(h===10&&f===u&&r)s.push(-3),r=void 0;else switch(r&&(s.push(-5),r=void 0),f<u&&(s.push(a.slice(f,u)),t+=u-f),h){case 0:{s.push(65533),t++;break}case 9:{let p=Math.ceil(t/4)*4;for(s.push(-2);t++<p;)s.push(-1);break}case 10:{s.push(-4),t=1;break}default:r=!0,t=1}f=u+1}return l&&(r&&s.push(-5),n&&s.push(n),s.push(null)),s}}var La=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Ce(t){return t.replace(La,za)}function za(t,n,e){if(n)return n;if(e.charCodeAt(0)===35){let o=e.charCodeAt(1),a=o===120||o===88;return he(e.slice(a?2:1),a?16:10)}return jt(e)||t}function Nt(t){return!t||typeof t!="object"?"":"position"in t||"type"in t?Lr(t.position):"start"in t||"end"in t?Lr(t):"line"in t||"column"in t?nn(t):""}function nn(t){return zr(t&&t.line)+":"+zr(t&&t.column)}function Lr(t){return nn(t&&t.start)+"-"+nn(t&&t.end)}function zr(t){return t&&typeof t=="number"?t:1}var vr={}.hasOwnProperty;function ie(t,n,e){return n&&typeof n=="object"&&(e=n,n=void 0),Pa(e)(tn(Ke(e).document().write(en()(t,n,!0))))}function Pa(t){let n={transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:a(Kn),autolinkProtocol:B,autolinkEmail:B,atxHeading:a(Yn),blockQuote:a(ht),characterEscape:B,characterReference:B,codeFenced:a(Et),codeFencedFenceInfo:i,codeFencedFenceMeta:i,codeIndented:a(Et,i),codeText:a(Bt,i),codeTextData:B,data:B,codeFlowValue:B,definition:a(Me),definitionDestinationString:i,definitionLabelString:i,definitionTitleString:i,emphasis:a(qi),hardBreakEscape:a(Xn),hardBreakTrailing:a(Xn),htmlFlow:a(Jn,i),htmlFlowData:B,htmlText:a(Jn,i),htmlTextData:B,image:a(Ui),label:i,link:a(Kn),listItem:a(Vi),listItemValue:h,listOrdered:a(tr,u),listUnordered:a(tr),paragraph:a(Wi),reference:g,referenceString:i,resourceDestinationString:i,resourceTitleString:i,setextHeading:a(Yn),strong:a(Qi),thematicBreak:a(Zi)},exit:{atxHeading:s(),atxHeadingSequence:A,autolink:s(),autolinkEmail:Gt,autolinkProtocol:Z,blockQuote:s(),characterEscapeValue:y,characterReferenceMarkerHexadecimal:It,characterReferenceMarkerNumeric:It,characterReferenceValue:ve,characterReference:ue,codeFenced:s(b),codeFencedFence:w,codeFencedFenceInfo:p,codeFencedFenceMeta:d,codeFlowValue:y,codeIndented:s(k),codeText:s(O),codeTextData:y,data:y,definition:s(),definitionDestinationString:E,definitionLabelString:C,definitionTitleString:x,emphasis:s(),hardBreakEscape:s(v),hardBreakTrailing:s(v),htmlFlow:s(F),htmlFlowData:y,htmlText:s(N),htmlTextData:y,image:s(V),label:at,labelText:it,lineEnding:$,link:s(U),listItem:s(),listOrdered:s(),listUnordered:s(),paragraph:s(),referenceString:K,resourceDestinationString:m,resourceTitleString:rt,resource:ft,setextHeading:s(M),setextHeadingLineSequence:L,setextHeadingText:S,strong:s(),thematicBreak:s()}};Mr(n,(t||{}).mdastExtensions||[]);let e={};return r;function r(I){let _={type:"root",children:[]},D={stack:[_],tokenStack:[],config:n,enter:l,exit:f,buffer:i,resume:c,data:e},H=[],q=-1;for(;++q<I.length;)if(I[q][1].type==="listOrdered"||I[q][1].type==="listUnordered")if(I[q][0]==="enter")H.push(q);else{let ot=H.pop();q=o(I,ot,q)}for(q=-1;++q<I.length;){let ot=n[I[q][0]];vr.call(ot,I[q][1].type)&&ot[I[q][1].type].call(Object.assign({sliceSerialize:I[q][2].sliceSerialize},D),I[q][1])}if(D.tokenStack.length>0){let ot=D.tokenStack[D.tokenStack.length-1];(ot[1]||Pr).call(D,void 0,ot[0])}for(_.position={start:St(I.length>0?I[0][1].start:{line:1,column:1,offset:0}),end:St(I.length>0?I[I.length-2][1].end:{line:1,column:1,offset:0})},q=-1;++q<n.transforms.length;)_=n.transforms[q](_)||_;return _}function o(I,_,D){let H=_-1,q=-1,ot=!1,_t,pt,Zt,Yt;for(;++H<=D;){let tt=I[H];switch(tt[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{tt[0]==="enter"?q++:q--,Yt=void 0;break}case"lineEndingBlank":{tt[0]==="enter"&&(_t&&!Yt&&!q&&!Zt&&(Zt=H),Yt=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:Yt=void 0}if(!q&&tt[0]==="enter"&&tt[1].type==="listItemPrefix"||q===-1&&tt[0]==="exit"&&(tt[1].type==="listUnordered"||tt[1].type==="listOrdered")){if(_t){let Rt=H;for(pt=void 0;Rt--;){let mt=I[Rt];if(mt[1].type==="lineEnding"||mt[1].type==="lineEndingBlank"){if(mt[0]==="exit")continue;pt&&(I[pt][1].type="lineEndingBlank",ot=!0),mt[1].type="lineEnding",pt=Rt}else if(!(mt[1].type==="linePrefix"||mt[1].type==="blockQuotePrefix"||mt[1].type==="blockQuotePrefixWhitespace"||mt[1].type==="blockQuoteMarker"||mt[1].type==="listItemIndent"))break}Zt&&(!pt||Zt<pt)&&(_t._spread=!0),_t.end=Object.assign({},pt?I[pt][1].start:tt[1].end),I.splice(pt||H,0,["exit",_t,tt[2]]),H++,D++}if(tt[1].type==="listItemPrefix"){let Rt={type:"listItem",_spread:!1,start:Object.assign({},tt[1].start),end:void 0};_t=Rt,I.splice(H,0,["enter",Rt,tt[2]]),H++,D++,Zt=void 0,Yt=!0}}}return I[_][1]._spread=ot,D}function a(I,_){return D;function D(H){l.call(this,I(H),H),_&&_.call(this,H)}}function i(){this.stack.push({type:"fragment",children:[]})}function l(I,_,D){this.stack[this.stack.length-1].children.push(I),this.stack.push(I),this.tokenStack.push([_,D||void 0]),I.position={start:St(_.start),end:void 0}}function s(I){return _;function _(D){I&&I.call(this,D),f.call(this,D)}}function f(I,_){let D=this.stack.pop(),H=this.tokenStack.pop();if(H)H[0].type!==I.type&&(_?_.call(this,I,H[0]):(H[1]||Pr).call(this,I,H[0]));else throw new Error("Cannot close `"+I.type+"` ("+Nt({start:I.start,end:I.end})+"): it\u2019s not open");D.position.end=St(I.end)}function c(){return dt(this.stack.pop())}function u(){this.data.expectingFirstListItemValue=!0}function h(I){if(this.data.expectingFirstListItemValue){let _=this.stack[this.stack.length-2];_.start=Number.parseInt(this.sliceSerialize(I),10),this.data.expectingFirstListItemValue=void 0}}function p(){let I=this.resume(),_=this.stack[this.stack.length-1];_.lang=I}function d(){let I=this.resume(),_=this.stack[this.stack.length-1];_.meta=I}function w(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function b(){let I=this.resume(),_=this.stack[this.stack.length-1];_.value=I.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function k(){let I=this.resume(),_=this.stack[this.stack.length-1];_.value=I.replace(/(\r?\n|\r)$/g,"")}function C(I){let _=this.resume(),D=this.stack[this.stack.length-1];D.label=_,D.identifier=Y(this.sliceSerialize(I)).toLowerCase()}function x(){let I=this.resume(),_=this.stack[this.stack.length-1];_.title=I}function E(){let I=this.resume(),_=this.stack[this.stack.length-1];_.url=I}function A(I){let _=this.stack[this.stack.length-1];if(!_.depth){let D=this.sliceSerialize(I).length;_.depth=D}}function S(){this.data.setextHeadingSlurpLineEnding=!0}function L(I){let _=this.stack[this.stack.length-1];_.depth=this.sliceSerialize(I).codePointAt(0)===61?1:2}function M(){this.data.setextHeadingSlurpLineEnding=void 0}function B(I){let D=this.stack[this.stack.length-1].children,H=D[D.length-1];(!H||H.type!=="text")&&(H=Gi(),H.position={start:St(I.start),end:void 0},D.push(H)),this.stack.push(H)}function y(I){let _=this.stack.pop();_.value+=this.sliceSerialize(I),_.position.end=St(I.end)}function $(I){let _=this.stack[this.stack.length-1];if(this.data.atHardBreak){let D=_.children[_.children.length-1];D.position.end=St(I.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&n.canContainEols.includes(_.type)&&(B.call(this,I),y.call(this,I))}function v(){this.data.atHardBreak=!0}function F(){let I=this.resume(),_=this.stack[this.stack.length-1];_.value=I}function N(){let I=this.resume(),_=this.stack[this.stack.length-1];_.value=I}function O(){let I=this.resume(),_=this.stack[this.stack.length-1];_.value=I}function U(){let I=this.stack[this.stack.length-1];if(this.data.inReference){let _=this.data.referenceType||"shortcut";I.type+="Reference",I.referenceType=_,delete I.url,delete I.title}else delete I.identifier,delete I.label;this.data.referenceType=void 0}function V(){let I=this.stack[this.stack.length-1];if(this.data.inReference){let _=this.data.referenceType||"shortcut";I.type+="Reference",I.referenceType=_,delete I.url,delete I.title}else delete I.identifier,delete I.label;this.data.referenceType=void 0}function it(I){let _=this.sliceSerialize(I),D=this.stack[this.stack.length-2];D.label=Ce(_),D.identifier=Y(_).toLowerCase()}function at(){let I=this.stack[this.stack.length-1],_=this.resume(),D=this.stack[this.stack.length-1];if(this.data.inReference=!0,D.type==="link"){let H=I.children;D.children=H}else D.alt=_}function m(){let I=this.resume(),_=this.stack[this.stack.length-1];_.url=I}function rt(){let I=this.resume(),_=this.stack[this.stack.length-1];_.title=I}function ft(){this.data.inReference=void 0}function g(){this.data.referenceType="collapsed"}function K(I){let _=this.resume(),D=this.stack[this.stack.length-1];D.label=_,D.identifier=Y(this.sliceSerialize(I)).toLowerCase(),this.data.referenceType="full"}function It(I){this.data.characterReferenceType=I.type}function ve(I){let _=this.sliceSerialize(I),D=this.data.characterReferenceType,H;D?(H=he(_,D==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):H=jt(_);let q=this.stack[this.stack.length-1];q.value+=H}function ue(I){let _=this.stack.pop();_.position.end=St(I.end)}function Z(I){y.call(this,I);let _=this.stack[this.stack.length-1];_.url=this.sliceSerialize(I)}function Gt(I){y.call(this,I);let _=this.stack[this.stack.length-1];_.url="mailto:"+this.sliceSerialize(I)}function ht(){return{type:"blockquote",children:[]}}function Et(){return{type:"code",lang:null,meta:null,value:""}}function Bt(){return{type:"inlineCode",value:""}}function Me(){return{type:"definition",identifier:"",label:null,title:null,url:""}}function qi(){return{type:"emphasis",children:[]}}function Yn(){return{type:"heading",depth:0,children:[]}}function Xn(){return{type:"break"}}function Jn(){return{type:"html",value:""}}function Ui(){return{type:"image",title:null,url:"",alt:null}}function Kn(){return{type:"link",title:null,url:"",children:[]}}function tr(I){return{type:"list",ordered:I.type==="listOrdered",start:null,spread:I._spread,children:[]}}function Vi(I){return{type:"listItem",spread:I._spread,checked:null,children:[]}}function Wi(){return{type:"paragraph",children:[]}}function Qi(){return{type:"strong",children:[]}}function Gi(){return{type:"text",value:""}}function Zi(){return{type:"thematicBreak"}}}function St(t){return{line:t.line,column:t.column,offset:t.offset}}function Mr(t,n){let e=-1;for(;++e<n.length;){let r=n[e];Array.isArray(r)?Mr(t,r):va(t,r)}}function va(t,n){let e;for(e in n)if(vr.call(n,e))switch(e){case"canContainEols":{let r=n[e];r&&t[e].push(...r);break}case"transforms":{let r=n[e];r&&t[e].push(...r);break}case"enter":case"exit":{let r=n[e];r&&Object.assign(t[e],r);break}}}function Pr(t,n){throw t?new Error("Cannot close `"+t.type+"` ("+Nt({start:t.start,end:t.end})+"): a different token (`"+n.type+"`, "+Nt({start:n.start,end:n.end})+") is open"):new Error("Cannot close document, a token (`"+n.type+"`, "+Nt({start:n.start,end:n.end})+") is still open")}function rn(t,n){let e=String(t);if(typeof n!="string")throw new TypeError("Expected character");let r=0,o=e.indexOf(n);for(;o!==-1;)r++,o=e.indexOf(n,o+n.length);return r}function on(t){if(typeof t!="string")throw new TypeError("Expected a string");return t.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}var Ct=(function(t){if(t==null)return Ra;if(typeof t=="function")return Ie(t);if(typeof t=="object")return Array.isArray(t)?Ma(t):Da(t);if(typeof t=="string")return Ba(t);throw new Error("Expected function, string, or object as test")});function Ma(t){let n=[],e=-1;for(;++e<t.length;)n[e]=Ct(t[e]);return Ie(r);function r(...o){let a=-1;for(;++a<n.length;)if(n[a].apply(this,o))return!0;return!1}}function Da(t){let n=t;return Ie(e);function e(r){let o=r,a;for(a in t)if(o[a]!==n[a])return!1;return!0}}function Ba(t){return Ie(n);function n(e){return e&&e.type===t}}function Ie(t){return n;function n(e,r,o){return!!(Oa(e)&&t.call(this,e,typeof r=="number"?r:void 0,o||void 0))}}function Ra(){return!0}function Oa(t){return t!==null&&typeof t=="object"&&"type"in t}var Br=[],Ee=!0,ut=!1,Pt="skip";function Ht(t,n,e,r){if(!t||typeof t!="object")throw new Error("Unexpected value `"+t+"` for `tree`, expected node");let o=!0,a,i,l,s;if(typeof e=="function"||e&&typeof e=="object"?(a=n,i=e,r&&(o=!1)):(i=n,e&&(o=!1)),typeof i=="function")l=i;else if(i&&typeof i=="object"){if(!(i.enter===null||i.enter===void 0))if(typeof i.enter=="function")l=i.enter;else throw new Error("Unexpected value `"+i.enter+"` for `visitors.enter`, expected optional visitor");if(typeof i.exit=="function")s=i.exit;else throw new Error("Unexpected value `"+i.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw new Error("Unexpected value `"+i+"` for `enter` or `visitors`, expected visitor or object with visitors");let f=Ct(a),c=o?1:-1;u(t,void 0,[])();function u(h,p,d){let w=h&&typeof h=="object"?h:{};if(typeof w.type=="string"){let k=typeof w.tagName=="string"?w.tagName:typeof w.name=="string"?w.name:void 0;Object.defineProperty(b,"name",{value:"node ("+(h.type+(k?"<"+k+">":""))+")"})}return b;function b(){let k=!a||f(h,p,d[d.length-1]||void 0),C=Br;if(l&&k&&(C=Dr(l(h,d,p)),C[0]===ut))return C;if("children"in h&&h.children){let x=h;if(x.children&&C[0]!==Pt){let E=(o?-1:x.children.length)+c,A=[...d,x];for(;E>-1&&E<x.children.length;){let S=x.children[E],L=u(S,E,A)();if(L[0]===ut)return L;E=typeof L[1]=="number"?L[1]:E+c}}}if(s&&k){let x=Dr(s(h,d,p));if(x[0]===Pt)throw new Error("Unexpected value `"+x[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(x[0]===ut||typeof x[1]=="number")return x}return C}}}function Dr(t){return Array.isArray(t)?t:typeof t=="number"?[Ee,t]:t==null?Br:[t]}function an(t,n,e){let o=Ct((e||{}).ignore||[]),a=ja(n),i=-1;for(;++i<a.length;)Ht(t,l);function l(f,c,u){if(f.type==="text"&&typeof u=="number")return s(f,c,u);if(o(f,u,c[c.length-1]))return Pt}function s(f,c,u){let h=c[c.length-1],p=a[i][0],d=a[i][1],w=0,b=!1,k=[];p.lastIndex=0;let C=p.exec(f.value);for(;C;){let E=C.index,A={index:C.index,input:C.input,stack:[...c,f]},S=d(...C,A);if(typeof S=="string"&&(S=S.length>0?{type:"text",value:S}:void 0),S===!1)p.lastIndex=E+1;else{if(w!==E&&x({type:"text",value:f.value.slice(w,E)}),Array.isArray(S))for(let L of S)x(L);else S&&x(S);w=E+C[0].length,b=!0}if(!p.global)break;C=p.exec(f.value)}return b?(w<f.value.length&&x({type:"text",value:f.value.slice(w)}),h.children.splice(u,1,...k)):k=[f],u+k.length;function x(E){let A=k[k.length-1];A&&A.type==="text"&&E.type==="text"?A.value+=E.value:k.push(E)}}}function ja(t){if(!Array.isArray(t))throw new TypeError("Expected find and replace tuple or list of tuples");let n=[],e=!t[0]||Array.isArray(t[0])?t:[t],r=-1;for(;++r<e.length;){let o=e[r];n.push([Na(o[0]),Ha(o[1])])}return n}function Na(t){return typeof t=="string"?new RegExp(on(t),"g"):t}function Ha(t){return typeof t=="function"?t:function(){return t}}var ln="phrasing",sn=["autolink","link","image","label"];function cn(){return{transforms:[Qa],enter:{literalAutolink:$a,literalAutolinkEmail:un,literalAutolinkHttp:un,literalAutolinkWww:un},exit:{literalAutolink:Wa,literalAutolinkEmail:Va,literalAutolinkHttp:qa,literalAutolinkWww:Ua}}}function fn(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:ln,notInConstruct:sn},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:ln,notInConstruct:sn},{character:":",before:"[ps]",after:"\\/",inConstruct:ln,notInConstruct:sn}]}}function $a(t){this.enter({type:"link",title:null,url:"",children:[]},t)}function un(t){this.config.enter.autolinkProtocol.call(this,t)}function qa(t){this.config.exit.autolinkProtocol.call(this,t)}function Ua(t){this.config.exit.data.call(this,t);let n=this.stack[this.stack.length-1];n.type,n.url="http://"+this.sliceSerialize(t)}function Va(t){this.config.exit.autolinkEmail.call(this,t)}function Wa(t){this.exit(t)}function Qa(t){an(t,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,Ga],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,Za]],{ignore:["link","linkReference"]})}function Ga(t,n,e,r,o){let a="";if(!Rr(o)||(/^w/i.test(n)&&(e=n+e,n="",a="http://"),!Ya(e)))return!1;let i=Xa(e+r);if(!i[0])return!1;let l={type:"link",title:null,url:a+n+i[0],children:[{type:"text",value:n+i[0]}]};return i[1]?[l,{type:"text",value:i[1]}]:l}function Za(t,n,e,r){return!Rr(r,!0)||/[-\d_]$/.test(e)?!1:{type:"link",title:null,url:"mailto:"+n+"@"+e,children:[{type:"text",value:n+"@"+e}]}}function Ya(t){let n=t.split(".");return!(n.length<2||n[n.length-1]&&(/_/.test(n[n.length-1])||!/[a-zA-Z\d]/.test(n[n.length-1]))||n[n.length-2]&&(/_/.test(n[n.length-2])||!/[a-zA-Z\d]/.test(n[n.length-2])))}function Xa(t){let n=/[!"&'),.:;<>?\]}]+$/.exec(t);if(!n)return[t,void 0];t=t.slice(0,n.index);let e=n[0],r=e.indexOf(")"),o=rn(t,"("),a=rn(t,")");for(;r!==-1&&o>a;)t+=e.slice(0,r+1),e=e.slice(r+1),r=e.indexOf(")"),a++;return[t,e]}function Rr(t,n){let e=t.input.charCodeAt(t.index-1);return(t.index===0||lt(e)||At(e))&&(!n||e!==47)}Or.peek=al;function Ja(){this.buffer()}function Ka(t){this.enter({type:"footnoteReference",identifier:"",label:""},t)}function tl(){this.buffer()}function el(t){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},t)}function nl(t){let n=this.resume(),e=this.stack[this.stack.length-1];e.type,e.identifier=Y(this.sliceSerialize(t)).toLowerCase(),e.label=n}function rl(t){this.exit(t)}function il(t){let n=this.resume(),e=this.stack[this.stack.length-1];e.type,e.identifier=Y(this.sliceSerialize(t)).toLowerCase(),e.label=n}function ol(t){this.exit(t)}function al(){return"["}function Or(t,n,e,r){let o=e.createTracker(r),a=o.move("[^"),i=e.enter("footnoteReference"),l=e.enter("reference");return a+=o.move(e.safe(e.associationId(t),{after:"]",before:a})),l(),i(),a+=o.move("]"),a}function hn(){return{enter:{gfmFootnoteCallString:Ja,gfmFootnoteCall:Ka,gfmFootnoteDefinitionLabelString:tl,gfmFootnoteDefinition:el},exit:{gfmFootnoteCallString:nl,gfmFootnoteCall:rl,gfmFootnoteDefinitionLabelString:il,gfmFootnoteDefinition:ol}}}function pn(t){let n=!1;return t&&t.firstLineBlank&&(n=!0),{handlers:{footnoteDefinition:e,footnoteReference:Or},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function e(r,o,a,i){let l=a.createTracker(i),s=l.move("[^"),f=a.enter("footnoteDefinition"),c=a.enter("label");return s+=l.move(a.safe(a.associationId(r),{before:s,after:"]"})),c(),s+=l.move("]:"),r.children&&r.children.length>0&&(l.shift(4),s+=l.move((n?`
`:" ")+a.indentLines(a.containerFlow(r,l.current()),n?jr:ll))),f(),s}}function ll(t,n,e){return n===0?t:jr(t,n,e)}function jr(t,n,e){return(e?"":"    ")+t}var sl=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];gn.attention=fl;gn.peek=hl;function mn(){return{canContainEols:["delete"],enter:{strikethrough:ul},exit:{strikethrough:cl}}}function dn(){return{handlers:{delete:gn},unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:sl}]}}function ul(t){this.enter({type:"delete",children:[],position:void 0},t)}function cl(t){this.exit(t)}function gn(t,n,e,r){let o=e.createTracker(r),a=e.stack.includes("strikethrough")?"~":"~~",i=e.enter("strikethrough"),l=o.move(a);return l+=e.containerPhrasing(t,{...o.current(),before:l,after:"~"}),l+=o.move(a),i(),l}function fl(){return{construct:"strikethrough",markers:["~"],sizes:[2,1]}}function hl(){return"~"}function pl(t){return t.length}function Hr(t,n){let e=n||{},r=(e.align||[]).concat(),o=e.stringLength||pl,a=[],i=[],l=[],s=[],f=0,c=-1;for(;++c<t.length;){let w=[],b=[],k=-1;for(t[c].length>f&&(f=t[c].length);++k<t[c].length;){let C=ml(t[c][k]);if(e.alignDelimiters!==!1){let x=o(C);b[k]=x,(s[k]===void 0||x>s[k])&&(s[k]=x)}w.push(C)}i[c]=w,l[c]=b}let u=-1;if(typeof r=="object"&&"length"in r)for(;++u<f;)a[u]=Nr(r[u]);else{let w=Nr(r);for(;++u<f;)a[u]=w}u=-1;let h=[],p=[];for(;++u<f;){let w=a[u],b="",k="";w===99?(b=":",k=":"):w===108?b=":":w===114&&(k=":");let C=e.alignDelimiters===!1?1:Math.max(1,s[u]-b.length-k.length),x=b+"-".repeat(C)+k;e.alignDelimiters!==!1&&(C=b.length+C+k.length,C>s[u]&&(s[u]=C),p[u]=C),h[u]=x}i.splice(1,0,h),l.splice(1,0,p),c=-1;let d=[];for(;++c<i.length;){let w=i[c],b=l[c],k=e.fillRows===!1?Math.max(1,i[c===1?0:c].length):f;u=-1;let C=[];for(;++u<k;){let x=w[u]||"",E="",A="";if(e.alignDelimiters!==!1){let S=s[u]-(b[u]||0),L=a[u];if(L===114)E=" ".repeat(S);else if(L===99){let M=S/2;S%2?(E=" ".repeat(M+.5),A=" ".repeat(M-.5)):(E=" ".repeat(M),A=E)}else A=" ".repeat(S)}e.delimiterStart!==!1&&!u&&C.push("|"),e.padding!==!1&&!(e.alignDelimiters===!1&&x==="")&&(e.delimiterStart!==!1||u)&&C.push(" "),e.alignDelimiters!==!1&&C.push(E),C.push(x),e.alignDelimiters!==!1&&C.push(A),e.padding!==!1&&C.push(" "),(e.delimiterEnd!==!1||u!==k-1)&&C.push("|")}d.push(e.delimiterEnd===!1?C.join("").replace(/ +$/,""):C.join(""))}return d.join(`
`)}function ml(t){return t==null?"":String(t)}function Nr(t){let n=typeof t=="string"?t.codePointAt(0):0;return n===67||n===99?99:n===76||n===108?108:n===82||n===114?114:0}var $r={}.hasOwnProperty;function qr(t,n){let e=n||{};function r(o,...a){let i=r.invalid,l=r.handlers;if(o&&$r.call(o,t)){let s=String(o[t]);i=$r.call(l,s)?l[s]:r.unknown}if(i)return i.call(this,o,...a)}return r.handlers=e.handlers||{},r.invalid=e.invalid,r.unknown=e.unknown,r}var dl={}.hasOwnProperty;function kn(t,n){let e=-1,r;if(n.extensions)for(;++e<n.extensions.length;)kn(t,n.extensions[e]);for(r in n)if(dl.call(n,r))switch(r){case"extensions":break;case"unsafe":{Ur(t[r],n[r]);break}case"join":{Ur(t[r],n[r]);break}case"handlers":{gl(t[r],n[r]);break}default:t.options[r]=n[r]}return t}function Ur(t,n){n&&t.push(...n)}function gl(t,n){n&&Object.assign(t,n)}function Vr(t,n,e,r){let o=e.enter("blockquote"),a=e.createTracker(r);a.move("> "),a.shift(2);let i=e.indentLines(e.containerFlow(t,a.current()),kl);return o(),i}function kl(t,n,e){return">"+(e?"":" ")+t}function _e(t,n){return Wr(t,n.inConstruct,!0)&&!Wr(t,n.notInConstruct,!1)}function Wr(t,n,e){if(typeof n=="string"&&(n=[n]),!n||n.length===0)return e;let r=-1;for(;++r<n.length;)if(t.includes(n[r]))return!0;return!1}function xn(t,n,e,r){let o=-1;for(;++o<e.unsafe.length;)if(e.unsafe[o].character===`
`&&_e(e.stack,e.unsafe[o]))return/[ \t]/.test(r.before)?"":" ";return`\\
`}function Qr(t,n){let e=String(t),r=e.indexOf(n),o=r,a=0,i=0;if(typeof n!="string")throw new TypeError("Expected substring");for(;r!==-1;)r===o?++a>i&&(i=a):a=1,o=r+n.length,r=e.indexOf(n,o);return i}function oe(t,n){return!!(n.options.fences===!1&&t.value&&!t.lang&&/[^ \r\n]/.test(t.value)&&!/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(t.value))}function Gr(t){let n=t.options.fence||"`";if(n!=="`"&&n!=="~")throw new Error("Cannot serialize code with `"+n+"` for `options.fence`, expected `` ` `` or `~`");return n}function Zr(t,n,e,r){let o=Gr(e),a=t.value||"",i=o==="`"?"GraveAccent":"Tilde";if(oe(t,e)){let u=e.enter("codeIndented"),h=e.indentLines(a,xl);return u(),h}let l=e.createTracker(r),s=o.repeat(Math.max(Qr(a,o)+1,3)),f=e.enter("codeFenced"),c=l.move(s);if(t.lang){let u=e.enter(`codeFencedLang${i}`);c+=l.move(e.safe(t.lang,{before:c,after:" ",encode:["`"],...l.current()})),u()}if(t.lang&&t.meta){let u=e.enter(`codeFencedMeta${i}`);c+=l.move(" "),c+=l.move(e.safe(t.meta,{before:c,after:`
`,encode:["`"],...l.current()})),u()}return c+=l.move(`
`),a&&(c+=l.move(a+`
`)),c+=l.move(s),f(),c}function xl(t,n,e){return(e?"":"    ")+t}function $t(t){let n=t.options.quote||'"';if(n!=='"'&&n!=="'")throw new Error("Cannot serialize title with `"+n+"` for `options.quote`, expected `\"`, or `'`");return n}function Yr(t,n,e,r){let o=$t(e),a=o==='"'?"Quote":"Apostrophe",i=e.enter("definition"),l=e.enter("label"),s=e.createTracker(r),f=s.move("[");return f+=s.move(e.safe(e.associationId(t),{before:f,after:"]",...s.current()})),f+=s.move("]: "),l(),!t.url||/[\0- \u007F]/.test(t.url)?(l=e.enter("destinationLiteral"),f+=s.move("<"),f+=s.move(e.safe(t.url,{before:f,after:">",...s.current()})),f+=s.move(">")):(l=e.enter("destinationRaw"),f+=s.move(e.safe(t.url,{before:f,after:t.title?" ":`
`,...s.current()}))),l(),t.title&&(l=e.enter(`title${a}`),f+=s.move(" "+o),f+=s.move(e.safe(t.title,{before:f,after:o,...s.current()})),f+=s.move(o),l()),i(),f}function Xr(t){let n=t.options.emphasis||"*";if(n!=="*"&&n!=="_")throw new Error("Cannot serialize emphasis with `"+n+"` for `options.emphasis`, expected `*`, or `_`");return n}function et(t){return"&#x"+t.toString(16).toUpperCase()+";"}function qt(t,n,e){let r=kt(t),o=kt(n);return r===void 0?o===void 0?e==="_"?{inside:!0,outside:!0}:{inside:!1,outside:!1}:o===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?o===void 0?{inside:!1,outside:!1}:o===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:o===void 0?{inside:!1,outside:!1}:o===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}wn.peek=wl;function wn(t,n,e,r){let o=Xr(e),a=e.enter("emphasis"),i=e.createTracker(r),l=i.move(o),s=i.move(e.containerPhrasing(t,{after:o,before:l,...i.current()})),f=s.charCodeAt(0),c=qt(r.before.charCodeAt(r.before.length-1),f,o);c.inside&&(s=et(f)+s.slice(1));let u=s.charCodeAt(s.length-1),h=qt(r.after.charCodeAt(0),u,o);h.inside&&(s=s.slice(0,-1)+et(u));let p=i.move(o);return a(),e.attentionEncodeSurroundingInfo={after:h.outside,before:c.outside},l+s+p}function wl(t,n,e){return e.options.emphasis||"*"}function ae(t,n,e,r){let o,a,i;typeof e=="function"||e&&typeof e=="object"?(o=n,a=e,i=r):(a=n,i=e),typeof a=="function"?Ht(t,o,bn(a),i):Ht(t,o,bl(a),i)}function bl(t){return!t||typeof t!="object"?t:{enter:typeof t.enter=="function"?bn(t.enter):t.enter,exit:typeof t.exit=="function"?bn(t.exit):t.exit}}function bn(t){return n;function n(e,r,o){return t(e,o,r[r.length-1])}}function Te(t,n){let e=!1;return ae(t,function(r){if("value"in r&&/\r?\n|\r/.test(r.value)||r.type==="break")return e=!0,ut}),!!((!t.depth||t.depth<3)&&dt(t)&&(n.options.setext||e))}function Jr(t,n,e,r){let o=Math.max(Math.min(6,t.depth||1),1),a=e.createTracker(r);if(Te(t,e)){let c=e.enter("headingSetext"),u=e.enter("phrasing"),h=e.containerPhrasing(t,{...a.current(),before:`
`,after:`
`});return u(),c(),h+`
`+(o===1?"=":"-").repeat(h.length-(Math.max(h.lastIndexOf("\r"),h.lastIndexOf(`
`))+1))}let i="#".repeat(o),l=e.enter("headingAtx"),s=e.enter("phrasing");a.move(i+" ");let f=e.containerPhrasing(t,{before:"# ",after:`
`,...a.current()});return/^[\t ]/.test(f)&&(f=et(f.charCodeAt(0))+f.slice(1)),f=f?i+" "+f:i,e.options.closeAtx&&(f+=" "+i),s(),l(),f}yn.peek=yl;function yn(t){return t.value||""}function yl(){return"<"}Sn.peek=Sl;function Sn(t,n,e,r){let o=$t(e),a=o==='"'?"Quote":"Apostrophe",i=e.enter("image"),l=e.enter("label"),s=e.createTracker(r),f=s.move("![");return f+=s.move(e.safe(t.alt,{before:f,after:"]",...s.current()})),f+=s.move("]("),l(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(l=e.enter("destinationLiteral"),f+=s.move("<"),f+=s.move(e.safe(t.url,{before:f,after:">",...s.current()})),f+=s.move(">")):(l=e.enter("destinationRaw"),f+=s.move(e.safe(t.url,{before:f,after:t.title?" ":")",...s.current()}))),l(),t.title&&(l=e.enter(`title${a}`),f+=s.move(" "+o),f+=s.move(e.safe(t.title,{before:f,after:o,...s.current()})),f+=s.move(o),l()),f+=s.move(")"),i(),f}function Sl(){return"!"}Cn.peek=Cl;function Cn(t,n,e,r){let o=t.referenceType,a=e.enter("imageReference"),i=e.enter("label"),l=e.createTracker(r),s=l.move("!["),f=e.safe(t.alt,{before:s,after:"]",...l.current()});s+=l.move(f+"]["),i();let c=e.stack;e.stack=[],i=e.enter("reference");let u=e.safe(e.associationId(t),{before:s,after:"]",...l.current()});return i(),e.stack=c,a(),o==="full"||!f||f!==u?s+=l.move(u+"]"):o==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function Cl(){return"!"}In.peek=Il;function In(t,n,e){let r=t.value||"",o="`",a=-1;for(;new RegExp("(^|[^`])"+o+"([^`]|$)").test(r);)o+="`";for(/[^ \r\n]/.test(r)&&(/^[ \r\n]/.test(r)&&/[ \r\n]$/.test(r)||/^`|`$/.test(r))&&(r=" "+r+" ");++a<e.unsafe.length;){let i=e.unsafe[a],l=e.compilePattern(i),s;if(i.atBreak)for(;s=l.exec(r);){let f=s.index;r.charCodeAt(f)===10&&r.charCodeAt(f-1)===13&&f--,r=r.slice(0,f)+" "+r.slice(s.index+1)}}return o+r+o}function Il(){return"`"}function En(t,n){let e=dt(t);return!!(!n.options.resourceLink&&t.url&&!t.title&&t.children&&t.children.length===1&&t.children[0].type==="text"&&(e===t.url||"mailto:"+e===t.url)&&/^[a-z][a-z+.-]+:/i.test(t.url)&&!/[\0- <>\u007F]/.test(t.url))}_n.peek=El;function _n(t,n,e,r){let o=$t(e),a=o==='"'?"Quote":"Apostrophe",i=e.createTracker(r),l,s;if(En(t,e)){let c=e.stack;e.stack=[],l=e.enter("autolink");let u=i.move("<");return u+=i.move(e.containerPhrasing(t,{before:u,after:">",...i.current()})),u+=i.move(">"),l(),e.stack=c,u}l=e.enter("link"),s=e.enter("label");let f=i.move("[");return f+=i.move(e.containerPhrasing(t,{before:f,after:"](",...i.current()})),f+=i.move("]("),s(),!t.url&&t.title||/[\0- \u007F]/.test(t.url)?(s=e.enter("destinationLiteral"),f+=i.move("<"),f+=i.move(e.safe(t.url,{before:f,after:">",...i.current()})),f+=i.move(">")):(s=e.enter("destinationRaw"),f+=i.move(e.safe(t.url,{before:f,after:t.title?" ":")",...i.current()}))),s(),t.title&&(s=e.enter(`title${a}`),f+=i.move(" "+o),f+=i.move(e.safe(t.title,{before:f,after:o,...i.current()})),f+=i.move(o),s()),f+=i.move(")"),l(),f}function El(t,n,e){return En(t,e)?"<":"["}Tn.peek=_l;function Tn(t,n,e,r){let o=t.referenceType,a=e.enter("linkReference"),i=e.enter("label"),l=e.createTracker(r),s=l.move("["),f=e.containerPhrasing(t,{before:s,after:"]",...l.current()});s+=l.move(f+"]["),i();let c=e.stack;e.stack=[],i=e.enter("reference");let u=e.safe(e.associationId(t),{before:s,after:"]",...l.current()});return i(),e.stack=c,a(),o==="full"||!f||f!==u?s+=l.move(u+"]"):o==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function _l(){return"["}function Ut(t){let n=t.options.bullet||"*";if(n!=="*"&&n!=="+"&&n!=="-")throw new Error("Cannot serialize items with `"+n+"` for `options.bullet`, expected `*`, `+`, or `-`");return n}function Kr(t){let n=Ut(t),e=t.options.bulletOther;if(!e)return n==="*"?"-":"*";if(e!=="*"&&e!=="+"&&e!=="-")throw new Error("Cannot serialize items with `"+e+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(e===n)throw new Error("Expected `bullet` (`"+n+"`) and `bulletOther` (`"+e+"`) to be different");return e}function ti(t){let n=t.options.bulletOrdered||".";if(n!=="."&&n!==")")throw new Error("Cannot serialize items with `"+n+"` for `options.bulletOrdered`, expected `.` or `)`");return n}function Ae(t){let n=t.options.rule||"*";if(n!=="*"&&n!=="-"&&n!=="_")throw new Error("Cannot serialize rules with `"+n+"` for `options.rule`, expected `*`, `-`, or `_`");return n}function ei(t,n,e,r){let o=e.enter("list"),a=e.bulletCurrent,i=t.ordered?ti(e):Ut(e),l=t.ordered?i==="."?")":".":Kr(e),s=n&&e.bulletLastUsed?i===e.bulletLastUsed:!1;if(!t.ordered){let c=t.children?t.children[0]:void 0;if((i==="*"||i==="-")&&c&&(!c.children||!c.children[0])&&e.stack[e.stack.length-1]==="list"&&e.stack[e.stack.length-2]==="listItem"&&e.stack[e.stack.length-3]==="list"&&e.stack[e.stack.length-4]==="listItem"&&e.indexStack[e.indexStack.length-1]===0&&e.indexStack[e.indexStack.length-2]===0&&e.indexStack[e.indexStack.length-3]===0&&(s=!0),Ae(e)===i&&c){let u=-1;for(;++u<t.children.length;){let h=t.children[u];if(h&&h.type==="listItem"&&h.children&&h.children[0]&&h.children[0].type==="thematicBreak"){s=!0;break}}}}s&&(i=l),e.bulletCurrent=i;let f=e.containerFlow(t,r);return e.bulletLastUsed=i,e.bulletCurrent=a,o(),f}function ni(t){let n=t.options.listItemIndent||"one";if(n!=="tab"&&n!=="one"&&n!=="mixed")throw new Error("Cannot serialize items with `"+n+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return n}function ri(t,n,e,r){let o=ni(e),a=e.bulletCurrent||Ut(e);n&&n.type==="list"&&n.ordered&&(a=(typeof n.start=="number"&&n.start>-1?n.start:1)+(e.options.incrementListMarker===!1?0:n.children.indexOf(t))+a);let i=a.length+1;(o==="tab"||o==="mixed"&&(n&&n.type==="list"&&n.spread||t.spread))&&(i=Math.ceil(i/4)*4);let l=e.createTracker(r);l.move(a+" ".repeat(i-a.length)),l.shift(i);let s=e.enter("listItem"),f=e.indentLines(e.containerFlow(t,l.current()),c);return s(),f;function c(u,h,p){return h?(p?"":" ".repeat(i))+u:(p?a:a+" ".repeat(i-a.length))+u}}function ii(t,n,e,r){let o=e.enter("paragraph"),a=e.enter("phrasing"),i=e.containerPhrasing(t,r);return a(),o(),i}var An=Ct(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);function oi(t,n,e,r){return(t.children.some(function(i){return An(i)})?e.containerPhrasing:e.containerFlow).call(e,t,r)}function ai(t){let n=t.options.strong||"*";if(n!=="*"&&n!=="_")throw new Error("Cannot serialize strong with `"+n+"` for `options.strong`, expected `*`, or `_`");return n}Fn.peek=Tl;function Fn(t,n,e,r){let o=ai(e),a=e.enter("strong"),i=e.createTracker(r),l=i.move(o+o),s=i.move(e.containerPhrasing(t,{after:o,before:l,...i.current()})),f=s.charCodeAt(0),c=qt(r.before.charCodeAt(r.before.length-1),f,o);c.inside&&(s=et(f)+s.slice(1));let u=s.charCodeAt(s.length-1),h=qt(r.after.charCodeAt(0),u,o);h.inside&&(s=s.slice(0,-1)+et(u));let p=i.move(o+o);return a(),e.attentionEncodeSurroundingInfo={after:h.outside,before:c.outside},l+s+p}function Tl(t,n,e){return e.options.strong||"*"}function li(t,n,e,r){return e.safe(t.value,r)}function si(t){let n=t.options.ruleRepetition||3;if(n<3)throw new Error("Cannot serialize rules with repetition `"+n+"` for `options.ruleRepetition`, expected `3` or more");return n}function ui(t,n,e){let r=(Ae(e)+(e.options.ruleSpaces?" ":"")).repeat(si(e));return e.options.ruleSpaces?r.slice(0,-1):r}var vt={blockquote:Vr,break:xn,code:Zr,definition:Yr,emphasis:wn,hardBreak:xn,heading:Jr,html:yn,image:Sn,imageReference:Cn,inlineCode:In,link:_n,linkReference:Tn,list:ei,listItem:ri,paragraph:ii,root:oi,strong:Fn,text:li,thematicBreak:ui};var ci=[Al];function Al(t,n,e,r){if(n.type==="code"&&oe(n,r)&&(t.type==="list"||t.type===n.type&&oe(t,r)))return!1;if("spread"in e&&typeof e.spread=="boolean")return t.type==="paragraph"&&(t.type===n.type||n.type==="definition"||n.type==="heading"&&Te(n,r))?void 0:e.spread?1:0}var Mt=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"],fi=[{character:"	",after:"[\\r\\n]",inConstruct:"phrasing"},{character:"	",before:"[\\r\\n]",inConstruct:"phrasing"},{character:"	",inConstruct:["codeFencedLangGraveAccent","codeFencedLangTilde"]},{character:"\r",inConstruct:["codeFencedLangGraveAccent","codeFencedLangTilde","codeFencedMetaGraveAccent","codeFencedMetaTilde","destinationLiteral","headingAtx"]},{character:`
`,inConstruct:["codeFencedLangGraveAccent","codeFencedLangTilde","codeFencedMetaGraveAccent","codeFencedMetaTilde","destinationLiteral","headingAtx"]},{character:" ",after:"[\\r\\n]",inConstruct:"phrasing"},{character:" ",before:"[\\r\\n]",inConstruct:"phrasing"},{character:" ",inConstruct:["codeFencedLangGraveAccent","codeFencedLangTilde"]},{character:"!",after:"\\[",inConstruct:"phrasing",notInConstruct:Mt},{character:'"',inConstruct:"titleQuote"},{atBreak:!0,character:"#"},{character:"#",inConstruct:"headingAtx",after:`(?:[\r
]|$)`},{character:"&",after:"[#A-Za-z]",inConstruct:"phrasing"},{character:"'",inConstruct:"titleApostrophe"},{character:"(",inConstruct:"destinationRaw"},{before:"\\]",character:"(",inConstruct:"phrasing",notInConstruct:Mt},{atBreak:!0,before:"\\d+",character:")"},{character:")",inConstruct:"destinationRaw"},{atBreak:!0,character:"*",after:`(?:[ 	\r
*])`},{character:"*",inConstruct:"phrasing",notInConstruct:Mt},{atBreak:!0,character:"+",after:`(?:[ 	\r
])`},{atBreak:!0,character:"-",after:`(?:[ 	\r
-])`},{atBreak:!0,before:"\\d+",character:".",after:`(?:[ 	\r
]|$)`},{atBreak:!0,character:"<",after:"[!/?A-Za-z]"},{character:"<",after:"[!/?A-Za-z]",inConstruct:"phrasing",notInConstruct:Mt},{character:"<",inConstruct:"destinationLiteral"},{atBreak:!0,character:"="},{atBreak:!0,character:">"},{character:">",inConstruct:"destinationLiteral"},{atBreak:!0,character:"["},{character:"[",inConstruct:"phrasing",notInConstruct:Mt},{character:"[",inConstruct:["label","reference"]},{character:"\\",after:"[\\r\\n]",inConstruct:"phrasing"},{character:"]",inConstruct:["label","reference"]},{atBreak:!0,character:"_"},{character:"_",inConstruct:"phrasing",notInConstruct:Mt},{atBreak:!0,character:"`"},{character:"`",inConstruct:["codeFencedLangGraveAccent","codeFencedMetaGraveAccent"]},{character:"`",inConstruct:"phrasing",notInConstruct:Mt},{atBreak:!0,character:"~"}];function hi(t){return t.label||!t.identifier?t.label||"":Ce(t.identifier)}function pi(t){if(!t._compiled){let n=(t.atBreak?"[\\r\\n][\\t ]*":"")+(t.before?"(?:"+t.before+")":"");t._compiled=new RegExp((n?"("+n+")":"")+(/[|\\{}()[\]^$+*?.-]/.test(t.character)?"\\":"")+t.character+(t.after?"(?:"+t.after+")":""),"g")}return t._compiled}function mi(t,n,e){let r=n.indexStack,o=t.children||[],a=[],i=-1,l=e.before,s;r.push(-1);let f=n.createTracker(e);for(;++i<o.length;){let c=o[i],u;if(r[r.length-1]=i,i+1<o.length){let d=n.handle.handlers[o[i+1].type];d&&d.peek&&(d=d.peek),u=d?d(o[i+1],t,n,{before:"",after:"",...f.current()}).charAt(0):""}else u=e.after;a.length>0&&(l==="\r"||l===`
`)&&c.type==="html"&&(a[a.length-1]=a[a.length-1].replace(/(\r?\n|\r)$/," "),l=" ",f=n.createTracker(e),f.move(a.join("")));let h=n.handle(c,t,n,{...f.current(),after:u,before:l});s&&s===h.slice(0,1)&&(h=et(s.charCodeAt(0))+h.slice(1));let p=n.attentionEncodeSurroundingInfo;n.attentionEncodeSurroundingInfo=void 0,s=void 0,p&&(a.length>0&&p.before&&l===a[a.length-1].slice(-1)&&(a[a.length-1]=a[a.length-1].slice(0,-1)+et(l.charCodeAt(0))),p.after&&(s=u)),f.move(h),a.push(h),l=h.slice(-1)}return r.pop(),a.join("")}function di(t,n,e){let r=n.indexStack,o=t.children||[],a=n.createTracker(e),i=[],l=-1;for(r.push(-1);++l<o.length;){let s=o[l];r[r.length-1]=l,i.push(a.move(n.handle(s,t,n,{before:`
`,after:`
`,...a.current()}))),s.type!=="list"&&(n.bulletLastUsed=void 0),l<o.length-1&&i.push(a.move(Fl(s,o[l+1],t,n)))}return r.pop(),i.join("")}function Fl(t,n,e,r){let o=r.join.length;for(;o--;){let a=r.join[o](t,n,e,r);if(a===!0||a===1)break;if(typeof a=="number")return`
`.repeat(1+a);if(a===!1)return`

<!---->

`}return`

`}var Ll=/\r?\n|\r/g;function gi(t,n){let e=[],r=0,o=0,a;for(;a=Ll.exec(t);)i(t.slice(r,a.index)),e.push(a[0]),r=a.index+a[0].length,o++;return i(t.slice(r)),e.join("");function i(l){e.push(n(l,o,!l))}}function xi(t,n,e){let r=(e.before||"")+(n||"")+(e.after||""),o=[],a=[],i={},l=-1;for(;++l<t.unsafe.length;){let c=t.unsafe[l];if(!_e(t.stack,c))continue;let u=t.compilePattern(c),h;for(;h=u.exec(r);){let p="before"in c||!!c.atBreak,d="after"in c,w=h.index+(p?h[1].length:0);o.includes(w)?(i[w].before&&!p&&(i[w].before=!1),i[w].after&&!d&&(i[w].after=!1)):(o.push(w),i[w]={before:p,after:d})}}o.sort(zl);let s=e.before?e.before.length:0,f=r.length-(e.after?e.after.length:0);for(l=-1;++l<o.length;){let c=o[l];c<s||c>=f||c+1<f&&o[l+1]===c+1&&i[c].after&&!i[c+1].before&&!i[c+1].after||o[l-1]===c-1&&i[c].before&&!i[c-1].before&&!i[c-1].after||(s!==c&&a.push(ki(r.slice(s,c),"\\")),s=c,/[!-/:-@[-`{-~]/.test(r.charAt(c))&&(!e.encode||!e.encode.includes(r.charAt(c)))?a.push("\\"):(a.push(et(r.charCodeAt(c))),s++))}return a.push(ki(r.slice(s,f),e.after)),a.join("")}function zl(t,n){return t-n}function ki(t,n){let e=/\\(?=[!-/:-@[-`{-~])/g,r=[],o=[],a=t+n,i=-1,l=0,s;for(;s=e.exec(a);)r.push(s.index);for(;++i<r.length;)l!==r[i]&&o.push(t.slice(l,r[i])),o.push("\\"),l=r[i];return o.push(t.slice(l)),o.join("")}function wi(t){let n=t||{},e=n.now||{},r=n.lineShift||0,o=e.line||1,a=e.column||1;return{move:s,current:i,shift:l};function i(){return{now:{line:o,column:a},lineShift:r}}function l(f){r+=f}function s(f){let c=f||"",u=c.split(/\r?\n|\r/g),h=u[u.length-1];return o+=u.length-1,a=u.length===1?a+h.length:1+h.length+r,c}}function Ln(t,n){let e=n||{},r={associationId:hi,containerPhrasing:Dl,containerFlow:Bl,createTracker:wi,compilePattern:pi,enter:a,handlers:{...vt},handle:void 0,indentLines:gi,indexStack:[],join:[...ci],options:{},safe:Rl,stack:[],unsafe:[...fi]};kn(r,e),r.options.tightDefinitions&&r.join.push(Ml),r.handle=qr("type",{invalid:Pl,unknown:vl,handlers:r.handlers});let o=r.handle(t,void 0,r,{before:`
`,after:`
`,now:{line:1,column:1},lineShift:0});return o&&o.charCodeAt(o.length-1)!==10&&o.charCodeAt(o.length-1)!==13&&(o+=`
`),o;function a(i){return r.stack.push(i),l;function l(){r.stack.pop()}}}function Pl(t){throw new Error("Cannot handle value `"+t+"`, expected node")}function vl(t){let n=t;throw new Error("Cannot handle unknown node `"+n.type+"`")}function Ml(t,n){if(t.type==="definition"&&t.type===n.type)return 0}function Dl(t,n){return mi(t,this,n)}function Bl(t,n){return di(t,this,n)}function Rl(t,n){return xi(this,t,n)}function Pn(){return{enter:{table:Ol,tableData:bi,tableHeader:bi,tableRow:Nl},exit:{codeText:Hl,table:jl,tableData:zn,tableHeader:zn,tableRow:zn}}}function Ol(t){let n=t._align;this.enter({type:"table",align:n.map(function(e){return e==="none"?null:e}),children:[],position:void 0},t),this.data.inTable=!0}function jl(t){this.exit(t),this.data.inTable=void 0}function Nl(t){this.enter({type:"tableRow",children:[],position:void 0},t)}function zn(t){this.exit(t)}function bi(t){this.enter({type:"tableCell",children:[],position:void 0},t)}function Hl(t){let n=this.resume();this.data.inTable&&(n=n.replace(/\\([\\|])/g,$l));let e=this.stack[this.stack.length-1];e.type,e.value=n,this.exit(t)}function $l(t,n){return n==="|"?n:t}function vn(t){let n=t||{},{tableCellPadding:e,tablePipeAlign:r,stringLength:o}=n,a=e?" ":"|";return{handlers:{inlineCode:h,table:i,tableCell:s,tableRow:l},join:[ql],unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}]};function i(p,d,w,b){let k=c(p,w,b),C=k[0];if(C){let x=p.align?p.align.length:0,E=-1;if(!x)for(;++E<k.length;)k[E].length>x&&(x=k[E].length);for(;C.length<x;)C.push("")}return f(k,p.align)}function l(p,d,w,b){let k=u(p,w,b),C=f([k]);return C.slice(0,C.indexOf(`
`))}function s(p,d,w,b){let k=w.enter("tableCell"),C=w.enter("phrasing"),x=w.containerPhrasing(p,{...b,before:a,after:a});return C(),k(),x}function f(p,d){return Hr(p,{align:d,alignDelimiters:r,fillRows:!1,padding:e,stringLength:o})}function c(p,d,w){let{children:b}=p,k=-1,C=[],x=d.enter("table");for(;++k<b.length;)C[k]=u(b[k],d,w);return x(),C}function u(p,d,w){let{children:b}=p,k=-1,C=[],x=d.enter("tableRow");for(;++k<b.length;)C[k]=s(b[k],p,d,w);return x(),C}function h(p,d,w){let b=vt.inlineCode(p,d,w);if(!w.stack.includes("tableCell"))return b;let k=[],C=0,x=b.indexOf("|");for(;x!==-1;){let E=x;for(;E>C&&b.charCodeAt(E-1)===92;)E--;k.push(b.slice(C,x)),(x-E)%2===0&&k.push("\\"),C=x,x=b.indexOf("|",x+1)}return k.push(b.slice(C)),k.join("")}}function ql(t,n,e,r){if(t.type==="table"&&e.type==="listItem"&&e.spread===!1&&(n.type==="definition"||n.type==="heading"&&Ul(n,r)||n.type==="paragraph"||n.type==="table"))return 1}function Ul(t,n){let e=!1;return ae(t,function(r){if(r.type==="break"||"value"in r&&/\r?\n|\r/.test(r.value))return e=!0,ut}),!!((!t.depth||t.depth<3)&&dt(t)&&(n.options.setext||e))}function Mn(){return{exit:{taskListCheckValueChecked:yi,taskListCheckValueUnchecked:yi,paragraph:Vl}}}function Dn(){return{unsafe:[{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{listItem:Wl}}}function yi(t){let n=this.stack[this.stack.length-2];n.type,n.checked=t.type==="taskListCheckValueChecked"}function Vl(t){let n=this.stack[this.stack.length-2];if(n&&n.type==="listItem"&&typeof n.checked=="boolean"){let e=this.stack[this.stack.length-1];e.type;let r=e.children[0];if(r&&r.type==="text"){let o=n.children,a=-1,i;for(;++a<o.length;){let l=o[a];if(l.type==="paragraph"){i=l;break}}i===e&&(r.value=r.value.slice(1),r.value.length===0?e.children.shift():e.position&&r.position&&typeof r.position.start.offset=="number"&&(r.position.start.column++,r.position.start.offset++,e.position.start=Object.assign({},r.position.start)))}}this.exit(t)}function Wl(t,n,e,r){let o=t.children[0],a=typeof t.checked=="boolean"&&o&&o.type==="paragraph",i="["+(t.checked?"x":" ")+"] ",l=e.createTracker(r);a&&l.move(i);let s=vt.listItem(t,n,e,{...r,...l.current()});return a&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,f)),s;function f(c){return c+i}}function Bn(){return[cn(),hn(),mn(),Pn(),Mn()]}function Rn(t){return{extensions:[fn(),pn(t),dn(),vn(t),Dn()]}}var Ql={tokenize:Jl,partial:!0},Si={tokenize:Kl,partial:!0},Ci={tokenize:ts,partial:!0},Ii={tokenize:es,partial:!0},Gl={tokenize:ns,partial:!0},Ei={name:"wwwAutolink",tokenize:Yl,previous:Ti},_i={name:"protocolAutolink",tokenize:Xl,previous:Ai},xt={name:"emailAutolink",tokenize:Zl,previous:Fi},ct={};function jn(){return{text:ct}}var Dt=48;for(;Dt<123;)ct[Dt]=xt,Dt++,Dt===58?Dt=65:Dt===91&&(Dt=97);ct[43]=xt;ct[45]=xt;ct[46]=xt;ct[95]=xt;ct[72]=[xt,_i];ct[104]=[xt,_i];ct[87]=[xt,Ei];ct[119]=[xt,Ei];function Zl(t,n,e){let r=this,o,a;return i;function i(u){return!On(u)||!Fi.call(r,r.previous)||Nn(r.events)?e(u):(t.enter("literalAutolink"),t.enter("literalAutolinkEmail"),l(u))}function l(u){return On(u)?(t.consume(u),l):u===64?(t.consume(u),s):e(u)}function s(u){return u===46?t.check(Gl,c,f)(u):u===45||u===95||Q(u)?(a=!0,t.consume(u),s):c(u)}function f(u){return t.consume(u),o=!0,s}function c(u){return a&&o&&W(r.previous)?(t.exit("literalAutolinkEmail"),t.exit("literalAutolink"),n(u)):e(u)}}function Yl(t,n,e){let r=this;return o;function o(i){return i!==87&&i!==119||!Ti.call(r,r.previous)||Nn(r.events)?e(i):(t.enter("literalAutolink"),t.enter("literalAutolinkWww"),t.check(Ql,t.attempt(Si,t.attempt(Ci,a),e),e)(i))}function a(i){return t.exit("literalAutolinkWww"),t.exit("literalAutolink"),n(i)}}function Xl(t,n,e){let r=this,o="",a=!1;return i;function i(u){return(u===72||u===104)&&Ai.call(r,r.previous)&&!Nn(r.events)?(t.enter("literalAutolink"),t.enter("literalAutolinkHttp"),o+=String.fromCodePoint(u),t.consume(u),l):e(u)}function l(u){if(W(u)&&o.length<5)return o+=String.fromCodePoint(u),t.consume(u),l;if(u===58){let h=o.toLowerCase();if(h==="http"||h==="https")return t.consume(u),s}return e(u)}function s(u){return u===47?(t.consume(u),a?f:(a=!0,s)):e(u)}function f(u){return u===null||Tt(u)||j(u)||lt(u)||At(u)?e(u):t.attempt(Si,t.attempt(Ci,c),e)(u)}function c(u){return t.exit("literalAutolinkHttp"),t.exit("literalAutolink"),n(u)}}function Jl(t,n,e){let r=0;return o;function o(i){return(i===87||i===119)&&r<3?(r++,t.consume(i),o):i===46&&r===3?(t.consume(i),a):e(i)}function a(i){return i===null?e(i):n(i)}}function Kl(t,n,e){let r,o,a;return i;function i(f){return f===46||f===95?t.check(Ii,s,l)(f):f===null||j(f)||lt(f)||f!==45&&At(f)?s(f):(a=!0,t.consume(f),i)}function l(f){return f===95?r=!0:(o=r,r=void 0),t.consume(f),i}function s(f){return o||r||!a?e(f):n(f)}}function ts(t,n){let e=0,r=0;return o;function o(i){return i===40?(e++,t.consume(i),o):i===41&&r<e?a(i):i===33||i===34||i===38||i===39||i===41||i===42||i===44||i===46||i===58||i===59||i===60||i===63||i===93||i===95||i===126?t.check(Ii,n,a)(i):i===null||j(i)||lt(i)?n(i):(t.consume(i),o)}function a(i){return i===41&&r++,t.consume(i),o}}function es(t,n,e){return r;function r(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(t.consume(l),r):l===38?(t.consume(l),a):l===93?(t.consume(l),o):l===60||l===null||j(l)||lt(l)?n(l):e(l)}function o(l){return l===null||l===40||l===91||j(l)||lt(l)?n(l):r(l)}function a(l){return W(l)?i(l):e(l)}function i(l){return l===59?(t.consume(l),r):W(l)?(t.consume(l),i):e(l)}}function ns(t,n,e){return r;function r(a){return t.consume(a),o}function o(a){return Q(a)?e(a):n(a)}}function Ti(t){return t===null||t===40||t===42||t===95||t===91||t===93||t===126||j(t)}function Ai(t){return!W(t)}function Fi(t){return!(t===47||On(t))}function On(t){return t===43||t===45||t===46||t===95||Q(t)}function Nn(t){let n=t.length,e=!1;for(;n--;){let r=t[n][1];if((r.type==="labelLink"||r.type==="labelImage")&&!r._balanced){e=!0;break}if(r._gfmAutolinkLiteralWalkedInto){e=!1;break}}return t.length>0&&!e&&(t[t.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),e}var rs={tokenize:cs,partial:!0};function Hn(){return{document:{91:{name:"gfmFootnoteDefinition",tokenize:ls,continuation:{tokenize:ss},exit:us}},text:{91:{name:"gfmFootnoteCall",tokenize:as},93:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:is,resolveTo:os}}}}function is(t,n,e){let r=this,o=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),i;for(;o--;){let s=r.events[o][1];if(s.type==="labelImage"){i=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!i||!i._balanced)return e(s);let f=Y(r.sliceSerialize({start:i.end,end:r.now()}));return f.codePointAt(0)!==94||!a.includes(f.slice(1))?e(s):(t.enter("gfmFootnoteCallLabelMarker"),t.consume(s),t.exit("gfmFootnoteCallLabelMarker"),n(s))}}function os(t,n){let e=t.length,r;for(;e--;)if(t[e][1].type==="labelImage"&&t[e][0]==="enter"){r=t[e][1];break}t[e+1][1].type="data",t[e+3][1].type="gfmFootnoteCallLabelMarker";let o={type:"gfmFootnoteCall",start:Object.assign({},t[e+3][1].start),end:Object.assign({},t[t.length-1][1].end)},a={type:"gfmFootnoteCallMarker",start:Object.assign({},t[e+3][1].end),end:Object.assign({},t[e+3][1].end)};a.end.column++,a.end.offset++,a.end._bufferIndex++;let i={type:"gfmFootnoteCallString",start:Object.assign({},a.end),end:Object.assign({},t[t.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},i.start),end:Object.assign({},i.end)},s=[t[e+1],t[e+2],["enter",o,n],t[e+3],t[e+4],["enter",a,n],["exit",a,n],["enter",i,n],["enter",l,n],["exit",l,n],["exit",i,n],t[t.length-2],t[t.length-1],["exit",o,n]];return t.splice(e,t.length-e+1,...s),t}function as(t,n,e){let r=this,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,i;return l;function l(u){return t.enter("gfmFootnoteCall"),t.enter("gfmFootnoteCallLabelMarker"),t.consume(u),t.exit("gfmFootnoteCallLabelMarker"),s}function s(u){return u!==94?e(u):(t.enter("gfmFootnoteCallMarker"),t.consume(u),t.exit("gfmFootnoteCallMarker"),t.enter("gfmFootnoteCallString"),t.enter("chunkString").contentType="string",f)}function f(u){if(a>999||u===93&&!i||u===null||u===91||j(u))return e(u);if(u===93){t.exit("chunkString");let h=t.exit("gfmFootnoteCallString");return o.includes(Y(r.sliceSerialize(h)))?(t.enter("gfmFootnoteCallLabelMarker"),t.consume(u),t.exit("gfmFootnoteCallLabelMarker"),t.exit("gfmFootnoteCall"),n):e(u)}return j(u)||(i=!0),a++,t.consume(u),u===92?c:f}function c(u){return u===91||u===92||u===93?(t.consume(u),a++,f):f(u)}}function ls(t,n,e){let r=this,o=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,i=0,l;return s;function s(d){return t.enter("gfmFootnoteDefinition")._container=!0,t.enter("gfmFootnoteDefinitionLabel"),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(d),t.exit("gfmFootnoteDefinitionLabelMarker"),f}function f(d){return d===94?(t.enter("gfmFootnoteDefinitionMarker"),t.consume(d),t.exit("gfmFootnoteDefinitionMarker"),t.enter("gfmFootnoteDefinitionLabelString"),t.enter("chunkString").contentType="string",c):e(d)}function c(d){if(i>999||d===93&&!l||d===null||d===91||j(d))return e(d);if(d===93){t.exit("chunkString");let w=t.exit("gfmFootnoteDefinitionLabelString");return a=Y(r.sliceSerialize(w)),t.enter("gfmFootnoteDefinitionLabelMarker"),t.consume(d),t.exit("gfmFootnoteDefinitionLabelMarker"),t.exit("gfmFootnoteDefinitionLabel"),h}return j(d)||(l=!0),i++,t.consume(d),d===92?u:c}function u(d){return d===91||d===92||d===93?(t.consume(d),i++,c):c(d)}function h(d){return d===58?(t.enter("definitionMarker"),t.consume(d),t.exit("definitionMarker"),o.includes(a)||o.push(a),P(t,p,"gfmFootnoteDefinitionWhitespace")):e(d)}function p(d){return n(d)}}function ss(t,n,e){return t.check(st,n,t.attempt(rs,n,e))}function us(t){t.exit("gfmFootnoteDefinition")}function cs(t,n,e){let r=this;return P(t,o,"gfmFootnoteDefinitionIndent",5);function o(a){let i=r.events[r.events.length-1];return i&&i[1].type==="gfmFootnoteDefinitionIndent"&&i[2].sliceSerialize(i[1],!0).length===4?n(a):e(a)}}function $n(t){let e=(t||{}).singleTilde,r={name:"strikethrough",tokenize:a,resolveAll:o};return e==null&&(e=!0),{text:{126:r},insideSpan:{null:[r]},attentionMarkers:{null:[126]}};function o(i,l){let s=-1;for(;++s<i.length;)if(i[s][0]==="enter"&&i[s][1].type==="strikethroughSequenceTemporary"&&i[s][1]._close){let f=s;for(;f--;)if(i[f][0]==="exit"&&i[f][1].type==="strikethroughSequenceTemporary"&&i[f][1]._open&&i[s][1].end.offset-i[s][1].start.offset===i[f][1].end.offset-i[f][1].start.offset){i[s][1].type="strikethroughSequence",i[f][1].type="strikethroughSequence";let c={type:"strikethrough",start:Object.assign({},i[f][1].start),end:Object.assign({},i[s][1].end)},u={type:"strikethroughText",start:Object.assign({},i[f][1].end),end:Object.assign({},i[s][1].start)},h=[["enter",c,l],["enter",i[f][1],l],["exit",i[f][1],l],["enter",u,l]],p=l.parser.constructs.insideSpan.null;p&&G(h,h.length,0,yt(p,i.slice(f+1,s),l)),G(h,h.length,0,[["exit",u,l],["enter",i[s][1],l],["exit",i[s][1],l],["exit",c,l]]),G(i,f-1,s-f+3,h),s=f+h.length-2;break}}for(s=-1;++s<i.length;)i[s][1].type==="strikethroughSequenceTemporary"&&(i[s][1].type="data");return i}function a(i,l,s){let f=this.previous,c=this.events,u=0;return h;function h(d){return f===126&&c[c.length-1][1].type!=="characterEscape"?s(d):(i.enter("strikethroughSequenceTemporary"),p(d))}function p(d){let w=kt(f);if(d===126)return u>1?s(d):(i.consume(d),u++,p);if(u<2&&!e)return s(d);let b=i.exit("strikethroughSequenceTemporary"),k=kt(d);return b._open=!k||k===2&&!!w,b._close=!w||w===2&&!!k,l(d)}}}var Fe=class{constructor(){this.map=[],this.index=new Map}add(n,e,r){fs(this,n,e,r)}consume(n){if(this.map.sort(function(a,i){return a[0]-i[0]}),this.map.length===0)return;let e=this.map.length,r=[];for(;e>0;)e-=1,r.push(n.slice(this.map[e][0]+this.map[e][1]),this.map[e][2]),n.length=this.map[e][0];r.push(n.slice()),n.length=0;let o=r.pop();for(;o;){for(let a of o)n.push(a);o=r.pop()}this.map.length=0,this.index.clear()}};function fs(t,n,e,r){if(e===0&&r.length===0)return;let o=t.index.get(n);if(o){o[1]+=e,o[2].push(...r);return}let a=[n,e,r];t.map.push(a),t.index.set(n,a)}function Li(t,n){let e=!1,r=[];for(;n<t.length;){let o=t[n];if(e){if(o[0]==="enter")o[1].type==="tableContent"&&r.push(t[n+1][1].type==="tableDelimiterMarker"?"left":"none");else if(o[1].type==="tableContent"){if(t[n-1][1].type==="tableDelimiterMarker"){let a=r.length-1;r[a]=r[a]==="left"?"center":"right"}}else if(o[1].type==="tableDelimiterRow")break}else o[0]==="enter"&&o[1].type==="tableDelimiterRow"&&(e=!0);n+=1}return r}function qn(){return{flow:{null:{name:"table",tokenize:hs,resolveAll:ps}}}}function hs(t,n,e){let r=this,o=0,a=0,i;return l;function l(y){let $=r.events.length-1;for(;$>-1;){let{type:N}=r.events[$][1];if(N==="lineEnding"||N==="linePrefix")$--;else break}let v=$>-1?r.events[$][1].type:null,F=v==="tableHead"||v==="tableRow"?S:s;return F===S&&r.parser.lazy[r.now().line]?e(y):F(y)}function s(y){return t.enter("tableHead"),t.enter("tableRow"),f(y)}function f(y){return y===124||(i=!0,a+=1),c(y)}function c(y){return y===null?e(y):T(y)?a>1?(a=0,r.interrupt=!0,t.exit("tableRow"),t.enter("lineEnding"),t.consume(y),t.exit("lineEnding"),p):e(y):z(y)?P(t,c,"whitespace")(y):(a+=1,i&&(i=!1,o+=1),y===124?(t.enter("tableCellDivider"),t.consume(y),t.exit("tableCellDivider"),i=!0,c):(t.enter("data"),u(y)))}function u(y){return y===null||y===124||j(y)?(t.exit("data"),c(y)):(t.consume(y),y===92?h:u)}function h(y){return y===92||y===124?(t.consume(y),u):u(y)}function p(y){return r.interrupt=!1,r.parser.lazy[r.now().line]?e(y):(t.enter("tableDelimiterRow"),i=!1,z(y)?P(t,d,"linePrefix",r.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(y):d(y))}function d(y){return y===45||y===58?b(y):y===124?(i=!0,t.enter("tableCellDivider"),t.consume(y),t.exit("tableCellDivider"),w):A(y)}function w(y){return z(y)?P(t,b,"whitespace")(y):b(y)}function b(y){return y===58?(a+=1,i=!0,t.enter("tableDelimiterMarker"),t.consume(y),t.exit("tableDelimiterMarker"),k):y===45?(a+=1,k(y)):y===null||T(y)?E(y):A(y)}function k(y){return y===45?(t.enter("tableDelimiterFiller"),C(y)):A(y)}function C(y){return y===45?(t.consume(y),C):y===58?(i=!0,t.exit("tableDelimiterFiller"),t.enter("tableDelimiterMarker"),t.consume(y),t.exit("tableDelimiterMarker"),x):(t.exit("tableDelimiterFiller"),x(y))}function x(y){return z(y)?P(t,E,"whitespace")(y):E(y)}function E(y){return y===124?d(y):y===null||T(y)?!i||o!==a?A(y):(t.exit("tableDelimiterRow"),t.exit("tableHead"),n(y)):A(y)}function A(y){return e(y)}function S(y){return t.enter("tableRow"),L(y)}function L(y){return y===124?(t.enter("tableCellDivider"),t.consume(y),t.exit("tableCellDivider"),L):y===null||T(y)?(t.exit("tableRow"),n(y)):z(y)?P(t,L,"whitespace")(y):(t.enter("data"),M(y))}function M(y){return y===null||y===124||j(y)?(t.exit("data"),L(y)):(t.consume(y),y===92?B:M)}function B(y){return y===92||y===124?(t.consume(y),M):M(y)}}function ps(t,n){let e=-1,r=!0,o=0,a=[0,0,0,0],i=[0,0,0,0],l=!1,s=0,f,c,u,h=new Fe;for(;++e<t.length;){let p=t[e],d=p[1];p[0]==="enter"?d.type==="tableHead"?(l=!1,s!==0&&(zi(h,n,s,f,c),c=void 0,s=0),f={type:"table",start:Object.assign({},d.start),end:Object.assign({},d.end)},h.add(e,0,[["enter",f,n]])):d.type==="tableRow"||d.type==="tableDelimiterRow"?(r=!0,u=void 0,a=[0,0,0,0],i=[0,e+1,0,0],l&&(l=!1,c={type:"tableBody",start:Object.assign({},d.start),end:Object.assign({},d.end)},h.add(e,0,[["enter",c,n]])),o=d.type==="tableDelimiterRow"?2:c?3:1):o&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")?(r=!1,i[2]===0&&(a[1]!==0&&(i[0]=i[1],u=Le(h,n,a,o,void 0,u),a=[0,0,0,0]),i[2]=e)):d.type==="tableCellDivider"&&(r?r=!1:(a[1]!==0&&(i[0]=i[1],u=Le(h,n,a,o,void 0,u)),a=i,i=[a[1],e,0,0])):d.type==="tableHead"?(l=!0,s=e):d.type==="tableRow"||d.type==="tableDelimiterRow"?(s=e,a[1]!==0?(i[0]=i[1],u=Le(h,n,a,o,e,u)):i[1]!==0&&(u=Le(h,n,i,o,e,u)),o=0):o&&(d.type==="data"||d.type==="tableDelimiterMarker"||d.type==="tableDelimiterFiller")&&(i[3]=e)}for(s!==0&&zi(h,n,s,f,c),h.consume(n.events),e=-1;++e<n.events.length;){let p=n.events[e];p[0]==="enter"&&p[1].type==="table"&&(p[1]._align=Li(n.events,e))}return t}function Le(t,n,e,r,o,a){let i=r===1?"tableHeader":r===2?"tableDelimiter":"tableData",l="tableContent";e[0]!==0&&(a.end=Object.assign({},Vt(n.events,e[0])),t.add(e[0],0,[["exit",a,n]]));let s=Vt(n.events,e[1]);if(a={type:i,start:Object.assign({},s),end:Object.assign({},s)},t.add(e[1],0,[["enter",a,n]]),e[2]!==0){let f=Vt(n.events,e[2]),c=Vt(n.events,e[3]),u={type:l,start:Object.assign({},f),end:Object.assign({},c)};if(t.add(e[2],0,[["enter",u,n]]),r!==2){let h=n.events[e[2]],p=n.events[e[3]];if(h[1].end=Object.assign({},p[1].end),h[1].type="chunkText",h[1].contentType="text",e[3]>e[2]+1){let d=e[2]+1,w=e[3]-e[2]-1;t.add(d,w,[])}}t.add(e[3]+1,0,[["exit",u,n]])}return o!==void 0&&(a.end=Object.assign({},Vt(n.events,o)),t.add(o,0,[["exit",a,n]]),a=void 0),a}function zi(t,n,e,r,o){let a=[],i=Vt(n.events,e);o&&(o.end=Object.assign({},i),a.push(["exit",o,n])),r.end=Object.assign({},i),a.push(["exit",r,n]),t.add(e+1,0,a)}function Vt(t,n){let e=t[n],r=e[0]==="enter"?"start":"end";return e[1][r]}var ms={name:"tasklistCheck",tokenize:ds};function Un(){return{text:{91:ms}}}function ds(t,n,e){let r=this;return o;function o(s){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?e(s):(t.enter("taskListCheck"),t.enter("taskListCheckMarker"),t.consume(s),t.exit("taskListCheckMarker"),a)}function a(s){return j(s)?(t.enter("taskListCheckValueUnchecked"),t.consume(s),t.exit("taskListCheckValueUnchecked"),i):s===88||s===120?(t.enter("taskListCheckValueChecked"),t.consume(s),t.exit("taskListCheckValueChecked"),i):e(s)}function i(s){return s===93?(t.enter("taskListCheckMarker"),t.consume(s),t.exit("taskListCheckMarker"),t.exit("taskListCheck"),l):e(s)}function l(s){return T(s)?n(s):z(s)?t.check({tokenize:gs},n,e)(s):e(s)}}function gs(t,n,e){return P(t,r,"whitespace");function r(o){return o===null?e(o):n(o)}}function Pi(t){return fe([jn(),Hn(),$n(t),qn(),Un()])}var Vn={extensions:[Pi()],mdastExtensions:[Bn()]},ks=/\.(?:png|jpe?g|gif|webp|bmp|svg|avif|heic|tiff?)$/i,vi={summary:"\u6458\u8981",tldr:"\u6458\u8981",todo:"\u5F85\u529E",check:"\u5B8C\u6210",done:"\u5B8C\u6210",help:"\u95EE\u9898",faq:"\u95EE\u9898",attention:"\u6CE8\u610F",failure:"\u5931\u8D25",fail:"\u5931\u8D25",missing:"\u5931\u8D25",error:"\u5371\u9669",bug:"\u7F3A\u9677",cite:"\u5F15\u7528",note:"\u8BF4\u660E",info:"\u4FE1\u606F",tip:"\u63D0\u793A",hint:"\u63D0\u793A",important:"\u91CD\u8981",warning:"\u6CE8\u610F",caution:"\u6CE8\u610F",danger:"\u5371\u9669",example:"\u793A\u4F8B",quote:"\u5F15\u7528",abstract:"\u6458\u8981",question:"\u95EE\u9898",success:"\u5B8C\u6210"},Wt=t=>({type:"text",value:t});function Wn(t,n){n(t);for(let e of t.children??[])Wn(e,n)}function xs(t){if(!t.includes("%%"))return t;let n=[];Wn(ie(t,Vn),i=>{(i.type==="code"||i.type==="inlineCode")&&n.push([i.position.start.offset,i.position.end.offset])});let e=[],r=0,o=t.indexOf("%%"),a=0;for(;o!==-1;){for(;n[a]?.[1]<=o;)a++;if(n[a]?.[0]<=o){o=t.indexOf("%%",n[a][1]);continue}let i=t.indexOf("%%",o+2);if(i===-1)throw new Error("\u7B14\u8BB0\u4E2D\u6709\u672A\u95ED\u5408\u7684 Obsidian \u6CE8\u91CA\uFF08%%\uFF09\u3002\u8BF7\u95ED\u5408\u6CE8\u91CA\u540E\u518D\u53D1\u5E03\u3002");e.push(t.slice(r,o)),r=i+2,o=t.indexOf("%%",r)}return e.push(t.slice(r)),e.join("")}function Mi(t){if(!/^https?:\/\//i.test(t))return!1;try{let n=new URL(t);return!n.username&&!n.password}catch{return!1}}function Di(t,n){let{source:e,highlights:r}=rr(xs(t),b=>ie(b,Vn)),o=ie(e,Vn),a=o.children[0];a?.type==="heading"&&a.depth===1&&a.children.every(b=>b.type==="text")&&a.children.map(b=>b.value).join("").trim()===n&&o.children.shift();let i=new Map;Wn(o,b=>{b.type==="definition"&&!i.has(b.identifier)&&i.set(b.identifier,b)});let l=[],s=[],f=new Set,c=0;function u(b,k){let C=`https://feishu-publisher.invalid/image/${l.length}.png`;return l.push({...b,placeholder:C}),{type:"image",url:C,alt:k||""}}function h(b,k){if(Mi(b))return u({url:b},k);if(/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(b))throw new Error("\u56FE\u7247\u5730\u5740\u987B\u6307\u5411\u5F53\u524D\u4ED3\u5E93\u5185\u7684\u6587\u4EF6\uFF0C\u6216\u4F7F\u7528 HTTP/HTTPS \u94FE\u63A5\u3002");return u({path:b},k)}function p(b){let{value:k,position:C}=b;if(!C||!k.includes("[["))return[b];let x=e.slice(C.start.offset,C.end.offset),E=[],A=0,S=0;for(let L of k.matchAll(/(!?)\[\[([^\[\]\n]+)\]\]/g)){let M=x.indexOf(L[0],S);if(M===-1)continue;S=M+L[0].length;let B=M;for(;B>0&&x[B-1]==="\\";)B--;if((M-B)%2)continue;let[y,$]=L[2].split("|"),v=y.split("#")[0].trim();if(L.index>A&&E.push(Wt(k.slice(A,L.index))),L[1]&&ks.test(v)){let F=/^\d+(?:x\d+)?$/i.test($??"")?"":$;E.push(h(v,F||v.split("/").at(-1)))}else f.add("\u4ED3\u5E93\u5185\u94FE\u63A5\u548C\u7B14\u8BB0\u5D4C\u5165\u5DF2\u8F6C\u6362\u4E3A\u6587\u672C\u3002"),E.push(Wt($?.trim()||y.trim()));A=L.index+L[0].length}return A<k.length&&E.push(Wt(k.slice(A))),E}function d(b,k=!1){switch(b.type){case"definition":return[];case"html":return f.add("\u5185\u5D4C HTML \u5DF2\u7701\u7565\u3002"),[];case"image":return[h(b.url,b.alt)];case"imageReference":return[h(i.get(b.identifier).url,b.alt)];case"code":{if(b.lang?.toLowerCase()!=="mermaid")return[b];let C=++c;return[{type:"paragraph",children:[u({mermaid:b.value,number:C},`Mermaid \u56FE ${C}`)]}]}case"text":return k?[b]:p(b);case"blockquote":{let C=b.children[0],x=C?.children?.[0],E=x?.type==="text"&&/^\[!([\w-]+)\]([+-])?[ \t]*/.exec(x.value);if(!E)break;let A=E[1].toLowerCase(),S="feishu-callout-"+crypto.randomUUID(),L=S+"-end";s.push({start:S,end:L,kind:A}),E[2]&&f.add("\u6298\u53E0 Callout \u5728\u98DE\u4E66\u4E2D\u5C55\u5F00\u663E\u793A\u3002"),x.value=x.value.slice(E[0].length);let M=[],B=[],y=!1;for(let v of C.children){if(y){B.push(v);continue}if(v.type==="break"){y=!0;continue}let F=v.type==="text"?v.value.indexOf(`
`):-1;F>=0?(M.push({...v,value:v.value.slice(0,F)}),B.push({...v,value:v.value.slice(F+1)}),y=!0):M.push(v)}M.some(v=>v.type!=="text"||v.value.trim())||M.splice(0,M.length,Wt(Object.hasOwn(vi,A)?vi[A]:A));let $=[{type:"paragraph",children:[{type:"strong",children:M}]},...B.length?[{type:"paragraph",children:B}]:[],...b.children.slice(1)].flatMap(v=>d(v,k));return[{type:"paragraph",children:[Wt(S)]},...$,{type:"paragraph",children:[Wt(L)]}]}case"linkReference":b={...b,type:"link",url:i.get(b.identifier).url};break}return b.children&&(b.children=b.children.flatMap(C=>d(C,k||b.type==="link"))),b.type==="link"&&!Mi(b.url)?(f.add("\u4ED3\u5E93\u5185\u94FE\u63A5\u548C\u7B14\u8BB0\u5D4C\u5165\u5DF2\u8F6C\u6362\u4E3A\u6587\u672C\u3002"),b.children):[b]}d(o);let w=Ln(o,{extensions:[Rn()],fences:!0}).trim();if(!w)throw new Error("\u8FD9\u7BC7\u7B14\u8BB0\u6CA1\u6709\u53EF\u53D1\u5E03\u7684\u6B63\u6587\u3002");return{markdown:w,assets:l,callouts:s,highlights:r,warnings:[...f]}}var Bi=require("node:buffer"),Ri=require("node:dns"),Oi=require("node:http"),ji=require("node:https"),Qt=require("node:net"),Qn=require("node:url"),le=20*1024*1024,ws=new Set([301,302,303,307,308]),ze=new Qt.BlockList;for(let[t,n]of[["0.0.0.0",8],["10.0.0.0",8],["100.64.0.0",10],["127.0.0.0",8],["169.254.0.0",16],["172.16.0.0",12],["192.0.0.0",24],["192.0.2.0",24],["192.88.99.0",24],["192.168.0.0",16],["198.18.0.0",15],["198.51.100.0",24],["203.0.113.0",24],["224.0.0.0",3]])ze.addSubnet(t,n,"ipv4");for(let[t,n]of[["2001::",23],["2001:db8::",32],["2002::",16],["3fff::",20]])ze.addSubnet(t,n,"ipv6");var Ni=new Qt.BlockList;Ni.addSubnet("2000::",3,"ipv6");var nt=class extends Error{};function Hi(t){switch((0,Qt.isIP)(t)){case 4:return!ze.check(t,"ipv4");case 6:return Ni.check(t,"ipv6")&&!ze.check(t,"ipv6");default:return!1}}function bs(t,n,e){(0,Ri.lookup)(t,{...n,all:!0},(r,o)=>{if(r)return e(r);let a=o.filter(({address:i})=>Hi(i));return a.length?n.all?e(null,a):e(null,a[0].address,a[0].family):e(new nt("\u56FE\u7247\u5730\u5740\u987B\u6307\u5411\u516C\u7F51\u3002"))})}function ys(t){if(!["https:","http:"].includes(t.protocol)||t.username||t.password)throw new nt("\u56FE\u7247\u94FE\u63A5\u987B\u4F7F\u7528 HTTP \u6216 HTTPS\uFF0C\u4E14\u4E0D\u80FD\u5305\u542B\u767B\u5F55\u51ED\u636E\u3002");let n=t.hostname.replace(/^\[|\]$/g,"");if((0,Qt.isIP)(n)&&!Hi(n))throw new nt("\u56FE\u7247\u5730\u5740\u987B\u6307\u5411\u516C\u7F51\u3002")}function Ss(t,n){let e=t.protocol==="https:"?ji.get:Oi.get;return new Promise((r,o)=>{e(t,{lookup:bs,signal:n,agent:!1,headers:{Accept:"image/*","Accept-Encoding":"identity"}},r).once("error",o)})}function Cs(t){if(t.subarray(0,8).toString("hex")==="89504e470d0a1a0a")return["png","image/png"];if(t.subarray(0,3).toString("hex")==="ffd8ff")return["jpg","image/jpeg"];if(["GIF87a","GIF89a"].includes(t.toString("ascii",0,6)))return["gif","image/gif"];if(t.toString("ascii",0,4)==="RIFF"&&t.toString("ascii",8,12)==="WEBP")return["webp","image/webp"];if(t.length>=14&&t.toString("ascii",0,2)==="BM")return["bmp","image/bmp"];throw new nt("\u7F51\u5740\u672A\u8FD4\u56DE\u53D7\u652F\u6301\u7684\u56FE\u7247\u3002\u652F\u6301 PNG\u3001JPEG\u3001GIF\u3001WebP \u548C BMP\u3002")}async function Is(t){if(Number(t.headers["content-length"])>le)throw t.destroy(),new nt("\u56FE\u7247\u8D85\u8FC7 20 MB\u3002");let n=0,e=[];for await(let i of t){if(n+=i.length,n>le)throw new nt("\u56FE\u7247\u8D85\u8FC7 20 MB\u3002");e.push(i)}let r=Bi.Buffer.concat(e,n),[o,a]=Cs(r);return{data:r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength),name:`web-image.${o}`,mime:a}}async function $i(t,n=Ss){let e=AbortSignal.timeout(25e3);try{let r=new Qn.URL(t);for(let o=0;o<=5;o++){ys(r);let a=await n(r,e),{statusCode:i,headers:l}=a;if(i===200)return await Is(a);if(a.destroy(),!ws.has(i)||!l.location)throw new nt(`\u56FE\u7247\u7F51\u7AD9\u8FD4\u56DE HTTP ${i}\u3002\u8BF7\u786E\u8BA4\u56FE\u7247\u94FE\u63A5\u53EF\u4EE5\u76F4\u63A5\u8BBF\u95EE\u3002`);let s=new Qn.URL(l.location,r);if(r.protocol==="https:"&&s.protocol==="http:")throw new nt("\u56FE\u7247\u94FE\u63A5\u8DF3\u8F6C\u5230\u4E86\u672A\u52A0\u5BC6\u7684 HTTP \u5730\u5740\u3002");r=s}throw new nt("\u56FE\u7247\u94FE\u63A5\u8DF3\u8F6C\u6B21\u6570\u8FC7\u591A\u3002")}catch(r){throw r instanceof nt?r:new nt("\u4E0B\u8F7D\u8FDE\u63A5\u5931\u8D25\u6216\u8D85\u65F6\u3002\u8BF7\u786E\u8BA4\u56FE\u7247\u94FE\u63A5\u53EF\u4EE5\u76F4\u63A5\u8BBF\u95EE\u3002",{cause:r})}}var Gn={appId:"",secretName:"",workspace:"",collaborator:"",publicReadingByDefault:!1},Es=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"]]),se=class extends R.Modal{constructor(n,{title:e,url:r,message:o,warnings:a=[],platform:i="\u98DE\u4E66",diagnostics:l=""}){super(n),this.result={title:e,url:r,message:o,warnings:a,platform:i,diagnostics:l}}onOpen(){let{title:n,url:e,message:r,warnings:o,platform:a,diagnostics:i}=this.result;if(this.setTitle(n),this.contentEl.createEl("p",{text:r}),o.length){let l=this.contentEl.createEl("ul");for(let s of o)l.createEl("li",{text:s})}this.contentEl.createEl("a",{text:`\u6253\u5F00${a}\u6587\u6863`,href:e,attr:{target:"_blank",rel:"noopener noreferrer"}}),i&&new R.Setting(this.contentEl).addButton(l=>l.setButtonText("\u590D\u5236\u8BCA\u65AD\u65E5\u5FD7").onClick(async()=>{try{await navigator.clipboard.writeText(i),new R.Notice("\u5DF2\u590D\u5236\u8BCA\u65AD\u65E5\u5FD7\u3002")}catch{new R.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u53EF\u5728\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u91CD\u65B0\u590D\u5236\u3002")}})),new R.Setting(this.contentEl).addButton(l=>l.setButtonText("\u590D\u5236\u94FE\u63A5").onClick(async()=>{try{await navigator.clipboard.writeText(e),new R.Notice("\u5DF2\u590D\u5236\u6587\u6863\u94FE\u63A5\u3002")}catch{new R.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u53EF\u53F3\u952E\u70B9\u51FB\u6587\u6863\u94FE\u63A5\u5E76\u590D\u5236\u3002")}}))}onClose(){this.contentEl.empty()}},Zn=class extends R.PluginSettingTab{constructor(n){super(n.app,n),this.publisher=n}display(){let{containerEl:n,publisher:e}=this;n.empty(),n.createEl("p",{text:"\u53D1\u5E03\u4F7F\u7528\u98DE\u4E66\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u521B\u5EFA\u6587\u6863\uFF0C\u5E76\u5C06\u914D\u7F6E\u7684\u98DE\u4E66\u8D26\u53F7\u8BBE\u4E3A\u53EF\u7BA1\u7406\u534F\u4F5C\u8005\u3002"});for(let[r,o,a,i]of[["appId","App ID","\u98DE\u4E66\u81EA\u5EFA\u5E94\u7528\u7684 App ID\u3002","cli_\u2026"],["workspace","\u98DE\u4E66\u5DE5\u4F5C\u533A","\u586B\u5199\u5DE5\u4F5C\u533A\u57DF\u540D\uFF0C\u6216\u7C98\u8D34\u8BE5\u5DE5\u4F5C\u533A\u5185\u4EFB\u610F\u98DE\u4E66\u6587\u6863\u7684\u94FE\u63A5\u3002","example.feishu.cn"],["collaborator","\u98DE\u4E66\u534F\u4F5C\u8005","\u586B\u5199\u4F60\u7684\u98DE\u4E66\u4F01\u4E1A\u90AE\u7BB1\uFF0C\u6216\u5F53\u524D\u5E94\u7528\u4E0B\u7684 Open ID\u3002\u6BCF\u6B21\u53D1\u5E03\u4F1A\u5411\u8FD9\u4E2A\u8D26\u53F7\u6388\u4E88\u53EF\u7BA1\u7406\u6743\u9650\u3002","name@example.com \u6216 ou_\u2026"]])new R.Setting(n).setName(o).setDesc(a).addText(l=>l.setPlaceholder(i).setValue(e.settings[r]).onChange(s=>e.saveSetting(r,s.trim())));new R.Setting(n).setName("App Secret").setDesc("\u5728 Obsidian \u5BC6\u94A5\u5E93\u4E2D\u521B\u5EFA\u6216\u9009\u62E9\u4FDD\u5B58\u4E86 App Secret \u7684\u5BC6\u94A5\u3002").addComponent(r=>new R.SecretComponent(this.app,r).setValue(e.settings.secretName).onChange(o=>e.saveSetting("secretName",o??""))),new R.Setting(n).setName("\u53D1\u5E03\u540E\u9ED8\u8BA4\u5F00\u542F\u4E92\u8054\u7F51\u53EA\u8BFB").setDesc("\u5F00\u542F\u540E\uFF0C\u65B0\u53D1\u5E03\u7684\u6587\u6863\u5141\u8BB8\u4EFB\u4F55\u83B7\u5F97\u94FE\u63A5\u7684\u4EBA\u9605\u8BFB\u3002\u9700\u8981\u81EA\u5EFA\u5E94\u7528\u5177\u5907\u66F4\u65B0\u6587\u6863\u6743\u9650\u7684\u6743\u9650\u3002").addToggle(r=>r.setValue(e.settings.publicReadingByDefault).onChange(o=>e.saveSetting("publicReadingByDefault",o))),new R.Setting(n).setName("\u53D1\u5E03\u8BCA\u65AD\u65E5\u5FD7").setDesc("\u4FDD\u7559\u6700\u8FD1 30 \u6B21\u98DE\u4E66\u63A5\u53E3\u9519\u8BEF\u7684\u8BF7\u6C42 ID\u3001\u5B57\u6BB5\u8DEF\u5F84\u53CA\u5757\u7C7B\u578B\u7EDF\u8BA1\uFF0C\u4E0D\u5305\u542B\u6B63\u6587\u3001\u56FE\u7247\u5730\u5740\u6216\u5BC6\u94A5\u3002").addButton(r=>r.setButtonText("\u590D\u5236\u8BCA\u65AD\u65E5\u5FD7").onClick(async()=>{try{await navigator.clipboard.writeText(e.diagnosticReport()),new R.Notice("\u5DF2\u590D\u5236\u8BCA\u65AD\u65E5\u5FD7\u3002")}catch{new R.Notice("\u8BCA\u65AD\u65E5\u5FD7\u590D\u5236\u5931\u8D25\u3002")}})).addButton(r=>r.setButtonText("\u6E05\u7A7A").onClick(async()=>{e.diagnostics=[],await e.saveSetting("appId",e.settings.appId),new R.Notice("\u8BCA\u65AD\u65E5\u5FD7\u5DF2\u6E05\u7A7A\u3002")})),new R.Setting(n).setName("\u6D4B\u8BD5\u8FDE\u63A5").setDesc("\u68C0\u67E5\u5E94\u7528\u51ED\u8BC1\u548C Markdown \u8F6C\u6362\u6743\u9650\u3002").addButton(r=>r.setButtonText("\u6D4B\u8BD5").onClick(async()=>{r.setDisabled(!0);try{let{client:o}=e.connection();await o.authenticate(),await o.convert("# Feishu Publisher"),new R.Notice("\u98DE\u4E66\u8FDE\u63A5\u4E0E Markdown \u8F6C\u6362\u6D4B\u8BD5\u901A\u8FC7\u3002")}catch(o){new R.Notice(o.message,12e3)}finally{r.setDisabled(!1)}}))}},Pe=class extends R.Plugin{settings={...Gn};saving=Promise.resolve();publishing=!1;diagnostics=[];async onload(){let n=await this.loadData();for(let e of Object.keys(Gn))typeof n?.[e]==typeof Gn[e]&&(this.settings[e]=n[e]);Array.isArray(n?.diagnostics)&&(this.diagnostics=n.diagnostics.slice(-30)),this.addSettingTab(new Zn(this)),this.addCommand({id:"publish-active-note",name:"\u53D1\u5E03\u5F53\u524D\u7B14\u8BB0\u5230\u98DE\u4E66\uFF08\u7EDF\u4E00\u94FE\u63A5\u4E0E\u547D\u540D\u7248\u672C\uFF09",checkCallback:e=>{let r=this.app.workspace.getActiveFile();return r?.extension!=="md"?!1:(e||this.publish(r),!0)}}),this.addCommand({id:"publish-active-note-as-new",name:"\u5C06\u5F53\u524D\u7B14\u8BB0\u53D1\u5E03\u4E3A\u65B0\u7684\u98DE\u4E66\u6587\u6863",checkCallback:e=>{let r=this.app.workspace.getActiveFile();return r?.extension!=="md"?!1:(e||this.publish(r,!0),!0)}}),this.addCommand({id:"share-active-note-publicly",name:"\u5C06\u5F53\u524D\u7B14\u8BB0\u5173\u8054\u7684\u98DE\u4E66\u6587\u6863\u8BBE\u4E3A\u4E92\u8054\u7F51\u53EF\u9605\u8BFB",checkCallback:e=>{let r=this.app.workspace.getActiveFile();return r?.extension!=="md"?!1:(e||this.sharePublicly(r),!0)}})}async sharePublicly(n){try{let e=this.app.metadataCache.getFileCache(n)?.frontmatter?.feishu_url;if(typeof e!="string"||!e.trim())throw new Error("\u5F53\u524D\u7B14\u8BB0\u7F3A\u5C11 feishu_url\u3002\u8BF7\u5C06\u5DF2\u6709\u98DE\u4E66\u6587\u6863\u7684\u539F\u94FE\u63A5\u586B\u5165\u8BE5\u5C5E\u6027\u3002");let{client:r,origin:o}=this.connection(),a=await r.enablePublicReading(e.trim(),o);new se(this.app,{title:"\u5DF2\u5F00\u542F\u4E92\u8054\u7F51\u53EA\u8BFB\u5206\u4EAB",message:"\u83B7\u5F97\u94FE\u63A5\u7684\u4EBA\u53EF\u9605\u8BFB\u3002\u53EF\u7528\u6D4F\u89C8\u5668\u65E0\u75D5\u7A97\u53E3\u9A8C\u8BC1\u8BBF\u5BA2\u8BBF\u95EE\u3002",url:a}).open()}catch(e){new R.Notice(e.message,15e3)}}saveSetting(n,e){this.settings[n]=e;let r={...this.settings,diagnostics:this.diagnostics};return this.saving=this.saving.then(()=>this.saveData(r)).catch(()=>{new R.Notice("\u65E0\u6CD5\u4FDD\u5B58\u98DE\u4E66\u63D2\u4EF6\u8BBE\u7F6E\u3002")}),this.saving}diagnosticReport(){return JSON.stringify({plugin:"feishu-publisher",version:this.manifest?.version??"unknown",events:this.diagnostics},null,2)}async recordDiagnostic(n){this.diagnostics=[...this.diagnostics,n].slice(-30),await this.saveSetting("appId",this.settings.appId)}connection(){let{appId:n,secretName:e,workspace:r,collaborator:o}=this.settings;if(!/^cli_[\w-]+$/.test(n))throw new Error("\u8BF7\u5728 Feishu Publisher \u8BBE\u7F6E\u4E2D\u586B\u5199\u6709\u6548\u7684 App ID\u3002");let a=e&&this.app.secretStorage.getSecret(e)?.trim();if(!a)throw new Error("\u8BF7\u5728 Feishu Publisher \u8BBE\u7F6E\u4E2D\u9009\u62E9 App Secret\u3002");let i=ar(r);return{client:new ce(R.requestUrl,{appId:n,appSecret:a,diagnostic:l=>this.recordDiagnostic(l)}),origin:i,collaborator:lr(o)}}async loadAssets(n,e){let r=new Map,o=new Map,a=[];for(let i of e){if(i.url){if(!o.has(i.url))try{o.set(i.url,await $i(i.url))}catch(p){throw new Error(`\u7F51\u7EDC\u56FE\u7247\uFF08${new URL(i.url).hostname}\uFF09\u4E0B\u8F7D\u5931\u8D25\u3002${p.message}`)}a.push({...o.get(i.url),placeholder:i.placeholder});continue}if("mermaid"in i){a.push(i);continue}let l=i.path.split("#")[0],s=l;try{s=decodeURIComponent(l)}catch{}let{metadataCache:f,vault:c}=this.app,u=f.getFirstLinkpathDest(s,n.path)??(s!==l?f.getFirstLinkpathDest(l,n.path):null);if(!(u instanceof R.TFile)||c.getFileByPath(u.path)!==u)throw new Error(`\u627E\u4E0D\u5230\u4ED3\u5E93\u5185\u7684\u56FE\u7247\u300C${i.path}\u300D\u3002`);let h=Es.get(u.extension.toLowerCase());if(!h)throw new Error(`\u56FE\u7247\u300C${u.name}\u300D\u683C\u5F0F\u6682\u4E0D\u652F\u6301\uFF0C\u8BF7\u6539\u7528 PNG\u3001JPEG\u3001GIF\u3001WebP \u6216 BMP\u3002`);if(!r.has(u.path)){if(!u.stat.size||u.stat.size>le)throw new Error(`\u56FE\u7247\u300C${u.name}\u300D\u4E3A\u7A7A\u6216\u8D85\u8FC7 20 MB\u3002`);let p=await c.readBinary(u);if(!p.byteLength||p.byteLength>le)throw new Error(`\u56FE\u7247\u300C${u.name}\u300D\u4E3A\u7A7A\u6216\u8D85\u8FC7 20 MB\u3002`);r.set(u.path,p)}a.push({...i,name:u.name,mime:h,data:r.get(u.path)})}return a}async publish(n,e=!1){if(this.publishing){new R.Notice("\u5DF2\u6709\u4E00\u7BC7\u7B14\u8BB0\u6B63\u5728\u53D1\u5E03\u3002");return}this.publishing=!0;let r=new R.Notice("\u6B63\u5728\u51C6\u5907\u5E76\u53D1\u5E03\u5230\u98DE\u4E66\u2026",0),o;try{let{publicReadingByDefault:a}=this.settings,{client:i,origin:l,collaborator:s}=this.connection(),f=this.app.workspace.getActiveViewOfType(R.MarkdownView),c=f?.file===n&&f.getMode()==="source"?f.editor.getValue():await this.app.vault.read(n),{exists:u,contentStart:h,frontmatter:p}=(0,R.getFrontMatterInfo)(c),d=u?(0,R.parseYaml)(p)??{}:{};if(typeof d!="object"||Array.isArray(d))throw new Error("\u7B14\u8BB0\u5C5E\u6027\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5 YAML\u3002");o=sr(d,l,e);let w=n.basename.trim(),b=Di(u?c.slice(h):c,w),k=await this.loadAssets(n,b.assets),C=d.feishu_pending_snapshot;if(C){if(!o.url||typeof C.name!="string"||C.url!==o.url)throw new Error("\u5B58\u5728\u5F85\u786E\u8BA4\u7684\u547D\u540D\u7248\u672C\uFF0C\u8BF7\u5148\u6838\u5BF9 feishu_pending_snapshot \u4E0E\u539F\u6587\u6863\u94FE\u63A5\u3002");await i.ensureNamedVersion(o.url,l,C.name,C)}o.url&&await i.listVersions(o.url,l);let x=await i[o.action==="update"?"update":"publish"]({...b,assets:k,title:w,origin:l,collaborator:s,url:o.url}),E;try{E=await i.ensureNamedVersion(x,l,o.version)}catch(S){throw S.url||(S.url=x),S}let A=o.action==="update"?"\u5DF2\u66F4\u65B0\u539F\u6587\u6863\uFF0C\u4E3B\u94FE\u63A5\u4E0D\u53D8\u3002":`\u5DF2\u521B\u5EFA\u6587\u6863\uFF0C\u5E76\u5411 ${s.member_id} \u6388\u4E88\u53EF\u7BA1\u7406\u6743\u9650\u3002`;if(A+=E.created?`\u5DF2\u4FDD\u5B58\u98DE\u4E66\u547D\u540D\u7248\u672C\u300C${o.version}\u300D\u3002`:`\u5DF2\u4FDD\u7559\u547D\u540D\u7248\u672C\u300C${o.version}\u300D\u3002`,a&&o.action==="create")try{await i.enablePublicReading(x,l),A+="\u5DF2\u5F00\u542F\u4E92\u8054\u7F51\u53EA\u8BFB\u5206\u4EAB\u3002"}catch(S){b.warnings.push(`\u672A\u80FD\u786E\u8BA4\u81EA\u52A8\u5F00\u542F\u4E92\u8054\u7F51\u53EA\u8BFB\u5206\u4EAB\u3002${S.message}`)}try{await this.app.fileManager.processFrontMatter(n,S=>{je(S,o,x)})}catch{b.warnings.push("\u98DE\u4E66\u6587\u6863\u5DF2\u53D1\u5E03\uFF0C\u4F46\u7248\u672C\u4E0E\u94FE\u63A5\u672A\u80FD\u5199\u56DE\u539F\u7B14\u8BB0\u3002\u8BF7\u4FDD\u5B58\u672C\u6B21\u94FE\u63A5\u53CA\u7248\u672C\uFF0C\u907F\u514D\u4E0B\u6B21\u91CD\u590D\u521B\u5EFA\u3002")}new se(this.app,{title:"\u5DF2\u53D1\u5E03\u5230\u98DE\u4E66",message:A,url:x,warnings:b.warnings}).open()}catch(a){if(a.url){try{await this.app.fileManager.processFrontMatter(n,i=>{je(i,o,a.url,!1),a.snapshot&&(i.feishu_pending_snapshot=a.snapshot)})}catch{}new se(this.app,{title:"\u98DE\u4E66\u53D1\u5E03\u672A\u5B8C\u6210",url:a.url,message:a.message,diagnostics:this.diagnosticReport()}).open()}else new R.Notice(a.message,15e3)}finally{r.hide(),this.publishing=!1}}};
/*
# Third-party notices

The bundled Markdown implementation uses the following packages and licenses.

## @types/debug 4.1.13

```text
    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE

```

## @types/mdast 4.0.4

```text
    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE

```

## @types/ms 2.1.0

```text
    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE

```

## @types/unist 3.0.3

```text
    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE

```

## ccount 2.0.1

```text
(The MIT License)

Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## character-entities 2.0.2

```text
(The MIT License)

Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## debug 4.4.3

```text
(The MIT License)

Copyright (c) 2014-2017 TJ Holowaychuk <tj@vision-media.ca>
Copyright (c) 2018-2021 Josh Junon

Permission is hereby granted, free of charge, to any person obtaining a copy of this software
and associated documentation files (the 'Software'), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.


```

## decode-named-character-reference 1.3.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## dequal 2.0.3

```text
The MIT License (MIT)

Copyright (c) Luke Edwards <luke.edwards05@gmail.com> (lukeed.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

```

## devlop 1.1.0

```text
(The MIT License)

Copyright (c) 2023 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## escape-string-regexp 5.0.0

```text
MIT License

Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## longest-streak 3.1.0

```text
(The MIT License)

Copyright (c) 2015 Titus Wormer <mailto:tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## markdown-table 3.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-find-and-replace 3.0.4

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-from-markdown 2.0.3

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm 3.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm-autolink-literal 2.0.1

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm-footnote 2.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm-strikethrough 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm-table 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-gfm-task-list-item 2.0.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-phrasing 4.1.0

```text
(The MIT License)

Copyright (c) 2017 Titus Wormer <tituswormer@gmail.com>
Copyright (c) 2017 Victor Felder <victor@draft.li>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-to-markdown 2.1.2

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## mdast-util-to-string 4.0.0

```text
(The MIT License)

Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark 4.0.3

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-core-commonmark 2.0.4

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm 3.0.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-autolink-literal 2.1.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-footnote 2.1.0

```text
(The MIT License)

Copyright (c) 2021 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-strikethrough 2.1.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-table 2.1.2

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-tagfilter 2.0.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-extension-gfm-task-list-item 2.1.0

```text
(The MIT License)

Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-factory-destination 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-factory-label 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-factory-space 2.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-factory-title 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-factory-whitespace 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-character 2.1.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-chunked 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-classify-character 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-combine-extensions 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-decode-numeric-character-reference 2.0.2

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-decode-string 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-edit-map 1.0.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-encode 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-html-tag-name 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-normalize-identifier 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-resolve-all 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-sanitize-uri 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-subtokenize 2.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-symbol 2.0.1

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## micromark-util-types 2.0.3

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## ms 2.1.3

```text
The MIT License (MIT)

Copyright (c) 2020 Vercel, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```

## unist-util-is 6.0.1

```text
(The MIT license)

Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## unist-util-stringify-position 4.0.0

```text
(The MIT License)

Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## unist-util-visit 5.2.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## unist-util-visit-parents 6.1.0

```text
(The MIT License)

Copyright (c) Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

## zwitch 2.0.4

```text
(The MIT License)

Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
'Software'), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

```

*/

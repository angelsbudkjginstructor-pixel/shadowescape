(()=>{var wm=Object.create;var sc=Object.defineProperty;var Em=Object.getOwnPropertyDescriptor;var Am=Object.getOwnPropertyNames;var Cm=Object.getPrototypeOf,Rm=Object.prototype.hasOwnProperty;var Pm=n=>{throw TypeError(n)};var Im=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},wa=(n,e)=>{for(var t in e)sc(n,t,{get:e[t],enumerable:!0})},Lm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Am(e))!Rm.call(n,s)&&s!==t&&sc(n,s,{get:()=>e[s],enumerable:!(i=Em(e,s))||i.enumerable});return n};var pd=(n,e,t)=>(t=n!=null?wm(Cm(n)):{},Lm(e||!n||!n.__esModule?sc(t,"default",{value:n,enumerable:!0}):t,n));var hr=(n,e,t)=>e.has(n)?Pm("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var yu=Im((eT,_u)=>{"use strict";var fe={};fe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};fe.localCName=fe.generateIdentifier();fe.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};fe.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};fe.getDescription=function(n){let e=fe.splitSections(n);return e&&e[0]};fe.getMediaSections=function(n){let e=fe.splitSections(n);return e.shift(),e};fe.matchPrefix=function(n,e){return fe.splitLines(n).filter(t=>t.indexOf(e)===0)};fe.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};fe.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};fe.parseIceOptions=function(n){return n.substring(14).split(" ")};fe.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};fe.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};fe.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};fe.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};fe.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};fe.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};fe.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};fe.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};fe.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};fe.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};fe.getMid=function(n){let e=fe.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};fe.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};fe.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:fe.matchPrefix(n+e,"a=fingerprint:").map(fe.parseFingerprint)}};fe.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};fe.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};fe.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?fe.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};fe.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};fe.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};fe.getCryptoParameters=function(n,e){return fe.matchPrefix(n+e,"a=crypto:").map(fe.parseCryptoLine)};fe.getIceParameters=function(n,e){let t=fe.matchPrefix(n+e,"a=ice-ufrag:")[0],i=fe.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};fe.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};fe.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=fe.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=fe.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let l=fe.parseRtpMap(o),c=fe.matchPrefix(n,"a=fmtp:"+a+" ");switch(l.parameters=c.length?fe.parseFmtp(c[0]):{},l.rtcpFeedback=fe.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(fe.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}fe.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(fe.parseExtmap(r))});let s=fe.matchPrefix(n,"a=rtcp-fb:* ").map(fe.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};fe.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=fe.writeRtpMap(s),t+=fe.writeFmtp(s),t+=fe.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=fe.writeExtmap(s)}),t};fe.parseRtpEncodingParameters=function(n){let e=[],t=fe.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=fe.matchPrefix(n,"a=ssrc:").map(h=>fe.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,l=fe.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let p={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&o&&(p.rtx={ssrc:o}),e.push(p),i&&(p=JSON.parse(JSON.stringify(p)),p.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(p))}}),e.length===0&&a&&e.push({ssrc:a});let c=fe.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};fe.parseRtcpParameters=function(n){let e={},t=fe.matchPrefix(n,"a=ssrc:").map(r=>fe.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=fe.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=fe.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};fe.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};fe.parseMsid=function(n){let e,t=fe.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=fe.matchPrefix(n,"a=ssrc:").map(s=>fe.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};fe.parseSctpDescription=function(n){let e=fe.parseMLine(n),t=fe.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=fe.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=fe.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};fe.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};fe.generateSessionId=function(){return Math.random().toString().substr(2,22)};fe.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=fe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};fe.getDirection=function(n,e){let t=fe.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?fe.getDirection(e):"sendrecv"};fe.getKind=function(n){return fe.splitLines(n)[0].split(" ")[0].substring(2)};fe.isRejected=function(n){return n.split(" ",2)[1]==="0"};fe.parseMLine=function(n){let t=fe.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};fe.parseOLine=function(n){let t=fe.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};fe.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=fe.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof _u=="object"&&(_u.exports=fe)});var Hd=0,Oc=1,Wd=2;var ts=1,Xd=2,qs=3,Bi=0,fn=1,Dn=2,ns=0,Ys=1,zi=2,Bc=3,zc=4,qd=5;var is=100,Yd=101,jd=102,Zd=103,Jd=104,$d=200,Kd=201,Qd=202,ef=203,Gc=204,Vc=205,tf=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Qa=0,eo=1,to=2,ks=3,no=4,io=5,so=6,ro=7,Po=0,uf=1,df=2,ti=0,Hc=1,Wc=2,Xc=3,qc=4,Yc=5,jc=6,Zc=7;var Jc=300,ss=301,js=302,Io=303,Lo=304,Fs=1e3,Zn=1001,ao=1002,Zt=1003,ff=1004;var Xr=1005;var un=1006,Do=1007;var vi=1008;var vn=1009,$c=1010,Kc=1011,Zs=1012,No=1013,Vn=1014,Hn=1015,Wn=1016,ko=1017,Fo=1018,rs=1020,Qc=35902,eh=35899,th=1021,nh=1022,Xn=1023,xi=1026,bi=1027,ih=1028,Uo=1029,Gi=1030,Oo=1031;var Bo=1033,qr=33776,Yr=33777,jr=33778,Zr=33779,zo=35840,Go=35841,Vo=35842,Ho=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,jo=37489,Jr=37490,Zo=37491,Jo=37808,$o=37809,Ko=37810,Qo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,$r=36285,ml=36286;var yr=2300,oo=2301,$a=2302,Cc=2303,Rc=2400,Pc=2401,Ic=2402;var pf=3200;var gl=0,mf=1,Si="",At="srgb",vr="srgb-linear",br="linear",ut="srgb";var Ka=7680;var gf=519,xf=512,_f=513,yf=514,sh=515,vf=516,bf=517,rh=518,ah=519,oh=35044;var lh="300 es",In=2e3,Us=2001;function Dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=Sr("canvas");return n.style.display="block",n}var md={},Os=null;function Mr(...n){let e="THREE."+n.shift();Os?Os("log",e,...n):console.log(e,...n)}function Mf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Mf(n);let e="THREE."+n.shift();if(Os)Os("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Mf(n);let e="THREE."+n.shift();if(Os)Os("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _r(...n){let e=n.join(" ");e in md||(md[e]=!0,Be(...n))}function Tf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wf={[Qa]:Qa,[to]:so,[no]:no,[ks]:io,[eo]:eo,[so]:to,[ro]:ro,[io]:ks},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,Tr=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function km(n,e){return(n%e+e)%e}function ac(n,e,t){return(1-t)*n+t*e}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(n,e){if(e.constructor===Float32Array)return n;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cf(n,e){if(e.constructor===Float32Array)return n;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var Ve=fh,$n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],g=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==d||c!==g||h!==x){let f=l*d+c*g+h*x+p*_;f<0&&(d=-d,g=-g,x=-x,_=-_,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+d*o,c=c*m+g*o,h=h*m+x*o,p=p*m+_*o}else{l=l*m+d*o,c=c*m+g*o,h=h*m+x*o,p=p*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],d=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+h*p+l*g-c*d,e[t+1]=l*x+h*d+c*p-o*g,e[t+2]=c*x+h*g+o*d-l*p,e[t+3]=h*x-o*p-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p-d*g*x;break;case"YXZ":this._x=d*h*p+c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p+d*g*x;break;case"ZXY":this._x=d*h*p-c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p-d*g*x;break;case"ZYX":this._x=d*h*p-c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p+d*g*x;break;case"YZX":this._x=d*h*p+c*g*x,this._y=c*g*p+d*h*x,this._z=c*h*x-d*g*p,this._w=c*h*p-d*g*x;break;case"XZY":this._x=d*h*p-c*g*x,this._y=c*g*p-d*h*x,this._z=c*h*x+d*g*p,this._w=c*h*p+d*g*x;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var Y=ph,oc=new Y,gd=new $n,mh=class mh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],g=i[5],x=i[8],_=s[0],f=s[3],m=s[6],v=s[1],E=s[4],S=s[7],R=s[2],C=s[5],y=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*f+o*E+l*C,r[6]=a*m+o*S+l*y,r[1]=c*_+h*v+p*R,r[4]=c*f+h*E+p*C,r[7]=c*m+h*S+p*y,r[2]=d*_+g*v+x*R,r[5]=d*f+g*E+x*C,r[8]=d*m+g*S+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,g=c*r-a*l,x=t*p+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var We=mh,lc=new We,xd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:e,whitePoint:i,transfer:br,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:xd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),n}var it=Fm();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=Sr("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gi(t[i]/255)*255):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Um=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Om=0,hc=new Y,dn=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=un,a=vi,o=Xn,l=vn,c=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=as(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Jc;dn.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],g=l[5],x=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(g+1)/2,R=(m+1)/2,C=(h+d)/4,y=(p+_)/4,T=(x+f)/4;return E>S&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=y/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-x)*(f-x)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-x)/v,this.y=(p-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var Mt=gh,co=class extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends co{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wr=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ro=class Ro{constructor(e,t,i,s,r,a,o,l,c,h,p,d,g,x,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,d,g,x,_,f)}set(e,t,i,s,r,a,o,l,c,h,p,d,g,x,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=g,m[7]=x,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*p,x=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=g+x*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,g=l*p,x=c*h,_=c*p;t[0]=d+_*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=g*o-x,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,g=l*p,x=c*h,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,g=a*p,x=o*h,_=o*p;t[0]=l*h,t[4]=x*c-g,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=_-d*p,t[8]=x*p+g,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*p+x,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,g=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+_,t[5]=a*h,t[9]=g*p-x,t[2]=x*p-g,t[6]=o*h,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bm,e,zm)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ai.crossVectors(i,Tn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ai.crossVectors(i,Tn)),Ai.normalize(),Ea.crossVectors(Tn,Ai),s[0]=Ai.x,s[4]=Ea.x,s[8]=Tn.x,s[1]=Ai.y,s[5]=Ea.y,s[9]=Tn.y,s[2]=Ai.z,s[6]=Ea.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],g=i[13],x=i[2],_=i[6],f=i[10],m=i[14],v=i[3],E=i[7],S=i[11],R=i[15],C=s[0],y=s[4],T=s[8],O=s[12],k=s[1],H=s[5],G=s[9],ie=s[13],U=s[2],se=s[6],ae=s[10],ne=s[14],de=s[3],A=s[7],L=s[11],P=s[15];return r[0]=a*C+o*k+l*U+c*de,r[4]=a*y+o*H+l*se+c*A,r[8]=a*T+o*G+l*ae+c*L,r[12]=a*O+o*ie+l*ne+c*P,r[1]=h*C+p*k+d*U+g*de,r[5]=h*y+p*H+d*se+g*A,r[9]=h*T+p*G+d*ae+g*L,r[13]=h*O+p*ie+d*ne+g*P,r[2]=x*C+_*k+f*U+m*de,r[6]=x*y+_*H+f*se+m*A,r[10]=x*T+_*G+f*ae+m*L,r[14]=x*O+_*ie+f*ne+m*P,r[3]=v*C+E*k+S*U+R*de,r[7]=v*y+E*H+S*se+R*A,r[11]=v*T+E*G+S*ae+R*L,r[15]=v*O+E*ie+S*ne+R*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],g=e[14],x=e[3],_=e[7],f=e[11],m=e[15],v=l*g-c*d,E=o*g-c*p,S=o*d-l*p,R=a*g-c*h,C=a*d-l*h,y=a*p-o*h;return t*(_*v-f*E+m*S)-i*(x*v-f*R+m*C)+s*(x*E-_*R+m*y)-r*(x*S-_*C+f*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],g=e[11],x=e[12],_=e[13],f=e[14],m=e[15],v=t*o-i*a,E=t*l-s*a,S=t*c-r*a,R=i*l-s*o,C=i*c-r*o,y=s*c-r*l,T=h*_-p*x,O=h*f-d*x,k=h*m-g*x,H=p*f-d*_,G=p*m-g*_,ie=d*m-g*f,U=v*ie-E*G+S*H+R*k-C*O+y*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let se=1/U;return e[0]=(o*ie-l*G+c*H)*se,e[1]=(s*G-i*ie-r*H)*se,e[2]=(_*y-f*C+m*R)*se,e[3]=(d*C-p*y-g*R)*se,e[4]=(l*k-a*ie-c*O)*se,e[5]=(t*ie-s*k+r*O)*se,e[6]=(f*S-x*y-m*E)*se,e[7]=(h*y-d*S+g*E)*se,e[8]=(a*G-o*k+c*T)*se,e[9]=(i*k-t*G-r*T)*se,e[10]=(x*C-_*S+m*v)*se,e[11]=(p*S-h*C-g*v)*se,e[12]=(o*O-a*H-l*T)*se,e[13]=(t*H-i*O+s*T)*se,e[14]=(_*E-x*R-f*v)*se,e[15]=(h*R-p*E+d*v)*se,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,g=r*h,x=r*p,_=a*h,f=a*p,m=o*p,v=l*c,E=l*h,S=l*p,R=i.x,C=i.y,y=i.z;return s[0]=(1-(_+m))*R,s[1]=(g+S)*R,s[2]=(x-E)*R,s[3]=0,s[4]=(g-S)*C,s[5]=(1-(d+m))*C,s[6]=(f+v)*C,s[7]=0,s[8]=(x+E)*y,s[9]=(f-v)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,p=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,t.setFromRotationMatrix(Un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===In)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===In)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ro.prototype.isMatrix4=!0;var vt=Ro,_s=new Y,Un=new vt,Bm=new Y(0,0,0),zm=new Y(1,1,1),Ai=new Y,Ea=new Y,Tn=new Y,yd=new vt,vd=new $n,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,bd=new Y,ys=new $n,hi=new vt,Aa=new Y,ur=new Y,Vm=new Y,Hm=new $n,Sd=new Y(1,0,0),Md=new Y(0,1,0),Td=new Y(0,0,1),wd={type:"added"},Wm={type:"removed"},vs={type:"childadded",child:null},uc={type:"childremoved",child:null},zt=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new _i,i=new $n,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new We}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Aa.copy(e):Aa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ur,Aa,this.up):hi.lookAt(Aa,ur,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(hi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),vs.child=e,this.dispatchEvent(vs),vs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new Y(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=km(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=dc(a,r,e+1/3),this.g=dc(a,r,e),this.b=dc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return it.workingToColorSpace(sn.copy(this),e),Math.round(rt(sn.r*255,0,255))*65536+Math.round(rt(sn.g*255,0,255))*256+Math.round(rt(sn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=At){it.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ca);let i=ac(Ci.h,Ca.h,t),s=ac(Ci.s,Ca.s,t),r=ac(Ci.l,Ca.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ye;Ye.NAMES=Rf;var Ar=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new Y,ui=new Y,fc=new Y,di=new Y,bs=new Y,Ss=new Y,Ed=new Y,pc=new Y,mc=new Y,gc=new Y,xc=new Mt,_c=new Mt,yc=new Mt,mi=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),ui.subVectors(i,t),fc.subVectors(e,t);let a=On.dot(On),o=On.dot(ui),l=On.dot(fc),c=ui.dot(ui),h=ui.dot(fc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,g=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),ui.subVectors(e,t),On.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,i),Ss.subVectors(r,i),pc.subVectors(e,i);let l=bs.dot(pc),c=Ss.dot(pc);if(l<=0&&c<=0)return t.copy(i);mc.subVectors(e,s);let h=bs.dot(mc),p=Ss.dot(mc);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(bs,a);gc.subVectors(e,r);let g=bs.dot(gc),x=Ss.dot(gc);if(x>=0&&g<=x)return t.copy(r);let _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ss,o);let f=h*x-g*p;if(f<=0&&p-h>=0&&g-x>=0)return Ed.subVectors(r,s),o=(p-h)/(p-h+(g-x)),t.copy(s).addScaledVector(Ed,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Pa.subVectors(this.max,dr),Ms.subVectors(e.a,dr),Ts.subVectors(e.b,dr),ws.subVectors(e.c,dr),Ri.subVectors(Ts,Ms),Pi.subVectors(ws,Ts),Zi.subVectors(Ms,ws);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return!vc(t,Ms,Ts,ws,Pa)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Ms,Ts,ws,Pa))?!1:(Ia.crossVectors(Ri,Pi),t=[Ia.x,Ia.y,Ia.z],vc(t,Ms,Ts,ws,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Bn=new Y,Ra=new Li,Ms=new Y,Ts=new Y,ws=new Y,Ri=new Y,Pi=new Y,Zi=new Y,dr=new Y,Pa=new Y,Ia=new Y,Ji=new Y;function vc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new Y,La=new Ve,qm=0,Bt=class extends Jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?xl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cf(e,this.array)}};var Rr=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pr=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ym=new Li,fr=new Y,bc=new Y,Qi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ym.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(bc)),this.expandByPoint(fr.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jm=0,Pn=new vt,Sc=new zt,Es=new Y,wn=new Li,pr=new Li,jt=new Y,Dt=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?Pr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(wn.min,pr.min),wn.expandByPoint(jt),jt.addVectors(wn.max,pr.max),wn.expandByPoint(jt)):(wn.expandByPoint(pr.min),wn.expandByPoint(pr.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),jt.add(Es)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new Y,l[O]=new Y;let h=new Y,p=new Y,d=new Y,g=new Ve,x=new Ve,_=new Ve,f=new Y,m=new Y;function v(O,k,H){c[O]=c[k]=c[H]=1,h.fromBufferAttribute(i,O),p.fromBufferAttribute(i,k),d.fromBufferAttribute(i,H),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,k),_.fromBufferAttribute(r,H),p.sub(h),d.sub(h),x.sub(g),_.sub(g);let G=1/(x.x*_.y-_.x*x.y);isFinite(G)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(G),m.copy(d).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(G),o[O].add(f),o[k].add(f),o[H].add(f),l[O].add(m),l[k].add(m),l[H].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,k=E.length;O<k;++O){let H=E[O],G=H.start,ie=H.count;for(let U=G,se=G+ie;U<se;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new Y,R=new Y,C=new Y,y=new Y;function T(O){C.fromBufferAttribute(s,O),y.copy(C);let k=o[O];S.copy(k),S.sub(C.multiplyScalar(C.dot(k))).normalize(),R.crossVectors(y,k);let G=R.dot(l[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,G)}for(let O=0,k=i.count;O<k;++O)c[O]&&T(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,p=new Y;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),g=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*h;for(let m=0;m<h;m++)d[x++]=c[g++]}return new Bt(d,h,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],g=e(d,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let g=c[p];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,g=p.length;d<g;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ad(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=as()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var hn=new Y,Gs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?xl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cf(e,this.data.array)}},Mc=new Y,Zm=new Y,Jm=new We,zn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mc.subVectors(i,t).cross(Zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$m=0,Kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Ys,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,mr=new Y,Cs=new Y,Rs=new Y,Ps=new Ve,gr=new Ve,Pf=new vt,Da=new Y,xr=new Y,Na=new Y,Cd=new Ve,Tc=new Ve,Rd=new Ve,Qn=class extends zt{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ir(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Gs(i,3,0,!1)),As.setAttribute("uv",new Gs(i,2,3,!1))}this.geometry=As,this.material=e,this.center=new Ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),Pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ka(Da.set(-.5,-.5,0),Rs,a,Cs,s,r),ka(xr.set(.5,-.5,0),Rs,a,Cs,s,r),ka(Na.set(.5,.5,0),Rs,a,Cs,s,r),Cd.set(0,0),Tc.set(1,0),Rd.set(1,1);let o=e.ray.intersectTriangle(Da,xr,Na,!1,mr);if(o===null&&(ka(xr.set(-.5,.5,0),Rs,a,Cs,s,r),Tc.set(0,1),o=e.ray.intersectTriangle(Da,Na,xr,!1,mr),o===null))return;let l=e.ray.origin.distanceTo(mr);l<e.near||l>e.far||t.push({distance:l,point:mr.clone(),uv:mi.getInterpolation(mr,Da,xr,Na,Cd,Tc,Rd,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ka(n,e,t,i,s,r){Ps.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(gr.x=r*Ps.x-s*Ps.y,gr.y=s*Ps.x+r*Ps.y):gr.copy(Ps),n.copy(e),n.x+=gr.x,n.y+=gr.y,n.applyMatrix4(Pf)}var pi=new Y,wc=new Y,Fa=new Y,Ua=new Y,Lr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wc.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Ua.dot(this.direction),l=-Ua.dot(Fa),c=Ua.lengthSq(),h=Math.abs(1-a*a),p,d,g,x;if(h>0)if(p=a*l-o,d=a*o-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let _=1/h;p*=_,d*=_,g=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),g=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(wc).addScaledVector(Fa,d),g}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,g=e.z-a.z,x=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=i.x-a.x,v=i.y-a.y,E=i.z-a.z,S=Math.abs(l),R=Math.abs(c),C=Math.abs(h),y,T,O,k,H,G,ie,U,se,ae,ne,de;if(S>=R&&S>=C?(O=l,G=p,se=x,de=m,l>=0?(y=c,T=h,k=d,H=g,ie=_,U=f,ae=v,ne=E):(y=h,T=c,k=g,H=d,ie=f,U=_,ae=E,ne=v)):R>=C?(O=c,G=d,se=_,de=v,c>=0?(y=h,T=l,k=g,H=p,ie=f,U=x,ae=E,ne=m):(y=l,T=h,k=p,H=g,ie=x,U=f,ae=m,ne=E)):(O=h,G=g,se=f,de=E,h>=0?(y=l,T=c,k=p,H=d,ie=x,U=_,ae=m,ne=v):(y=c,T=l,k=d,H=p,ie=_,U=x,ae=v,ne=m)),O===0)return null;let A=y/O,L=T/O,P=1/O,Z=k-A*G,le=H-L*G,j=ie-A*se,he=U-L*se,ue=ae-A*de,_e=ne-L*de,pe=ue*he-_e*j,Le=Z*_e-le*ue,Je=j*le-he*Z;if(s){if(pe<0||Le<0||Je<0)return null}else if((pe<0||Le<0||Je<0)&&(pe>0||Le>0||Je>0))return null;let Ae=pe+Le+Je;if(Ae===0)return null;let st=P*(pe*G+Le*se+Je*de);return(Ae>0?st<0:st>0)?null:this.at(st/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pd=new vt,$i=new Lr,Oa=new Qi,Id=new Y,Ba=new Y,za=new Y,Ga=new Y,Ec=new Y,Va=new Y,Ld=new Y,Ha=new Y,je=class extends zt{constructor(e=new Dt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Ec.fromBufferAttribute(p,e),a?Va.addScaledVector(Ec,h):Va.addScaledVector(Ec.sub(t),h))}t.add(Va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Oa.containsPoint($i.origin)===!1&&($i.intersectSphere(Oa,Id)===null||$i.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let f=d[x],m=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let S=v,R=E;S<R;S+=3){let C=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);s=Wa(this,m,e,i,c,h,p,C,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let f=x,m=_;f<m;f+=3){let v=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);s=Wa(this,a,e,i,c,h,p,v,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let f=d[x],m=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let S=v,R=E;S<R;S+=3){let C=S,y=S+1,T=S+2;s=Wa(this,m,e,i,c,h,p,C,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let f=x,m=_;f<m;f+=3){let v=f,E=f+1,S=f+2;s=Wa(this,a,e,i,c,h,p,v,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Km(n,e,t,i,s,r,a,o){let l;if(e.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:n}}function Wa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ba),n.getVertexPosition(l,za),n.getVertexPosition(c,Ga);let h=Km(n,e,t,i,Ba,za,Ga,Ld);if(h){let p=new Y;mi.getBarycoord(Ld,Ba,za,Ga,p),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,p,new Ve)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,p,new Ve)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,p,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Y,materialIndex:0};mi.getNormal(Ba,za,Ga,d.normal),h.face=d,h.barycoord=p}return h}var uo=class extends dn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Zt,h=Zt,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Qi,Qm=new Ve(.5,.5),Xa=new Y,Di=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],g=r[7],x=r[8],_=r[9],f=r[10],m=r[11],v=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,g-h,m-x,R-v).normalize(),s[1].setComponents(c+a,g+h,m+x,R+v).normalize(),s[2].setComponents(c+o,g+p,m+_,R+E).normalize(),s[3].setComponents(c-o,g-p,m-_,R-E).normalize(),i)s[4].setComponents(l,d,f,S).normalize(),s[5].setComponents(c-l,g-d,m-f,R-S).normalize();else if(s[4].setComponents(c-l,g-d,m-f,R-S).normalize(),t===In)s[5].setComponents(c+l,g+d,m+f,R+S).normalize();else if(t===Us)s[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Qm.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new vt,fo=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Di),i[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var es=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new vt,Lc=new Lr,qa=new Qi,Ya=new Y,Vs=class extends zt{constructor(e=new Dt,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Nd.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(Nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=d,_=g;x<_;x++){let f=c.getX(x);Ya.fromBufferAttribute(p,f),kd(Ya,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=d,_=g;x<_;x++)Ya.fromBufferAttribute(p,x),kd(Ya,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(n,e,t,i,s,r,a){let o=Lc.distanceSqToPoint(n);if(o<t){let l=new Y;Lc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Dr=class extends dn{constructor(e=[],t=ss,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},An=class extends dn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends dn{constructor(e,t,i=Vn,s,r,a,o=Zt,l=Zt,c,h=xi,p=1){if(h!==xi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends yi{constructor(e,t=Vn,i=ss,s,r,a=Zt,o=Zt,l,c=xi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2));function x(_,f,m,v,E,S,R,C,y,T,O){let k=S/y,H=R/T,G=S/2,ie=R/2,U=C/2,se=y+1,ae=T+1,ne=0,de=0,A=new Y;for(let L=0;L<ae;L++){let P=L*H-ie;for(let Z=0;Z<se;Z++){let le=Z*k-G;A[_]=le*v,A[f]=P*E,A[m]=U,c.push(A.x,A.y,A.z),A[_]=0,A[f]=0,A[m]=C>0?1:-1,h.push(A.x,A.y,A.z),p.push(Z/y),p.push(1-L/T),ne+=1}}for(let L=0;L<T;L++)for(let P=0;P<y;P++){let Z=d+P+se*L,le=d+P+se*(L+1),j=d+(P+1)+se*(L+1),he=d+(P+1)+se*L;l.push(Z,le,he),l.push(le,j,he),de+=6}o.addGroup(g,de,O),g+=de,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ht=class n extends Dt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,g=2*p+d,x=i*2+r,_=s+1,f=new Y,m=new Y;for(let v=0;v<=x;v++){let E=0,S=0,R=0,C=0;if(v<=i){let O=v/i,k=O*Math.PI/2;S=-h-e*Math.cos(k),R=e*Math.sin(k),C=-e*Math.cos(k),E=O*p}else if(v<=i+r){let O=(v-i)/r;S=-h+O*t,R=e,C=0,E=p+O*d}else{let O=(v-i-r)/i,k=O*Math.PI/2;S=h+e*Math.sin(k),R=e*Math.cos(k),C=e*Math.sin(k),E=p+d+O*p}let y=Math.max(0,Math.min(1,E/g)),T=0;v===0?T=.5/s:v===x&&(T=-.5/s);for(let O=0;O<=s;O++){let k=O/s,H=k*Math.PI*2,G=Math.sin(H),ie=Math.cos(H);m.x=-R*ie,m.y=S,m.z=R*G,o.push(m.x,m.y,m.z),f.set(-R*ie,C,R*G),f.normalize(),l.push(f.x,f.y,f.z),c.push(k+T,y)}if(v>0){let O=(v-1)*_;for(let k=0;k<s;k++){let H=O+k,G=O+k+1,ie=v*_+k,U=v*_+k+1;a.push(H,G,ie),a.push(G,U,ie)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fr=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new Y,h=new Ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let g=i+p/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],g=[],x=0,_=[],f=i/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(g,2));function v(){let S=new Y,R=new Y,C=0,y=(t-e)/i;for(let T=0;T<=r;T++){let O=[],k=T/r,H=k*(t-e)+e;for(let G=0;G<=s;G++){let ie=G/s,U=ie*l+o,se=Math.sin(U),ae=Math.cos(U);R.x=H*se,R.y=-k*i+f,R.z=H*ae,p.push(R.x,R.y,R.z),S.set(se,y,ae).normalize(),d.push(S.x,S.y,S.z),g.push(ie,1-k),O.push(x++)}_.push(O)}for(let T=0;T<s;T++)for(let O=0;O<r;O++){let k=_[O][T],H=_[O+1][T],G=_[O+1][T+1],ie=_[O][T+1];(e>0||O!==0)&&(h.push(k,H,ie),C+=3),(t>0||O!==r-1)&&(h.push(H,G,ie),C+=3)}c.addGroup(m,C,0),m+=C}function E(S){let R=x,C=new Ve,y=new Y,T=0,O=S===!0?e:t,k=S===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,f*k,0),d.push(0,k,0),g.push(.5,.5),x++;let H=x;for(let G=0;G<=s;G++){let U=G/s*l+o,se=Math.cos(U),ae=Math.sin(U);y.x=O*ae,y.y=f*k,y.z=O*se,p.push(y.x,y.y,y.z),d.push(0,k,0),C.x=se*.5+.5,C.y=ae*.5*k+.5,g.push(C.x,C.y),x++}for(let G=0;G<s;G++){let ie=R+G,U=H+G;S===!0?h.push(U,U+1,ie):h.push(U+1,U,ie),T+=3}c.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ln=class n extends Kt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new Y,S=new Y,R=new Y;for(let C=0;C<t.length;C+=3)g(t[C+0],E),g(t[C+1],S),g(t[C+2],R),l(E,S,R,v)}function l(v,E,S,R){let C=R+1,y=[];for(let T=0;T<=C;T++){y[T]=[];let O=v.clone().lerp(S,T/C),k=E.clone().lerp(S,T/C),H=C-T;for(let G=0;G<=H;G++)G===0&&T===C?y[T][G]=O:y[T][G]=O.clone().lerp(k,G/H)}for(let T=0;T<C;T++)for(let O=0;O<2*(C-T)-1;O++){let k=Math.floor(O/2);O%2===0?(d(y[T][k+1]),d(y[T+1][k]),d(y[T][k])):(d(y[T][k+1]),d(y[T+1][k+1]),d(y[T+1][k]))}}function c(v){let E=new Y;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let v=new Y;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=f(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(S,1-R)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let E=a[v+0],S=a[v+2],R=a[v+4],C=Math.max(E,S,R),y=Math.min(E,S,R);C>.9&&y<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function g(v,E){let S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function x(){let v=new Y,E=new Y,S=new Y,R=new Y,C=new Ve,y=new Ve,T=new Ve;for(let O=0,k=0;O<r.length;O+=9,k+=6){v.set(r[O+0],r[O+1],r[O+2]),E.set(r[O+3],r[O+4],r[O+5]),S.set(r[O+6],r[O+7],r[O+8]),C.set(a[k+0],a[k+1]),y.set(a[k+2],a[k+3]),T.set(a[k+4],a[k+5]),R.copy(v).add(E).add(S).divideScalar(3);let H=f(R);_(C,k+0,v,H),_(y,k+2,E,H),_(T,k+4,S,H)}}function _(v,E,S,R){R<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=R/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ur=class n extends po{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ni=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,g=[],x=[],_=[],f=[];for(let m=0;m<h;m++){let v=m*d-a;for(let E=0;E<c;E++){let S=E*p-r;x.push(S,-v,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,S=v+c*(m+1),R=v+1+c*(m+1),C=v+1+c*m;g.push(E,S,C),g.push(S,R,C)}this.setIndex(g),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nt=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new Y,d=new Y,g=[],x=[],_=[],f=[];for(let m=0;m<=i;m++){let v=[],E=m/i,S=a+E*o,R=e*Math.cos(S),C=Math.sqrt(e*e-R*R),y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let O=T/t,k=s+O*r;p.x=-C*Math.cos(k),p.y=R,p.z=C*Math.sin(k),x.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),f.push(O+y,1-E),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let E=h[m][v+1],S=h[m][v],R=h[m+1][v],C=h[m+1][v+1];(m!==0||a>0)&&g.push(E,S,C),(m!==i-1||l<Math.PI)&&g.push(S,R,C)}this.setIndex(g),this.setAttribute("position",new ht(x,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new Y,g=new Y,x=new Y;for(let _=0;_<=i;_++){let f=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;g.x=(e+t*Math.cos(f))*Math.cos(v),g.y=(e+t*Math.cos(f))*Math.sin(v),g.z=t*Math.sin(f),c.push(g.x,g.y,g.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),x.subVectors(g,d).normalize(),h.push(x.x,x.y,x.z),p.push(m/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let m=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,E=(s+1)*(_-1)+f,S=(s+1)*_+f;l.push(m,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Fd(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let s in i)e[s]=i[s]}return e}function Fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ch(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var If={clone:os,merge:rn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yn=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-i;break;case Ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,l=2*i-t;break;case Ic:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),_=x*x,f=_*x,m=-d*f+2*d*_-d*x,v=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*x+1,E=(-1-g)*f+(1.5+g)*_+.5*x,S=g*f-g*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+v*a[c+R]+E*a[l+R]+S*a[p+R];return r}},yo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},vo=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends ki{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(i-t)/(s-t),_=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let _=a[c+x],f=a[l+x],m=g*d+x*2,v=p[m],E=p[m+1],S=e*d+x*2,R=h[S],C=h[S+1],y=s0(i,t,v,R,s);r[x]=Lf(y,_,E,C,f)}return r}};function Lf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function i0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function s0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Lf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=i0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ja(e.settings)&&(i.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break;case Cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ja(this.settings)&&(Ud(this.settings.inTangents,e),Ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ja(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,g=p+i;for(let x=0;x!==i;++x){let _=t[p+x];if(_!==t[d+x]||_!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ud(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=oo;var Fi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=yr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="color";var Mo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Mo.prototype.ValueTypeName="number";var To=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Rn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=yr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};wo.prototype.ValueTypeName="vector";var Eo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let g=c[p],x=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Eo,Ao=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Br=class extends Oi{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ac=new vt,Bd=new Y,zd=new Y,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Za=new Y,Ja=new $n,jn=new Y,zr=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Za,Ja,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Za,Ja,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new Y,Gd=new Ve,Vd=new Ve,$t=class extends zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dc=class extends Hs{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Gr=class extends Oi{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nc=class extends Hs{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends Oi{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends Hs{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Oi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Wr=class extends Oi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ls=-90,Ds=1,Xs=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new $t(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new $t(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new $t(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Co=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",r0=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",a0="[^"+hh.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",uh),l0=/(WCOD+)?/.source.replace("WCOD",a0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),u0=new RegExp("^"+o0+l0+c0+h0+"$"),d0=["material","materials","bones","map"],Fc=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Fc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var xh=class xh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};xh.prototype.isMatrix2=!0;var Uc=xh;function dh(n,e,t,i){let s=f0(i);switch(t){case th:return n*e;case ih:return n*e/s.components*s.byteLength;case Uo:return n*e/s.components*s.byteLength;case Gi:return n*e*2/s.components*s.byteLength;case Oo:return n*e*2/s.components*s.byteLength;case nh:return n*e*3/s.components*s.byteLength;case Xn:return n*e*4/s.components*s.byteLength;case Bo:return n*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jr:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:case Ho:return Math.max(n,16)*Math.max(e,8)/4;case zo:case Vo:return Math.max(n,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Jr:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $r:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(n){switch(n){case vn:case $c:return{byteLength:1,components:1};case Zs:case Kc:case Wn:return{byteLength:2,components:1};case ko:case Fo:return{byteLength:2,components:4};case Vn:case No:case Hn:return{byteLength:4,components:1};case Qc:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function v0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((g,x)=>g.start-x.start);let d=0;for(let g=1;g<p.length;g++){let x=p[d],_=p[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,p[d]=_)}p.length=d+1;for(let g=0,x=p.length;g<x;g++){let _=p[g];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,k0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_g=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ax=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:b0,alphahash_pars_fragment:S0,alphamap_fragment:M0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:E0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:k0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:H0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:j0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:$0,envmap_fragment:K0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:eg,envmap_pars_vertex:tg,envmap_physical_pars_fragment:dg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:ag,gradientmap_pars_fragment:og,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:vg,lights_fragment_end:bg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Eg,map_fragment:Ag,map_pars_fragment:Cg,map_particle_fragment:Rg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:kg,morphtarget_pars_vertex:Fg,morphtarget_vertex:Ug,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:jg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:$g,dithering_fragment:Kg,dithering_pars_fragment:Qg,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:yx,background_vert:vx,background_frag:bx,backgroundCube_vert:Sx,backgroundCube_frag:Mx,cube_vert:Tx,cube_frag:wx,depth_vert:Ex,depth_frag:Ax,distance_vert:Cx,distance_frag:Rx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:kx,meshlambert_vert:Fx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:jx,points_frag:Zx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:Kx,sprite_frag:Qx},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ii={basic:{uniforms:rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:rn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:rn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:rn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:rn([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:rn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:rn([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:rn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:rn([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:rn([we.common,we.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:rn([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ii.physical={uniforms:rn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var _l={r:0,b:0,g:0},e_=new vt,np=new We;np.set(-1,0,0,0,1,0,0,0,1);function t_(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,h=null,p=0,d=null;function g(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function x(v){let E=!1,S=g(v);S===null?f(a,o):S&&S.isColor&&(f(S,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,E){let S=g(E);S&&S.isCubeTexture?(c===void 0&&(c=new je(new Ct(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:os(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=it.getTransfer(S.colorSpace)!==ut,(h!==S||p!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,p=S.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new je(new Ni(2,2),new ei({name:"BackgroundMaterial",uniforms:os(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||p!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,p=S.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,E){v.getRGB(_l,ch(n)),t.buffers.color.setClear(_l.r,_l.g,_l.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:x,addToRenderList:_,dispose:m}}function n_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(H,G,ie,U,se){let ae=!1,ne=p(H,U,ie,G);r!==ne&&(r=ne,c(r.object)),ae=g(H,U,ie,se),ae&&x(H,U,ie,se),se!==null&&e.update(se,n.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,S(H,G,ie,U),se!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function p(H,G,ie,U){let se=U.wireframe===!0,ae=i[G.id];ae===void 0&&(ae={},i[G.id]=ae);let ne=H.isInstancedMesh===!0?H.id:0,de=ae[ne];de===void 0&&(de={},ae[ne]=de);let A=de[ie.id];A===void 0&&(A={},de[ie.id]=A);let L=A[se];return L===void 0&&(L=d(l()),A[se]=L),L}function d(H){let G=[],ie=[],U=[];for(let se=0;se<t;se++)G[se]=0,ie[se]=0,U[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:ie,attributeDivisors:U,object:H,attributes:{},index:null}}function g(H,G,ie,U){let se=r.attributes,ae=G.attributes,ne=0,de=ie.getAttributes();for(let A in de)if(de[A].location>=0){let P=se[A],Z=ae[A];if(Z===void 0&&(A==="instanceMatrix"&&H.instanceMatrix&&(Z=H.instanceMatrix),A==="instanceColor"&&H.instanceColor&&(Z=H.instanceColor)),P===void 0||P.attribute!==Z||Z&&P.data!==Z.data)return!0;ne++}return r.attributesNum!==ne||r.index!==U}function x(H,G,ie,U){let se={},ae=G.attributes,ne=0,de=ie.getAttributes();for(let A in de)if(de[A].location>=0){let P=ae[A];P===void 0&&(A==="instanceMatrix"&&H.instanceMatrix&&(P=H.instanceMatrix),A==="instanceColor"&&H.instanceColor&&(P=H.instanceColor));let Z={};Z.attribute=P,P&&P.data&&(Z.data=P.data),se[A]=Z,ne++}r.attributes=se,r.attributesNum=ne,r.index=U}function _(){let H=r.newAttributes;for(let G=0,ie=H.length;G<ie;G++)H[G]=0}function f(H){m(H,0)}function m(H,G){let ie=r.newAttributes,U=r.enabledAttributes,se=r.attributeDivisors;ie[H]=1,U[H]===0&&(n.enableVertexAttribArray(H),U[H]=1),se[H]!==G&&(n.vertexAttribDivisor(H,G),se[H]=G)}function v(){let H=r.newAttributes,G=r.enabledAttributes;for(let ie=0,U=G.length;ie<U;ie++)G[ie]!==H[ie]&&(n.disableVertexAttribArray(ie),G[ie]=0)}function E(H,G,ie,U,se,ae,ne){ne===!0?n.vertexAttribIPointer(H,G,ie,se,ae):n.vertexAttribPointer(H,G,ie,U,se,ae)}function S(H,G,ie,U){_();let se=U.attributes,ae=ie.getAttributes(),ne=G.defaultAttributeValues;for(let de in ae){let A=ae[de];if(A.location>=0){let L=se[de];if(L===void 0&&(de==="instanceMatrix"&&H.instanceMatrix&&(L=H.instanceMatrix),de==="instanceColor"&&H.instanceColor&&(L=H.instanceColor)),L!==void 0){let P=L.normalized,Z=L.itemSize,le=e.get(L);if(le===void 0)continue;let j=le.buffer,he=le.type,ue=le.bytesPerElement,_e=he===n.INT||he===n.UNSIGNED_INT||L.gpuType===No;if(L.isInterleavedBufferAttribute){let pe=L.data,Le=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Je=L.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<A.locationSize;Ae++)m(A.location+Ae,pe.meshPerAttribute);H.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<A.locationSize;Ae++)f(A.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ae=0;Ae<A.locationSize;Ae++)E(A.location+Ae,Z/A.locationSize,he,P,Le*ue,(Je+Z/A.locationSize*Ae)*ue,_e)}else{if(L.isInstancedBufferAttribute){for(let pe=0;pe<A.locationSize;pe++)m(A.location+pe,L.meshPerAttribute);H.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let pe=0;pe<A.locationSize;pe++)f(A.location+pe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let pe=0;pe<A.locationSize;pe++)E(A.location+pe,Z/A.locationSize,he,P,Z*ue,Z/A.locationSize*pe*ue,_e)}}else if(ne!==void 0){let P=ne[de];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(A.location,P);break;case 3:n.vertexAttrib3fv(A.location,P);break;case 4:n.vertexAttrib4fv(A.location,P);break;default:n.vertexAttrib1fv(A.location,P)}}}}v()}function R(){O();for(let H in i){let G=i[H];for(let ie in G){let U=G[ie];for(let se in U){let ae=U[se];for(let ne in ae)h(ae[ne].object),delete ae[ne];delete U[se]}}delete i[H]}}function C(H){if(i[H.id]===void 0)return;let G=i[H.id];for(let ie in G){let U=G[ie];for(let se in U){let ae=U[se];for(let ne in ae)h(ae[ne].object),delete ae[ne];delete U[se]}}delete i[H.id]}function y(H){for(let G in i){let ie=i[G];for(let U in ie){let se=ie[U];if(se[H.id]===void 0)continue;let ae=se[H.id];for(let ne in ae)h(ae[ne].object),delete ae[ne];delete se[H.id]}}}function T(H){for(let G in i){let ie=i[G],U=H.isInstancedMesh===!0?H.id:0,se=ie[U];if(se!==void 0){for(let ae in se){let ne=se[ae];for(let de in ne)h(ne[de].object),delete ne[de];delete se[ae]}delete ie[U],Object.keys(ie).length===0&&delete i[G]}}}function O(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:k,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function i_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Xn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vn&&y!==Hn&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:R,samples:C}}function r_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||i!==0||s;return s=d,i=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,g){let x=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,m=n.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let v=r?0:i,E=v*4,S=m.clippingState||null;l.value=S,S=h(x,d,E,g);for(let R=0;R!==E;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,g,x){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let m=g+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,S=g;E!==_;++E,S+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var ea=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ct(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ns});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=un),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Nf=256,a_=3,o_=20,ip=256,sp=16,l_=3,c_=new Y,h_=new Ye,vl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new je(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=c_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(h_));let f=new Xs(i,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nf,Ef(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===js?this._setSize(e.image.length===0?Nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kf(e,!1,!1),i=Math.log2(e)-a_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ss||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=d_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-l_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function kf(n,e,t){return new ea(n,{minFilter:vi,generateMipmaps:e,type:Wn,colorSpace:vr,depthBuffer:t})}function ta(n,e,t){return new ei({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:fn,blending:ns,depthTest:!1,depthWrite:!1})}function u_(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d_(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f_(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ff(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uf(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function p_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Io||g===Lo)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new ea(x.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Io||g===Lo,_=g===ss||g===js;if(x||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new vl(n)),f=x?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let v=d.image;return x&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new vl(n)),f=x?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,g){return g===Io?d.mapping=ss:g===Lo&&(d.mapping=js),d}function l(d){let g=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function m_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_r("WebGLRenderer: "+i+" extension not supported."),s}}}function g_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let f in _)e.update(_[f],n.ARRAY_BUFFER)}function p(x){let _=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,E=f.count>=65535?Pr:Rr,S=new E(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,O=0;T<v;T+=3){let k=y[T+0],H=y[T+1],G=y[T+2];R[O++]=k,R[O++]=H,R[O++]=H,R[O++]=G,R[O++]=G,R[O++]=k}}else{m=f.version;for(let y=0,T=0;y<v;y+=3){let O=y+0,k=y+1,H=y+2;R[T++]=O,R[T++]=k,R[T++]=k,R[T++]=H,R[T++]=H,R[T++]=O}}S.version=m;let C=r.get(x);C&&e.remove(C),r.set(x,S)}function d(x){let _=r.get(x);if(_){let f=x.index;f!==null&&_.version<f.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function x_(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*a,g),t.update(d,i,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let _=0;for(let f=0;f<g;f++)_+=d[f];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function __(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function y_(n,e,t){let i=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let O=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;g===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let C=new Float32Array(S*R*4*p),y=new wr(C,S,R,p);y.type=Hn,y.needsUpdate=!0;let T=E*4;for(let k=0;k<p;k++){let H=f[k],G=m[k],ie=v[k],U=S*R*4*k;for(let se=0;se<H.count;se++){let ae=se*T;g===!0&&(s.fromBufferAttribute(H,se),C[U+ae+0]=s.x,C[U+ae+1]=s.y,C[U+ae+2]=s.z,C[U+ae+3]=0),x===!0&&(s.fromBufferAttribute(G,se),C[U+ae+4]=s.x,C[U+ae+5]=s.y,C[U+ae+6]=s.z,C[U+ae+7]=0),_===!0&&(s.fromBufferAttribute(ie,se),C[U+ae+8]=s.x,C[U+ae+9]=s.y,C[U+ae+10]=s.z,C[U+ae+11]=ie.itemSize===4?s.w:1)}}d={count:p,texture:y,size:new Ve(S,R)},i.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function v_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var b_={[Hc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function S_(n,e,t,i,s,r){let a=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let p=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,p),g=new Vr(-1,1,1,-1,0,1),x=null,_=null,f=!1,m,v=null,E=[],S=!1;this.setSize=function(R,C){a.setSize(R,C),o!==null&&o.setSize(R,C),l!==null&&l.setSize(R,C);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(R,C)}},this.setEffects=function(R){E=R,S=E.length>0&&E[0].isRenderPass===!0;let C=a.width,y=a.height;E.length>0&&o===null&&(o=new En(C,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new En(C,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(O=>O.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new yi(C,y),r===!0&&(c.format=bi,c.type=rs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let O=0;O<E.length;O++){let k=E[O];k.setSize&&k.setSize(C,y),T&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(R,C){if(f||R.toneMapping===ti&&E.length===0)return!1;if(v=C,C!==null){let y=C.width,T=C.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return S===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=ti,!0},this.hasRenderPass=function(){return S},this.end=function(R,C){R.toneMapping=m,f=!0;let y=a,T=o;for(let O=0;O<E.length;O++){let k=E[O];k.enabled!==!1&&(k.render(R,T,y,C),k.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(x!==R.outputColorSpace||_!==R.toneMapping){x=R.outputColorSpace,_=R.toneMapping,p.defines={},it.getTransfer(x)===ut&&(p.defines.SRGB_TRANSFER="");let O=b_[_];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(v),R.render(d,g),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var rp=new dn,ap=new yi(1,1),op=new Nr(1),lp=new wr,cp=new ho,hp=new Dr,Of=[],Bf=[],zf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function $s(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),Xt(t,i)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),Xt(t,i)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),Xt(t,i)}}function P_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function N_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Ml(n){return n.version===0&&(n.compareFunction=ah,n.needsUpdate=!0),n}function O_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ml(ap):r=rp,t.setTexture2D(e||r,s)}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ml(op):r=hp,t.setTextureCube(e||r,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lp,s)}function V_(n){switch(n){case 5126:return M_;case 35664:return T_;case 35665:return w_;case 35666:return E_;case 35674:return A_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return k_;case 36295:return F_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return G_}}function H_(n,e){n.uniform1fv(this.addr,e)}function W_(n,e){let t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function X_(n,e){let t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function q_(n,e){let t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function Y_(n,e){let t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j_(n,e){let t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z_(n,e){let t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J_(n,e){n.uniform1iv(this.addr,e)}function $_(n,e){n.uniform2iv(this.addr,e)}function K_(n,e){n.uniform3iv(this.addr,e)}function Q_(n,e){n.uniform4iv(this.addr,e)}function ey(n,e){n.uniform1uiv(this.addr,e)}function ty(n,e){n.uniform2uiv(this.addr,e)}function ny(n,e){n.uniform3uiv(this.addr,e)}function iy(n,e){n.uniform4uiv(this.addr,e)}function sy(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ml(ap):a=rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ry(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cp,r[a])}function ay(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ml(op):a=hp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function oy(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lp,r[a])}function ly(n){switch(n){case 5126:return H_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return j_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return Q_;case 5125:return ey;case 36294:return ty;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}},bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function cy(n,e,t){let i=n.name,s=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hf(t,c===void 0?new vh(o,n,e):new bh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Sh(o),Hf(t,p)),t=p}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);cy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hy=37297,uy=0;function dy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xf=new We;function fy(n){it._getMatrix(Xf,it.workingColorSpace,n);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case br:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dy(n.getShaderSource(e),o)}else return r}function py(n,e){let t=fy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[Hc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[qc]:"ACESFilmic",[jc]:"AgX",[Zc]:"Neutral",[Yc]:"Custom"};function gy(n,e){let t=my[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yl=new Y;function xy(){it.getLuminanceCoefficients(yl);let n=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function yy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qr(n){return n!==""}function Yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(by,Sy)}function Sy(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(My,Ty)}function Ty(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var wy={[ts]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Ey(n){return wy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[js]:"ENVMAP_MODE_REFRACTION"};function Cy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Po]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function Py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[n.combine]||"ENVMAP_BLENDING_NONE"}function Iy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ey(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(t),p=Py(t),d=_y(t),g=yy(r),x=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(_=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ti?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,py("linearToOutputTexel",t.outputColorSpace),xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Mh(a),a=Yf(a,t),a=jf(a,t),o=Mh(o),o=Yf(o,t),o=jf(o,t),a=Zf(a),o=Zf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+_+a,E=m+f+o,S=Wf(s,s.VERTEX_SHADER,v),R=Wf(s,s.FRAGMENT_SHADER,E);s.attachShader(x,S),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(k){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(S)||"",ie=s.getShaderInfoLog(R)||"",U=H.trim(),se=G.trim(),ae=ie.trim(),ne=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,R);else{let A=qf(s,S,"vertex"),L=qf(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+U+`
`+A+`
`+L)}else U!==""?Be("WebGLProgram: Program Info Log:",U):(se===""||ae==="")&&(de=!1);de&&(k.diagnostics={runnable:ne,programLog:U,vertexShader:{log:se,prefix:_},fragmentShader:{log:ae,prefix:f}})}s.deleteShader(S),s.deleteShader(R),y=new Js(s,x),T=vy(s,x)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,hy)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}var Ly=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wh(e),t.set(e,i)),i}},wh=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Dy(n){return n===Gi||n===Jr||n===$r}function Ny(n,e,t,i,s,r){let a=new Er,o=new Th,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,O,k,H,G){let ie=k.fog,U=H.geometry,se=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,ae=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ne=e.get(y.envMap||se,ae),de=d[y.type],A=i.precision;y.precision!==null&&(A=i.getMaxPrecision(y.precision),A!==y.precision&&Be("WebGLProgram.getParameters:",y.precision,"not supported, using",A,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,P=L!==void 0?L.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let le,j,he,ue;if(de){let Te=ii[de];le=Te.vertexShader,j=Te.fragmentShader}else{le=y.vertexShader,j=y.fragmentShader;let Te=o.getVertexShaderStage(y),ft=o.getFragmentShaderStage(y);o.update(y,Te,ft),he=Te.id,ue=ft.id}let _e=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Le=H.isInstancedMesh===!0,Je=H.isBatchedMesh===!0,Ae=!!y.map,st=!!y.matcap,Qe=!!ne,et=Qe&&ne.isPMREMTexture===!0,Pt=!!y.aoMap,It=!!y.lightMap,Qt=!!y.bumpMap&&y.wireframe===!1,dt=!!y.normalMap,Mn=!!y.displacementMap,kt=!!y.emissiveMap,gn=!!y.metalnessMap,ln=!!y.roughnessMap,xn=y.anisotropy>0,W=y.clearcoat>0,_n=y.diffuseRoughness>0,xt=y.dispersion>0,_t=y.retroreflectivity>0,Se=y.iridescence>0,Lt=y.sheen>0,Oe=y.transmission>0,Ge=xn&&!!y.anisotropyMap,I=W&&!!y.clearcoatMap,b=W&&!!y.clearcoatNormalMap,J=W&&!!y.clearcoatRoughnessMap,w=_n&&!!y.diffuseRoughnessMap,N=Se&&!!y.iridescenceMap,B=Se&&!!y.iridescenceThicknessMap,V=Lt&&!!y.sheenColorMap,X=Lt&&!!y.sheenRoughnessMap,Q=!!y.specularMap,ce=!!y.specularColorMap,D=!!y.specularIntensityMap,ee=Oe&&!!y.transmissionMap,te=Oe&&!!y.thicknessMap,xe=!!y.gradientMap,me=!!y.alphaMap,ye=y.alphaTest>0,ke=!!y.alphaHash,$e=!!y.extensions,ge=ti;y.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Ue=et?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,Ze={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:j,defines:y.defines,customVertexShaderID:he,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:A,batching:Je,batchingColor:Je&&H._colorsTexture!==null,instancing:Le,instancingColor:Le&&H.instanceColor!==null,instancingMorph:Le&&H.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:st,envMap:Qe,envMapMode:Qe&&ne.mapping,envMapPMREM:et,envMapMaxLod:et?Ue.length-1:null,envMapSize:et?Ue[0].width:null,aoMap:Pt,lightMap:It,bumpMap:Qt,normalMap:dt,displacementMap:Mn,emissiveMap:kt,normalMapObjectSpace:dt&&y.normalMapType===mf,normalMapTangentSpace:dt&&y.normalMapType===gl,packedNormalMap:dt&&y.normalMapType===gl&&Dy(y.normalMap.format),metalnessMap:gn,roughnessMap:ln,anisotropy:xn,anisotropyMap:Ge,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:_n,diffuseRoughnessMap:w,dispersion:xt,retroreflection:_t,iridescence:Se,iridescenceMap:N,iridescenceThicknessMap:B,sheen:Lt,sheenColorMap:V,sheenRoughnessMap:X,specularMap:Q,specularColorMap:ce,specularIntensityMap:D,transmission:Oe,transmissionMap:ee,thicknessMap:te,gradientMap:xe,opaque:y.transparent===!1&&y.blending===Ys&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:ke,combine:y.combine,mapUv:Ae&&g(y.map.channel),aoMapUv:Pt&&g(y.aoMap.channel),lightMapUv:It&&g(y.lightMap.channel),bumpMapUv:Qt&&g(y.bumpMap.channel),normalMapUv:dt&&g(y.normalMap.channel),displacementMapUv:Mn&&g(y.displacementMap.channel),emissiveMapUv:kt&&g(y.emissiveMap.channel),metalnessMapUv:gn&&g(y.metalnessMap.channel),roughnessMapUv:ln&&g(y.roughnessMap.channel),anisotropyMapUv:Ge&&g(y.anisotropyMap.channel),clearcoatMapUv:I&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:w&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:N&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:B&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:V&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(y.sheenRoughnessMap.channel),specularMapUv:Q&&g(y.specularMap.channel),specularColorMapUv:ce&&g(y.specularColorMap.channel),specularIntensityMapUv:D&&g(y.specularIntensityMap.channel),transmissionMapUv:ee&&g(y.transmissionMap.channel),thicknessMapUv:te&&g(y.thicknessMap.channel),alphaMapUv:me&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||xn),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!U.attributes.uv&&(Ae||me),fog:!!ie,useFog:y.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pe,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:Z,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===ut,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let O in y.defines)T.push(O),T.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(f(T,y),m(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function f(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let T=d[y.type],O;if(T){let k=ii[T];O=If.clone(k.uniforms)}else O=y.uniforms;return O}function E(y,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new Iy(n,T,y,s),c.push(O),h.set(T,O)),O}function S(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:C}}function ky(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $f(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,x,_,f,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:g,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=g,v.material=x,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=f,v.group=m),e++,v}function l(d,g,x,_,f,m,v){v.reversedDepth===!0&&(f=-f);let E=o(d,g,x,_,f,m);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(d,g,x,_,f,m){let v=o(d,g,x,_,f,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,g){t.length>1&&t.sort(d||Fy),i.length>1&&i.sort(g||$f),s.length>1&&s.sort(g||$f)}function p(){for(let d=e,g=n.length;d<g;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Uy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Kf,n.set(i,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ye};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function By(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zy=0;function Gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vy(n){let e=new Oy,t=By(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,r=new vt,a=new vt;function o(c){let h=0,p=0,d=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let g=0,x=0,_=0,f=0,m=0,v=0,E=0,S=0,R=0,C=0,y=0,T=0,O=0,k=0;c.sort(Gy);for(let G=0,ie=c.length;G<ie;G++){let U=c[G],se=U.color,ae=U.intensity,ne=U.distance,de=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Gi?de=U.shadow.map.texture:de=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=se.r*ae,p+=se.g*ae,d+=se.b*ae;else if(U.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(U.sh.coefficients[A],ae);k++}else if(U.isSunLight){let A=e.get(U);if(A.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let L=U.shadow,P=t.get(U);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[x]=P,i.sunShadowMap[x]=de;let Z=L.getViewportCount();for(let le=0;le<Z;le++)i.sunShadowMatrix[_+le]=L.getMatrix(le),i.sunShadowCascade[_+le]=L._cascadeData[le];_+=Z,x++}i.sun[g]=A,g++}else if(U.isDirectionalLight){let A=e.get(U);if(A.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let L=U.shadow,P=t.get(U);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=de,i.directionalShadowMatrix[f]=U.shadow.matrix,R++}i.directional[f]=A,f++}else if(U.isSpotLight){let A=e.get(U);A.position.setFromMatrixPosition(U.matrixWorld),A.color.copy(se).multiplyScalar(ae),A.distance=ne,A.coneCos=Math.cos(U.angle),A.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),A.decay=U.decay,i.spot[v]=A;let L=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,L.updateMatrices(U),U.castShadow&&O++),i.spotLightMatrix[v]=L.matrix,U.castShadow){let P=t.get(U);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=de,y++}v++}else if(U.isRectAreaLight){let A=e.get(U);A.color.copy(se).multiplyScalar(ae),A.halfWidth.set(U.width*.5,0,0),A.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=A,E++}else if(U.isPointLight){let A=e.get(U);if(A.color.copy(U.color).multiplyScalar(U.intensity),A.distance=U.distance,A.decay=U.decay,U.castShadow){let L=U.shadow,P=t.get(U);P.shadowIntensity=L.intensity,P.shadowBias=L.bias,P.shadowNormalBias=L.normalBias,P.shadowRadius=L.radius,P.shadowMapSize=L.mapSize,P.shadowCameraNear=L.camera.near,P.shadowCameraFar=L.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=de,i.pointShadowMatrix[m]=U.shadow.matrix,C++}i.point[m]=A,m++}else if(U.isHemisphereLight){let A=e.get(U);A.skyColor.copy(U.color).multiplyScalar(ae),A.groundColor.copy(U.groundColor).multiplyScalar(ae),i.hemi[S]=A,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let H=i.hash;(H.sunLength!==g||H.directionalLength!==f||H.pointLength!==m||H.spotLength!==v||H.rectAreaLength!==E||H.hemiLength!==S||H.numSunShadows!==x||H.numDirectionalShadows!==R||H.numPointShadows!==C||H.numSpotShadows!==y||H.numSpotMaps!==T||H.numLightProbes!==k)&&(i.sun.length=g,i.directional.length=f,i.spot.length=v,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=k,H.sunLength=g,H.directionalLength=f,H.pointLength=m,H.spotLength=v,H.rectAreaLength=E,H.hemiLength=S,H.numSunShadows=x,H.numDirectionalShadows=R,H.numPointShadows=C,H.numSpotShadows=y,H.numSpotMaps=T,H.numLightProbes=k,i.version=zy++)}function l(c,h){let p=0,d=0,g=0,x=0,_=0,f=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let R=i.sun[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),p++}else if(S.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(S.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let R=i.hemi[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Qf(n){let e=new Vy(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qf(n),e.set(s,[o])):r>=a.length?(o=new Qf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qy=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Yy=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ep=new vt,Kr=new Y,yh=new Y;function jy(n,e,t){let i=new Di,s=new Ve,r=new Ve,a=new Mt,o=new go,l=new xo,c={},h=t.maxTextureSize,p={[Bi]:fn,[fn]:Bi,[Dn]:Dn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Dt;x.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let m=this.type;this.render=function(C,y,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;this.type===Xd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let O=n.getRenderTarget(),k=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ns),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ie=m!==this.type;ie&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(se=>se.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,se=C.length;U<se;U++){let ae=C[U],ne=ae.shadow;if(ne===void 0){Be("WebGLShadowMap:",ae,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let de=ne.getFrameExtents();s.multiply(de),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,ne.mapSize.y=r.y));let A=n.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=A,ne.map===null||ie===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===qs){if(ae.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new En(s.x,s.y,{format:Gi,type:Wn,minFilter:un,magFilter:un,generateMipmaps:!1}),ne.map.texture.name=ae.name+".shadowMap",ne.map.depthTexture=new yi(s.x,s.y,Hn),ne.map.depthTexture.name=ae.name+".shadowMapDepth",ne.map.depthTexture.format=xi,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Zt,ne.map.depthTexture.magFilter=Zt}else ae.isPointLight?(ne.map=new ea(s.x),ne.map.depthTexture=new Nr(s.x,Vn)):(ne.map=new En(s.x,s.y),ne.map.depthTexture=new yi(s.x,s.y,Vn)),ne.map.depthTexture.name=ae.name+".shadowMap",ne.map.depthTexture.format=xi,this.type===ts?(ne.map.depthTexture.compareFunction=A?rh:sh,ne.map.depthTexture.minFilter=un,ne.map.depthTexture.magFilter=un):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=Zt,ne.map.depthTexture.magFilter=Zt);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==s.x||ne.map.height!==s.y)&&ne.map.setSize(s.x,s.y);let L=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();ae.isPointLight!==!0&&ne.updateMatrices(ae,T);let P=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:T.layers;for(let Z=0;Z<L;Z++){let le=ne.getCamera(Z);if(ae.isPointLight){let j=ne.camera,he=ne.matrix,ue=ae.distance||j.far;ue!==j.far&&(j.far=ue,j.updateProjectionMatrix()),Kr.setFromMatrixPosition(ae.matrixWorld),j.position.copy(Kr),yh.copy(j.position),yh.add(qy[Z]),j.up.copy(Yy[Z]),j.lookAt(yh),j.updateMatrixWorld(),he.makeTranslation(-Kr.x,-Kr.y,-Kr.z),ep.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(ep,j.coordinateSystem,j.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)n.setRenderTarget(ne.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(ne.map),n.clear());let j=ne.getViewport(Z);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),G.viewport(a)}i=ne.getFrustum(Z),S(y,T,le,ae,P,this.type)}ne.isPointLightShadow!==!0&&this.type===qs&&v(ne,T),ne.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(O,k,H)};function v(C,y){let T=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new En(s.x,s.y,{format:Gi,type:Wn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,_,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,T,g,_,null)}function E(C,y,T,O){let k=null,H=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)k=H;else if(k=T.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let G=k.uuid,ie=y.uuid,U=c[G];U===void 0&&(U={},c[G]=U);let se=U[ie];se===void 0&&(se=k.clone(),U[ie]=se,y.addEventListener("dispose",R)),k=se}if(k.visible=y.visible,k.wireframe=y.wireframe,O===qs?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:p[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let G=n.properties.get(k);G.light=T}return k}function S(C,y,T,O,k,H){if(C.visible===!1)return;if(C.layers.test(k)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&H===qs)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let U=e.update(C),se=C.material;if(Array.isArray(se)){let ae=U.groups;for(let ne=0,de=ae.length;ne<de;ne++){let A=ae[ne],L=se[A.materialIndex];if(L&&L.visible){let P=E(C,L,O,H);C.onBeforeShadow(n,C,y,T,U,P,A),n.renderBufferDirect(T,null,U,P,C,A),C.onAfterShadow(n,C,y,T,U,P,A)}}}else if(se.visible){let ae=E(C,se,O,H);C.onBeforeShadow(n,C,y,T,U,ae,null),n.renderBufferDirect(T,null,U,ae,C,null),C.onAfterShadow(n,C,y,T,U,ae,null)}}let ie=C.children;for(let U=0,se=ie.length;U<se;U++)S(ie[U],y,T,O,k,H)}function R(C){C.target.removeEventListener("dispose",R);for(let T in c){let O=c[T],k=C.target.uuid;k in O&&(O[k].dispose(),delete O[k])}}}function Zy(n,e){function t(){let D=!1,ee=new Mt,te=null,xe=new Mt(0,0,0,0);return{setMask:function(me){te!==me&&!D&&(n.colorMask(me,me,me,me),te=me)},setLocked:function(me){D=me},setClear:function(me,ye,ke,$e,ge){ge===!0&&(me*=$e,ye*=$e,ke*=$e),ee.set(me,ye,ke,$e),xe.equals(ee)===!1&&(n.clearColor(me,ye,ke,$e),xe.copy(ee))},reset:function(){D=!1,te=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,te=null,xe=null,me=null;return{setReversed:function(ye){if(ee!==ye){let ke=e.get("EXT_clip_control");ye?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ee=ye;let $e=me;me=null,this.setClear($e)}},getReversed:function(){return ee},setTest:function(ye){ye?pe(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(ye){te!==ye&&!D&&(n.depthMask(ye),te=ye)},setFunc:function(ye){if(ee&&(ye=wf[ye]),xe!==ye){switch(ye){case Qa:n.depthFunc(n.NEVER);break;case eo:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case no:n.depthFunc(n.EQUAL);break;case io:n.depthFunc(n.GEQUAL);break;case so:n.depthFunc(n.GREATER);break;case ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=ye}},setLocked:function(ye){D=ye},setClear:function(ye){me!==ye&&(me=ye,ee&&(ye=1-ye),n.clearDepth(ye))},reset:function(){D=!1,te=null,xe=null,me=null,ee=!1}}}function s(){let D=!1,ee=null,te=null,xe=null,me=null,ye=null,ke=null,$e=null,ge=null;return{setTest:function(Ue){D||(Ue?pe(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!D&&(n.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,Ze,Te){(te!==Ue||xe!==Ze||me!==Te)&&(n.stencilFunc(Ue,Ze,Te),te=Ue,xe=Ze,me=Te)},setOp:function(Ue,Ze,Te){(ye!==Ue||ke!==Ze||$e!==Te)&&(n.stencilOp(Ue,Ze,Te),ye=Ue,ke=Ze,$e=Te)},setLocked:function(Ue){D=Ue},setClear:function(Ue){ge!==Ue&&(n.clearStencil(Ue),ge=Ue)},reset:function(){D=!1,ee=null,te=null,xe=null,me=null,ye=null,ke=null,$e=null,ge=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},d={},g=new WeakMap,x=[],_=null,f=!1,m=null,v=null,E=null,S=null,R=null,C=null,y=null,T=new Ye(0,0,0),O=0,k=!1,H=null,G=null,ie=null,U=null,se=null,ae=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,de=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(A)[1]),ne=de>=1):A.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),ne=de>=2);let L=null,P={},Z=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),j=new Mt().fromArray(Z),he=new Mt().fromArray(le);function ue(D,ee,te,xe){let me=new Uint8Array(4),ye=n.createTexture();n.bindTexture(D,ye),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<te;ke++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ee+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ye}let _e={};_e[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(ks),Qt(!1),dt(Oc),pe(n.CULL_FACE),Pt(ns);function pe(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Le(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Je(D,ee){return d[D]!==ee?(n.bindFramebuffer(D,ee),d[D]=ee,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ae(D,ee){let te=x,xe=!1;if(D){te=g.get(ee),te===void 0&&(te=[],g.set(ee,te));let me=D.textures;if(te.length!==me.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,ke=me.length;ye<ke;ye++)te[ye]=n.COLOR_ATTACHMENT0+ye;te.length=me.length,xe=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,xe=!0);xe&&n.drawBuffers(te)}function st(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let Qe={[is]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};Qe[Zd]=n.MIN,Qe[Jd]=n.MAX;let et={[$d]:n.ZERO,[Kd]:n.ONE,[Qd]:n.SRC_COLOR,[Gc]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[Vc]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(D,ee,te,xe,me,ye,ke,$e,ge,Ue){if(D===ns){f===!0&&(Le(n.BLEND),f=!1);return}if(f===!1&&(pe(n.BLEND),f=!0),D!==qd){if(D!==m||Ue!==k){if((v!==is||R!==is)&&(n.blendEquation(n.FUNC_ADD),v=is,R=is),Ue)switch(D){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFunc(n.ONE,n.ONE);break;case Bc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}E=null,S=null,C=null,y=null,T.set(0,0,0),O=0,m=D,k=Ue}return}me=me||ee,ye=ye||te,ke=ke||xe,(ee!==v||me!==R)&&(n.blendEquationSeparate(Qe[ee],Qe[me]),v=ee,R=me),(te!==E||xe!==S||ye!==C||ke!==y)&&(n.blendFuncSeparate(et[te],et[xe],et[ye],et[ke]),E=te,S=xe,C=ye,y=ke),($e.equals(T)===!1||ge!==O)&&(n.blendColor($e.r,$e.g,$e.b,ge),T.copy($e),O=ge),m=D,k=!1}function It(D,ee){D.side===Dn?Le(n.CULL_FACE):pe(n.CULL_FACE);let te=D.side===fn;ee&&(te=!te),Qt(te),D.blending===Ys&&D.transparent===!1?Pt(ns):Pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(D){H!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),H=D)}function dt(D){D!==Hd?(pe(n.CULL_FACE),D!==G&&(D===Oc?n.cullFace(n.BACK):D===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),G=D}function Mn(D){D!==ie&&(ne&&n.lineWidth(D),ie=D)}function kt(D,ee,te){D?(pe(n.POLYGON_OFFSET_FILL),(U!==ee||se!==te)&&(U=ee,se=te,a.getReversed()&&(ee=-ee,te=-te),n.polygonOffset(ee,te))):Le(n.POLYGON_OFFSET_FILL)}function gn(D){D?pe(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function ln(D){D===void 0&&(D=n.TEXTURE0+ae-1),L!==D&&(n.activeTexture(D),L=D)}function xn(D,ee,te){te===void 0&&(L===null?te=n.TEXTURE0+ae-1:te=L);let xe=P[te];xe===void 0&&(xe={type:void 0,texture:void 0},P[te]=xe),(xe.type!==D||xe.texture!==ee)&&(L!==te&&(n.activeTexture(te),L=te),n.bindTexture(D,ee||_e[D]),xe.type=D,xe.texture=ee)}function W(){let D=P[L];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _n(){try{n.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function _t(){try{n.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Se(){try{n.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ge(){try{n.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function I(){try{n.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function b(){try{n.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function J(){try{n.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function w(D){return p[D]!==void 0?p[D]:n.getParameter(D)}function N(D,ee){p[D]!==ee&&(n.pixelStorei(D,ee),p[D]=ee)}function B(D){j.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function V(D){he.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function X(D,ee){let te=c.get(ee);te===void 0&&(te=new WeakMap,c.set(ee,te));let xe=te.get(D);xe===void 0&&(xe=n.getUniformBlockIndex(ee,D.name),n.uniformBlockBinding(ee,xe,xe),te.set(D,xe))}function Q(D,ee,te){let me=c.get(ee).get(D);l[me]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,te),l[me]=te)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},L=null,P={},d={},l={},g=new WeakMap,x=[],_=null,f=!1,m=null,v=null,E=null,S=null,R=null,C=null,y=null,T=new Ye(0,0,0),O=0,k=!1,H=null,G=null,ie=null,U=null,se=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Le,bindFramebuffer:Je,drawBuffers:Ae,useProgram:st,setBlending:Pt,setMaterial:It,setFlipSided:Qt,setCullFace:dt,setLineWidth:Mn,setPolygonOffset:kt,setScissorTest:gn,activeTexture:ln,bindTexture:xn,unbindTexture:W,compressedTexImage2D:_n,compressedTexImage3D:xt,texImage2D:b,texImage3D:J,pixelStorei:N,getParameter:w,updateUBOMapping:X,uniformBlockBinding:Q,texStorage2D:Ge,texStorage3D:I,texSubImage2D:_t,texSubImage3D:Se,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Oe,scissor:B,viewport:V,reset:ce}}function Jy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,p=new Set,d,g=new WeakMap,x=new Set,_=new FinalizationRegistry(I=>x.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return f?new OffscreenCanvas(I,b):Sr("canvas")}function v(I,b,J){let w=1,N=Ge(I);if((N.width>J||N.height>J)&&(w=J/Math.max(N.width,N.height)),w<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let B=Math.floor(w*N.width),V=Math.floor(w*N.height);d===void 0&&(d=m(B,V));let X=b?m(B,V):d;return X.width=B,X.height=V,X.getContext("2d").drawImage(I,0,0,B,V),Be("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+B+"x"+V+")."),X}else return"data"in I&&Be("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),I;return I}function E(I){return I.generateMipmaps}function S(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(I,b,J,w,N,B=!1){if(I!==null){if(n[I]!==void 0)return n[I];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let V;w&&(V=e.get("EXT_texture_norm16"),V||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=b;if(b===n.RED&&(J===n.FLOAT&&(X=n.R32F),J===n.HALF_FLOAT&&(X=n.R16F),J===n.UNSIGNED_BYTE&&(X=n.R8),J===n.UNSIGNED_SHORT&&V&&(X=V.R16_EXT),J===n.SHORT&&V&&(X=V.R16_SNORM_EXT)),b===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.R8UI),J===n.UNSIGNED_SHORT&&(X=n.R16UI),J===n.UNSIGNED_INT&&(X=n.R32UI),J===n.BYTE&&(X=n.R8I),J===n.SHORT&&(X=n.R16I),J===n.INT&&(X=n.R32I)),b===n.RG&&(J===n.FLOAT&&(X=n.RG32F),J===n.HALF_FLOAT&&(X=n.RG16F),J===n.UNSIGNED_BYTE&&(X=n.RG8),J===n.UNSIGNED_SHORT&&V&&(X=V.RG16_EXT),J===n.SHORT&&V&&(X=V.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RG8UI),J===n.UNSIGNED_SHORT&&(X=n.RG16UI),J===n.UNSIGNED_INT&&(X=n.RG32UI),J===n.BYTE&&(X=n.RG8I),J===n.SHORT&&(X=n.RG16I),J===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGB8UI),J===n.UNSIGNED_SHORT&&(X=n.RGB16UI),J===n.UNSIGNED_INT&&(X=n.RGB32UI),J===n.BYTE&&(X=n.RGB8I),J===n.SHORT&&(X=n.RGB16I),J===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),J===n.UNSIGNED_INT&&(X=n.RGBA32UI),J===n.BYTE&&(X=n.RGBA8I),J===n.SHORT&&(X=n.RGBA16I),J===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(J===n.UNSIGNED_SHORT&&V&&(X=V.RGB16_EXT),J===n.SHORT&&V&&(X=V.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){let Q=B?br:it.getTransfer(N);J===n.FLOAT&&(X=n.RGBA32F),J===n.HALF_FLOAT&&(X=n.RGBA16F),J===n.UNSIGNED_BYTE&&(X=Q===ut?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&V&&(X=V.RGBA16_EXT),J===n.SHORT&&V&&(X=V.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(I,b){let J;return I?b===null||b===Vn||b===rs?J=n.DEPTH24_STENCIL8:b===Hn?J=n.DEPTH32F_STENCIL8:b===Zs&&(J=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vn||b===rs?J=n.DEPTH_COMPONENT24:b===Hn?J=n.DEPTH_COMPONENT32F:b===Zs&&(J=n.DEPTH_COMPONENT16),J}function T(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function O(I){let b=new WeakRef(I);i.get(I).__ref=b,x.add(b),_.register(I,b,b)}function k(I){let b=i.get(I).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function H(I){ie(I.target)}function G(I){U(I.target)}function ie(I){I.removeEventListener("dispose",H),k(I),ae(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function U(I){I.removeEventListener("dispose",G),k(I),de(I)}function se(){for(let I of x){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):ie(b))}x.clear(),p.clear()}function ae(I){let b=i.get(I);if(b.__webglInit===void 0)return;let J=I.source,w=g.get(J);if(w){let N=w[b.__cacheKey];N.usedTimes--,N.usedTimes===0&&ne(I),Object.keys(w).length===0&&g.delete(J)}i.remove(I)}function ne(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let J=I.source,w=g.get(J);delete w[b.__cacheKey],a.memory.textures--}function de(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=I.depthTexture;if(J&&J.renderTarget===I&&ie(J),I.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(b.__webglFramebuffer[N]))for(let B=0;B<b.__webglFramebuffer[N].length;B++)n.deleteFramebuffer(b.__webglFramebuffer[N][B]);else n.deleteFramebuffer(b.__webglFramebuffer[N]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[N])}else{if(Array.isArray(b.__webglFramebuffer))for(let N=0;N<b.__webglFramebuffer.length;N++)n.deleteFramebuffer(b.__webglFramebuffer[N]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let N=0;N<b.__webglColorRenderbuffer.length;N++)b.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[N]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let w=I.textures;for(let N=0,B=w.length;N<B;N++){let V=i.get(w[N]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(w[N])}i.remove(I)}let A=0;function L(){A=0}function P(){return A}function Z(I){A=I}function le(){let I=A;return I>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function j(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function he(I,b){let J=i.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){let w=I.image;if(w===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{It(J,I,b);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+b)}function ue(I,b){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){It(J,I,b);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+b)}function _e(I,b){let J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){It(J,I,b);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+b)}function pe(I,b){let J=i.get(I);if(I.version>0&&J.__version!==I.version){Qt(J,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+b)}let Le={[Fs]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},Je={[Zt]:n.NEAREST,[ff]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Ae={[xf]:n.NEVER,[ah]:n.ALWAYS,[_f]:n.LESS,[sh]:n.LEQUAL,[yf]:n.EQUAL,[rh]:n.GEQUAL,[vf]:n.GREATER,[bf]:n.NOTEQUAL};function st(I,b){if(b.type===Hn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===Do||b.magFilter===Xr||b.magFilter===vi||b.minFilter===un||b.minFilter===Do||b.minFilter===Xr||b.minFilter===vi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Le[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Le[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Le[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Je[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Je[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Xr&&b.minFilter!==vi||b.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qe(I,b){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",H),O(b));let w=b.source,N=g.get(w);N===void 0&&(N={},g.set(w,N));let B=j(b);if(B!==I.__cacheKey){N[B]===void 0&&(N[B]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),N[B].usedTimes++;let V=N[I.__cacheKey];V!==void 0&&(N[I.__cacheKey].usedTimes--,V.usedTimes===0&&ne(b)),I.__cacheKey=B,I.__webglTexture=N[B].texture}return J}function et(I,b,J){return Math.floor(Math.floor(I/J)/b)}function Pt(I,b,J,w){let B=I.updateRanges;if(B.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,J,w,b.data);else{B.sort((D,ee)=>D.start-ee.start);let V=0;for(let D=1;D<B.length;D++){let ee=B[V],te=B[D],xe=ee.start+ee.count,me=et(te.start,b.width,4),ye=et(ee.start,b.width,4);te.start<=xe+1&&me===ye&&et(te.start+te.count-1,b.width,4)===me?ee.count=Math.max(ee.count,te.start+te.count-ee.start):(++V,B[V]=te)}B.length=V+1;let X=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let D=0,ee=B.length;D<ee;D++){let te=B[D],xe=Math.floor(te.start/4),me=Math.ceil(te.count/4),ye=xe%b.width,ke=Math.floor(xe/b.width),$e=me,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,ye,ke,$e,ge,J,w,b.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function It(I,b,J){let w=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(w=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(w=n.TEXTURE_3D);let N=Qe(I,b),B=b.source;t.bindTexture(w,I.__webglTexture,n.TEXTURE0+J);let V=i.get(B);if(B.version!==V.__version||N===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=it.getPrimaries(it.workingColorSpace),Ue=b.colorSpace===Si?null:it.getPrimaries(b.colorSpace),Ze=b.colorSpace===Si||ge===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,s.maxTextureSize);Q=Oe(b,Q);let ce=r.convert(b.format,b.colorSpace),D=r.convert(b.type),ee=C(b.internalFormat,ce,D,b.normalized,b.colorSpace,b.isVideoTexture);st(w,b);let te,xe=b.mipmaps,me=b.isVideoTexture!==!0,ye=V.__version===void 0||N===!0,ke=B.dataReady,$e=T(b,Q);if(b.isDepthTexture)ee=y(b.format===bi,b.type),ye&&(me?t.texStorage2D(n.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ce,D,null));else if(b.isDataTexture)if(xe.length>0){me&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,ee,xe[0].width,xe[0].height);for(let ge=0,Ue=xe.length;ge<Ue;ge++)te=xe[ge],me?ke&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,te.width,te.height,ce,D,te.data):t.texImage2D(n.TEXTURE_2D,ge,ee,te.width,te.height,0,ce,D,te.data);b.generateMipmaps=!1}else me?(ye&&t.texStorage2D(n.TEXTURE_2D,$e,ee,Q.width,Q.height),ke&&Pt(b,Q,ce,D)):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ce,D,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,ee,xe[0].width,xe[0].height,Q.depth);for(let ge=0,Ue=xe.length;ge<Ue;ge++)if(te=xe[ge],b.format!==Xn)if(ce!==null)if(me){if(ke)if(b.layerUpdates.size>0){let Ze=dh(te.width,te.height,b.format,b.type);for(let Te of b.layerUpdates){let ft=te.data.subarray(Te*Ze/te.data.BYTES_PER_ELEMENT,(Te+1)*Ze/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Te,te.width,te.height,1,ce,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Q.depth,ce,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,ee,te.width,te.height,Q.depth,0,te.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Q.depth,ce,D,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,ee,te.width,te.height,Q.depth,0,ce,D,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&ye&&t.texStorage2D(n.TEXTURE_2D,$e,ee,xe[0].width,xe[0].height);for(let ge=0,Ue=xe.length;ge<Ue;ge++)te=xe[ge],b.format!==Xn?ce!==null?me?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,te.width,te.height,ce,te.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,ee,te.width,te.height,0,te.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ke&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,te.width,te.height,ce,D,te.data):t.texImage2D(n.TEXTURE_2D,ge,ee,te.width,te.height,0,ce,D,te.data)}else if(b.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,ee,Q.width,Q.height,Q.depth),ke)if(b.layerUpdates.size>0){let ge=dh(Q.width,Q.height,b.format,b.type);for(let Ue of b.layerUpdates){let Ze=Q.data.subarray(Ue*ge/Q.data.BYTES_PER_ELEMENT,(Ue+1)*ge/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,Q.width,Q.height,1,ce,D,Ze)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,D,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,ce,D,Q.data);else if(b.isData3DTexture)me?(ye&&t.texStorage3D(n.TEXTURE_3D,$e,ee,Q.width,Q.height,Q.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,D,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,ce,D,Q.data);else if(b.isFramebufferTexture){if(ye)if(me)t.texStorage2D(n.TEXTURE_2D,$e,ee,Q.width,Q.height);else{let ge=Q.width,Ue=Q.height;for(let Ze=0;Ze<$e;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,ee,ge,Ue,0,ce,D,null),ge>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ge=n.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),Q.parentNode!==ge){ge.appendChild(Q),p.add(b),ge.onpaint=Ue=>{let Ze=Ue.changedElements;for(let Te of p)Ze.includes(Te.image)&&(Te.needsUpdate=!0)},ge.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Ze=n.RGBA,Te=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,Te,ft,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(me&&ye){let ge=Ge(xe[0]);t.texStorage2D(n.TEXTURE_2D,$e,ee,ge.width,ge.height)}for(let ge=0,Ue=xe.length;ge<Ue;ge++)te=xe[ge],me?ke&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ce,D,te):t.texImage2D(n.TEXTURE_2D,ge,ee,ce,D,te);b.generateMipmaps=!1}else if(me){if(ye){let ge=Ge(Q);t.texStorage2D(n.TEXTURE_2D,$e,ee,ge.width,ge.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,D,Q)}else t.texImage2D(n.TEXTURE_2D,0,ee,ce,D,Q);E(b)&&b.mipmapsAutoUpdate===!0&&S(w),V.__version=B.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Qt(I,b,J){if(b.image.length!==6)return;let w=Qe(I,b),N=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);let B=i.get(N);if(N.version!==B.__version||w===!0){t.activeTexture(n.TEXTURE0+J);let V=it.getPrimaries(it.workingColorSpace),X=b.colorSpace===Si?null:it.getPrimaries(b.colorSpace),Q=b.colorSpace===Si||V===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let Te=0;Te<6;Te++)!ce&&!D?ee[Te]=v(b.image[Te],!0,s.maxCubemapSize):ee[Te]=D?b.image[Te].image:b.image[Te],ee[Te]=Oe(b,ee[Te]);let te=ee[0],xe=r.convert(b.format,b.colorSpace),me=r.convert(b.type),ye=C(b.internalFormat,xe,me,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,$e=B.__version===void 0||w===!0,ge=N.dataReady,Ue=T(b,te);st(n.TEXTURE_CUBE_MAP,b);let Ze;if(b.isDepthTexture){if(ye=y(b.format===bi,b.type),$e)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,te.width,te.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,te.width,te.height,0,xe,me,null)}else if(ce){ke&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ye,te.width,te.height);for(let Te=0;Te<6;Te++){Ze=ee[Te].mipmaps;for(let ft=0;ft<Ze.length;ft++){let qt=Ze[ft];b.format!==Xn?xe!==null?ke?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,qt.width,qt.height,xe,qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ye,qt.width,qt.height,0,qt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,qt.width,qt.height,xe,me,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ye,qt.width,qt.height,0,xe,me,qt.data)}}}else{if(Ze=b.mipmaps,ke&&$e){Ze.length>0&&Ue++;let Te=Ge(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ye,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(D){ke?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee[Te].width,ee[Te].height,xe,me,ee[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,ee[Te].width,ee[Te].height,0,xe,me,ee[Te].data);for(let ft=0;ft<Ze.length;ft++){let wi=Ze[ft].image[Te].image;ke?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,wi.width,wi.height,xe,me,wi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ye,wi.width,wi.height,0,xe,me,wi.data)}}else{ke?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe,me,ee[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,xe,me,ee[Te]);for(let ft=0;ft<Ze.length;ft++){let qt=Ze[ft];ke?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,xe,me,qt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ye,xe,me,qt.image[Te])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),B.__version=N.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function dt(I,b,J,w,N,B){let V=r.convert(J.format,J.colorSpace),X=r.convert(J.type),Q=C(J.internalFormat,V,X,J.normalized,J.colorSpace),ce=i.get(b),D=i.get(J);if(D.__renderTarget=b,!ce.__hasExternalTextures){let ee=Math.max(1,b.width>>B),te=Math.max(1,b.height>>B);N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?t.texImage3D(N,B,Q,ee,te,b.depth,0,V,X,null):t.texImage2D(N,B,Q,ee,te,0,V,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,N,D.__webglTexture,0,_t(b)):(N===n.TEXTURE_2D||N>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,w,N,D.__webglTexture,B),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mn(I,b,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let w=b.depthTexture,N=w&&w.isDepthTexture?w.type:null,B=y(b.stencilBuffer,N),V=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(b),B,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(b),B,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,B,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,I)}else{let w=b.textures;for(let N=0;N<w.length;N++){let B=w[N],V=r.convert(B.format,B.colorSpace),X=r.convert(B.type),Q=C(B.internalFormat,V,X,B.normalized,B.colorSpace);Se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(b),Q,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(I,b,J){let w=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=i.get(b.depthTexture);N.__renderTarget=b;let B=w?b.depthTexture.image[0]:b.depthTexture.image;(!N.__webglTexture||B.width!==b.width||B.height!==b.height)&&(B.width=b.width,B.height=b.height,b.depthTexture.needsUpdate=!0),w?pe(b.depthTexture,0):he(b.depthTexture,0);let V=N.__webglTexture,X=_t(b),Q=w?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ce=b.depthTexture.format===bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===xi)Se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Q,V,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Q,V,0);else if(b.depthTexture.format===bi)Se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Q,V,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Q,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(I){let b=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let w=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),w){let N=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,w.removeEventListener("dispose",N)};w.addEventListener("dispose",N),b.__depthDisposeCallback=N}b.__boundDepthTexture=w}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let w=0;w<6;w++)kt(b.__webglFramebuffer[w],I,w);else I.texture.mipmaps.length>0?kt(b.__webglFramebuffer[0],I,0):kt(b.__webglFramebuffer,I,0);else if(J){b.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[w]),b.__webglDepthbuffer[w]===void 0)b.__webglDepthbuffer[w]=n.createRenderbuffer(),Mn(b.__webglDepthbuffer[w],I,!1);else{let N=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=b.__webglDepthbuffer[w];n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,B)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Mn(b.__webglDepthbuffer,I,!1);else{let N=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,B)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ln(I,b,J){let w=i.get(I);b!==void 0&&dt(w.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&gn(I)}function xn(I){let b=I.texture,J=i.get(I),w=i.get(b);I.addEventListener("dispose",G),O(I);let N=I.textures,B=I.isWebGLCubeRenderTarget===!0,V=N.length>1;if(V||(w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture()),w.__version=b.version,a.memory.textures++),B){J.__webglFramebuffer=[];for(let X=0;X<6;X++)if(b.mipmaps.length>0){J.__webglFramebuffer[X]=[];for(let Q=0;Q<b.mipmaps.length;Q++)J.__webglFramebuffer[X][Q]=n.createFramebuffer()}else J.__webglFramebuffer[X]=n.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let X=0;X<b.mipmaps.length;X++)J.__webglFramebuffer[X]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(V)for(let X=0,Q=N.length;X<Q;X++){let ce=i.get(N[X]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Se(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let X=0;X<N.length;X++){let Q=N[X];J.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[X]);let ce=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),ee=C(Q.internalFormat,ce,D,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),te=_t(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ee,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,J.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Mn(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(B){t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture),st(n.TEXTURE_CUBE_MAP,b);for(let X=0;X<6;X++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)dt(J.__webglFramebuffer[X][Q],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else dt(J.__webglFramebuffer[X],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);E(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(V){for(let X=0,Q=N.length;X<Q;X++){let ce=N[X],D=i.get(ce),ee=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),st(ee,ce),dt(J.__webglFramebuffer,I,ce,n.COLOR_ATTACHMENT0+X,ee,0),E(ce)&&S(ee)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,w.__webglTexture),st(X,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)dt(J.__webglFramebuffer[Q],I,b,n.COLOR_ATTACHMENT0,X,Q);else dt(J.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,X,0);E(b)?S(X):b.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&gn(I)}function W(I){let b=I.textures;for(let J=0,w=b.length;J<w;J++){let N=b[J];if(E(N)&&N.mipmapsAutoUpdate===!0){let B=R(I),V=i.get(N).__webglTexture;t.bindTexture(B,V),S(B),t.unbindTexture()}}}let _n=[];function xt(I){if(I.samples>0){if(Se(I)===!1){let b=I.textures,J=I.width,w=I.height,N=n.COLOR_BUFFER_BIT,B=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(I),X=b.length>1;if(X)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(N|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(N|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let D=i.get(b[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,J,w,0,0,J,w,N,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(B),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let D=i.get(b[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function Se(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Oe(I,b){let J=I.colorSpace,w=I.format,N=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==vr&&J!==Si&&(it.getTransfer(J)===ut?(w!==Xn||N!==vn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",J)),b}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=L,this.getTextureUnits=P,this.setTextureUnits=Z,this.setTexture2D=he,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=pe,this.rebindTextures=ln,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Se,this.dispose=se}function $y(n,e){function t(i,s=Si){let r,a=it.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return n.BYTE;if(i===Kc)return n.SHORT;if(i===Zs)return n.UNSIGNED_SHORT;if(i===No)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===nh)return n.RGB;if(i===Xn)return n.RGBA;if(i===xi)return n.DEPTH_COMPONENT;if(i===bi)return n.DEPTH_STENCIL;if(i===ih)return n.RED;if(i===Uo)return n.RED_INTEGER;if(i===Gi)return n.RG;if(i===Oo)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===jr||i===Zr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Go||i===Vo||i===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===jo||i===Jr||i===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===Xo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return r.COMPRESSED_R11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jo||i===$o||i===Ko||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===pl||i===$r||i===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:Ky,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,g=null,x=null,_=typeof XRWebGLBinding<"u",f=new Eh,m={},v=t.getContextAttributes(),E=null,S=null,R=[],C=[],y=new Ve,T=null,O=null,k=new $t;k.viewport=new Mt;let H=new $t;H.viewport=new Mt;let G=[k,H],ie=new Co,U=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=R[j];return he===void 0&&(he=new zs,R[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=R[j];return he===void 0&&(he=new zs,R[j]=he),he.getGripSpace()},this.getHand=function(j){let he=R[j];return he===void 0&&(he=new zs,R[j]=he),he.getHandSpace()};function ae(j){let he=C.indexOf(j.inputSource);if(he===-1)return;let ue=R[he];ue!==void 0&&(ue.update(j.inputSource,j.frame,c||a),ue.dispatchEvent({type:j.type,data:j.inputSource}))}function ne(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",de);for(let j=0;j<R.length;j++){let he=C[j];he!==null&&(C[j]=null,R[j].disconnect(he))}U=null,se=null,f.reset();for(let j in m)delete m[j];if(e.setRenderTarget(E),g=null,d=null,p=null,s=null,S=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),O!==null){let j=O.camera;j.fov=O.fov,j.zoom=O.zoom,j.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",de),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?bi:xi,_e=v.stencil?rs:Vn);let Le={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new En(d.textureWidth,d.textureHeight,{format:Xn,type:vn,depthTexture:new yi(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new En(g.framebufferWidth,g.framebufferHeight,{format:Xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function de(j){for(let he=0;he<j.removed.length;he++){let ue=j.removed[he],_e=C.indexOf(ue);_e>=0&&(C[_e]=null,R[_e].disconnect(ue))}for(let he=0;he<j.added.length;he++){let ue=j.added[he],_e=C.indexOf(ue);if(_e===-1){for(let Le=0;Le<R.length;Le++)if(Le>=C.length){C.push(ue),_e=Le;break}else if(C[Le]===null){C[Le]=ue,_e=Le;break}if(_e===-1)break}let pe=R[_e];pe&&pe.connect(ue)}}function A(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let he=j.near,ue=j.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(ue=f.depthFar)),ie.near=H.near=k.near=he,ie.far=H.far=k.far=ue,(U!==ie.near||se!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),U=ie.near,se=ie.far),ie.layers.mask=j.layers.mask|6,k.layers.mask=ie.layers.mask&-5,H.layers.mask=ie.layers.mask&-3;let _e=j.parent,pe=ie.cameras;A(ie,_e);for(let Le=0;Le<pe.length;Le++)A(pe[Le],_e);ie.projectionMatrix.copy(k.projectionMatrix),ie.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&j.isPerspectiveCamera&&(O={camera:j,fov:j.fov,zoom:j.zoom}),L(j,ie,_e)};function L(j,he,ue){ue===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(ue.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Tr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(ie)},this.getCameraTexture=function(j){return m[j]};let P=null;function Z(j,he){if(h=he.getViewerPose(c||a),x=he,h!==null){let ue=h.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let _e=!1;ue.length!==ie.cameras.length&&(ie.cameras.length=0,_e=!0);for(let Ae=0;Ae<ue.length;Ae++){let st=ue[Ae],Qe=null;if(g!==null)Qe=g.getViewport(st);else{let Pt=p.getViewSubImage(d,st);Qe=Pt.viewport,Ae===0&&(e.setRenderTargetTextures(S,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(S))}let et=G[Ae];et===void 0&&(et=new $t,et.layers.enable(Ae),et.viewport=new Mt,G[Ae]=et),et.matrix.fromArray(st.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(st.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ae===0&&(ie.matrix.copy(et.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),_e===!0&&ie.cameras.push(et)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Ae=p.getDepthInformation(ue[0]);Ae&&Ae.isValid&&Ae.texture&&f.init(Ae,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Ae=0;Ae<ue.length;Ae++){let st=ue[Ae].camera;if(st){let Qe=m[st];Qe||(Qe=new kr,m[st]=Qe);let et=p.getCameraImage(st);Qe.sourceTexture=et}}}}for(let ue=0;ue<R.length;ue++){let _e=C[ue],pe=R[ue];_e!==null&&pe!==void 0&&pe.update(_e,he,c||a)}P&&P(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}let le=new tp;le.setAnimationLoop(Z),this.setAnimationLoop=function(j){P=j},this.dispose=function(){}}},ev=new vt,up=new We;up.set(-1,0,0,0,1,0,0,0,1);function tv(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,ch(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&g(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===fn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===fn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,S=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(up),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nv(n,e,t,i){let s={},r={};function a(v,E){let S=E.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",f));let R=E.program;i.updateUBOMapping(v,R);let C=e.render.frame;r[v.id]!==C&&(c(v),r[v.id]=C)}function l(v){let E=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,y=S.length;C<y;C++){let T=S[C];if(Array.isArray(T))for(let O=0,k=T.length;O<k;O++)h(T[O],C,O,R);else h(T,C,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,E,S,R){if(d(v,E,S,R)===!0){let C=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let O=0;O<y.length;O++){let k=y[O],H=_(k,!0);p(k,v.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,v.__data)}}function p(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function d(v,E,S,R){let C=v.value,y=E+"_"+S;if(Array.isArray(C)){R[y]===void 0&&(R[y]=[]);let T=R[y],O=!1;for(let k=0;k<C.length;k++)g(C[k],T,k)===!0&&(O=!0);return O}return g(C,R,y)}function g(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let R=E[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function x(v){let E=v.uniforms,S=0,R=16;for(let y=0,T=E.length;y<T;y++){let O=Array.isArray(E[y])?E[y]:[E[y]];for(let k=0,H=O.length;k<H;k++){let G=O[k],ie=Array.isArray(G.value)?G.value:[G.value],U=Array.isArray(E[y])||Array.isArray(G.value),se=S;for(let ne=0,de=ie.length;ne<de;ne++){let A=ie[ne],L=_(A,U),P=S%R,Z=P%L.boundary,le=P+Z;S+=Z,le!==0&&R-le<L.storage&&(S+=R-le),ne===0&&(se=S),S+=L.storage}let ae=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ae((S-se)/Float32Array.BYTES_PER_ELEMENT),G.__offset=se}}let C=S%R;return C>0&&(S+=R-C),v.__size=S,v.__cache={},this}function _(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(v){let E=v.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function sv(){return ni===null&&(ni=new uo(iv,16,16,Gi,Wn),ni.name="DFG_LUT",ni.minFilter=un,ni.magFilter=un,ni.wrapS=Zn,ni.wrapT=Zn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var bl=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:g=vn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=g,f=new Set([Bo,Oo,Uo]),m=new Set([vn,Vn,Zs,rs,ko,Fo]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,C=null,y=[],T=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,H=!1,G=null,ie=null,U=null,se=null;this._outputColorSpace=At;let ae=0,ne=0,de=null,A=-1,L=null,P=new Mt,Z=new Mt,le=null,j=new Ye(0),he=0,ue=t.width,_e=t.height,pe=1,Le=null,Je=null,Ae=new Mt(0,0,ue,_e),st=new Mt(0,0,ue,_e),Qe=!1,et=new Di,Pt=new fo,It=!1,Qt=!1,dt=new vt,Mn=new Y,kt=new Mt,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function xn(){return de===null?pe:1}let W=i;function _n(M,z){return t.getContext(M,z)}let xt,_t,Se,Lt,Oe,Ge,I,b,J,w,N,B,V,X,Q,ce,D,ee,te,xe,me,ye,ke;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Te,!1),W===null){let z="webgl2";if(W=_n(z,M),W===null)throw _n(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(M){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze("WebGLRenderer: "+M.message),M}function $e(){xt=new m_(W),xt.init(),me=new $y(W,xt),_t=new s_(W,xt,e,me),Se=new Zy(W,xt),_t.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),ie=W.createFramebuffer(),U=W.createFramebuffer(),se=W.createFramebuffer(),Lt=new __(W),Oe=new ky,Ge=new Jy(W,xt,Se,Oe,_t,me,Lt),I=new p_(k),b=new v0(W),ye=new n_(W,b),J=new g_(W,b,Lt,ye),w=new v_(W,J,b,ye,Lt),ee=new y_(W,_t,Ge),Q=new r_(Oe),N=new Ny(k,I,xt,_t,ye,Q),B=new tv(k,Oe),V=new Uy,X=new Hy(xt),D=new t_(k,I,Se,w,x,l),ce=new jy(k,w,_t),ke=new nv(W,Lt,_t,Se),te=new i_(W,xt,Lt),xe=new x_(W,xt,Lt),Lt.programs=N.programs,k.capabilities=_t,k.extensions=xt,k.properties=Oe,k.renderLists=V,k.shadowMap=ce,k.state=Se,k.info=Lt}_!==vn&&(O=new S_(_,t.width,t.height,o,s,r));let ge=new Ah(k,W);this.xr=ge,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let M=xt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(M){M!==void 0&&(pe=M,this.setSize(ue,_e,!1))},this.getSize=function(M){return M.set(ue,_e)},this.setSize=function(M,z,re=!0){if(ge.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=M,_e=z,t.width=Math.floor(M*pe),t.height=Math.floor(z*pe),re===!0&&(t.style.width=M+"px",t.style.height=z+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(ue*pe,_e*pe).floor()},this.setDrawingBufferSize=function(M,z,re){ue=M,_e=z,pe=re,t.width=Math.floor(M*re),t.height=Math.floor(z*re),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(_===vn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,z,re,$){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,z,re,$),Se.viewport(P.copy(Ae).multiplyScalar(xn()).round())},this.getScissor=function(M){return M.copy(st)},this.setScissor=function(M,z,re,$){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,z,re,$),Se.scissor(Z.copy(st).multiplyScalar(xn()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(M){Se.setScissorTest(Qe=M)},this.setOpaqueSort=function(M){Le=M},this.setTransparentSort=function(M){Je=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,re=!0){let $=0;if(M){let K=!1;if(de!==null){let be=de.texture.format;K=f.has(be)}if(K){let be=de.texture.type,Ce=m.has(be),ve=D.getClearColor(),Ee=D.getClearAlpha(),De=ve.r,qe=ve.g,tt=ve.b;Ce?(v[0]=De,v[1]=qe,v[2]=tt,v[3]=Ee,W.clearBufferuiv(W.COLOR,0,v)):(E[0]=De,E[1]=qe,E[2]=tt,E[3]=Ee,W.clearBufferiv(W.COLOR,0,E))}else $|=W.COLOR_BUFFER_BIT}z&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D.dispose(),V.dispose(),X.dispose(),Ge.dispose(),Oe.dispose(),I.dispose(),w.dispose(),J.dispose(),ye.dispose(),ke.dispose(),N.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",sd),ge.removeEventListener("sessionend",rd),qi.stop()};function Ue(M){M.preventDefault(),Mr("WebGLRenderer: Context Lost."),H=!0}function Ze(){Mr("WebGLRenderer: Context Restored."),H=!1;let M=Lt.autoReset,z=ce.enabled,re=ce.autoUpdate,$=ce.needsUpdate,K=ce.type;$e(),Lt.autoReset=M,ce.enabled=z,ce.autoUpdate=re,ce.needsUpdate=$,ce.type=K}function Te(M){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ft(M){let z=M.target;z.removeEventListener("dispose",ft),qt(z)}function qt(M){wi(M),Oe.remove(M)}function wi(M){let z=Oe.get(M).programs;z!==void 0&&(z.forEach(function(re){N.releaseProgram(re)}),M.isShaderMaterial&&N.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,re,$,K,be){z===null&&(z=gn);let Ce=K.isMesh&&K.matrixWorld.determinantAffine()<0,ve=Sm(M,z,re,$,K);Se.setMaterial($,Ce);let Ee=re.index,De=1;if($.wireframe===!0){if(Ee=J.getWireframeAttribute(re),Ee===void 0)return;De=2}let qe=re.drawRange,tt=re.attributes.position,Re=qe.start*De,nt=(qe.start+qe.count)*De;be!==null&&(Re=Math.max(Re,be.start*De),nt=Math.min(nt,(be.start+be.count)*De)),Ee!==null?(Re=Math.max(Re,0),nt=Math.min(nt,Ee.count)):tt!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,tt.count));let Ft=nt-Re;if(Ft<0||Ft===1/0)return;ye.setup(K,$,ve,re,Ee);let yt,gt=te;if(Ee!==null&&(yt=b.get(Ee),gt=xe,gt.setIndex(yt)),K.isMesh)$.wireframe===!0?(Se.setLineWidth($.wireframeLinewidth*xn()),gt.setMode(W.LINES)):gt.setMode(W.TRIANGLES);else if(K.isLine){let en=$.linewidth;en===void 0&&(en=1),Se.setLineWidth(en*xn()),K.isLineSegments?gt.setMode(W.LINES):K.isLineLoop?gt.setMode(W.LINE_LOOP):gt.setMode(W.LINE_STRIP)}else K.isPoints?gt.setMode(W.POINTS):K.isSprite&&gt.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let en=K._multiDrawStarts,Pe=K._multiDrawCounts,cn=K._multiDrawCount,ct=Ee?b.get(Ee).bytesPerElement:1,Yi=Oe.get($).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)Yi.setValue(W,"_gl_DrawID",tn),gt.render(en[tn]/ct,Pe[tn])}else if(K.isInstancedMesh)gt.renderInstances(Re,Ft,K.count);else if(re.isInstancedBufferGeometry){let en=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Pe=Math.min(re.instanceCount,en);gt.renderInstances(Re,Ft,Pe)}else gt.render(Re,Ft)};function id(M,z,re,$){G!==null&&M.isNodeMaterial&&G.setObject($,M),It===!0&&Q.setState(M,re,!1),M.transparent===!0&&M.side===Dn&&M.forceSinglePass===!1?(M.side=fn,M.needsUpdate=!0,cr(M,z,$),M.side=Bi,M.needsUpdate=!0,cr(M,z,$),M.side=Dn):cr(M,z,$)}this.compile=function(M,z,re=null){re===null&&(re=M),G!==null&&G.renderStart(M,z,re),C=X.get(re),C.init(z),T.push(C),re.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),M!==re&&M.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),C.setupLights(),G!==null&&G.updateLights(C.state.lightsArray),Qt=this.localClippingEnabled,It=Q.init(this.clippingPlanes,Qt),It===!0&&Q.setGlobalState(this.clippingPlanes,z),G!==null&&ce.render(C.state.shadowsArray,re,z);let $=new Set;return M.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let be=K.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){let ve=be[Ce];id(ve,re,z,K),$.add(ve)}else id(be,re,z,K),$.add(be)}),C=T.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(M,z,re=null){let $=this.compile(M,z,re);return new Promise(K=>{function be(){if($.forEach(function(Ce){let Ee=Oe.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&$.delete(Ce)}),$.size===0){K(M);return}setTimeout(be,10)}xt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let nc=null;function vm(M){nc&&nc(M)}function sd(){qi.stop()}function rd(){qi.start()}let qi=new tp;qi.setAnimationLoop(vm),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(M){nc=M,ge.setAnimationLoop(M),M===null?qi.stop():qi.start()},ge.addEventListener("sessionstart",sd),ge.addEventListener("sessionend",rd),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;G!==null&&G.renderStart(M,z);let re=ge.enabled===!0&&ge.isPresenting===!0,$=O!==null&&(de===null||re)&&O.begin(k,de);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(z),z=ge.getCamera()),M.isScene===!0&&M.onBeforeRender(k,M,z,de),C=X.get(M,T.length),C.init(z),C.state.textureUnits=Ge.getTextureUnits(),T.push(C),dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Pt.setFromArrayCamera(z):et.setFromProjectionMatrix(dt,In,z.reversedDepth),Qt=this.localClippingEnabled,It=Q.init(this.clippingPlanes,Qt),R=V.get(M,y.length),R.init(),y.push(R),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ce=k.xr.getDepthSensingMesh();Ce!==null&&ic(Ce,z,-1/0,k.sortObjects)}ic(M,z,0,k.sortObjects),R.finish(),G!==null&&G.updateLights(C.state.lightsArray),k.sortObjects===!0&&R.sort(Le,Je),ln=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ln&&D.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),It===!0&&Q.beginShadows();let K=C.state.shadowsArray;if(ce.render(K,M,z),It===!0&&Q.endShadows(),($&&O.hasRenderPass())===!1){let Ce=R.opaque,ve=R.transmissive;if(C.setupLights(),z.isArrayCamera){let Ee=z.cameras;if(ve.length>0)for(let De=0,qe=Ee.length;De<qe;De++){let tt=Ee[De];od(Ce,ve,M,tt)}ln&&D.render(M);for(let De=0,qe=Ee.length;De<qe;De++){let tt=Ee[De];ad(R,M,tt,tt.viewport)}}else ve.length>0&&od(Ce,ve,M,z),ln&&D.render(M),ad(R,M,z)}de!==null&&ne===0&&(Ge.updateMultisampleRenderTarget(de),Ge.updateRenderTargetMipmap(de)),$&&O.end(k),M.isScene===!0&&M.onAfterRender(k,M,z),ye.resetDefaultState(),A=-1,L=null,T.pop(),T.length>0?(C=T[T.length-1],Ge.setTextureUnits(C.state.textureUnits),It===!0&&Q.setGlobalState(k.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,G!==null&&G.renderEnd()};function ic(M,z,re,$){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)re=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let Ce=z.isArrayCamera?Pt:et;if(!M.frustumCulled||M.intersectsFrustum(Ce)){$&&kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(dt);let ve=w.update(M),Ee=M.material;Ee.visible&&R.push(M,ve,Ee,re,kt.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=z.isArrayCamera?Pt:et;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let ve=w.update(M),Ee=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),kt.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),kt.copy(ve.boundingSphere.center)),kt.applyMatrix4(M.matrixWorld).applyMatrix4(dt)),Array.isArray(Ee)){let De=ve.groups;for(let qe=0,tt=De.length;qe<tt;qe++){let Re=De[qe],nt=Ee[Re.materialIndex];nt&&nt.visible&&R.push(M,ve,nt,re,kt.z,Re,z)}}else Ee.visible&&R.push(M,ve,Ee,re,kt.z,null,z)}}}let be=M.children;for(let Ce=0,ve=be.length;Ce<ve;Ce++)ic(be[Ce],z,re,$)}function ad(M,z,re,$){let{opaque:K,transmissive:be,transparent:Ce}=M;C.setupLightsView(re),It===!0&&Q.setGlobalState(k.clippingPlanes,re),$&&Se.viewport(P.copy($)),K.length>0&&Ma(K,z,re),be.length>0&&Ma(be,z,re),Ce.length>0&&Ma(Ce,z,re),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function od(M,z,re,$){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[$.id]===void 0){let Re=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[$.id]=new En(1,1,{generateMipmaps:!0,type:Re?Wn:vn,minFilter:vi,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let be=C.state.transmissionRenderTarget[$.id],Ce=$.viewport||P;be.setSize(Ce.z*k.transmissionResolutionScale,Ce.w*k.transmissionResolutionScale);let ve=k.getRenderTarget(),Ee=k.getActiveCubeFace(),De=k.getActiveMipmapLevel();k.setRenderTarget(be),k.getClearColor(j),he=k.getClearAlpha(),he<1&&k.setClearColor(16777215,.5),k.clear(),ln&&D.render(re);let qe=k.toneMapping;k.toneMapping=ti;let tt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),C.setupLightsView($),It===!0&&Q.setGlobalState(k.clippingPlanes,$),Ma(M,re,$),Ge.updateMultisampleRenderTarget(be),Ge.updateRenderTargetMipmap(be),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Ft=z.length;nt<Ft;nt++){let yt=z[nt],{object:gt,geometry:en,material:Pe,group:cn}=yt;if(Pe.side===Dn&&gt.layers.test($.layers)){let ct=Pe.side;Pe.side=fn,Pe.needsUpdate=!0,ld(gt,re,$,en,Pe,cn),Pe.side=ct,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(Ge.updateMultisampleRenderTarget(be),Ge.updateRenderTargetMipmap(be))}k.setRenderTarget(ve,Ee,De),k.setClearColor(j,he),tt!==void 0&&($.viewport=tt),k.toneMapping=qe}function Ma(M,z,re){let $=z.isScene===!0?z.overrideMaterial:null;for(let K=0,be=M.length;K<be;K++){let Ce=M[K],{object:ve,geometry:Ee,group:De}=Ce,qe=Ce.material;qe.allowOverride===!0&&$!==null&&(qe=$),ve.layers.test(re.layers)&&ld(ve,z,re,Ee,qe,De)}}function ld(M,z,re,$,K,be){G!==null&&K.isNodeMaterial&&G.setObject(M,K),M.onBeforeRender(k,z,re,$,K,be),M.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),K.onBeforeRender(k,z,re,$,M,be),K.transparent===!0&&K.side===Dn&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,k.renderBufferDirect(re,z,$,K,M,be),K.side=Bi,K.needsUpdate=!0,k.renderBufferDirect(re,z,$,K,M,be),K.side=Dn):k.renderBufferDirect(re,z,$,K,M,be),M.onAfterRender(k,z,re,$,K,be)}function cd(M){let z=0;for(let re of M)re.texture!==null&&z++;return z}function cr(M,z,re){z.isScene!==!0&&(z=gn);let $=Oe.get(M),K=C.state.lights,be=C.state.shadowsArray,Ce=K.state.version,ve=N.getParameters(M,K.state,be,z,re,C.state.lightProbeGridArray),Ee=N.getProgramCacheKey(ve),De=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=I.get(M.envMap||$.environment,qe),$.envMapRotation=$.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",ft),De=new Map,$.programs=De,$.programVariants=new Map);let tt=De.get(Ee);if(tt!==void 0){if($.currentProgram===tt&&$.lightsStateVersion===Ce)return ud(M,ve),tt}else ve.uniforms=N.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,re,ve),M.onBeforeCompile(ve,k),tt=N.acquireProgram(ve,Ee),De.set(Ee,tt),$.uniforms=ve.uniforms;let Re=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=Q.uniform),ud(M,ve),$.needsLights=Tm(M),$.lightsStateVersion=Ce,$.needsLights&&(Re.ambientLightColor.value=K.state.ambient,Re.lightProbe.value=K.state.probe,Re.sunLights.value=K.state.sun,Re.sunLightShadows.value=K.state.sunShadow,Re.directionalLights.value=K.state.directional,Re.directionalLightShadows.value=K.state.directionalShadow,Re.spotLights.value=K.state.spot,Re.spotLightShadows.value=K.state.spotShadow,Re.rectAreaLights.value=K.state.rectArea,Re.ltc_1.value=K.state.rectAreaLTC1,Re.ltc_2.value=K.state.rectAreaLTC2,Re.pointLights.value=K.state.point,Re.pointLightShadows.value=K.state.pointShadow,Re.hemisphereLights.value=K.state.hemi,Re.sunShadowMatrix.value=K.state.sunShadowMatrix,Re.sunShadowCascade.value=K.state.sunShadowCascade,Re.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Re.spotLightMatrix.value=K.state.spotLightMatrix,Re.spotLightMap.value=K.state.spotLightMap,Re.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=cd(C.state.lightProbeGridArray),$.currentProgram=tt,$.uniformsList=null,tt}function bm(M,z,re,$,K){let be=Oe.get(M),Ce=be.currentProgram.id+","+$+","+K,ve=be.programVariants.get(Ce);return ve===void 0?(ve=cr(M,z,re),be.programVariants.set(Ce,ve)):(be.currentProgram=ve,be.uniformsList=null,be.outputColorSpace=$,be.toneMapping=K),ve}function hd(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Js.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function ud(M,z){let re=Oe.get(M);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function Sm(M,z,re,$,K){z.isScene!==!0&&(z=gn),Ge.resetTextureUnits();let be=z.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,ve=de===null?k.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:it.workingColorSpace,Ee=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,De=I.get($.envMap||Ce,Ee),qe=$.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,tt=!!re.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Re=!!re.morphAttributes.position,nt=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color,yt=ti;$.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(yt=k.toneMapping);let gt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,en=gt!==void 0?gt.length:0,Pe=Oe.get($),cn=C.state.lights;if(It===!0&&(Qt===!0||M!==L)){let Et=M===L&&$.id===A;Q.setState($,M,Et)}let ct=!1,Yi=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==cn.state.version||K.isBatchedMesh&&Pe.batching===!1||!K.isBatchedMesh&&Pe.batching===!0||K.isBatchedMesh&&Pe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Pe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Pe.instancing===!1||!K.isInstancedMesh&&Pe.instancing===!0||K.isSkinnedMesh&&Pe.skinning===!1||!K.isSkinnedMesh&&Pe.skinning===!0||K.isInstancedMesh&&Pe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Pe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Pe.instancingMorph===!1&&K.morphTexture!==null||Pe.envMap!==De||$.fog===!0&&Pe.fog!==be||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==tt||Pe.morphTargets!==Re||Pe.morphNormals!==nt||Pe.morphColors!==Ft||Pe.morphTargetsCount!==en||Pe.numLightProbeGrids!==cd(C.state.lightProbeGridArray)?ct=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==yt)&&(Yi=!0):(ct=!0,Pe.__version=$.version);let tn=Pe.currentProgram;(ct===!0||Yi===!0)&&(tn=Yi===!0?bm($,z,K,ve,yt):cr($,z,K),G&&$.isNodeMaterial&&G.onUpdateProgram($,tn,Pe));let Ta=!1,Ei=!1,ji=!1,lt=tn.getUniforms(),Jt=Pe.uniforms;if(Se.useProgram(tn.program)&&(Ta=!0,Ei=!0,ji=!0),$.id!==A&&(A=$.id,Ei=!0),Ta||L!==M){Se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(W,"projectionMatrix",M.projectionMatrix),lt.setValue(W,"viewMatrix",M.matrixWorldInverse);let Yt=lt.map.cameraPosition;Yt!==void 0&&Yt.setValue(W,Mn.setFromMatrixPosition(M.matrixWorld)),_t.logarithmicDepthBuffer&&lt.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&lt.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),L!==M&&(L=M,Ei=!0,ji=!0)}if(Pe.needsLights&&(cn.state.sunShadowMap.length>0&&lt.setValue(W,"sunShadowMap",cn.state.sunShadowMap,Ge),cn.state.directionalShadowMap.length>0&&lt.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,Ge),cn.state.spotShadowMap.length>0&&lt.setValue(W,"spotShadowMap",cn.state.spotShadowMap,Ge),cn.state.pointShadowMap.length>0&&lt.setValue(W,"pointShadowMap",cn.state.pointShadowMap,Ge)),K.isSkinnedMesh){lt.setOptional(W,K,"bindMatrix"),lt.setOptional(W,K,"bindMatrixInverse");let Et=K.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),lt.setValue(W,"boneTexture",Et.boneTexture,Ge))}K.isBatchedMesh&&(lt.setOptional(W,K,"batchingTexture"),lt.setValue(W,"batchingTexture",K._matricesTexture,Ge),lt.setOptional(W,K,"batchingIdTexture"),lt.setValue(W,"batchingIdTexture",K._indirectTexture,Ge),lt.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&lt.setValue(W,"batchingColorTexture",K._colorsTexture,Ge));let Fn=re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ee.update(K,re,tn),(Ei||Pe.receiveShadow!==K.receiveShadow)&&(Pe.receiveShadow=K.receiveShadow,lt.setValue(W,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(Jt.envMapIntensity.value=z.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=sv()),Ei){if(lt.setValue(W,"toneMappingExposure",k.toneMappingExposure),Pe.needsLights&&Mm(Jt,ji),be&&$.fog===!0&&B.refreshFogUniforms(Jt,be),B.refreshMaterialUniforms(Jt,$,pe,_e,C.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Et=S,Yt=0;for(let ci of C.state.lightProbeGridArray)ci.texture!==null&&(Et.textures[Yt]=ci.texture,Et.min[Yt]=ci.boundingBox.min,Et.max[Yt]=ci.boundingBox.max,Et.resolution[Yt]=ci.resolution,Yt++);for(let ci in Et)Et[ci].length=Yt;Jt.probesSH.value=Et.textures,Jt.probesMin.value=Et.min,Jt.probesMax.value=Et.max,Jt.probesResolution.value=Et.resolution}Js.upload(W,hd(Pe),Jt,Ge)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Js.upload(W,hd(Pe),Jt,Ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&lt.setValue(W,"center",K.center),lt.setValue(W,"modelViewMatrix",K.modelViewMatrix),lt.setValue(W,"normalMatrix",K.normalMatrix),lt.setValue(W,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Et=$.uniformsGroups;for(let Yt=0,ci=Et.length;Yt<ci;Yt++){let fd=Et[Yt];ke.update(fd,tn),ke.bind(fd,tn)}}return tn}function Mm(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Tm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(M,z,re){let $=Oe.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(M.texture).__webglTexture=z,Oe.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:re,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let re=Oe.get(M);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,re=0){de=M,ae=z,ne=re;let $=null,K=!1,be=!1;if(M){let ve=Oe.get(M);if(ve.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(W.FRAMEBUFFER,ve.__webglFramebuffer),P.copy(M.viewport),Z.copy(M.scissor),le=M.scissorTest,Se.viewport(P),Se.scissor(Z),Se.setScissorTest(le),A=-1;return}else if(ve.__webglFramebuffer===void 0)Ge.setupRenderTarget(M);else if(ve.__hasExternalTextures)Ge.rebindTextures(M,Oe.get(M.texture).__webglTexture,Oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qe=M.depthTexture;if(ve.__boundDepthTexture!==qe){if(qe!==null&&Oe.has(qe)&&(M.width!==qe.image.width||M.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(M)}}let Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let De=Oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[z])?$=De[z][re]:$=De[z],K=!0):M.samples>0&&Ge.useMultisampledRTT(M)===!1?$=Oe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?$=De[re]:$=De,P.copy(M.viewport),Z.copy(M.scissor),le=M.scissorTest}else P.copy(Ae).multiplyScalar(pe).floor(),Z.copy(st).multiplyScalar(pe).floor(),le=Qe;if(re!==0&&($=ie),Se.bindFramebuffer(W.FRAMEBUFFER,$)&&Se.drawBuffers(M,$),Se.viewport(P),Se.scissor(Z),Se.setScissorTest(le),K){let ve=Oe.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,re)}else if(be){let ve=z;for(let Ee=0;Ee<M.textures.length;Ee++){let De=Oe.get(M.textures[Ee]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ee,De.__webglTexture,re,ve)}}else if(M!==null&&re!==0){let ve=Oe.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ve.__webglTexture,re)}A=-1};function dd(M){let z=Oe.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=_t.textureFormatReadable(M.format),z.__typeReadable=_t.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,re,$,K,be,Ce,ve=0){if(!(M&&M.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Se.bindFramebuffer(W.FRAMEBUFFER,Ee);try{let De=M.textures[ve],qe=De.format,tt=De.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let Re=dd(De);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-$&&re>=0&&re<=M.height-K&&W.readPixels(z,re,$,K,me.convert(qe),me.convert(tt),be)}finally{let De=de!==null?Oe.get(de).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,z,re,$,K,be,Ce,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(z>=0&&z<=M.width-$&&re>=0&&re<=M.height-K){Se.bindFramebuffer(W.FRAMEBUFFER,Ee);let De=M.textures[ve],qe=De.format,tt=De.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ve);let Re=dd(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,nt),W.bufferData(W.PIXEL_PACK_BUFFER,be.byteLength,W.STREAM_READ),W.readPixels(z,re,$,K,me.convert(qe),me.convert(tt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Ft=de!==null?Oe.get(de).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,Ft);let yt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Tf(W,yt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,nt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,be),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(nt),W.deleteSync(yt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,re=0){let $=Math.pow(2,-re),K=Math.floor(M.image.width*$),be=Math.floor(M.image.height*$),Ce=z!==null?z.x:0,ve=z!==null?z.y:0;Ge.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,Ce,ve,K,be),Se.unbindTexture()},this.copyTextureToTexture=function(M,z,re=null,$=null,K=0,be=0){let Ce,ve,Ee,De,qe,tt,Re,nt,Ft,yt=M.isCompressedTexture?M.mipmaps[be]:M.image;if(re!==null)Ce=re.max.x-re.min.x,ve=re.max.y-re.min.y,Ee=re.isBox3?re.max.z-re.min.z:1,De=re.min.x,qe=re.min.y,tt=re.isBox3?re.min.z:0;else{let lt=Math.pow(2,-K);Ce=Math.floor(yt.width*lt),ve=Math.floor(yt.height*lt),M.isDataArrayTexture?Ee=yt.depth:M.isData3DTexture?Ee=Math.floor(yt.depth*lt):Ee=1,De=0,qe=0,tt=0}$!==null?(Re=$.x,nt=$.y,Ft=$.z):(Re=0,nt=0,Ft=0);let gt=me.convert(z.format),en=me.convert(z.type),Pe;z.isData3DTexture?(Ge.setTexture3D(z,0),Pe=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ge.setTexture2DArray(z,0),Pe=W.TEXTURE_2D_ARRAY):(Ge.setTexture2D(z,0),Pe=W.TEXTURE_2D),Se.activeTexture(W.TEXTURE0),Se.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Se.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Se.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let cn=Se.getParameter(W.UNPACK_ROW_LENGTH),ct=Se.getParameter(W.UNPACK_IMAGE_HEIGHT),Yi=Se.getParameter(W.UNPACK_SKIP_PIXELS),tn=Se.getParameter(W.UNPACK_SKIP_ROWS),Ta=Se.getParameter(W.UNPACK_SKIP_IMAGES);Se.pixelStorei(W.UNPACK_ROW_LENGTH,yt.width),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,yt.height),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,De),Se.pixelStorei(W.UNPACK_SKIP_ROWS,qe),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,tt);let Ei=M.isDataArrayTexture||M.isData3DTexture,ji=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let lt=Oe.get(M),Jt=Oe.get(z),Fn=Oe.get(lt.__renderTarget),Et=Oe.get(Jt.__renderTarget);Se.bindFramebuffer(W.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Yt=0;Yt<Ee;Yt++)Ei&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.get(M).__webglTexture,K,tt+Yt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.get(z).__webglTexture,be,Ft+Yt)),W.blitFramebuffer(De,qe,De+Ce,qe+ve,Re,nt,Re+Ce,nt+ve,W.DEPTH_BUFFER_BIT,W.NEAREST);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(K!==0||M.isRenderTargetTexture||Oe.has(M)){let lt=Oe.get(M),Jt=Oe.get(z);Se.bindFramebuffer(W.READ_FRAMEBUFFER,U),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,se);for(let Fn=0;Fn<Ee;Fn++)Ei?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,lt.__webglTexture,K,tt+Fn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,lt.__webglTexture,K),ji?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.__webglTexture,be,Ft+Fn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Jt.__webglTexture,be),K!==0?W.blitFramebuffer(De,qe,De+Ce,qe+ve,Re,nt,Re+Ce,nt+ve,W.COLOR_BUFFER_BIT,W.NEAREST):ji?W.copyTexSubImage3D(Pe,be,Re,nt,Ft+Fn,De,qe,Ce,ve):W.copyTexSubImage2D(Pe,be,Re,nt,De,qe,Ce,ve);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ji?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(Pe,be,Re,nt,Ft,Ce,ve,Ee,gt,en,yt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(Pe,be,Re,nt,Ft,Ce,ve,Ee,gt,yt.data):W.texSubImage3D(Pe,be,Re,nt,Ft,Ce,ve,Ee,gt,en,yt):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,be,Re,nt,Ce,ve,gt,en,yt.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,be,Re,nt,yt.width,yt.height,gt,yt.data):W.texSubImage2D(W.TEXTURE_2D,be,Re,nt,Ce,ve,gt,en,yt);Se.pixelStorei(W.UNPACK_ROW_LENGTH,cn),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ct),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,Yi),Se.pixelStorei(W.UNPACK_SKIP_ROWS,tn),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,Ta),be===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(Pe),Se.unbindTexture()},this.initRenderTarget=function(M){Oe.get(M).__webglFramebuffer===void 0&&Ge.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ge.setTextureCube(M,0):M.isData3DTexture?Ge.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ge.setTexture2DArray(M,0):Ge.setTexture2D(M,0),Se.unbindTexture()},this.resetState=function(){ae=0,ne=0,de=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function pn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let p=n[h],d=0,g=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(p.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,p=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=dp(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let g=[];for(let _=0;_<a[h].length;++_)g.push(a[h][_][d]);let x=dp(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function dp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Bt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let d=0,g=h.count;d<g;d++)for(let x=0;x<t;x++){let _=h.getComponent(d,x);o.setComponent(d+p,x,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var na=[{id:"chef",name:"Chef",emoji:"\u{1F468}\u200D\u{1F373}",tag:"kitchen",color:15921906,ab:"hint",abName:"Secret Recipe",abDesc:"Remove 2 wrong answers on a question (2 times).",charges:2},{id:"doctor",name:"Doctor",emoji:"\u{1FA7A}",tag:"clinic",color:4171680,ab:"revive",abName:"Revive",abDesc:"Bring back a caught teammate. Stand next to their body and press Q (once).",charges:1},{id:"librarian",name:"Librarian",emoji:"\u{1F4DA}",tag:"library",color:8081312,ab:"clue",abName:"Book of Secrets",abDesc:"Reveal one extra clue about the killer (once). Press Q.",charges:1},{id:"scientist",name:"Scientist",emoji:"\u{1F52C}",tag:"lab",color:15263976,ab:"danger",abName:"Danger Sense",abDesc:"Your screen pulses red when the killer is close (automatic).",charges:0},{id:"engineer",name:"Engineer",emoji:"\u{1F527}",tag:"workshop",color:15902976,ab:"second",abName:"Second Chance",abDesc:"A wrong answer will NOT power up the killer (2 times, automatic).",charges:2},{id:"detective",name:"Detective",emoji:"\u{1F575}\uFE0F",tag:"office",color:7031342,ab:"xray",abName:"X-Ray Eyes",abDesc:"See everyone through walls for 5 seconds. Press Q (45s recharge).",cd:45,dur:5},{id:"explorer",name:"Explorer",emoji:"\u{1F9ED}",tag:"outdoor",color:3967548,ab:"sprint",abName:"Super Sprint",abDesc:"Run much faster for 4 seconds. Press Q (25s recharge).",cd:25,dur:4},{id:"artist",name:"Artist",emoji:"\u{1F3A8}",tag:"art",color:14174826,ab:"lamp",abName:"Glow Lamp",abDesc:"Drop a bright lamp that glows for 40 seconds. Press Q (30s recharge).",cd:30,dur:40},{id:"dog",name:"Dog Handler",emoji:"\u{1F415}",tag:"outdoor",color:9067051,ab:"sniff",abName:"Sniff",abDesc:"Your dog sniffs out the nearest unfinished task. An arrow points the way for 8 seconds. Press Q (20s recharge).",cd:20,dur:8},{id:"magician",name:"Magician",emoji:"\u{1F9D9}",tag:"art",color:4927370,ab:"swap",abName:"Magic Swap",abDesc:"Swap places with the nearest teammate (within 14 steps). Great for escaping! Press Q (35s recharge).",cd:35},{id:"firefighter",name:"Firefighter",emoji:"\u{1F9D1}\u200D\u{1F692}",tag:"workshop",color:13712174,ab:"axe",abName:"Axe",abDesc:"Break open the nearest locked door, no question needed (2 times). Press Q.",charges:2},{id:"guard",name:"Guard",emoji:"\u{1F6E1}\uFE0F",tag:"office",color:3104691,ab:"shield",abName:"Shield",abDesc:"A shield protects you and teammates nearby from being caught for 5 seconds. Press Q (40s recharge).",cd:40,dur:5},{id:"musician",name:"Musician",emoji:"\u{1F3B5}",tag:"library",color:2072202,ab:"lullaby",abName:"Lullaby",abDesc:"Play a calm tune. The killer slows down for 6 seconds if close. Press Q (35s recharge).",cd:35,dur:6},{id:"radio",name:"Radio Operator",emoji:"\u{1F4E1}",tag:"lab",color:5925690,ab:"scan",abName:"Scan",abDesc:"Your radio shows where everyone is on the map for 5 seconds. Press Q (40s recharge).",cd:40,dur:5}],bn=n=>na.find(e=>e.id===n)||na[0],wl=[{id:"party",name:"Party Hat",emoji:"\u{1F973}",price:5},{id:"flower",name:"Flower Crown",emoji:"\u{1F338}",price:10},{id:"cap",name:"Propeller Cap",emoji:"\u{1F681}",price:15},{id:"viking",name:"Viking Helmet",emoji:"\u{1F6E1}\uFE0F",price:20},{id:"pumpkin",name:"Pumpkin Head",emoji:"\u{1F383}",price:25},{id:"unicorn",name:"Unicorn Horn",emoji:"\u{1F984}",price:30},{id:"halo",name:"Angel Halo",emoji:"\u{1F607}",price:35},{id:"crown",name:"Gold Crown",emoji:"\u{1F451}",price:50}],Ks=[{id:"wave",name:"Wave",emoji:"\u{1F44B}",price:0},{id:"cheer",name:"Cheer",emoji:"\u{1F389}",price:0},{id:"dance",name:"Dance",emoji:"\u{1F483}",price:15},{id:"spin",name:"Spin",emoji:"\u{1F300}",price:20}],rv={kitchen:"Stove",clinic:"Hospital Bed",library:"Bookshelf",lab:"Lab Bench",workshop:"Workbench",office:"Desk",outdoor:"Supply Crates",art:"Easel"},Tl={school:{name:"Haunted School",emoji:"\u{1F3EB}",seed:11,indoor:!0,H:3.8,bg:263432,fog:.085,hemi:[4871288,1709330,.6],floor:[4867646,4209717],wall:7301467,ceil:2828839,trim:3814701,bulb:16770728,blood:6949900,pc:[8018490,6112816,4087658],props:["table","locker","shelf","crate","table"],hub:"Main Hall",exit:"Front Gate",rooms:{"0,0":["library","Library"],"1,0":["lab","Science Lab"],"2,0":["art","Art Room"],"0,1":["kitchen","Canteen"],"2,1":["clinic","Sick Bay"],"0,2":["workshop","Workshop"],"1,2":["outdoor","Gym"],"2,2":["office","Principal's Office"]},links:["11-10","11-01","11-21*","11-12","00-10","00-01*","20-10","02-01","22-21","22-12*"]},hospital:{name:"Abandoned Hospital",emoji:"\u{1F3E5}",seed:23,indoor:!0,H:3.6,bg:198408,fog:.09,hemi:[5933702,1055256,.6],floor:[8227462,7306360],wall:10334378,ceil:5201242,trim:6255213,bulb:13172720,blood:7343373,pc:[14212828,11057332,7177600],props:["bed","bed","locker","crate","table"],hub:"Reception",exit:"Ambulance Bay",rooms:{"0,0":["clinic","Patient Ward"],"1,0":["lab","Laboratory"],"2,0":["library","Records Room"],"0,1":["kitchen","Cafeteria"],"2,1":["workshop","Boiler Room"],"0,2":["art","Therapy Room"],"1,2":["office","Admin Office"],"2,2":["outdoor","Courtyard"]},links:["11-10","11-01*","11-21","11-12","00-10","00-01","10-20","20-21","02-12","02-01*","22-12","22-21*"]},mansion:{name:"Creepy Mansion",emoji:"\u{1F3DA}\uFE0F",seed:37,indoor:!0,H:5,bg:459526,fog:.075,hemi:[6963810,1838606,.6],floor:[5908014,4857638],wall:7030326,ceil:2758674,trim:10123818,bulb:16757594,blood:4851206,pc:[3810328,5913130,8006186],props:["couch","table","pillar","coffin","shelf"],hub:"Grand Hall",exit:"Front Door",rooms:{"0,0":["kitchen","Old Kitchen"],"1,0":["library","Grand Library"],"2,0":["art","Portrait Gallery"],"0,1":["workshop","Cellar Workshop"],"2,1":["lab","Alchemist's Study"],"0,2":["clinic","Sick Room"],"1,2":["office","Butler's Office"],"2,2":["outdoor","Conservatory"]},links:["11-10","11-01","11-21","11-12*","00-10","00-01","20-10*","20-21","02-01","22-12","22-21*","02-12"]},cabin:{name:"Dark Forest Cabin",emoji:"\u{1F332}",seed:53,indoor:!1,H:4.4,bg:132362,fog:.065,hemi:[4873882,1451546,.75],floor:[3428394,2835491],wall:1853992,ceil:0,trim:2759178,bulb:16751168,blood:5376008,pc:[3811866,4863522,2833186],props:["tree","log","tree","grave","crate"],hub:"Cabin Clearing",exit:"Forest Road",rooms:{"0,0":["workshop","Woodcutter's Shed"],"1,0":["outdoor","Old Graveyard"],"2,0":["library","Witch's Library"],"0,1":["kitchen","Campfire Kitchen"],"2,1":["clinic","Healer's Hut"],"0,2":["lab","Swamp Lab"],"1,2":["office","Ranger Station"],"2,2":["art","Painter's Cabin"]},links:["11-10*","11-01","11-21","11-12","00-10","20-21","02-01","22-12","22-21","10-20*","00-01*"]},asylum:{name:"Abandoned Asylum",emoji:"\u{1F9E0}",seed:71,indoor:!0,H:3.7,bg:197892,fog:.1,hemi:[6982258,1186324,.62],floor:[5925468,5135440],wall:9149062,ceil:2765356,trim:3884605,bulb:13625520,blood:5900296,pc:[10135706,7306352,5134928],props:["bed","locker","crate","table","pillar"],hub:"Central Ward",exit:"Main Gate",rooms:{"0,0":["clinic","Patient Cells"],"1,0":["lab","Treatment Room"],"2,0":["library","Records Archive"],"0,1":["kitchen","Mess Hall"],"2,1":["office","Director's Office"],"0,2":["workshop","Boiler Basement"],"1,2":["art","Therapy Room"],"2,2":["outdoor","Padded Block"]},links:["11-10","11-01*","11-21","11-12","00-10","00-01","20-10*","20-21","02-01","22-12*","22-21","02-12"],sn:{kitchen:"Rusty Stove",clinic:"Padded Bed",library:"Patient Files",lab:"Treatment Table",workshop:"Fuse Box",office:"Director's Desk",outdoor:"Supply Crates",art:"Drawing Wall"},story:"The patients are gone... but something is still walking the halls. Find the fuses before the lights die.",hazard:"blackout",hatch:["0,0","2,2"]},hotel:{name:"Haunted Hotel",emoji:"\u{1F3E8}",seed:83,indoor:!0,H:3.4,bg:328709,fog:.08,hemi:[6969928,1577488,.6],floor:[3099210,2506302],wall:10259050,ceil:2825240,trim:13214282,bulb:16765834,blood:3802373,pc:[6965808,9075290,3099210],props:["couch","table","pillar","shelf","bed"],hub:"Grand Lobby",exit:"Hotel Entrance",rooms:{"0,0":["clinic","Room 13"],"1,0":["library","Reading Lounge"],"2,0":["lab","Pool Pump Room"],"0,1":["kitchen","Hotel Kitchen"],"2,1":["office","Front Office"],"0,2":["workshop","Maintenance"],"1,2":["art","Ballroom"],"2,2":["outdoor","Luggage Store"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12","22-21"],sn:{kitchen:"Hotel Stove",clinic:"Guest Bed",library:"Guest Book",lab:"Pool Chemicals",workshop:"Maintenance Bench",office:"Front Desk",outdoor:"Luggage Pile",art:"Painting Wall"},story:"Check-out time was 100 years ago. The doors here slam shut on their own... Keep moving.",hazard:"slam",hatch:["2,0","0,2"]},bunker:{name:"Underground Bunker",emoji:"\u{1F6A8}",seed:97,indoor:!0,H:3,bg:262915,fog:.09,hemi:[8010296,1312776,.5],floor:[5593694,4869971],wall:6975606,ceil:2895667,trim:9054762,bulb:16743002,blood:3801088,pc:[4870232,6975606,5913136],props:["crate","locker","shelf","table","pillar"],hub:"Command Hall",exit:"Blast Door",rooms:{"0,0":["lab","Reactor Lab"],"1,0":["clinic","Medical Bay"],"2,0":["library","Archive Vault"],"0,1":["kitchen","Ration Hall"],"2,1":["office","Radio Room"],"0,2":["workshop","Generator Room"],"1,2":["outdoor","Supply Depot"],"2,2":["art","Barracks"]},links:["11-10","11-01*","11-21","11-12*","00-10","10-20*","00-01","20-21","02-01","22-21*","02-12","22-12"],sn:{kitchen:"Ration Stove",clinic:"Medical Bunk",library:"Archive Terminal",lab:"Reactor Console",workshop:"Generator",office:"Radio Desk",outdoor:"Supply Lockers",art:"Wall Map"},story:"Deep underground, the air is bad and the siren will not stop. Avoid the green gas clouds!",hazard:"gas",hatch:["0,0","2,1"],gas:["1,0","0,1","1,2"]},carnival:{name:"Creepy Carnival",emoji:"\u{1F3AA}",seed:109,indoor:!0,H:6.2,bg:459530,fog:.07,hemi:[8014474,1706528,.65],floor:[6957658,4857928],wall:10107450,ceil:2756656,trim:14725168,bulb:16765183,blood:5245450,pc:[14725168,11553354,4864650],props:["crate","table","pillar","log","couch"],hub:"Midway Square",exit:"Main Gate",rooms:{"0,0":["library","Ticket Office"],"1,0":["lab","Mirror Maze"],"2,0":["kitchen","Candy Stall"],"0,1":["clinic","Fortune Teller Tent"],"2,1":["office","Ringmaster's Wagon"],"0,2":["workshop","Ride Repair Shed"],"1,2":["art","Clown Tent"],"2,2":["outdoor","Prize Crates"]},links:["11-10","11-01","11-21","11-12","00-10*","10-20","00-01*","20-21","02-01","22-21*","02-12*","22-12"],sn:{kitchen:"Popcorn Machine",clinic:"Fortune Teller's Table",library:"Ticket Booth",lab:"Mirror Panel",workshop:"Ride Control Box",office:"Ringmaster's Desk",outdoor:"Prize Crates",art:"Face-Paint Stand"},story:"The show never ended... and the clown is still laughing. The funhouse mirrors play tricks on your map!",hazard:"mirror",hatch:["2,0","0,2"]},graveyard:{name:"Stormy Graveyard & Chapel",emoji:"\u26C8\uFE0F",seed:127,indoor:!1,H:4.2,bg:197900,fog:.07,hemi:[5925530,923168,.72],floor:[2897966,2437417],wall:3164220,ceil:0,trim:3816004,bulb:11061503,blood:4851720,pc:[5922662,3817286,4868666],props:["grave","grave","tree","coffin","crate","log"],hub:"Chapel Courtyard",exit:"Cemetery Gate",rooms:{"0,0":["workshop","Gravedigger's Hut"],"1,0":["library","Chapel Library"],"2,0":["art","Stained-Glass Hall"],"0,1":["clinic","Crypt"],"2,1":["lab","Bell Tower"],"0,2":["kitchen","Caretaker's Kitchen"],"1,2":["office","Vicar's Study"],"2,2":["outdoor","Old Graves"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12","22-21*"],sn:{kitchen:"Cold Hearth",clinic:"Stone Coffin",library:"Burial Records",lab:"Bell Ropes",workshop:"Digger's Bench",office:"Vicar's Desk",outdoor:"Flower Crates",art:"Stained-Glass Panel"},story:"A storm is rolling over the old chapel... Lightning flashes, thunder cracks, and something is moving between the graves. Stay together... or not.",hazard:"storm",hatch:["0,0","2,1"]},ship:{name:"Ghost Ship",emoji:"\u{1F6A2}",seed:139,indoor:!0,H:3.6,bg:264720,fog:.08,hemi:[6262688,1317918,.62],floor:[5915952,4995624],wall:6967864,ceil:3352604,trim:9073728,bulb:16763e3,blood:4132104,pc:[8018484,6048308,4872796],props:["barrel","barrel","crate","trunk","table","pillar"],hub:"Main Deck Hall",exit:"Lifeboat Dock",rooms:{"0,0":["office","Captain's Cabin"],"1,0":["library","Bridge"],"2,0":["art","Figurehead Room"],"0,1":["kitchen","Ship Galley"],"2,1":["clinic","Crew Bunks"],"0,2":["workshop","Engine Room"],"1,2":["outdoor","Cargo Hold"],"2,2":["lab","Rum Cellar"]},links:["11-10","11-01*","11-21","11-12","00-10*","10-20","00-01","20-21*","02-01","02-12*","22-12","22-21"],big:{"1,0":"helm","0,2":"engine"},sn:{kitchen:"Galley Stove",clinic:"Crew Bunk",library:"Old Sea Maps",lab:"Rum Bottles",workshop:"Steam Valves",office:"Captain's Log",outdoor:"Cargo Crates",art:"Mermaid Painting"},story:"This ship vanished 100 years ago. Tonight it came back, with nobody on board... Hold on tight when the big waves hit!",hazard:"wave",hatch:["0,0","2,2"]},mall:{name:"Abandoned Mall",emoji:"\u{1F6CD}\uFE0F",seed:151,indoor:!0,H:4.6,bg:657424,fog:.07,hemi:[9078440,1841186,.62],floor:[9078416,7630972],wall:10129568,ceil:2893874,trim:11553400,bulb:16767216,blood:5901588,pc:[10115706,5929626,9079444],props:["rack","rack","seat","table","crate","pillar"],hub:"Fountain Court",exit:"Parking Garage",rooms:{"0,0":["outdoor","Toy Shop"],"1,0":["art","Cinema"],"2,0":["lab","Phone Shop"],"0,1":["kitchen","Food Court"],"2,1":["clinic","Pharmacy"],"0,2":["library","Book Shop"],"1,2":["workshop","Store Room"],"2,2":["office","Security Office"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12*","22-21"],big:{"1,0":"screen","0,1":"fountain"},sn:{kitchen:"Burger Grill",clinic:"Medicine Counter",library:"Fallen Books",lab:"Broken Phones",workshop:"Delivery Bench",office:"Camera Desk",outdoor:"Toy Boxes",art:"Movie Poster"},story:"The mall closed years ago, but the mannequins never left. They only move when nobody is looking...",hazard:"mannequin",hatch:["2,0","0,2"]},museum:{name:"Cursed Museum",emoji:"\u{1F3DB}\uFE0F",seed:163,indoor:!0,H:5.2,bg:526086,fog:.065,hemi:[10129272,1841170,.62],floor:[8022612,6641477],wall:8153688,ceil:2761756,trim:12623952,bulb:16769704,blood:5574666,pc:[9075296,11049080,6969928],props:["case","case","statue","pillar","crate"],hub:"Grand Rotunda",exit:"Museum Steps",rooms:{"0,0":["clinic","Mummy Room"],"1,0":["outdoor","Dinosaur Hall"],"2,0":["art","Painting Gallery"],"0,1":["library","Ancient Scrolls"],"2,1":["office","Diamond Vault"],"0,2":["kitchen","Museum Cafe"],"1,2":["lab","Space Exhibit"],"2,2":["workshop","Repair Workshop"]},links:["11-10","11-01*","11-21","11-12","00-10","10-20*","00-01","20-21","02-01","02-12*","22-12","22-21*"],big:{"0,0":"mummy","1,0":"dino"},lasers:["0,0","2,1","2,0","1,2"],sn:{kitchen:"Coffee Machine",clinic:"Mummy Table",library:"Ancient Scroll",lab:"Moon Rock",workshop:"Repair Bench",office:"Vault Computer",outdoor:"Dinosaur Bones",art:"Cursed Painting"},story:"Someone stole the cursed diamond, and the statues are angry. Wait until the red lasers switch off, or the killer will know where you are!",hazard:"laser",hatch:["2,0","0,2"]},train:{name:"Night Train",emoji:"\u{1F682}",seed:179,indoor:!0,H:3.2,bg:394764,fog:.085,hemi:[9076634,1578016,.6],floor:[5910324,4925228],wall:5003848,ceil:2761760,trim:11569736,bulb:16765072,blood:3475466,pc:[8007736,4151880,6965808],props:["seat","seat","seat","trunk","table"],hub:"Station Platform",exit:"Last Stop",rooms:{"0,0":["workshop","Locomotive"],"1,0":["kitchen","Dining Car"],"2,0":["clinic","Sleeper Car"],"0,1":["outdoor","Luggage Car"],"2,1":["library","Reading Car"],"0,2":["office","Ticket Hall"],"1,2":["art","Royal Car"],"2,2":["lab","Signal Room"]},links:["11-10*","11-01","11-21","11-12","00-10","10-20*","00-01","20-21","02-01*","02-12","22-12","22-21*"],big:{"0,0":"engine"},sn:{kitchen:"Dining Stove",clinic:"Sleeper Bed",library:"Old Newspapers",lab:"Signal Levers",workshop:"Coal Engine",office:"Ticket Machine",outdoor:"Lost Luggage",art:"Royal Portrait"},story:"The midnight train has no driver and no last stop. When it enters a tunnel, every light goes out...",hazard:"tunnel",hatch:["2,0","0,2"]}},BM=Object.keys(Tl).map(n=>({id:n,name:Tl[n].name,emoji:Tl[n].emoji}));function av(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function si(n,e){let t=Math.min(255,Math.round((n>>16&255)*e)),i=Math.min(255,Math.round((n>>8&255)*e)),s=Math.min(255,Math.round((n&255)*e));return t<<16|i<<8|s}var ov={table:{w:1.8,h:.8,d:1},couch:{w:2.2,h:.8,d:.9},crate:{w:1,h:1,d:1},bed:{w:2,h:.55,d:.95},coffin:{w:.9,h:.7,d:2},log:{w:2.4,h:.5,d:.55},grave:{w:.8,h:1.1,d:.25},pillar:{w:.7,h:-1,d:.7},tree:{w:.5,h:3.2,d:.5},barrel:{w:.8,h:1.1,d:.8},rack:{w:1.8,h:1.5,d:.6},case:{w:1,h:1.7,d:1},statue:{w:.8,h:2,d:.8},seat:{w:1.9,h:1.1,d:.8},trunk:{w:1.2,h:.7,d:.7},shelf:{w:.6,h:2.1,d:2.2,wall:!0},locker:{w:.6,h:2,d:1.6,wall:!0}};function fp(n,e){let t=Tl[n],i=!!(e&&e.lockAll),s=av(t.seed),r=t.H,a=[],o=[],l=[],c=[],h=[],p=[],d=[],g=[],x=(A,L,P,Z,le,j,he,ue,_e,pe)=>A.push({s:L,x:P,y:Z+he/2,z:le,w:j,h:he,d:ue,c:_e,f:pe||0}),_=(A,L,P,Z,le,j,he)=>x(a,"b",A,L,P,Z,le,j,he),f=(A,L,P,Z,le,j,he,ue)=>x(o,"b",A,L,P,Z,le,j,he,ue),m=(A,L,P,Z)=>l.push({x0:A,z0:L,x1:P,z1:Z}),v=[];for(let A=0;A<3;A++)for(let L=0;L<3;L++)v.push([L,A]);v.push([1,3]);let E=(A,L)=>A>=0&&A<3&&L>=0&&L<3||A===1&&L===3,S=(A,L)=>A<L?A+"-"+L:L+"-"+A,R=new Map;for(let A of t.links)R.set(S(A.slice(0,2),A.slice(3,5)),{locked:A.endsWith("*")||i});R.set(S("12","13"),{gate:!0});for(let[A,L]of v){let P=A*16,Z=L*16,le="hub",j=t.hub,he="hub";if(A===1&&L===3)le="exit",j=t.exit,he="exit";else if(!(A===1&&L===1)){let ue=t.rooms[A+","+L];le=ue[0],j=ue[1],he="room"}h.push({cell:""+A+L,c:A,r:L,tag:le,name:j,kind:he,x0:P,z0:Z,x1:P+16,z1:Z+16,cx:P+16/2,cz:Z+16/2})}let C=(t.hatch||[]).map((A,L)=>{let P=h.find(Z=>Z.c+","+Z.r===A);return{id:L,room:h.indexOf(P),x:P.x1-2.4,z:P.z0+2.4,ox:P.x1-4.6,oz:P.z0+4.6}}),y=(t.gas||[]).map(A=>{let L=h.find(P=>P.c+","+P.r===A);return{x:L.cx,z:L.cz,r:2.8}}),T=(t.lasers||[]).map(A=>{let L=h.find(P=>P.c+","+P.r===A);return{x0:L.x0+.2,x1:L.x1-.2,z:L.z1-6}});for(let A of h){let L=t.floor[(A.c+A.r)%2];if(A.kind==="hub"&&(L=si(L,1.25)),A.kind==="exit"&&(L=2050602),_(A.cx,-.3,A.cz,16,.3,16,L),t.indoor)_(A.cx,r,A.cz,16,.3,16,t.ceil),f(A.cx,r-.1,A.cz,.9,.1,.9,A.kind==="exit"?6750105:t.bulb,1),g.push({x:A.cx,y:r-.15,z:A.cz,c:A.kind==="exit"?3407752:t.bulb,r:5.8});else{let P=A.cx+(s()<.5?-1:1)*2.5,Z=A.cz+(s()<.5?-1:1)*2.5;_(P,0,Z,.14,2.4,.14,t.trim),f(P,2.4,Z,.32,.32,.32,A.kind==="exit"?6750105:t.bulb,1),g.push({x:P,y:2.55,z:Z,c:A.kind==="exit"?3407752:t.bulb,r:4.6}),m(P-.1,Z-.1,P+.1,Z+.1)}}function O(A,L,P,Z,le){let j=le==null?[[P,Z]]:[[P,le-1.7],[le+1.7,Z]];for(let[he,ue]of j){let _e=ue-he;if(_e<.02)continue;let pe=(he+ue)/2,Le=si(t.wall,.86+.28*s());if(A==="v"?(_(L,0,pe,.4,r,_e+.4,Le),_(L,0,pe,.4+.08,.3,_e+.4,t.trim),m(L-.4/2,he-.4/2,L+.4/2,ue+.4/2)):(_(pe,0,L,_e+.4,r,.4,Le),_(pe,0,L,_e+.4,.3,.4+.08,t.trim),m(he-.4/2,L-.4/2,ue+.4/2,L+.4/2)),!t.indoor)for(let Je=he+.8;Je<ue;Je+=2.3){let Ae=a.length;x(a,"k",A==="v"?L:Je,r-.4,A==="v"?Je:L,2.8,3.4,2.8,si(t.wall,.8+.5*s()))}}if(le!=null){t.indoor&&(A==="v"?_(L,3,le,.4,r-3,3.4,si(t.wall,.9)):_(le,3,L,3.4,r-3,.4,si(t.wall,.9)));for(let he of[-1,1]){let ue=le+he*1.7;A==="v"?_(L,0,ue,.4+.14,3,.16,t.trim):_(ue,0,L,.16,3,.4+.14,t.trim)}}}function k(A,L,P,Z){let le={id:c.length,kind:A.gate?"gate":"lock",o:L,cx:P,cz:Z};le.col=L==="v"?{x0:P-.2,z0:Z-3.4/2,x1:P+.2,z1:Z+3.4/2}:{x0:P-3.4/2,z0:Z-.2,x1:P+3.4/2,z1:Z+.2},c.push(le),le.kind==="lock"&&(L==="v"?(d.push({door:le.id,x:P-.34,z:Z+3.4/2+.4,o:L}),d.push({door:le.id,x:P+.34,z:Z-3.4/2-.4,o:L})):(d.push({door:le.id,x:P+3.4/2+.4,z:Z-.34,o:L}),d.push({door:le.id,x:P-3.4/2-.4,z:Z+.34,o:L})))}for(let[A,L]of v){let P=A*16,Z=L*16;if(E(A+1,L)){let le=R.get(S(""+A+L,""+(A+1)+L));O("v",P+16,Z,Z+16,le?Z+16/2:null),le&&(le.locked||le.gate)&&k(le,"v",P+16,Z+16/2)}else O("v",P+16,Z,Z+16,null);if(E(A,L+1)){let le=R.get(S(""+A+L,""+A+(L+1)));O("h",Z+16,P,P+16,le?P+16/2:null),le&&(le.locked||le.gate)&&k(le,"h",P+16/2,Z+16)}else O("h",Z+16,P,P+16,null);E(A-1,L)||O("v",P,Z,Z+16,null),E(A,L-1)||O("h",Z,P,P+16,null)}function H(A,L,P){let Z=[12595248,3170496,3186768,13672480];switch(A){case"kitchen":_(L,0,P,1.5,.9,.9,4870230),f(L-.3,.9,P,.45,.05,.45,16742938,1),_(L+.35,.9,P,.4,.35,.4,10066329),m(L-.8,P-.5,L+.8,P+.5);break;case"clinic":_(L,.3,P,2,.25,.95,14474460),_(L-.7,.55,P,.4,.15,.6,16777215),_(L+1.3,0,P+.4,.05,1.7,.05,11184810),f(L+1.3,1.3,P+.4,.14,.3,.1,6737151,0),m(L-1,P-.5,L+1,P+.5);break;case"library":_(L,0,P,1.8,2.1,.55,5913122);for(let le=0;le<4;le++)_(L-.6+le*.4,.9,P+.3,.15,.4,.1,Z[le]);m(L-.95,P-.3,L+.95,P+.3);break;case"lab":_(L,0,P,1.9,.9,.8,13620182),f(L-.45,.9,P,.2,.35,.2,4259728,1),_(L+.5,.9,P,.25,.4,.2,2236962),m(L-1,P-.45,L+1,P+.45);break;case"workshop":_(L,0,P,1.9,.95,.85,7031338),_(L+.6,.95,P,.2,.3,.3,3355443),_(L-.4,.95,P,.5,.15,.3,8947848),m(L-1,P-.45,L+1,P+.45);break;case"office":_(L,0,P,1.9,.8,.95,4861984),f(L-.6,.8,P,.15,.35,.15,16769162,1),_(L+.4,.8,P,.5,.05,.4,15658734),m(L-1,P-.5,L+1,P+.5);break;case"outdoor":_(L,0,P,1.1,1.1,1.1,9071162),_(L+.9,0,P+.2,.9,.9,.9,8018474),_(L+.2,1.1,P,.8,.7,.8,10123850),m(L-.6,P-.6,L+1.4,P+.7);break;case"art":_(L-.5,0,P,.07,1.7,.07,6965802),_(L+.5,0,P,.07,1.7,.07,6965802),_(L,.6,P,1.1,1.1,.07,16117984),_(L-.2,1,P+.05,.3,.3,.02,Z[0]),_(L+.2,.8,P+.05,.3,.3,.02,Z[1]),m(L-.6,P-.2,L+.6,P+.2);break}}h.forEach((A,L)=>{A.kind==="room"&&[[A.x0+3.4,A.z0+3.4],[A.x1-3.4,A.z1-3.4]].forEach(([P,Z],le)=>{p.push({id:p.length,room:L,tag:A.tag,x:P,z:Z,name:t.sn&&t.sn[A.tag]||rv[A.tag]}),H(A.tag,P,Z)})});function G(A,L,P,Z){let le=si(Z,.6);if(A==="barrel")x(a,"c",L,0,P,.8,1.1,.8,Z),x(a,"c",L,.25,P,.85,.08,.85,3354668),x(a,"c",L,.75,P,.85,.08,.85,3354668);else if(A==="rack"){for(let j of[-.85,.85])_(L+j,0,P,.06,1.5,.06,10133672);_(L,1.45,P,1.8,.05,.05,10133672);for(let j=0;j<5;j++)_(L-.64+j*.32,.55,P,.2,.88,.42,[12075834,4157360,14201148,5216858,9064352][j])}else if(A==="case"){_(L,0,P,1,.9,1,Z),_(L,.9,P,.85,.05,.85,le),f(L,1.05,P,.28,.35,.28,15253584,0);for(let j of[-.42,.42])for(let he of[-.42,.42])_(L+j,.9,P+he,.04,.8,.04,12107976);_(L,1.68,P,.9,.04,.9,12107976)}else if(A==="statue")_(L,0,P,.8,.4,.8,le),x(a,"c",L,.4,P,.5,1.1,.5,Z),_(L,1.2,P,.75,.2,.3,Z),x(a,"c",L,1.55,P,.32,.4,.32,Z);else if(A==="seat")_(L,0,P,1.9,.45,.8,le),_(L,.45,P+.05,1.8,.12,.66,Z),_(L,.45,P-.33,1.9,.75,.14,Z);else if(A==="trunk"){_(L,0,P,1.2,.7,.7,Z);for(let j of[-.4,.4])_(L+j,0,P,.08,.72,.72,le);_(L,.35,P+.36,.14,.16,.03,14201148)}else return!1;return!0}function ie(A){let L=t.big&&t.big[A.c+","+A.r];if(!L)return[];let P=A.cx,Z=A.cz,le=1.6,j=1.6,he=(ue,_e,pe,Le,Je,Ae)=>x(a,"c",P+ue,_e,Z+pe,Le,Je,Le,Ae);if(L==="helm"){_(P,0,Z,.5,1.2,.5,5913120);for(let ue=0;ue<8;ue++)_(P+Math.cos(ue*Math.PI/4)*.55,1.25+Math.sin(ue*Math.PI/4)*.55,Z+.3,.18,.18,.1,9067056);_(P,1.33,Z+.3,1.2,.07,.07,9067056),_(P,.8,Z+.3,.07,1.15,.07,9067056)}else if(L==="engine")le=3,j=1.8,_(P,0,Z,3,1.1,1.6,4869976),he(-.9,1.1,0,.7,1.5,6961706),he(.3,1.1,0,.9,.9,5922920),f(P+1,.4,Z+.81,.6,.45,.05,16742944,1);else if(L==="fountain")le=j=3.4,he(0,0,0,3.4,.45,9080984),x(o,"c",P,.42,Z,3,.06,3,1858168),he(0,.4,0,.5,1.1,10133672),he(0,1.5,0,1.4,.15,10133672);else if(L==="screen"){le=5,j=.5,_(P,0,Z,5,.4,.5,2760740),_(P,.4,Z,5,2.5,.14,1710622);for(let ue of[-.08,.08])f(P,.55,Z+ue,4.6,2.2,.02,5858414,1)}else if(L==="dino"){le=4.6,j=1.8;let ue=14208176;_(P,0,Z,4.6,.2,1.8,3811872);for(let _e of[-.35,.35])_(P+.2,.2,Z+_e,.2,1.5,.2,ue),_(P+.4,.2,Z+_e,.6,.12,.25,ue);for(let _e=0;_e<9;_e++)_(P-2.1+_e*.42,.95+_e*.11,Z,.32,.16+(_e>2?.06:0),.18,ue);for(let _e=0;_e<5;_e++)for(let pe of[-.32,.32])_(P-.1+_e*.28,1+_e*.07,Z+pe,.08,.6,.08,ue);_(P+1.7,1.95,Z,.4,.5,.25,ue),_(P+2.05,2.35,Z,1,.35,.5,ue),_(P+2.1,2.1,Z,.85,.12,.42,ue);for(let _e of[-.26,.26])f(P+1.95,2.48,Z+_e,.12,.1,.02,16724e3,0)}else if(L==="mummy"){le=1.6,j=2.8,_(P,0,Z,1.6,.6,2.8,11043896),_(P,.6,Z,1.1,.35,2.2,14202954),_(P,.9,Z-.8,.6,.18,.5,2775712);for(let ue=0;ue<4;ue++)_(P,.93,Z-.3+ue*.4,1,.05,.12,2775712)}return m(P-le/2,Z-j/2,P+le/2,Z+j/2),[{x0:P-le/2,x1:P+le/2,z0:Z-j/2,z1:Z+j/2}]}let U=A=>{let L=[];for(let[P,Z]of[[A.x0,A.cz],[A.x1,A.cz],[A.cx,A.z0],[A.cx,A.z1]])L.push({x0:P-3.2,x1:P+3.2,z0:Z-3.2,z1:Z+3.2});for(let P of p)P.room===h.indexOf(A)&&L.push({x0:P.x-2.4,x1:P.x+2.4,z0:P.z-2.4,z1:P.z+2.4});for(let P of C)P.room===h.indexOf(A)&&L.push({x0:P.x-2.6,x1:P.x+2.6,z0:P.z-2.6,z1:P.z+2.6});return L},se=(A,L,P=0)=>A.x0<L.x1+P&&A.x1>L.x0-P&&A.z0<L.z1+P&&A.z1>L.z0-P;for(let A of h){if(A.kind==="exit"){f(A.cx,2.2,A.z1-.5,4,.7,.1,3211104,0);for(let le of[-5,5])_(A.cx+le,0,A.cz,.6,r,.6,t.trim),f(A.cx+le,.2,A.cz,.15,r-.4,.15,3211104,0),m(A.cx+le-.3,A.cz-.3,A.cx+le+.3,A.cz+.3);continue}if(A.kind==="hub"){g.push({x:A.cx,y:1,z:A.cz,c:16724016,r:3.4}),_(A.cx,0,A.cz,1.3,.9,1.3,2763310),f(A.cx,.9,A.cz,.5,.12,.5,16719904,0),m(A.cx-.65,A.cz-.65,A.cx+.65,A.cz+.65);for(let[le,j]of[[-6,-6],[6,-6],[-6,6],[6,6]])_(A.cx+le,0,A.cz+j,.8,r,.8,t.trim),m(A.cx+le-.4,A.cz+j-.4,A.cx+le+.4,A.cz+j+.4);_(A.cx,0,A.cz,7,.03,7,si(t.floor[0],.7));continue}for(let le of C)if(le.room===h.indexOf(A)){_(le.x,0,le.z,2.2,.05,2.2,659220);for(let j of[-1,1])f(le.x+j*1.05,.05,le.z,.1,.05,2.2,3199231,1),f(le.x,.05,le.z+j*1.05,2.2,.05,.1,3199231,1);f(le.x,.05,le.z,.3,1.7,.3,3199231,0)}let L=U(A),P=ie(A),Z=5+Math.floor(s()*3);for(let le=0;le<Z;le++){let j=t.props[Math.floor(s()*t.props.length)],he=ov[j];for(let ue=0;ue<25;ue++){let _e=he.w,pe=he.d,Le,Je;if(he.wall){let Qe=Math.floor(s()*4);Qe<2?(_e=he.d,pe=he.w,Le=A.x0+2.5+s()*11,Je=Qe===0?A.z0+.4/2+pe/2+.05:A.z1-.4/2-pe/2-.05):(Le=Qe===2?A.x0+.4/2+_e/2+.05:A.x1-.4/2-_e/2-.05,Je=A.z0+2.5+s()*11)}else Le=A.x0+1.8+s()*(16-3.6),Je=A.z0+1.8+s()*(16-3.6);let Ae={x0:Le-_e/2,x1:Le+_e/2,z0:Je-pe/2,z1:Je+pe/2};if(L.some(Qe=>se(Ae,Qe))||P.some(Qe=>se(Ae,Qe,.7)))continue;P.push(Ae);let st=si(t.pc[Math.floor(s()*t.pc.length)],.8+.4*s());if(j==="tree")_(Le,0,Je,.5,2.2,.5,3811864),x(a,"k",Le,1.6,Je,2.6,3.4,2.6,si(t.wall,.7+.4*s())),m(Ae.x0,Ae.z0,Ae.x1,Ae.z1);else if(G(j,Le,Je,st))m(Ae.x0,Ae.z0,Ae.x1,Ae.z1);else{let Qe=he.h<0?r:he.h;_(Le,0,Je,_e,Qe,pe,st),m(Ae.x0,Ae.z0,Ae.x1,Ae.z1),j==="table"&&_(Le,0,Je,_e*.8,.05,pe*.8,si(st,.6))}break}}for(let le=0;le<2;le++){let j=.8+s()*.8,he=.6+s()*.8;_(A.x0+2+s()*12,0,A.z0+2+s()*12,j,.02,he,t.blood)}}let ae=h.find(A=>A.kind==="hub"),ne=h.find(A=>A.kind==="exit"),de=[];for(let A=0;A<12;A++){let L=A/12*Math.PI*2,P=ae.cx+Math.cos(L)*4.6,Z=ae.cz+Math.sin(L)*4.6;de.push({x:P,z:Z,yaw:Math.atan2(-(ae.cx-P),-(ae.cz-Z))})}return{id:n,name:t.name,emoji:t.emoji,D:t,S:16,H:r,indoor:t.indoor,hazard:t.hazard||"",story:t.story||"",hatches:C,gas:y,lasers:T,rooms:h,doors:c,panels:d,stations:p,parts:a,glow:o,lamps:g,cols:l,spawn:de,button:{x:ae.cx,z:ae.cz},exit:{x0:ne.x0+.6,z0:ne.z0+.6,x1:ne.x1-.6,z1:ne.z1-.6},bounds:{x0:0,z0:0,x1:48,z1:64}}}function pp(n){let{ST:e,V:t,$:i,send:s,toast:r,esc:a,show:o,showBanner:l,flash:c,sfx:h,scareLvl:p}=n,d={energy:0,pu:"",streak:0,speedT:0,ev:null,earned:0,wave:0,mg:null,ghost:null,mann:[],lasers:[],laserOn:!1,chests:new Map},g=()=>"se_purse_"+(e.name||"").trim().toLowerCase(),x={coins:0,own:[],hat:""};function _(){x={coins:0,own:[],hat:""};try{let w=JSON.parse(localStorage.getItem(g())||"{}");x={coins:Math.max(0,+w.coins||0),own:Array.isArray(w.own)?w.own:[],hat:w.hat||""}}catch{}return x.hat&&!x.own.includes(x.hat)&&(x.hat=""),x.hat}function f(){try{localStorage.setItem(g(),JSON.stringify(x))}catch{}}function m(w){d.earned+=w,x.coins+=w,f(),w>=3&&(h.coin(),r("\u{1FA99} +"+w+" coins",1500,"good"))}let v=w=>w.price===0||x.own.includes(w.id);function E(){let w=(N,B)=>{let V=v(N),X=B==="hat"&&x.hat===N.id,Q=B==="emote"?V?"Key "+(Ks.indexOf(N)+1):"\u{1FA99} "+N.price:X?"\u2714 Wearing":V?"Wear":"\u{1FA99} "+N.price;return'<button class="shopit'+(X?" on":"")+(!V&&x.coins<N.price?" poor":"")+'" data-kind="'+B+'" data-id="'+N.id+'"><span>'+N.emoji+"</span><b>"+N.name+"</b><small>"+Q+"</small></button>"};i("shop").innerHTML='<div class="shophead">\u{1FA99} <b>'+x.coins+'</b> coins <small>Answer questions to earn coins. Hats and emotes are just for fun!</small></div><div class="shoprow">'+wl.map(N=>w(N,"hat")).join("")+'</div><div class="shoprow">'+Ks.map(N=>w(N,"emote")).join("")+"</div>",i("shop").querySelectorAll(".shopit").forEach(N=>N.addEventListener("click",()=>S(N.dataset.kind,N.dataset.id)))}function S(w,N){let B=(w==="hat"?wl:Ks).find(V=>V.id===N);if(B){if(v(B))w==="hat"&&(x.hat=x.hat===B.id?"":B.id,h.click());else{if(x.coins<B.price)return r("\u{1FA99} You need "+(B.price-x.coins)+" more coins for the "+B.name+".",2500,"bad");x.coins-=B.price,x.own.push(B.id),h.power(),r(B.emoji+" You bought: <b>"+B.name+"</b>!",2500,"good"),w==="hat"&&(x.hat=B.id)}f(),w==="hat"&&s({t:"hat",hat:x.hat}),E()}}let R={chef:2.2,doctor:1.8,engineer:1.9,detective:1.98,explorer:1.95,artist:1.94,dog:1.88,magician:2.03,firefighter:1.92,guard:1.88},C={},y=(w,N)=>{var B;return C[B=w+(N?"g":"")]||(C[B]=new(N?St:yn)({color:w}))},T={},O={lit:new yn({vertexColors:!0,side:2}),glow:new St({vertexColors:!0})};function k(w,N){if(!T[w]){let X=N(),Q={lit:[],glow:[]},ce=X.userData.spin;X.updateMatrixWorld(!0);for(let D of X.children){if(D===ce)continue;let ee=D.geometry.clone().applyMatrix4(D.matrix),te=ee.attributes.position.count,xe=new Float32Array(te*3),me=D.material.color;for(let ye=0;ye<te;ye++)xe.set([me.r,me.g,me.b],ye*3);ee.setAttribute("color",new Bt(xe,3)),Q[D.material.isMeshBasicMaterial?"glow":"lit"].push(ee)}T[w]={keep:ce,lit:Q.lit.length&&pn(Q.lit),glow:Q.glow.length&&pn(Q.glow)}}let B=T[w],V=new Ot;if(B.lit&&V.add(new je(B.lit,O.lit)),B.glow&&V.add(new je(B.glow,O.glow)),B.keep){let X=B.keep.clone();V.add(X),V.userData.spin=X}return V}let H={},G=(w,N)=>H[w]||(H[w]=N());function ie(w){let N=new Ot,B=(V,X,Q,ce,D,ee,te)=>{let xe=new je(V,X);return xe.position.set(Q,ce,D),xe.rotation.set(ee||0,0,te||0),N.add(xe),xe};if(w==="party")B(G("cone",()=>new Ln(.15,.38,12)),y(15223690),0,.19,0),B(G("ball",()=>new Nt(.05,8,6)),y(16769098),0,.4,0),B(G("ring",()=>new Cn(.13,.02,6,14)),y(4905215),0,.06,0,Math.PI/2);else if(w==="flower"){B(G("ring2",()=>new Cn(.2,.025,6,16)),y(4165450),0,.02,0,Math.PI/2);for(let V=0;V<7;V++)B(G("ball",()=>new Nt(.05,8,6)),y([16743088,16769098,16777215,11565823][V%4]),Math.cos(V*.9)*.2,.04,Math.sin(V*.9)*.2)}else if(w==="cap")B(G("dome",()=>new Nt(.22,12,6,0,6.3,0,1.57)),y(3900150),0,-.02,0),B(G("stick",()=>new Kt(.012,.012,.14,6)),y(14540253),0,.26,0),N.userData.spin=B(G("blade",()=>new Ct(.44,.015,.06)),y(16728128),0,.33,0);else if(w==="viking"){B(G("dome2",()=>new Nt(.23,12,6,0,6.3,0,1.57)),y(10133672),0,-.03,0);for(let V of[-1,1])B(G("horn",()=>new Ln(.05,.28,8)),y(16051408),V*.27,.14,0,0,-V*.6)}else if(w==="pumpkin"){B(G("pump",()=>new Nt(.25,12,8)),y(15759898),0,.17,0).scale.y=.8,B(G("stem",()=>new Kt(.03,.04,.1,6)),y(4160042),0,.4,0);for(let V of[-1,1])B(G("eye",()=>new Ct(.07,.07,.03)),y(16769098,!0),V*.09,.21,.225);B(G("mouth",()=>new Ct(.18,.035,.03)),y(16769098,!0),0,.1,.225)}else if(w==="unicorn"){B(G("uni",()=>new Ln(.05,.42,8)),y(16765168),0,.18,.12,.3);for(let V of[-1,1])B(G("ear",()=>new Ln(.05,.14,6)),y(16777215),V*.14,.07,0)}else if(w==="halo")B(G("halo",()=>new Cn(.19,.025,8,20)),y(16772752,!0),0,.22,0,Math.PI/2);else if(w==="crown"){B(G("band",()=>new Kt(.2,.19,.12,14,1,!0)),y(15909424),0,.06,0);for(let V=0;V<6;V++)B(G("spike",()=>new Ln(.045,.13,5)),y(15909424),Math.cos(V*1.047)*.19,.17,Math.sin(V*1.047)*.19),B(G("gem",()=>new Nt(.025,6,5)),y(V%2?16724048:4235519,!0),Math.cos(V*1.047)*.2,.06,Math.sin(V*1.047)*.2)}return N}function U(w,N,B){if(!B||!wl.some(X=>X.id===B))return;let V=k("hat_"+B,()=>ie(B));V.position.y=R[N]||1.85,w.add(V),w.userData.hat=V}let se={};function ae(w){if(!se[w]){let B=document.createElement("canvas");B.width=B.height=96;let V=B.getContext("2d");V.font="72px sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText(w,48,54),se[w]=new An(B),se[w].colorSpace=At}let N=new Qn(new Gn({map:se[w],transparent:!0,depthWrite:!1}));return N.scale.set(.6,.6,1),N.position.y=2.9,N}function ne(w){let N=Ks[w];if(N){if(!v(N))return r("\u{1FA99} Buy <b>"+N.name+"</b> in the lobby shop ("+N.price+" coins).",2200);s({t:"emote",k:N.id})}}function de(w){let N=Ks.find(V=>V.id===w.k);if(!N)return;if(w.id===e.id)return r(N.emoji+" "+N.name+"!",1200,"good");let B=e.players.get(w.id);!B||!B.av||(B.emo&&B.av.remove(B.emo.s),B.emo={k:w.k,t:2.6,s:ae(N.emoji)},B.av.add(B.emo.s))}function A(w,N,B){let V=w.av.userData;if(V.hat&&V.hat.userData.spin&&(V.hat.userData.spin.rotation.y=B*14),V.armR.rotation.z=V.armL.rotation.z=0,!w.emo)return;if(w.emo.t-=N,w.emo.t<=0){w.av.remove(w.emo.s),w.emo=null;return}let X=Math.sin(B*12);w.emo.k==="wave"?(V.armR.rotation.x=0,V.armR.rotation.z=2.6+X*.35):w.emo.k==="cheer"?(V.armR.rotation.z=2.8,V.armL.rotation.z=-2.8,w.av.position.y=Math.abs(X)*.18):w.emo.k==="dance"?(V.armR.rotation.z=1.4+X*.8,V.armL.rotation.z=-1.4+X*.8,V.legL.rotation.x=X*.5,V.legR.rotation.x=-X*.5,w.av.rotation.y+=X*.4):w.emo.k==="spin"&&(V.armR.rotation.z=1.5,V.armL.rotation.z=-1.5,w.av.rotation.y+=(2.6-w.emo.t)*9)}let L=["\u2605","\u25CF","\u25B2","\u25A0"],P=["#ffcf3a","#4aa8ff","#5fe39a","#ff7b7b"],Z=w=>w.map(N=>[Math.random(),N]).sort((N,B)=>N[0]-B[0]).map(N=>N[1]);function le(w){e.waitingQ=!1,e.phase==="play"&&(e.qbox={mg:!0,n:0,locked:!1},d.mg={id:w.id,g:w.g,dead:!1},document.exitPointerLock&&document.exitPointerLock(),i("lockhint").style.display="none",o("mgbox",!0),({wires:_e,lights:pe,dial:Le}[w.g]||_e)(d.mg))}function j(){d.mg&&(d.mg.dead=!0,clearInterval(d.mg.timer),d.mg=null,o("mgbox",!1))}function he(w){w.dead||w.won||(w.won=!0,h.power(),i("mgMsg").textContent="\u2705 Great! Now the question\u2026",setTimeout(()=>{w.dead||(j(),e.qbox=null,e.waitingQ=!0,setTimeout(()=>e.waitingQ=!1,3e3),s({t:"mgdone",id:w.id}))},900))}function ue(w,N,B){i("mgTitle").textContent=w,i("mgHelp").textContent=N,i("mgArea").innerHTML=B,i("mgMsg").textContent=""}function _e(w){let N=Z([0,1,2,3]),B=Z([0,1,2,3]),V=null,X=0,Q=(ce,D)=>'<button class="wire" data-s="'+D+'" data-i="'+ce+'" style="--c:'+P[ce]+'">'+L[ce]+"</button>";ue("\u{1F50C} Fix the wires","Click a shape on the left, then the SAME shape on the right.",'<div id="wires"><svg id="wsvg"></svg><div>'+N.map(ce=>Q(ce,"L")).join("")+"</div><div>"+B.map(ce=>Q(ce,"R")).join("")+"</div></div>"),i("mgArea").querySelectorAll(".wire").forEach(ce=>ce.addEventListener("click",()=>{if(!ce.classList.contains("ok"))if(ce.dataset.s==="L")i("mgArea").querySelectorAll(".sel").forEach(D=>D.classList.remove("sel")),ce.classList.add("sel"),V=ce,h.click();else if(!V)i("mgMsg").textContent="\u{1F448} Pick a shape on the left first.";else if(V.dataset.i===ce.dataset.i){let D=i("wires").getBoundingClientRect(),ee=V.getBoundingClientRect(),te=ce.getBoundingClientRect();i("wsvg").innerHTML+='<line x1="'+(ee.right-D.left)+'" y1="'+(ee.top+ee.height/2-D.top)+'" x2="'+(te.left-D.left)+'" y2="'+(te.top+te.height/2-D.top)+'" stroke="'+P[+ce.dataset.i]+'" stroke-width="8" stroke-linecap="round"/>',ce.classList.add("ok"),V.classList.add("ok"),V.classList.remove("sel"),V=null,h.coin(),i("mgMsg").textContent="",++X===4&&he(w)}else i("mgMsg").textContent="Not the same shape. Try again!",h.click()}))}function pe(w){let N=[Math.floor(Math.random()*4)];for(;N.length<4;)N.push((N[N.length-1]+1+Math.floor(Math.random()*3))%4);let B=2,V=0,X=!0;ue("\u{1F4A1} Memory lights","Watch the lights. Then press them in the same order. (Keys 1 2 3 4 work too)",'<div id="pads">'+L.map((ee,te)=>'<button class="pad" data-i="'+te+'" style="--c:'+P[te]+'">'+ee+"<small>"+(te+1)+"</small></button>").join("")+"</div>");let Q=[...i("mgArea").querySelectorAll(".pad")],ce=(ee,te)=>{Q[ee].classList.add("lit"),h.pad(ee),setTimeout(()=>Q[ee].classList.remove("lit"),te)},D=()=>{X=!0,V=0,i("mgMsg").textContent="\u{1F440} Watch\u2026";let ee=0;clearInterval(w.timer),w.timer=setInterval(()=>{if(w.dead)return clearInterval(w.timer);ee<B?ce(N[ee++],420):(clearInterval(w.timer),X=!1,i("mgMsg").textContent="\u{1F449} Your turn!")},700)};w.press=ee=>{if(!(X||w.won)){if(ce(ee,200),N[V]!==ee){X=!0,i("mgMsg").textContent="Almost! Watch again.",setTimeout(()=>!w.dead&&D(),900);return}if(!(++V<B)){if(B>=N.length)return he(w);B++,X=!0,i("mgMsg").textContent="\u2B50 Good! One more light.",setTimeout(()=>!w.dead&&D(),900)}}},Q.forEach(ee=>ee.addEventListener("click",()=>w.press(+ee.dataset.i))),D()}function Le(w){let N=0,B=90+Math.random()*180,V=0,X=0,Q=performance.now();ue("\u{1F510} Crack the safe","Press STOP (or the space bar) when the needle is in the GREEN part.",'<div id="dial"><div id="dzone"></div><div id="dneedle"></div><b id="dhits">0 / 3</b></div><button class="big" id="dstop" style="max-width:240px">STOP</button>');let ce=()=>i("dzone").style.background="conic-gradient(from "+(B-35)+"deg,#2fb36b 0 70deg,transparent 70deg)";ce(),w.timer=setInterval(()=>{let D=performance.now(),ee=Math.min(.1,(D-Q)/1e3);Q=D,!(w.dead||w.won)&&((X-=ee)<=0&&(N=(N+ee*(95+V*25))%360),i("dneedle")&&(i("dneedle").style.transform="rotate("+N+"deg)"))},30),w.stop=()=>{if(w.won||X>0)return;let D=Math.abs((N-B+540)%360-180);if(X=.5,D<=38){if(V++,h.coin(),i("dhits").textContent=V+" / 3",i("mgMsg").textContent="\u2714 Click!",V>=3)return he(w);B=(N+120+Math.random()*140)%360,ce()}else h.click(),i("mgMsg").textContent="Missed the green. Try again!"},i("dstop").addEventListener("click",w.stop)}function Je(w){let N=d.mg;return N?(N.press&&"1234".includes(w)&&N.press(+w-1),N.stop&&w===" "&&N.stop(),!0):!1}let Ae={speed:["\u26A1","Speed boost"],shield:["\u{1F6E1}\uFE0F","Shield"],hint:["\u{1F4A1}","Extra hint"]};function st(w){w.slot!==void 0&&(d.pu=w.slot),h.power(),r(w.k==="hint"?"\u{1F4A1} <b>Power-up: extra hint!</b> Use it inside a question.":Ae[w.k][0]+" <b>Power-up: "+Ae[w.k][1]+"!</b> Press <b>X</b> to use it.",3500,"good")}function Qe(){if(!e.ghost){if(!d.pu)return r("No power-up yet. Get 3 answers right in a row!",1800);s({t:"usepu"})}}function et(w){d.pu="",w.k==="speed"&&(d.speedT=w.dur,h.run(),r("\u26A1 <b>SPEED!</b> Run!",1800,"good"))}let Pt=()=>e.ghost&&e.role!=="killer"&&e.phase==="play";function It(w){if(!Pt())return!1;if(w==="g")d.energy>=5?r("\u{1F47B} Your ghost energy is full. Use it! Press 1 or 2.",2e3):!e.qbox&&!e.waitingQ&&(e.waitingQ=!0,s({t:"ask",kind:"ghost",id:0}),setTimeout(()=>e.waitingQ=!1,3e3));else if(w==="1")s({t:"gpow",k:"shield"});else if(w==="2")s({t:"gpow",k:"haunt"});else return!1;return!0}function Qt(w){e.slowT=Math.max(e.slowT||0,w.dur),e.flick=1.2,p()>=1&&(e.dark=Math.max(e.dark,w.why==="haunt"?1:.5),h.sting()),h.whisper(),r(w.why==="haunt"?"\u{1F47B} <b>A ghost is haunting you!</b> You are slow\u2026":"\u{1F47B} <b>BOO!</b> The ghost touched you. You are slow for a moment.",3e3,"bad")}let dt={treasure:["\u{1F4B0} TREASURE RUSH!","Treasure chests appeared! Find the gold lights and press <b>E</b>."],ghost:["\u{1F47B} GHOST CHASE!","A ghost is hunting for students. RUN! It can slow you, but it cannot catch you."],double:["\u2728 DOUBLE POINTS!","Every right answer gives double points and coins!"],dark:["\u{1F526} LIGHTS OUT!","It is dark everywhere. Stay close to your friends\u2026"]};function Mn(w,N){d.ev={k:w.k,end:performance.now()+w.secs*1e3},ln(),(w.chests||[]).forEach(gn),!N&&dt[w.k]&&(l(dt[w.k][0],dt[w.k][1],4e3),w.k==="ghost"?h.whisper():w.k!=="dark"&&h.power())}function kt(){d.ev=null,ln(),d.ghost&&(d.ghost.g.visible=!1)}function gn(w){if(!t.scene)return;let N=new Ot,B=(V,X,Q)=>{let ce=new je(V,X);return ce.position.y=Q,N.add(ce),ce};B(G("chest",()=>new Ct(.9,.5,.6)),y(8014368),.25),B(G("lid",()=>new Ct(.94,.2,.64)),y(10117680),.6),B(G("lock",()=>new Ct(.16,.2,.68)),y(15909424,!0),.5),B(G("beam",()=>new Kt(.3,.3,3.4,10,1,!0)),C.beam||(C.beam=new St({color:16762938,transparent:!0,opacity:.3,depthWrite:!1})),2),N.position.set(w.x,0,w.z),t.scene.add(N),d.chests.set(w.id,{...w,g:N})}function ln(){for(let w of d.chests.values())t.scene&&t.scene.remove(w.g);d.chests.clear()}function xn(w){let N=d.chests.get(w.id);N&&(t.scene.remove(N.g),d.chests.delete(w.id));let B=e.players.get(w.by);w.by!==e.id&&r("\u{1F4B0} "+a(B?B.name:"Someone")+" found a treasure chest!",2200)}function W(){if(e.ghost)return null;for(let w of d.chests.values()){let N=Math.hypot(e.pos.x-w.x,e.pos.z-w.z);if(N<2.8)return{kind:"chest",id:w.id,d:N-2,text:"\u{1F4B0} Press <b>E</b> \u2013 OPEN THE TREASURE!"}}return null}function _n(w){if(w.k==="wave")d.wave=w.secs,d.waveLen=w.secs,h.rumble(5),h.creak(),r("\u{1F30A} <b>BIG WAVE!</b> Hold on tight!",3e3,"bad");else if(w.k==="tunnel")e.blackout=w.secs,e.flick=1,h.rumble(w.secs),r("\u{1F687} <b>TUNNEL!</b> All the lights are out!",3500,"bad");else return!1;return!0}function xt(w){w.me?(h.alarm(),c("#c00",350),r("\u{1F6A8} <b>LASER ALARM!</b> The killer knows where you are! Wait for the red light to switch off next time.",4500,"bad")):(e.pings.push({x:w.x,z:w.z,t:9}),h.hint(),r("\u{1F6A8} <b>Laser alarm</b> in the "+a(w.room)+"!",4500,"bad"))}function _t(w){let N=e.map&&e.map.hazard;return p()<1||e.ghost?0:N==="wave"?Math.sin(w*.7)*.012+(d.wave>0?Math.sin((1-d.wave/d.waveLen)*Math.PI*4)*.085*Math.min(1,d.wave):0):N==="tunnel"?Math.sin(w*9)*.0016:0}function Se(w){d.mann=[],d.lasers=[];let N=()=>{let B=new Ot,V=(X,Q,ce,D)=>{let ee=new je(X,y(15129810));return ee.position.set(Q,ce,D),B.add(ee),ee};V(G("mbody",()=>new Ht(.2,.45,3,8)),0,1.05,0),V(G("mhead",()=>new Nt(.17,10,8)),0,1.65,0).scale.y=1.25;for(let X of[-1,1]){V(G("mleg",()=>new Ht(.075,.55,2,6)),X*.1,.4,0);let Q=V(G("marm",()=>new Ht(.05,.45,2,6)),X*.28,1.12,.12);Q.rotation.x=X>0?-1.2:-.3}return V(G("mstand",()=>new Kt(.3,.3,.04,14)),0,.02,0),B};for(let B=0;B<(w||0);B++){let V=k("mannequin",N);t.scene.add(V),d.mann.push({g:V,x:null,z:0})}for(let B of e.map.lasers||[]){let V=new Ot;for(let X of[.45,1,1.55]){let Q=new je(new Ct(B.x1-B.x0,.035,.035),C.laser||(C.laser=new St({color:16719904,transparent:!0,opacity:.9})));Q.position.set((B.x0+B.x1)/2,X,B.z),V.add(Q)}t.scene.add(V),d.lasers.push({...B,g:V})}}function Lt(w){if(w.gh&&t.scene){if(!d.ghost||d.ghost.scene!==t.scene){let N=n.makeGhost();N.scale.setScalar(1.35),t.scene.add(N),d.ghost={g:N,scene:t.scene,x:w.gh[0],z:w.gh[1],tx:0,tz:0};for(let B of[-1,1]){let V=new je(G("geye",()=>new Nt(.05,8,6)),y(16719904,!0));V.position.set(B*.09,1.78,.2),N.add(V)}}d.ghost.g.visible||(d.ghost.x=w.gh[0],d.ghost.z=w.gh[1],d.ghost.g.visible=!0),d.ghost.tx=w.gh[0],d.ghost.tz=w.gh[1]}(w.mq||[]).forEach(([N,B],V)=>{let X=d.mann[V];X&&(X.x===null&&X.g.position.set(N,0,B),X.x=N,X.z=B)}),d.laserOn=!!w.lz}function Oe(w,N){e.paused||(d.speedT=Math.max(0,d.speedT-w),d.wave=Math.max(0,d.wave-w));let B=Math.min(1,w*8);for(let V of d.chests.values())V.g.rotation.y=N*.8;if(d.ghost&&d.ghost.g.visible){let V=d.ghost;V.x+=(V.tx-V.x)*B,V.z+=(V.tz-V.z)*B,V.g.position.set(V.x,.3+Math.sin(N*3)*.15,V.z),V.g.rotation.y=Math.atan2(e.pos.x-V.x,e.pos.z-V.z)}for(let V of d.mann){if(V.x===null)continue;let X=V.g.position,Q=V.x-X.x,ce=V.z-X.z;Q*Q+ce*ce>4e-4&&(V.g.rotation.y=Math.atan2(Q,ce)),X.x+=Q*B,X.z+=ce*B}for(let V of d.lasers)V.g.visible=d.laserOn}function Ge(){d.mg&&!(e.qbox&&e.qbox.mg)&&j();let w=d.streak%3,N=[];N.push("<div>\u{1FA99} <b>"+x.coins+"</b></div>"),e.ghost||(N.push('<div title="right answers in a row">\u{1F525} '+"\u25CF".repeat(w)+"\u25CB".repeat(3-w)+(d.streak>=3?" <b>\xD7"+d.streak+"</b>":"")+"</div>"),d.speedT>0&&N.push('<div class="hot">\u26A1 '+Math.ceil(d.speedT)+" s</div>"),d.pu&&N.push('<div class="hot">'+Ae[d.pu][0]+" Press <b>X</b></div>")),d.ev&&N.push('<div class="evt">'+(dt[d.ev.k]?dt[d.ev.k][0]:"")+" "+Math.max(0,Math.ceil((d.ev.end-performance.now())/1e3))+" s</div>"),d.lasers.length&&N.push('<div class="'+(d.laserOn?"red":"grn")+'">'+(d.laserOn?"\u{1F534} Lasers ON":"\u{1F7E2} Lasers off")+"</div>"),i("funbar").innerHTML=N.join("");let B=Pt();i("ghostbox").style.display=B?"block":"none",i("abil").style.display=B?"none":"flex",B&&(i("ghostbox").innerHTML='<b>\u{1F47B} Help your friends!</b><div class="gen">Energy '+"\u{1F535}".repeat(d.energy)+"\u26AA".repeat(5-d.energy)+'</div><div><kbd>G</kbd> Answer a question: +1 energy</div><div class="'+(d.energy>=1?"":"off")+'"><kbd>1</kbd> \u{1F6E1}\uFE0F Shield a friend (1)</div><div class="'+(d.energy>=2?"":"off")+'"><kbd>2</kbd> \u{1F631} Haunt the killer (2)</div>')}function I(w,N){for(let B of d.chests.values())w.fillStyle="#ffc83a",w.beginPath(),w.arc(B.x*N,B.z*N,4.5,0,7),w.fill(),w.fillStyle="#000",w.fillText("$",B.x*N,B.z*N+3);d.ghost&&d.ghost.g.visible&&(w.font="13px sans-serif",w.fillText("\u{1F47B}",d.ghost.x*N,d.ghost.z*N+4),w.font="8px sans-serif");for(let B of d.lasers)w.fillStyle=d.laserOn?"#ff3030":"#553",w.fillRect(B.x0*N,B.z*N-.7,(B.x1-B.x0)*N,1.4)}function b(w){let N=w.fun||{};Object.assign(d,{energy:N.energy||0,pu:N.pu||"",streak:N.streak||0,speedT:0,wave:0,ev:null,ghost:null,laserOn:!1}),d.chests.clear(),w.resume||(d.earned=0),j(),Se(N.nm),N.ev&&Mn(N.ev,!0)}function J(w){switch(w.t){case"coin":m(w.n);break;case"mini":le(w);break;case"streak":d.streak=w.n,w.n&&w.n%3===2&&r("\u{1F525} 2 in a row! One more for a power-up!",1800,"good");break;case"pu":st(w);break;case"puok":et(w);break;case"en":d.energy=w.n;break;case"spook":Qt(w);break;case"ev":Mn(w);break;case"evend":kt();break;case"chest":xn(w);break;case"emote":de(w);break;case"laser":xt(w);break;default:return!1}return!0}return i("mgClose").addEventListener("click",()=>n.closeQuestion()),{F:d,loadPurse:_,renderShop:E,wearHat:U,animateAvatar:A,doEmote:ne,miniKey:Je,usePower:Qe,ghostKey:It,isHelper:Pt,nearChest:W,onHazard:_n,cameraTilt:_t,onSnap:Lt,frame:Oe,hud:Ge,drawMini:I,start:b,onMsg:J,purse:()=>x,addCoins:m}}var q=n=>document.getElementById(n);var Fe=null,qn=null,El=null,at=null,Nh=.8,Ph=2,Ih=null,ia=null,ri={},Ch={},lv=["scream","jumpscare","step","run","door_open","creak","correct","wrong","hint","revive","lamp","heartbeat","killer_power","alarm","body_found","exit_open","time_warning","escape","win","lose"],Rh={graveyard:[[13.57,1],[17.48,.55],[86.38,.4],[105.97,.5],[109.41,.4],[113.79,.35],[133.72,.7],[136.94,.95],[157.64,.4],[163.07,.4],[202.65,.5],[208.9,.4],[282.34,.45],[345.99,.35],[379.41,.85],[383.33,.5],[386.48,.45],[390.07,.4],[427.77,.35],[431.04,.38]]},cv=1.78,Mi=null,Lh={};function mp(n){Mi=n}var hv={cabin:"school",hospital:"school",mansion:"school",school:"hospital",asylum:"hospital",hotel:"mansion",bunker:"school",carnival:"mansion",ship:"asylum",mall:"carnival",museum:"mansion",train:"bunker"};function gp(){if(Fe){Fe.state==="suspended"&&Fe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Fe=new n,qn=Fe.createGain(),qn.gain.value=Nh,qn.connect(Fe.destination),El=Fe.createBuffer(1,Fe.sampleRate*2,Fe.sampleRate);let e=El.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;lv.forEach(Qs)}function Qs(n){return Ch[n]||(Ch[n]=fetch(n+".mp3").then(e=>{if(!e.ok||!(e.headers.get("content-type")||"").includes("audio"))throw new Error("missing");return e.arrayBuffer()}).then(e=>Fe.decodeAudioData(e)).then(e=>(ri[n]=e,e)).catch(()=>null)),Ch[n]}var xp=n=>!!ri[n],_p=()=>({loaded:Object.keys(ri),music:!!(at&&at.music),escape:!!(at&&at.escape),ducked:!!(at&&at.ducked),state:Fe&&Fe.state,ph:at&&at.t0!=null?(Fe.currentTime-at.t0)%at.dur:null,dur:at&&at.dur,thunder:!!(at&&at.thunder),lobby:!!Ti,lat:Fe?Uh():0,late:at&&at.late,strike:Lh}),yp=!1;function Al(n){Nh=n,qn&&!yp&&(qn.gain.value=n)}function vp(n){yp=n,qn&&(qn.gain.value=n?0:Nh)}function sa(n){Ph=n}function uv(n){if(!Fe.createStereoPanner)return null;let e=Fe.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,n||0)),e}function kh(n,e){let t=uv(e);t?(n.connect(t),t.connect(qn)):n.connect(qn)}function pt(n,e,t,i,s,r,a){if(!Fe)return;let o=Fe.currentTime+(a||0),l=Fe.createOscillator(),c=Fe.createGain();l.type=n,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(1,t),o+i),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+Math.min(.03,i/4)),c.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c),kh(c,r),l.start(o),l.stop(o+i+.05)}function Vi(n,e,t,i,s,r,a,o){if(!Fe)return;let l=Fe.currentTime+(a||0),c=Fe.createBufferSource();c.buffer=El,c.loop=!0;let h=Fe.createBiquadFilter();h.type=e,h.Q.value=o||1,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+n);let p=Fe.createGain();p.gain.setValueAtTime(1e-4,l),p.gain.exponentialRampToValueAtTime(s,l+Math.min(.04,n/3)),p.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(p),kh(p,r),c.start(l,Math.random()),c.stop(l+n+.05)}function Tt(n,e,t){t=t||{};let i=ri[n];if(!i||!Fe)return null;let s=Fe.createBufferSource();s.buffer=i,s.loop=!!t.loop,t.rate&&(s.playbackRate.value=t.rate);let r=Fe.createGain(),a=Fe.currentTime;return t.dur!=null?(r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e,a+.02),r.gain.setValueAtTime(e,a+Math.max(.03,t.dur-.05)),r.gain.linearRampToValueAtTime(0,a+t.dur)):r.gain.value=e,s.connect(r),kh(r,t.pan),t.dur!=null?s.start(0,t.offset||0,t.dur):s.start(0,t.offset||0),{s,gn:r}}var Me={step(n,e){let t=n??1;if(ri.step){Tt("step",.7*t,{offset:Math.random()*Math.max(.1,ri.step.duration-.5),dur:.4,pan:e,rate:.92+Math.random()*.16});return}Vi(.09,"bandpass",380,160,.05*t,e)},run(){Tt("run",.8)||pt("sine",400,700,.3,.1)},door(){Tt("door_open",.8)||(pt("sawtooth",90,45,.7,.12),Vi(.7,"lowpass",500,120,.15))},correct(){Tt("correct",.9)||Me.chime()},wrong(){Tt("wrong",.9)||Me.buzz()},hint(){Tt("hint",.9)||Me.chime()},revive(){Tt("revive",1)||Me.chime()},lamp(){Tt("lamp",.8)||Me.chime()},bark(){pt("sawtooth",520,200,.14,.12),pt("sawtooth",540,210,.14,.12,0,.22)},chime(){pt("sine",660,660,.35,.12),pt("sine",880,880,.5,.12,0,.12),pt("sine",1320,1320,.6,.1,0,.24)},buzz(){pt("square",140,110,.45,.14),pt("square",100,80,.45,.1,0,.05)},click(){pt("sine",520,400,.06,.06)},creak(){if(ri.creak){Tt("creak",.5,{rate:.85+Math.random()*.3,pan:Math.random()*2-1});return}Vi(1.2+Math.random(),"bandpass",300+Math.random()*300,900+Math.random()*500,.05,Math.random()*2-1,0,14)},thud(){pt("sine",70,35,.35,.2,Math.random()*2-1)},rumble(n){Vi(n||4,"lowpass",140,70,.35),pt("sine",48,36,n||4,.16)},coin(){pt("square",988,988,.08,.05),pt("square",1319,1319,.22,.05,0,.08)},power(){[523,659,784,1046].forEach((n,e)=>pt("triangle",n,n,.16,.12,0,e*.07))},pad(n){pt("sine",[392,494,587,784][n],[392,494,587,784][n],.3,.14)},whisper(){for(let n=0;n<4;n++)Vi(.35,"bandpass",1500+Math.random()*1500,2500,.05,Math.random()*2-1,n*.3,4)},killerNear(){Tt("killer_power",.7)||Me.whisper()},heart(){pt("sine",62,38,.18,.28),pt("sine",58,36,.2,.22,0,.2)},heartLoop(n){if(!n){if(ia){try{ia.s.stop()}catch{}ia=null}return}!ia&&ri.heartbeat&&(ia=Tt("heartbeat",.9,{loop:!0}))},alarm(){if(!Tt("alarm",.8))for(let n=0;n<6;n++)pt("square",n%2?520:760,n%2?520:760,.3,.07,0,n*.3)},bodyFound(){Tt("body_found",.9)||(Me.alarm(),Me.gong())},exitAlarm(){Tt("exit_open",.8)||Me.alarm()},warn(){Tt("time_warning",.9)||Me.gong()},gong(){pt("sine",110,100,2.2,.25),pt("sine",220,200,1.8,.1),Vi(1.5,"bandpass",500,200,.08)},sting(){Tt("jumpscare",1)||(pt("sawtooth",880,700,.9,.22),pt("sawtooth",933,740,.9,.22),pt("sawtooth",1250,1e3,.9,.18),Vi(.9,"highpass",1500,4e3,.3))},scream(n){let e=n??1;if(!Tt("scream",e)){for(let t=0;t<3;t++)pt("sawtooth",700+t*90,1500+t*120,1.3,.16*e,0,t*.02),pt("sawtooth",1100+t*50,900,1.1,.08*e,0,.25+t*.03);Vi(1.3,"bandpass",2200,3200,.25*e,0,0,2),pt("sine",120,60,1.4,.3*e)}},escape(){Tt("escape",1)||Me.win()},win(){Tt("win",.9)||[523,659,784,1046].forEach((n,e)=>pt("triangle",n,n,.5,.15,0,e*.16))},lose(){Tt("lose",.9)||[392,330,262,196].forEach((n,e)=>pt("sawtooth",n,n*.98,.7,.12,0,e*.3))}};async function dv(n){let e="music_"+n;return await Qs(e)?e:(e="music_"+(hv[n]||"school"),await Qs(e)?e:null)}var bp=.5;function Fh(n){if(fv(),ra(),!Fe)return;let e=[],t=Fe.createGain();t.gain.value=1e-4,t.gain.exponentialRampToValueAtTime(.09,Fe.currentTime+4),t.connect(qn);let i=Fe.createBiquadFilter();i.type="lowpass",i.frequency.value=220,i.connect(t);for(let g of[55,55.7,82.4]){let x=Fe.createOscillator();x.type="sawtooth",x.frequency.value=g,x.connect(i),x.start(),e.push(x)}let s=Fe.createOscillator(),r=Fe.createGain();s.frequency.value=.12,r.gain.value=70,s.connect(r),r.connect(i.frequency),s.start(),e.push(s);let a=Fe.createBufferSource();a.buffer=El,a.loop=!0;let o=Fe.createBiquadFilter();o.type="bandpass",o.frequency.value=400,o.Q.value=.8;let l=Fe.createGain();l.gain.value=.03;let c=Fe.createOscillator(),h=Fe.createGain();c.frequency.value=.07,h.gain.value=250,c.connect(h),h.connect(o.frequency),c.start(),a.connect(o),o.connect(l),l.connect(qn),a.start(),e.push(a,c);let p={nodes:e,g:t,music:null,escape:null,ducked:!1};at=p,Rh[n]&&Qs("thunder_strike"),dv(n).then(g=>{at!==p||!g||(p.music=Tt(g,1e-4,{loop:!0}),p.music&&Rh[n]&&g==="music_"+n&&(p.t0=Fe.currentTime,p.dur=ri[g].duration,p.thunder=Rh[n],Sp(p,!0)),p.music&&(p.music.gn.gain.setTargetAtTime(p.ducked?.12:bp,Fe.currentTime,1.5),t.gain.setTargetAtTime(.03,Fe.currentTime,2)))});let d=()=>{if(at===p){if(Ph>=1){let g=Math.random();g<.4?Me.creak():g<.7?Me.thud():Ph>=2&&Me.whisper()}Ih=setTimeout(d,6e3+Math.random()*12e3)}};Ih=setTimeout(d,4e3)}var Uh=()=>Math.min(.3,Fe&&(Fe.outputLatency||Fe.baseLatency)||0);function Sp(n,e){if(at!==n||!n.thunder)return;let t=n.thunder,i=(Fe.currentTime-n.t0)%n.dur;e&&(n.idx=t.findIndex(l=>l[0]>i+.05),n.idx<0&&(n.idx=0));let s=t[n.idx][0]-i;s<-.5&&(s+=n.dur);let r=Uh(),a=t[n.idx][1];n.idx=(n.idx+1)%t.length,clearTimeout(n.thTimer);let o=Math.max(0,(s+r)*1e3-20);n.due=performance.now()+o,n.thTimer=setTimeout(()=>{at===n&&(n.late=Math.round(performance.now()-n.due),Mi&&Mi(a),Sp(n,!1))},o)}function Mp(){if(!Fe){Mi&&Mi(1);return}let n=Uh();if(!ri.thunder_strike){Me.thud(),setTimeout(()=>Mi&&Mi(.8),150);return}Tt("thunder_strike",.95);let e=Math.max(0,(cv+n)*1e3-20),t=performance.now()+e;Lh.set=performance.now(),setTimeout(()=>{Lh.late=Math.round(performance.now()-t),Mi&&Mi(1)},e)}var Ti=null,Dh=!1;async function Oh(){Dh=!0,!(!Fe||Ti)&&(!await Qs("music_lobby")||!Dh||Ti||(Ti=Tt("music_lobby",1e-4,{loop:!0}),Ti&&Ti.gn.gain.setTargetAtTime(.4,Fe.currentTime,1.5)))}function fv(){if(Dh=!1,!Ti)return;let n=Ti;Ti=null,n.gn.gain.setTargetAtTime(1e-4,Fe.currentTime,.4),setTimeout(()=>{try{n.s.stop()}catch{}},1800)}function Bh(n){at&&(at.ducked=n,at.music&&at.music.gn.gain.setTargetAtTime(n?.12:at.escape?.1:bp,Fe.currentTime,.4))}async function Tp(){let n=at;!n||n.escape||!await Qs("music_escape")||at!==n||(n.escape=Tt("music_escape",1e-4,{loop:!0}),n.escape&&n.escape.gn.gain.setTargetAtTime(.55,Fe.currentTime,1),n.music&&n.music.gn.gain.setTargetAtTime(.08,Fe.currentTime,1))}function ra(){if(clearTimeout(Ih),Me.heartLoop(!1),!!at){for(let n of at.nodes)try{n.stop()}catch{}try{at.g.disconnect()}catch{}clearTimeout(at.thTimer);for(let n of[at.music,at.escape])if(n)try{n.s.stop()}catch{}at=null}}var zh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return pv(e).buffer}};function pv(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Hh(n){return new Gh(n).unpack()}function Wh(n){let e=new Vh,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Gh=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,a;for(;i<e;)r=t[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Vh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|i+1023<<20|r/a&1048575,l=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new zh,this._textEncoder=new TextEncoder}};var Ep=!0,Ap=!0;function er(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ai(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){aa("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,l){if(o!==e)return r.apply(this,arguments);let c=h=>{let p=t(h);p&&(l.handleEvent?l.handleEvent(p):l(p))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[o,c])};let a=s.removeEventListener;s.removeEventListener=function(o,l){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(l))return a.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function Cp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ep=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Rp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ap=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function aa(){if(typeof window=="object"){if(Ep)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function tr(n,e){Ap&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Pp(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(er(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(er(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(er(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=er(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function wp(n){return Object.prototype.toString.call(n)==="[object Object]"}function qh(n){return wp(n)?Object.keys(n).reduce(function(e,t){let i=wp(n[t]),s=i?qh(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Xh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Xh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Xh(n,n.get(s),t)})}))}function Yh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Xh(n,o,s)})}),s}var Pl={};wa(Pl,{fixNegotiationNeeded:()=>Qh,shimAddTrackRemoveTrack:()=>Kh,shimAddTrackRemoveTrackWithNative:()=>Lp,shimGetSendersWithDtmf:()=>Jh,shimGetUserMedia:()=>Cl,shimMediaStream:()=>jh,shimOnTrack:()=>Zh,shimPeerConnection:()=>Rl,shimSenderReceiverGetStats:()=>$h});var Ip=aa;function Cl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof o[c]=="object"?o[c]:{ideal:o[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let p=function(d,g){return d?d+g.charAt(0).toUpperCase()+g.slice(1):g==="deviceId"?"sourceId":g};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[p("min",c)]=h.ideal,l.optional.push(d),d={},d[p("max",c)]=h.ideal,l.optional.push(d)):(d[p("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[p("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[p(d,c)]=h[d])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},s=function(o,l){if(e.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(h,p,d){p in h&&!(d in h)&&(h[d]=h[p],delete h[p])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete o.video.facingMode;let p;if(c.exact==="environment"||c.ideal==="environment"?p=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(p=["front"]),p)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(x=>x.kind==="videoinput");let g=d.find(x=>p.some(_=>x.label.toLowerCase().includes(_)));return!g&&d.length&&p.includes("back")&&(g=d[d.length-1]),g&&(o.video.deviceId=c.exact?{exact:g.deviceId}:{ideal:g.deviceId}),o.video=i(o.video),Ip("chrome: "+JSON.stringify(o)),l(o)})}o.video=i(o.video)}return Ip("chrome: "+JSON.stringify(o)),l(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){s(o,h=>{t.webkitGetUserMedia(h,l,p=>{c&&c(r(p))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>o(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(p=>{p.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function jh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Zh(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ai(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Jh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,l){let c=s.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function $h(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Yh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),ai(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Yh(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(l=>{l.track===s&&(r?o=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(a?o=!0:a=l),l.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Lp(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(p=>p.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Kh(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Lp(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(p=>this._reverseStreams[p.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(p=>{if(this.getSenders().find(g=>g.track===p))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let p=new n.MediaStream(h.getTracks());this._streams[h.id]=p,this._reverseStreams[p.id]=h,h=p}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,p){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[p.id];if(x)x.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([h]);this._streams[p.id]=_,this._reverseStreams[_.id]=p,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(c,h){let p=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let g=c._reverseStreams[d],x=c._streams[g.id];p=p.replace(new RegExp(x.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:p})}function a(c,h){let p=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{let g=c._reverseStreams[d],x=c._streams[g.id];p=p.replace(new RegExp(g.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:p})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],p={[c](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[x=>{let _=r(this,x);d[0].apply(null,[_])},x=>{d[1]&&d[1].apply(null,x)},arguments[2]]):h.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[c]=p[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(g=>{this._streams[g].getTracks().find(_=>h.track===_)&&(d=this._streams[g])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Rl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Qh(n,e){e.version>102||ai(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Dl={};wa(Dl,{shimAddTransceiver:()=>au,shimCreateAnswer:()=>cu,shimCreateOffer:()=>lu,shimGetDisplayMedia:()=>Dp,shimGetParameters:()=>ou,shimGetStats:()=>tu,shimGetUserMedia:()=>Il,shimOnTrack:()=>eu,shimPeerConnection:()=>Ll,shimRTCDataChannel:()=>ru,shimReceiverGetStats:()=>iu,shimRemoveStream:()=>su,shimSenderGetStats:()=>nu});function Il(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){tr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Dp(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function eu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ll(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function tu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!a)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,p)=>{l.set(p,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(a,o)}}function nu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function iu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),ai(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function su(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){tr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function ru(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function au(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function ou(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function lu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function cu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Nl={};wa(Nl,{shimAudioContext:()=>xu,shimCallbacksAPI:()=>du,shimConstraints:()=>Np,shimCreateOfferLegacy:()=>gu,shimGetUserMedia:()=>fu,shimLocalStreamsAPI:()=>hu,shimRTCIceServerUrls:()=>pu,shimRemoteStreamsAPI:()=>uu,shimTrackEventTransceiver:()=>mu});function hu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function uu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function du(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(c,h){let p=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[p]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){let p=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[p]);return h?(d.then(c,h),Promise.resolve()):d};let o=function(l,c,h){let p=s.apply(this,[l]);return h?(p.then(c,h),Promise.resolve()):p};e.setLocalDescription=o,o=function(l,c,h){let p=r.apply(this,[l]);return h?(p.then(c,h),Promise.resolve()):p},e.setRemoteDescription=o,o=function(l,c,h){let p=a.apply(this,[l]);return h?(p.then(c,h),Promise.resolve()):p},e.addIceCandidate=o}function fu(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Np(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Np(n){return n&&n.video!==void 0?Object.assign({},n,{video:qh(n.video)}):n}function pu(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(tr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function mu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function gu(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function xu(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var vu={};wa(vu,{removeExtmapAllowMixed:()=>Ul,shimAddIceCandidateNullOrEmpty:()=>ha,shimConnectionState:()=>Fl,shimMaxMessageSize:()=>la,shimParameterlessSetLocalDescription:()=>ua,shimRTCIceCandidate:()=>oa,shimRTCIceCandidateRelayProtocol:()=>kl,shimSendThrowTypeError:()=>ca});var nr=pd(yu());function oa(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=nr.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ai(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function kl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ai(n,"icecandidate",e=>{if(e.candidate){let t=nr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function la(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let l=nr.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let h=nr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(o){let l=65536;return e.browser==="firefox"&&(e.version<57?o===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(o,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=nr.default.matchPrefix(o.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),p;c===0&&h===0?p=Number.POSITIVE_INFINITY:c===0||h===0?p=Math.max(c,h):p=Math.min(c,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return p}}),this._sctp=d}return a.apply(this,arguments)}}function ca(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},ai(n,"datachannel",s=>(t(s.channel,s.target),s))}function Fl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Ul(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ha(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ua(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var mv=pd(yu());function kp({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=aa,i=Pp(n),s={browserDetails:i,commonShim:vu,extractVersion:er,disableLog:Cp,disableWarnings:Rp,sdp:mv};switch(i.browser){case"chrome":if(!Pl||!Rl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Pl,ha(n,i),ua(n,i),Cl(n,i),jh(n,i),Rl(n,i),Zh(n,i),Kh(n,i),Jh(n,i),$h(n,i),Qh(n,i),oa(n,i),kl(n,i),Fl(n,i),la(n,i),ca(n,i),Ul(n,i);break;case"firefox":if(!Dl||!Ll||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Dl,ha(n,i),ua(n,i),Il(n,i),Ll(n,i),tu(n,i),eu(n,i),su(n,i),nu(n,i),iu(n,i),ru(n,i),au(n,i),ou(n,i),lu(n,i),cu(n,i),oa(n,i),Fl(n,i),la(n,i),ca(n,i);break;case"safari":if(!Nl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Nl,ha(n,i),ua(n,i),pu(n,i),gu(n,i),du(n,i),hu(n,i),uu(n,i),mu(n,i),fu(n,i),xu(n,i),oa(n,i),kl(n,i),la(n,i),ca(n,i),Ul(n,i);break;default:t("Unsupported browser!");break}return s}var gv=kp({window:typeof window>"u"?void 0:window}),bu=gv;function hs(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Bl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),l=e.slice(a,o),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),a=o,r++}return this._dataCount++,t}}};function xv(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Su=bu.default||bu,da=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Su.browserDetails.browser}getVersion(){return Su.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Su.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},_v=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Up=()=>Math.random().toString(36).slice(2),Fp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Mu=class extends Bl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Fp,this.browser=da.getBrowser(),this.browserVersion=da.getVersion(),this.pack=Wh,this.unpack=Hh,this.supports=(function(){let t={browser:da.isBrowserSupported(),webRTC:da.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Fp),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!da.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=_v,this.randomToken=Up}},Sn=new Mu,yv="PeerJS: ";var Tu=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[yv,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ie=new Tu,ku={},vv=Object.prototype.hasOwnProperty,mn="~";function ga(){}Object.create&&(ga.prototype=Object.create(null),new ga().__proto__||(mn=!1));function bv(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Op(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new bv(t,i||n,s),a=mn?mn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function Ol(n,e){--n._eventsCount===0?n._events=new ga:delete n._events[e]}function on(){this._events=new ga,this._eventsCount=0}on.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)vv.call(t,i)&&e.push(mn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};on.prototype.listeners=function(e){var t=mn?mn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};on.prototype.listenerCount=function(e){var t=mn?mn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};on.prototype.emit=function(e,t,i,s,r,a){var o=mn?mn+e:e;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,h,p;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,a),!0}for(p=1,h=new Array(c-1);p<c;p++)h[p-1]=arguments[p];l.fn.apply(l.context,h)}else{var d=l.length,g;for(p=0;p<d;p++)switch(l[p].once&&this.removeListener(e,l[p].fn,void 0,!0),c){case 1:l[p].fn.call(l[p].context);break;case 2:l[p].fn.call(l[p].context,t);break;case 3:l[p].fn.call(l[p].context,t,i);break;case 4:l[p].fn.call(l[p].context,t,i,s);break;default:if(!h)for(g=1,h=new Array(c-1);g<c;g++)h[g-1]=arguments[g];l[p].fn.apply(l[p].context,h)}}return!0};on.prototype.on=function(e,t,i){return Op(this,e,t,i,!1)};on.prototype.once=function(e,t,i){return Op(this,e,t,i,!0)};on.prototype.removeListener=function(e,t,i,s){var r=mn?mn+e:e;if(!this._events[r])return this;if(!t)return Ol(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!i||a.context===i)&&Ol(this,r);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==t||s&&!a[o].once||i&&a[o].context!==i)&&l.push(a[o]);l.length?this._events[r]=l.length===1?l[0]:l:Ol(this,r)}return this};on.prototype.removeAllListeners=function(e){var t;return e?(t=mn?mn+e:e,this._events[t]&&Ol(this,t)):(this._events=new ga,this._eventsCount=0),this};on.prototype.off=on.prototype.removeListener;on.prototype.addListener=on.prototype.on;on.prefixed=mn;on.EventEmitter=on;ku=on;var us={};hs(us,"ConnectionType",()=>Wi);hs(us,"PeerErrorType",()=>Gt);hs(us,"BaseConnectionErrorType",()=>wu);hs(us,"DataConnectionErrorType",()=>Fu);hs(us,"SerializationType",()=>ql);hs(us,"SocketEventType",()=>Hi);hs(us,"ServerMessageType",()=>an);var Wi=(function(n){return n.Data="data",n.Media="media",n})({}),Gt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),wu=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Fu=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ql=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Hi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),an=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Bp="1.5.5",Eu=class extends ku.EventEmitter{constructor(e,t,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Bp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ie.log("Server message received:",r)}catch{Ie.log("Invalid server message",s.data);return}this.emit(Hi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ie.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Hi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ie.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ie.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:an.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Hi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},zl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Wi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ie.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ie.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Ie.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:an.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ie.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(wu.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ie.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(wu.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ie.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ie.log("Listening for data channel"),e.ondatachannel=a=>{Ie.log("Received data channel");let o=a.channel;r.getConnection(t,i)._initializeDataChannel(o)},Ie.log("Listening for remote stream"),e.ontrack=a=>{Ie.log("Received remote stream");let o=a.streams[0],l=r.getConnection(t,i);if(l.type===Wi.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){Ie.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ie.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ie.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Wi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:an.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Gt.WebRTC,s),Ie.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Gt.WebRTC,i),Ie.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ie.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ie.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:an.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Gt.WebRTC,s),Ie.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Gt.WebRTC,i),Ie.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Ie.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Ie.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Gt.WebRTC,a),Ie.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Ie.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ie.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Gt.WebRTC,t),Ie.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ie.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ie.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ie.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Gl=class extends ku.EventEmitter{emitError(e,t){Ie.error("Error:",t),this.emit("error",new Au(`${e}`,t))}},Au=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Vl=class extends Gl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Iu,pa=class pa extends Vl{get type(){return Wi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||pa.ID_PREFIX+Sn.randomToken(),this._negotiator=new zl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ie.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ie.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ie.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case an.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case an.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ie.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ie.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Iu=new WeakMap,hr(pa,Iu,pa.ID_PREFIX="mc_");var Hl=pa,Cu=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${i}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Bp),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ie.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Sn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Sn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ie.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Lu,Du,cs=class cs extends Vl{get type(){return Wi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||cs.ID_PREFIX+Up(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new zl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ie.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ie.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ie.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Fu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case an.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case an.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ie.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Lu=new WeakMap,Du=new WeakMap,hr(cs,Lu,cs.ID_PREFIX="dc_"),hr(cs,Du,cs.MAX_BUFFERED_AMOUNT=8388608);var Wl=cs,xa=class extends Wl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Wl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ie.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},fa=class extends xa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Bl,this.serialization=ql.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Hh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=xv(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Wh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ie.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Ru=class extends xa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ql.None}},Pu=class extends xa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Sn.chunkedMTU){this.emitError(Fu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ql.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Nu,ma=class ma extends Gl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Ru,json:Pu,binary:fa,"binary-utf8":fa,default:fa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Sn.CLOUD_HOST,port:Sn.CLOUD_PORT,path:"/",key:ma.DEFAULT_KEY,token:Sn.randomToken(),config:Sn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Sn.CLOUD_HOST?this._options.secure=Sn.isSecure():this._options.host==Sn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ie.setLogFunction(this._options.logFunction),Ie.logLevel=this._options.debug||0,this._api=new Cu(t),this._socket=this._createServerConnection(),!Sn.supports.audioVideo&&!Sn.supports.data){this._delayedAbort(Gt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Sn.validateId(i)){this._delayedAbort(Gt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Gt.ServerError,s))}_createServerConnection(){let e=new Eu(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Hi.Message,t=>{this._handleMessage(t)}),e.on(Hi.Error,t=>{this._abort(Gt.SocketError,t)}),e.on(Hi.Disconnected,()=>{this.disconnected||(this.emitError(Gt.Network,"Lost connection to server."),this.disconnect())}),e.on(Hi.Close,()=>{this.disconnected||this._abort(Gt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case an.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case an.Error:this._abort(Gt.ServerError,i.msg);break;case an.IdTaken:this._abort(Gt.UnavailableID,`ID "${this.id}" is taken`);break;case an.InvalidKey:this._abort(Gt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case an.Leave:Ie.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case an.Expire:this.emitError(Gt.PeerUnavailable,`Could not connect to peer ${s}`);break;case an.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Ie.warn(`Offer received for existing Connection ID:${r}`)),i.type===Wi.Media){let l=new Hl(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=l,this._addConnection(s,a),this.emit("call",l)}else if(i.type===Wi.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=l,this._addConnection(s,a),this.emit("connection",l)}else{Ie.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let l of o)a.handleMessage(l);break}default:{if(!i){Ie.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):Ie.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ie.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Gt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ie.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Gt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ie.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Hl(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ie.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ie.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ie.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ie.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ie.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ie.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Gt.ServerError,t))}};Nu=new WeakMap,hr(ma,Nu,ma.DEFAULT_KEY="peerjs");var Xl=ma;var Ne=128,Xe=1,oi=!1;function fs(){let n=document.createElement("canvas");return n.width=n.height=Ne,n}function ps(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ir(n,e,t,i,s,r){t=Math.round(t*Xe*Xe);for(let a=0;a<t;a++){let o=(1+e()*s)*Xe;n.fillStyle=(r&&e()<.4?"rgba(255,255,255,":"rgba(0,0,0,")+(e()*i).toFixed(3)+")",n.fillRect(e()*Ne,e()*Ne,o,o)}}function sr(n,e,t){if(oi){for(let i=0;i<7;i++){let s=e()*Ne,r=(2+e()*5)*Xe,a=n.createLinearGradient(0,0,0,Ne*(.4+e()*.6));a.addColorStop(0,"rgba(0,0,0,"+(.1*t).toFixed(3)+")"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(s,0,r,Ne)}for(let i=0;i<4;i++){let s=e()*Ne,r=e()*Ne,a=n.createRadialGradient(s,r,1,s,r,(14+e()*26)*Xe);a.addColorStop(0,"rgba(0,0,0,"+(.16*t).toFixed(3)+")"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,Ne,Ne)}n.strokeStyle="rgba(0,0,0,"+(.13*t).toFixed(3)+")",n.lineWidth=Xe;for(let i=0;i<10;i++){let s=e()*Ne,r=e()*Ne;n.beginPath(),n.moveTo(s,r),n.lineTo(s+(6+e()*14)*Xe,r+(e()-.5)*8*Xe),n.stroke()}}}function ms(n){let e=new An(n);return e.wrapS=e.wrapT=Fs,e.colorSpace=At,e.anisotropy=oi?4:2,e}function Xi(n){let e=ps(n),t=fs(),i=t.getContext("2d");i.fillStyle="#e9e9e9",i.fillRect(0,0,Ne,Ne);for(let a=0;a<5;a++){let o=i.createRadialGradient(e()*Ne,e()*Ne,2*Xe,e()*Ne,e()*Ne,(30+e()*30)*Xe);o.addColorStop(0,"rgba(0,0,0,.10)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,i.fillRect(0,0,Ne,Ne)}ir(i,e,700,.1,2,!0),i.strokeStyle="rgba(0,0,0,.28)",i.lineWidth=Xe,i.beginPath();let s=(20+e()*80)*Xe,r=0;for(i.moveTo(s,r);r<Ne;)s+=(e()-.5)*12*Xe,r+=(6+e()*8)*Xe,i.lineTo(s,r);return i.stroke(),sr(i,e,1),ms(t)}function _a(n,e){let t=ps(n),i=fs(),s=i.getContext("2d"),r=Ne/e;s.fillStyle="#efefef",s.fillRect(0,0,Ne,Ne);for(let a=0;a<e;a++)for(let o=0;o<e;o++)s.fillStyle="rgba(0,0,0,"+(t()*(oi?.11:.07)).toFixed(3)+")",s.fillRect(a*r,o*r,r,r),oi&&(s.fillStyle="rgba(255,255,255,.35)",s.fillRect(a*r+2*Xe,o*r+2*Xe,r-5*Xe,2*Xe));s.fillStyle="rgba(30,30,30,.55)";for(let a=0;a<e;a++)s.fillRect(a*r,0,2*Xe,Ne),s.fillRect(0,a*r,Ne,2*Xe);return ir(s,t,500,.12,2,!1),sr(s,t,1.2),ms(i)}function Uu(n){let e=ps(n),t=fs(),i=t.getContext("2d");i.fillStyle="#e4e4e4",i.fillRect(0,0,Ne,Ne);for(let s=0;s<8;s++)i.fillStyle="rgba(0,0,0,.13)",i.fillRect(s*16*Xe,0,8*Xe,Ne);i.fillStyle="rgba(0,0,0,.28)";for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=(s*32+16)*Xe,o=(r*32+16)*Xe;i.beginPath(),i.moveTo(a,o-5*Xe),i.lineTo(a+4*Xe,o),i.lineTo(a,o+5*Xe),i.lineTo(a-4*Xe,o),i.closePath(),i.fill(),oi&&(i.fillStyle="rgba(255,255,255,.22)",i.beginPath(),i.arc(a,o,1.6*Xe,0,7),i.fill(),i.fillStyle="rgba(0,0,0,.28)")}return ir(i,e,400,.1,2,!1),sr(i,e,1.1),ms(t)}function Ou(n){let e=ps(n),t=fs(),i=t.getContext("2d"),s=Ne/4;for(let r=0;r<4;r++){let a=e()*Ne;i.fillStyle="rgba("+(205+e()*40|0)+","+(205+e()*40|0)+","+(205+e()*40|0)+",1)",i.fillRect(0,r*s,Ne,s);for(let o=0;o<14*(oi?2:1);o++){i.strokeStyle="rgba(0,0,0,"+(.06+e()*.1).toFixed(2)+")",i.beginPath();let l=r*s+e()*s;i.moveTo(0,l),i.lineTo(Ne,l+(e()-.5)*3*Xe),i.stroke()}i.fillStyle="rgba(20,20,20,.6)",i.fillRect(a%Ne,r*s,2*Xe,s),i.fillRect(0,r*s,Ne,2*Xe)}return sr(i,e,1),ms(t)}function zp(n){let e=ps(n),t=fs(),i=t.getContext("2d");i.fillStyle="#d6d6d6",i.fillRect(0,0,Ne,Ne),ir(i,e,1400,.28,4,!0),i.strokeStyle="rgba(0,0,0,.22)",i.lineWidth=Xe;for(let s=0;s<140*Xe;s++){let r=e()*Ne,a=e()*Ne;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(e()-.5)*5*Xe,a-(3+e()*5)*Xe),i.stroke()}if(oi)for(let s=0;s<6;s++){let r=e()*Ne,a=e()*Ne,o=i.createRadialGradient(r,a,1,r,a,(10+e()*18)*Xe);o.addColorStop(0,"rgba(60,40,20,.28)"),o.addColorStop(1,"rgba(60,40,20,0)"),i.fillStyle=o,i.fillRect(0,0,Ne,Ne)}return ms(t)}function Yl(n){let e=ps(n),t=fs(),i=t.getContext("2d");return i.fillStyle="#e2e2e2",i.fillRect(0,0,Ne,Ne),ir(i,e,900,.16,1,!1),i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,0,Ne,2*Xe),i.fillRect(0,0,2*Xe,Ne),i.fillRect(0,Ne/2,Ne,Xe),i.fillRect(Ne/2,0,Xe,Ne),sr(i,e,1.4),ms(t)}function ds(n){let e=ps(n),t=fs(),i=t.getContext("2d");i.fillStyle="#dcdcdc",i.fillRect(0,0,Ne,Ne);for(let s=0;s<46*(oi?2:1);s++){i.strokeStyle="rgba(0,0,0,"+(.05+e()*.14).toFixed(2)+")",i.lineWidth=(1+e()*2)*Xe;let r=e()*Ne;i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+(e()-.5)*14*Xe,Ne*.3,r+(e()-.5)*14*Xe,Ne*.7,r+(e()-.5)*8*Xe,Ne),i.stroke()}return ir(i,e,150,.12,2,!1),sr(i,e,.8),ms(t)}function Gp(n,e){switch(oi=!!e,Ne=oi?256:128,Xe=Ne/128,n){case"hospital":return{w:_a(11,4),f:_a(12,4),c:Yl(13),p:Xi(14)};case"mansion":return{w:Uu(21),f:Ou(22),c:Xi(23),p:ds(24)};case"cabin":return{w:zp(31),f:zp(32),c:Xi(33),p:ds(34)};case"ship":return{w:Ou(51),f:Ou(52),c:ds(53),p:ds(54)};case"mall":return{w:Xi(61),f:_a(62,2),c:Yl(63),p:Xi(64)};case"museum":return{w:Uu(71),f:_a(72,2),c:Xi(73),p:Xi(74)};case"train":return{w:ds(81),f:Uu(82),c:Yl(83),p:ds(84)};default:return{w:Xi(41),f:_a(42,2),c:Yl(43),p:ds(44)}}}function Vp(n){let e=document.createElement("canvas");e.width=512,e.height=80*n.length;let t=e.getContext("2d");n.forEach((s,r)=>{let a=r*80;t.fillStyle="#17202a",t.fillRect(0,a,512,80),t.strokeStyle="#d8c070",t.lineWidth=5,t.strokeRect(4,a+4,504,72),t.fillStyle="#f4efe0",t.font="bold 40px Inter, DejaVu Sans, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s.toUpperCase(),256,a+80/2+2,480)});let i=new An(e);return i.colorSpace=At,i.anisotropy=4,{tex:i,rows:n.length}}function Hp(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new An(n);return i.colorSpace=At,i}function Wp(){let n=document.createElement("canvas");n.width=64,n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(32,50,2,32,60,56);t.addColorStop(0,"rgba(200,225,255,.9)"),t.addColorStop(.5,"rgba(160,200,255,.35)"),t.addColorStop(1,"rgba(160,200,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(32,62,30,60,0,0,7),e.fill(),e.fillStyle="rgba(0,0,30,.6)",e.beginPath(),e.ellipse(24,40,4,7,0,0,7),e.ellipse(40,40,4,7,0,0,7),e.fill();let i=new An(n);return i.colorSpace=At,i}var ba=new URLSearchParams(location.search),Sv=!!ba.get("debug"),ot=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ar=(n,e,t)=>Math.max(e,Math.min(t,n));function Mv(){let n=ba.get("pjs");if(n){let[e,t]=n.split(":");return{host:e,port:+t,path:"/",secure:!1,debug:0}}return{debug:0}}var Sa=1.6,Xp=.35,qp=4,u={name:"",code:"",job:"chef",q:1,id:0,role:"crew",phase:"join",lobby:[],map:null,mapId:"",players:new Map,doors:[],bodies:[],tasks:[],prog:[0,0],clues:[],alive:!0,escaped:!1,ghost:!1,charges:{},rage:0,kcd:0,cdTotal:25,scare:2,myScare:2,paused:!1,qbox:null,meeting:null,exitOpen:!1,xcode:[],xn:0,warnLeft:3,warnCd:0,hatchCd:0,blackout:0,mirror:0,inGas:!1,gasT:0,hatchSeen:new Set,xray:0,sprint:0,abilCd:0,danger:!1,flick:0,dark:0,frozenUntil:0,pos:{x:0,y:Sa,z:0},yaw:0,pitch:0,pings:[],lamps:[],waitingQ:!1,emergLeft:1,jump:0,appT:60,stepT:0,onBreak:!1,tl:null,w2:!1,w30:!1,smooth:!1,fps:0,showFps:!1,dangerOn:!1,mode:"classic",aliveN:0,escN:0,auto:!1,forceClassic:!1,autoClassic:!1},F={},Vt={},rr=null,Yn=null,$l=!1,Kl=0;function mt(n,e){q(n).style.display=e?"flex":"none"}function He(n,e,t){let i=document.createElement("div");i.className="tst "+(t||""),i.innerHTML=n,q("toast").appendChild(i),setTimeout(()=>i.classList.add("out"),(e||3500)-400),setTimeout(()=>i.remove(),e||3500)}function Tv(n){let e=q("stormfx");if(!e)return;let t=kn(),i=Math.min(.92,.3+.65*(n||1))*(t===0?.45:1),s=r=>{e.style.setProperty("--sa",(i*r).toFixed(2)),e.classList.remove("go"),e.offsetWidth,e.classList.add("go")};s(1),t>=1&&n>.6&&setTimeout(()=>s(.6),170),u.flick=Math.max(u.flick||0,.25)}mp(Tv);function Nn(n,e){let t=q("flash");t.style.background=n,t.style.opacity=.55,setTimeout(()=>t.style.opacity=0,e||250)}var kn=()=>Math.min(u.scare,u.myScare),wv=new Set(["ask","kill","report","emerg","ability","code","warn","hatch","chest","mgdone","gpow"]),Rt=null;function wt(n){if(wv.has(n.t)&&(n.px=+u.pos.x.toFixed(2),n.pz=+u.pos.z.toFixed(2)),Yn&&Yn.open)try{Yn.send(n)}catch{}}Rt=pp({ST:u,V:F,$:q,send:wt,toast:He,esc:ot,show:mt,showBanner:li,flash:Nn,sfx:Me,scareLvl:kn,makeGhost:om,closeQuestion:or});q("code").value=(ba.get("room")||"").toUpperCase();q("btnJoin").onclick=()=>{let n=q("nm").value.trim(),e=q("code").value.trim().toUpperCase();if(!n)return q("jmsg").textContent="Please type your name.";if(e.length<4)return q("jmsg").textContent="Please type the 4-letter room code.";u.name=n,u.code=e;{let t=q("gfx").value;if(u.auto=t==="a",u.smooth=t==="s",u.q=t==="s"?0:t==="a"?1:+t,u.autoClassic=!1,u.auto)try{u.autoClassic=localStorage.getItem("se_fb")==="1"}catch{}}u.showFps=!!ba.get("fps"),Rt.loadPurse(),gp(),em()};q("nm").addEventListener("keydown",n=>{n.key==="Enter"&&q("btnJoin").click()});q("code").addEventListener("keydown",n=>{n.key==="Enter"&&q("btnJoin").click()});function em(){q("jmsg").textContent="Connecting\u2026",$l=!1;try{rr&&rr.destroy()}catch{}rr=new Xl(Mv());let n=setTimeout(()=>{$l||(q("jmsg").textContent="Cannot reach the room. Check the code and the Wi-Fi, and make sure the teacher page is open.")},12e3);rr.on("open",()=>{Yn=rr.connect("shadowesc-"+u.code,{reliable:!0,serialization:"json"}),Yn.on("open",()=>{Kl=0,Yn.send({t:"join",name:u.name,job:u.job,hat:Rt.purse().hat})}),Yn.on("data",e=>{try{Av(e)}catch(t){console.error(t)}}),Yn.on("close",()=>{clearTimeout(n),Ev()}),Yn.on("error",()=>{})}),rr.on("error",e=>{clearTimeout(n),e.type==="peer-unavailable"?q("jmsg").textContent='Room "'+u.code+'" not found. Check the code with your teacher.':$l||(q("jmsg").textContent="Connection problem ("+e.type+").")})}function tm(n){if(u.off=!!n,q("offbox").style.display=n?"flex":"none",n){u.paused=!0,document.exitPointerLock&&document.exitPointerLock();for(let e in Vt)Vt[e]=!1;document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}vp(!!n)}function Ev(){u.phase!=="join"&&(u.off&&tm(!1),q("lost").style.display="flex",q("lostMsg").textContent="Connection lost\u2026 trying to reconnect ("+(Kl+1)+")",document.exitPointerLock&&document.exitPointerLock(),Kl++<30?setTimeout(em,2500):q("lostMsg").textContent="The teacher closed the game or the connection is gone. Reload the page to join again.")}function Xu(){let n=u.lobby.find(e=>e.id===u.id);n&&(u.job=n.job),q("lobPlayers").innerHTML=u.lobby.map(e=>'<span class="chip'+(e.id===u.id?" me":"")+'">'+bn(e.job).emoji+" "+ot(e.name)+"</span>").join(""),Rt.renderShop(),q("jobGrid").innerHTML=na.map(e=>{let t=u.lobby.find(i=>i.job===e.id&&i.id!==u.id);return'<div class="job'+(e.id===u.job?" sel":"")+(t?" taken":"")+'" data-j="'+e.id+'"><div class="je">'+e.emoji+"</div><b>"+e.name+"</b><small>\u2B50 "+e.abName+'</small><small class="jd">'+e.abDesc+"</small>"+(t?"<em>"+ot(t.name)+"</em>":"")+"</div>"}).join(""),q("jobGrid").querySelectorAll(".job").forEach(e=>e.addEventListener("click",()=>{e.classList.contains("taken")||(u.job=e.dataset.j,wt({t:"pick",job:u.job}),Xu(),Me.click())}))}function Av(n){if(!Rt.onMsg(n))switch(n.t){case"joined":$l=!0,u.id=n.id,q("lost").style.display="none",u.phase==="join"&&(u.phase="lobby",mt("join",!1),mt("lobby",!0),Oh());break;case"reject":q("jmsg").textContent=n.why,Kl=99,u.phase="join";break;case"lobby":u.lobby=n.players,u.phase==="lobby"&&Xu();break;case"start":Zv(n);break;case"s":$v(n);break;case"q":ib(n);break;case"deny":u.waitingQ=!1,He(ot(n.why),n.alarm?4500:2500,"bad"),n.alarm?(Me.alarm(),Nn("#c00",500)):Me.wrong();break;case"digit":u.xcode[n.i]=n.d,u.xn=n.n,He("\u{1F522} <b>Exit code digit "+(n.i+1)+" of "+n.n+": "+n.d+"</b> (saved in your notebook [C])",4500,"clue"),Me.hint();break;case"alarm":u.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F6A8} <b>Exit alarm!</b> A student is at the keypad in the "+ot(n.room)+"!",5e3,"bad"),Me.alarm();break;case"warned":u.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F4E3} <b>"+ot(n.name)+"</b> warns: the killer is in the <b>"+ot(n.room)+"</b>!",5e3,"bad"),Me.hint();break;case"warnok":u.warnLeft=n.left,He("\u{1F4E3} Warning sent! ("+n.left+" left)",2e3,"good");break;case"hint":ob(n);break;case"res":lb(n);break;case"door":ju(n.id,n.open,!0);break;case"clue":u.clues.push(n.text),He("\u{1F50E} <b>NEW CLUE:</b> "+ot(n.text),6e3,"clue"),Me.hint();break;case"dead":Kv(n);break;case"revive":Qv(n);break;case"escaped":eb(n);break;case"flick":u.flick=1.4,kn()>=1&&(u.dark=kn()>=2?.5:0,Me.killerNear());break;case"rage":u.rage=n.n,u.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F608} A wrong answer in the <b>"+ot(n.room)+"</b>! You feel stronger. (Power "+n.n+")",5e3,"bad");break;case"killok":u.kcd=n.cd;break;case"meet":cb(n);break;case"voted":u.meeting&&(u.meeting.voted=n.voted,va());break;case"ready":u.meeting&&(u.meeting.ready=n.ready,va());break;case"tp":u.pos.x=n.x,u.pos.z=n.z,u.pos.y=u.ghost?2:Sa,u.yaw=n.yaw,n.swap&&(Nn("#a040ff",500),Me.chime(),He("\u2728 <b>Magic swap!</b> You changed places!",2200,"good")),n.hatch&&(u.hatchCd=25,Nn("#000",450),Me.door(),He("\u{1F573}\uFE0F You slipped through the secret passage!",2500,"good"));break;case"hz":rb(n);break;case"dspawn":Gv(n);break;case"dprog":Vv(n);break;case"lights":Hv(n);break;case"abok":u.abilCd=n.cd||0,n.charges&&(u.charges=n.charges),n.what==="axe"?(Me.thud(),Nn("#fff",160)):n.what==="shield"?Me.revive():n.what==="lullaby"&&Me.chime();break;case"shield":for(let e of n.ids)if(e===u.id)u.shield=n.dur,He("\u{1F6E1}\uFE0F <b>Shield up!</b> You cannot be caught for "+n.dur+" seconds.",2500,"good");else{let t=u.players.get(e);t&&(t.shield=n.dur)}break;case"slow":u.slowT=n.dur,He("\u{1F3B5} A sleepy lullaby slows you down\u2026",3e3,"bad"),Me.whisper();break;case"note":n.id!==u.id&&Me.chime();break;case"tst":He(ot(n.msg),2500,n.k||"good");break;case"meetend":hb(n);break;case"exitopen":tb(n);break;case"end":nb(n);break;case"off":tm(n.on);break;case"paused":u.paused=n.on,q("pausebox").style.display=n.on?"flex":"none",n.on&&document.exitPointerLock&&document.exitPointerLock();break;case"cfg":u.scare=n.scare,u.forceClassic=n.look==="classic",sa(kn()),lr();break;case"danger":u.danger=n.on;break;case"lamp":cm(n.x,n.z);break;case"gone":{let e=u.players.get(n.id);e&&(e.st=1),n.id===u.id&&(u.alive=!1,u.ghost=!0);break}case"abused":u.charges=n.charges;break;case"tolobby":nm();break;case"caughtnote":li("\u{1F480} "+ot(n.name).toUpperCase()+" WAS CAUGHT!",n.left>0?"\u{1F3C3} "+n.left+(n.left===1?" student is":" students are")+" still running!":"Nobody is left\u2026",3800),Me.bodyFound();break}}function nm(){u.dangerOn=!1,ra(),q("bodyBanner").style.display="none",u.phase="lobby",u.meeting=null,u.qbox=null;for(let n of["hud","qbox","meet","end","role","pausebox","jump","cluebox","menu","breakbox"])mt(n,!1);q("btnBreak").style.display="none",u.onBreak=!1,mt("lobby",!0),Oh(),document.exitPointerLock&&document.exitPointerLock(),q("app").classList.remove("playing"),Xu()}var Cv={w:2.4,f:2,c:2,p:1.2};function Rv(n,e){if(n.s!=="b")return"p";let t=n.y+n.h/2,i=n.y-n.h/2,s=Math.min(n.w,n.d);return t<=.05?"f":i>=e-.05?"c":s<=.8&&(n.h>=2.4||n.h<=.32&&i<.05&&s<=.5)?"w":"p"}function ec(n,e,t){let i=n.attributes.position,s=i.count,r=new Float32Array(s*3),a=new Ye(e);for(let o=0;o<s;o++){let l=t?t(i.getX(o),i.getY(o),i.getZ(o)):1;r[o*3]=a.r*l,r[o*3+1]=a.g*l,r[o*3+2]=a.b*l}n.setAttribute("color",new Bt(r,3))}function Pv(n,e,t){let i;n.s==="b"?i=new Ct(n.w,n.h,n.d):n.s==="k"?i=new Ln(n.w/2,n.h,7):i=new Kt(n.w/2,n.w/2,n.h,8),i.translate(n.x,n.y,n.z);let s=i.attributes.position,r=i.attributes.normal,a=i.attributes.uv,o=Cv[e||"p"];for(let l=0;l<s.count;l++){let c=Math.abs(r.getX(l)),h=Math.abs(r.getY(l)),p=Math.abs(r.getZ(l)),d=s.getX(l),g=s.getY(l),x=s.getZ(l);h>=c&&h>=p?a.setXY(l,d/o,x/o):c>=p?a.setXY(l,x/o,g/o):a.setXY(l,d/o,g/o)}return ec(i,n.c,t),i}function jl(n,e,t){if(!n.length)return null;let i=n.map(r=>Pv(r,e,t)),s=pn(i,!1);return i.forEach(r=>r.dispose()),s}function Iv(n,e,t,i,s){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");a.font=i,a.textAlign="center",a.textBaseline="middle",a.lineWidth=6,a.strokeStyle="rgba(0,0,0,.85)",a.strokeText(n,e/2,t/2),a.fillStyle=s||"#fff",a.fillText(n,e/2,t/2);let o=new An(r);return o.colorSpace=At,o}function Lv(){if(F.renderer)return;let n=u.q;F.renderer=new bl({canvas:q("gl"),antialias:n>=2,powerPreference:"high-performance"}),F.prBase=[.55,.8,Math.min(window.devicePixelRatio||1,1.25)][n],F.pr=F.prBase,F.renderer.setPixelRatio(F.pr),F.renderer.shadowMap.enabled=!0,F.renderer.shadowMap.type=ts,F.renderer.setSize(innerWidth,innerHeight,!1),F.camera=new $t(72,innerWidth/innerHeight,.08,70),F.camera.rotation.order="YXZ",addEventListener("resize",()=>{F.renderer.setSize(innerWidth,innerHeight,!1),F.camera.aspect=innerWidth/innerHeight,F.camera.updateProjectionMatrix()})}function Dv(){let n=u.map,e=n.D,t=F.scene=new Cr;if(t.background=new Ye(e.bg),t.fog=new Ar(e.bg,e.fog),F.camera.clear(),t.add(F.camera),F.look=null,F.staticGroup=null,im(Hu()),F.glowTex=F.glowTex||Hp(),F.pools=F.halos=null,n.lamps.length){let a=[],o=new Float32Array(n.lamps.length*3),l=new Float32Array(n.lamps.length*3);n.lamps.forEach((h,p)=>{let d=new Ni(h.r*2,h.r*2);d.rotateX(-Math.PI/2),d.translate(h.x,.05,h.z),ec(d,h.c),a.push(d);let g=new Ye(h.c);o.set([h.x,h.y,h.z],p*3),l.set([g.r,g.g,g.b],p*3)}),F.pools=new je(pn(a,!1),new St({map:F.glowTex,vertexColors:!0,transparent:!0,opacity:.5,blending:zi,depthWrite:!1})),F.poolBase=n.indoor?.5:.75,t.add(F.pools);let c=new Dt;c.setAttribute("position",new Bt(o,3)),c.setAttribute("color",new Bt(l,3)),F.halos=new Vs(c,new es({map:F.glowTex,size:2.8,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.7,blending:zi,depthWrite:!1})),F.halos.frustumCulled=!1,t.add(F.halos)}F.dustN=110,F.dustP=new Float32Array(F.dustN*3);for(let a=0;a<F.dustN;a++)F.dustP[a*3]=(Math.random()-.5)*16,F.dustP[a*3+1]=Math.random()*3.6,F.dustP[a*3+2]=(Math.random()-.5)*16;let i=new Dt;F.dustAttr=new Bt(F.dustP,3),i.setAttribute("position",F.dustAttr),F.dust=new Vs(i,new es({map:F.glowTex,color:n.indoor?13619151:16770442,size:n.indoor?.12:.16,transparent:!0,opacity:n.indoor?.35:.8,depthWrite:!1})),F.dust.frustumCulled=!1,t.add(F.dust),F.wispTex=F.wispTex||Wp(),F.wisps=[];for(let a=0;a<3;a++){let o=new Qn(new Gn({map:F.wispTex,transparent:!0,opacity:0,depthWrite:!1,blending:zi}));o.scale.set(1.7,3.4,1),o.userData.ph=a*2.1,t.add(o),F.wisps.push(o)}F.gasS=[];for(let a of n.gas||[])for(let o=0;o<4;o++){let l=new Qn(new Gn({map:F.glowTex,color:7012170,transparent:!0,opacity:.32,depthWrite:!1,blending:zi}));l.scale.set(5.2,3.2,1),l.userData={x:a.x,z:a.z,ph:o*1.7,r:a.r*.6,y:.6+o*.35},t.add(l),F.gasS.push(l)}if(F.hemi=new Br(e.hemi[0],e.hemi[1],e.hemi[2]),t.add(F.hemi),F.hemiBase=e.hemi[2]*1.3,!e.indoor){let a=new Hr(7309e3,.55);a.position.set(-20,40,10),t.add(a)}F.flash=new Gr(16773328,60,28,.55,.55,1.5),F.flash.position.set(.15,-.1,0),F.flash.target.position.set(0,0,-6),F.camera.add(F.flash),F.camera.add(F.flash.target),F.flash.shadow.mapSize.set(512,512),F.flash.shadow.camera.near=.3,F.flash.shadow.camera.far=28,F.flash.shadow.bias=-8e-4,F.lantern=new Ws(16769712,7,7,1.6),F.camera.add(F.lantern),F.doors=[],F.doorLight=[];let s=new yn({color:2238513});for(let a of n.doors){let o=a.o==="v"?new Ct(.3,3,3.4):new Ct(3.4,3,.3),l=a.kind==="gate"?new yn({color:10099740,emissive:3343364}):new yn({color:5913122}),c=new je(o,l);c.position.set(a.cx,3/2,a.cz),t.add(c),F.doors[a.id]={mesh:c,open:!1,t:0},F.doorLight[a.id]=new St({color:16719904})}for(let a of n.panels){let o=new je(new Ct(a.o==="v"?.14:.55,.8,a.o==="v"?.55:.14),s);o.position.set(a.x,1.25,a.z),t.add(o);let l=new je(new Ct(.22,.22,.22),F.doorLight[a.door]);l.position.set(a.x,1.45,a.z),t.add(l)}F.markers=new Map;for(let a of u.tasks)a.done||Ov(a.sid);let r=n.exit;F.exitBeam=new je(new Kt(.8,.8,4,12,1,!0),new St({color:4259712,transparent:!0,opacity:.25,depthWrite:!1})),F.exitBeam.position.set((r.x0+r.x1)/2,2,(r.z0+r.z1)/2+3),F.exitBeam.visible=!1,t.add(F.exitBeam),F.bodies=[],F.lamps=[],F.xrayMat=new St({color:6741503,transparent:!0,opacity:.4,depthTest:!1}),F.xrayGeo=new Ht(.28,1.1,2,6),Yu()}var Hu=()=>u.forceClassic||u.smooth||u.q===0||u.autoClassic?"classic":"rich";function Nv(n){n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())})}function kv(n){let e=n.D,t=[],i=[];if(!e.indoor)return{deco:t,glass:i};let s=e.seed*7919>>>0,r=()=>{s=s+1831565813|0;let h=Math.imul(s^s>>>15,1|s);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},a=(h,p,d,g,x,_,f,m)=>h.push({s:"b",x:p,y:d+_/2,z:g,w:x,h:_,d:f,c:m}),o=[12597547,3049153,13937677,2600544,9323693,15105570],l=.23,c=e.bg===198408?5209996:3428474;for(let h of n.rooms){for(let d=0;d<2;d++){let g=Math.floor(r()*4),x=r()<.5?-1:1,_=3.6+r()*3,f=o[Math.floor(r()*o.length)],m=g<2,v=m?h.cx+x*_:g===2?h.x0+l:h.x1-l,E=m?g===0?h.z0+l:h.z1-l:h.cz+x*_,S=m?.85:.03,R=m?.03:.85,C=m?.7:.05,y=m?.05:.7;a(t,v,1.25,E,S,1.15,R,15262415),a(t,v,1.95,E,C,.32,y,f);for(let T=0;T<3;T++)a(t,v,1.7-T*.17,E,m?.6:.045,.045,m?.045:.6,5591112)}let p=[];if(h.c===0&&p.push("W"),h.c===2&&p.push("E"),h.r===0&&p.push("N"),h.kind==="exit"&&p.push("W","E"),h.kind!=="hub")for(let d of p){let g=d==="N",x=d==="N"?h.cx:d==="W"?h.x0+l:h.x1-l,_=d==="N"?h.z0+l:h.cz,f=g?2.1:.1,m=g?.1:2.1,v=g?1.85:.07,E=g?.07:1.85,S=2759956,R=g;a(i,x,1.3,_,v,1.3,E,c),i[i.length-1].f=0,a(t,x,1.15,_,R?2.1:.12,.12,R?.12:2.1,S),a(t,x,2.65,_,R?2.1:.12,.12,R?.12:2.1,S),a(t,R?x-1:x,1.15,R?_:_-1,.12,1.6,.12,S),a(t,R?x+1:x,1.15,R?_:_+1,.12,1.6,.12,S),a(t,x,1.3,_,R?.07:.14,1.3,R?.14:.07,S),a(t,x,1.9,_,R?1.85:.14,.06,R?.14:1.85,S)}}return{deco:t,glass:i}}function im(n){let e=F.scene,t=u.map,i=n==="rich",s=t.H;F.staticGroup&&(e.remove(F.staticGroup),Nv(F.staticGroup));let r=F.staticGroup=new Ot;e.add(r),F.look=n,F.tex=Gp(u.mapId,i);let a={w:[],f:[],c:[],p:[]};for(let d of t.parts)a[Rv(d,s)].push(d);let o=d=>i&&(d==="w"||d==="p")?(g,x)=>(x<.9?.7+.3*(x/.9):1)*(s-x<.8?.84+.16*((s-x)/.8):1):null;for(let d of["w","f","c","p"]){let g=jl(a[d],d,o(d));if(!g)continue;let x=new je(g,new yn({vertexColors:!0,map:F.tex[d]}));x.receiveShadow=i,x.castShadow=i&&(d==="w"||d==="p"),r.add(x)}let l=i?kv(t):{deco:[],glass:[]},c=jl(l.deco,"p");c&&r.add(new je(c,new yn({vertexColors:!0})));let h=jl(t.glow.filter(d=>!d.f).concat(l.glass)),p=jl(t.glow.filter(d=>d.f));if(h&&r.add(new je(h,new St({vertexColors:!0}))),F.flickMat=new St({vertexColors:!0}),p&&r.add(new je(p,F.flickMat)),i&&t.indoor){let d=t.rooms.map(f=>f.name),g=Vp(d),x=d.length,_=[];t.rooms.forEach((f,m)=>{let v=new Ni(3.2,.62),E=v.attributes.uv,S=1-(m+1)/x;for(let R=0;R<E.count;R++)E.setY(R,S+E.getY(R)/x);v.translate(f.cx+5.4,2.8,f.z0+.2+.025),ec(v,16777215),_.push(v)}),r.add(new je(pn(_,!1),new yn({vertexColors:!0,map:g.tex})))}}var sm=new Kt(.35,.35,3.4,10,1,!0),Fv=new St({color:16765770,transparent:!0,opacity:.2,depthWrite:!1}),rm=new Ur(.28),Uv=new St({color:16765770});function Ov(n){if(F.markers.has(n))return;let e=u.map.stations[n],t=new Ot,i=new je(sm,Fv);i.position.y=1.7,t.add(i);let s=new je(rm,Uv);s.position.y=2.3,t.add(s),t.position.set(e.x,0,e.z),F.scene.add(t),F.markers.set(n,{g:t,gem:s})}var Bv=new St({color:4905215,transparent:!0,opacity:.35,depthWrite:!1}),zv=new St({color:12580095});function qu(n){if(am("clue"),!n)return;let e=new Ot,t=new je(sm,Bv);t.position.y=1.7,e.add(t);let i=new je(rm,zv);i.scale.setScalar(1.5),i.position.y=2.3,e.add(i),e.position.set(n.x,0,n.z),F.scene.add(e),F.markers.set("clue",{g:e,gem:i})}function Gv(n){u.det&&(u.det.cur=n.cur,u.det.found=n.n-1,u.det.need=n.need,qu(n.cur),u.phase!=="meeting"&&(li("\u{1F50E} CLUE "+n.n+" of "+n.need+" FOUND!","It is in the <b>"+ot(n.cur.room)+"</b> \u2013 go there and read it!<br><small>Look for the blue light.</small>",6e3),Me.alarm(),Nn("#4ad8ff",250)))}function Vv(n){u.det&&(u.det.cur=null,u.det.found=n.found,u.det.need=n.need,qu(null),n.unlocked?(u.det.unlocked=!0,li("\u{1F5F3}\uFE0F ENOUGH CLUES!","Everybody run to the <b>"+ot(n.room)+"</b> and press the red button to VOTE!",8e3),Me.exitAlarm(),Nn("#ff4040",300)):He("\u{1F50E} <b>"+ot(n.by)+"</b> read the clue ("+n.found+" / "+n.need+"). The next clue comes soon\u2026",3500,"good"))}function Hv(n){u.ghost&&u.escaped||Math.hypot(u.pos.x-n.x,u.pos.z-n.z)>24||(u.blackout=Math.max(u.blackout,n.secs),u.flick=Math.max(u.flick,.6),kn()>=1&&(u.dark=Math.max(u.dark,n.secs)))}function am(n){let e=F.markers.get(n);e&&(F.scene.remove(e.g),F.markers.delete(n))}function Yu(){u.colList=u.map.cols.slice(),u.map.doors.forEach(n=>{u.doors[n.id]||u.colList.push(n.col)})}function Yp(n,e){let t=Xp*Xp,i=u.colList;for(let s=0;s<i.length;s++){let r=i[s],a=n<r.x0?r.x0:n>r.x1?r.x1:n,o=e<r.z0?r.z0:e>r.z1?r.z1:e,l=n-a,c=e-o;if(l*l+c*c<t)return!0}return!1}function ju(n,e,t){if(u.doors[n]===e)return;u.doors[n]=e,Yu();let i=F.doors&&F.doors[n];i&&(i.open=e),F.doorLight&&F.doorLight[n]&&F.doorLight[n].color.setHex(e?3211104:16719904),t&&Me.door()}var Ql=new yn({vertexColors:!0});function oe(n,e,t,i,s,r,a,o,l){a!=null&&e.scale(a,o??a,l??a),e.translate(i,s,r),ec(e,t),n.push(e)}var Bu=new Map;function Wv(n){if(Bu.has(n.id))return Bu.get(n.id);let e=[],t=_=>new Nt(_,12,9),i=(_,f,m)=>new Ct(_,f,m),s=(_,f)=>new Kt(_,_,f,12),r=n.color,a=14922895;oe(e,new Ht(.22,.4,3,10),r,0,1.02,0,1,1,.82),oe(e,t(.21),a,0,1.62,0,1,1.05,1);for(let _ of[-1,1])oe(e,t(.058),16777215,_*.08,1.645,.19,1,1,.6),oe(e,t(.03),1118481,_*.08,1.645,.215),oe(e,i(.1,.02,.02),3811874,_*.08,1.735,.18);oe(e,i(.09,.02,.02),9058874,0,1.54,.2),oe(e,t(.032),13803644,0,1.6,.215);for(let _ of[-1,1])oe(e,t(.05),a,_*.205,1.62,0,.6,1,1);switch(oe(e,new Kt(.07,.08,.14,8),a,0,1.44,0),oe(e,new Nt(.22,12,6,0,Math.PI*2,0,Math.PI/2),2759958,0,1.69,-.045,1,.9,1),n.id){case"chef":oe(e,s(.2,.26),16777215,0,1.88,0),oe(e,t(.25),16777215,0,2.06,0,1,.8,1);break;case"doctor":oe(e,s(.22,.06),16777215,0,1.76,0),oe(e,s(.06,.02),13621468,0,1.8,.2),oe(e,i(.22,.06,.02),16722474,0,1.08,.19),oe(e,i(.06,.22,.02),16722474,0,1.08,.19);break;case"librarian":oe(e,i(.1,.07,.02),2236962,-.075,1.65,.205),oe(e,i(.1,.07,.02),2236962,.075,1.65,.205),oe(e,i(.05,.015,.02),2236962,0,1.65,.205),oe(e,i(.2,.28,.06),8934860,.3,.85,.12);break;case"scientist":oe(e,i(.44,.09,.06),3394798,0,1.76,.17),oe(e,new Ht(.235,.3,3,10),16053492,0,.82,0,1,1,.85);break;case"engineer":oe(e,new Nt(.24,12,8,0,Math.PI*2,0,Math.PI/2),16763904,0,1.68,0),oe(e,i(.5,.04,.34),16763904,0,1.68,.06);break;case"detective":oe(e,s(.34,.04),4862752,0,1.78,0),oe(e,s(.2,.2),4862752,0,1.9,0),oe(e,s(.205,.05),1381653,0,1.83,0);break;case"explorer":oe(e,s(.38,.04),13152368,0,1.78,0),oe(e,s(.2,.18),13152368,0,1.88,0),oe(e,i(.36,.5,.18),3103279,0,1.08,-.27);break;case"artist":oe(e,t(.28),13378099,.05,1.82,0,1,.38,1),oe(e,s(.03,.08),13378099,.05,1.93,0),oe(e,i(.2,.14,.03),14596231,.3,.85,.1);break}let o=[],l=[],c=(_,f,m,v)=>(f&&_.rotateX(f),m&&_.rotateY(m),v&&_.rotateZ(v),_),h=(_,f,m,v,E,S,R)=>oe(_,c(s(f,m),Math.PI/2,0,0),v,E,S,R+m/2),p=(_,f,m)=>oe(e,new Nt(_,12,8,0,Math.PI*2,0,Math.PI/2),f,0,m,0);switch(n.id){case"chef":oe(e,i(.34,.4,.03),16777215,0,.95,.195),oe(e,s(.11,.05),13639712,0,1.38,0),h(o,.014,.3,10119738,0,-.52,.02),oe(o,t(.05),10119738,0,-.52,.36,1,.45,1);break;case"doctor":oe(e,c(new Cn(.14,.014,6,14,Math.PI),0,0,Math.PI),3355443,0,1.32,.15),oe(e,t(.038),13621468,0,1.17,.2),oe(o,i(.03,.2,.15),9067051,.02,-.5,.1),oe(o,i(.02,.17,.12),16777215,.036,-.5,.1);break;case"librarian":oe(e,t(.045),13378099,-.055,1.37,.17,1.3,.8,.6),oe(e,t(.045),13378099,.055,1.37,.17,1.3,.8,.6),oe(e,t(.025),10031394,0,1.37,.18),oe(o,i(.04,.2,.15),7027242,0,-.52,.1),oe(o,i(.035,.18,.13),16050896,.008,-.52,.1);break;case"scientist":oe(o,t(.06),5627272,0,-.52,.1),oe(o,s(.022,.09),13625599,0,-.44,.1),oe(e,i(.05,.12,.02),2787914,.12,1,.2);break;case"engineer":oe(e,s(.25,.07),5913118,0,.72,0,1,1,.86),oe(e,i(.08,.1,.06),9071162,.2,.7,.1),h(o,.018,.34,11184810,0,-.52,.02),oe(o,new Cn(.045,.018,6,10,Math.PI*1.6),11184810,0,-.52,.39);break;case"detective":oe(e,i(.05,.2,.02),9050650,0,1.2,.185),h(o,.012,.18,4862752,0,-.52,.02),oe(o,new Cn(.075,.012,6,14),13938487,0,-.52,.28),oe(o,c(s(.07,.006),Math.PI/2,0,0),12577023,0,-.52,.28);break;case"explorer":oe(e,c(s(.035,.12),Math.PI/2,0,0),2236962,-.05,1.2,.2),oe(e,c(s(.035,.12),Math.PI/2,0,0),2236962,.05,1.2,.2),oe(o,s(.035,.24),15259816,0,-.52,.08),oe(o,s(.037,.03),13382451,0,-.42,.08);break;case"artist":oe(e,t(.035),4040191,-.1,1.1,.185,1,1,.4),oe(e,t(.03),16765770,.08,.95,.19,1,1,.4),oe(e,t(.03),4508774,-.04,.82,.19,1,1,.4),h(o,.012,.3,9067051,0,-.52,.02),oe(o,t(.03),16724821,0,-.52,.34,1,1,1.6);break;case"dog":p(.22,3112250,1.68),oe(e,i(.3,.03,.2),3112250,0,1.7,.2),oe(e,s(.235,.12),16747039,0,1.12,0,1,1,.84),oe(e,i(.02,.14,.01),2236962,0,1.3,.19),oe(e,c(s(.025,.06),0,0,Math.PI/2),16765770,0,1.22,.2),oe(o,t(.05),14152250,0,-.56,.08);break;case"magician":oe(e,s(.2,.3),1380380,0,1.9,0),oe(e,s(.31,.03),1380380,0,1.76,0),oe(e,s(.205,.05),9059032,0,1.81,0),oe(e,t(.03),16769882,0,1.9,.2,1,1,.4),oe(e,i(.54,.82,.04),5974696,0,1,-.2),oe(e,i(.5,.78,.02),2757712,0,1,-.17),oe(e,t(.04),13378099,-.05,1.37,.17,1.3,.8,.6),oe(e,t(.04),13378099,.05,1.37,.17,1.3,.8,.6),h(o,.012,.36,1118481,0,-.52,.02),h(o,.014,.05,16777215,0,-.52,.38),oe(o,t(.028),16773754,0,-.52,.45);break;case"firefighter":p(.25,13378082,1.68),oe(e,i(.5,.04,.14),13378082,0,1.69,-.2),oe(e,i(.14,.1,.02),15777840,0,1.8,.24),oe(e,s(.235,.05),16770138,0,.9,0,1,1,.84),oe(e,s(.235,.05),16770138,0,1.08,0,1,1,.84),oe(e,s(.075,.36),9082014,0,1.05,-.27),oe(o,s(.016,.42),8014370,0,-.5,.05),oe(o,i(.03,.1,.16),11581632,0,-.3,.1);break;case"guard":p(.22,2052003,1.68),oe(e,i(.3,.03,.2),1389422,0,1.7,.2),oe(e,t(.03),15777840,0,1.78,.2,1,1,.4),oe(e,t(.04),15777840,.1,1.18,.2,1,1,.4),oe(e,s(.235,.05),1381653,0,.72,0,1,1,.84),oe(e,i(.12,.03,.12),15777840,-.24,1.3,0),oe(e,i(.12,.03,.12),15777840,.24,1.3,0),oe(l,i(.04,.4,.3),2052003,-.07,-.35,.12),oe(l,i(.05,.12,.12),15777840,-.09,-.35,.12);break;case"musician":oe(e,new Cn(.235,.022,6,14,Math.PI),2236962,0,1.62,0),oe(e,c(s(.075,.07),0,0,Math.PI/2),14692474,-.235,1.62,0),oe(e,c(s(.075,.07),0,0,Math.PI/2),14692474,.235,1.62,0),oe(e,t(.17),11887901,0,.92,-.27,1,1.15,.3),oe(e,t(.12),11887901,0,1.2,-.27,1,1,.3),oe(e,i(.045,.45,.03),3810324,0,1.6,-.27),oe(e,i(.07,.1,.03),3810324,0,1.88,-.27),oe(e,c(s(.045,.01),Math.PI/2,0,0),1710618,0,1,-.29);break;case"radio":oe(e,new Cn(.235,.015,6,14,Math.PI),2236962,0,1.62,0),oe(e,c(s(.07,.06),0,0,Math.PI/2),2236962,-.235,1.62,0),oe(e,i(.14,.015,.015),2236962,-.15,1.54,.2),oe(e,t(.022),16724016,-.08,1.54,.2),oe(e,i(.3,.38,.14),5925690,0,1.05,-.25),oe(e,s(.01,.75),10066329,.1,1.6,-.28),oe(e,t(.03),16724016,.1,1.98,-.28),oe(e,s(.008,.5),10066329,-.1,1.5,-.28),oe(o,i(.05,.14,.03),2236962,0,-.56,.06),oe(o,s(.008,.1),7829367,.015,-.46,.06);break}let d=[];oe(d,new Ht(.09,.4,3,6),2830138,0,-.3,0),oe(d,i(.17,.08,.28),1381653,0,-.6,.04);let g=_=>{let f=[];return oe(f,new Ht(.075,.36,3,6),r,0,-.25,0),oe(f,t(.07),a,0,-.52,0),pn(f.concat(_),!1)},x={body:pn(e,!1),leg:pn(d,!1),arm:g([]),armR:o.length?g(o):null,armL:l.length?g(l):null};return x.armR=x.armR||x.arm,x.armL=x.armL||x.arm,Bu.set(n.id,x),x}function Zu(n,e){let t=Wv(bn(n)),i=new Ot;i.add(new je(t.body,Ql));let s=(r,a,o)=>{let l=new je(r,Ql);return l.position.set(a,o,0),i.add(l),l};return i.children.forEach(r=>{r.castShadow=!0}),i.userData={legL:s(t.leg,-.12,.78),legR:s(t.leg,.12,.78),armL:s(t.armL,-.32,1.3),armR:s(t.armR,.32,1.3)},Rt.wearHat(i,n,e),i}var ya={};function Xv(n){if(ya[n])return ya[n];let e=[],t=[],i=[],s=l=>new Nt(l,10,8),r=(l,c,h)=>new Ct(l,c,h),a=(l,c)=>new Kt(l,l,c,8),o=l=>(l.rotateX(Math.PI/2),l);if(n==="dog"){oe(e,o(new Ht(.1,.3,3,8)),13208139,0,.32,0),oe(e,s(.105),13208139,0,.43,.3),oe(e,r(.08,.06,.1),15255968,0,.39,.4),oe(e,s(.022),1118481,0,.41,.455);for(let c of[-1,1]){let h=r(.05,.12,.04);h.rotateZ(c*.3),oe(e,h,8014370,c*.1,.43,.27),oe(e,s(.016),1118481,c*.05,.46,.375)}oe(e,a(.108,.035),13639712,0,.37,.2),oe(e,s(.02),15777840,0,.33,.3);for(let c of[-1,1])for(let h of[-1,1])oe(e,a(.032,.2),12089918,c*.065,.1,h*.15);let l=new Ht(.02,.16,2,6);l.rotateX(-.8),oe(t,l,12089918,0,.07,-.072),ya[n]={body:pn(e,!1),tail:pn(t,!1),eyes:null,tailAt:[0,.38,-.25]}}else{oe(e,o(new Ht(.07,.22,3,8)),1842210,0,.24,0),oe(e,s(.075),1842210,0,.33,.2);for(let h of[-1,1])oe(e,new Ln(.03,.07,4),1842210,h*.05,.4,.19),oe(i,s(.015),10354506,h*.03,.34,.268);oe(e,a(.078,.025),9059032,0,.28,.14);for(let h of[-1,1])for(let p of[-1,1])oe(e,a(.022,.14),1842210,h*.045,.07,p*.1);let l=new Ht(.016,.18,2,6);l.rotateX(-.5),oe(t,l,1842210,0,.08,-.045);let c=new Ht(.016,.14,2,6);oe(t,c,1842210,0,.26,-.16),ya[n]={body:pn(e,!1),tail:pn(t,!1),eyes:pn(i,!1),tailAt:[0,.2,-.2]}}return ya[n]}var qv=new St({vertexColors:!0});function Ju(n){let e=Xv(n),t=new Ot;t.add(new je(e.body,Ql));let i=new je(e.tail,Ql);return i.position.set(e.tailAt[0],e.tailAt[1],e.tailAt[2]),t.add(i),e.eyes&&t.add(new je(e.eyes,qv)),t.visible=!1,F.scene.add(t),{g:t,tail:i,kind:n,init:!1,x:0,z:0,yaw:0,tr:[],ph:Math.random()*6}}function jp(n,e,t,i,s,r,a,o){if(n.g.visible=i,!i){n.init=!1;return}let l,c;if(a)l=e+Math.cos(o)*1-Math.sin(o)*.15,c=t-Math.sin(o)*1-Math.cos(o)*.15;else{let _=n.tr,f=_[_.length-1];(!f||Math.hypot(e-f.x,t-f.z)>.35)&&(_.push({x:e,z:t}),_.length>4&&_.shift()),l=_[0].x,c=_[0].z}(!n.init||Math.hypot(n.x-e,n.z-t)>7)&&(n.x=l,n.z=c,n.init=!0,n.tr=[{x:e,z:t}]);let h=Math.min(1,s*6),p=l-n.x,d=c-n.z,g=Math.hypot(p,d);n.x+=p*h,n.z+=d*h;let x=g>.25;if(x){let _=Math.atan2(p,d)-n.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),n.yaw+=_*Math.min(1,s*9)}n.g.position.set(n.x,x?Math.abs(Math.sin(r*14+n.ph))*.04:0,n.z),n.g.rotation.y=n.yaw,n.tail.rotation.y=Math.sin(r*(x?18:7)+n.ph)*.55}function om(){let n=new Ot,e=new St({color:10475263,transparent:!0,opacity:.45,depthWrite:!1}),t=new je(new Ht(.26,1,2,8),e);t.position.y=1,n.add(t);let i=new je(new Nt(.22,8,8),e);return i.position.y=1.75,n.add(i),n}function Yv(n){let e=Zu(n.job,n.hat),t=om(),i=new je(F.xrayGeo,F.xrayMat);i.position.y=1,i.renderOrder=999,i.visible=!1,e.add(i);let s=new Qn(new Gn({map:Iv(n.name,256,64,"bold 34px sans-serif"),transparent:!0}));s.scale.set(1.6,.4,1),s.position.y=n.hat?2.62:2.35,e.add(s);let r=s.clone();t.add(r),r.position.y=2.3,F.scene.add(e),F.scene.add(t),e.visible=!1,t.visible=!1,F.shieldGeo=F.shieldGeo||new Nt(1.1,14,10),F.shieldMat=F.shieldMat||new St({color:4892927,transparent:!0,opacity:.3,depthWrite:!1,side:Dn});let a=new je(F.shieldGeo,F.shieldMat);a.position.y=1,a.visible=!1,e.add(a),n.sh=a,n.shield=0,(n.job==="dog"||n.job==="magician")&&(n.pet=Ju(n.job==="dog"?"dog":"cat")),n.tag=s,n.av=e,n.gh=t,n.xr=i,n.cx=n.tx=0,n.cz=n.tz=0,n.cy=n.ty=0,n.cyaw=n.tyaw=0,n.new=!0,n.moving=0,n.stepT=0}function lm(n,e,t){let i=u.players.get(n),s=Zu(i?i.job:"chef",i&&i.hat);s.rotation.order="YXZ",s.rotation.x=-Math.PI/2,s.rotation.y=Math.random()*6,s.position.set(e,.25,t);let r=new je(new Fr(.9,14),new St({color:6948872}));return r.rotation.x=-Math.PI/2,r.position.set(e,.03,t),F.scene.add(s),F.scene.add(r),{id:n,x:e,z:t,a:s,pool:r}}function jv(){for(let n of F.bodies)F.scene.remove(n.a),F.scene.remove(n.pool);F.bodies=[],u.bodies=[]}function cm(n,e){let t=new je(new Nt(.22,10,8),new St({color:16771488}));t.position.set(n,.3,e),F.scene.add(t);let i=null;if(u.q>=1&&(i=new Ws(16771504,22,14,1.4),i.position.set(n,1.2,e),F.scene.add(i)),F.lamps.push({m:t,light:i,t:40}),F.lamps.length>4){let s=F.lamps.shift();F.scene.remove(s.m),s.light&&F.scene.remove(s.light)}}function Zv(n){Lv(),u.mode=n.mode||"classic",u.aliveN=0,u.escN=0,u.mapId=n.map,u.map=fp(n.map,{lockAll:u.mode==="survival"}),u.role=n.role,u.id=n.id,u.tasks=n.tasks,u.doors=n.doors.split("").map(e=>e==="1"),u.prog=n.prog,u.clues=n.clues.slice(),u.exitOpen=n.exitOpen,u.hatchCd=u.blackout=u.mirror=0,u.inGas=!1,u.hatchSeen=new Set,u.xcode=(n.xcode||[]).slice(),u.xn=n.xn||0,u.warnLeft=n.warnLeft==null?3:n.warnLeft,u.warnCd=0,u.charges=n.charges,u.alive=n.alive,u.escaped=n.escaped,u.ghost=!n.alive||n.escaped,u.rage=n.rage,u.paused=n.paused,u.scare=n.scare,u.forceClassic=n.look==="classic",u.cdTotal=n.cd,u.kcd=0,u.xray=u.sprint=u.abilCd=0,u.danger=!1,u.pings=[],u.qbox=null,u.meeting=null,u.emergLeft=1,u.waitingQ=!1,u.appT=50+Math.random()*40,u.tl=n.tl,u.w2=n.tl!=null&&n.tl<=120,u.w30=n.tl!=null&&n.tl<=30,u.onBreak=!1,mt("breakbox",!1),q("btnBreak").style.display="block",sa(kn()),Dv(),lr(),Rt.start(n),u.det=n.det||null,u.det&&u.det.cur&&qu(u.det.cur),q("fps").style.display=u.showFps?"block":"none",q("chkFps").checked=u.showFps,u.players=new Map(n.players.map(e=>[e.id,Object.assign({},e,{st:0})]));for(let[e,t]of n.status)u.players.has(e)&&(u.players.get(e).st=t);for(let e of u.players.values())e.id!==u.id&&Yv(e);F.myPet=u.job==="dog"||u.job==="magician"?Ju(u.job==="dog"?"dog":"cat"):null,u.sniff=u.scan=u.slowT=u.shield=0,u.doors.forEach((e,t)=>{F.doors[t]&&(F.doors[t].open=e,F.doors[t].t=e?1:0,F.doors[t].mesh.visible=!e,e&&F.doorLight[t].color.setHex(3211104))}),Yu();for(let e of n.bodies)F.bodies.push(lm(e.id,e.x,e.z));(n.exitOpen||u.mode==="survival")&&(F.exitBeam.visible=!0),u.pos={x:n.spawn.x,y:u.ghost?2:Sa,z:n.spawn.z},u.yaw=n.spawn.yaw,u.pitch=0,u.phase=n.phase==="meeting"?"meeting":"play";for(let e of["join","lobby","end","lost","qbox"])mt(e,!1);mt("hud",!0),q("app").classList.add("playing"),q("pausebox").style.display=n.paused?"flex":"none",q("hudRole").textContent=bn(u.job).emoji+" "+bn(u.job).name,q("hudRole").className="crew",q("hudMap").textContent=u.map.emoji+" "+u.map.name+(u.mode==="survival"?" \xB7 SURVIVAL":u.mode==="detective"?" \xB7 DETECTIVE":""),q("killbtn").style.display="none",Fh(u.mapId),n.resume?He("Reconnected!",2500):Jv(),n.brk&&tc(!0),_m()}function Jv(){let n=u.role==="killer";q("roleBig").textContent=n?"YOU ARE THE KILLER":"YOU ARE CREW",q("roleBig").className=n?"k":"c",q("roleSub").innerHTML=n?u.mode==="detective"?"DETECTIVE MODE! Nobody knows it is you. Catch the crew before they find the clues and vote you out!<br>You cannot read clues, but you can join the vote. Press <b>F</b> or <b>click</b> next to a student to catch them.":u.mode==="survival"?"SURVIVAL MODE! Nobody knows it is you. Catch EVERYONE before they escape!<br>The doors are locked until the crew open them. Press <b>F</b> or <b>click</b> next to a student to catch them.":"Nobody knows it is you. Catch the crew one by one, but don't get caught!<br>You still get questions to look busy. Press <b>F</b> or <b>click</b> next to a student to catch them.":u.mode==="detective"?"DETECTIVE MODE! One of your friends is the killer!<br>Clues appear in the rooms. Run to each clue, answer the question to read it, then go to the red button in the main room and VOTE out the killer. Choose carefully \u2013 a wrong vote lets the killer win!":u.mode==="survival"?"SURVIVAL MODE! One of your friends is the killer, but you will not know who!<br>Every door is locked: answer questions to open them. Finish your tasks, open the exit and RUN. If you are caught you become a ghost.<br>Survive!":"One of your friends is the killer! Do your tasks (answer questions) to open the exit, find clues, and vote out the killer.<br>Stay together and watch out!",mt("role",!0),q("roleTapBox").style.display="flex",q("roleShow").style.display="none",u.frozenUntil=performance.now()+3e4,clearTimeout(u.roleT),u.roleT=setTimeout(hm,15e3)}function hm(){q("roleShow").style.display!=="block"&&(clearTimeout(u.roleT),q("roleTapBox").style.display="none",q("roleShow").style.display="block",Me.gong(),setTimeout(()=>{mt("role",!1),u.frozenUntil=performance.now(),u.phase==="play"&&(q("lockhint").style.display="flex"),u.map&&u.map.story&&li("\u{1F4CD} "+ot(u.map.name),ot(u.map.story),7e3)},3500))}q("btnRoleTap").addEventListener("click",hm);function $v(n){if(u.map){Rt.onSnap(n);for(let[e,t,i,s,r,a]of n.p){let o=u.players.get(e);o&&(o.st=a,e!==u.id&&(o.tx=t,o.ty=i,o.tz=s,o.tyaw=r,o.new&&o.av&&(o.cx=t,o.cy=i,o.cz=s,o.cyaw=r,o.new=!1)))}u.prog[0]=n.pr,n.al!=null&&(u.aliveN=n.al,u.escN=n.es),n.tl!=null&&(u.tl=n.tl,n.tl>130&&(u.w2=!1),n.tl>40&&(u.w30=!1),n.tl<=120&&!u.w2&&(u.w2=!0,He("\u23F0 <b>2 minutes left!</b> Finish the tasks and escape!",5e3,"bad"),Me.warn()),n.tl<=30&&!u.w30&&(u.w30=!0,He("\u23F0 <b>30 seconds left!</b>",5e3,"bad"),Me.warn())),n.d.split("").forEach((e,t)=>ju(t,e==="1",!0)),n.kc!=null&&(u.kcd=n.kc),n.rg!=null&&(u.rage=n.rg)}}function Kv(n){let e=u.players.get(n.id);e&&(e.st=1),F.bodies.push(lm(n.id,n.x,n.z)),u.bodies.push({id:n.id,x:n.x,z:n.z});let t=Math.hypot(u.pos.x-n.x,u.pos.z-n.z);n.you?(u.alive=!1,u.ghost=!0,u.jump=1.7,u.qbox=null,mt("qbox",!1),mt("kpbox",!1),Me.scream(1),Me.sting(),Nn("#a00",500),kn()>=2?db():(q("jump").style.display="flex",fb()),q("jump").style.display="flex",setTimeout(()=>{q("jump").style.display="none",He("\u{1F480} <b>You were caught!</b> You are a ghost now. You can fly around. Press <b>G</b> to earn ghost energy, then help your friends or haunt the killer!",8e3,"bad")},1800),document.exitPointerLock&&document.exitPointerLock()):t<45&&(Me.scream(Math.max(.2,1-t/45)),kn()>=2&&t<18&&Nn("#800",300),He("\u{1F631} Someone screamed!",3e3,"bad"))}function Qv(n){let e=u.players.get(n.id);e&&(e.st=0);let t=F.bodies.findIndex(i=>i.id===n.id);t>=0&&(F.scene.remove(F.bodies[t].a),F.scene.remove(F.bodies[t].pool),F.bodies.splice(t,1)),u.bodies=u.bodies.filter(i=>i.id!==n.id),Me.revive(),n.id===u.id?(u.alive=!0,u.ghost=!1,u.pos.x=n.x,u.pos.z=n.z,u.pos.y=Sa,He("\u{1F49A} You were revived by the Doctor!",5e3,"good")):He("\u{1F49A} "+ot(e?e.name:"Someone")+" was revived!",3500,"good")}function eb(n){let e=u.players.get(n.id);e&&(e.st=2),n.id===u.id?(u.escaped=!0,u.ghost=!0,He(u.mode==="survival"?"\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. Now you are a HELPER \u2013 press <b>V</b> to warn the others, or <b>G</b> to earn ghost energy!":"\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. You can watch the others.",9e3,"good"),Me.escape()):He("\u{1F3C3} "+ot(e?e.name:"Someone")+" escaped!",3500,"good")}function tb(){u.exitOpen=!0,F.exitBeam&&(F.exitBeam.visible=!0);let n=u.map.doors.findIndex(e=>e.kind==="gate");n>=0&&ju(n,!0,!0),Me.exitAlarm(),Tp(),He("\u{1F6AA} <b>ALL TASKS DONE!</b> The EXIT is open. RUN to the green light!",9e3,"good"),u.flick=2}function nb(n){u.phase="ended",u.dangerOn=!1,ra(),q("bodyBanner").style.display="none",document.exitPointerLock&&document.exitPointerLock();for(let s of["hud","qbox","meet","pausebox","jump","cluebox","menu","role","lockhint","breakbox"])mt(s,!1);q("btnBreak").style.display="none",u.onBreak=!1,q("lockhint").style.display="none",document.exitPointerLock&&document.exitPointerLock();let e=n.winner==="crew",t=u.role==="killer",i=e!==t;q("endTitle").textContent=e?"\u{1F389} THE CREW WINS!":"\u{1F52A} THE KILLER WINS!",q("endTitle").className=e?"c":"k",q("endSub").innerHTML=(n.reason==="time"?"\u23F0 <b>Time is up!</b><br>":n.reason==="wrongvote"?"\u{1F631} <b>The class voted out an innocent friend!</b><br>":n.mode==="detective"&&e?"\u{1F575}\uFE0F <b>The detectives found the killer!</b><br>":"")+"The killer was <b>"+bn(n.killer.job).emoji+" "+ot(n.killer.name)+"</b>.<br>"+(i?"You won! \u{1F3C6}":"Better luck next time!")+'<br><span style="color:#ffc83a">\u{1FA99} You earned <b>'+Rt.F.earned+"</b> coins \u2013 spend them in the lobby shop!</span>"+(n.mode==="survival"?'<br><span style="color:#ffd34a">\u{1F3C3} Escape Champion: <b>'+ot(n.champ||"\u2014")+"</b> &nbsp;\xB7&nbsp; \u2B50 Top Scorer: <b>"+ot(n.top||"\u2014")+"</b></span>":""),q("endTable").innerHTML="<tr><th>Name</th><th>Job</th><th>Tasks</th><th>\u2713</th><th>\u2717</th><th>Result</th>"+(n.mode==="survival"?"<th>\u2B50 Points</th>":"")+"</tr>"+(n.mode==="survival"?n.stats.slice().sort((s,r)=>r.score-s.score):n.stats).map(s=>'<tr class="'+(s.role==="killer"?"kr":"")+'"><td>'+ot(s.name)+(s.role==="killer"?" \u{1F52A}":"")+"</td><td>"+bn(s.job).emoji+"</td><td>"+s.done+"/"+s.total+"</td><td>"+s.correct+"</td><td>"+s.wrong+"</td><td>"+(n.mode==="survival"&&s.order&&s.order<=3?["\u{1F947}","\u{1F948}","\u{1F949}"][s.order-1]+" ":"")+s.status+"</td>"+(n.mode==="survival"?"<td><b>"+s.score+"</b></td>":"")+"</tr>").join(""),mt("end",!0),(i?Me.win:Me.lose)()}function ib(n){if(u.waitingQ=!1,u.phase!=="play")return;u.qbox={qid:n.qid,kind:n.kind,id:n.id,locked:!1,hint:n.hint,hinted:!1,n:n.opts.length},mt("kpbox",!1),q("qTitle").textContent=n.kind==="boss"?"\u{1F6AA} EXIT QUESTION \u2013 answer to open the door!":n.kind==="lock"?"\u{1F512} Unlock the door":n.kind==="clue"?"\u{1F50E} Read the clue \u2013 answer to reveal it!":n.kind==="ghost"?"\u{1F47B} Ghost question \u2013 answer to earn ghost energy!":"\u{1F4DD} Task: "+$u(n.id),q("qText").textContent=n.text;let e=["#e84b4b","#3b82f6","#2fb36b","#e0a81c"];q("qOpts").innerHTML=n.opts.map((i,s)=>'<button class="opt" data-i="'+s+'" style="--c:'+e[s%4]+'"><span class="ol">'+"ABCD"[s]+"</span> "+ot(i)+"</button>").join(""),q("qOpts").querySelectorAll(".opt").forEach(i=>i.addEventListener("click",()=>Ku(+i.dataset.i)));let t=q("qHint");t.style.display=n.hint>0&&n.opts.length>=3?"inline-block":"none",t.textContent="\u{1F4A1} "+(bn(u.job).ab==="hint"?bn(u.job).abName:"Hint: remove 2 wrong answers")+" ("+n.hint+")",q("qMsg").textContent="",q("qMsg").className="",mt("qbox",!0),document.exitPointerLock&&document.exitPointerLock(),q("lockhint").style.display="none"}function sb(){let n=u.tasks.filter(e=>e.done).length;if(n<u.tasks.length){He("\u{1F6AA} Finish ALL your tasks first ("+n+"/"+u.tasks.length+").",2500,"bad");return}u.qbox={kp:!0,locked:!1,n:0},q("kpCode").textContent=u.xcode.join(" "),q("kpIn").value="",q("kpIn").maxLength=u.xn||10,q("kpIn").placeholder=Array(u.xn||4).fill("\u2022").join(" "),mt("kpbox",!0),document.exitPointerLock&&document.exitPointerLock(),q("lockhint").style.display="none",setTimeout(()=>q("kpIn").focus(),50)}function um(){let n=q("kpIn").value.replace(/\D/g,"");n&&(wt({t:"code",c:n}),q("kpIn").value="",Me.click())}q("kpOk").addEventListener("click",um);q("kpIn").addEventListener("keydown",n=>{n.key==="Enter"?um():n.key==="Escape"&&or()});q("kpClose").addEventListener("click",or);document.querySelectorAll("#kpPad button").forEach(n=>n.addEventListener("click",()=>{let e=q("kpIn"),t=n.dataset.k;t==="C"?e.value="":e.value.length<e.maxLength&&(e.value+=t),e.focus(),Me.click()}));function dm(){if(!(!u.escaped||u.mode!=="survival"||u.phase!=="play")){if(u.warnLeft<=0){He("No warnings left.",1500);return}if(u.warnCd>0){He("\u23F3 Wait "+Math.ceil(u.warnCd)+"s\u2026",1200);return}u.warnCd=15,wt({t:"warn"})}}q("btnWarn").addEventListener("click",dm);function rb(n){if(Rt.onHazard(n))return;let e=kn();n.k==="blackout"?(u.blackout=n.secs,u.flick=1,He("\u{1F526} <b>BLACKOUT!</b> The lights died \u2013 use your flashlight!",4500,"bad"),Me.creak()):n.k==="mirror"?(u.mirror=n.secs,He("\u{1F921} <b>FUNHOUSE MIRRORS!</b> Your map is flipped for "+n.secs+" seconds.",4500,"bad"),Me.whisper()):n.k==="axe"?(He("\u{1FA93} <b>CRASH!</b> A door was chopped open!",3500,"good"),Me.thud()):n.k==="storm"?Mp():n.k==="slam"&&(u.flick=.7,He("\u{1F6AA} <b>SLAM!</b> A door locked itself again!",4e3,"bad"),Me.thud())}function ab(){let n=u.map&&u.map.gas;if(!n||!n.length)return!1;for(let e of n)if(Math.hypot(u.pos.x-e.x,u.pos.z-e.z)<e.r)return!0;return!1}function $u(n){let e=u.map.stations[n];return u.map.rooms[e.room].name+" \u2013 "+e.name}function Ku(n){let e=u.qbox;!e||e.locked||(e.locked=!0,wt({t:"ans",qid:e.qid,i:n}),Me.click(),q("qOpts").querySelectorAll(".opt").forEach(t=>{t.disabled=!0,+t.dataset.i===n&&t.classList.add("pick")}))}q("qHint").addEventListener("click",()=>{let n=u.qbox;n&&!n.hinted&&!n.locked&&wt({t:"hint",qid:n.qid})});q("qClose").addEventListener("click",or);function or(){u.qbox&&!u.qbox.locked&&wt({t:"cancelq"}),u.qbox=null,mt("qbox",!1),mt("kpbox",!1),mt("mgbox",!1),u.phase==="play"&&(q("lockhint").style.display="flex")}function ob(n){let e=u.qbox;if(!(!e||e.qid!==n.qid)){e.hinted=!0,q("qHint").style.display="none",u.charges.hint=n.left;for(let t of n.remove){let i=q("qOpts").querySelector('[data-i="'+t+'"]');i&&(i.disabled=!0,i.classList.add("gone"))}Me.hint()}}function lb(n){let e=u.qbox;if(!e||e.qid!==n.qid)return;let t=q("qMsg");if(n.ok){if(t.textContent=e.kind==="boss"?"\u2705 Correct! The exit door opens \u2013 RUN!":e.kind==="lock"?"\u2705 Correct! The door unlocks!":e.kind==="clue"?"\u2705 Correct! The clue is revealed \u2013 check your clue list [C]!":e.kind==="ghost"?"\u2705 Correct! +1 ghost energy!":"\u2705 Correct! Task complete!",t.className="good",Me.correct(),q("qOpts").querySelectorAll(".opt").forEach(i=>{i.classList.contains("pick")&&i.classList.add("right")}),e.kind==="task"){let i=u.tasks.find(s=>s.sid===e.id);i&&(i.done=!0,am(e.id))}setTimeout(()=>{u.qbox===e&&(u.qbox=null,mt("qbox",!1),u.phase==="play"&&(q("lockhint").style.display="flex"))},1100)}else{Me.wrong(),Nn("#c00",300);let i=n.right!=null?q("qOpts").querySelector('[data-i="'+n.right+'"]'):null;i&&i.classList.add("right"),q("qOpts").querySelectorAll(".opt").forEach(s=>{s.classList.contains("pick")&&s.classList.add("wrong")}),t.className="bad",u.role==="killer"||u.ghost?t.textContent="\u274C Not quite. The right answer is shown in green.":e.kind==="boss"?t.textContent="\u274C Wrong! Enter your code again at the exit door.":t.textContent=n.saved?"\u274C Wrong! But your Second Chance protected the team ("+n.left+" left).":"\u274C Wrong! The killer heard you and grew stronger\u2026 Try again!",setTimeout(()=>{u.qbox===e&&(u.qbox=null,mt("qbox",!1),u.phase==="play"&&(q("lockhint").style.display="flex"))},2600)}}function li(n,e,t){let i=q("bodyBanner");q("bbT").innerHTML=n,q("bbS").innerHTML=e,i.style.display="block",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),clearTimeout(li.t),li.t=setTimeout(()=>{i.style.display="none"},t||3800)}function cb(n){if(n.stage==="discuss"){u.phase="meeting",u.qbox=null,mt("qbox",!1),q("lockhint").style.display="none",document.exitPointerLock&&document.exitPointerLock(),u.meeting={stage:"discuss",by:n.by,why:n.why,victim:n.victim,end:performance.now()+n.secs*1e3,cand:n.cand,voted:[],my:void 0,ready:n.ready||[],myReady:!1},Nn("#fff",300),Bh(!0);let e=t=>{let i=[...u.players.values()].find(s=>s.name===t);return(i?bn(i.job).emoji+" ":"")+"<b>"+ot(t)+"</b>"};n.why==="body"?(li("\u{1F480} BODY FOUND!",e(n.by)+" found "+e(n.victim)+"'s body!<br><small>"+e(n.victim)+" was caught by the killer.</small>",4500),Me.bodyFound()):n.why==="vote"?(li("\u{1F5F3}\uFE0F TIME TO VOTE!","Called by "+e(n.by)+"<br><small>Talk it over, then vote. A wrong vote lets the killer win!</small>",4500),Me.alarm()):(li("\u{1F6A8} EMERGENCY MEETING","Called by "+e(n.by),3200),Me.alarm())}else u.meeting&&(u.meeting.stage=n.stage,u.meeting.end=performance.now()+n.secs*1e3,u.meeting.cand=n.cand,u.meeting.voted=n.voted,n.stage==="result"&&(u.meeting.res=n,n.ejected&&Me.gong()));mt("meet",!0),va()}function va(){let n=u.meeting;if(!n)return;let e=q("meetTitle"),t=n.stage==="vote"&&n.cand.includes(u.id)&&n.my===void 0;e.innerHTML=n.why==="body"?"\u{1F480} <b>"+ot(n.by)+"</b> found <b>"+ot(n.victim)+"</b>'s body!":n.why==="vote"?"\u{1F5F3}\uFE0F <b>"+ot(n.by)+"</b> called the FINAL VOTE!":"\u{1F6A8} <b>"+ot(n.by)+"</b> called an emergency meeting!",q("meetStage").textContent=n.stage==="discuss"?"DISCUSS \u2013 talk to each other! Who is the killer?":n.stage==="vote"?"VOTE \u2013 who do you think is the killer?":"RESULT";let i=n.res;q("meetGrid").innerHTML=[...u.players.values()].map(o=>{let l=o.st===1||n.stage!=="result"&&!n.cand.includes(o.id),c=n.voted.includes(o.id),h=i?(i.tally.find(p=>p[0]===o.id)||[0,0])[1]:0;return'<div class="vc'+(l?" dead":"")+(n.my===o.id?" sel":"")+(t&&!l?" can":"")+'" data-id="'+o.id+'"><div class="ve">'+bn(o.job).emoji+"</div><b>"+ot(o.name)+(o.id===u.id?" (you)":"")+"</b>"+(l?"<small>\u274C out</small>":"")+(c&&n.stage==="vote"?'<span class="vt">\u2714 voted</span>':"")+(i&&h?'<span class="vn">'+h+" vote"+(h>1?"s":"")+"</span>":"")+"</div>"}).join(""),q("meetGrid").querySelectorAll(".vc.can").forEach(o=>o.addEventListener("click",()=>fm(+o.dataset.id))),q("btnSkip").style.display=t?"inline-block":"none";let s=n.cand.length,r=n.cand.includes(u.id);q("btnReady").style.display=n.stage==="discuss"&&r?"inline-block":"none",q("btnReady").disabled=!!n.myReady,q("btnReady").textContent=n.myReady?"\u2714 Ready - waiting for the others ("+n.ready.length+" of "+s+")":"\u2705 I'm ready to vote ("+n.ready.length+" of "+s+" ready)",q("meetWait").textContent=n.stage==="vote"?r?n.my!==void 0?"\u2714 You voted - "+n.voted.length+" of "+s+" have voted":"Tap who you think is the killer  ("+n.voted.length+" of "+s+" voted)":"You are out - watch the vote.":n.stage==="discuss"?r?"":"You are out - listen to the others.":"",q("meetClues").innerHTML=u.clues.length?"<b>\u{1F4D3} Clues so far:</b><ul>"+u.clues.map(o=>"<li>"+ot(o)+"</li>").join("")+"</ul>":"<i>No clues yet.</i>";let a=q("meetRes");i?(a.style.display="block",a.innerHTML=i.ejected?'<div class="big">'+ot(i.ejected.name)+' was voted out\u2026</div><div class="'+(i.ejected.killer?"good":"bad")+' big2">'+(i.ejected.killer?"and they WERE the killer! \u{1F389}":"and they were NOT the killer. \u{1F628}")+"</div>":'<div class="big">Nobody was voted out.</div>'):a.style.display="none"}function fm(n){let e=u.meeting;!e||e.my!==void 0||(e.my=n,wt({t:"vote",target:n}),Me.click(),va())}q("btnSkip").addEventListener("click",()=>fm(0));q("btnReady").addEventListener("click",()=>{let n=u.meeting;!n||n.myReady||(n.myReady=!0,wt({t:"ready"}),Me.click(),va())});setInterval(()=>{let n=u.meeting;!n||u.paused||(q("meetTime").textContent=n.stage==="result"?"":Math.max(0,Math.ceil((n.end-performance.now())/1e3))+"s")},250);function hb(n){u.meeting=null,u.phase="play",mt("meet",!1),q("lockhint").style.display="flex",Bh(!1),jv();for(let[e,t]of n.status){let i=u.players.get(e);i&&(i.st=t),e===u.id&&(u.alive=t===0,u.ghost=t!==0)}F.camera&&(u.flick=1)}var Zp=["scare_1.jpg","scare_2.jpg","scare_3.jpg"].map(n=>{let e=new Image;return e.src=n,e}),Jp=-1;function ub(){let n=Zp.map((c,h)=>c.complete&&c.naturalWidth>0?h:-1).filter(c=>c>=0);if(!n.length)return!1;let e=n[Math.floor(Math.random()*n.length)];n.length>1&&e===Jp&&(e=n[(n.indexOf(e)+1)%n.length]),Jp=e;let t=Zp[e],i=q("jumpc"),s=i.getContext("2d");i.width=1280,i.height=Math.max(360,Math.min(1e3,Math.round(1280*innerHeight/Math.max(1,innerWidth))));let r=Math.max(i.width/t.naturalWidth,i.height/t.naturalHeight),a=t.naturalWidth*r,o=t.naturalHeight*r;s.drawImage(t,(i.width-a)/2,(i.height-o)/2,a,o),s.fillStyle="rgba(120,0,0,.18)",s.fillRect(0,0,i.width,i.height);let l=q("jump");return l.classList.remove("calm"),l.classList.remove("photo"),l.offsetWidth,l.classList.add("photo"),!0}function db(){if(ub())return;q("jump").classList.remove("photo");let n=q("jumpc"),e=n.getContext("2d");n.width=640,n.height=480,e.fillStyle="#000",e.fillRect(0,0,640,480);let t=e.createRadialGradient(320,230,20,320,240,260);t.addColorStop(0,"#d9d4c4"),t.addColorStop(1,"#2a2620"),e.fillStyle=t,e.beginPath(),e.ellipse(320,250,170,220,0,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(250,200,48,70,-.2,0,7),e.ellipse(390,200,48,70,.2,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(252,215,9,0,7),e.arc(388,215,9,0,7),e.fill(),e.fillStyle="#300",e.beginPath(),e.moveTo(230,320);for(let i=0;i<=10;i++)e.lineTo(230+i*18,320+(i%2?90:20));for(let i=10;i>=0;i--)e.lineTo(230+i*18,400+(i%2?-10:40));e.closePath(),e.fill(),e.strokeStyle="#a00",e.lineWidth=5;for(let i=0;i<9;i++)e.beginPath(),e.moveTo(200+Math.random()*240,330),e.lineTo(200+Math.random()*240,470),e.stroke();e.fillStyle="rgba(160,0,0,.25)",e.fillRect(0,0,640,480),q("jump").classList.remove("calm")}function fb(){q("jump").classList.remove("photo");let n=q("jumpc"),e=n.getContext("2d");n.width=640,n.height=240,e.fillStyle="#220",e.fillRect(0,0,640,240),e.fillStyle="#fff",e.font="48px sans-serif",e.textAlign="center",e.fillText("You were caught\u2026",320,130),q("jump").classList.add("calm")}function pb(){let n=document.createElement("canvas");n.width=128,n.height=256;let e=n.getContext("2d");e.fillStyle="rgba(0,0,0,.92)",e.beginPath(),e.moveTo(30,250),e.lineTo(40,110),e.quadraticCurveTo(64,20,88,110),e.lineTo(98,250),e.closePath(),e.fill(),e.beginPath(),e.arc(64,62,30,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(52,60,6,10,0,0,7),e.ellipse(76,60,6,10,0,0,7),e.fill();let t=new An(n);return t.colorSpace=At,t}addEventListener("keydown",n=>{if(u.off){n.preventDefault();return}if(u.phase==="join"||u.phase==="lobby")return;let e=n.key.toLowerCase();if(!(n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="SELECT"))){if(e==="h"&&(u.phase==="play"||u.phase==="meeting")){tc(!u.onBreak);return}if(!u.onBreak){if(u.qbox){if(Rt.miniKey(e)){e===" "&&n.preventDefault(),e==="escape"&&or();return}let t="1234".indexOf(e)>=0?"1234".indexOf(e):"abcd".indexOf(e);if(t>=0&&t<u.qbox.n){let i=q("qOpts").querySelector('[data-i="'+t+'"]');i&&!i.disabled&&Ku(t)}e==="escape"&&or();return}if(Vt[e]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),u.phase==="play"&&!u.paused&&!n.repeat){if(Rt.ghostKey(e))return;if(e==="x")return Rt.usePower();if("1234".includes(e)&&!u.ghost)return Rt.doEmote(+e-1)}!(u.phase!=="play"||u.paused)&&(e==="e"||e==="r"?mm():e==="f"?gm():e==="q"?xm():e==="c"?ed():e==="v"&&dm())}}});addEventListener("keyup",n=>{Vt[n.key.toLowerCase()]=!1});addEventListener("blur",()=>{for(let n in Vt)Vt[n]=!1});document.addEventListener("mousemove",n=>{u.phase!=="play"||u.qbox||u.paused||(document.pointerLockElement===q("gl")||Qu)&&(u.yaw-=(n.movementX||0)*.0022,u.pitch=ar(u.pitch-(n.movementY||0)*.0022,-1.45,1.45))});var Qu=!1;q("gl").addEventListener("mousedown",()=>{Qu=!0,u.phase==="play"&&document.pointerLockElement!==q("gl")?pm():gm()});addEventListener("mouseup",()=>{Qu=!1});function pm(){if(!(u.qbox||u.paused||u.phase!=="play"))try{let n=q("gl").requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}q("lockhint").addEventListener("click",()=>{q("lockhint").style.display="none",pm()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===q("gl")?q("lockhint").style.display="none":u.phase==="play"&&!u.qbox&&!u.paused&&!u.onBreak&&!q("menu").style.display.includes("flex")&&performance.now()>u.frozenUntil&&(q("lockhint").style.display="flex")});q("btnMenu").addEventListener("click",()=>{mt("menu",!0),document.exitPointerLock&&document.exitPointerLock(),q("lockhint").style.display="none"});q("btnResume").addEventListener("click",()=>{mt("menu",!1),q("lockhint").style.display="flex"});q("btnClues").addEventListener("click",ed);q("btnCluesClose").addEventListener("click",ed);function ed(){let n=q("cluebox").style.display!=="flex";if(n){let e=u.mode==="survival"?'<li style="list-style:none;font-size:26px;color:#7fe3ff">\u{1F522} Your EXIT CODE: <b>'+u.xcode.join(" ")+" "+"_ ".repeat(Math.max(0,(u.xn||u.tasks.length)-u.xcode.length))+"</b></li>":"";q("clueList").innerHTML=e+(u.clues.length?u.clues.map(t=>"<li>"+ot(t)+"</li>").join(""):"<li><i>No clues yet. Unlock doors to find clues about the killer!</i></li>"),document.exitPointerLock&&document.exitPointerLock(),q("lockhint").style.display="none"}else q("lockhint").style.display="flex";mt("cluebox",n)}q("myGfx").addEventListener("change",()=>{let n=q("myGfx").value;u.smooth=n==="s",u.autoClassic=!1,n!=="s"&&(u.q=+n),lr()});q("chkFps").addEventListener("change",()=>{u.showFps=q("chkFps").checked,q("fps").style.display=u.showFps?"block":"none"});q("vol").addEventListener("input",()=>Al(+q("vol").value/100));q("myScare").addEventListener("change",()=>{u.myScare=+q("myScare").value,sa(kn())});function td(){if(!u.map||u.escaped)return null;let n=u.pos,e=u.map,t=null,i=r=>{(!t||r.d<t.d)&&(t=r)},s=Rt.nearChest();if(s&&i(s),!u.ghost&&u.mode==="classic"){for(let a of u.bodies){let o=Math.hypot(n.x-a.x,n.z-a.z);o<3.4&&i({kind:"report",d:o-3,text:"\u{1F6A8} Press <b>E</b> \u2013 REPORT the body!"})}let r=Math.hypot(n.x-e.button.x,n.z-e.button.z);r<2.8&&u.emergLeft>0&&i({kind:"emerg",d:r,text:"\u{1F534} Press <b>E</b> \u2013 Emergency meeting"})}if(u.mode==="detective"&&u.det){let r=u.det.cur;if(r){let a=Math.hypot(n.x-r.x,n.z-r.z);a<3.2&&i({kind:"clue",id:r.sid,d:a,text:"\u{1F50E} Press <b>E</b> \u2013 Read the CLUE (answer a question)"})}if(!u.ghost){let a=Math.hypot(n.x-e.button.x,n.z-e.button.z);a<3.4&&i({kind:u.det.unlocked?"emerg":"locked",d:a,text:u.det.unlocked?"\u{1F534} Press <b>E</b> \u2013 CALL THE VOTE":"\u{1F512} Vote locked \u2013 find "+Math.max(0,u.det.need-u.det.found)+" more clue(s) first"})}}for(let r of u.tasks)if(!r.done&&!(u.ghost&&u.mode==="survival")){let a=e.stations[r.sid],o=Math.hypot(n.x-a.x,n.z-a.z);o<3&&i({kind:"task",id:r.sid,d:o,text:"\u{1F4DD} Press <b>E</b> \u2013 Do task: "+$u(r.sid)})}if(!u.ghost&&u.role!=="killer"&&e.hatches)for(let r of e.hatches){let a=Math.hypot(n.x-r.x,n.z-r.z);a<2.3&&i({kind:"hatch",id:r.id,d:a-.5,text:u.hatchCd>0?"\u{1F573}\uFE0F Secret passage recharging\u2026 "+Math.ceil(u.hatchCd)+"s":"\u{1F573}\uFE0F Press <b>E</b> \u2013 SECRET PASSAGE (crew only) \u2013 jump to the other side!"})}if(u.mode==="survival"&&!u.ghost){let r=e.doors.find(a=>a.kind==="gate");if(r){let a=Math.hypot(n.x-r.cx,n.z-r.cz);if(a<4.4){let o=u.tasks.filter(l=>l.done).length;i({kind:"keypad",d:a-1,text:o>=u.tasks.length?"\u{1F522} Press <b>E</b> \u2013 Enter your EXIT CODE":"\u{1F6AA} Exit door \u2013 finish your tasks first ("+o+"/"+u.tasks.length+")"})}}}if(u.role!=="killer")for(let r of e.panels){if(u.doors[r.door])continue;let a=Math.hypot(n.x-r.x,n.z-r.z);a<2.6&&i({kind:"lock",id:r.door,d:a,text:"\u{1F512} Press <b>E</b> \u2013 Answer to unlock this door"})}return t}function mm(){if(u.qbox||u.waitingQ)return;let n=td();n&&(n.kind==="report"?wt({t:"report"}):n.kind==="emerg"?(u.mode!=="detective"&&u.emergLeft--,wt({t:"emerg"})):n.kind==="chest"?wt({t:"chest",id:n.id}):n.kind==="locked"?He("\u{1F512} The vote opens after "+u.det.need+" clues. Found: "+u.det.found+". Find the blue light!",2500,"bad"):n.kind==="keypad"?sb():n.kind==="hatch"?u.hatchCd>0?He("\u23F3 Passage recharging ("+Math.ceil(u.hatchCd)+" s)",1500):wt({t:"hatch",id:n.id}):(u.waitingQ=!0,wt({t:"ask",kind:n.kind,id:n.id}),setTimeout(()=>u.waitingQ=!1,3e3)))}function Wu(){if(u.role!=="killer"||!u.alive)return null;let n=null,e=2.7;for(let t of u.players.values()){if(t.id===u.id||t.st!==0||t.new)continue;let i=Math.hypot(u.pos.x-t.tx,u.pos.z-t.tz);i<e&&(e=i,n=t)}return n}function gm(){if(u.role!=="killer"||u.phase!=="play"||u.qbox||u.paused)return;let n=Wu();if(n){if(u.kcd>0){He("\u23F3 Wait "+Math.ceil(u.kcd)+"s\u2026",1200);return}wt({t:"kill",target:n.id}),u.kcd=99}}function xm(){let n=bn(u.job);if(!u.ghost)if(n.ab==="revive"&&u.role==="crew")u.charges.revive>0?wt({t:"ability",what:"revive"}):He("No revives left.",1500);else if(n.ab==="clue"&&u.role==="crew")u.charges.clue>0?(wt({t:"ability",what:"clue"}),u.charges.clue--):He("Already used.",1500);else if(n.ab==="xray"&&u.abilCd<=0)u.xray=n.dur,u.abilCd=n.cd,Me.whisper();else if(n.ab==="sprint"&&u.abilCd<=0)u.sprint=n.dur,u.abilCd=n.cd,Me.run();else if(n.ab==="lamp"&&u.abilCd<=0)u.abilCd=n.cd,cm(u.pos.x,u.pos.z),wt({t:"ability",what:"lamp"}),Me.lamp();else if(n.ab==="axe"&&u.role==="crew"){let e=mb();u.charges.axe>0?e?wt({t:"ability",what:"axe",id:e.id}):He("\u{1FA93} Stand next to a locked door first.",1800):He("No axe swings left.",1500)}else["shield","lullaby","swap"].includes(n.ab)&&u.role==="crew"?u.abilCd>0?He("Recharging\u2026 "+Math.ceil(u.abilCd)+"s",1200):wt({t:"ability",what:n.ab}):n.ab==="sniff"&&u.role==="crew"&&u.abilCd<=0?nd()?(u.sniff=n.dur,u.abilCd=n.cd,Me.bark(),He("\u{1F415} Woof! Follow the arrow!",2e3,"good")):He("Nothing to sniff \u2013 find the exit!",2e3):n.ab==="scan"&&u.role==="crew"&&u.abilCd<=0?(u.scan=n.dur,u.abilCd=n.cd,Me.whisper(),He("\u{1F4E1} Scanning\u2026 watch the map!",2e3,"good")):u.abilCd>0&&He("Recharging\u2026 "+Math.ceil(u.abilCd)+"s",1200)}function mb(){let n=null,e=4.6;for(let t of u.map.doors){if(t.kind!=="lock"||u.doors[t.id])continue;let i=Math.hypot(u.pos.x-t.cx,u.pos.z-t.cz);i<e&&(e=i,n=t)}return n}function nd(){let n=null,e=1e9;for(let t of u.tasks)if(!t.done){let i=u.map.stations[t.sid],s=Math.hypot(u.pos.x-i.x,u.pos.z-i.z);s<e&&(e=s,n={x:i.x,z:i.z})}if(!n){let t=u.map.doors.find(i=>i.kind==="gate");t&&(n={x:t.cx,z:t.cz})}return n}function _m(){if(!u.map||u.phase==="join")return;let n=u.mode==="survival",e=u.tasks.filter(d=>d.done).length,t=u.mode==="detective"&&u.det,i=t?u.det.found:n?e:u.prog[0],s=t?u.det.need:n?u.tasks.length:u.prog[1];q("progBar").style.width=(s?100*i/s:0)+"%";let r=u.tl!=null?"  \xB7  \u23F1 "+Math.floor(u.tl/60)+":"+String(u.tl%60).padStart(2,"0"):"";q("progTxt").textContent=t?(u.det.unlocked?"\u{1F5F3}\uFE0F VOTE UNLOCKED \u2013 go to the "+u.det.btn.room+" and press the red button!":u.det.cur?"\u{1F50E} Clue "+(u.det.found+1)+" / "+u.det.need+" is in the "+u.det.cur.room+" \u2013 GO!":"\u{1F50E} Clues read "+u.det.found+" / "+u.det.need+" \u2013 the next one comes soon\u2026")+r:(n?e>=u.tasks.length?"\u{1F522} All tasks done \u2013 go to the EXIT door!":"\u{1F4DD} My tasks "+e+" / "+u.tasks.length+"  \xB7  \u{1F522} "+u.xcode.join("")+"_".repeat(Math.max(0,(u.xn||u.tasks.length)-u.xcode.length)):u.exitOpen?"EXIT OPEN \u2013 RUN!":"Escape progress "+i+" / "+s)+(u.mode==="survival"?"  \xB7  \u{1F3C3} "+u.aliveN+" running"+(u.escN?"  \xB7  \u{1F6AA} "+u.escN+" escaped":""):"")+r;let a=q("btnWarn");a.style.display=n&&u.escaped&&u.phase==="play"?"block":"none",a.textContent="\u{1F4E3} Warn others [V] ("+u.warnLeft+" left)",q("progTxt").className=u.tl!=null&&u.tl<=60?"low":"";let o=u.tasks.filter(d=>d.done).length;t?q("taskList").innerHTML="<b>\u{1F50E} Clues "+u.det.found+"/"+u.det.need+"</b>"+(u.det.unlocked?"<div>\u{1F5F3}\uFE0F Vote unlocked!</div>":u.det.cur?"<div>\u{1F4CD} "+ot(u.det.cur.room)+"</div>":"<div>\u23F3 Next clue soon\u2026</div>")+(u.ghost?'<div class="gh">\u{1F47B} You are a ghost \u2013 you can still read clues and vote!</div>':""):q("taskList").innerHTML="<b>Your tasks "+o+"/"+u.tasks.length+"</b>"+u.tasks.map(d=>'<div class="'+(d.done?"td":"")+'">'+(d.done?"\u2705 ":"\u2B1C ")+ot($u(d.sid))+"</div>").join("")+(u.ghost&&!u.escaped?'<div class="gh">'+(n?"\u{1F47B} You are a ghost \u2013 help your friends to escape!":"\u{1F47B} You are a ghost \u2013 keep doing tasks!")+"</div>":"");let l=bn(u.job),c='<span class="ai">'+l.emoji+"</span><b>"+l.abName+"</b>";if(l.ab==="hint"?c+="<small>in questions \xB7 "+(u.charges.hint||0)+" left</small>":l.ab==="second"?c+="<small>automatic \xB7 "+(u.charges.second||0)+" left</small>":l.ab==="danger"?c+="<small>automatic</small>":l.ab==="revive"?c+="<small>Q \xB7 "+(u.charges.revive||0)+" left</small>":l.ab==="clue"?c+="<small>Q \xB7 "+(u.charges.clue||0)+" left</small>":l.ab==="axe"?c+="<small>Q \xB7 "+(u.charges.axe||0)+" left</small>":c+="<small>Q \xB7 "+(u.abilCd>0?Math.ceil(u.abilCd)+"s":"ready")+"</small>",q("abil").innerHTML=c,u.role==="killer"){let d=Wu();q("killbtn").innerHTML="<b>\u{1F52A} "+(u.kcd>.05?Math.ceil(u.kcd)+"s":d?"CATCH "+ot(d.name)+"! (F)":"ready")+"</b><small>Power "+u.rage+"/10 \u{1F608}</small>",q("killbtn").className=u.kcd<=.05&&d?"hot":"",q("killbtn").style.display=d?"flex":"none"}Rt.hud(),q("clueN").textContent=u.clues.length;let h=td(),p=q("prompt");if(u.phase==="play"&&!u.qbox&&!u.paused){let d=h?h.text:"";!d&&u.role==="killer"&&Wu()&&(d=u.kcd>.05?"":"\u{1F52A} Press <b>F</b> or click to CATCH"),!d&&bn(u.job).ab==="revive"&&u.charges.revive>0&&!u.ghost&&u.bodies.some(g=>Math.hypot(u.pos.x-g.x,u.pos.z-g.z)<4.5)&&(d="\u{1F49A} Press <b>Q</b> to REVIVE"),p.innerHTML=d,p.style.display=d?"block":"none"}else p.style.display="none";xb()}setInterval(_m,100);var gs=q("mini"),gb=gs.getContext("2d");function xb(){if(!u.map)return;let n=gs.width/48,e=gb;e.clearRect(0,0,gs.width,gs.height),e.fillStyle="rgba(8,10,16,.72)",e.fillRect(0,0,gs.width,gs.height),e.save(),u.mirror>0&&(e.translate(gs.width,0),e.scale(-1,1)),e.font="8px sans-serif",e.textAlign="center";for(let t of u.map.rooms)e.strokeStyle=t.kind==="exit"?"#35c46a":"#445066",e.lineWidth=1,e.strokeRect(t.x0*n+.5,t.z0*n+.5,16*n,16*n),e.fillStyle=t.kind==="exit"?"#35c46a":"#6b778c",e.fillText(t.name.length>14?t.name.slice(0,13)+".":t.name,t.cx*n,t.cz*n+3);for(let t of u.map.doors)u.doors[t.id]||(e.fillStyle=t.kind==="gate"?"#ff5050":"#ffb347",t.o==="v"?e.fillRect(t.cx*n-1.5,(t.cz-3.4/2)*n,3,3.4*n):e.fillRect((t.cx-3.4/2)*n,t.cz*n-1.5,3.4*n,3));for(let t of u.tasks)if(!t.done){let i=u.map.stations[t.sid];e.fillStyle="#ffd34a",e.fillRect(i.x*n-3,i.z*n-3,6,6)}if(u.mode==="detective"&&u.det){let t=4+Math.sin(performance.now()/220)*2;u.det.cur&&(e.strokeStyle="#4ad8ff",e.lineWidth=2,e.beginPath(),e.arc(u.det.cur.x*n,u.det.cur.z*n,5+t,0,7),e.stroke(),e.fillStyle="#bff4ff",e.fillText("?",u.det.cur.x*n,u.det.cur.z*n+3)),u.det.unlocked&&(e.strokeStyle="#ff4040",e.lineWidth=2,e.beginPath(),e.arc(u.map.button.x*n,u.map.button.z*n,5+t,0,7),e.stroke(),e.fillStyle="#ff6060",e.fillText("VOTE",u.map.button.x*n,u.map.button.z*n-9))}for(let t of u.pings)e.strokeStyle="rgba(255,60,60,"+Math.min(1,t.t/4)+")",e.lineWidth=2,e.beginPath(),e.arc(t.x*n,t.z*n,4+(9-t.t)*1.6,0,7),e.stroke();for(let t of u.map.gas||[])e.fillStyle="rgba(120,255,80,.3)",e.beginPath(),e.arc(t.x*n,t.z*n,t.r*n,0,7),e.fill();if(u.role!=="killer")for(let t of u.map.hatches||[])u.hatchSeen.has(t.id)&&(e.fillStyle="#30d0ff",e.fillRect(t.x*n-3,t.z*n-3,6,6));if(u.sniff>0){let t=nd();t&&(e.strokeStyle="#7dff7d",e.lineWidth=2,e.beginPath(),e.arc(t.x*n,t.z*n,6+Math.sin(performance.now()/150)*2,0,7),e.stroke())}if(u.scan>0)for(let t of u.players.values())t.id!==u.id&&t.st===0&&!t.new&&(e.fillStyle="#7dd3ff",e.beginPath(),e.arc(t.tx*n,t.tz*n,3.2,0,7),e.fill());Rt.drawMini(e,n);for(let t of u.bodies)e.fillStyle="#ff3030",e.fillText("\u2716",t.x*n,t.z*n+3);e.save(),e.translate(u.pos.x*n,u.pos.z*n),e.rotate(-u.yaw),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.closePath(),e.fill(),e.restore(),e.restore()}var zu=performance.now(),Zl=0,Gu=0,Jl=0,Vu=0,$p=0,Kp=0;function lr(){if(!F.renderer)return;let n=u.smooth;F.prBase=[.55,.8,Math.min(window.devicePixelRatio||1,1.25)][u.q],F.pr=n?Math.min(F.prBase,.5):F.prBase,F.renderer.setPixelRatio(F.pr),F.renderer.setSize(innerWidth,innerHeight,!1),F.camera.far=n?38:70,F.camera.updateProjectionMatrix(),F.scene&&u.map&&(F.scene.fog.density=u.map.D.fog*(n?1.35:1)),F.flash&&(F.flash.distance=n?20:28),F.dust&&(F.dust.visible=!n),F.halos&&(F.halos.visible=!n),F.pools&&(F.pools.visible=!n);for(let t of F.wisps||[])t.visible=!n;F.scene&&u.map&&F.look!==Hu()&&im(Hu());let e=u.q>=2&&!n&&F.look==="rich";F.flash&&F.flash.castShadow!==e&&(F.flash.castShadow=e,F.scene.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})),q("myGfx")&&(q("myGfx").value=n?"s":String(u.q))}function Qp(){try{localStorage.setItem("se_fb","1")}catch{}}function ym(n){if(requestAnimationFrame(ym),!F.renderer||!u.map||u.phase!=="play"&&u.phase!=="meeting"){zu=n;return}let e=n-zu;if(u.smooth&&e<31)return;let t=Math.min(.06,e/1e3);zu=n,_b(t,n/1e3),F.renderer.render(F.scene,F.camera);let i=Math.min(e,250)/1e3;if(Zl+=i,Gu++,Jl+=i,Vu++,Zl>=1&&(u.fps=Math.round(Gu/Zl),Zl=0,Gu=0,u.showFps&&(q("fps").textContent=u.fps+" FPS \xB7 "+F.renderer.info.render.calls+" draws \xB7 "+(u.smooth?"Smooth":["Low","Medium","High"][u.q]))),Jl>3&&!ba.get("nogov")){let s=Jl/Vu;Jl=0,Vu=0,F.look==="rich"&&s>.036?(u.autoClassic=!0,lr(),He("\u26A1 Switched to the simple look to keep the game fast",3500),Qp()):s>.042&&!u.smooth?(u.smooth=!0,lr(),He("\u26A1 Smooth mode turned on to keep the game fast",3500),Qp()):s>.055&&F.pr>.42&&(F.pr*=.85,F.renderer.setPixelRatio(F.pr),F.renderer.setSize(innerWidth,innerHeight,!1))}}requestAnimationFrame(ym);setInterval(()=>{u.fps&&(u.phase==="play"||u.phase==="meeting")&&wt({t:"fps",v:u.fps,q:u.smooth?"Smooth":["Low","Medium","High"][u.q]})},5e3);function _b(n,e){let t=u.map,i=u.pos,s=u.phase==="play"&&!u.paused&&!u.qbox&&!u.onBreak&&performance.now()>u.frozenUntil&&!u.jump;if(u.warnCd=Math.max(0,u.warnCd-n),u.abilCd=Math.max(0,u.abilCd-n),u.xray=Math.max(0,u.xray-n),u.sprint=Math.max(0,u.sprint-n),u.paused||(u.sniff=Math.max(0,u.sniff-n),u.scan=Math.max(0,u.scan-n),u.slowT=Math.max(0,u.slowT-n),u.shield=Math.max(0,u.shield-n)),!u.paused){u.hatchCd=Math.max(0,u.hatchCd-n),u.blackout=Math.max(0,u.blackout-n),u.mirror=Math.max(0,u.mirror-n),u.kcd=Math.max(0,u.kcd-n),u.flick=Math.max(0,u.flick-n),u.dark=Math.max(0,u.dark-n),u.jump=Math.max(0,u.jump-n);for(let f of u.pings)f.t-=n;u.pings=u.pings.filter(f=>f.t>0)}let r=!u.ghost&&ab();if(r&&!u.inGas&&u.phase==="play"&&performance.now()>u.gasT&&(u.gasT=performance.now()+6e3,He("\u2623\uFE0F <b>Toxic gas!</b> You move slowly \u2013 get out!",2500,"bad")),u.inGas=r,u.map.hatches)for(let f of u.map.hatches)!u.hatchSeen.has(f.id)&&Math.hypot(i.x-f.x,i.z-f.z)<9&&u.hatchSeen.add(f.id);let a=!1,o=qp;if(s){let f=0,m=0;(Vt.w||Vt.arrowup)&&(m+=1),(Vt.s||Vt.arrowdown)&&(m-=1),Vt.a&&(f-=1),Vt.d&&(f+=1),Vt.arrowleft&&(u.yaw+=n*1.9),Vt.arrowright&&(u.yaw-=n*1.9);let v=Math.hypot(f,m);if(v>0){f/=v,m/=v,a=!0,u.role==="killer"&&(o*=1+Math.min(.2,.02*u.rage)),u.sprint>0&&(o*=1.9),Rt.F.speedT>0&&(o*=1.45),u.slowT>0&&(o*=.55),u.ghost?o*=1.25:u.inGas&&(o*=.55);let E=-Math.sin(u.yaw),S=-Math.cos(u.yaw),R=Math.cos(u.yaw),C=-Math.sin(u.yaw),y=(E*m+R*f)*o*n,T=(S*m+C*f)*o*n;u.ghost?(i.x=ar(i.x+y,.5,48-.5),i.z=ar(i.z+T,.5,64-.5),i.y=ar(i.y+Math.sin(u.pitch)*m*o*n,.6,t.H-.5)):(Yp(i.x+y,i.z)||(i.x+=y),Yp(i.x,i.z+T)||(i.z+=T)),u.ghost||(u.stepT+=n*(o/qp),u.stepT>.48&&(u.stepT=0,Me.step(.6)))}Vt[" "]&&u.ghost&&(i.y=Math.min(t.H-.5,i.y+n*2.5))}u.ghost&&s&&Vt.shift&&(i.y=Math.max(.6,i.y-n*2.5)),u.ghost||(Kp+=a?n*9:0,i.y=Sa+(a?Math.sin(Kp)*.035:0));for(let f of F.gasS||[]){let m=f.userData;f.position.set(m.x+Math.cos(e*.3+m.ph)*m.r,m.y+Math.sin(e*.5+m.ph)*.15,m.z+Math.sin(e*.27+m.ph)*m.r)}let l=performance.now();l-$p>100&&u.phase==="play"&&!u.paused&&($p=l,wt({t:"pos",x:+i.x.toFixed(2),y:+i.y.toFixed(2),z:+i.z.toFixed(2),yaw:+u.yaw.toFixed(2)}));let c=F.camera,h=u.jump>0?(Math.random()-.5)*.08:0;c.position.set(i.x,i.y,i.z),c.rotation.set(u.pitch+h,u.yaw+h,Rt.cameraTilt(e)),Rt.frame(n,e);let p=kn(),d=1;u.flick>0&&p>=1?d=Math.random()<.5?.15:1:p>=1&&Math.random()<.004&&(u.flick=.3),u.dark>0&&(d=0);let g=u.blackout>0?p>=1?.12:.55:1;F.hemi.intensity=F.hemiBase*(u.ghost?1.5:1)*(d===0?.25:1)*g,F.flash.intensity=u.ghost?25:60*(d<1?.2+.8*d:1)*(u.dark>0?0:1),F.lantern.intensity=u.ghost?12:7*(u.dark>0?0:1);let x=(d===1?.8+.2*Math.sin(e*2.3):d)*(g<1?g*.5:1);if(F.flickMat.color.setScalar((d===1?.75+.25*Math.sin(e*2.3):d)*(g<1?g:1)),F.pools&&(F.pools.material.opacity=F.poolBase*x,F.halos.material.opacity=.7*x),!u.smooth){F.dust.position.set(i.x,0,i.z);let f=F.dustP,m=F.dustN;for(let E=0;E<m;E++){let S=E*3;f[S]+=Math.sin(E*1.3+e*.3)*.12*n,f[S+1]-=(.04+E%5*.01)*n,f[S+2]+=Math.cos(E*.7+e*.25)*.12*n,f[S+1]<0&&(f[S+1]=3.6),f[S]>8?f[S]=-8:f[S]<-8&&(f[S]=8),f[S+2]>8?f[S+2]=-8:f[S+2]<-8&&(f[S+2]=8)}F.dustAttr.needsUpdate=!0;let v=p>=1&&u.phase==="play";for(let E of F.wisps){let S=E.userData.ph;E.position.set(24+Math.sin(e*.11+S)*20,1.8+Math.sin(e*.7+S)*.3,32+Math.cos(e*.083+S*1.3)*26);let R=Math.hypot(E.position.x-i.x,E.position.z-i.z);E.material.opacity=v?ar((R-4)/6,0,1)*(p>=2?.26:.14):0}}for(let f of F.doors)if(f){let m=f.open?1:0;f.t+=(m-f.t)*Math.min(1,n*4),f.mesh.position.y=3/2-f.t*(3+.2),f.mesh.visible=f.t<.97}for(let[,f]of F.markers)f.gem.rotation.y+=n*2,f.gem.position.y=2.3+Math.sin(e*2)*.1;for(let f of u.players.values()){if(f.id===u.id||!f.av)continue;let m=Math.min(1,n*10),v=f.cx,E=f.cz;f.cx+=(f.tx-f.cx)*m,f.cy+=(f.ty-f.cy)*m,f.cz+=(f.tz-f.cz)*m;let S=f.tyaw-f.cyaw;S=Math.atan2(Math.sin(S),Math.cos(S)),f.cyaw+=S*m;let R=Math.hypot(f.cx-v,f.cz-E)/Math.max(n,.001);if(f.moving+=((R>.6?1:0)-f.moving)*Math.min(1,n*8),f.av.visible=f.st===0,f.gh.visible=f.st===1&&u.ghost,f.tag.visible=!(u.dark>.05||u.blackout>.05),f.xr.visible=f.st===0&&(u.xray>0||u.ghost||u.role==="killer"&&u.exitOpen),f.av.visible){f.av.position.set(f.cx,0,f.cz),f.av.rotation.y=f.cyaw+Math.PI;let C=f.av.userData,y=Math.sin(e*9)*.6*f.moving;if(C.legL.rotation.x=y,C.legR.rotation.x=-y,C.armL.rotation.x=-y,C.armR.rotation.x=y,Rt.animateAvatar(f,n,e),f.moving>.5&&R>.6&&(f.stepT+=n,f.stepT>.5)){f.stepT=0;let T=Math.hypot(f.cx-i.x,f.cz-i.z);T<14&&Me.step(.5*(1-T/14),ar(Math.sin(Math.atan2(f.cx-i.x,i.z-f.cz)+u.yaw)*.8,-1,1))}}f.gh.visible&&f.gh.position.set(f.cx,.2+Math.sin(e*2+f.id)*.15+(f.cy>1.5?f.cy-1.6:0),f.cz)}F.myPet&&jp(F.myPet,i.x,i.z,!u.ghost,n,e,!0,u.yaw);for(let f of u.players.values())f.id===u.id||!f.av||(f.pet&&jp(f.pet,f.cx,f.cz,f.av.visible,n,e,!1),f.sh&&(f.shield=Math.max(0,(f.shield||0)-n),f.sh.visible=f.shield>0&&f.av.visible,f.sh.visible&&f.sh.scale.setScalar(1+Math.sin(e*6)*.03)));q("shieldfx").style.display=u.shield>0?"block":"none";let _=q("sniffArrow");if(u.sniff>0&&!u.ghost){let f=nd();if(f){let m=f.x-i.x,v=f.z-i.z,E=Math.atan2(m*Math.cos(u.yaw)-v*Math.sin(u.yaw),-m*Math.sin(u.yaw)-v*Math.cos(u.yaw));_.style.display="block",_.querySelector("span").style.transform="rotate("+E+"rad)",_.querySelector("small").textContent=Math.round(Math.hypot(m,v))+" m"}else _.style.display="none"}else _.style.display="none";for(let f of F.bodies)f.a.visible=!0;for(let f of F.lamps)f.t-=n,f.t<0&&(F.scene.remove(f.m),f.light&&F.scene.remove(f.light),f.dead=!0);if(F.lamps=F.lamps.filter(f=>!f.dead),u.appT-=n,u.appT<=0&&u.phase==="play"&&p>=2&&!u.ghost&&(yb(),u.appT=55+Math.random()*60),F.app){F.app.t-=n;let f=new Y;c.getWorldDirection(f);let m=F.app.s.position.clone().sub(c.position).normalize();f.dot(m)>.93&&F.app.t<1.3&&(Me.sting(),Nn("#fff",120),F.app.t=0),F.app.t<=0&&(F.scene.remove(F.app.s),F.app=null)}q("danger").style.opacity=u.danger?.25+.2*Math.sin(e*8):0,u.danger!==u.dangerOn&&(u.dangerOn=u.danger,Me.heartLoop(u.danger)),u.danger&&!xp("heartbeat")&&Math.floor(e*1.6)!==Math.floor((e-n)*1.6)&&Me.heart()}function yb(){F.appTex||(F.appTex=pb());let n=u.yaw+(Math.random()<.5?-1:1)*(.6+Math.random()*.5),e=9,t=new Qn(new Gn({map:F.appTex,transparent:!0,fog:!1}));t.scale.set(1.7,3.4,1),t.position.set(u.pos.x-Math.sin(n)*e,1.7,u.pos.z-Math.cos(n)*e),F.scene.add(t),F.app={s:t,t:2.2},u.flick=.5,Me.creak(),Me.thud()}function tc(n){u.onBreak===n||u.phase!=="play"&&u.phase!=="meeting"||(u.onBreak=n,mt("breakbox",n),wt({t:"break",on:n}),n?(document.exitPointerLock&&document.exitPointerLock(),Al(.12),ra(),u.myScare=0,q("myScare").value="0",sa(0),u.flick=0,u.dark=0,q("danger").style.opacity=0,q("lockhint").style.display="none",Vt.w=Vt.a=Vt.s=Vt.d=!1):(Al(+q("vol").value/100),Fh(u.mapId),q("lockhint").style.display=u.phase==="play"?"flex":"none"))}q("btnBreak").addEventListener("click",()=>tc(!0));q("btnBreakEnd").addEventListener("click",()=>tc(!1));Sv&&(window.__se={ST:u,V:F,fun:Rt,backToLobby:nm,send:wt,drop(){Yn&&Yn.close()},setSmooth(n){u.smooth=n,lr()},audioInfo:_p,tp(n,e){u.pos.x=n,u.pos.z=e},nearest:td,interact:mm,answer:Ku,toast:He,useAbility:xm,showcase(n,e){let t=na.slice(n,e);F.scene.add(new Wr(16777215,2.6)),u.pitch=-.05,t.forEach((i,s)=>{let r=Zu(i.id),a=(s-(t.length-1)/2)*1.15,o=u.pos.x+Math.cos(u.yaw)*a-Math.sin(u.yaw)*3.6,l=u.pos.z-Math.sin(u.yaw)*a-Math.cos(u.yaw)*3.6;if(r.position.set(o,0,l),r.rotation.y=u.yaw,F.scene.add(r),i.id==="dog"||i.id==="magician"){let c=Ju(i.id==="dog"?"dog":"cat");c.g.visible=!0,c.g.position.set(o+Math.cos(u.yaw)*.55,0,l-Math.sin(u.yaw)*.55+.4),c.g.rotation.y=u.yaw+.5}})},sees:()=>[...u.players.values()].map(n=>[n.id,n.name,n.st,+(n.cx||0).toFixed(1),+(n.cz||0).toFixed(1)])});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

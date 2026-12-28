(()=>{var Rm=Object.create;var ac=Object.defineProperty;var Pm=Object.getOwnPropertyDescriptor;var Im=Object.getOwnPropertyNames;var Lm=Object.getPrototypeOf,Dm=Object.prototype.hasOwnProperty;var km=n=>{throw TypeError(n)};var Nm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Aa=(n,e)=>{for(var t in e)ac(n,t,{get:e[t],enumerable:!0})},Fm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Im(e))!Dm.call(n,s)&&s!==t&&ac(n,s,{get:()=>e[s],enumerable:!(i=Pm(e,s))||i.enumerable});return n};var gd=(n,e,t)=>(t=n!=null?Rm(Lm(n)):{},Fm(e||!n||!n.__esModule?ac(t,"default",{value:n,enumerable:!0}):t,n));var ur=(n,e,t)=>e.has(n)?km("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);var bu=Nm((aT,vu)=>{"use strict";var pe={};pe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};pe.localCName=pe.generateIdentifier();pe.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};pe.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};pe.getDescription=function(n){let e=pe.splitSections(n);return e&&e[0]};pe.getMediaSections=function(n){let e=pe.splitSections(n);return e.shift(),e};pe.matchPrefix=function(n,e){return pe.splitLines(n).filter(t=>t.indexOf(e)===0)};pe.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};pe.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};pe.parseIceOptions=function(n){return n.substring(14).split(" ")};pe.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};pe.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};pe.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};pe.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};pe.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};pe.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};pe.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};pe.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};pe.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};pe.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};pe.getMid=function(n){let e=pe.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};pe.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};pe.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:pe.matchPrefix(n+e,"a=fingerprint:").map(pe.parseFingerprint)}};pe.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};pe.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};pe.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?pe.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};pe.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};pe.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};pe.getCryptoParameters=function(n,e){return pe.matchPrefix(n+e,"a=crypto:").map(pe.parseCryptoLine)};pe.getIceParameters=function(n,e){let t=pe.matchPrefix(n+e,"a=ice-ufrag:")[0],i=pe.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};pe.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};pe.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=pe.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=pe.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let l=pe.parseRtpMap(o),c=pe.matchPrefix(n,"a=fmtp:"+a+" ");switch(l.parameters=c.length?pe.parseFmtp(c[0]):{},l.rtcpFeedback=pe.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(pe.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}pe.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(pe.parseExtmap(r))});let s=pe.matchPrefix(n,"a=rtcp-fb:* ").map(pe.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(l=>l.type===a.type&&l.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};pe.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=pe.writeRtpMap(s),t+=pe.writeFmtp(s),t+=pe.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=pe.writeExtmap(s)}),t};pe.parseRtpEncodingParameters=function(n){let e=[],t=pe.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=pe.matchPrefix(n,"a=ssrc:").map(u=>pe.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,l=pe.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(h=>parseInt(h,10)));l.length>0&&l[0].length>1&&l[0][0]===a&&(o=l[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let p={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(p.rtx={ssrc:o}),e.push(p),i&&(p=JSON.parse(JSON.stringify(p)),p.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(p))}}),e.length===0&&a&&e.push({ssrc:a});let c=pe.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(u=>{u.maxBitrate=c})),e};pe.parseRtcpParameters=function(n){let e={},t=pe.matchPrefix(n,"a=ssrc:").map(r=>pe.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=pe.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=pe.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};pe.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};pe.parseMsid=function(n){let e,t=pe.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=pe.matchPrefix(n,"a=ssrc:").map(s=>pe.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};pe.parseSctpDescription=function(n){let e=pe.parseMLine(n),t=pe.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=pe.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=pe.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};pe.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};pe.generateSessionId=function(){return Math.random().toString().substr(2,22)};pe.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=pe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};pe.getDirection=function(n,e){let t=pe.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?pe.getDirection(e):"sendrecv"};pe.getKind=function(n){return pe.splitLines(n)[0].split(" ")[0].substring(2)};pe.isRejected=function(n){return n.split(" ",2)[1]==="0"};pe.parseMLine=function(n){let t=pe.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};pe.parseOLine=function(n){let t=pe.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};pe.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=pe.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof vu=="object"&&(vu.exports=pe)});var Xd=0,zc=1,qd=2;var ns=1,Yd=2,Ys=3,zi=0,pn=1,Fn=2,is=0,js=1,Gi=2,Gc=3,Vc=4,jd=5;var ss=100,Zd=101,Jd=102,$d=103,Kd=104,Qd=200,ef=201,tf=202,nf=203,Hc=204,Wc=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,df=214,to=0,no=1,io=2,Fs=3,so=4,ro=5,ao=6,oo=7,Lo=0,ff=1,pf=2,si=0,Xc=1,qc=2,Yc=3,jc=4,Zc=5,Jc=6,$c=7;var Kc=300,rs=301,Zs=302,Do=303,ko=304,Us=1e3,Kn=1001,lo=1002,$t=1003,mf=1004;var qr=1005;var dn=1006,No=1007;var bi=1008;var bn=1009,Qc=1010,eh=1011,Js=1012,Fo=1013,Wn=1014,Xn=1015,qn=1016,Uo=1017,Oo=1018,as=1020,th=35902,nh=35899,ih=1021,sh=1022,Yn=1023,_i=1026,Si=1027,rh=1028,Bo=1029,Vi=1030,zo=1031;var Go=1033,Yr=33776,jr=33777,Zr=33778,Jr=33779,Vo=35840,Ho=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,jo=37496,Zo=37488,Jo=37489,$r=37490,$o=37491,Ko=37808,Qo=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,Kr=36285,xl=36286;var vr=2300,co=2301,Qa=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var gf=3200;var _l=0,xf=1,Mi="",Pt="srgb",br="srgb-linear",Sr="linear",pt="srgb";var eo=7680;var _f=519,yf=512,vf=513,bf=514,ah=515,Sf=516,Mf=517,oh=518,lh=519,ch=35044;var hh="300 es",kn=2e3,Os=2001;function Um(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=Mr("canvas");return n.style.display="block",n}var xd={},Bs=null;function Tr(...n){let e="THREE."+n.shift();Bs?Bs("log",e,...n):console.log(e,...n)}function wf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=wf(n);let e="THREE."+n.shift();if(Bs)Bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=wf(n);let e="THREE."+n.shift();if(Bs)Bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yr(...n){let e=n.join(" ");e in xd||(xd[e]=!0,Ge(...n))}function Ef(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Af={[to]:to,[io]:ao,[so]:so,[Fs]:ro,[no]:no,[ao]:io,[oo]:oo,[ro]:Fs},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,wr=180/Math.PI;function os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Bm(n,e){return(n%e+e)%e}function lc(n,e,t){return(1-t)*n+t*e}function Cf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(n,e){if(e.constructor===Float32Array)return n;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pf(n,e){if(e.constructor===Float32Array)return n;let t=yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var mh=class mh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var Xe=mh,ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=r[a+0],g=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==h||c!==g||u!==x){let f=l*h+c*g+u*x+p*_;f<0&&(h=-h,g=-g,x=-x,_=-_,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,l=l*m+h*o,c=c*m+g*o,u=u*m+x*o,p=p*m+_*o}else{l=l*m+h*o,c=c*m+g*o,u=u*m+x*o,p=p*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=v,c*=v,u*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+u*p+l*g-c*h,e[t+1]=l*x+u*h+c*p-o*g,e[t+2]=c*x+u*g+o*h-l*p,e[t+3]=u*x-o*p-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(r/2),h=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*g*x,this._y=c*g*p-h*u*x,this._z=c*u*x+h*g*p,this._w=c*u*p-h*g*x;break;case"YXZ":this._x=h*u*p+c*g*x,this._y=c*g*p-h*u*x,this._z=c*u*x-h*g*p,this._w=c*u*p+h*g*x;break;case"ZXY":this._x=h*u*p-c*g*x,this._y=c*g*p+h*u*x,this._z=c*u*x+h*g*p,this._w=c*u*p-h*g*x;break;case"ZYX":this._x=h*u*p-c*g*x,this._y=c*g*p+h*u*x,this._z=c*u*x-h*g*p,this._w=c*u*p+h*g*x;break;case"YZX":this._x=h*u*p+c*g*x,this._y=c*g*p+h*u*x,this._z=c*u*x-h*g*p,this._w=c*u*p-h*g*x;break;case"XZY":this._x=h*u*p-c*g*x,this._y=c*g*p-h*u*x,this._z=c*u*x+h*g*p,this._w=c*u*p+h*g*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*u,this.y=i+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var J=gh,cc=new J,_d=new ei,xh=class xh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],g=i[5],x=i[8],_=s[0],f=s[3],m=s[6],v=s[1],E=s[4],S=s[7],C=s[2],A=s[5],y=s[8];return r[0]=a*_+o*v+l*C,r[3]=a*f+o*E+l*A,r[6]=a*m+o*S+l*y,r[1]=c*_+u*v+p*C,r[4]=c*f+u*E+p*A,r[7]=c*m+u*S+p*y,r[2]=h*_+g*v+x*C,r[5]=h*f+g*E+x*A,r[8]=h*m+g*S+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*r,g=c*r-a*l,x=t*p+i*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;var qe=xh,hc=new qe,yd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:Sr,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}var rt=zm();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _s,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=Mr("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ho.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Vm=0,dc=new J,fn=class n extends Qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=dn,a=bi,o=Yn,l=bn,c=n.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=os(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Kc;fn.DEFAULT_ANISOTROPY=1;var _h=class _h{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],g=l[5],x=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(g+1)/2,C=(m+1)/2,A=(u+h)/4,y=(p+_)/4,T=(x+f)/4;return E>S&&E>C?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=y/i):S>C?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=T/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=y/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-x)*(f-x)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-x)/v,this.y=(p-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_h.prototype.isVector4=!0;var At=_h,uo=class extends Qn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends uo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Er=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Io=class Io{constructor(e,t,i,s,r,a,o,l,c,u,p,h,g,x,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,p,h,g,x,_,f)}set(e,t,i,s,r,a,o,l,c,u,p,h,g,x,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=h,m[3]=g,m[7]=x,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*u,g=a*p,x=o*u,_=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=g+x*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,g=l*p,x=c*u,_=c*p;t[0]=h+_*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,g=l*p,x=c*u,_=c*p;t[0]=h-_*o,t[4]=-a*p,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,g=a*p,x=o*u,_=o*p;t[0]=l*u,t[4]=x*c-g,t[8]=h*c+_,t[1]=l*p,t[5]=_*c+h,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,g=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=_-h*p,t[8]=x*p+g,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*p+x,t[10]=h-_*p}else if(e.order==="XZY"){let h=a*l,g=a*c,x=o*l,_=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+_,t[5]=a*u,t[9]=g*p-x,t[2]=x*p-g,t[6]=o*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Wm)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ci.crossVectors(i,Tn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ci.crossVectors(i,Tn)),Ci.normalize(),Ca.crossVectors(Tn,Ci),s[0]=Ci.x,s[4]=Ca.x,s[8]=Tn.x,s[1]=Ci.y,s[5]=Ca.y,s[9]=Tn.y,s[2]=Ci.z,s[6]=Ca.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],g=i[13],x=i[2],_=i[6],f=i[10],m=i[14],v=i[3],E=i[7],S=i[11],C=i[15],A=s[0],y=s[4],T=s[8],B=s[12],k=s[1],W=s[5],G=s[9],re=s[13],I=s[2],Z=s[6],ne=s[10],te=s[14],fe=s[3],oe=s[7],de=s[11],P=s[15];return r[0]=a*A+o*k+l*I+c*fe,r[4]=a*y+o*W+l*Z+c*oe,r[8]=a*T+o*G+l*ne+c*de,r[12]=a*B+o*re+l*te+c*P,r[1]=u*A+p*k+h*I+g*fe,r[5]=u*y+p*W+h*Z+g*oe,r[9]=u*T+p*G+h*ne+g*de,r[13]=u*B+p*re+h*te+g*P,r[2]=x*A+_*k+f*I+m*fe,r[6]=x*y+_*W+f*Z+m*oe,r[10]=x*T+_*G+f*ne+m*de,r[14]=x*B+_*re+f*te+m*P,r[3]=v*A+E*k+S*I+C*fe,r[7]=v*y+E*W+S*Z+C*oe,r[11]=v*T+E*G+S*ne+C*de,r[15]=v*B+E*re+S*te+C*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],g=e[14],x=e[3],_=e[7],f=e[11],m=e[15],v=l*g-c*h,E=o*g-c*p,S=o*h-l*p,C=a*g-c*u,A=a*h-l*u,y=a*p-o*u;return t*(_*v-f*E+m*S)-i*(x*v-f*C+m*A)+s*(x*E-_*C+m*y)-r*(x*S-_*A+f*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],g=e[11],x=e[12],_=e[13],f=e[14],m=e[15],v=t*o-i*a,E=t*l-s*a,S=t*c-r*a,C=i*l-s*o,A=i*c-r*o,y=s*c-r*l,T=u*_-p*x,B=u*f-h*x,k=u*m-g*x,W=p*f-h*_,G=p*m-g*_,re=h*m-g*f,I=v*re-E*G+S*W+C*k-A*B+y*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/I;return e[0]=(o*re-l*G+c*W)*Z,e[1]=(s*G-i*re-r*W)*Z,e[2]=(_*y-f*A+m*C)*Z,e[3]=(h*A-p*y-g*C)*Z,e[4]=(l*k-a*re-c*B)*Z,e[5]=(t*re-s*k+r*B)*Z,e[6]=(f*S-x*y-m*E)*Z,e[7]=(u*y-h*S+g*E)*Z,e[8]=(a*G-o*k+c*T)*Z,e[9]=(i*k-t*G-r*T)*Z,e[10]=(x*A-_*S+m*v)*Z,e[11]=(p*S-u*A-g*v)*Z,e[12]=(o*B-a*W-l*T)*Z,e[13]=(t*W-i*B+s*T)*Z,e[14]=(_*E-x*C-f*v)*Z,e[15]=(u*C-p*E+h*v)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,h=r*c,g=r*u,x=r*p,_=a*u,f=a*p,m=o*p,v=l*c,E=l*u,S=l*p,C=i.x,A=i.y,y=i.z;return s[0]=(1-(_+m))*C,s[1]=(g+S)*C,s[2]=(x-E)*C,s[3]=0,s[4]=(g-S)*A,s[5]=(1-(h+m))*A,s[6]=(f+v)*A,s[7]=0,s[8]=(x+E)*y,s[9]=(f-v)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,p=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=p,Bn.elements[9]*=p,Bn.elements[10]*=p,t.setFromRotationMatrix(Bn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=kn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(i-s),h=(t+e)/(t-e),g=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===kn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Os)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=kn,l=!1){let c=this.elements,u=2/(t-e),p=2/(i-s),h=-(t+e)/(t-e),g=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===kn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Os)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Io.prototype.isMatrix4=!0;var St=Io,ys=new J,Bn=new St,Hm=new J(0,0,0),Wm=new J(1,1,1),Ci=new J,Ca=new J,Tn=new J,bd=new St,Sd=new ei,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,Md=new J,vs=new ei,ui=new St,Ra=new J,dr=new J,qm=new J,Ym=new ei,Td=new J(1,0,0),wd=new J(0,1,0),Ed=new J(0,0,1),Ad={type:"added"},jm={type:"removed"},bs={type:"childadded",child:null},fc={type:"childremoved",child:null},Gt=class n extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new yi,i=new ei,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(dr,Ra,this.up):ui.lookAt(Ra,dr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ui),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),bs.child=e,this.dispatchEvent(bs),bs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new J(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Bm(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=If[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return rt.workingToColorSpace(rn.copy(this),e),Math.round(ot(rn.r*255,0,255))*65536+Math.round(ot(rn.g*255,0,255))*256+Math.round(ot(rn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Pt){rt.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Pa);let i=lc(Ri.h,Pa.h,t),s=lc(Ri.s,Pa.s,t),r=lc(Ri.l,Pa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ye;Ye.NAMES=If;var Cr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new J,di=new J,mc=new J,fi=new J,Ss=new J,Ms=new J,Cd=new J,gc=new J,xc=new J,_c=new J,yc=new At,vc=new At,bc=new At,gi=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zn.subVectors(s,t),di.subVectors(i,t),mc.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(di),l=zn.dot(mc),c=di.dot(di),u=di.dot(mc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,g=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yc.setScalar(0),vc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,i,s){return zn.subVectors(i,t),di.subVectors(e,t),zn.cross(di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),zn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,i),Ms.subVectors(r,i),gc.subVectors(e,i);let l=Ss.dot(gc),c=Ms.dot(gc);if(l<=0&&c<=0)return t.copy(i);xc.subVectors(e,s);let u=Ss.dot(xc),p=Ms.dot(xc);if(u>=0&&p<=u)return t.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ss,a);_c.subVectors(e,r);let g=Ss.dot(_c),x=Ms.dot(_c);if(x>=0&&g<=x)return t.copy(r);let _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ms,o);let f=u*x-g*p;if(f<=0&&p-u>=0&&g-x>=0)return Cd.subVectors(r,s),o=(p-u)/(p-u+(g-x)),t.copy(s).addScaledVector(Cd,o);let m=1/(f+_+h);return a=_*m,o=h*m,t.copy(i).addScaledVector(Ss,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),La.subVectors(this.max,fr),Ts.subVectors(e.a,fr),ws.subVectors(e.b,fr),Es.subVectors(e.c,fr),Pi.subVectors(ws,Ts),Ii.subVectors(Es,ws),Ji.subVectors(Ts,Es);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return!Sc(t,Ts,ws,Es,La)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,Ts,ws,Es,La))?!1:(Da.crossVectors(Pi,Ii),t=[Da.x,Da.y,Da.z],Sc(t,Ts,ws,Es,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new J,new J,new J,new J,new J,new J,new J,new J],Gn=new J,Ia=new Di,Ts=new J,ws=new J,Es=new J,Pi=new J,Ii=new J,Ji=new J,fr=new J,La=new J,Da=new J,$i=new J;function Sc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),u=i.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new J,ka=new Xe,Jm=0,zt=class extends Qn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.array)}};var Pr=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ir=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ft=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},$m=new Di,pr=new J,Mc=new J,es=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Mc)),this.expandByPoint(pr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Km=0,Dn=new St,Tc=new Gt,As=new J,wn=new Di,mr=new Di,Jt=new J,Nt=class n extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Um(e)?Ir:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(wn.min,mr.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,mr.max),wn.expandByPoint(Jt)):(wn.expandByPoint(mr.min),wn.expandByPoint(mr.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),Jt.add(As)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new J,l[B]=new J;let u=new J,p=new J,h=new J,g=new Xe,x=new Xe,_=new Xe,f=new J,m=new J;function v(B,k,W){c[B]=c[k]=c[W]=1,u.fromBufferAttribute(i,B),p.fromBufferAttribute(i,k),h.fromBufferAttribute(i,W),g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,k),_.fromBufferAttribute(r,W),p.sub(u),h.sub(u),x.sub(g),_.sub(g);let G=1/(x.x*_.y-_.x*x.y);isFinite(G)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(G),m.copy(h).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(G),o[B].add(f),o[k].add(f),o[W].add(f),l[B].add(m),l[k].add(m),l[W].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,k=E.length;B<k;++B){let W=E[B],G=W.start,re=W.count;for(let I=G,Z=G+re;I<Z;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new J,C=new J,A=new J,y=new J;function T(B){A.fromBufferAttribute(s,B),y.copy(A);let k=o[B];S.copy(k),S.sub(A.multiplyScalar(A.dot(k))).normalize(),C.crossVectors(y,k);let G=C.dot(l[B])<0?-1:1;a.setXYZW(B,S.x,S.y,S.z,G)}for(let B=0,k=i.count;B<k;++B)c[B]&&T(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,u=new J,p=new J;if(e)for(let h=0,g=e.count;h<g;h+=3){let x=e.getX(h+0),_=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),g=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*u;for(let m=0;m<u;m++)h[x++]=c[g++]}return new zt(h,u,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],g=e(h,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let g=c[p];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,g=p.length;h<g;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=os()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var un=new J,Vs=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?yl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.data.array)}},wc=new J,Qm=new J,e0=new qe,Vn=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wc.subVectors(i,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||e0.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},t0=0,ti=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=os(),this.name="",this.type="Material",this.blending=js,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cs,gr=new J,Rs=new J,Ps=new J,Is=new Xe,xr=new Xe,Lf=new St,Na=new J,_r=new J,Fa=new J,Pd=new Xe,Ec=new Xe,Id=new Xe,ni=class extends Gt{constructor(e=new Hn){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lr(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Vs(i,3,0,!1)),Cs.setAttribute("uv",new Vs(i,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new Xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Lf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Ps.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ua(Na.set(-.5,-.5,0),Ps,a,Rs,s,r),Ua(_r.set(.5,-.5,0),Ps,a,Rs,s,r),Ua(Fa.set(.5,.5,0),Ps,a,Rs,s,r),Pd.set(0,0),Ec.set(1,0),Id.set(1,1);let o=e.ray.intersectTriangle(Na,_r,Fa,!1,gr);if(o===null&&(Ua(_r.set(-.5,.5,0),Ps,a,Rs,s,r),Ec.set(0,1),o=e.ray.intersectTriangle(Na,Fa,_r,!1,gr),o===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:gi.getInterpolation(gr,Na,_r,Fa,Pd,Ec,Id,new Xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ua(n,e,t,i,s,r){Is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*Is.x-s*Is.y,xr.y=s*Is.x+r*Is.y):xr.copy(Is),n.copy(e),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(Lf)}var mi=new J,Ac=new J,Oa=new J,Ba=new J,Dr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ac.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),u=Math.abs(1-a*a),p,h,g,x;if(u>0)if(p=a*l-o,h=a*o-l,x=r*u,p>=0)if(h>=-x)if(h<=x){let _=1/u;p*=_,h*=_,g=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;else h<=-x?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+c):h<=x?(p=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ac).addScaledVector(Oa,h),g}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,g=e.z-a.z,x=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=i.x-a.x,v=i.y-a.y,E=i.z-a.z,S=Math.abs(l),C=Math.abs(c),A=Math.abs(u),y,T,B,k,W,G,re,I,Z,ne,te,fe;if(S>=C&&S>=A?(B=l,G=p,Z=x,fe=m,l>=0?(y=c,T=u,k=h,W=g,re=_,I=f,ne=v,te=E):(y=u,T=c,k=g,W=h,re=f,I=_,ne=E,te=v)):C>=A?(B=c,G=h,Z=_,fe=v,c>=0?(y=u,T=l,k=g,W=p,re=f,I=x,ne=E,te=m):(y=l,T=u,k=p,W=g,re=x,I=f,ne=m,te=E)):(B=u,G=g,Z=f,fe=E,u>=0?(y=l,T=c,k=p,W=h,re=x,I=_,ne=m,te=v):(y=c,T=l,k=h,W=p,re=_,I=x,ne=v,te=m)),B===0)return null;let oe=y/B,de=T/B,P=1/B,O=k-oe*G,U=W-de*G,N=re-oe*Z,X=I-de*Z,ue=ne-oe*fe,me=te-de*fe,he=ue*X-me*N,ve=O*me-U*ue,Ze=N*U-X*O;if(s){if(he<0||ve<0||Ze<0)return null}else if((he<0||ve<0||Ze<0)&&(he>0||ve>0||Ze>0))return null;let Ce=he+ve+Ze;if(Ce===0)return null;let Oe=P*(he*G+ve*Z+Ze*fe);return(Ce>0?Oe<0:Oe>0)?null:this.at(Oe/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new St,Ki=new Dr,za=new es,Dd=new J,Ga=new J,Va=new J,Ha=new J,Cc=new J,Wa=new J,kd=new J,Xa=new J,Ke=class extends Gt{constructor(e=new Nt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Cc.fromBufferAttribute(p,e),a?Wa.addScaledVector(Cc,u):Wa.addScaledVector(Cc.sub(t),u))}t.add(Wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(za.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(za,Dd)===null||Ki.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Ld.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let f=h[x],m=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let S=v,C=E;S<C;S+=3){let A=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);s=qa(this,m,e,i,c,u,p,A,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let f=x,m=_;f<m;f+=3){let v=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);s=qa(this,a,e,i,c,u,p,v,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let f=h[x],m=a[f.materialIndex],v=Math.max(f.start,g.start),E=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let S=v,C=E;S<C;S+=3){let A=S,y=S+1,T=S+2;s=qa(this,m,e,i,c,u,p,A,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let f=x,m=_;f<m;f+=3){let v=f,E=f+1,S=f+2;s=qa(this,a,e,i,c,u,p,v,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function n0(n,e,t,i,s,r,a,o){let l;if(e.side===pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zi,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function qa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ga),n.getVertexPosition(l,Va),n.getVertexPosition(c,Ha);let u=n0(n,e,t,i,Ga,Va,Ha,kd);if(u){let p=new J;gi.getBarycoord(kd,Ga,Va,Ha,p),s&&(u.uv=gi.getInterpolatedAttribute(s,o,l,c,p,new Xe)),r&&(u.uv1=gi.getInterpolatedAttribute(r,o,l,c,p,new Xe)),a&&(u.normal=gi.getInterpolatedAttribute(a,o,l,c,p,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new J,materialIndex:0};gi.getNormal(Ga,Va,Ha,h.normal),u.face=h,u.barycoord=p}return u}var po=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,u=$t,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=new es,i0=new Xe(.5,.5),Ya=new J,ki=class{constructor(e=new Vn,t=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],g=r[7],x=r[8],_=r[9],f=r[10],m=r[11],v=r[12],E=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-a,g-u,m-x,C-v).normalize(),s[1].setComponents(c+a,g+u,m+x,C+v).normalize(),s[2].setComponents(c+o,g+p,m+_,C+E).normalize(),s[3].setComponents(c-o,g-p,m-_,C-E).normalize(),i)s[4].setComponents(l,h,f,S).normalize(),s[5].setComponents(c-l,g-h,m-f,C-S).normalize();else if(s[4].setComponents(c-l,g-h,m-f,C-S).normalize(),t===kn)s[5].setComponents(c+l,g+h,m+f,C+S).normalize();else if(t===Os)s[5].setComponents(l,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=i0.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new St,mo=class n{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ki),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ki),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ts=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new St,kc=new Dr,ja=new es,Za=new J,Hs=class extends Gt{constructor(e=new Nt,t=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Fd.copy(s).invert(),kc.copy(e.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=h,_=g;x<_;x++){let f=c.getX(x);Za.fromBufferAttribute(p,f),Ud(Za,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=h,_=g;x<_;x++)Za.fromBufferAttribute(p,x),Ud(Za,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ud(n,e,t,i,s,r,a){let o=kc.distanceSqToPoint(n);if(o<t){let l=new J;kc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends fn{constructor(e=[],t=rs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},An=class extends fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends fn{constructor(e,t,i=Wn,s,r,a,o=$t,l=$t,c,u=_i,p=1){if(u!==_i&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends vi{constructor(e,t=Wn,i=rs,s,r,a=$t,o=$t,l,c=_i){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function x(_,f,m,v,E,S,C,A,y,T,B){let k=S/y,W=C/T,G=S/2,re=C/2,I=A/2,Z=y+1,ne=T+1,te=0,fe=0,oe=new J;for(let de=0;de<ne;de++){let P=de*W-re;for(let O=0;O<Z;O++){let U=O*k-G;oe[_]=U*v,oe[f]=P*E,oe[m]=I,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[f]=0,oe[m]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),p.push(O/y),p.push(1-de/T),te+=1}}for(let de=0;de<T;de++)for(let P=0;P<y;P++){let O=h+P+Z*de,U=h+P+Z*(de+1),N=h+(P+1)+Z*(de+1),X=h+(P+1)+Z*de;l.push(O,U,X),l.push(U,N,X),fe+=6}o.addGroup(g,fe,B),g+=fe,h+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xt=class n extends Nt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,p=Math.PI/2*e,h=t,g=2*p+h,x=i*2+r,_=s+1,f=new J,m=new J;for(let v=0;v<=x;v++){let E=0,S=0,C=0,A=0;if(v<=i){let B=v/i,k=B*Math.PI/2;S=-u-e*Math.cos(k),C=e*Math.sin(k),A=-e*Math.cos(k),E=B*p}else if(v<=i+r){let B=(v-i)/r;S=-u+B*t,C=e,A=0,E=p+B*h}else{let B=(v-i-r)/i,k=B*Math.PI/2;S=u+e*Math.sin(k),C=e*Math.cos(k),A=e*Math.sin(k),E=p+h+B*p}let y=Math.max(0,Math.min(1,E/g)),T=0;v===0?T=.5/s:v===x&&(T=-.5/s);for(let B=0;B<=s;B++){let k=B/s,W=k*Math.PI*2,G=Math.sin(W),re=Math.cos(W);m.x=-C*re,m.y=S,m.z=C*G,o.push(m.x,m.y,m.z),f.set(-C*re,A,C*G),f.normalize(),l.push(f.x,f.y,f.z),c.push(k+T,y)}if(v>0){let B=(v-1)*_;for(let k=0;k<s;k++){let W=B+k,G=B+k+1,re=v*_+k,I=v*_+k+1;a.push(W,G,re),a.push(G,I,re)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ur=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new J,u=new Xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let g=i+p/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],g=[],x=0,_=[],f=i/2,m=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(g,2));function v(){let S=new J,C=new J,A=0,y=(t-e)/i;for(let T=0;T<=r;T++){let B=[],k=T/r,W=k*(t-e)+e;for(let G=0;G<=s;G++){let re=G/s,I=re*l+o,Z=Math.sin(I),ne=Math.cos(I);C.x=W*Z,C.y=-k*i+f,C.z=W*ne,p.push(C.x,C.y,C.z),S.set(Z,y,ne).normalize(),h.push(S.x,S.y,S.z),g.push(re,1-k),B.push(x++)}_.push(B)}for(let T=0;T<s;T++)for(let B=0;B<r;B++){let k=_[B][T],W=_[B+1][T],G=_[B+1][T+1],re=_[B][T+1];(e>0||B!==0)&&(u.push(k,W,re),A+=3),(t>0||B!==r-1)&&(u.push(W,G,re),A+=3)}c.addGroup(m,A,0),m+=A}function E(S){let C=x,A=new Xe,y=new J,T=0,B=S===!0?e:t,k=S===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,f*k,0),h.push(0,k,0),g.push(.5,.5),x++;let W=x;for(let G=0;G<=s;G++){let I=G/s*l+o,Z=Math.cos(I),ne=Math.sin(I);y.x=B*ne,y.y=f*k,y.z=B*Z,p.push(y.x,y.y,y.z),h.push(0,k,0),A.x=Z*.5+.5,A.y=ne*.5*k+.5,g.push(A.x,A.y),x++}for(let G=0;G<s;G++){let re=C+G,I=W+G;S===!0?u.push(I,I+1,re):u.push(I+1,I,re),T+=3}c.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nn=class n extends en{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},go=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new J,S=new J,C=new J;for(let A=0;A<t.length;A+=3)g(t[A+0],E),g(t[A+1],S),g(t[A+2],C),l(E,S,C,v)}function l(v,E,S,C){let A=C+1,y=[];for(let T=0;T<=A;T++){y[T]=[];let B=v.clone().lerp(S,T/A),k=E.clone().lerp(S,T/A),W=A-T;for(let G=0;G<=W;G++)G===0&&T===A?y[T][G]=B:y[T][G]=B.clone().lerp(k,G/W)}for(let T=0;T<A;T++)for(let B=0;B<2*(A-T)-1;B++){let k=Math.floor(B/2);B%2===0?(h(y[T][k+1]),h(y[T+1][k]),h(y[T][k])):(h(y[T][k+1]),h(y[T+1][k+1]),h(y[T+1][k]))}}function c(v){let E=new J;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function u(){let v=new J;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=f(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;a.push(S,1-C)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let E=a[v+0],S=a[v+2],C=a[v+4],A=Math.max(E,S,C),y=Math.min(E,S,C);A>.9&&y<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function g(v,E){let S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function x(){let v=new J,E=new J,S=new J,C=new J,A=new Xe,y=new Xe,T=new Xe;for(let B=0,k=0;B<r.length;B+=9,k+=6){v.set(r[B+0],r[B+1],r[B+2]),E.set(r[B+3],r[B+4],r[B+5]),S.set(r[B+6],r[B+7],r[B+8]),A.set(a[k+0],a[k+1]),y.set(a[k+2],a[k+3]),T.set(a[k+4],a[k+5]),C.copy(v).add(E).add(S).divideScalar(3);let W=f(C);_(A,k+0,v,W),_(y,k+2,E,W),_(T,k+4,S,W)}}function _(v,E,S,C){C<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=C/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Or=class n extends go{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ni=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,h=t/l,g=[],x=[],_=[],f=[];for(let m=0;m<u;m++){let v=m*h-a;for(let E=0;E<c;E++){let S=E*p-r;x.push(S,-v,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,S=v+c*(m+1),C=v+1+c*(m+1),A=v+1+c*m;g.push(E,S,A),g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ft=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new J,h=new J,g=[],x=[],_=[],f=[];for(let m=0;m<=i;m++){let v=[],E=m/i,S=a+E*o,C=e*Math.cos(S),A=Math.sqrt(e*e-C*C),y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let B=T/t,k=s+B*r;p.x=-A*Math.cos(k),p.y=C,p.z=A*Math.sin(k),x.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),f.push(B+y,1-E),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let E=u[m][v+1],S=u[m][v],C=u[m+1][v],A=u[m+1][v+1];(m!==0||a>0)&&g.push(E,S,A),(m!==i-1||l<Math.PI)&&g.push(S,C,A)}this.setIndex(g),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],h=new J,g=new J,x=new J;for(let _=0;_<=i;_++){let f=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;g.x=(e+t*Math.cos(f))*Math.cos(v),g.y=(e+t*Math.cos(f))*Math.sin(v),g.z=t*Math.sin(f),c.push(g.x,g.y,g.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),x.subVectors(g,h).normalize(),u.push(x.x,x.y,x.z),p.push(m/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=s;f++){let m=(s+1)*_+f-1,v=(s+1)*(_-1)+f-1,E=(s+1)*(_-1)+f,S=(s+1)*_+f;l.push(m,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Od(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=ls(n[t]);for(let s in i)e[s]=i[s]}return e}function Od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function s0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Df={clone:ls,merge:an},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vn=class extends ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_o=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-i;break;case Dc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*i-t;break;case Dc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),_=x*x,f=_*x,m=-h*f+2*h*_-h*x,v=(1+h)*f+(-1.5-2*h)*_+(-.5+h)*x+1,E=(-1-g)*f+(1.5+g)*_+.5*x,S=g*f-g*_;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+v*a[c+C]+E*a[l+C]+S*a[p+C];return r}},bo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},So=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Fi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let x=(i-t)/(s-t),_=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*x;return r}let h=o*2,g=e-1;for(let x=0;x!==o;++x){let _=a[c+x],f=a[l+x],m=g*h+x*2,v=p[m],E=p[m+1],S=e*h+x*2,C=u[S],A=u[S+1],y=l0(i,t,v,C,s);r[x]=kf(y,_,E,A,f)}return r}};function kf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function o0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function l0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=kf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=o0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ja(e.settings)&&(i.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ja(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ja(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,h=p-i,g=p+i;for(let x=0;x!==i;++x){let _=t[p+x];if(_!==t[h+x]||_!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,h=a*i;for(let g=0;g!==i;++g)t[h+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function zd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=co;var Ui=class extends Rn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=vr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="color";var wo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};wo.prototype.ValueTypeName="number";var Eo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=vr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Ao.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let g=c[p],x=c[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Co,Ro=class{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Bi{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rc=new St,Gd=new J,Vd=new J,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$a=new J,Ka=new ei,$n=new J,Gr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Ka,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ka,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($a,Ka,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ka,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new J,Hd=new Xe,Wd=new Xe,Qt=class extends Gr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Wd),t.subVectors(Wd,Hd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nc=class extends Ws{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vr=class extends Bi{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fc=class extends Ws{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Bi{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hr=class extends Gr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends Ws{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Bi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xr=class extends Bi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ds=-90,ks=1,qs=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Ds,ks,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Ds,ks,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Ds,ks,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Ds,ks,e,t);o.layers=this.layers,this.add(o);let l=new Qt(Ds,ks,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Ds,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Po=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",c0=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",h0="[^"+dh.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",fh),d0=/(WCOD+)?/.source.replace("WCOD",h0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),m0=new RegExp("^"+u0+d0+f0+p0+"$"),g0=["material","materials","bones","map"],Oc=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Oc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var yh=class yh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};yh.prototype.isMatrix2=!0;var Bc=yh;function ph(n,e,t,i){let s=x0(i);switch(t){case ih:return n*e;case rh:return n*e/s.components*s.byteLength;case Bo:return n*e/s.components*s.byteLength;case Vi:return n*e*2/s.components*s.byteLength;case zo:return n*e*2/s.components*s.byteLength;case sh:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case Go:return n*e*4/s.components*s.byteLength;case Yr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Xo:return Math.max(n,16)*Math.max(e,8)/4;case Vo:case Wo:return Math.max(n,8)*Math.max(e,8)/2;case qo:case Yo:case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:case $r:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kr:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(n){switch(n){case bn:case Qc:return{byteLength:1,components:1};case Js:case eh:case qn:return{byteLength:2,components:1};case Uo:case Oo:return{byteLength:2,components:4};case Wn:case Fo:case Xn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ip(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function T0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((g,x)=>g.start-x.start);let h=0;for(let g=1;g<p.length;g++){let x=p[h],_=p[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,p[h]=_)}p.length=h+1;for(let g=0,x=p.length;g<x;g++){let _=p[g];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
}`,Mg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:w0,alphahash_pars_fragment:E0,alphamap_fragment:A0,alphamap_pars_fragment:C0,alphatest_fragment:R0,alphatest_pars_fragment:P0,aomap_fragment:I0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:k0,begin_vertex:N0,beginnormal_vertex:F0,bsdfs:U0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:H0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:j0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:$0,emissivemap_fragment:K0,emissivemap_pars_fragment:Q0,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:vg,lights_physical_fragment:bg,lights_physical_pars_fragment:Sg,lights_fragment_begin:Mg,lights_fragment_maps:Tg,lights_fragment_end:wg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:kg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Ug,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Hg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:Qg,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:_x,transmission_pars_fragment:yx,uv_pars_fragment:vx,uv_pars_vertex:bx,uv_vertex:Sx,worldpos_vertex:Mx,background_vert:Tx,background_frag:wx,backgroundCube_vert:Ex,backgroundCube_frag:Ax,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Dx,equirect_vert:kx,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ux,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:jx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:$x,points_vert:Kx,points_frag:Qx,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},Ee={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ai={basic:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:an([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:an([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:an([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:an([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:an([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:an([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:an([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:an([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:an([Ee.common,Ee.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:an([Ee.lights,Ee.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ai.physical={uniforms:an([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var vl={r:0,b:0,g:0},s_=new St,sp=new qe;sp.set(-1,0,0,0,1,0,0,0,1);function r_(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function g(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function x(v){let E=!1,S=g(v);S===null?f(a,o):S&&S.isColor&&(f(S,1),E=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,E){let S=g(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ke(new Dt(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:ls(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=rt.getTransfer(S.colorSpace)!==pt,(u!==S||p!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ke(new Ni(2,2),new ii({name:"BackgroundMaterial",uniforms:ls(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=rt.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,E){v.getRGB(vl,uh(n)),t.buffers.color.setClear(vl.r,vl.g,vl.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:x,addToRenderList:_,dispose:m}}function a_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(W,G,re,I,Z){let ne=!1,te=p(W,I,re,G);r!==te&&(r=te,c(r.object)),ne=g(W,I,re,Z),ne&&x(W,I,re,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,S(W,G,re,I),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function u(W){return n.deleteVertexArray(W)}function p(W,G,re,I){let Z=I.wireframe===!0,ne=i[G.id];ne===void 0&&(ne={},i[G.id]=ne);let te=W.isInstancedMesh===!0?W.id:0,fe=ne[te];fe===void 0&&(fe={},ne[te]=fe);let oe=fe[re.id];oe===void 0&&(oe={},fe[re.id]=oe);let de=oe[Z];return de===void 0&&(de=h(l()),oe[Z]=de),de}function h(W){let G=[],re=[],I=[];for(let Z=0;Z<t;Z++)G[Z]=0,re[Z]=0,I[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:re,attributeDivisors:I,object:W,attributes:{},index:null}}function g(W,G,re,I){let Z=r.attributes,ne=G.attributes,te=0,fe=re.getAttributes();for(let oe in fe)if(fe[oe].location>=0){let P=Z[oe],O=ne[oe];if(O===void 0&&(oe==="instanceMatrix"&&W.instanceMatrix&&(O=W.instanceMatrix),oe==="instanceColor"&&W.instanceColor&&(O=W.instanceColor)),P===void 0||P.attribute!==O||O&&P.data!==O.data)return!0;te++}return r.attributesNum!==te||r.index!==I}function x(W,G,re,I){let Z={},ne=G.attributes,te=0,fe=re.getAttributes();for(let oe in fe)if(fe[oe].location>=0){let P=ne[oe];P===void 0&&(oe==="instanceMatrix"&&W.instanceMatrix&&(P=W.instanceMatrix),oe==="instanceColor"&&W.instanceColor&&(P=W.instanceColor));let O={};O.attribute=P,P&&P.data&&(O.data=P.data),Z[oe]=O,te++}r.attributes=Z,r.attributesNum=te,r.index=I}function _(){let W=r.newAttributes;for(let G=0,re=W.length;G<re;G++)W[G]=0}function f(W){m(W,0)}function m(W,G){let re=r.newAttributes,I=r.enabledAttributes,Z=r.attributeDivisors;re[W]=1,I[W]===0&&(n.enableVertexAttribArray(W),I[W]=1),Z[W]!==G&&(n.vertexAttribDivisor(W,G),Z[W]=G)}function v(){let W=r.newAttributes,G=r.enabledAttributes;for(let re=0,I=G.length;re<I;re++)G[re]!==W[re]&&(n.disableVertexAttribArray(re),G[re]=0)}function E(W,G,re,I,Z,ne,te){te===!0?n.vertexAttribIPointer(W,G,re,Z,ne):n.vertexAttribPointer(W,G,re,I,Z,ne)}function S(W,G,re,I){_();let Z=I.attributes,ne=re.getAttributes(),te=G.defaultAttributeValues;for(let fe in ne){let oe=ne[fe];if(oe.location>=0){let de=Z[fe];if(de===void 0&&(fe==="instanceMatrix"&&W.instanceMatrix&&(de=W.instanceMatrix),fe==="instanceColor"&&W.instanceColor&&(de=W.instanceColor)),de!==void 0){let P=de.normalized,O=de.itemSize,U=e.get(de);if(U===void 0)continue;let N=U.buffer,X=U.type,ue=U.bytesPerElement,me=X===n.INT||X===n.UNSIGNED_INT||de.gpuType===Fo;if(de.isInterleavedBufferAttribute){let he=de.data,ve=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ze=de.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ce=0;Ce<oe.locationSize;Ce++)m(oe.location+Ce,he.meshPerAttribute);W.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ce=0;Ce<oe.locationSize;Ce++)f(oe.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,N);for(let Ce=0;Ce<oe.locationSize;Ce++)E(oe.location+Ce,O/oe.locationSize,X,P,ve*ue,(Ze+O/oe.locationSize*Ce)*ue,me)}else{if(de.isInstancedBufferAttribute){for(let he=0;he<oe.locationSize;he++)m(oe.location+he,de.meshPerAttribute);W.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let he=0;he<oe.locationSize;he++)f(oe.location+he);n.bindBuffer(n.ARRAY_BUFFER,N);for(let he=0;he<oe.locationSize;he++)E(oe.location+he,O/oe.locationSize,X,P,O*ue,O/oe.locationSize*he*ue,me)}}else if(te!==void 0){let P=te[fe];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(oe.location,P);break;case 3:n.vertexAttrib3fv(oe.location,P);break;case 4:n.vertexAttrib4fv(oe.location,P);break;default:n.vertexAttrib1fv(oe.location,P)}}}}v()}function C(){B();for(let W in i){let G=i[W];for(let re in G){let I=G[re];for(let Z in I){let ne=I[Z];for(let te in ne)u(ne[te].object),delete ne[te];delete I[Z]}}delete i[W]}}function A(W){if(i[W.id]===void 0)return;let G=i[W.id];for(let re in G){let I=G[re];for(let Z in I){let ne=I[Z];for(let te in ne)u(ne[te].object),delete ne[te];delete I[Z]}}delete i[W.id]}function y(W){for(let G in i){let re=i[G];for(let I in re){let Z=re[I];if(Z[W.id]===void 0)continue;let ne=Z[W.id];for(let te in ne)u(ne[te].object),delete ne[te];delete Z[W.id]}}}function T(W){for(let G in i){let re=i[G],I=W.isInstancedMesh===!0?W.id:0,Z=re[I];if(Z!==void 0){for(let ne in Z){let te=Z[ne];for(let fe in te)u(te[fe].object),delete te[fe];delete Z[ne]}delete re[I],Object.keys(re).length===0&&delete i[G]}}}function B(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function o_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Yn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==bn&&y!==Xn&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:C,samples:A}}function c_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Vn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||i!==0||s;return s=h,i=p.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,g){let x=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,m=n.get(p);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let v=r?0:i,E=v*4,S=m.clippingState||null;l.value=S,S=u(x,h,E,g);for(let C=0;C!==E;++C)S[C]=t[C];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,g,x){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let m=g+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,S=g;E!==_;++E,S+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var ta=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:is});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=dn),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ff=256,h_=3,u_=20,rp=256,ap=16,d_=3,f_=new J,p_=new Ye,Sl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Ke(new Dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=f_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(p_));let f=new qs(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ff,Cf(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Zs?this._setSize(e.image.length===0?Ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Uf(e,!1,!1),i=Math.log2(e)-h_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rs||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m_(),this._integrationMaterial=g_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ap);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-d_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Uf(n,e,t){return new ta(n,{minFilter:bi,generateMipmaps:e,type:qn,colorSpace:br,depthBuffer:t})}function na(n,e,t){return new ii({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:pn,blending:is,depthTest:!1,depthWrite:!1})}function m_(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function g_(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function x_(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u_}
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
	`)}function Of(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function __(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===Do||g===ko)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let _=new ta(x.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,x=g===Do||g===ko,_=g===rs||g===Zs;if(x||_){let f=t.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Sl(n)),f=x?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let v=h.image;return x&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Sl(n)),f=x?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,g){return g===Do?h.mapping=rs:g===ko&&(h.mapping=Zs),h}function l(h){let g=0,x=6;for(let _=0;_<x;_++)h[_]!==void 0&&g++;return g===x}function c(h){let g=h.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function y_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yr("WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let f in _)e.update(_[f],n.ARRAY_BUFFER)}function p(x){let _=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,E=f.count>=65535?Ir:Pr,S=new E(Math.ceil(v/3)*6,1),C=S.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,B=0;T<v;T+=3){let k=y[T+0],W=y[T+1],G=y[T+2];C[B++]=k,C[B++]=W,C[B++]=W,C[B++]=G,C[B++]=G,C[B++]=k}}else{m=f.version;for(let y=0,T=0;y<v;y+=3){let B=y+0,k=y+1,W=y+2;C[T++]=B,C[T++]=k,C[T++]=k,C[T++]=W,C[T++]=W,C[T++]=B}}S.version=m;let A=r.get(x);A&&e.remove(A),r.set(x,S)}function h(x){let _=r.get(x);if(_){let f=x.index;f!==null&&_.version<f.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function b_(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*a),t.update(h,i,1)}function c(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,p*a,g),t.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,g);let _=0;for(let f=0;f<g;f++)_+=h[f];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let B=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;g===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*C*4*p),y=new Er(A,S,C,p);y.type=Xn,y.needsUpdate=!0;let T=E*4;for(let k=0;k<p;k++){let W=f[k],G=m[k],re=v[k],I=S*C*4*k;for(let Z=0;Z<W.count;Z++){let ne=Z*T;g===!0&&(s.fromBufferAttribute(W,Z),A[I+ne+0]=s.x,A[I+ne+1]=s.y,A[I+ne+2]=s.z,A[I+ne+3]=0),x===!0&&(s.fromBufferAttribute(G,Z),A[I+ne+4]=s.x,A[I+ne+5]=s.y,A[I+ne+6]=s.z,A[I+ne+7]=0),_===!0&&(s.fromBufferAttribute(re,Z),A[I+ne+8]=s.x,A[I+ne+9]=s.y,A[I+ne+10]=s.z,A[I+ne+11]=re.itemSize===4?s.w:1)}}h={count:p,texture:y,size:new Xe(S,C)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function T_(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var w_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function E_(n,e,t,i,s,r){let a=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Nt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let p=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ke(u,p),g=new Hr(-1,1,1,-1,0,1),x=null,_=null,f=!1,m,v=null,E=[],S=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(C,A)}},this.setEffects=function(C){E=C,S=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new En(A,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new En(A,y,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(B=>B.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new vi(A,y),r===!0&&(c.format=Si,c.type=as)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let B=0;B<E.length;B++){let k=E[B];k.setSize&&k.setSize(A,y),T&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(C,A){if(f||C.toneMapping===si&&E.length===0)return!1;if(v=A,A!==null){let y=A.width,T=A.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return S===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=si,!0},this.hasRenderPass=function(){return S},this.end=function(C,A){C.toneMapping=m,f=!0;let y=a,T=o;for(let B=0;B<E.length;B++){let k=E[B];k.enabled!==!1&&(k.render(C,T,y,A),k.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(x!==C.outputColorSpace||_!==C.toneMapping){x=C.outputColorSpace,_=C.toneMapping,p.defines={},rt.getTransfer(x)===pt&&(p.defines.SRGB_TRANSFER="");let B=w_[_];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(v),C.render(h,g),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var op=new fn,lp=new vi(1,1),cp=new Nr(1),hp=new Er,up=new fo,dp=new kr,zf=[],Gf=[],Vf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function Ks(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),Yt(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Hf.set(i),n.uniformMatrix3fv(this.addr,!1,Hf),Yt(t,i)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),Yt(t,i)}}function k_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function O_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function wl(n){return n.version===0&&(n.compareFunction=lh,n.needsUpdate=!0),n}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wl(lp):r=op,t.setTexture2D(e||r,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||up,s)}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wl(cp):r=dp,t.setTextureCube(e||r,s)}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hp,s)}function q_(n){switch(n){case 5126:return A_;case 35664:return C_;case 35665:return R_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return k_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return U_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Y_(n,e){n.uniform1fv(this.addr,e)}function j_(n,e){let t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function Z_(n,e){let t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function J_(n,e){let t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function $_(n,e){let t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K_(n,e){let t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Q_(n,e){let t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ey(n,e){n.uniform1iv(this.addr,e)}function ty(n,e){n.uniform2iv(this.addr,e)}function ny(n,e){n.uniform3iv(this.addr,e)}function iy(n,e){n.uniform4iv(this.addr,e)}function sy(n,e){n.uniform1uiv(this.addr,e)}function ry(n,e){n.uniform2uiv(this.addr,e)}function ay(n,e){n.uniform3uiv(this.addr,e)}function oy(n,e){n.uniform4uiv(this.addr,e)}function ly(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wl(lp):a=op;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cy(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||up,r[a])}function hy(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wl(cp):a=dp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function uy(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hp,r[a])}function dy(n){switch(n){case 5126:return Y_;case 35664:return j_;case 35665:return Z_;case 35666:return J_;case 35674:return $_;case 35675:return K_;case 35676:return Q_;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}var Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},Mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Xf(n,e){n.seq.push(e),n.map[e.id]=e}function fy(n,e,t){let i=n.name,s=i.length;for(vh.lastIndex=0;;){let r=vh.exec(i),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xf(t,c===void 0?new Sh(o,n,e):new Mh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Th(o),Xf(t,p)),t=p}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function qf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var py=37297,my=0;function gy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yf=new qe;function xy(n){rt._getMatrix(Yf,rt.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Sr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gy(n.getShaderSource(e),o)}else return r}function _y(n,e){let t=xy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[jc]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Zc]:"Custom"};function vy(n,e){let t=yy[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new J;function by(){rt.getLuminanceCoefficients(bl);let n=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function My(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ty(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ea(n){return n!==""}function Zf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(n){return n.replace(wy,Ey)}function Ey(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(Ay,Cy)}function Cy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ry={[ns]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Py(n){return Ry[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iy={[Zs]:"ENVMAP_MODE_REFRACTION"};function Ly(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ny(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Py(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ly(t),p=ky(t),h=Sy(t),g=My(r),x=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),f.length>0&&(f+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),f=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?tt.tonemapping_pars_fragment:"",t.toneMapping!==si?vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,_y("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=wh(a),a=Zf(a,t),a=Jf(a,t),o=wh(o),o=Zf(o,t),o=Jf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+_+a,E=m+f+o,S=qf(s,s.VERTEX_SHADER,v),C=qf(s,s.FRAGMENT_SHADER,E);s.attachShader(x,S),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(k){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(S)||"",re=s.getShaderInfoLog(C)||"",I=W.trim(),Z=G.trim(),ne=re.trim(),te=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,C);else{let oe=jf(s,S,"vertex"),de=jf(s,C,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+I+`
`+oe+`
`+de)}else I!==""?Ge("WebGLProgram: Program Info Log:",I):(Z===""||ne==="")&&(fe=!1);fe&&(k.diagnostics={runnable:te,programLog:I,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ne,prefix:f}})}s.deleteShader(S),s.deleteShader(C),y=new $s(s,x),T=Ty(s,x)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,py)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=my++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=C,this}var Fy=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ah(e),t.set(e,i)),i}},Ah=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function Uy(n){return n===Vi||n===$r||n===Kr}function Oy(n,e,t,i,s,r){let a=new Ar,o=new Eh,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,B,k,W,G){let re=k.fog,I=W.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,te=e.get(y.envMap||Z,ne),fe=h[y.type],oe=i.precision;y.precision!==null&&(oe=i.getMaxPrecision(y.precision),oe!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",oe,"instead."));let de=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,P=de!==void 0?de.length:0,O=0;I.morphAttributes.position!==void 0&&(O=1),I.morphAttributes.normal!==void 0&&(O=2),I.morphAttributes.color!==void 0&&(O=3);let U,N,X,ue;if(fe){let we=ai[fe];U=we.vertexShader,N=we.fragmentShader}else{U=y.vertexShader,N=y.fragmentShader;let we=o.getVertexShaderStage(y),gt=o.getFragmentShaderStage(y);o.update(y,we,gt),X=we.id,ue=gt.id}let me=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),ve=W.isInstancedMesh===!0,Ze=W.isBatchedMesh===!0,Ce=!!y.map,Oe=!!y.matcap,ze=!!te,Je=ze&&te.isPMREMTexture===!0,lt=!!y.aoMap,Et=!!y.lightMap,mt=!!y.bumpMap&&y.wireframe===!1,ct=!!y.normalMap,Wt=!!y.displacementMap,Lt=!!y.emissiveMap,xn=!!y.metalnessMap,cn=!!y.roughnessMap,_n=y.anisotropy>0,q=y.clearcoat>0,yn=y.diffuseRoughness>0,yt=y.dispersion>0,vt=y.retroreflectivity>0,Me=y.iridescence>0,kt=y.sheen>0,Be=y.transmission>0,We=_n&&!!y.anisotropyMap,R=q&&!!y.clearcoatMap,b=q&&!!y.clearcoatNormalMap,$=q&&!!y.clearcoatRoughnessMap,w=yn&&!!y.diffuseRoughnessMap,D=Me&&!!y.iridescenceMap,z=Me&&!!y.iridescenceThicknessMap,H=kt&&!!y.sheenColorMap,Y=kt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ce=!!y.specularColorMap,L=!!y.specularIntensityMap,ie=Be&&!!y.transmissionMap,se=Be&&!!y.thicknessMap,_e=!!y.gradientMap,ge=!!y.alphaMap,ye=y.alphaTest>0,Ne=!!y.alphaHash,et=!!y.extensions,xe=si;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(xe=n.toneMapping);let Ue=Je?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,Qe={shaderID:fe,shaderType:y.type,shaderName:y.name,vertexShader:U,fragmentShader:N,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:oe,batching:Ze,batchingColor:Ze&&W._colorsTexture!==null,instancing:ve,instancingColor:ve&&W.instanceColor!==null,instancingMorph:ve&&W.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ce,matcap:Oe,envMap:ze,envMapMode:ze&&te.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ue.length-1:null,envMapSize:Je?Ue[0].width:null,aoMap:lt,lightMap:Et,bumpMap:mt,normalMap:ct,displacementMap:Wt,emissiveMap:Lt,normalMapObjectSpace:ct&&y.normalMapType===xf,normalMapTangentSpace:ct&&y.normalMapType===_l,packedNormalMap:ct&&y.normalMapType===_l&&Uy(y.normalMap.format),metalnessMap:xn,roughnessMap:cn,anisotropy:_n,anisotropyMap:We,clearcoat:q,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:yn,diffuseRoughnessMap:w,dispersion:yt,retroreflection:vt,iridescence:Me,iridescenceMap:D,iridescenceThicknessMap:z,sheen:kt,sheenColorMap:H,sheenRoughnessMap:Y,specularMap:ee,specularColorMap:ce,specularIntensityMap:L,transmission:Be,transmissionMap:ie,thicknessMap:se,gradientMap:_e,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:Ne,combine:y.combine,mapUv:Ce&&g(y.map.channel),aoMapUv:lt&&g(y.aoMap.channel),lightMapUv:Et&&g(y.lightMap.channel),bumpMapUv:mt&&g(y.bumpMap.channel),normalMapUv:ct&&g(y.normalMap.channel),displacementMapUv:Wt&&g(y.displacementMap.channel),emissiveMapUv:Lt&&g(y.emissiveMap.channel),metalnessMapUv:xn&&g(y.metalnessMap.channel),roughnessMapUv:cn&&g(y.roughnessMap.channel),anisotropyMapUv:We&&g(y.anisotropyMap.channel),clearcoatMapUv:R&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:w&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:D&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:z&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:H&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(y.sheenRoughnessMap.channel),specularMapUv:ee&&g(y.specularMap.channel),specularColorMapUv:ce&&g(y.specularColorMap.channel),specularIntensityMapUv:L&&g(y.specularIntensityMap.channel),transmissionMapUv:ie&&g(y.transmissionMap.channel),thicknessMapUv:se&&g(y.thicknessMap.channel),alphaMapUv:ge&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ct||_n),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!I.attributes.uv&&(Ce||ge),fog:!!re,useFog:y.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ct===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:O,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ce&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&rt.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fn,flipSided:y.side===pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)T.push(B),T.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(f(T,y),m(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function f(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let T=h[y.type],B;if(T){let k=ai[T];B=Df.clone(k.uniforms)}else B=y.uniforms;return B}function E(y,T){let B=u.get(T);return B!==void 0?++B.usedTimes:(B=new Ny(n,T,y,s),c.push(B),u.set(T,B)),B}function S(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function By(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ep(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,_,f,m){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:f,group:m},n[e]=v):(v.id=h.id,v.object=h,v.geometry=g,v.material=x,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=f,v.group=m),e++,v}function l(h,g,x,_,f,m,v){v.reversedDepth===!0&&(f=-f);let E=o(h,g,x,_,f,m);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(h,g,x,_,f,m){let v=o(h,g,x,_,f,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,g){t.length>1&&t.sort(h||zy),i.length>1&&i.sort(g||Qf),s.length>1&&s.sort(g||Qf)}function p(){for(let h=e,g=n.length;h<g;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function Gy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ep,n.set(i,[a])):s>=r.length?(a=new ep,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Ye};break;case"SpotLight":t={position:new J,direction:new J,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Hy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wy=0;function Xy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qy(n){let e=new Vy,t=Hy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let s=new J,r=new St,a=new St;function o(c){let u=0,p=0,h=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let g=0,x=0,_=0,f=0,m=0,v=0,E=0,S=0,C=0,A=0,y=0,T=0,B=0,k=0;c.sort(Xy);for(let G=0,re=c.length;G<re;G++){let I=c[G],Z=I.color,ne=I.intensity,te=I.distance,fe=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vi?fe=I.shadow.map.texture:fe=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=Z.r*ne,p+=Z.g*ne,h+=Z.b*ne;else if(I.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(I.sh.coefficients[oe],ne);k++}else if(I.isSunLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let de=I.shadow,P=t.get(I);P.shadowIntensity=de.intensity,P.shadowBias=de.bias,P.shadowNormalBias=de.normalBias,P.shadowRadius=de.radius,P.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),i.sunShadow[x]=P,i.sunShadowMap[x]=fe;let O=de.getViewportCount();for(let U=0;U<O;U++)i.sunShadowMatrix[_+U]=de.getMatrix(U),i.sunShadowCascade[_+U]=de._cascadeData[U];_+=O,x++}i.sun[g]=oe,g++}else if(I.isDirectionalLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let de=I.shadow,P=t.get(I);P.shadowIntensity=de.intensity,P.shadowBias=de.bias,P.shadowNormalBias=de.normalBias,P.shadowRadius=de.radius,P.shadowMapSize=de.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=fe,i.directionalShadowMatrix[f]=I.shadow.matrix,C++}i.directional[f]=oe,f++}else if(I.isSpotLight){let oe=e.get(I);oe.position.setFromMatrixPosition(I.matrixWorld),oe.color.copy(Z).multiplyScalar(ne),oe.distance=te,oe.coneCos=Math.cos(I.angle),oe.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),oe.decay=I.decay,i.spot[v]=oe;let de=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,de.updateMatrices(I),I.castShadow&&B++),i.spotLightMatrix[v]=de.matrix,I.castShadow){let P=t.get(I);P.shadowIntensity=de.intensity,P.shadowBias=de.bias,P.shadowNormalBias=de.normalBias,P.shadowRadius=de.radius,P.shadowMapSize=de.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=fe,y++}v++}else if(I.isRectAreaLight){let oe=e.get(I);oe.color.copy(Z).multiplyScalar(ne),oe.halfWidth.set(I.width*.5,0,0),oe.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=oe,E++}else if(I.isPointLight){let oe=e.get(I);if(oe.color.copy(I.color).multiplyScalar(I.intensity),oe.distance=I.distance,oe.decay=I.decay,I.castShadow){let de=I.shadow,P=t.get(I);P.shadowIntensity=de.intensity,P.shadowBias=de.bias,P.shadowNormalBias=de.normalBias,P.shadowRadius=de.radius,P.shadowMapSize=de.mapSize,P.shadowCameraNear=de.camera.near,P.shadowCameraFar=de.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=fe,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=oe,m++}else if(I.isHemisphereLight){let oe=e.get(I);oe.skyColor.copy(I.color).multiplyScalar(ne),oe.groundColor.copy(I.groundColor).multiplyScalar(ne),i.hemi[S]=oe,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let W=i.hash;(W.sunLength!==g||W.directionalLength!==f||W.pointLength!==m||W.spotLength!==v||W.rectAreaLength!==E||W.hemiLength!==S||W.numSunShadows!==x||W.numDirectionalShadows!==C||W.numPointShadows!==A||W.numSpotShadows!==y||W.numSpotMaps!==T||W.numLightProbes!==k)&&(i.sun.length=g,i.directional.length=f,i.spot.length=v,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-B,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=k,W.sunLength=g,W.directionalLength=f,W.pointLength=m,W.spotLength=v,W.rectAreaLength=E,W.hemiLength=S,W.numSunShadows=x,W.numDirectionalShadows=C,W.numPointShadows=A,W.numSpotShadows=y,W.numSpotMaps=T,W.numLightProbes=k,i.version=Wy++)}function l(c,u){let p=0,h=0,g=0,x=0,_=0,f=0,m=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let C=i.sun[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),p++}else if(S.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(S.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function tp(n){let e=new qy(n),t=[],i=[],s=[];function r(p){u.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tp(n),e.set(s,[o])):r>=a.length?(o=new tp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,Jy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],$y=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],np=new St,Qr=new J,bh=new J;function Ky(n,e,t){let i=new ki,s=new Xe,r=new Xe,a=new At,o=new _o,l=new yo,c={},u=t.maxTextureSize,p={[zi]:pn,[pn]:zi,[Fn]:Fn},h=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:jy,fragmentShader:Zy}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let m=this.type;this.render=function(A,y,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Yd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let B=n.getRenderTarget(),k=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),G=n.state;G.setBlending(is),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let re=m!==this.type;re&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Z=>Z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Z=A.length;I<Z;I++){let ne=A[I],te=ne.shadow;if(te===void 0){Ge("WebGLShadowMap:",ne,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let fe=te.getFrameExtents();s.multiply(fe),r.copy(te.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,te.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,te.mapSize.y=r.y));let oe=n.state.buffers.depth.getReversed();if(te.camera._reversedDepth=oe,te.map===null||re===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Ys){if(ne.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new En(s.x,s.y,{format:Vi,type:qn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),te.map.texture.name=ne.name+".shadowMap",te.map.depthTexture=new vi(s.x,s.y,Xn),te.map.depthTexture.name=ne.name+".shadowMapDepth",te.map.depthTexture.format=_i,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=$t,te.map.depthTexture.magFilter=$t}else ne.isPointLight?(te.map=new ta(s.x),te.map.depthTexture=new Nr(s.x,Wn)):(te.map=new En(s.x,s.y),te.map.depthTexture=new vi(s.x,s.y,Wn)),te.map.depthTexture.name=ne.name+".shadowMap",te.map.depthTexture.format=_i,this.type===ns?(te.map.depthTexture.compareFunction=oe?oh:ah,te.map.depthTexture.minFilter=dn,te.map.depthTexture.magFilter=dn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=$t,te.map.depthTexture.magFilter=$t);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==s.x||te.map.height!==s.y)&&te.map.setSize(s.x,s.y);let de=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();ne.isPointLight!==!0&&te.updateMatrices(ne,T);let P=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:T.layers;for(let O=0;O<de;O++){let U=te.getCamera(O);if(ne.isPointLight){let N=te.camera,X=te.matrix,ue=ne.distance||N.far;ue!==N.far&&(N.far=ue,N.updateProjectionMatrix()),Qr.setFromMatrixPosition(ne.matrixWorld),N.position.copy(Qr),bh.copy(N.position),bh.add(Jy[O]),N.up.copy($y[O]),N.lookAt(bh),N.updateMatrixWorld(),X.makeTranslation(-Qr.x,-Qr.y,-Qr.z),np.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te._frustum.setFromProjectionMatrix(np,N.coordinateSystem,N.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)n.setRenderTarget(te.map,O),n.clear();else{O===0&&(n.setRenderTarget(te.map),n.clear());let N=te.getViewport(O);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),G.viewport(a)}i=te.getFrustum(O),S(y,T,U,ne,P,this.type)}te.isPointLightShadow!==!0&&this.type===Ys&&v(te,T),te.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(B,k,W)};function v(A,y){let T=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(s.x,s.y,{format:Vi,type:qn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(y,null,T,h,_,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(y,null,T,g,_,null)}function E(A,y,T,B){let k=null,W=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)k=W;else if(k=T.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let G=k.uuid,re=y.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let Z=I[re];Z===void 0&&(Z=k.clone(),I[re]=Z,y.addEventListener("dispose",C)),k=Z}if(k.visible=y.visible,k.wireframe=y.wireframe,B===Ys?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:p[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let G=n.properties.get(k);G.light=T}return k}function S(A,y,T,B,k,W){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===Ys)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let I=e.update(A),Z=A.material;if(Array.isArray(Z)){let ne=I.groups;for(let te=0,fe=ne.length;te<fe;te++){let oe=ne[te],de=Z[oe.materialIndex];if(de&&de.visible){let P=E(A,de,B,W);A.onBeforeShadow(n,A,y,T,I,P,oe),n.renderBufferDirect(T,null,I,P,A,oe),A.onAfterShadow(n,A,y,T,I,P,oe)}}}else if(Z.visible){let ne=E(A,Z,B,W);A.onBeforeShadow(n,A,y,T,I,ne,null),n.renderBufferDirect(T,null,I,ne,A,null),A.onAfterShadow(n,A,y,T,I,ne,null)}}let re=A.children;for(let I=0,Z=re.length;I<Z;I++)S(re[I],y,T,B,k,W)}function C(A){A.target.removeEventListener("dispose",C);for(let T in c){let B=c[T],k=A.target.uuid;k in B&&(B[k].dispose(),delete B[k])}}}function Qy(n,e){function t(){let L=!1,ie=new At,se=null,_e=new At(0,0,0,0);return{setMask:function(ge){se!==ge&&!L&&(n.colorMask(ge,ge,ge,ge),se=ge)},setLocked:function(ge){L=ge},setClear:function(ge,ye,Ne,et,xe){xe===!0&&(ge*=et,ye*=et,Ne*=et),ie.set(ge,ye,Ne,et),_e.equals(ie)===!1&&(n.clearColor(ge,ye,Ne,et),_e.copy(ie))},reset:function(){L=!1,se=null,_e.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,se=null,_e=null,ge=null;return{setReversed:function(ye){if(ie!==ye){let Ne=e.get("EXT_clip_control");ye?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ie=ye;let et=ge;ge=null,this.setClear(et)}},getReversed:function(){return ie},setTest:function(ye){ye?he(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!L&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(ie&&(ye=Af[ye]),_e!==ye){switch(ye){case to:n.depthFunc(n.NEVER);break;case no:n.depthFunc(n.ALWAYS);break;case io:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case so:n.depthFunc(n.EQUAL);break;case ro:n.depthFunc(n.GEQUAL);break;case ao:n.depthFunc(n.GREATER);break;case oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ye}},setLocked:function(ye){L=ye},setClear:function(ye){ge!==ye&&(ge=ye,ie&&(ye=1-ye),n.clearDepth(ye))},reset:function(){L=!1,se=null,_e=null,ge=null,ie=!1}}}function s(){let L=!1,ie=null,se=null,_e=null,ge=null,ye=null,Ne=null,et=null,xe=null;return{setTest:function(Ue){L||(Ue?he(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!L&&(n.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,Qe,we){(se!==Ue||_e!==Qe||ge!==we)&&(n.stencilFunc(Ue,Qe,we),se=Ue,_e=Qe,ge=we)},setOp:function(Ue,Qe,we){(ye!==Ue||Ne!==Qe||et!==we)&&(n.stencilOp(Ue,Qe,we),ye=Ue,Ne=Qe,et=we)},setLocked:function(Ue){L=Ue},setClear:function(Ue){xe!==Ue&&(n.clearStencil(Ue),xe=Ue)},reset:function(){L=!1,ie=null,se=null,_e=null,ge=null,ye=null,Ne=null,et=null,xe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},g=new WeakMap,x=[],_=null,f=!1,m=null,v=null,E=null,S=null,C=null,A=null,y=null,T=new Ye(0,0,0),B=0,k=!1,W=null,G=null,re=null,I=null,Z=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,fe=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(oe)[1]),te=fe>=1):oe.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),te=fe>=2);let de=null,P={},O=n.getParameter(n.SCISSOR_BOX),U=n.getParameter(n.VIEWPORT),N=new At().fromArray(O),X=new At().fromArray(U);function ue(L,ie,se,_e){let ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(L,ye),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<se;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ie+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ye}let me={};me[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Fs),mt(!1),ct(zc),he(n.CULL_FACE),lt(is);function he(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function ve(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ze(L,ie){return h[L]!==ie?(n.bindFramebuffer(L,ie),h[L]=ie,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ie),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ce(L,ie){let se=x,_e=!1;if(L){se=g.get(ie),se===void 0&&(se=[],g.set(ie,se));let ge=L.textures;if(se.length!==ge.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ne=ge.length;ye<Ne;ye++)se[ye]=n.COLOR_ATTACHMENT0+ye;se.length=ge.length,_e=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,_e=!0);_e&&n.drawBuffers(se)}function Oe(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let ze={[ss]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};ze[$d]=n.MIN,ze[Kd]=n.MAX;let Je={[Qd]:n.ZERO,[ef]:n.ONE,[tf]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[lf]:n.SRC_ALPHA_SATURATE,[af]:n.DST_COLOR,[sf]:n.DST_ALPHA,[nf]:n.ONE_MINUS_SRC_COLOR,[Wc]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[uf]:n.CONSTANT_ALPHA,[df]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(L,ie,se,_e,ge,ye,Ne,et,xe,Ue){if(L===is){f===!0&&(ve(n.BLEND),f=!1);return}if(f===!1&&(he(n.BLEND),f=!0),L!==jd){if(L!==m||Ue!==k){if((v!==ss||C!==ss)&&(n.blendEquation(n.FUNC_ADD),v=ss,C=ss),Ue)switch(L){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}E=null,S=null,A=null,y=null,T.set(0,0,0),B=0,m=L,k=Ue}return}ge=ge||ie,ye=ye||se,Ne=Ne||_e,(ie!==v||ge!==C)&&(n.blendEquationSeparate(ze[ie],ze[ge]),v=ie,C=ge),(se!==E||_e!==S||ye!==A||Ne!==y)&&(n.blendFuncSeparate(Je[se],Je[_e],Je[ye],Je[Ne]),E=se,S=_e,A=ye,y=Ne),(et.equals(T)===!1||xe!==B)&&(n.blendColor(et.r,et.g,et.b,xe),T.copy(et),B=xe),m=L,k=!1}function Et(L,ie){L.side===Fn?ve(n.CULL_FACE):he(n.CULL_FACE);let se=L.side===pn;ie&&(se=!se),mt(se),L.blending===js&&L.transparent===!1?lt(is):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let _e=L.stencilWrite;o.setTest(_e),_e&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(L){W!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),W=L)}function ct(L){L!==Xd?(he(n.CULL_FACE),L!==G&&(L===zc?n.cullFace(n.BACK):L===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),G=L}function Wt(L){L!==re&&(te&&n.lineWidth(L),re=L)}function Lt(L,ie,se){L?(he(n.POLYGON_OFFSET_FILL),(I!==ie||Z!==se)&&(I=ie,Z=se,a.getReversed()&&(ie=-ie,se=-se),n.polygonOffset(ie,se))):ve(n.POLYGON_OFFSET_FILL)}function xn(L){L?he(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function cn(L){L===void 0&&(L=n.TEXTURE0+ne-1),de!==L&&(n.activeTexture(L),de=L)}function _n(L,ie,se){se===void 0&&(de===null?se=n.TEXTURE0+ne-1:se=de);let _e=P[se];_e===void 0&&(_e={type:void 0,texture:void 0},P[se]=_e),(_e.type!==L||_e.texture!==ie)&&(de!==se&&(n.activeTexture(se),de=se),n.bindTexture(L,ie||me[L]),_e.type=L,_e.texture=ie)}function q(){let L=P[de];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yn(){try{n.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function vt(){try{n.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Me(){try{n.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function We(){try{n.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function R(){try{n.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function b(){try{n.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function $(){try{n.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function w(L){return p[L]!==void 0?p[L]:n.getParameter(L)}function D(L,ie){p[L]!==ie&&(n.pixelStorei(L,ie),p[L]=ie)}function z(L){N.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),N.copy(L))}function H(L){X.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Y(L,ie){let se=c.get(ie);se===void 0&&(se=new WeakMap,c.set(ie,se));let _e=se.get(L);_e===void 0&&(_e=n.getUniformBlockIndex(ie,L.name),n.uniformBlockBinding(ie,_e,_e),se.set(L,_e))}function ee(L,ie,se){let ge=c.get(ie).get(L);l[ge]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,se),l[ge]=se)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},de=null,P={},h={},l={},g=new WeakMap,x=[],_=null,f=!1,m=null,v=null,E=null,S=null,C=null,A=null,y=null,T=new Ye(0,0,0),B=0,k=!1,W=null,G=null,re=null,I=null,Z=null,N.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:ve,bindFramebuffer:Ze,drawBuffers:Ce,useProgram:Oe,setBlending:lt,setMaterial:Et,setFlipSided:mt,setCullFace:ct,setLineWidth:Wt,setPolygonOffset:Lt,setScissorTest:xn,activeTexture:cn,bindTexture:_n,unbindTexture:q,compressedTexImage2D:yn,compressedTexImage3D:yt,texImage2D:b,texImage3D:$,pixelStorei:D,getParameter:w,updateUBOMapping:Y,uniformBlockBinding:ee,texStorage2D:We,texStorage3D:R,texSubImage2D:vt,texSubImage3D:Me,compressedTexSubImage2D:kt,compressedTexSubImage3D:Be,scissor:z,viewport:H,reset:ce}}function ev(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,p=new Set,h,g=new WeakMap,x=new Set,_=new FinalizationRegistry(R=>x.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):Mr("canvas")}function v(R,b,$){let w=1,D=We(R);if((D.width>$||D.height>$)&&(w=$/Math.max(D.width,D.height)),w<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let z=Math.floor(w*D.width),H=Math.floor(w*D.height);h===void 0&&(h=m(z,H));let Y=b?m(z,H):h;return Y.width=z,Y.height=H,Y.getContext("2d").drawImage(R,0,0,z,H),Ge("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+z+"x"+H+")."),Y}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),R;return R}function E(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,b,$,w,D,z=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let H;w&&(H=e.get("EXT_texture_norm16"),H||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===n.RED&&($===n.FLOAT&&(Y=n.R32F),$===n.HALF_FLOAT&&(Y=n.R16F),$===n.UNSIGNED_BYTE&&(Y=n.R8),$===n.UNSIGNED_SHORT&&H&&(Y=H.R16_EXT),$===n.SHORT&&H&&(Y=H.R16_SNORM_EXT)),b===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(Y=n.R8UI),$===n.UNSIGNED_SHORT&&(Y=n.R16UI),$===n.UNSIGNED_INT&&(Y=n.R32UI),$===n.BYTE&&(Y=n.R8I),$===n.SHORT&&(Y=n.R16I),$===n.INT&&(Y=n.R32I)),b===n.RG&&($===n.FLOAT&&(Y=n.RG32F),$===n.HALF_FLOAT&&(Y=n.RG16F),$===n.UNSIGNED_BYTE&&(Y=n.RG8),$===n.UNSIGNED_SHORT&&H&&(Y=H.RG16_EXT),$===n.SHORT&&H&&(Y=H.RG16_SNORM_EXT)),b===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(Y=n.RG8UI),$===n.UNSIGNED_SHORT&&(Y=n.RG16UI),$===n.UNSIGNED_INT&&(Y=n.RG32UI),$===n.BYTE&&(Y=n.RG8I),$===n.SHORT&&(Y=n.RG16I),$===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),$===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),$===n.UNSIGNED_INT&&(Y=n.RGB32UI),$===n.BYTE&&(Y=n.RGB8I),$===n.SHORT&&(Y=n.RGB16I),$===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),$===n.UNSIGNED_INT&&(Y=n.RGBA32UI),$===n.BYTE&&(Y=n.RGBA8I),$===n.SHORT&&(Y=n.RGBA16I),$===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&($===n.UNSIGNED_SHORT&&H&&(Y=H.RGB16_EXT),$===n.SHORT&&H&&(Y=H.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),b===n.RGBA){let ee=z?Sr:rt.getTransfer(D);$===n.FLOAT&&(Y=n.RGBA32F),$===n.HALF_FLOAT&&(Y=n.RGBA16F),$===n.UNSIGNED_BYTE&&(Y=ee===pt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&H&&(Y=H.RGBA16_EXT),$===n.SHORT&&H&&(Y=H.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(R,b){let $;return R?b===null||b===Wn||b===as?$=n.DEPTH24_STENCIL8:b===Xn?$=n.DEPTH32F_STENCIL8:b===Js&&($=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Wn||b===as?$=n.DEPTH_COMPONENT24:b===Xn?$=n.DEPTH_COMPONENT32F:b===Js&&($=n.DEPTH_COMPONENT16),$}function T(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==dn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function B(R){let b=new WeakRef(R);i.get(R).__ref=b,x.add(b),_.register(R,b,b)}function k(R){let b=i.get(R).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function W(R){re(R.target)}function G(R){I(R.target)}function re(R){R.removeEventListener("dispose",W),k(R),ne(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function I(R){R.removeEventListener("dispose",G),k(R),fe(R)}function Z(){for(let R of x){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):re(b))}x.clear(),p.clear()}function ne(R){let b=i.get(R);if(b.__webglInit===void 0)return;let $=R.source,w=g.get($);if(w){let D=w[b.__cacheKey];D.usedTimes--,D.usedTimes===0&&te(R),Object.keys(w).length===0&&g.delete($)}i.remove(R)}function te(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let $=R.source,w=g.get($);delete w[b.__cacheKey],a.memory.textures--}function fe(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&re($),R.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(b.__webglFramebuffer[D]))for(let z=0;z<b.__webglFramebuffer[D].length;z++)n.deleteFramebuffer(b.__webglFramebuffer[D][z]);else n.deleteFramebuffer(b.__webglFramebuffer[D]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[D])}else{if(Array.isArray(b.__webglFramebuffer))for(let D=0;D<b.__webglFramebuffer.length;D++)n.deleteFramebuffer(b.__webglFramebuffer[D]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let D=0;D<b.__webglColorRenderbuffer.length;D++)b.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[D]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let w=R.textures;for(let D=0,z=w.length;D<z;D++){let H=i.get(w[D]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(w[D])}i.remove(R)}let oe=0;function de(){oe=0}function P(){return oe}function O(R){oe=R}function U(){let R=oe;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,R}function N(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function X(R,b){let $=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let w=R.image;if(w===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Et($,R,b);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+b)}function ue(R,b){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Et($,R,b);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+b)}function me(R,b){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Et($,R,b);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+b)}function he(R,b){let $=i.get(R);if(R.version>0&&$.__version!==R.version){mt($,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+b)}let ve={[Us]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[lo]:n.MIRRORED_REPEAT},Ze={[$t]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},Ce={[yf]:n.NEVER,[lh]:n.ALWAYS,[vf]:n.LESS,[ah]:n.LEQUAL,[bf]:n.EQUAL,[oh]:n.GEQUAL,[Sf]:n.GREATER,[Mf]:n.NOTEQUAL};function Oe(R,b){if(b.type===Xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===dn||b.magFilter===No||b.magFilter===qr||b.magFilter===bi||b.minFilter===dn||b.minFilter===No||b.minFilter===qr||b.minFilter===bi)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ve[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ve[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ve[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ze[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ze[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==qr&&b.minFilter!==bi||b.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ze(R,b){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",W),B(b));let w=b.source,D=g.get(w);D===void 0&&(D={},g.set(w,D));let z=N(b);if(z!==R.__cacheKey){D[z]===void 0&&(D[z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),D[z].usedTimes++;let H=D[R.__cacheKey];H!==void 0&&(D[R.__cacheKey].usedTimes--,H.usedTimes===0&&te(b)),R.__cacheKey=z,R.__webglTexture=D[z].texture}return $}function Je(R,b,$){return Math.floor(Math.floor(R/$)/b)}function lt(R,b,$,w){let z=R.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,$,w,b.data);else{z.sort((L,ie)=>L.start-ie.start);let H=0;for(let L=1;L<z.length;L++){let ie=z[H],se=z[L],_e=ie.start+ie.count,ge=Je(se.start,b.width,4),ye=Je(ie.start,b.width,4);se.start<=_e+1&&ge===ye&&Je(se.start+se.count-1,b.width,4)===ge?ie.count=Math.max(ie.count,se.start+se.count-ie.start):(++H,z[H]=se)}z.length=H+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let L=0,ie=z.length;L<ie;L++){let se=z[L],_e=Math.floor(se.start/4),ge=Math.ceil(se.count/4),ye=_e%b.width,Ne=Math.floor(_e/b.width),et=ge,xe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,ye,Ne,et,xe,$,w,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Et(R,b,$){let w=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(w=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(w=n.TEXTURE_3D);let D=ze(R,b),z=b.source;t.bindTexture(w,R.__webglTexture,n.TEXTURE0+$);let H=i.get(z);if(z.version!==H.__version||D===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let xe=rt.getPrimaries(rt.workingColorSpace),Ue=b.colorSpace===Mi?null:rt.getPrimaries(b.colorSpace),Qe=b.colorSpace===Mi||xe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=v(b.image,!1,s.maxTextureSize);ee=Be(b,ee);let ce=r.convert(b.format,b.colorSpace),L=r.convert(b.type),ie=A(b.internalFormat,ce,L,b.normalized,b.colorSpace,b.isVideoTexture);Oe(w,b);let se,_e=b.mipmaps,ge=b.isVideoTexture!==!0,ye=H.__version===void 0||D===!0,Ne=z.dataReady,et=T(b,ee);if(b.isDepthTexture)ie=y(b.format===Si,b.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,ie,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ie,ee.width,ee.height,0,ce,L,null));else if(b.isDataTexture)if(_e.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,et,ie,_e[0].width,_e[0].height);for(let xe=0,Ue=_e.length;xe<Ue;xe++)se=_e[xe],ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,se.width,se.height,ce,L,se.data):t.texImage2D(n.TEXTURE_2D,xe,ie,se.width,se.height,0,ce,L,se.data);b.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,et,ie,ee.width,ee.height),Ne&&lt(b,ee,ce,L)):t.texImage2D(n.TEXTURE_2D,0,ie,ee.width,ee.height,0,ce,L,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,ie,_e[0].width,_e[0].height,ee.depth);for(let xe=0,Ue=_e.length;xe<Ue;xe++)if(se=_e[xe],b.format!==Yn)if(ce!==null)if(ge){if(Ne)if(b.layerUpdates.size>0){let Qe=ph(se.width,se.height,b.format,b.type);for(let we of b.layerUpdates){let gt=se.data.subarray(we*Qe/se.data.BYTES_PER_ELEMENT,(we+1)*Qe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,we,se.width,se.height,1,ce,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,se.width,se.height,ee.depth,ce,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,ie,se.width,se.height,ee.depth,0,se.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,se.width,se.height,ee.depth,ce,L,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,ie,se.width,se.height,ee.depth,0,ce,L,se.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,et,ie,_e[0].width,_e[0].height);for(let xe=0,Ue=_e.length;xe<Ue;xe++)se=_e[xe],b.format!==Yn?ce!==null?ge?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,se.width,se.height,ce,se.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,ie,se.width,se.height,0,se.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,se.width,se.height,ce,L,se.data):t.texImage2D(n.TEXTURE_2D,xe,ie,se.width,se.height,0,ce,L,se.data)}else if(b.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,ie,ee.width,ee.height,ee.depth),Ne)if(b.layerUpdates.size>0){let xe=ph(ee.width,ee.height,b.format,b.type);for(let Ue of b.layerUpdates){let Qe=ee.data.subarray(Ue*xe/ee.data.BYTES_PER_ELEMENT,(Ue+1)*xe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ee.width,ee.height,1,ce,L,Qe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,L,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ee.width,ee.height,ee.depth,0,ce,L,ee.data);else if(b.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,et,ie,ee.width,ee.height,ee.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,L,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ee.width,ee.height,ee.depth,0,ce,L,ee.data);else if(b.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,et,ie,ee.width,ee.height);else{let xe=ee.width,Ue=ee.height;for(let Qe=0;Qe<et;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,ie,xe,Ue,0,ce,L,null),xe>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let xe=n.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ee.parentNode!==xe){xe.appendChild(ee),p.add(b),xe.onpaint=Ue=>{let Qe=Ue.changedElements;for(let we of p)Qe.includes(we.image)&&(we.needsUpdate=!0)},xe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Qe=n.RGBA,we=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qe,we,gt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ge&&ye){let xe=We(_e[0]);t.texStorage2D(n.TEXTURE_2D,et,ie,xe.width,xe.height)}for(let xe=0,Ue=_e.length;xe<Ue;xe++)se=_e[xe],ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,ce,L,se):t.texImage2D(n.TEXTURE_2D,xe,ie,ce,L,se);b.generateMipmaps=!1}else if(ge){if(ye){let xe=We(ee);t.texStorage2D(n.TEXTURE_2D,et,ie,xe.width,xe.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,L,ee)}else t.texImage2D(n.TEXTURE_2D,0,ie,ce,L,ee);E(b)&&b.mipmapsAutoUpdate===!0&&S(w),H.__version=z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function mt(R,b,$){if(b.image.length!==6)return;let w=ze(R,b),D=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);let z=i.get(D);if(D.version!==z.__version||w===!0){t.activeTexture(n.TEXTURE0+$);let H=rt.getPrimaries(rt.workingColorSpace),Y=b.colorSpace===Mi?null:rt.getPrimaries(b.colorSpace),ee=b.colorSpace===Mi||H===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,ie=[];for(let we=0;we<6;we++)!ce&&!L?ie[we]=v(b.image[we],!0,s.maxCubemapSize):ie[we]=L?b.image[we].image:b.image[we],ie[we]=Be(b,ie[we]);let se=ie[0],_e=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),ye=A(b.internalFormat,_e,ge,b.normalized,b.colorSpace),Ne=b.isVideoTexture!==!0,et=z.__version===void 0||w===!0,xe=D.dataReady,Ue=T(b,se);Oe(n.TEXTURE_CUBE_MAP,b);let Qe;if(b.isDepthTexture){if(ye=y(b.format===Si,b.type),et)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,se.width,se.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,se.width,se.height,0,_e,ge,null)}else if(ce){Ne&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ye,se.width,se.height);for(let we=0;we<6;we++){Qe=ie[we].mipmaps;for(let gt=0;gt<Qe.length;gt++){let jt=Qe[gt];b.format!==Yn?_e!==null?Ne?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,0,0,jt.width,jt.height,_e,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,ye,jt.width,jt.height,0,jt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,0,0,jt.width,jt.height,_e,ge,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,ye,jt.width,jt.height,0,_e,ge,jt.data)}}}else{if(Qe=b.mipmaps,Ne&&et){Qe.length>0&&Ue++;let we=We(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ye,we.width,we.height)}for(let we=0;we<6;we++)if(L){Ne?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie[we].width,ie[we].height,_e,ge,ie[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,ie[we].width,ie[we].height,0,_e,ge,ie[we].data);for(let gt=0;gt<Qe.length;gt++){let Ei=Qe[gt].image[we].image;Ne?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,0,0,Ei.width,Ei.height,_e,ge,Ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,ye,Ei.width,Ei.height,0,_e,ge,Ei.data)}}else{Ne?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,_e,ge,ie[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,_e,ge,ie[we]);for(let gt=0;gt<Qe.length;gt++){let jt=Qe[gt];Ne?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,0,0,_e,ge,jt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,ye,_e,ge,jt.image[we])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),z.__version=D.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ct(R,b,$,w,D,z){let H=r.convert($.format,$.colorSpace),Y=r.convert($.type),ee=A($.internalFormat,H,Y,$.normalized,$.colorSpace),ce=i.get(b),L=i.get($);if(L.__renderTarget=b,!ce.__hasExternalTextures){let ie=Math.max(1,b.width>>z),se=Math.max(1,b.height>>z);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,z,ee,ie,se,b.depth,0,H,Y,null):t.texImage2D(D,z,ee,ie,se,0,H,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,D,L.__webglTexture,0,vt(b)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,w,D,L.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(R,b,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let w=b.depthTexture,D=w&&w.isDepthTexture?w.type:null,z=y(b.stencilBuffer,D),H=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),z,b.width,b.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,R)}else{let w=b.textures;for(let D=0;D<w.length;D++){let z=w[D],H=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),ee=A(z.internalFormat,H,Y,z.normalized,z.colorSpace);Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),ee,b.width,b.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ee,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(R,b,$){let w=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=i.get(b.depthTexture);D.__renderTarget=b;let z=w?b.depthTexture.image[0]:b.depthTexture.image;(!D.__webglTexture||z.width!==b.width||z.height!==b.height)&&(z.width=b.width,z.height=b.height,b.depthTexture.needsUpdate=!0),w?he(b.depthTexture,0):X(b.depthTexture,0);let H=D.__webglTexture,Y=vt(b),ee=w?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,ce=b.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===_i)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ee,H,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ce,ee,H,0);else if(b.depthTexture.format===Si)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ee,H,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ce,ee,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(R){let b=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let w=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),w){let D=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,w.removeEventListener("dispose",D)};w.addEventListener("dispose",D),b.__depthDisposeCallback=D}b.__boundDepthTexture=w}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let w=0;w<6;w++)Lt(b.__webglFramebuffer[w],R,w);else R.texture.mipmaps.length>0?Lt(b.__webglFramebuffer[0],R,0):Lt(b.__webglFramebuffer,R,0);else if($){b.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[w]),b.__webglDepthbuffer[w]===void 0)b.__webglDepthbuffer[w]=n.createRenderbuffer(),Wt(b.__webglDepthbuffer[w],R,!1);else{let D=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=b.__webglDepthbuffer[w];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,z)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Wt(b.__webglDepthbuffer,R,!1);else{let D=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(R,b,$){let w=i.get(R);b!==void 0&&ct(w.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&xn(R)}function _n(R){let b=R.texture,$=i.get(R),w=i.get(b);R.addEventListener("dispose",G),B(R);let D=R.textures,z=R.isWebGLCubeRenderTarget===!0,H=D.length>1;if(H||(w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture()),w.__version=b.version,a.memory.textures++),z){$.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){$.__webglFramebuffer[Y]=[];for(let ee=0;ee<b.mipmaps.length;ee++)$.__webglFramebuffer[Y][ee]=n.createFramebuffer()}else $.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)$.__webglFramebuffer[Y]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(H)for(let Y=0,ee=D.length;Y<ee;Y++){let ce=i.get(D[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Me(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Y=0;Y<D.length;Y++){let ee=D[Y];$.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Y]);let ce=r.convert(ee.format,ee.colorSpace),L=r.convert(ee.type),ie=A(ee.internalFormat,ce,L,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),se=vt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,$.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)ct($.__webglFramebuffer[Y][ee],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ee);else ct($.__webglFramebuffer[Y],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(b)?S(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(H){for(let Y=0,ee=D.length;Y<ee;Y++){let ce=D[Y],L=i.get(ce),ie=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,L.__webglTexture),Oe(ie,ce),ct($.__webglFramebuffer,R,ce,n.COLOR_ATTACHMENT0+Y,ie,0),E(ce)&&S(ie)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,w.__webglTexture),Oe(Y,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)ct($.__webglFramebuffer[ee],R,b,n.COLOR_ATTACHMENT0,Y,ee);else ct($.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,Y,0);E(b)?S(Y):b.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&xn(R)}function q(R){let b=R.textures;for(let $=0,w=b.length;$<w;$++){let D=b[$];if(E(D)&&D.mipmapsAutoUpdate===!0){let z=C(R),H=i.get(D).__webglTexture;t.bindTexture(z,H),S(z),t.unbindTexture()}}}let yn=[];function yt(R){if(R.samples>0){if(Me(R)===!1){let b=R.textures,$=R.width,w=R.height,D=n.COLOR_BUFFER_BIT,z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(R),Y=b.length>1;if(Y)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);let L=i.get(b[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,$,w,0,0,$,w,D,n.NEAREST),l===!0&&(yn.length=0,yn.push(n.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yn.push(z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);let L=i.get(b[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function vt(R){return Math.min(s.maxSamples,R.samples)}function Me(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Be(R,b){let $=R.colorSpace,w=R.format,D=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==br&&$!==Mi&&(rt.getTransfer($)===pt?(w!==Yn||D!==bn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",$)),b}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=de,this.getTextureUnits=P,this.setTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=ue,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=cn,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Me,this.dispose=Z}function tv(n,e){function t(i,s=Mi){let r,a=rt.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return n.BYTE;if(i===eh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Fo)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===sh)return n.RGB;if(i===Yn)return n.RGBA;if(i===_i)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===Bo)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===zo)return n.RG_INTEGER;if(i===Go)return n.RGBA_INTEGER;if(i===Yr||i===jr||i===Zr||i===Jr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Ho||i===Wo||i===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qo||i===Yo||i===jo||i===Zo||i===Jo||i===$r||i===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qo||i===Yo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zo)return r.COMPRESSED_R11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===fl||i===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dl)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===Kr||i===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Qn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,g=null,x=null,_=typeof XRWebGLBinding<"u",f=new Ch,m={},v=t.getContextAttributes(),E=null,S=null,C=[],A=[],y=new Xe,T=null,B=null,k=new Qt;k.viewport=new At;let W=new Qt;W.viewport=new At;let G=[k,W],re=new Po,I=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let X=C[N];return X===void 0&&(X=new Gs,C[N]=X),X.getTargetRaySpace()},this.getControllerGrip=function(N){let X=C[N];return X===void 0&&(X=new Gs,C[N]=X),X.getGripSpace()},this.getHand=function(N){let X=C[N];return X===void 0&&(X=new Gs,C[N]=X),X.getHandSpace()};function ne(N){let X=A.indexOf(N.inputSource);if(X===-1)return;let ue=C[X];ue!==void 0&&(ue.update(N.inputSource,N.frame,c||a),ue.dispatchEvent({type:N.type,data:N.inputSource}))}function te(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",fe);for(let N=0;N<C.length;N++){let X=A[N];X!==null&&(A[N]=null,C[N].disconnect(X))}I=null,Z=null,f.reset();for(let N in m)delete m[N];if(e.setRenderTarget(E),g=null,h=null,p=null,s=null,S=null,U.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),B!==null){let N=B.camera;N.fov=B.fov,N.zoom=B.zoom,N.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",te),s.addEventListener("inputsourceschange",fe),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,me=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Si:_i,me=v.stencil?as:Wn);let ve={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new En(h.textureWidth,h.textureHeight,{format:Yn,type:bn,depthTexture:new vi(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new En(g.framebufferWidth,g.framebufferHeight,{format:Yn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),U.setContext(s),U.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function fe(N){for(let X=0;X<N.removed.length;X++){let ue=N.removed[X],me=A.indexOf(ue);me>=0&&(A[me]=null,C[me].disconnect(ue))}for(let X=0;X<N.added.length;X++){let ue=N.added[X],me=A.indexOf(ue);if(me===-1){for(let ve=0;ve<C.length;ve++)if(ve>=A.length){A.push(ue),me=ve;break}else if(A[ve]===null){A[ve]=ue,me=ve;break}if(me===-1)break}let he=C[me];he&&he.connect(ue)}}function oe(N,X){X===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(X.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let X=N.near,ue=N.far;f.texture!==null&&(f.depthNear>0&&(X=f.depthNear),f.depthFar>0&&(ue=f.depthFar)),re.near=W.near=k.near=X,re.far=W.far=k.far=ue,(I!==re.near||Z!==re.far)&&(s.updateRenderState({depthNear:re.near,depthFar:re.far}),I=re.near,Z=re.far),re.layers.mask=N.layers.mask|6,k.layers.mask=re.layers.mask&-5,W.layers.mask=re.layers.mask&-3;let me=N.parent,he=re.cameras;oe(re,me);for(let ve=0;ve<he.length;ve++)oe(he[ve],me);re.projectionMatrix.copy(k.projectionMatrix),re.projectionMatrixInverse.copy(k.projectionMatrixInverse),B===null&&N.isPerspectiveCamera&&(B={camera:N,fov:N.fov,zoom:N.zoom}),de(N,re,me)};function de(N,X,ue){ue===null?N.matrix.copy(X.matrixWorld):(N.matrix.copy(ue.matrixWorld),N.matrix.invert(),N.matrix.multiply(X.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=wr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return re},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(N){l=N,h!==null&&(h.fixedFoveation=N),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=N)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(re)},this.getCameraTexture=function(N){return m[N]};let P=null;function O(N,X){if(u=X.getViewerPose(c||a),x=X,u!==null){let ue=u.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let me=!1;ue.length!==re.cameras.length&&(re.cameras.length=0,me=!0);for(let Ce=0;Ce<ue.length;Ce++){let Oe=ue[Ce],ze=null;if(g!==null)ze=g.getViewport(Oe);else{let lt=p.getViewSubImage(h,Oe);ze=lt.viewport,Ce===0&&(e.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(S))}let Je=G[Ce];Je===void 0&&(Je=new Qt,Je.layers.enable(Ce),Je.viewport=new At,G[Ce]=Je),Je.matrix.fromArray(Oe.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Oe.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ze.x,ze.y,ze.width,ze.height),Ce===0&&(re.matrix.copy(Je.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale)),me===!0&&re.cameras.push(Je)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Ce=p.getDepthInformation(ue[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<ue.length;Ce++){let Oe=ue[Ce].camera;if(Oe){let ze=m[Oe];ze||(ze=new Fr,m[Oe]=ze);let Je=p.getCameraImage(Oe);ze.sourceTexture=Je}}}}for(let ue=0;ue<C.length;ue++){let me=A[ue],he=C[ue];me!==null&&he!==void 0&&he.update(me,X,c||a)}P&&P(N,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),x=null}let U=new ip;U.setAnimationLoop(O),this.setAnimationLoop=function(N){P=N},this.dispose=function(){}}},sv=new St,fp=new qe;fp.set(-1,0,0,0,1,0,0,0,1);function rv(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,uh(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&g(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===pn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===pn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,S=v.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(fp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function av(n,e,t,i){let s={},r={};function a(v,E){let S=E.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",f));let C=E.program;i.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let E=n.createBuffer(),S=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,y=S.length;A<y;A++){let T=S[A];if(Array.isArray(T))for(let B=0,k=T.length;B<k;B++)u(T[B],A,B,C);else u(T,A,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,E,S,C){if(h(v,E,S,C)===!0){let A=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let B=0;B<y.length;B++){let k=y[B],W=_(k,!0);p(k,v.__data,T),T+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function p(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function h(v,E,S,C){let A=v.value,y=E+"_"+S;if(Array.isArray(A)){C[y]===void 0&&(C[y]=[]);let T=C[y],B=!1;for(let k=0;k<A.length;k++)g(A[k],T,k)===!0&&(B=!0);return B}return g(A,C,y)}function g(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let C=E[S];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function x(v){let E=v.uniforms,S=0,C=16;for(let y=0,T=E.length;y<T;y++){let B=Array.isArray(E[y])?E[y]:[E[y]];for(let k=0,W=B.length;k<W;k++){let G=B[k],re=Array.isArray(G.value)?G.value:[G.value],I=Array.isArray(E[y])||Array.isArray(G.value),Z=S;for(let te=0,fe=re.length;te<fe;te++){let oe=re[te],de=_(oe,I),P=S%C,O=P%de.boundary,U=P+O;S+=O,U!==0&&C-U<de.storage&&(S+=C-U),te===0&&(Z=S),S+=de.storage}let ne=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ne((S-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}let A=S%C;return A>0&&(S+=C-A),v.__size=S,v.__cache={},this}function _(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(v){let E=v.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function lv(){return ri===null&&(ri=new po(ov,16,16,Vi,qn),ri.name="DFG_LUT",ri.minFilter=dn,ri.magFilter=dn,ri.wrapS=Kn,ri.wrapT=Kn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Ml=class{constructor(e={}){let{canvas:t=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=bn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=g,f=new Set([Go,zo,Bo]),m=new Set([bn,Wn,Js,as,Uo,Oo]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,A=null,y=[],T=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,W=!1,G=null,re=null,I=null,Z=null;this._outputColorSpace=Pt;let ne=0,te=0,fe=null,oe=-1,de=null,P=new At,O=new At,U=null,N=new Ye(0),X=0,ue=t.width,me=t.height,he=1,ve=null,Ze=null,Ce=new At(0,0,ue,me),Oe=new At(0,0,ue,me),ze=!1,Je=new ki,lt=new mo,Et=!1,mt=!1,ct=new St,Wt=new J,Lt=new At,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function _n(){return fe===null?he:1}let q=i;function yn(M,V){return t.getContext(M,V)}let yt,vt,Me,kt,Be,We,R,b,$,w,D,z,H,Y,ee,ce,L,ie,se,_e,ge,ye,Ne;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",we,!1),q===null){let V="webgl2";if(q=yn(V,M),q===null)throw yn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(M){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve("WebGLRenderer: "+M.message),M}function et(){yt=new y_(q),yt.init(),ge=new tv(q,yt),vt=new l_(q,yt,e,ge),Me=new Qy(q,yt),vt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),re=q.createFramebuffer(),I=q.createFramebuffer(),Z=q.createFramebuffer(),kt=new S_(q),Be=new By,We=new ev(q,yt,Me,Be,vt,ge,kt),R=new __(k),b=new T0(q),ye=new a_(q,b),$=new v_(q,b,kt,ye),w=new T_(q,$,b,ye,kt),ie=new M_(q,vt,We),ee=new c_(Be),D=new Oy(k,R,yt,vt,ye,ee),z=new rv(k,Be),H=new Gy,Y=new Yy(yt),L=new r_(k,R,Me,w,x,l),ce=new Ky(k,w,vt),Ne=new av(q,kt,vt,Me),se=new o_(q,yt,kt),_e=new b_(q,yt,kt),kt.programs=D.programs,k.capabilities=vt,k.extensions=yt,k.properties=Be,k.renderLists=H,k.shadowMap=ce,k.state=Me,k.info=kt}_!==bn&&(B=new E_(_,t.width,t.height,o,s,r));let xe=new Rh(k,q);this.xr=xe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let M=yt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=yt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(M){M!==void 0&&(he=M,this.setSize(ue,me,!1))},this.getSize=function(M){return M.set(ue,me)},this.setSize=function(M,V,ae=!0){if(xe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=M,me=V,t.width=Math.floor(M*he),t.height=Math.floor(V*he),ae===!0&&(t.style.width=M+"px",t.style.height=V+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(ue*he,me*he).floor()},this.setDrawingBufferSize=function(M,V,ae){ue=M,me=V,he=ae,t.width=Math.floor(M*ae),t.height=Math.floor(V*ae),this.setViewport(0,0,M,V)},this.setEffects=function(M){if(_===bn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let V=0;V<M.length;V++)if(M[V].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Ce)},this.setViewport=function(M,V,ae,K){M.isVector4?Ce.set(M.x,M.y,M.z,M.w):Ce.set(M,V,ae,K),Me.viewport(P.copy(Ce).multiplyScalar(_n()).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,V,ae,K){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,V,ae,K),Me.scissor(O.copy(Oe).multiplyScalar(_n()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(M){Me.setScissorTest(ze=M)},this.setOpaqueSort=function(M){ve=M},this.setTransparentSort=function(M){Ze=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,V=!0,ae=!0){let K=0;if(M){let Q=!1;if(fe!==null){let Se=fe.texture.format;Q=f.has(Se)}if(Q){let Se=fe.texture.type,Re=m.has(Se),be=L.getClearColor(),Ae=L.getClearAlpha(),De=be.r,$e=be.g,it=be.b;Re?(v[0]=De,v[1]=$e,v[2]=it,v[3]=Ae,q.clearBufferuiv(q.COLOR,0,v)):(E[0]=De,E[1]=$e,E[2]=it,E[3]=Ae,q.clearBufferiv(q.COLOR,0,E))}else K|=q.COLOR_BUFFER_BIT}V&&(K|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(K|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&q.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L.dispose(),H.dispose(),Y.dispose(),We.dispose(),Be.dispose(),R.dispose(),w.dispose(),$.dispose(),ye.dispose(),Ne.dispose(),D.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ad),xe.removeEventListener("sessionend",od),Yi.stop()};function Ue(M){M.preventDefault(),Tr("WebGLRenderer: Context Lost."),W=!0}function Qe(){Tr("WebGLRenderer: Context Restored."),W=!1;let M=kt.autoReset,V=ce.enabled,ae=ce.autoUpdate,K=ce.needsUpdate,Q=ce.type;et(),kt.autoReset=M,ce.enabled=V,ce.autoUpdate=ae,ce.needsUpdate=K,ce.type=Q}function we(M){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function gt(M){let V=M.target;V.removeEventListener("dispose",gt),jt(V)}function jt(M){Ei(M),Be.remove(M)}function Ei(M){let V=Be.get(M).programs;V!==void 0&&(V.forEach(function(ae){D.releaseProgram(ae)}),M.isShaderMaterial&&D.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,ae,K,Q,Se){V===null&&(V=xn);let Re=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=Em(M,V,ae,K,Q);Me.setMaterial(K,Re);let Ae=ae.index,De=1;if(K.wireframe===!0){if(Ae=$.getWireframeAttribute(ae),Ae===void 0)return;De=2}let $e=ae.drawRange,it=ae.attributes.position,Pe=$e.start*De,st=($e.start+$e.count)*De;Se!==null&&(Pe=Math.max(Pe,Se.start*De),st=Math.min(st,(Se.start+Se.count)*De)),Ae!==null?(Pe=Math.max(Pe,0),st=Math.min(st,Ae.count)):it!=null&&(Pe=Math.max(Pe,0),st=Math.min(st,it.count));let Ut=st-Pe;if(Ut<0||Ut===1/0)return;ye.setup(Q,K,be,ae,Ae);let bt,_t=se;if(Ae!==null&&(bt=b.get(Ae),_t=_e,_t.setIndex(bt)),Q.isMesh)K.wireframe===!0?(Me.setLineWidth(K.wireframeLinewidth*_n()),_t.setMode(q.LINES)):_t.setMode(q.TRIANGLES);else if(Q.isLine){let tn=K.linewidth;tn===void 0&&(tn=1),Me.setLineWidth(tn*_n()),Q.isLineSegments?_t.setMode(q.LINES):Q.isLineLoop?_t.setMode(q.LINE_LOOP):_t.setMode(q.LINE_STRIP)}else Q.isPoints?_t.setMode(q.POINTS):Q.isSprite&&_t.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))_t.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let tn=Q._multiDrawStarts,Ie=Q._multiDrawCounts,hn=Q._multiDrawCount,dt=Ae?b.get(Ae).bytesPerElement:1,ji=Be.get(K).currentProgram.getUniforms();for(let nn=0;nn<hn;nn++)ji.setValue(q,"_gl_DrawID",nn),_t.render(tn[nn]/dt,Ie[nn])}else if(Q.isInstancedMesh)_t.renderInstances(Pe,Ut,Q.count);else if(ae.isInstancedBufferGeometry){let tn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ie=Math.min(ae.instanceCount,tn);_t.renderInstances(Pe,Ut,Ie)}else _t.render(Pe,Ut)};function rd(M,V,ae,K){G!==null&&M.isNodeMaterial&&G.setObject(K,M),Et===!0&&ee.setState(M,ae,!1),M.transparent===!0&&M.side===Fn&&M.forceSinglePass===!1?(M.side=pn,M.needsUpdate=!0,hr(M,V,K),M.side=zi,M.needsUpdate=!0,hr(M,V,K),M.side=Fn):hr(M,V,K)}this.compile=function(M,V,ae=null){ae===null&&(ae=M),G!==null&&G.renderStart(M,V,ae),A=Y.get(ae),A.init(V),T.push(A),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),M!==ae&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),mt=this.localClippingEnabled,Et=ee.init(this.clippingPlanes,mt),Et===!0&&ee.setGlobalState(this.clippingPlanes,V),G!==null&&ce.render(A.state.shadowsArray,ae,V);let K=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Se=Q.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){let be=Se[Re];rd(be,ae,V,Q),K.add(be)}else rd(Se,ae,V,Q),K.add(Se)}),A=T.pop(),G!==null&&G.renderEnd(),K},this.compileAsync=function(M,V,ae=null){let K=this.compile(M,V,ae);return new Promise(Q=>{function Se(){if(K.forEach(function(Re){let Ae=Be.get(Re).currentProgram;(Ae===void 0||Ae.isReady())&&K.delete(Re)}),K.size===0){Q(M);return}setTimeout(Se,10)}yt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let sc=null;function Tm(M){sc&&sc(M)}function ad(){Yi.stop()}function od(){Yi.start()}let Yi=new ip;Yi.setAnimationLoop(Tm),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(M){sc=M,xe.setAnimationLoop(M),M===null?Yi.stop():Yi.start()},xe.addEventListener("sessionstart",ad),xe.addEventListener("sessionend",od),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;G!==null&&G.renderStart(M,V);let ae=xe.enabled===!0&&xe.isPresenting===!0,K=B!==null&&(fe===null||ae)&&B.begin(k,fe);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(V),V=xe.getCamera()),M.isScene===!0&&M.onBeforeRender(k,M,V,fe),A=Y.get(M,T.length),A.init(V),A.state.textureUnits=We.getTextureUnits(),T.push(A),ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?lt.setFromArrayCamera(V):Je.setFromProjectionMatrix(ct,kn,V.reversedDepth),mt=this.localClippingEnabled,Et=ee.init(this.clippingPlanes,mt),C=H.get(M,y.length),C.init(),y.push(C),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Re=k.xr.getDepthSensingMesh();Re!==null&&rc(Re,V,-1/0,k.sortObjects)}rc(M,V,0,k.sortObjects),C.finish(),G!==null&&G.updateLights(A.state.lightsArray),k.sortObjects===!0&&C.sort(ve,Ze),cn=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,cn&&L.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ee.beginShadows();let Q=A.state.shadowsArray;if(ce.render(Q,M,V),Et===!0&&ee.endShadows(),(K&&B.hasRenderPass())===!1){let Re=C.opaque,be=C.transmissive;if(A.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(be.length>0)for(let De=0,$e=Ae.length;De<$e;De++){let it=Ae[De];cd(Re,be,M,it)}cn&&L.render(M);for(let De=0,$e=Ae.length;De<$e;De++){let it=Ae[De];ld(C,M,it,it.viewport)}}else be.length>0&&cd(Re,be,M,V),cn&&L.render(M),ld(C,M,V)}fe!==null&&te===0&&(We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe)),K&&B.end(k),M.isScene===!0&&M.onAfterRender(k,M,V),ye.resetDefaultState(),oe=-1,de=null,T.pop(),T.length>0?(A=T[T.length-1],We.setTextureUnits(A.state.textureUnits),Et===!0&&ee.setGlobalState(k.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,G!==null&&G.renderEnd()};function rc(M,V,ae,K){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)ae=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Re=V.isArrayCamera?lt:Je;if(!M.frustumCulled||M.intersectsFrustum(Re)){K&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ct);let be=w.update(M),Ae=M.material;Ae.visible&&C.push(M,be,Ae,ae,Lt.z,null,V)}}else if(M.isMesh||M.isLine||M.isPoints){let Re=V.isArrayCamera?lt:Je;if(!M.frustumCulled||M.intersectsFrustum(Re)){let be=w.update(M),Ae=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Lt.copy(be.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(ct)),Array.isArray(Ae)){let De=be.groups;for(let $e=0,it=De.length;$e<it;$e++){let Pe=De[$e],st=Ae[Pe.materialIndex];st&&st.visible&&C.push(M,be,st,ae,Lt.z,Pe,V)}}else Ae.visible&&C.push(M,be,Ae,ae,Lt.z,null,V)}}}let Se=M.children;for(let Re=0,be=Se.length;Re<be;Re++)rc(Se[Re],V,ae,K)}function ld(M,V,ae,K){let{opaque:Q,transmissive:Se,transparent:Re}=M;A.setupLightsView(ae),Et===!0&&ee.setGlobalState(k.clippingPlanes,ae),K&&Me.viewport(P.copy(K)),Q.length>0&&wa(Q,V,ae),Se.length>0&&wa(Se,V,ae),Re.length>0&&wa(Re,V,ae),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function cd(M,V,ae,K){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[K.id]===void 0){let Pe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[K.id]=new En(1,1,{generateMipmaps:!0,type:Pe?qn:bn,minFilter:bi,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Se=A.state.transmissionRenderTarget[K.id],Re=K.viewport||P;Se.setSize(Re.z*k.transmissionResolutionScale,Re.w*k.transmissionResolutionScale);let be=k.getRenderTarget(),Ae=k.getActiveCubeFace(),De=k.getActiveMipmapLevel();k.setRenderTarget(Se),k.getClearColor(N),X=k.getClearAlpha(),X<1&&k.setClearColor(16777215,.5),k.clear(),cn&&L.render(ae);let $e=k.toneMapping;k.toneMapping=si;let it=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),A.setupLightsView(K),Et===!0&&ee.setGlobalState(k.clippingPlanes,K),wa(M,ae,K),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let st=0,Ut=V.length;st<Ut;st++){let bt=V[st],{object:_t,geometry:tn,material:Ie,group:hn}=bt;if(Ie.side===Fn&&_t.layers.test(K.layers)){let dt=Ie.side;Ie.side=pn,Ie.needsUpdate=!0,hd(_t,ae,K,tn,Ie,hn),Ie.side=dt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}k.setRenderTarget(be,Ae,De),k.setClearColor(N,X),it!==void 0&&(K.viewport=it),k.toneMapping=$e}function wa(M,V,ae){let K=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Se=M.length;Q<Se;Q++){let Re=M[Q],{object:be,geometry:Ae,group:De}=Re,$e=Re.material;$e.allowOverride===!0&&K!==null&&($e=K),be.layers.test(ae.layers)&&hd(be,V,ae,Ae,$e,De)}}function hd(M,V,ae,K,Q,Se){G!==null&&Q.isNodeMaterial&&G.setObject(M,Q),M.onBeforeRender(k,V,ae,K,Q,Se),M.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(k,V,ae,K,M,Se),Q.transparent===!0&&Q.side===Fn&&Q.forceSinglePass===!1?(Q.side=pn,Q.needsUpdate=!0,k.renderBufferDirect(ae,V,K,Q,M,Se),Q.side=zi,Q.needsUpdate=!0,k.renderBufferDirect(ae,V,K,Q,M,Se),Q.side=Fn):k.renderBufferDirect(ae,V,K,Q,M,Se),M.onAfterRender(k,V,ae,K,Q,Se)}function ud(M){let V=0;for(let ae of M)ae.texture!==null&&V++;return V}function hr(M,V,ae){V.isScene!==!0&&(V=xn);let K=Be.get(M),Q=A.state.lights,Se=A.state.shadowsArray,Re=Q.state.version,be=D.getParameters(M,Q.state,Se,V,ae,A.state.lightProbeGridArray),Ae=D.getProgramCacheKey(be),De=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let $e=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=R.get(M.envMap||K.environment,$e),K.envMapRotation=K.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",gt),De=new Map,K.programs=De,K.programVariants=new Map);let it=De.get(Ae);if(it!==void 0){if(K.currentProgram===it&&K.lightsStateVersion===Re)return fd(M,be),it}else be.uniforms=D.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,ae,be),M.onBeforeCompile(be,k),it=D.acquireProgram(be,Ae),De.set(Ae,it),K.uniforms=be.uniforms;let Pe=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),fd(M,be),K.needsLights=Cm(M),K.lightsStateVersion=Re,K.needsLights&&(Pe.ambientLightColor.value=Q.state.ambient,Pe.lightProbe.value=Q.state.probe,Pe.sunLights.value=Q.state.sun,Pe.sunLightShadows.value=Q.state.sunShadow,Pe.directionalLights.value=Q.state.directional,Pe.directionalLightShadows.value=Q.state.directionalShadow,Pe.spotLights.value=Q.state.spot,Pe.spotLightShadows.value=Q.state.spotShadow,Pe.rectAreaLights.value=Q.state.rectArea,Pe.ltc_1.value=Q.state.rectAreaLTC1,Pe.ltc_2.value=Q.state.rectAreaLTC2,Pe.pointLights.value=Q.state.point,Pe.pointLightShadows.value=Q.state.pointShadow,Pe.hemisphereLights.value=Q.state.hemi,Pe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Pe.sunShadowCascade.value=Q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=Q.state.spotLightMatrix,Pe.spotLightMap.value=Q.state.spotLightMap,Pe.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=ud(A.state.lightProbeGridArray),K.currentProgram=it,K.uniformsList=null,it}function wm(M,V,ae,K,Q){let Se=Be.get(M),Re=Se.currentProgram.id+","+K+","+Q,be=Se.programVariants.get(Re);return be===void 0?(be=hr(M,V,ae),Se.programVariants.set(Re,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=K,Se.toneMapping=Q),be}function dd(M){if(M.uniformsList===null){let V=M.currentProgram.getUniforms();M.uniformsList=$s.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function fd(M,V){let ae=Be.get(M);ae.outputColorSpace=V.outputColorSpace,ae.batching=V.batching,ae.batchingColor=V.batchingColor,ae.instancing=V.instancing,ae.instancingColor=V.instancingColor,ae.instancingMorph=V.instancingMorph,ae.skinning=V.skinning,ae.morphTargets=V.morphTargets,ae.morphNormals=V.morphNormals,ae.morphColors=V.morphColors,ae.morphTargetsCount=V.morphTargetsCount,ae.numClippingPlanes=V.numClippingPlanes,ae.numIntersection=V.numClipIntersection,ae.vertexAlphas=V.vertexAlphas,ae.vertexTangents=V.vertexTangents,ae.toneMapping=V.toneMapping}function Em(M,V,ae,K,Q){V.isScene!==!0&&(V=xn),We.resetTextureUnits();let Se=V.fog,Re=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,be=fe===null?k.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:rt.workingColorSpace,Ae=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,De=R.get(K.envMap||Re,Ae),$e=K.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,it=!!ae.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Pe=!!ae.morphAttributes.position,st=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color,bt=si;K.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(bt=k.toneMapping);let _t=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,tn=_t!==void 0?_t.length:0,Ie=Be.get(K),hn=A.state.lights;if(Et===!0&&(mt===!0||M!==de)){let Rt=M===de&&K.id===oe;ee.setState(K,M,Rt)}let dt=!1,ji=!1;K.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==hn.state.version||Q.isBatchedMesh&&Ie.batching===!1||!Q.isBatchedMesh&&Ie.batching===!0||Q.isBatchedMesh&&Ie.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ie.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ie.instancing===!1||!Q.isInstancedMesh&&Ie.instancing===!0||Q.isSkinnedMesh&&Ie.skinning===!1||!Q.isSkinnedMesh&&Ie.skinning===!0||Q.isInstancedMesh&&Ie.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ie.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ie.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ie.instancingMorph===!1&&Q.morphTexture!==null||Ie.envMap!==De||K.fog===!0&&Ie.fog!==Se||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==it||Ie.morphTargets!==Pe||Ie.morphNormals!==st||Ie.morphColors!==Ut||Ie.morphTargetsCount!==tn||Ie.numLightProbeGrids!==ud(A.state.lightProbeGridArray)?dt=!0:(Ie.outputColorSpace!==be||Ie.toneMapping!==bt)&&(ji=!0):(dt=!0,Ie.__version=K.version);let nn=Ie.currentProgram;(dt===!0||ji===!0)&&(nn=ji===!0?wm(K,V,Q,be,bt):hr(K,V,Q),G&&K.isNodeMaterial&&G.onUpdateProgram(K,nn,Ie));let Ea=!1,Ai=!1,Zi=!1,ht=nn.getUniforms(),Kt=Ie.uniforms;if(Me.useProgram(nn.program)&&(Ea=!0,Ai=!0,Zi=!0),K.id!==oe&&(oe=K.id,Ai=!0),Ea||de!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(q,"projectionMatrix",M.projectionMatrix),ht.setValue(q,"viewMatrix",M.matrixWorldInverse);let Zt=ht.map.cameraPosition;Zt!==void 0&&Zt.setValue(q,Wt.setFromMatrixPosition(M.matrixWorld)),vt.logarithmicDepthBuffer&&ht.setValue(q,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ht.setValue(q,"isOrthographic",M.isOrthographicCamera===!0),de!==M&&(de=M,Ai=!0,Zi=!0)}if(Ie.needsLights&&(hn.state.sunShadowMap.length>0&&ht.setValue(q,"sunShadowMap",hn.state.sunShadowMap,We),hn.state.directionalShadowMap.length>0&&ht.setValue(q,"directionalShadowMap",hn.state.directionalShadowMap,We),hn.state.spotShadowMap.length>0&&ht.setValue(q,"spotShadowMap",hn.state.spotShadowMap,We),hn.state.pointShadowMap.length>0&&ht.setValue(q,"pointShadowMap",hn.state.pointShadowMap,We)),Q.isSkinnedMesh){ht.setOptional(q,Q,"bindMatrix"),ht.setOptional(q,Q,"bindMatrixInverse");let Rt=Q.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ht.setValue(q,"boneTexture",Rt.boneTexture,We))}Q.isBatchedMesh&&(ht.setOptional(q,Q,"batchingTexture"),ht.setValue(q,"batchingTexture",Q._matricesTexture,We),ht.setOptional(q,Q,"batchingIdTexture"),ht.setValue(q,"batchingIdTexture",Q._indirectTexture,We),ht.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ht.setValue(q,"batchingColorTexture",Q._colorsTexture,We));let On=ae.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ie.update(Q,ae,nn),(Ai||Ie.receiveShadow!==Q.receiveShadow)&&(Ie.receiveShadow=Q.receiveShadow,ht.setValue(q,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(Kt.envMapIntensity.value=V.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=lv()),Ai){if(ht.setValue(q,"toneMappingExposure",k.toneMappingExposure),Ie.needsLights&&Am(Kt,Zi),Se&&K.fog===!0&&z.refreshFogUniforms(Kt,Se),z.refreshMaterialUniforms(Kt,K,he,me,A.state.transmissionRenderTarget[M.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Rt=S,Zt=0;for(let hi of A.state.lightProbeGridArray)hi.texture!==null&&(Rt.textures[Zt]=hi.texture,Rt.min[Zt]=hi.boundingBox.min,Rt.max[Zt]=hi.boundingBox.max,Rt.resolution[Zt]=hi.resolution,Zt++);for(let hi in Rt)Rt[hi].length=Zt;Kt.probesSH.value=Rt.textures,Kt.probesMin.value=Rt.min,Kt.probesMax.value=Rt.max,Kt.probesResolution.value=Rt.resolution}$s.upload(q,dd(Ie),Kt,We)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($s.upload(q,dd(Ie),Kt,We),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ht.setValue(q,"center",Q.center),ht.setValue(q,"modelViewMatrix",Q.modelViewMatrix),ht.setValue(q,"normalMatrix",Q.normalMatrix),ht.setValue(q,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Rt=K.uniformsGroups;for(let Zt=0,hi=Rt.length;Zt<hi;Zt++){let md=Rt[Zt];Ne.update(md,nn),Ne.bind(md,nn)}}return nn}function Am(M,V){M.ambientLightColor.needsUpdate=V,M.lightProbe.needsUpdate=V,M.sunLights.needsUpdate=V,M.sunLightShadows.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function Cm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(M,V,ae){let K=Be.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=V,Be.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ae,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,V){let ae=Be.get(M);ae.__webglFramebuffer=V,ae.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,ae=0){fe=M,ne=V,te=ae;let K=null,Q=!1,Se=!1;if(M){let be=Be.get(M);if(be.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(q.FRAMEBUFFER,be.__webglFramebuffer),P.copy(M.viewport),O.copy(M.scissor),U=M.scissorTest,Me.viewport(P),Me.scissor(O),Me.setScissorTest(U),oe=-1;return}else if(be.__webglFramebuffer===void 0)We.setupRenderTarget(M);else if(be.__hasExternalTextures)We.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let $e=M.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&Be.has($e)&&(M.width!==$e.image.width||M.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let De=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[V])?K=De[V][ae]:K=De[V],Q=!0):M.samples>0&&We.useMultisampledRTT(M)===!1?K=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?K=De[ae]:K=De,P.copy(M.viewport),O.copy(M.scissor),U=M.scissorTest}else P.copy(Ce).multiplyScalar(he).floor(),O.copy(Oe).multiplyScalar(he).floor(),U=ze;if(ae!==0&&(K=re),Me.bindFramebuffer(q.FRAMEBUFFER,K)&&Me.drawBuffers(M,K),Me.viewport(P),Me.scissor(O),Me.setScissorTest(U),Q){let be=Be.get(M.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,ae)}else if(Se){let be=V;for(let Ae=0;Ae<M.textures.length;Ae++){let De=Be.get(M.textures[Ae]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ae,De.__webglTexture,ae,be)}}else if(M!==null&&ae!==0){let be=Be.get(M.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,be.__webglTexture,ae)}oe=-1};function pd(M){let V=Be.get(M);return(V.__readFormat!==M.format||V.__readType!==M.type)&&(V.__readFormat=M.format,V.__readType=M.type,V.__formatReadable=vt.textureFormatReadable(M.format),V.__typeReadable=vt.textureTypeReadable(M.type)),V}this.readRenderTargetPixels=function(M,V,ae,K,Q,Se,Re,be=0){if(!(M&&M.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Me.bindFramebuffer(q.FRAMEBUFFER,Ae);try{let De=M.textures[be],$e=De.format,it=De.type;M.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+be);let Pe=pd(De);if(Pe.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-K&&ae>=0&&ae<=M.height-Q&&q.readPixels(V,ae,K,Q,ge.convert($e),ge.convert(it),Se)}finally{let De=fe!==null?Be.get(fe).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,V,ae,K,Q,Se,Re,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Ae=Ae[Re],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(V>=0&&V<=M.width-K&&ae>=0&&ae<=M.height-Q){Me.bindFramebuffer(q.FRAMEBUFFER,Ae);let De=M.textures[be],$e=De.format,it=De.type;M.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+be);let Pe=pd(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,st),q.bufferData(q.PIXEL_PACK_BUFFER,Se.byteLength,q.STREAM_READ),q.readPixels(V,ae,K,Q,ge.convert($e),ge.convert(it),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Ut=fe!==null?Be.get(fe).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Ut);let bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ef(q,bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,st),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Se),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(st),q.deleteSync(bt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,V=null,ae=0){let K=Math.pow(2,-ae),Q=Math.floor(M.image.width*K),Se=Math.floor(M.image.height*K),Re=V!==null?V.x:0,be=V!==null?V.y:0;We.setTexture2D(M,0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Re,be,Q,Se),Me.unbindTexture()},this.copyTextureToTexture=function(M,V,ae=null,K=null,Q=0,Se=0){let Re,be,Ae,De,$e,it,Pe,st,Ut,bt=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(ae!==null)Re=ae.max.x-ae.min.x,be=ae.max.y-ae.min.y,Ae=ae.isBox3?ae.max.z-ae.min.z:1,De=ae.min.x,$e=ae.min.y,it=ae.isBox3?ae.min.z:0;else{let ht=Math.pow(2,-Q);Re=Math.floor(bt.width*ht),be=Math.floor(bt.height*ht),M.isDataArrayTexture?Ae=bt.depth:M.isData3DTexture?Ae=Math.floor(bt.depth*ht):Ae=1,De=0,$e=0,it=0}K!==null?(Pe=K.x,st=K.y,Ut=K.z):(Pe=0,st=0,Ut=0);let _t=ge.convert(V.format),tn=ge.convert(V.type),Ie;V.isData3DTexture?(We.setTexture3D(V,0),Ie=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(We.setTexture2DArray(V,0),Ie=q.TEXTURE_2D_ARRAY):(We.setTexture2D(V,0),Ie=q.TEXTURE_2D),Me.activeTexture(q.TEXTURE0),Me.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),Me.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Me.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);let hn=Me.getParameter(q.UNPACK_ROW_LENGTH),dt=Me.getParameter(q.UNPACK_IMAGE_HEIGHT),ji=Me.getParameter(q.UNPACK_SKIP_PIXELS),nn=Me.getParameter(q.UNPACK_SKIP_ROWS),Ea=Me.getParameter(q.UNPACK_SKIP_IMAGES);Me.pixelStorei(q.UNPACK_ROW_LENGTH,bt.width),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,bt.height),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,De),Me.pixelStorei(q.UNPACK_SKIP_ROWS,$e),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,it);let Ai=M.isDataArrayTexture||M.isData3DTexture,Zi=V.isDataArrayTexture||V.isData3DTexture;if(M.isDepthTexture){let ht=Be.get(M),Kt=Be.get(V),On=Be.get(ht.__renderTarget),Rt=Be.get(Kt.__renderTarget);Me.bindFramebuffer(q.READ_FRAMEBUFFER,On.__webglFramebuffer),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Zt=0;Zt<Ae;Zt++)Ai&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,Q,it+Zt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Be.get(V).__webglTexture,Se,Ut+Zt)),q.blitFramebuffer(De,$e,De+Re,$e+be,Pe,st,Pe+Re,st+be,q.DEPTH_BUFFER_BIT,q.NEAREST);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||Be.has(M)){let ht=Be.get(M),Kt=Be.get(V);Me.bindFramebuffer(q.READ_FRAMEBUFFER,I),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,Z);for(let On=0;On<Ae;On++)Ai?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ht.__webglTexture,Q,it+On):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ht.__webglTexture,Q),Zi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.__webglTexture,Se,Ut+On):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Kt.__webglTexture,Se),Q!==0?q.blitFramebuffer(De,$e,De+Re,$e+be,Pe,st,Pe+Re,st+be,q.COLOR_BUFFER_BIT,q.NEAREST):Zi?q.copyTexSubImage3D(Ie,Se,Pe,st,Ut+On,De,$e,Re,be):q.copyTexSubImage2D(Ie,Se,Pe,st,De,$e,Re,be);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Zi?M.isDataTexture||M.isData3DTexture?q.texSubImage3D(Ie,Se,Pe,st,Ut,Re,be,Ae,_t,tn,bt.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(Ie,Se,Pe,st,Ut,Re,be,Ae,_t,bt.data):q.texSubImage3D(Ie,Se,Pe,st,Ut,Re,be,Ae,_t,tn,bt):M.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Se,Pe,st,Re,be,_t,tn,bt.data):M.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Se,Pe,st,bt.width,bt.height,_t,bt.data):q.texSubImage2D(q.TEXTURE_2D,Se,Pe,st,Re,be,_t,tn,bt);Me.pixelStorei(q.UNPACK_ROW_LENGTH,hn),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,dt),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,ji),Me.pixelStorei(q.UNPACK_SKIP_ROWS,nn),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,Ea),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(Ie),Me.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&We.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?We.setTextureCube(M,0):M.isData3DTexture?We.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?We.setTexture2DArray(M,0):We.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){ne=0,te=0,fe=null,Me.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function mn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let p=n[u],h=0,g=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(p.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,u),c+=x}}if(t){let u=0,p=[];for(let h=0;h<n.length;++h){let g=n[h].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+u);u+=n[h].attributes.position.count}l.setIndex(p)}for(let u in r){let p=pp(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(let u in a){let p=a[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<p;++h){let g=[];for(let _=0;_<a[u].length;++_)g.push(a[u][_][h]);let x=pp(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}}return l}function pp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new zt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let p=l/t;for(let h=0,g=u.count;h<g;h++)for(let x=0;x<t;x++){let _=u.getComponent(h,x);o.setComponent(h+p,x,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var ia=[{id:"chef",name:"Chef",emoji:"\u{1F468}\u200D\u{1F373}",tag:"kitchen",color:15921906,ab:"hint",abName:"Secret Recipe",abDesc:"Remove 2 wrong answers on a question (2 times).",charges:2},{id:"doctor",name:"Doctor",emoji:"\u{1FA7A}",tag:"clinic",color:4171680,ab:"revive",abName:"Revive",abDesc:"Bring back a caught teammate. Stand next to their body and press Q (once).",charges:1},{id:"librarian",name:"Librarian",emoji:"\u{1F4DA}",tag:"library",color:8081312,ab:"clue",abName:"Book of Secrets",abDesc:"Reveal one extra clue about the killer (once). Press Q.",charges:1},{id:"scientist",name:"Scientist",emoji:"\u{1F52C}",tag:"lab",color:15263976,ab:"danger",abName:"Danger Sense",abDesc:"Your screen pulses red when the killer is close (automatic).",charges:0},{id:"engineer",name:"Engineer",emoji:"\u{1F527}",tag:"workshop",color:15902976,ab:"second",abName:"Second Chance",abDesc:"A wrong answer will NOT power up the killer (2 times, automatic).",charges:2},{id:"detective",name:"Detective",emoji:"\u{1F575}\uFE0F",tag:"office",color:7031342,ab:"xray",abName:"X-Ray Eyes",abDesc:"See everyone through walls for 5 seconds. Press Q (45s recharge).",cd:45,dur:5},{id:"explorer",name:"Explorer",emoji:"\u{1F9ED}",tag:"outdoor",color:3967548,ab:"sprint",abName:"Super Sprint",abDesc:"Run much faster for 4 seconds. Press Q (25s recharge).",cd:25,dur:4},{id:"artist",name:"Artist",emoji:"\u{1F3A8}",tag:"art",color:14174826,ab:"lamp",abName:"Glow Lamp",abDesc:"Drop a bright lamp that glows for 40 seconds. Press Q (30s recharge).",cd:30,dur:40},{id:"dog",name:"Dog Handler",emoji:"\u{1F415}",tag:"outdoor",color:9067051,ab:"sniff",abName:"Sniff",abDesc:"Your dog sniffs out the nearest unfinished task. An arrow points the way for 8 seconds. Press Q (20s recharge).",cd:20,dur:8},{id:"magician",name:"Magician",emoji:"\u{1F9D9}",tag:"art",color:4927370,ab:"swap",abName:"Magic Swap",abDesc:"Swap places with the nearest teammate (within 14 steps). Great for escaping! Press Q (35s recharge).",cd:35},{id:"firefighter",name:"Firefighter",emoji:"\u{1F9D1}\u200D\u{1F692}",tag:"workshop",color:13712174,ab:"axe",abName:"Axe",abDesc:"Break open the nearest locked door, no question needed (2 times). Press Q.",charges:2},{id:"guard",name:"Guard",emoji:"\u{1F6E1}\uFE0F",tag:"office",color:3104691,ab:"shield",abName:"Shield",abDesc:"A shield protects you and teammates nearby from being caught for 5 seconds. Press Q (40s recharge).",cd:40,dur:5},{id:"musician",name:"Musician",emoji:"\u{1F3B5}",tag:"library",color:2072202,ab:"lullaby",abName:"Lullaby",abDesc:"Play a calm tune. The killer slows down for 6 seconds if close. Press Q (35s recharge).",cd:35,dur:6},{id:"radio",name:"Radio Operator",emoji:"\u{1F4E1}",tag:"lab",color:5925690,ab:"scan",abName:"Scan",abDesc:"Your radio shows where everyone is on the map for 5 seconds. Press Q (40s recharge).",cd:40,dur:5}],Sn=n=>ia.find(e=>e.id===n)||ia[0],Al=[{id:"party",name:"Party Hat",emoji:"\u{1F973}",price:5},{id:"flower",name:"Flower Crown",emoji:"\u{1F338}",price:10},{id:"cap",name:"Propeller Cap",emoji:"\u{1F681}",price:15},{id:"viking",name:"Viking Helmet",emoji:"\u{1F6E1}\uFE0F",price:20},{id:"pumpkin",name:"Pumpkin Head",emoji:"\u{1F383}",price:25},{id:"unicorn",name:"Unicorn Horn",emoji:"\u{1F984}",price:30},{id:"halo",name:"Angel Halo",emoji:"\u{1F607}",price:35},{id:"crown",name:"Gold Crown",emoji:"\u{1F451}",price:50}],Qs=[{id:"wave",name:"Wave",emoji:"\u{1F44B}",price:0},{id:"cheer",name:"Cheer",emoji:"\u{1F389}",price:0},{id:"dance",name:"Dance",emoji:"\u{1F483}",price:15},{id:"spin",name:"Spin",emoji:"\u{1F300}",price:20}],cv={kitchen:"Stove",clinic:"Hospital Bed",library:"Bookshelf",lab:"Lab Bench",workshop:"Workbench",office:"Desk",outdoor:"Supply Crates",art:"Easel"},El={school:{name:"Haunted School",emoji:"\u{1F3EB}",seed:11,indoor:!0,H:3.8,bg:263432,fog:.085,hemi:[4871288,1709330,.6],floor:[4867646,4209717],wall:7301467,ceil:2828839,trim:3814701,bulb:16770728,blood:6949900,pc:[8018490,6112816,4087658],props:["table","locker","shelf","crate","table"],hub:"Main Hall",exit:"Front Gate",rooms:{"0,0":["library","Library"],"1,0":["lab","Science Lab"],"2,0":["art","Art Room"],"0,1":["kitchen","Canteen"],"2,1":["clinic","Sick Bay"],"0,2":["workshop","Workshop"],"1,2":["outdoor","Gym"],"2,2":["office","Principal's Office"]},links:["11-10","11-01","11-21*","11-12","00-10","00-01*","20-10","02-01","22-21","22-12*"]},hospital:{name:"Abandoned Hospital",emoji:"\u{1F3E5}",seed:23,indoor:!0,H:3.6,bg:198408,fog:.09,hemi:[5933702,1055256,.6],floor:[8227462,7306360],wall:10334378,ceil:5201242,trim:6255213,bulb:13172720,blood:7343373,pc:[14212828,11057332,7177600],props:["bed","bed","locker","crate","table"],hub:"Reception",exit:"Ambulance Bay",rooms:{"0,0":["clinic","Patient Ward"],"1,0":["lab","Laboratory"],"2,0":["library","Records Room"],"0,1":["kitchen","Cafeteria"],"2,1":["workshop","Boiler Room"],"0,2":["art","Therapy Room"],"1,2":["office","Admin Office"],"2,2":["outdoor","Courtyard"]},links:["11-10","11-01*","11-21","11-12","00-10","00-01","10-20","20-21","02-12","02-01*","22-12","22-21*"]},mansion:{name:"Creepy Mansion",emoji:"\u{1F3DA}\uFE0F",seed:37,indoor:!0,H:5,bg:459526,fog:.075,hemi:[6963810,1838606,.6],floor:[5908014,4857638],wall:7030326,ceil:2758674,trim:10123818,bulb:16757594,blood:4851206,pc:[3810328,5913130,8006186],props:["couch","table","pillar","coffin","shelf"],hub:"Grand Hall",exit:"Front Door",rooms:{"0,0":["kitchen","Old Kitchen"],"1,0":["library","Grand Library"],"2,0":["art","Portrait Gallery"],"0,1":["workshop","Cellar Workshop"],"2,1":["lab","Alchemist's Study"],"0,2":["clinic","Sick Room"],"1,2":["office","Butler's Office"],"2,2":["outdoor","Conservatory"]},links:["11-10","11-01","11-21","11-12*","00-10","00-01","20-10*","20-21","02-01","22-12","22-21*","02-12"]},cabin:{name:"Dark Forest Cabin",emoji:"\u{1F332}",seed:53,indoor:!1,H:4.4,bg:132362,fog:.065,hemi:[4873882,1451546,.75],floor:[3428394,2835491],wall:1853992,ceil:0,trim:2759178,bulb:16751168,blood:5376008,pc:[3811866,4863522,2833186],props:["tree","log","tree","grave","crate"],hub:"Cabin Clearing",exit:"Forest Road",rooms:{"0,0":["workshop","Woodcutter's Shed"],"1,0":["outdoor","Old Graveyard"],"2,0":["library","Witch's Library"],"0,1":["kitchen","Campfire Kitchen"],"2,1":["clinic","Healer's Hut"],"0,2":["lab","Swamp Lab"],"1,2":["office","Ranger Station"],"2,2":["art","Painter's Cabin"]},links:["11-10*","11-01","11-21","11-12","00-10","20-21","02-01","22-12","22-21","10-20*","00-01*"]},asylum:{name:"Abandoned Asylum",emoji:"\u{1F9E0}",seed:71,indoor:!0,H:3.7,bg:197892,fog:.1,hemi:[6982258,1186324,.62],floor:[5925468,5135440],wall:9149062,ceil:2765356,trim:3884605,bulb:13625520,blood:5900296,pc:[10135706,7306352,5134928],props:["bed","locker","crate","table","pillar"],hub:"Central Ward",exit:"Main Gate",rooms:{"0,0":["clinic","Patient Cells"],"1,0":["lab","Treatment Room"],"2,0":["library","Records Archive"],"0,1":["kitchen","Mess Hall"],"2,1":["office","Director's Office"],"0,2":["workshop","Boiler Basement"],"1,2":["art","Therapy Room"],"2,2":["outdoor","Padded Block"]},links:["11-10","11-01*","11-21","11-12","00-10","00-01","20-10*","20-21","02-01","22-12*","22-21","02-12"],sn:{kitchen:"Rusty Stove",clinic:"Padded Bed",library:"Patient Files",lab:"Treatment Table",workshop:"Fuse Box",office:"Director's Desk",outdoor:"Supply Crates",art:"Drawing Wall"},story:"The patients are gone... but something is still walking the halls. Find the fuses before the lights die.",hazard:"blackout",hatch:["0,0","2,2"]},hotel:{name:"Haunted Hotel",emoji:"\u{1F3E8}",seed:83,indoor:!0,H:3.4,bg:328709,fog:.08,hemi:[6969928,1577488,.6],floor:[3099210,2506302],wall:10259050,ceil:2825240,trim:13214282,bulb:16765834,blood:3802373,pc:[6965808,9075290,3099210],props:["couch","table","pillar","shelf","bed"],hub:"Grand Lobby",exit:"Hotel Entrance",rooms:{"0,0":["clinic","Room 13"],"1,0":["library","Reading Lounge"],"2,0":["lab","Pool Pump Room"],"0,1":["kitchen","Hotel Kitchen"],"2,1":["office","Front Office"],"0,2":["workshop","Maintenance"],"1,2":["art","Ballroom"],"2,2":["outdoor","Luggage Store"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12","22-21"],sn:{kitchen:"Hotel Stove",clinic:"Guest Bed",library:"Guest Book",lab:"Pool Chemicals",workshop:"Maintenance Bench",office:"Front Desk",outdoor:"Luggage Pile",art:"Painting Wall"},story:"Check-out time was 100 years ago. The doors here slam shut on their own... Keep moving.",hazard:"slam",hatch:["2,0","0,2"]},bunker:{name:"Underground Bunker",emoji:"\u{1F6A8}",seed:97,indoor:!0,H:3,bg:262915,fog:.09,hemi:[8010296,1312776,.5],floor:[5593694,4869971],wall:6975606,ceil:2895667,trim:9054762,bulb:16743002,blood:3801088,pc:[4870232,6975606,5913136],props:["crate","locker","shelf","table","pillar"],hub:"Command Hall",exit:"Blast Door",rooms:{"0,0":["lab","Reactor Lab"],"1,0":["clinic","Medical Bay"],"2,0":["library","Archive Vault"],"0,1":["kitchen","Ration Hall"],"2,1":["office","Radio Room"],"0,2":["workshop","Generator Room"],"1,2":["outdoor","Supply Depot"],"2,2":["art","Barracks"]},links:["11-10","11-01*","11-21","11-12*","00-10","10-20*","00-01","20-21","02-01","22-21*","02-12","22-12"],sn:{kitchen:"Ration Stove",clinic:"Medical Bunk",library:"Archive Terminal",lab:"Reactor Console",workshop:"Generator",office:"Radio Desk",outdoor:"Supply Lockers",art:"Wall Map"},story:"Deep underground, the air is bad and the siren will not stop. Avoid the green gas clouds!",hazard:"gas",hatch:["0,0","2,1"],gas:["1,0","0,1","1,2"]},carnival:{name:"Creepy Carnival",emoji:"\u{1F3AA}",seed:109,indoor:!0,H:6.2,bg:459530,fog:.07,hemi:[8014474,1706528,.65],floor:[6957658,4857928],wall:10107450,ceil:2756656,trim:14725168,bulb:16765183,blood:5245450,pc:[14725168,11553354,4864650],props:["crate","table","pillar","log","couch"],hub:"Midway Square",exit:"Main Gate",rooms:{"0,0":["library","Ticket Office"],"1,0":["lab","Mirror Maze"],"2,0":["kitchen","Candy Stall"],"0,1":["clinic","Fortune Teller Tent"],"2,1":["office","Ringmaster's Wagon"],"0,2":["workshop","Ride Repair Shed"],"1,2":["art","Clown Tent"],"2,2":["outdoor","Prize Crates"]},links:["11-10","11-01","11-21","11-12","00-10*","10-20","00-01*","20-21","02-01","22-21*","02-12*","22-12"],sn:{kitchen:"Popcorn Machine",clinic:"Fortune Teller's Table",library:"Ticket Booth",lab:"Mirror Panel",workshop:"Ride Control Box",office:"Ringmaster's Desk",outdoor:"Prize Crates",art:"Face-Paint Stand"},story:"The show never ended... and the clown is still laughing. The funhouse mirrors play tricks on your map!",hazard:"mirror",hatch:["2,0","0,2"]},graveyard:{name:"Stormy Graveyard & Chapel",emoji:"\u26C8\uFE0F",seed:127,indoor:!1,H:4.2,bg:197900,fog:.07,hemi:[5925530,923168,.72],floor:[2897966,2437417],wall:3164220,ceil:0,trim:3816004,bulb:11061503,blood:4851720,pc:[5922662,3817286,4868666],props:["grave","grave","tree","coffin","crate","log"],hub:"Chapel Courtyard",exit:"Cemetery Gate",rooms:{"0,0":["workshop","Gravedigger's Hut"],"1,0":["library","Chapel Library"],"2,0":["art","Stained-Glass Hall"],"0,1":["clinic","Crypt"],"2,1":["lab","Bell Tower"],"0,2":["kitchen","Caretaker's Kitchen"],"1,2":["office","Vicar's Study"],"2,2":["outdoor","Old Graves"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12","22-21*"],sn:{kitchen:"Cold Hearth",clinic:"Stone Coffin",library:"Burial Records",lab:"Bell Ropes",workshop:"Digger's Bench",office:"Vicar's Desk",outdoor:"Flower Crates",art:"Stained-Glass Panel"},story:"A storm is rolling over the old chapel... Lightning flashes, thunder cracks, and something is moving between the graves. Stay together... or not.",hazard:"storm",hatch:["0,0","2,1"]},ship:{name:"Ghost Ship",emoji:"\u{1F6A2}",seed:139,indoor:!0,H:3.6,bg:264720,fog:.08,hemi:[6262688,1317918,.62],floor:[5915952,4995624],wall:6967864,ceil:3352604,trim:9073728,bulb:16763e3,blood:4132104,pc:[8018484,6048308,4872796],props:["barrel","barrel","crate","trunk","table","pillar"],hub:"Main Deck Hall",exit:"Lifeboat Dock",rooms:{"0,0":["office","Captain's Cabin"],"1,0":["library","Bridge"],"2,0":["art","Figurehead Room"],"0,1":["kitchen","Ship Galley"],"2,1":["clinic","Crew Bunks"],"0,2":["workshop","Engine Room"],"1,2":["outdoor","Cargo Hold"],"2,2":["lab","Rum Cellar"]},links:["11-10","11-01*","11-21","11-12","00-10*","10-20","00-01","20-21*","02-01","02-12*","22-12","22-21"],big:{"1,0":"helm","0,2":"engine"},sn:{kitchen:"Galley Stove",clinic:"Crew Bunk",library:"Old Sea Maps",lab:"Rum Bottles",workshop:"Steam Valves",office:"Captain's Log",outdoor:"Cargo Crates",art:"Mermaid Painting"},story:"This ship vanished 100 years ago. Tonight it came back, with nobody on board... Hold on tight when the big waves hit!",hazard:"wave",hatch:["0,0","2,2"]},mall:{name:"Abandoned Mall",emoji:"\u{1F6CD}\uFE0F",seed:151,indoor:!0,H:4.6,bg:657424,fog:.07,hemi:[9078440,1841186,.62],floor:[9078416,7630972],wall:10129568,ceil:2893874,trim:11553400,bulb:16767216,blood:5901588,pc:[10115706,5929626,9079444],props:["rack","rack","seat","table","crate","pillar"],hub:"Fountain Court",exit:"Parking Garage",rooms:{"0,0":["outdoor","Toy Shop"],"1,0":["art","Cinema"],"2,0":["lab","Phone Shop"],"0,1":["kitchen","Food Court"],"2,1":["clinic","Pharmacy"],"0,2":["library","Book Shop"],"1,2":["workshop","Store Room"],"2,2":["office","Security Office"]},links:["11-10","11-01","11-21*","11-12","00-10*","10-20","00-01","20-21","02-01*","02-12","22-12*","22-21"],big:{"1,0":"screen","0,1":"fountain"},sn:{kitchen:"Burger Grill",clinic:"Medicine Counter",library:"Fallen Books",lab:"Broken Phones",workshop:"Delivery Bench",office:"Camera Desk",outdoor:"Toy Boxes",art:"Movie Poster"},story:"The mall closed years ago, but the mannequins never left. They only move when nobody is looking...",hazard:"mannequin",hatch:["2,0","0,2"]},museum:{name:"Cursed Museum",emoji:"\u{1F3DB}\uFE0F",seed:163,indoor:!0,H:5.2,bg:526086,fog:.065,hemi:[10129272,1841170,.62],floor:[8022612,6641477],wall:8153688,ceil:2761756,trim:12623952,bulb:16769704,blood:5574666,pc:[9075296,11049080,6969928],props:["case","case","statue","pillar","crate"],hub:"Grand Rotunda",exit:"Museum Steps",rooms:{"0,0":["clinic","Mummy Room"],"1,0":["outdoor","Dinosaur Hall"],"2,0":["art","Painting Gallery"],"0,1":["library","Ancient Scrolls"],"2,1":["office","Diamond Vault"],"0,2":["kitchen","Museum Cafe"],"1,2":["lab","Space Exhibit"],"2,2":["workshop","Repair Workshop"]},links:["11-10","11-01*","11-21","11-12","00-10","10-20*","00-01","20-21","02-01","02-12*","22-12","22-21*"],big:{"0,0":"mummy","1,0":"dino"},lasers:["0,0","2,1","2,0","1,2"],sn:{kitchen:"Coffee Machine",clinic:"Mummy Table",library:"Ancient Scroll",lab:"Moon Rock",workshop:"Repair Bench",office:"Vault Computer",outdoor:"Dinosaur Bones",art:"Cursed Painting"},story:"Someone stole the cursed diamond, and the statues are angry. Wait until the red lasers switch off, or the killer will know where you are!",hazard:"laser",hatch:["2,0","0,2"]},train:{name:"Night Train",emoji:"\u{1F682}",seed:179,indoor:!0,H:3.2,bg:394764,fog:.085,hemi:[9076634,1578016,.6],floor:[5910324,4925228],wall:5003848,ceil:2761760,trim:11569736,bulb:16765072,blood:3475466,pc:[8007736,4151880,6965808],props:["seat","seat","seat","trunk","table"],hub:"Station Platform",exit:"Last Stop",rooms:{"0,0":["workshop","Locomotive"],"1,0":["kitchen","Dining Car"],"2,0":["clinic","Sleeper Car"],"0,1":["outdoor","Luggage Car"],"2,1":["library","Reading Car"],"0,2":["office","Ticket Hall"],"1,2":["art","Royal Car"],"2,2":["lab","Signal Room"]},links:["11-10*","11-01","11-21","11-12","00-10","10-20*","00-01","20-21","02-01*","02-12","22-12","22-21*"],big:{"0,0":"engine"},sn:{kitchen:"Dining Stove",clinic:"Sleeper Bed",library:"Old Newspapers",lab:"Signal Levers",workshop:"Coal Engine",office:"Ticket Machine",outdoor:"Lost Luggage",art:"Royal Portrait"},story:"The midnight train has no driver and no last stop. When it enters a tunnel, every light goes out...",hazard:"tunnel",hatch:["2,0","0,2"]}},HM=Object.keys(El).map(n=>({id:n,name:El[n].name,emoji:El[n].emoji}));function hv(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Un(n,e){let t=Math.min(255,Math.round((n>>16&255)*e)),i=Math.min(255,Math.round((n>>8&255)*e)),s=Math.min(255,Math.round((n&255)*e));return t<<16|i<<8|s}var uv={table:{w:1.8,h:.8,d:1},couch:{w:2.2,h:.8,d:.9},crate:{w:1,h:1,d:1},bed:{w:2,h:.55,d:.95},coffin:{w:.9,h:.7,d:2},log:{w:2.4,h:.5,d:.55},grave:{w:.8,h:1.1,d:.25},pillar:{w:.7,h:-1,d:.7},tree:{w:.5,h:3.2,d:.5},barrel:{w:.8,h:1.1,d:.8},rack:{w:1.8,h:1.5,d:.6},case:{w:1,h:1.7,d:1},statue:{w:.8,h:2,d:.8},seat:{w:1.9,h:1.1,d:.8},trunk:{w:1.2,h:.7,d:.7},shelf:{w:.6,h:2.1,d:2.2,wall:!0},locker:{w:.6,h:2,d:1.6,wall:!0}};function mp(n,e){let t=El[n],i=!!(e&&e.lockAll),s=hv(t.seed),r=t.H,a=[],o=[],l=[],c=[],u=[],p=[],h=[],g=[],x=(P,O,U,N,X,ue,me,he,ve,Ze)=>P.push({s:O,x:U,y:N+me/2,z:X,w:ue,h:me,d:he,c:ve,f:Ze||0}),_=(P,O,U,N,X,ue,me)=>x(a,"b",P,O,U,N,X,ue,me),f=(P,O,U,N,X,ue,me,he)=>x(o,"b",P,O,U,N,X,ue,me,he),m=(P,O,U,N)=>l.push({x0:P,z0:O,x1:U,z1:N}),v=[];for(let P=0;P<3;P++)for(let O=0;O<3;O++)v.push([O,P]);v.push([1,3]);let E=(P,O)=>P>=0&&P<3&&O>=0&&O<3||P===1&&O===3,S=(P,O)=>P<O?P+"-"+O:O+"-"+P,C=new Map;for(let P of t.links)C.set(S(P.slice(0,2),P.slice(3,5)),{locked:P.endsWith("*")||i});C.set(S("12","13"),{gate:!0});for(let[P,O]of v){let U=P*16,N=O*16,X="hub",ue=t.hub,me="hub";if(P===1&&O===3)X="exit",ue=t.exit,me="exit";else if(!(P===1&&O===1)){let he=t.rooms[P+","+O];X=he[0],ue=he[1],me="room"}u.push({cell:""+P+O,c:P,r:O,tag:X,name:ue,kind:me,x0:U,z0:N,x1:U+16,z1:N+16,cx:U+16/2,cz:N+16/2})}let A=(t.hatch||[]).map((P,O)=>{let U=u.find(N=>N.c+","+N.r===P);return{id:O,room:u.indexOf(U),x:U.x1-2.4,z:U.z0+2.4,ox:U.x1-4.6,oz:U.z0+4.6}}),y=(t.gas||[]).map(P=>{let O=u.find(U=>U.c+","+U.r===P);return{x:O.cx,z:O.cz,r:2.8}}),T=(t.lasers||[]).map(P=>{let O=u.find(U=>U.c+","+U.r===P);return{x0:O.x0+.2,x1:O.x1-.2,z:O.z1-6}});for(let P of u){let O=t.floor[(P.c+P.r)%2];if(P.kind==="hub"&&(O=Un(O,1.25)),P.kind==="exit"&&(O=2050602),_(P.cx,-.3,P.cz,16,.3,16,O),t.indoor)_(P.cx,r,P.cz,16,.3,16,t.ceil),f(P.cx,r-.1,P.cz,.9,.1,.9,P.kind==="exit"?6750105:t.bulb,1),g.push({x:P.cx,y:r-.15,z:P.cz,c:P.kind==="exit"?3407752:t.bulb,r:5.8});else{let U=P.cx+(s()<.5?-1:1)*2.5,N=P.cz+(s()<.5?-1:1)*2.5;_(U,0,N,.14,2.4,.14,t.trim),f(U,2.4,N,.32,.32,.32,P.kind==="exit"?6750105:t.bulb,1),g.push({x:U,y:2.55,z:N,c:P.kind==="exit"?3407752:t.bulb,r:4.6}),m(U-.1,N-.1,U+.1,N+.1)}}function B(P,O,U,N,X){let ue=X==null?[[U,N]]:[[U,X-1.7],[X+1.7,N]];for(let[me,he]of ue){let ve=he-me;if(ve<.02)continue;let Ze=(me+he)/2,Ce=Un(t.wall,.86+.28*s());if(P==="v"?(_(O,0,Ze,.4,r,ve+.4,Ce),_(O,0,Ze,.4+.08,.3,ve+.4,t.trim),m(O-.4/2,me-.4/2,O+.4/2,he+.4/2)):(_(Ze,0,O,ve+.4,r,.4,Ce),_(Ze,0,O,ve+.4,.3,.4+.08,t.trim),m(me-.4/2,O-.4/2,he+.4/2,O+.4/2)),!t.indoor)for(let Oe=me+.8;Oe<he;Oe+=2.3){let ze=a.length;x(a,"k",P==="v"?O:Oe,r-.4,P==="v"?Oe:O,2.8,3.4,2.8,Un(t.wall,.8+.5*s()))}}if(X!=null){t.indoor&&(P==="v"?_(O,3,X,.4,r-3,3.4,Un(t.wall,.9)):_(X,3,O,3.4,r-3,.4,Un(t.wall,.9)));for(let me of[-1,1]){let he=X+me*1.7;P==="v"?_(O,0,he,.4+.14,3,.16,t.trim):_(he,0,O,.16,3,.4+.14,t.trim)}}}function k(P,O,U,N){let X={id:c.length,kind:P.gate?"gate":"lock",o:O,cx:U,cz:N};X.col=O==="v"?{x0:U-.2,z0:N-3.4/2,x1:U+.2,z1:N+3.4/2}:{x0:U-3.4/2,z0:N-.2,x1:U+3.4/2,z1:N+.2},c.push(X),X.kind==="lock"&&(O==="v"?(h.push({door:X.id,x:U-.34,z:N+3.4/2+.4,o:O}),h.push({door:X.id,x:U+.34,z:N-3.4/2-.4,o:O})):(h.push({door:X.id,x:U+3.4/2+.4,z:N-.34,o:O}),h.push({door:X.id,x:U-3.4/2-.4,z:N+.34,o:O})))}for(let[P,O]of v){let U=P*16,N=O*16;if(E(P+1,O)){let X=C.get(S(""+P+O,""+(P+1)+O));B("v",U+16,N,N+16,X?N+16/2:null),X&&(X.locked||X.gate)&&k(X,"v",U+16,N+16/2)}else B("v",U+16,N,N+16,null);if(E(P,O+1)){let X=C.get(S(""+P+O,""+P+(O+1)));B("h",N+16,U,U+16,X?U+16/2:null),X&&(X.locked||X.gate)&&k(X,"h",U+16/2,N+16)}else B("h",N+16,U,U+16,null);E(P-1,O)||B("v",U,N,N+16,null),E(P,O-1)||B("h",N,U,U+16,null)}function W(P,O,U){let N=[12595248,3170496,3186768,13672480];switch(P){case"kitchen":_(O,0,U,1.5,.9,.9,4870230),f(O-.3,.9,U,.45,.05,.45,16742938,1),_(O+.35,.9,U,.4,.35,.4,10066329),m(O-.8,U-.5,O+.8,U+.5);break;case"clinic":_(O,.3,U,2,.25,.95,14474460),_(O-.7,.55,U,.4,.15,.6,16777215),_(O+1.3,0,U+.4,.05,1.7,.05,11184810),f(O+1.3,1.3,U+.4,.14,.3,.1,6737151,0),m(O-1,U-.5,O+1,U+.5);break;case"library":_(O,0,U,1.8,2.1,.55,5913122);for(let X=0;X<4;X++)_(O-.6+X*.4,.9,U+.3,.15,.4,.1,N[X]);m(O-.95,U-.3,O+.95,U+.3);break;case"lab":_(O,0,U,1.9,.9,.8,13620182),f(O-.45,.9,U,.2,.35,.2,4259728,1),_(O+.5,.9,U,.25,.4,.2,2236962),m(O-1,U-.45,O+1,U+.45);break;case"workshop":_(O,0,U,1.9,.95,.85,7031338),_(O+.6,.95,U,.2,.3,.3,3355443),_(O-.4,.95,U,.5,.15,.3,8947848),m(O-1,U-.45,O+1,U+.45);break;case"office":_(O,0,U,1.9,.8,.95,4861984),f(O-.6,.8,U,.15,.35,.15,16769162,1),_(O+.4,.8,U,.5,.05,.4,15658734),m(O-1,U-.5,O+1,U+.5);break;case"outdoor":_(O,0,U,1.1,1.1,1.1,9071162),_(O+.9,0,U+.2,.9,.9,.9,8018474),_(O+.2,1.1,U,.8,.7,.8,10123850),m(O-.6,U-.6,O+1.4,U+.7);break;case"art":_(O-.5,0,U,.07,1.7,.07,6965802),_(O+.5,0,U,.07,1.7,.07,6965802),_(O,.6,U,1.1,1.1,.07,16117984),_(O-.2,1,U+.05,.3,.3,.02,N[0]),_(O+.2,.8,U+.05,.3,.3,.02,N[1]),m(O-.6,U-.2,O+.6,U+.2);break}}u.forEach((P,O)=>{P.kind==="room"&&[[P.x0+3.4,P.z0+3.4],[P.x1-3.4,P.z1-3.4]].forEach(([U,N],X)=>{p.push({id:p.length,room:O,tag:P.tag,x:U,z:N,name:t.sn&&t.sn[P.tag]||cv[P.tag]}),W(P.tag,U,N)})});function G(P,O,U,N){let X=Un(N,.6);if(P==="barrel")x(a,"c",O,0,U,.8,1.1,.8,N),x(a,"c",O,.25,U,.85,.08,.85,3354668),x(a,"c",O,.75,U,.85,.08,.85,3354668);else if(P==="rack"){for(let ue of[-.85,.85])_(O+ue,0,U,.06,1.5,.06,10133672);_(O,1.45,U,1.8,.05,.05,10133672);for(let ue=0;ue<5;ue++)_(O-.64+ue*.32,.55,U,.2,.88,.42,[12075834,4157360,14201148,5216858,9064352][ue])}else if(P==="case"){_(O,0,U,1,.9,1,N),_(O,.9,U,.85,.05,.85,X),f(O,1.05,U,.28,.35,.28,15253584,0);for(let ue of[-.42,.42])for(let me of[-.42,.42])_(O+ue,.9,U+me,.04,.8,.04,12107976);_(O,1.68,U,.9,.04,.9,12107976)}else if(P==="statue")_(O,0,U,.8,.4,.8,X),x(a,"c",O,.4,U,.5,1.1,.5,N),_(O,1.2,U,.75,.2,.3,N),x(a,"c",O,1.55,U,.32,.4,.32,N);else if(P==="seat")_(O,0,U,1.9,.45,.8,X),_(O,.45,U+.05,1.8,.12,.66,N),_(O,.45,U-.33,1.9,.75,.14,N);else if(P==="trunk"){_(O,0,U,1.2,.7,.7,N);for(let ue of[-.4,.4])_(O+ue,0,U,.08,.72,.72,X);_(O,.35,U+.36,.14,.16,.03,14201148)}else return!1;return!0}function re(P){let O=t.big&&t.big[P.c+","+P.r];if(!O)return[];let U=P.cx,N=P.cz,X=1.6,ue=1.6,me=(he,ve,Ze,Ce,Oe,ze)=>x(a,"c",U+he,ve,N+Ze,Ce,Oe,Ce,ze);if(O==="helm"){_(U,0,N,.5,1.2,.5,5913120);for(let he=0;he<8;he++)_(U+Math.cos(he*Math.PI/4)*.55,1.25+Math.sin(he*Math.PI/4)*.55,N+.3,.18,.18,.1,9067056);_(U,1.33,N+.3,1.2,.07,.07,9067056),_(U,.8,N+.3,.07,1.15,.07,9067056)}else if(O==="engine")X=3,ue=1.8,_(U,0,N,3,1.1,1.6,4869976),me(-.9,1.1,0,.7,1.5,6961706),me(.3,1.1,0,.9,.9,5922920),f(U+1,.4,N+.81,.6,.45,.05,16742944,1);else if(O==="fountain")X=ue=3.4,me(0,0,0,3.4,.45,9080984),x(o,"c",U,.42,N,3,.06,3,1858168),me(0,.4,0,.5,1.1,10133672),me(0,1.5,0,1.4,.15,10133672);else if(O==="screen"){X=5,ue=.5,_(U,0,N,5,.4,.5,2760740),_(U,.4,N,5,2.5,.14,1710622);for(let he of[-.08,.08])f(U,.55,N+he,4.6,2.2,.02,5858414,1)}else if(O==="dino"){X=4.6,ue=1.8;let he=14208176;_(U,0,N,4.6,.2,1.8,3811872);for(let ve of[-.35,.35])_(U+.2,.2,N+ve,.2,1.5,.2,he),_(U+.4,.2,N+ve,.6,.12,.25,he);for(let ve=0;ve<9;ve++)_(U-2.1+ve*.42,.95+ve*.11,N,.32,.16+(ve>2?.06:0),.18,he);for(let ve=0;ve<5;ve++)for(let Ze of[-.32,.32])_(U-.1+ve*.28,1+ve*.07,N+Ze,.08,.6,.08,he);_(U+1.7,1.95,N,.4,.5,.25,he),_(U+2.05,2.35,N,1,.35,.5,he),_(U+2.1,2.1,N,.85,.12,.42,he);for(let ve of[-.26,.26])f(U+1.95,2.48,N+ve,.12,.1,.02,16724e3,0)}else if(O==="mummy"){X=1.6,ue=2.8,_(U,0,N,1.6,.6,2.8,11043896),_(U,.6,N,1.1,.35,2.2,14202954),_(U,.9,N-.8,.6,.18,.5,2775712);for(let he=0;he<4;he++)_(U,.93,N-.3+he*.4,1,.05,.12,2775712)}return m(U-X/2,N-ue/2,U+X/2,N+ue/2),[{x0:U-X/2,x1:U+X/2,z0:N-ue/2,z1:N+ue/2}]}let I=P=>{let O=[];for(let[U,N]of[[P.x0,P.cz],[P.x1,P.cz],[P.cx,P.z0],[P.cx,P.z1]])O.push({x0:U-3.2,x1:U+3.2,z0:N-3.2,z1:N+3.2});for(let U of p)U.room===u.indexOf(P)&&O.push({x0:U.x-2.4,x1:U.x+2.4,z0:U.z-2.4,z1:U.z+2.4});for(let U of A)U.room===u.indexOf(P)&&O.push({x0:U.x-2.6,x1:U.x+2.6,z0:U.z-2.6,z1:U.z+2.6});return O},Z=(P,O,U=0)=>P.x0<O.x1+U&&P.x1>O.x0-U&&P.z0<O.z1+U&&P.z1>O.z0-U;for(let P of u){if(P.kind==="exit"){f(P.cx,2.2,P.z1-.5,4,.7,.1,3211104,0);for(let X of[-5,5])_(P.cx+X,0,P.cz,.6,r,.6,t.trim),f(P.cx+X,.2,P.cz,.15,r-.4,.15,3211104,0),m(P.cx+X-.3,P.cz-.3,P.cx+X+.3,P.cz+.3);continue}if(P.kind==="hub"){g.push({x:P.cx,y:1,z:P.cz,c:16724016,r:3.4}),_(P.cx,0,P.cz,1.3,.9,1.3,2763310),f(P.cx,.9,P.cz,.5,.12,.5,16719904,0),m(P.cx-.65,P.cz-.65,P.cx+.65,P.cz+.65);for(let[X,ue]of[[-6,-6],[6,-6],[-6,6],[6,6]])_(P.cx+X,0,P.cz+ue,.8,r,.8,t.trim),m(P.cx+X-.4,P.cz+ue-.4,P.cx+X+.4,P.cz+ue+.4);_(P.cx,0,P.cz,7,.03,7,Un(t.floor[0],.7));continue}for(let X of A)if(X.room===u.indexOf(P)){_(X.x,0,X.z,2.2,.05,2.2,659220);for(let ue of[-1,1])f(X.x+ue*1.05,.05,X.z,.1,.05,2.2,3199231,1),f(X.x,.05,X.z+ue*1.05,2.2,.05,.1,3199231,1);f(X.x,.05,X.z,.3,1.7,.3,3199231,0)}let O=I(P),U=re(P),N=5+Math.floor(s()*3);for(let X=0;X<N;X++){let ue=t.props[Math.floor(s()*t.props.length)],me=uv[ue];for(let he=0;he<25;he++){let ve=me.w,Ze=me.d,Ce,Oe;if(me.wall){let lt=Math.floor(s()*4);lt<2?(ve=me.d,Ze=me.w,Ce=P.x0+2.5+s()*11,Oe=lt===0?P.z0+.4/2+Ze/2+.05:P.z1-.4/2-Ze/2-.05):(Ce=lt===2?P.x0+.4/2+ve/2+.05:P.x1-.4/2-ve/2-.05,Oe=P.z0+2.5+s()*11)}else Ce=P.x0+1.8+s()*(16-3.6),Oe=P.z0+1.8+s()*(16-3.6);let ze={x0:Ce-ve/2,x1:Ce+ve/2,z0:Oe-Ze/2,z1:Oe+Ze/2};if(O.some(lt=>Z(ze,lt))||U.some(lt=>Z(ze,lt,.7)))continue;U.push(ze);let Je=Un(t.pc[Math.floor(s()*t.pc.length)],.8+.4*s());if(ue==="tree")_(Ce,0,Oe,.5,2.2,.5,3811864),x(a,"k",Ce,1.6,Oe,2.6,3.4,2.6,Un(t.wall,.7+.4*s())),m(ze.x0,ze.z0,ze.x1,ze.z1);else if(G(ue,Ce,Oe,Je))m(ze.x0,ze.z0,ze.x1,ze.z1);else{let lt=me.h<0?r:me.h;_(Ce,0,Oe,ve,lt,Ze,Je),m(ze.x0,ze.z0,ze.x1,ze.z1),ue==="table"&&_(Ce,0,Oe,ve*.8,.05,Ze*.8,Un(Je,.6))}break}}for(let X=0;X<2;X++){let ue=.8+s()*.8,me=.6+s()*.8;_(P.x0+2+s()*12,0,P.z0+2+s()*12,ue,.02,me,t.blood)}}let ne=u.find(P=>P.kind==="hub"),te=u.find(P=>P.kind==="exit"),fe=[];for(let P=0;P<12;P++){let O=P/12*Math.PI*2,U=ne.cx+Math.cos(O)*4.6,N=ne.cz+Math.sin(O)*4.6;fe.push({x:U,z:N,yaw:Math.atan2(-(ne.cx-U),-(ne.cz-N))})}let oe=[],de={school:"locker",hospital:"cabinet",mansion:"wardrobe",cabin:"cupboard",asylum:"locker",hotel:"wardrobe",bunker:"locker",carnival:"costume box",graveyard:"stone tomb",ship:"sea cupboard",mall:"changing room",museum:"storage case",train:"luggage cupboard"};return u.forEach((P,O)=>{if(P.kind==="exit")return;let U=[];for(let N of[-6.6,6.6,-5.8,5.8,-5,5,-4.2,4.2])U.push({x:P.cx+N,z:P.z0+.65,dx:0,dz:1,yaw:Math.PI},{x:P.x1-.65,z:P.cz+N,dx:-1,dz:0,yaw:Math.PI/2},{x:P.cx+N,z:P.z1-.65,dx:0,dz:-1,yaw:0},{x:P.x0+.65,z:P.cz+N,dx:1,dz:0,yaw:-Math.PI/2});for(let N=0;N<U.length;N++){let X=U[(N+O*5)%U.length],ue=X.dx?.42:.6,me=X.dx?.6:.42,he={x0:X.x-ue,x1:X.x+ue,z0:X.z-me,z1:X.z+me},ve=X.x+X.dx*1.3,Ze=X.z+X.dz*1.3,Ce={x0:ve-.7,x1:ve+.7,z0:Ze-.7,z1:Ze+.7};if(l.some(mt=>Z(he,mt)||Z(Ce,mt)))continue;let Oe=(mt,ct)=>(mt||[]).every(Wt=>Math.hypot(Wt.x-X.x,Wt.z-X.z)>ct);if(!Oe(p,2.4)||!Oe(h,2)||!Oe(A,2.6)||T.some(mt=>X.x>mt.x0&&X.x<mt.x1&&Math.abs(mt.z-X.z)<2))continue;let ze=Un(t.trim,.85);_(X.x,0,X.z,ue*2,2.25,me*2,ze);let Je=X.x+X.dx*.43,lt=X.z+X.dz*.43,Et=(mt,ct,Wt,Lt)=>_(Je,mt,lt,X.dx?.04:Wt,ct,X.dx?Wt:.04,Lt);Et(.1,2.05,1,Un(ze,.75));for(let mt of[1.45,1.58,1.71,1.84])Et(mt,.06,.8,328965);f(Je+X.dx*.03+(X.dx?0:.38),1,lt+X.dz*.03+(X.dx?.38:0),.06,.24,.06,4905160,0),m(he.x0,he.z0,he.x1,he.z1),oe.push({id:oe.length,x:X.x,z:X.z,ox:ve,oz:Ze,dx:X.dx,dz:X.dz,yaw:X.yaw,name:de[n]||"locker"});break}}),{id:n,hides:oe,name:t.name,emoji:t.emoji,D:t,S:16,H:r,indoor:t.indoor,hazard:t.hazard||"",story:t.story||"",hatches:A,gas:y,lasers:T,rooms:u,doors:c,panels:h,stations:p,parts:a,glow:o,lamps:g,cols:l,spawn:fe,button:{x:ne.cx,z:ne.cz},exit:{x0:te.x0+.6,z0:te.z0+.6,x1:te.x1-.6,z1:te.z1-.6},bounds:{x0:0,z0:0,x1:48,z1:64}}}function gp(n){let{ST:e,V:t,$:i,send:s,toast:r,esc:a,show:o,showBanner:l,flash:c,sfx:u,scareLvl:p}=n,h={energy:0,pu:"",streak:0,speedT:0,ev:null,earned:0,wave:0,mg:null,ghost:null,mann:[],lasers:[],laserOn:!1,chests:new Map},g=()=>"se_purse_"+(e.name||"").trim().toLowerCase(),x={coins:0,own:[],hat:""};function _(){x={coins:0,own:[],hat:""};try{let w=JSON.parse(localStorage.getItem(g())||"{}");x={coins:Math.max(0,+w.coins||0),own:Array.isArray(w.own)?w.own:[],hat:w.hat||""}}catch{}return x.hat&&!x.own.includes(x.hat)&&(x.hat=""),x.hat}function f(){try{localStorage.setItem(g(),JSON.stringify(x))}catch{}}function m(w){h.earned+=w,x.coins+=w,f(),w>=3&&(u.coin(),r("\u{1FA99} +"+w+" coins",1500,"good"))}let v=w=>w.price===0||x.own.includes(w.id);function E(){let w=(D,z)=>{let H=v(D),Y=z==="hat"&&x.hat===D.id,ee=z==="emote"?H?"Key "+(Qs.indexOf(D)+1):"\u{1FA99} "+D.price:Y?"\u2714 Wearing":H?"Wear":"\u{1FA99} "+D.price;return'<button class="shopit'+(Y?" on":"")+(!H&&x.coins<D.price?" poor":"")+'" data-kind="'+z+'" data-id="'+D.id+'"><span>'+D.emoji+"</span><b>"+D.name+"</b><small>"+ee+"</small></button>"};i("shop").innerHTML='<div class="shophead">\u{1FA99} <b>'+x.coins+'</b> coins <small>Answer questions to earn coins. Hats and emotes are just for fun!</small></div><div class="shoprow">'+Al.map(D=>w(D,"hat")).join("")+'</div><div class="shoprow">'+Qs.map(D=>w(D,"emote")).join("")+"</div>",i("shop").querySelectorAll(".shopit").forEach(D=>D.addEventListener("click",()=>S(D.dataset.kind,D.dataset.id)))}function S(w,D){let z=(w==="hat"?Al:Qs).find(H=>H.id===D);if(z){if(v(z))w==="hat"&&(x.hat=x.hat===z.id?"":z.id,u.click());else{if(x.coins<z.price)return r("\u{1FA99} You need "+(z.price-x.coins)+" more coins for the "+z.name+".",2500,"bad");x.coins-=z.price,x.own.push(z.id),u.power(),r(z.emoji+" You bought: <b>"+z.name+"</b>!",2500,"good"),w==="hat"&&(x.hat=z.id)}f(),w==="hat"&&s({t:"hat",hat:x.hat}),E()}}let C={chef:2.2,doctor:1.8,engineer:1.9,detective:1.98,explorer:1.95,artist:1.94,dog:1.88,magician:2.03,firefighter:1.92,guard:1.88},A={},y=(w,D)=>{var z;return A[z=w+(D?"g":"")]||(A[z]=new(D?Tt:vn)({color:w}))},T={},B={lit:new vn({vertexColors:!0,side:2}),glow:new Tt({vertexColors:!0})};function k(w,D){if(!T[w]){let Y=D(),ee={lit:[],glow:[]},ce=Y.userData.spin;Y.updateMatrixWorld(!0);for(let L of Y.children){if(L===ce)continue;let ie=L.geometry.clone().applyMatrix4(L.matrix),se=ie.attributes.position.count,_e=new Float32Array(se*3),ge=L.material.color;for(let ye=0;ye<se;ye++)_e.set([ge.r,ge.g,ge.b],ye*3);ie.setAttribute("color",new zt(_e,3)),ee[L.material.isMeshBasicMaterial?"glow":"lit"].push(ie)}T[w]={keep:ce,lit:ee.lit.length&&mn(ee.lit),glow:ee.glow.length&&mn(ee.glow)}}let z=T[w],H=new Bt;if(z.lit&&H.add(new Ke(z.lit,B.lit)),z.glow&&H.add(new Ke(z.glow,B.glow)),z.keep){let Y=z.keep.clone();H.add(Y),H.userData.spin=Y}return H}let W={},G=(w,D)=>W[w]||(W[w]=D());function re(w){let D=new Bt,z=(H,Y,ee,ce,L,ie,se)=>{let _e=new Ke(H,Y);return _e.position.set(ee,ce,L),_e.rotation.set(ie||0,0,se||0),D.add(_e),_e};if(w==="party")z(G("cone",()=>new Nn(.15,.38,12)),y(15223690),0,.19,0),z(G("ball",()=>new Ft(.05,8,6)),y(16769098),0,.4,0),z(G("ring",()=>new Cn(.13,.02,6,14)),y(4905215),0,.06,0,Math.PI/2);else if(w==="flower"){z(G("ring2",()=>new Cn(.2,.025,6,16)),y(4165450),0,.02,0,Math.PI/2);for(let H=0;H<7;H++)z(G("ball",()=>new Ft(.05,8,6)),y([16743088,16769098,16777215,11565823][H%4]),Math.cos(H*.9)*.2,.04,Math.sin(H*.9)*.2)}else if(w==="cap")z(G("dome",()=>new Ft(.22,12,6,0,6.3,0,1.57)),y(3900150),0,-.02,0),z(G("stick",()=>new en(.012,.012,.14,6)),y(14540253),0,.26,0),D.userData.spin=z(G("blade",()=>new Dt(.44,.015,.06)),y(16728128),0,.33,0);else if(w==="viking"){z(G("dome2",()=>new Ft(.23,12,6,0,6.3,0,1.57)),y(10133672),0,-.03,0);for(let H of[-1,1])z(G("horn",()=>new Nn(.05,.28,8)),y(16051408),H*.27,.14,0,0,-H*.6)}else if(w==="pumpkin"){z(G("pump",()=>new Ft(.25,12,8)),y(15759898),0,.17,0).scale.y=.8,z(G("stem",()=>new en(.03,.04,.1,6)),y(4160042),0,.4,0);for(let H of[-1,1])z(G("eye",()=>new Dt(.07,.07,.03)),y(16769098,!0),H*.09,.21,.225);z(G("mouth",()=>new Dt(.18,.035,.03)),y(16769098,!0),0,.1,.225)}else if(w==="unicorn"){z(G("uni",()=>new Nn(.05,.42,8)),y(16765168),0,.18,.12,.3);for(let H of[-1,1])z(G("ear",()=>new Nn(.05,.14,6)),y(16777215),H*.14,.07,0)}else if(w==="halo")z(G("halo",()=>new Cn(.19,.025,8,20)),y(16772752,!0),0,.22,0,Math.PI/2);else if(w==="crown"){z(G("band",()=>new en(.2,.19,.12,14,1,!0)),y(15909424),0,.06,0);for(let H=0;H<6;H++)z(G("spike",()=>new Nn(.045,.13,5)),y(15909424),Math.cos(H*1.047)*.19,.17,Math.sin(H*1.047)*.19),z(G("gem",()=>new Ft(.025,6,5)),y(H%2?16724048:4235519,!0),Math.cos(H*1.047)*.2,.06,Math.sin(H*1.047)*.2)}return D}function I(w,D,z){if(!z||!Al.some(Y=>Y.id===z))return;let H=k("hat_"+z,()=>re(z));H.position.y=C[D]||1.85,w.add(H),w.userData.hat=H}let Z={};function ne(w){if(!Z[w]){let z=document.createElement("canvas");z.width=z.height=96;let H=z.getContext("2d");H.font="72px sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText(w,48,54),Z[w]=new An(z),Z[w].colorSpace=Pt}let D=new ni(new Hn({map:Z[w],transparent:!0,depthWrite:!1}));return D.scale.set(.6,.6,1),D.position.y=2.9,D}function te(w){let D=Qs[w];if(D){if(!v(D))return r("\u{1FA99} Buy <b>"+D.name+"</b> in the lobby shop ("+D.price+" coins).",2200);s({t:"emote",k:D.id})}}function fe(w){let D=Qs.find(H=>H.id===w.k);if(!D)return;if(w.id===e.id)return r(D.emoji+" "+D.name+"!",1200,"good");let z=e.players.get(w.id);!z||!z.av||(z.emo&&z.av.remove(z.emo.s),z.emo={k:w.k,t:2.6,s:ne(D.emoji)},z.av.add(z.emo.s))}function oe(w,D,z){let H=w.av.userData;if(H.hat&&H.hat.userData.spin&&(H.hat.userData.spin.rotation.y=z*14),H.armR.rotation.z=H.armL.rotation.z=0,!w.emo)return;if(w.emo.t-=D,w.emo.t<=0){w.av.remove(w.emo.s),w.emo=null;return}let Y=Math.sin(z*12);w.emo.k==="wave"?(H.armR.rotation.x=0,H.armR.rotation.z=2.6+Y*.35):w.emo.k==="cheer"?(H.armR.rotation.z=2.8,H.armL.rotation.z=-2.8,w.av.position.y=Math.abs(Y)*.18):w.emo.k==="dance"?(H.armR.rotation.z=1.4+Y*.8,H.armL.rotation.z=-1.4+Y*.8,H.legL.rotation.x=Y*.5,H.legR.rotation.x=-Y*.5,w.av.rotation.y+=Y*.4):w.emo.k==="spin"&&(H.armR.rotation.z=1.5,H.armL.rotation.z=-1.5,w.av.rotation.y+=(2.6-w.emo.t)*9)}let de=["\u2605","\u25CF","\u25B2","\u25A0"],P=["#ffcf3a","#4aa8ff","#5fe39a","#ff7b7b"],O=w=>w.map(D=>[Math.random(),D]).sort((D,z)=>D[0]-z[0]).map(D=>D[1]);function U(w){e.waitingQ=!1,e.phase==="play"&&(e.qbox={mg:!0,n:0,locked:!1},h.mg={id:w.id,g:w.g,dead:!1},document.exitPointerLock&&document.exitPointerLock(),i("lockhint").style.display="none",o("mgbox",!0),({wires:me,lights:he,dial:ve}[w.g]||me)(h.mg))}function N(){h.mg&&(h.mg.dead=!0,clearInterval(h.mg.timer),h.mg=null,o("mgbox",!1))}function X(w){w.dead||w.won||(w.won=!0,u.power(),i("mgMsg").textContent="\u2705 Great! Now the question\u2026",setTimeout(()=>{w.dead||(N(),e.qbox=null,e.waitingQ=!0,setTimeout(()=>e.waitingQ=!1,3e3),s({t:"mgdone",id:w.id}))},900))}function ue(w,D,z){i("mgTitle").textContent=w,i("mgHelp").textContent=D,i("mgArea").innerHTML=z,i("mgMsg").textContent=""}function me(w){let D=O([0,1,2,3]),z=O([0,1,2,3]),H=null,Y=0,ee=(ce,L)=>'<button class="wire" data-s="'+L+'" data-i="'+ce+'" style="--c:'+P[ce]+'">'+de[ce]+"</button>";ue("\u{1F50C} Fix the wires","Click a shape on the left, then the SAME shape on the right.",'<div id="wires"><svg id="wsvg"></svg><div>'+D.map(ce=>ee(ce,"L")).join("")+"</div><div>"+z.map(ce=>ee(ce,"R")).join("")+"</div></div>"),i("mgArea").querySelectorAll(".wire").forEach(ce=>ce.addEventListener("click",()=>{if(!ce.classList.contains("ok"))if(ce.dataset.s==="L")i("mgArea").querySelectorAll(".sel").forEach(L=>L.classList.remove("sel")),ce.classList.add("sel"),H=ce,u.click();else if(!H)i("mgMsg").textContent="\u{1F448} Pick a shape on the left first.";else if(H.dataset.i===ce.dataset.i){let L=i("wires").getBoundingClientRect(),ie=H.getBoundingClientRect(),se=ce.getBoundingClientRect();i("wsvg").innerHTML+='<line x1="'+(ie.right-L.left)+'" y1="'+(ie.top+ie.height/2-L.top)+'" x2="'+(se.left-L.left)+'" y2="'+(se.top+se.height/2-L.top)+'" stroke="'+P[+ce.dataset.i]+'" stroke-width="8" stroke-linecap="round"/>',ce.classList.add("ok"),H.classList.add("ok"),H.classList.remove("sel"),H=null,u.coin(),i("mgMsg").textContent="",++Y===4&&X(w)}else i("mgMsg").textContent="Not the same shape. Try again!",u.click()}))}function he(w){let D=[Math.floor(Math.random()*4)];for(;D.length<4;)D.push((D[D.length-1]+1+Math.floor(Math.random()*3))%4);let z=2,H=0,Y=!0;ue("\u{1F4A1} Memory lights","Watch the lights. Then press them in the same order. (Keys 1 2 3 4 work too)",'<div id="pads">'+de.map((ie,se)=>'<button class="pad" data-i="'+se+'" style="--c:'+P[se]+'">'+ie+"<small>"+(se+1)+"</small></button>").join("")+"</div>");let ee=[...i("mgArea").querySelectorAll(".pad")],ce=(ie,se)=>{ee[ie].classList.add("lit"),u.pad(ie),setTimeout(()=>ee[ie].classList.remove("lit"),se)},L=()=>{Y=!0,H=0,i("mgMsg").textContent="\u{1F440} Watch\u2026";let ie=0;clearInterval(w.timer),w.timer=setInterval(()=>{if(w.dead)return clearInterval(w.timer);ie<z?ce(D[ie++],420):(clearInterval(w.timer),Y=!1,i("mgMsg").textContent="\u{1F449} Your turn!")},700)};w.press=ie=>{if(!(Y||w.won)){if(ce(ie,200),D[H]!==ie){Y=!0,i("mgMsg").textContent="Almost! Watch again.",setTimeout(()=>!w.dead&&L(),900);return}if(!(++H<z)){if(z>=D.length)return X(w);z++,Y=!0,i("mgMsg").textContent="\u2B50 Good! One more light.",setTimeout(()=>!w.dead&&L(),900)}}},ee.forEach(ie=>ie.addEventListener("click",()=>w.press(+ie.dataset.i))),L()}function ve(w){let D=0,z=90+Math.random()*180,H=0,Y=0,ee=performance.now();ue("\u{1F510} Crack the safe","Press STOP (or the space bar) when the needle is in the GREEN part.",'<div id="dial"><div id="dzone"></div><div id="dneedle"></div><b id="dhits">0 / 3</b></div><button class="big" id="dstop" style="max-width:240px">STOP</button>');let ce=()=>i("dzone").style.background="conic-gradient(from "+(z-35)+"deg,#2fb36b 0 70deg,transparent 70deg)";ce(),w.timer=setInterval(()=>{let L=performance.now(),ie=Math.min(.1,(L-ee)/1e3);ee=L,!(w.dead||w.won)&&((Y-=ie)<=0&&(D=(D+ie*(95+H*25))%360),i("dneedle")&&(i("dneedle").style.transform="rotate("+D+"deg)"))},30),w.stop=()=>{if(w.won||Y>0)return;let L=Math.abs((D-z+540)%360-180);if(Y=.5,L<=38){if(H++,u.coin(),i("dhits").textContent=H+" / 3",i("mgMsg").textContent="\u2714 Click!",H>=3)return X(w);z=(D+120+Math.random()*140)%360,ce()}else u.click(),i("mgMsg").textContent="Missed the green. Try again!"},i("dstop").addEventListener("click",w.stop)}function Ze(w){let D=h.mg;return D?(D.press&&"1234".includes(w)&&D.press(+w-1),D.stop&&w===" "&&D.stop(),!0):!1}let Ce={speed:["\u26A1","Speed boost"],shield:["\u{1F6E1}\uFE0F","Shield"],hint:["\u{1F4A1}","Extra hint"]};function Oe(w){w.slot!==void 0&&(h.pu=w.slot),u.power(),r(w.k==="hint"?"\u{1F4A1} <b>Power-up: extra hint!</b> Use it inside a question.":Ce[w.k][0]+" <b>Power-up: "+Ce[w.k][1]+"!</b> Press <b>X</b> to use it.",3500,"good")}function ze(){if(!e.ghost){if(!h.pu)return r("No power-up yet. Get 3 answers right in a row!",1800);s({t:"usepu"})}}function Je(w){h.pu="",w.k==="speed"&&(h.speedT=w.dur,u.run(),r("\u26A1 <b>SPEED!</b> Run!",1800,"good"))}let lt=()=>e.ghost&&e.role!=="killer"&&e.phase==="play";function Et(w){if(!lt())return!1;if(w==="g")h.energy>=5?r("\u{1F47B} Your ghost energy is full. Use it! Press 1 or 2.",2e3):!e.qbox&&!e.waitingQ&&(e.waitingQ=!0,s({t:"ask",kind:"ghost",id:0}),setTimeout(()=>e.waitingQ=!1,3e3));else if(w==="1")s({t:"gpow",k:"shield"});else if(w==="2")s({t:"gpow",k:"haunt"});else return!1;return!0}function mt(w){e.slowT=Math.max(e.slowT||0,w.dur),e.flick=1.2,p()>=1&&(e.dark=Math.max(e.dark,w.why==="haunt"?1:.5),u.sting()),u.whisper(),r(w.why==="haunt"?"\u{1F47B} <b>A ghost is haunting you!</b> You are slow\u2026":"\u{1F47B} <b>BOO!</b> The ghost touched you. You are slow for a moment.",3e3,"bad")}let ct={treasure:["\u{1F4B0} TREASURE RUSH!","Treasure chests appeared! Find the gold lights and press <b>E</b>."],ghost:["\u{1F47B} GHOST CHASE!","A ghost is hunting for students. RUN! It can slow you, but it cannot catch you."],double:["\u2728 DOUBLE POINTS!","Every right answer gives double points and coins!"],dark:["\u{1F526} LIGHTS OUT!","It is dark everywhere. Stay close to your friends\u2026"]};function Wt(w,D){h.ev={k:w.k,end:performance.now()+w.secs*1e3},cn(),(w.chests||[]).forEach(xn),!D&&ct[w.k]&&(l(ct[w.k][0],ct[w.k][1],4e3),w.k==="ghost"?u.whisper():w.k!=="dark"&&u.power())}function Lt(){h.ev=null,cn(),h.ghost&&(h.ghost.g.visible=!1)}function xn(w){if(!t.scene)return;let D=new Bt,z=(H,Y,ee)=>{let ce=new Ke(H,Y);return ce.position.y=ee,D.add(ce),ce};z(G("chest",()=>new Dt(.9,.5,.6)),y(8014368),.25),z(G("lid",()=>new Dt(.94,.2,.64)),y(10117680),.6),z(G("lock",()=>new Dt(.16,.2,.68)),y(15909424,!0),.5),z(G("beam",()=>new en(.3,.3,3.4,10,1,!0)),A.beam||(A.beam=new Tt({color:16762938,transparent:!0,opacity:.3,depthWrite:!1})),2),D.position.set(w.x,0,w.z),t.scene.add(D),h.chests.set(w.id,{...w,g:D})}function cn(){for(let w of h.chests.values())t.scene&&t.scene.remove(w.g);h.chests.clear()}function _n(w){let D=h.chests.get(w.id);D&&(t.scene.remove(D.g),h.chests.delete(w.id));let z=e.players.get(w.by);w.by!==e.id&&r("\u{1F4B0} "+a(z?z.name:"Someone")+" found a treasure chest!",2200)}function q(){if(e.ghost)return null;for(let w of h.chests.values()){let D=Math.hypot(e.pos.x-w.x,e.pos.z-w.z);if(D<2.8)return{kind:"chest",id:w.id,d:D-2,text:"\u{1F4B0} Press <b>E</b> \u2013 OPEN THE TREASURE!"}}return null}function yn(w){if(w.k==="wave")h.wave=w.secs,h.waveLen=w.secs,u.rumble(5),u.creak(),r("\u{1F30A} <b>BIG WAVE!</b> Hold on tight!",3e3,"bad");else if(w.k==="tunnel")e.blackout=w.secs,e.flick=1,u.rumble(w.secs),r("\u{1F687} <b>TUNNEL!</b> All the lights are out!",3500,"bad");else return!1;return!0}function yt(w){w.me?(u.alarm(),c("#c00",350),r("\u{1F6A8} <b>LASER ALARM!</b> The killer knows where you are! Wait for the red light to switch off next time.",4500,"bad")):(e.pings.push({x:w.x,z:w.z,t:9}),u.hint(),r("\u{1F6A8} <b>Laser alarm</b> in the "+a(w.room)+"!",4500,"bad"))}function vt(w){let D=e.map&&e.map.hazard;return p()<1||e.ghost?0:D==="wave"?Math.sin(w*.7)*.012+(h.wave>0?Math.sin((1-h.wave/h.waveLen)*Math.PI*4)*.085*Math.min(1,h.wave):0):D==="tunnel"?Math.sin(w*9)*.0016:0}function Me(w){h.mann=[],h.lasers=[];let D=()=>{let z=new Bt,H=(Y,ee,ce,L)=>{let ie=new Ke(Y,y(15129810));return ie.position.set(ee,ce,L),z.add(ie),ie};H(G("mbody",()=>new Xt(.2,.45,3,8)),0,1.05,0),H(G("mhead",()=>new Ft(.17,10,8)),0,1.65,0).scale.y=1.25;for(let Y of[-1,1]){H(G("mleg",()=>new Xt(.075,.55,2,6)),Y*.1,.4,0);let ee=H(G("marm",()=>new Xt(.05,.45,2,6)),Y*.28,1.12,.12);ee.rotation.x=Y>0?-1.2:-.3}return H(G("mstand",()=>new en(.3,.3,.04,14)),0,.02,0),z};for(let z=0;z<(w||0);z++){let H=k("mannequin",D);t.scene.add(H),h.mann.push({g:H,x:null,z:0})}for(let z of e.map.lasers||[]){let H=new Bt;for(let Y of[.45,1,1.55]){let ee=new Ke(new Dt(z.x1-z.x0,.035,.035),A.laser||(A.laser=new Tt({color:16719904,transparent:!0,opacity:.9})));ee.position.set((z.x0+z.x1)/2,Y,z.z),H.add(ee)}t.scene.add(H),h.lasers.push({...z,g:H})}}function kt(w){if(w.gh&&t.scene){if(!h.ghost||h.ghost.scene!==t.scene){let D=n.makeGhost();D.scale.setScalar(1.35),t.scene.add(D),h.ghost={g:D,scene:t.scene,x:w.gh[0],z:w.gh[1],tx:0,tz:0};for(let z of[-1,1]){let H=new Ke(G("geye",()=>new Ft(.05,8,6)),y(16719904,!0));H.position.set(z*.09,1.78,.2),D.add(H)}}h.ghost.g.visible||(h.ghost.x=w.gh[0],h.ghost.z=w.gh[1],h.ghost.g.visible=!0),h.ghost.tx=w.gh[0],h.ghost.tz=w.gh[1]}(w.mq||[]).forEach(([D,z],H)=>{let Y=h.mann[H];Y&&(Y.x===null&&Y.g.position.set(D,0,z),Y.x=D,Y.z=z)}),h.laserOn=!!w.lz}function Be(w,D){e.paused||(h.speedT=Math.max(0,h.speedT-w),h.wave=Math.max(0,h.wave-w));let z=Math.min(1,w*8);for(let H of h.chests.values())H.g.rotation.y=D*.8;if(h.ghost&&h.ghost.g.visible){let H=h.ghost;H.x+=(H.tx-H.x)*z,H.z+=(H.tz-H.z)*z,H.g.position.set(H.x,.3+Math.sin(D*3)*.15,H.z),H.g.rotation.y=Math.atan2(e.pos.x-H.x,e.pos.z-H.z)}for(let H of h.mann){if(H.x===null)continue;let Y=H.g.position,ee=H.x-Y.x,ce=H.z-Y.z;ee*ee+ce*ce>4e-4&&(H.g.rotation.y=Math.atan2(ee,ce)),Y.x+=ee*z,Y.z+=ce*z}for(let H of h.lasers)H.g.visible=h.laserOn}function We(){h.mg&&!(e.qbox&&e.qbox.mg)&&N();let w=h.streak%3,D=[];D.push("<div>\u{1FA99} <b>"+x.coins+"</b></div>"),e.ghost||(D.push('<div title="right answers in a row">\u{1F525} '+"\u25CF".repeat(w)+"\u25CB".repeat(3-w)+(h.streak>=3?" <b>\xD7"+h.streak+"</b>":"")+"</div>"),h.speedT>0&&D.push('<div class="hot">\u26A1 '+Math.ceil(h.speedT)+" s</div>"),h.pu&&D.push('<div class="hot">'+Ce[h.pu][0]+" Press <b>X</b></div>")),h.ev&&D.push('<div class="evt">'+(ct[h.ev.k]?ct[h.ev.k][0]:"")+" "+Math.max(0,Math.ceil((h.ev.end-performance.now())/1e3))+" s</div>"),h.lasers.length&&D.push('<div class="'+(h.laserOn?"red":"grn")+'">'+(h.laserOn?"\u{1F534} Lasers ON":"\u{1F7E2} Lasers off")+"</div>"),i("funbar").innerHTML=D.join("");let z=lt();i("ghostbox").style.display=z?"block":"none",i("abil").style.display=z?"none":"flex",z&&(i("ghostbox").innerHTML='<b>\u{1F47B} Help your friends!</b><div class="gen">Energy '+"\u{1F535}".repeat(h.energy)+"\u26AA".repeat(5-h.energy)+'</div><div><kbd>G</kbd> Answer a question: +1 energy</div><div class="'+(h.energy>=1?"":"off")+'"><kbd>1</kbd> \u{1F6E1}\uFE0F Shield a friend (1)</div><div class="'+(h.energy>=2?"":"off")+'"><kbd>2</kbd> \u{1F631} Haunt the killer (2)</div>')}function R(w,D){for(let z of h.chests.values())w.fillStyle="#ffc83a",w.beginPath(),w.arc(z.x*D,z.z*D,4.5,0,7),w.fill(),w.fillStyle="#000",w.fillText("$",z.x*D,z.z*D+3);h.ghost&&h.ghost.g.visible&&(w.font="13px sans-serif",w.fillText("\u{1F47B}",h.ghost.x*D,h.ghost.z*D+4),w.font="8px sans-serif");for(let z of h.lasers)w.fillStyle=h.laserOn?"#ff3030":"#553",w.fillRect(z.x0*D,z.z*D-.7,(z.x1-z.x0)*D,1.4)}function b(w){let D=w.fun||{};Object.assign(h,{energy:D.energy||0,pu:D.pu||"",streak:D.streak||0,speedT:0,wave:0,ev:null,ghost:null,laserOn:!1}),h.chests.clear(),w.resume||(h.earned=0),N(),Me(D.nm),D.ev&&Wt(D.ev,!0)}function $(w){switch(w.t){case"coin":m(w.n);break;case"mini":U(w);break;case"streak":h.streak=w.n,w.n&&w.n%3===2&&r("\u{1F525} 2 in a row! One more for a power-up!",1800,"good");break;case"pu":Oe(w);break;case"puok":Je(w);break;case"en":h.energy=w.n;break;case"spook":mt(w);break;case"ev":Wt(w);break;case"evend":Lt();break;case"chest":_n(w);break;case"emote":fe(w);break;case"laser":yt(w);break;default:return!1}return!0}return i("mgClose").addEventListener("click",()=>n.closeQuestion()),{F:h,loadPurse:_,renderShop:E,wearHat:I,animateAvatar:oe,doEmote:te,miniKey:Ze,usePower:ze,ghostKey:Et,isHelper:lt,nearChest:q,onHazard:yn,cameraTilt:vt,onSnap:kt,frame:Be,hud:We,drawMini:R,start:b,onMsg:$,purse:()=>x,addCoins:m}}var sa={secs:2.5,wait:14,boost:1.5};function xp(n){let{ST:e,V:t,$:i,send:s,toast:r,esc:a,flash:o,sfx:l,scareLvl:c,showBanner:u,setMusicRate:p}=n,h={on:!1,hide:null,chase:!1,fin:!1,run:0,rest:0,beat:0,siren:0,red:0},g=new Ye(16722458);function x(){if(h.hide)return{kind:"unhide",only:!0,d:0,text:"\u{1F6AA} Press <b>E</b> \u2013 Come out"};if(!h.on||e.ghost)return null;let I=null;for(let Z of e.map.hides){let ne=Math.hypot(e.pos.x-Z.ox,e.pos.z-Z.oz);ne<1.7&&(!I||ne<I.d)&&(I={kind:"hide",id:Z.id,d:ne,text:e.role==="killer"?"\u{1F440} Press <b>E</b> \u2013 CHECK this "+Z.name:"\u{1F6AA} Press <b>E</b> \u2013 HIDE in this "+Z.name})}return I}function _(I){if(I.kind==="unhide")s({t:"unhide"});else if(I.kind==="hide")s({t:e.role==="killer"?"check":"hide",id:I.id});else return!1;return!0}function f(I){let Z=e.map.hides[I.id];h.hide={s:Z,end:performance.now()+I.max*1e3,max:I.max},e.pos.x=Z.x+Z.dx*.56,e.pos.z=Z.z+Z.dz*.56,e.yaw=Z.yaw,e.pitch=0,l.door(),i("hidefx").style.display="block",r("\u{1F92B} <b>You are hiding.</b> Stay quiet! Do not stay too long.",2600,"good")}function m(I){h.hide=null,i("hidefx").style.display="none",e.pos.x=I.x,e.pos.z=I.z,I.why!=="quiet"&&(l.door(),I.why==="time"&&r("\u{1F62E}\u200D\u{1F4A8} You cannot stay in there any longer. Run!",2600,"bad"),I.why==="found"&&(c()>=1&&(l.sting(),o("#a00",300)),r("\u{1F631} <b>THE KILLER FOUND YOU! RUN!</b>",3e3,"bad"),h.rest=0))}function v(I){if(I.me)return l.creak(),r("\u{1F50A} <b>CREAK!</b> The killer heard you. Come out soon!",2600,"bad");e.pings.push({x:I.x,z:I.z,t:5}),l.creak(),r("\u{1F442} You hear a noise in the <b>"+a(I.room)+"</b>\u2026",3e3,"bad")}function E(I){let Z=e.map&&e.map.hides[I.id];Z&&Math.hypot(e.pos.x-Z.x,e.pos.z-Z.z)<10&&l.creak()}function S(I){h.chase=I.on,I.on?(r(h.rest>0?"\u{1F3C3} <b>THE KILLER IS CHASING YOU!</b> Run or hide!":"\u{1F3C3} <b>THE KILLER IS CHASING YOU!</b> Press <b>SPACE</b> to sprint!",2800,"bad"),c()>=1&&l.sting()):I.won&&(l.hint(),r("\u{1F62E}\u200D\u{1F4A8} <b>You got away!</b> +5 points",2600,"good"))}function C(){if(!(!h.on||e.ghost||e.role==="killer"||h.hide||h.run>0)){if(h.rest>0)return r("\u{1F62E}\u200D\u{1F4A8} You are tired. Rest "+Math.ceil(h.rest)+" s.",1200);h.run=sa.secs,l.run()}}function A(I){return e.role==="killer"?h.fin&&!e.ghost?1.1:1:h.run>0&&!I?sa.boost:1}function y(I,Z){h.fin=I.on,h.siren=0,p(I.on&&c()>=1?1.18:1),I.on&&!Z&&u("\u{1F534} FINAL MINUTES!",e.role==="killer"?"All doors are open and you are faster. Catch them!":"ALL DOORS ARE OPEN! The killer is faster now. Finish and get out!",5e3)}function T(I,Z){let ne=c()<1,te=e.phase==="play"&&!e.paused&&!e.onBreak;if(te&&(h.run>0?(h.run-=I,h.run<=0&&(h.run=0,h.rest=sa.wait)):h.rest=Math.max(0,h.rest-I)),h.hide){let oe=h.hide.s.yaw,de=Math.atan2(Math.sin(e.yaw-oe),Math.cos(e.yaw-oe));e.yaw=oe+Math.max(-.9,Math.min(.9,de)),e.pitch=Math.max(-.35,Math.min(.35,e.pitch))}h.chase&&te&&!ne&&(h.beat-=I)<=0&&(h.beat=.29,h.n=(h.n||0)+1,l.chaseBeat(h.n)),i("chasefx").style.opacity=h.chase&&te?ne?.15:.55+.25*Math.sin(Z*5):0;let fe=h.fin&&!ne&&!e.ghost&&e.phase==="play"?.45+.35*Math.sin(Z*2.5):0;h.red+=(fe-h.red)*Math.min(1,I*3),t.hemi&&(t.hemi!==h.hemi&&(h.hemi=t.hemi,h.base=t.hemi.color.clone()),t.hemi.color.copy(h.base).lerp(g,h.red),t.hemi.intensity*=1+h.red*.8),h.fin&&te&&!ne&&(h.siren-=I)<=0&&(h.siren=18,l.siren())}function B(){let I=i("runbar"),Z=h.on&&e.phase==="play"&&!e.ghost&&e.role!=="killer";if(I.style.display=Z?"block":"none",Z){let ne=1,te="\u{1F3C3} SPACE = sprint",fe="ok";h.hide?(ne=Math.max(0,(h.hide.end-performance.now())/1e3/h.hide.max),te="\u{1F92B} Hiding",fe=ne<.5?"low":"ok"):h.run>0?(ne=h.run/sa.secs,te="\u26A1 SPRINT!",fe="run"):h.rest>0&&(ne=1-h.rest/sa.wait,te="\u{1F62E}\u200D\u{1F4A8} Tired\u2026",fe="low"),I.className=fe,I.querySelector("i").style.width=Math.round(ne*100)+"%",I.querySelector("span").textContent=te}}function k(I,Z){if(!(!h.on||e.ghost)){I.fillStyle="#4ad8c8";for(let ne of e.map.hides)I.fillRect(ne.x*Z-2,ne.z*Z-2.5,4,5)}}function W(I){let Z=I.int||{};Object.assign(h,{on:!!Z.on,hide:null,chase:!1,fin:!1,run:0,rest:0,red:0}),i("hidefx").style.display="none",Z.fin&&y({on:!0},!0)}function G(){h.hide=null,h.chase=!1,h.fin=!1,i("hidefx").style.display="none",i("chasefx").style.opacity=0,i("runbar").style.display="none"}function re(I){switch(I.t){case"hidden":f(I);break;case"unhide":m(I);break;case"noise":v(I);break;case"hidefx":E(I);break;case"chase":S(I);break;case"final":y(I);break;default:return!1}return!0}return{I:h,nearest:x,interact:_,sprint:C,speed:A,frame:T,hud:B,drawMini:k,start:W,stop:G,onMsg:re}}var j=n=>document.getElementById(n);var Fe=null,jn=null,Cl=null,nt=null,Fh=.8,Lh=2,Dh=null,ra=null,oi={},Ph={},dv=["scream","jumpscare","step","run","door_open","creak","correct","wrong","hint","revive","lamp","heartbeat","killer_power","alarm","body_found","exit_open","time_warning","escape","win","lose"],Ih={graveyard:[[13.57,1],[17.48,.55],[86.38,.4],[105.97,.5],[109.41,.4],[113.79,.35],[133.72,.7],[136.94,.95],[157.64,.4],[163.07,.4],[202.65,.5],[208.9,.4],[282.34,.45],[345.99,.35],[379.41,.85],[383.33,.5],[386.48,.45],[390.07,.4],[427.77,.35],[431.04,.38]]},fv=1.78,Ti=null,kh={};function _p(n){Ti=n}var pv={cabin:"school",hospital:"school",mansion:"school",school:"hospital",asylum:"hospital",hotel:"mansion",bunker:"school",carnival:"mansion",ship:"asylum",mall:"carnival",museum:"mansion",train:"bunker"};function yp(){if(Fe){Fe.state==="suspended"&&Fe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Fe=new n,jn=Fe.createGain(),jn.gain.value=Fh,jn.connect(Fe.destination),Cl=Fe.createBuffer(1,Fe.sampleRate*2,Fe.sampleRate);let e=Cl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;dv.forEach(er)}function er(n){return Ph[n]||(Ph[n]=fetch(n+".mp3").then(e=>{if(!e.ok||!(e.headers.get("content-type")||"").includes("audio"))throw new Error("missing");return e.arrayBuffer()}).then(e=>Fe.decodeAudioData(e)).then(e=>(oi[n]=e,e)).catch(()=>null)),Ph[n]}var vp=n=>!!oi[n],bp=()=>({loaded:Object.keys(oi),music:!!(nt&&nt.music),escape:!!(nt&&nt.escape),ducked:!!(nt&&nt.ducked),state:Fe&&Fe.state,ph:nt&&nt.t0!=null?(Fe.currentTime-nt.t0)%nt.dur:null,dur:nt&&nt.dur,thunder:!!(nt&&nt.thunder),lobby:!!wi,lat:Fe?Bh():0,late:nt&&nt.late,strike:kh}),Sp=!1;function Rl(n){Fh=n,jn&&!Sp&&(jn.gain.value=n)}function Mp(n){Sp=n,jn&&(jn.gain.value=n?0:Fh)}function aa(n){Lh=n}function mv(n){if(!Fe.createStereoPanner)return null;let e=Fe.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,n||0)),e}function Uh(n,e){let t=mv(e);t?(n.connect(t),t.connect(jn)):n.connect(jn)}function ut(n,e,t,i,s,r,a){if(!Fe)return;let o=Fe.currentTime+(a||0),l=Fe.createOscillator(),c=Fe.createGain();l.type=n,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(1,t),o+i),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+Math.min(.03,i/4)),c.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c),Uh(c,r),l.start(o),l.stop(o+i+.05)}function Hi(n,e,t,i,s,r,a,o){if(!Fe)return;let l=Fe.currentTime+(a||0),c=Fe.createBufferSource();c.buffer=Cl,c.loop=!0;let u=Fe.createBiquadFilter();u.type=e,u.Q.value=o||1,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(Math.max(20,i),l+n);let p=Fe.createGain();p.gain.setValueAtTime(1e-4,l),p.gain.exponentialRampToValueAtTime(s,l+Math.min(.04,n/3)),p.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(u),u.connect(p),Uh(p,r),c.start(l,Math.random()),c.stop(l+n+.05)}function Ct(n,e,t){t=t||{};let i=oi[n];if(!i||!Fe)return null;let s=Fe.createBufferSource();s.buffer=i,s.loop=!!t.loop,t.rate&&(s.playbackRate.value=t.rate);let r=Fe.createGain(),a=Fe.currentTime;return t.dur!=null?(r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e,a+.02),r.gain.setValueAtTime(e,a+Math.max(.03,t.dur-.05)),r.gain.linearRampToValueAtTime(0,a+t.dur)):r.gain.value=e,s.connect(r),Uh(r,t.pan),t.dur!=null?s.start(0,t.offset||0,t.dur):s.start(0,t.offset||0),{s,gn:r}}var Te={step(n,e){let t=n??1;if(oi.step){Ct("step",.7*t,{offset:Math.random()*Math.max(.1,oi.step.duration-.5),dur:.4,pan:e,rate:.92+Math.random()*.16});return}Hi(.09,"bandpass",380,160,.05*t,e)},run(){Ct("run",.8)||ut("sine",400,700,.3,.1)},door(){Ct("door_open",.8)||(ut("sawtooth",90,45,.7,.12),Hi(.7,"lowpass",500,120,.15))},correct(){Ct("correct",.9)||Te.chime()},wrong(){Ct("wrong",.9)||Te.buzz()},hint(){Ct("hint",.9)||Te.chime()},revive(){Ct("revive",1)||Te.chime()},lamp(){Ct("lamp",.8)||Te.chime()},bark(){ut("sawtooth",520,200,.14,.12),ut("sawtooth",540,210,.14,.12,0,.22)},chime(){ut("sine",660,660,.35,.12),ut("sine",880,880,.5,.12,0,.12),ut("sine",1320,1320,.6,.1,0,.24)},buzz(){ut("square",140,110,.45,.14),ut("square",100,80,.45,.1,0,.05)},click(){ut("sine",520,400,.06,.06)},creak(){if(oi.creak){Ct("creak",.5,{rate:.85+Math.random()*.3,pan:Math.random()*2-1});return}Hi(1.2+Math.random(),"bandpass",300+Math.random()*300,900+Math.random()*500,.05,Math.random()*2-1,0,14)},thud(){ut("sine",70,35,.35,.2,Math.random()*2-1)},rumble(n){Hi(n||4,"lowpass",140,70,.35),ut("sine",48,36,n||4,.16)},chaseBeat(n){ut("sine",n%2?95:72,38,.2,.42),n%4===0&&ut("sawtooth",n%8?116:110,n%8?116:110,.5,.05)},siren(){for(let n=0;n<2;n++)ut("triangle",420,760,1.1,.07,0,n*2.2),ut("triangle",760,420,1.1,.07,0,n*2.2+1.1)},coin(){ut("square",988,988,.08,.05),ut("square",1319,1319,.22,.05,0,.08)},power(){[523,659,784,1046].forEach((n,e)=>ut("triangle",n,n,.16,.12,0,e*.07))},pad(n){ut("sine",[392,494,587,784][n],[392,494,587,784][n],.3,.14)},whisper(){for(let n=0;n<4;n++)Hi(.35,"bandpass",1500+Math.random()*1500,2500,.05,Math.random()*2-1,n*.3,4)},killerNear(){Ct("killer_power",.7)||Te.whisper()},heart(){ut("sine",62,38,.18,.28),ut("sine",58,36,.2,.22,0,.2)},heartLoop(n){if(!n){if(ra){try{ra.s.stop()}catch{}ra=null}return}!ra&&oi.heartbeat&&(ra=Ct("heartbeat",.9,{loop:!0}))},alarm(){if(!Ct("alarm",.8))for(let n=0;n<6;n++)ut("square",n%2?520:760,n%2?520:760,.3,.07,0,n*.3)},bodyFound(){Ct("body_found",.9)||(Te.alarm(),Te.gong())},exitAlarm(){Ct("exit_open",.8)||Te.alarm()},warn(){Ct("time_warning",.9)||Te.gong()},gong(){ut("sine",110,100,2.2,.25),ut("sine",220,200,1.8,.1),Hi(1.5,"bandpass",500,200,.08)},sting(){Ct("jumpscare",1)||(ut("sawtooth",880,700,.9,.22),ut("sawtooth",933,740,.9,.22),ut("sawtooth",1250,1e3,.9,.18),Hi(.9,"highpass",1500,4e3,.3))},scream(n){let e=n??1;if(!Ct("scream",e)){for(let t=0;t<3;t++)ut("sawtooth",700+t*90,1500+t*120,1.3,.16*e,0,t*.02),ut("sawtooth",1100+t*50,900,1.1,.08*e,0,.25+t*.03);Hi(1.3,"bandpass",2200,3200,.25*e,0,0,2),ut("sine",120,60,1.4,.3*e)}},escape(){Ct("escape",1)||Te.win()},win(){Ct("win",.9)||[523,659,784,1046].forEach((n,e)=>ut("triangle",n,n,.5,.15,0,e*.16))},lose(){Ct("lose",.9)||[392,330,262,196].forEach((n,e)=>ut("sawtooth",n,n*.98,.7,.12,0,e*.3))}};async function gv(n){let e="music_"+n;return await er(e)?e:(e="music_"+(pv[n]||"school"),await er(e)?e:null)}var Tp=.5;function Oh(n){if(xv(),oa(),!Fe)return;let e=[],t=Fe.createGain();t.gain.value=1e-4,t.gain.exponentialRampToValueAtTime(.09,Fe.currentTime+4),t.connect(jn);let i=Fe.createBiquadFilter();i.type="lowpass",i.frequency.value=220,i.connect(t);for(let g of[55,55.7,82.4]){let x=Fe.createOscillator();x.type="sawtooth",x.frequency.value=g,x.connect(i),x.start(),e.push(x)}let s=Fe.createOscillator(),r=Fe.createGain();s.frequency.value=.12,r.gain.value=70,s.connect(r),r.connect(i.frequency),s.start(),e.push(s);let a=Fe.createBufferSource();a.buffer=Cl,a.loop=!0;let o=Fe.createBiquadFilter();o.type="bandpass",o.frequency.value=400,o.Q.value=.8;let l=Fe.createGain();l.gain.value=.03;let c=Fe.createOscillator(),u=Fe.createGain();c.frequency.value=.07,u.gain.value=250,c.connect(u),u.connect(o.frequency),c.start(),a.connect(o),o.connect(l),l.connect(jn),a.start(),e.push(a,c);let p={nodes:e,g:t,music:null,escape:null,ducked:!1};nt=p,Ih[n]&&er("thunder_strike"),gv(n).then(g=>{nt!==p||!g||(p.music=Ct(g,1e-4,{loop:!0}),p.music&&Ih[n]&&g==="music_"+n&&(p.t0=Fe.currentTime,p.dur=oi[g].duration,p.thunder=Ih[n],wp(p,!0)),p.music&&(p.music.gn.gain.setTargetAtTime(p.ducked?.12:Tp,Fe.currentTime,1.5),t.gain.setTargetAtTime(.03,Fe.currentTime,2)))});let h=()=>{if(nt===p){if(Lh>=1){let g=Math.random();g<.4?Te.creak():g<.7?Te.thud():Lh>=2&&Te.whisper()}Dh=setTimeout(h,6e3+Math.random()*12e3)}};Dh=setTimeout(h,4e3)}var Bh=()=>Math.min(.3,Fe&&(Fe.outputLatency||Fe.baseLatency)||0);function wp(n,e){if(nt!==n||!n.thunder)return;let t=n.thunder,i=(Fe.currentTime-n.t0)%n.dur;e&&(n.idx=t.findIndex(l=>l[0]>i+.05),n.idx<0&&(n.idx=0));let s=t[n.idx][0]-i;s<-.5&&(s+=n.dur);let r=Bh(),a=t[n.idx][1];n.idx=(n.idx+1)%t.length,clearTimeout(n.thTimer);let o=Math.max(0,(s+r)*1e3-20);n.due=performance.now()+o,n.thTimer=setTimeout(()=>{nt===n&&(n.late=Math.round(performance.now()-n.due),Ti&&Ti(a),wp(n,!1))},o)}function Ep(){if(!Fe){Ti&&Ti(1);return}let n=Bh();if(!oi.thunder_strike){Te.thud(),setTimeout(()=>Ti&&Ti(.8),150);return}Ct("thunder_strike",.95);let e=Math.max(0,(fv+n)*1e3-20),t=performance.now()+e;kh.set=performance.now(),setTimeout(()=>{kh.late=Math.round(performance.now()-t),Ti&&Ti(1)},e)}var wi=null,Nh=!1;async function zh(){Nh=!0,!(!Fe||wi)&&(!await er("music_lobby")||!Nh||wi||(wi=Ct("music_lobby",1e-4,{loop:!0}),wi&&wi.gn.gain.setTargetAtTime(.4,Fe.currentTime,1.5)))}function xv(){if(Nh=!1,!wi)return;let n=wi;wi=null,n.gn.gain.setTargetAtTime(1e-4,Fe.currentTime,.4),setTimeout(()=>{try{n.s.stop()}catch{}},1800)}function Gh(n){nt&&(nt.ducked=n,nt.music&&nt.music.gn.gain.setTargetAtTime(n?.12:nt.escape?.1:Tp,Fe.currentTime,.4))}async function Ap(){let n=nt;!n||n.escape||!await er("music_escape")||nt!==n||(n.escape=Ct("music_escape",1e-4,{loop:!0}),n.escape&&n.escape.gn.gain.setTargetAtTime(.55,Fe.currentTime,1),n.music&&n.music.gn.gain.setTargetAtTime(.08,Fe.currentTime,1))}function Cp(n){nt&&nt.music&&!nt.thunder&&Fe&&nt.music.s.playbackRate.setTargetAtTime(n,Fe.currentTime,.8)}function oa(){if(clearTimeout(Dh),Te.heartLoop(!1),!!nt){for(let n of nt.nodes)try{n.stop()}catch{}try{nt.g.disconnect()}catch{}clearTimeout(nt.thTimer);for(let n of[nt.music,nt.escape])if(n)try{n.s.stop()}catch{}nt=null}}var Vh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return _v(e).buffer}};function _v(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Xh(n){return new Hh(n).unpack()}function qh(n){let e=new Wh,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Hh=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,a;for(;i<e;)r=t[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Wh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|i+1023<<20|r/a&1048575,l=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Vh,this._textEncoder=new TextEncoder}};var Pp=!0,Ip=!0;function tr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function li(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){la("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,l){if(o!==e)return r.apply(this,arguments);let c=u=>{let p=t(u);p&&(l.handleEvent?l.handleEvent(p):l(p))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[o,c])};let a=s.removeEventListener;s.removeEventListener=function(o,l){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(l))return a.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function Lp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Pp=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Dp(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ip=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function la(){if(typeof window=="object"){if(Pp)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function nr(n,e){Ip&&console.warn(n+" is deprecated, please use "+e+" instead.")}function kp(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(tr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(tr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(tr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=tr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Rp(n){return Object.prototype.toString.call(n)==="[object Object]"}function jh(n){return Rp(n)?Object.keys(n).reduce(function(e,t){let i=Rp(n[t]),s=i?jh(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Yh(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Yh(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Yh(n,n.get(s),t)})}))}function Zh(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&Yh(n,o,s)})}),s}var Ll={};Aa(Ll,{fixNegotiationNeeded:()=>tu,shimAddTrackRemoveTrack:()=>eu,shimAddTrackRemoveTrackWithNative:()=>Fp,shimGetSendersWithDtmf:()=>Kh,shimGetUserMedia:()=>Pl,shimMediaStream:()=>Jh,shimOnTrack:()=>$h,shimPeerConnection:()=>Il,shimSenderReceiverGetStats:()=>Qh});var Np=la;function Pl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let l={};return Object.keys(o).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let u=typeof o[c]=="object"?o[c]:{ideal:o[c]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let p=function(h,g){return h?h+g.charAt(0).toUpperCase()+g.slice(1):g==="deviceId"?"sourceId":g};if(u.ideal!==void 0){l.optional=l.optional||[];let h={};typeof u.ideal=="number"?(h[p("min",c)]=u.ideal,l.optional.push(h),h={},h[p("max",c)]=u.ideal,l.optional.push(h)):(h[p("",c)]=u.ideal,l.optional.push(h))}u.exact!==void 0&&typeof u.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[p("",c)]=u.exact):["min","max"].forEach(h=>{u[h]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[p(h,c)]=u[h])})}),o.advanced&&(l.optional=(l.optional||[]).concat(o.advanced)),l},s=function(o,l){if(e.version>=61)return l(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let c=function(u,p,h){p in u&&!(h in u)&&(u[h]=u[p],delete u[p])};o=JSON.parse(JSON.stringify(o)),c(o.audio,"autoGainControl","googAutoGainControl"),c(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let c=o.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let u=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let p;if(c.exact==="environment"||c.ideal==="environment"?p=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(p=["front"]),p)return t.mediaDevices.enumerateDevices().then(h=>{h=h.filter(x=>x.kind==="videoinput");let g=h.find(x=>p.some(_=>x.label.toLowerCase().includes(_)));return!g&&h.length&&p.includes("back")&&(g=h[h.length-1]),g&&(o.video.deviceId=c.exact?{exact:g.deviceId}:{ideal:g.deviceId}),o.video=i(o.video),Np("chrome: "+JSON.stringify(o)),l(o)})}o.video=i(o.video)}return Np("chrome: "+JSON.stringify(o)),l(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,l,c){s(o,u=>{t.webkitGetUserMedia(u,l,p=>{c&&c(r(p))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>o(c).then(u=>{if(c.audio&&!u.getAudioTracks().length||c.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(p=>{p.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function Jh(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function $h(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(l=>l.track&&l.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else li(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Kh(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,l){let c=s.apply(this,arguments);return c||(c=e(this,o),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let l=this._senders.indexOf(o);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(l=>l.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Qh(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>Zh(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),li(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>Zh(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(l=>{l.track===s&&(r?o=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(a?o=!0:a=l),l.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Fp(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(l)===-1&&this._shimmedLocalStreams[o.id].push(l):this._shimmedLocalStreams[o.id]=[o,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(c=>{if(this.getSenders().find(p=>p.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>o.indexOf(c)===-1);this._shimmedLocalStreams[a.id]=[a].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let l=this._shimmedLocalStreams[o].indexOf(a);l!==-1&&this._shimmedLocalStreams[o].splice(l,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function eu(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Fp(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(p=>this._reverseStreams[p.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(p=>{if(this.getSenders().find(g=>g.track===p))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let p=new n.MediaStream(u.getTracks());this._streams[u.id]=p,this._reverseStreams[p.id]=u,u=p}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,p){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let h=[].slice.call(arguments,1);if(h.length!==1||!h[0].getTracks().find(_=>_===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[p.id];if(x)x.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([u]);this._streams[p.id]=_,this._reverseStreams[_.id]=p,this.addStream(_)}return this.getSenders().find(_=>_.track===u)};function r(c,u){let p=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{let g=c._reverseStreams[h],x=c._streams[g.id];p=p.replace(new RegExp(x.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:p})}function a(c,u){let p=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{let g=c._reverseStreams[h],x=c._streams[g.id];p=p.replace(new RegExp(g.id,"g"),x.id)}),new RTCSessionDescription({type:u.type,sdp:p})}["createOffer","createAnswer"].forEach(function(c){let u=n.RTCPeerConnection.prototype[c],p={[c](){let h=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[x=>{let _=r(this,x);h[0].apply(null,[_])},x=>{h[1]&&h[1].apply(null,x)},arguments[2]]):u.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[c]=p[c]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let h;Object.keys(this._streams).forEach(g=>{this._streams[g].getTracks().find(_=>u.track===_)&&(h=this._streams[g])}),h&&(h.getTracks().length===1?this.removeStream(this._reverseStreams[h.id]):h.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Il(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function tu(n,e){e.version>102||li(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Nl={};Aa(Nl,{shimAddTransceiver:()=>lu,shimCreateAnswer:()=>uu,shimCreateOffer:()=>hu,shimGetDisplayMedia:()=>Up,shimGetParameters:()=>cu,shimGetStats:()=>iu,shimGetUserMedia:()=>Dl,shimOnTrack:()=>nu,shimPeerConnection:()=>kl,shimRTCDataChannel:()=>ou,shimReceiverGetStats:()=>ru,shimRemoveStream:()=>au,shimSenderGetStats:()=>su});function Dl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){nr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,o,l){o in a&&!(l in a)&&(a[l]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Up(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function nu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function kl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function iu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!a)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((u,p)=>{l.set(p,Object.assign({},u,{type:t[u.type]||u.type}))})}return l}).then(a,o)}}function su(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function ru(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),li(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function au(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){nr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function ou(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function lu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:o}=a,l=o.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(l).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function cu(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function hu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function uu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Fl={};Aa(Fl,{shimAudioContext:()=>yu,shimCallbacksAPI:()=>pu,shimConstraints:()=>Op,shimCreateOfferLegacy:()=>_u,shimGetUserMedia:()=>mu,shimLocalStreamsAPI:()=>du,shimRTCIceServerUrls:()=>gu,shimRemoteStreamsAPI:()=>fu,shimTrackEventTransceiver:()=>xu});function du(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function fu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function pu(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(c,u){let p=arguments.length>=2?arguments[2]:arguments[0],h=t.apply(this,[p]);return u?(h.then(c,u),Promise.resolve()):h},e.createAnswer=function(c,u){let p=arguments.length>=2?arguments[2]:arguments[0],h=i.apply(this,[p]);return u?(h.then(c,u),Promise.resolve()):h};let o=function(l,c,u){let p=s.apply(this,[l]);return u?(p.then(c,u),Promise.resolve()):p};e.setLocalDescription=o,o=function(l,c,u){let p=r.apply(this,[l]);return u?(p.then(c,u),Promise.resolve()):p},e.setRemoteDescription=o,o=function(l,c,u){let p=a.apply(this,[l]);return u?(p.then(c,u),Promise.resolve()):p},e.addIceCandidate=o}function mu(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Op(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Op(n){return n&&n.video!==void 0?Object.assign({},n,{video:jh(n.video)}):n}function gu(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(nr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function xu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function _u(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function yu(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Su={};Aa(Su,{removeExtmapAllowMixed:()=>Bl,shimAddIceCandidateNullOrEmpty:()=>da,shimConnectionState:()=>Ol,shimMaxMessageSize:()=>ha,shimParameterlessSetLocalDescription:()=>fa,shimRTCIceCandidate:()=>ca,shimRTCIceCandidateRelayProtocol:()=>Ul,shimSendThrowTypeError:()=>ua});var ir=gd(bu());function ca(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=ir.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,li(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Ul(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||li(n,"icecandidate",e=>{if(e.candidate){let t=ir.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ha(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let l=ir.default.splitSections(o.sdp);return l.shift(),l.some(c=>{let u=ir.default.parseMLine(c);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let l=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(o){let l=65536;return e.browser==="firefox"&&(e.version<57?o===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(o,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let u=ir.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?c=parseInt(u[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),u=r(arguments[0],l),p;c===0&&u===0?p=Number.POSITIVE_INFINITY:c===0||u===0?p=Math.max(c,u):p=Math.min(c,u);let h={};Object.defineProperty(h,"maxMessageSize",{get(){return p}}),this._sctp=h}return a.apply(this,arguments)}}function ua(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},li(n,"datachannel",s=>(t(s.channel,s.target),s))}function Ol(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Bl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function da(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function fa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var yv=gd(bu());function Bp({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=la,i=kp(n),s={browserDetails:i,commonShim:Su,extractVersion:tr,disableLog:Lp,disableWarnings:Dp,sdp:yv};switch(i.browser){case"chrome":if(!Ll||!Il||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Ll,da(n,i),fa(n,i),Pl(n,i),Jh(n,i),Il(n,i),$h(n,i),eu(n,i),Kh(n,i),Qh(n,i),tu(n,i),ca(n,i),Ul(n,i),Ol(n,i),ha(n,i),ua(n,i),Bl(n,i);break;case"firefox":if(!Nl||!kl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Nl,da(n,i),fa(n,i),Dl(n,i),kl(n,i),iu(n,i),nu(n,i),au(n,i),su(n,i),ru(n,i),ou(n,i),lu(n,i),cu(n,i),hu(n,i),uu(n,i),ca(n,i),Ol(n,i),ha(n,i),ua(n,i);break;case"safari":if(!Fl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Fl,da(n,i),fa(n,i),gu(n,i),_u(n,i),pu(n,i),du(n,i),fu(n,i),xu(n,i),mu(n,i),yu(n,i),ca(n,i),Ul(n,i),ha(n,i),ua(n,i),Bl(n,i);break;default:t("Unsupported browser!");break}return s}var vv=Bp({window:typeof window>"u"?void 0:window}),Mu=vv;function us(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Gl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),l=e.slice(a,o),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),a=o,r++}return this._dataCount++,t}}};function bv(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Tu=Mu.default||Mu,pa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Tu.browserDetails.browser}getVersion(){return Tu.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Tu.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Sv=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Gp=()=>Math.random().toString(36).slice(2),zp={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},wu=class extends Gl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=zp,this.browser=pa.getBrowser(),this.browserVersion=pa.getVersion(),this.pack=qh,this.unpack=Xh,this.supports=(function(){let t={browser:pa.isBrowserSupported(),webRTC:pa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(zp),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!pa.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Sv,this.randomToken=Gp}},Mn=new wu,Mv="PeerJS: ";var Eu=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Mv,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Le=new Eu,Uu={},Tv=Object.prototype.hasOwnProperty,gn="~";function _a(){}Object.create&&(_a.prototype=Object.create(null),new _a().__proto__||(gn=!1));function wv(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Vp(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new wv(t,i||n,s),a=gn?gn+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function zl(n,e){--n._eventsCount===0?n._events=new _a:delete n._events[e]}function ln(){this._events=new _a,this._eventsCount=0}ln.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Tv.call(t,i)&&e.push(gn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};ln.prototype.listeners=function(e){var t=gn?gn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};ln.prototype.listenerCount=function(e){var t=gn?gn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};ln.prototype.emit=function(e,t,i,s,r,a){var o=gn?gn+e:e;if(!this._events[o])return!1;var l=this._events[o],c=arguments.length,u,p;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,a),!0}for(p=1,u=new Array(c-1);p<c;p++)u[p-1]=arguments[p];l.fn.apply(l.context,u)}else{var h=l.length,g;for(p=0;p<h;p++)switch(l[p].once&&this.removeListener(e,l[p].fn,void 0,!0),c){case 1:l[p].fn.call(l[p].context);break;case 2:l[p].fn.call(l[p].context,t);break;case 3:l[p].fn.call(l[p].context,t,i);break;case 4:l[p].fn.call(l[p].context,t,i,s);break;default:if(!u)for(g=1,u=new Array(c-1);g<c;g++)u[g-1]=arguments[g];l[p].fn.apply(l[p].context,u)}}return!0};ln.prototype.on=function(e,t,i){return Vp(this,e,t,i,!1)};ln.prototype.once=function(e,t,i){return Vp(this,e,t,i,!0)};ln.prototype.removeListener=function(e,t,i,s){var r=gn?gn+e:e;if(!this._events[r])return this;if(!t)return zl(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!i||a.context===i)&&zl(this,r);else{for(var o=0,l=[],c=a.length;o<c;o++)(a[o].fn!==t||s&&!a[o].once||i&&a[o].context!==i)&&l.push(a[o]);l.length?this._events[r]=l.length===1?l[0]:l:zl(this,r)}return this};ln.prototype.removeAllListeners=function(e){var t;return e?(t=gn?gn+e:e,this._events[t]&&zl(this,t)):(this._events=new _a,this._eventsCount=0),this};ln.prototype.off=ln.prototype.removeListener;ln.prototype.addListener=ln.prototype.on;ln.prefixed=gn;ln.EventEmitter=ln;Uu=ln;var ds={};us(ds,"ConnectionType",()=>Xi);us(ds,"PeerErrorType",()=>Vt);us(ds,"BaseConnectionErrorType",()=>Au);us(ds,"DataConnectionErrorType",()=>Ou);us(ds,"SerializationType",()=>jl);us(ds,"SocketEventType",()=>Wi);us(ds,"ServerMessageType",()=>on);var Xi=(function(n){return n.Data="data",n.Media="media",n})({}),Vt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Au=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Ou=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),jl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Wi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),on=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Hp="1.5.5",Cu=class extends Uu.EventEmitter{constructor(e,t,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Hp),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Le.log("Server message received:",r)}catch{Le.log("Invalid server message",s.data);return}this.emit(Wi.Message,r)},this._socket.onclose=s=>{this._disconnected||(Le.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Wi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Le.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Le.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:on.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Wi.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Vl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Xi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Le.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Le.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(Le.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:on.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Le.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Au.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Le.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Au.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Le.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Le.log("Listening for data channel"),e.ondatachannel=a=>{Le.log("Received data channel");let o=a.channel;r.getConnection(t,i)._initializeDataChannel(o)},Le.log("Listening for remote stream"),e.ontrack=a=>{Le.log("Received remote stream");let o=a.streams[0],l=r.getConnection(t,i);if(l.type===Xi.Media){let c=l;this._addStreamToMediaConnection(o,c)}}}cleanup(){Le.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Le.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Xi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:on.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Vt.WebRTC,s),Le.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Vt.WebRTC,i),Le.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Le.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:on.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Vt.WebRTC,s),Le.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Vt.WebRTC,i),Le.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Le.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Le.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Vt.WebRTC,a),Le.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){Le.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Le.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Vt.WebRTC,t),Le.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Le.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Le.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Le.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Hl=class extends Uu.EventEmitter{emitError(e,t){Le.error("Error:",t),this.emit("error",new Ru(`${e}`,t))}},Ru=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Wl=class extends Hl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Du,ga=class ga extends Wl{get type(){return Xi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ga.ID_PREFIX+Mn.randomToken(),this._negotiator=new Vl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Le.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case on.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case on.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Le.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Le.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Du=new WeakMap,ur(ga,Du,ga.ID_PREFIX="mc_");var Xl=ga,Pu=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${i}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Hp),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Le.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Mn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Mn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Le.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ku,Nu,hs=class hs extends Wl{get type(){return Xi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||hs.ID_PREFIX+Gp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Vl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Le.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ou.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case on.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case on.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Le.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};ku=new WeakMap,Nu=new WeakMap,ur(hs,ku,hs.ID_PREFIX="dc_"),ur(hs,Nu,hs.MAX_BUFFERED_AMOUNT=8388608);var ql=hs,ya=class extends ql{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ql.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Le.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ma=class extends ya{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Gl,this.serialization=jl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Xh(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=bv(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=qh(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Le.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Iu=class extends ya{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=jl.None}},Lu=class extends ya{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Mn.chunkedMTU){this.emitError(Ou.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=jl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Fu,xa=class xa extends Hl{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Iu,json:Lu,binary:ma,"binary-utf8":ma,default:ma},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Mn.CLOUD_HOST,port:Mn.CLOUD_PORT,path:"/",key:xa.DEFAULT_KEY,token:Mn.randomToken(),config:Mn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Mn.CLOUD_HOST?this._options.secure=Mn.isSecure():this._options.host==Mn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Le.setLogFunction(this._options.logFunction),Le.logLevel=this._options.debug||0,this._api=new Pu(t),this._socket=this._createServerConnection(),!Mn.supports.audioVideo&&!Mn.supports.data){this._delayedAbort(Vt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Mn.validateId(i)){this._delayedAbort(Vt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Vt.ServerError,s))}_createServerConnection(){let e=new Cu(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Wi.Message,t=>{this._handleMessage(t)}),e.on(Wi.Error,t=>{this._abort(Vt.SocketError,t)}),e.on(Wi.Disconnected,()=>{this.disconnected||(this.emitError(Vt.Network,"Lost connection to server."),this.disconnect())}),e.on(Wi.Close,()=>{this.disconnected||this._abort(Vt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case on.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case on.Error:this._abort(Vt.ServerError,i.msg);break;case on.IdTaken:this._abort(Vt.UnavailableID,`ID "${this.id}" is taken`);break;case on.InvalidKey:this._abort(Vt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case on.Leave:Le.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case on.Expire:this.emitError(Vt.PeerUnavailable,`Could not connect to peer ${s}`);break;case on.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),Le.warn(`Offer received for existing Connection ID:${r}`)),i.type===Xi.Media){let l=new Xl(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=l,this._addConnection(s,a),this.emit("call",l)}else if(i.type===Xi.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=l,this._addConnection(s,a),this.emit("connection",l)}else{Le.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let l of o)a.handleMessage(l);break}default:{if(!i){Le.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):Le.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Le.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Xl(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Le.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Le.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Le.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Le.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Le.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Le.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Vt.ServerError,t))}};Fu=new WeakMap,ur(xa,Fu,xa.DEFAULT_KEY="peerjs");var Yl=xa;var ke=128,je=1,ci=!1;function ps(){let n=document.createElement("canvas");return n.width=n.height=ke,n}function ms(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sr(n,e,t,i,s,r){t=Math.round(t*je*je);for(let a=0;a<t;a++){let o=(1+e()*s)*je;n.fillStyle=(r&&e()<.4?"rgba(255,255,255,":"rgba(0,0,0,")+(e()*i).toFixed(3)+")",n.fillRect(e()*ke,e()*ke,o,o)}}function rr(n,e,t){if(ci){for(let i=0;i<7;i++){let s=e()*ke,r=(2+e()*5)*je,a=n.createLinearGradient(0,0,0,ke*(.4+e()*.6));a.addColorStop(0,"rgba(0,0,0,"+(.1*t).toFixed(3)+")"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(s,0,r,ke)}for(let i=0;i<4;i++){let s=e()*ke,r=e()*ke,a=n.createRadialGradient(s,r,1,s,r,(14+e()*26)*je);a.addColorStop(0,"rgba(0,0,0,"+(.16*t).toFixed(3)+")"),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,ke,ke)}n.strokeStyle="rgba(0,0,0,"+(.13*t).toFixed(3)+")",n.lineWidth=je;for(let i=0;i<10;i++){let s=e()*ke,r=e()*ke;n.beginPath(),n.moveTo(s,r),n.lineTo(s+(6+e()*14)*je,r+(e()-.5)*8*je),n.stroke()}}}function gs(n){let e=new An(n);return e.wrapS=e.wrapT=Us,e.colorSpace=Pt,e.anisotropy=ci?4:2,e}function qi(n){let e=ms(n),t=ps(),i=t.getContext("2d");i.fillStyle="#e9e9e9",i.fillRect(0,0,ke,ke);for(let a=0;a<5;a++){let o=i.createRadialGradient(e()*ke,e()*ke,2*je,e()*ke,e()*ke,(30+e()*30)*je);o.addColorStop(0,"rgba(0,0,0,.10)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,i.fillRect(0,0,ke,ke)}sr(i,e,700,.1,2,!0),i.strokeStyle="rgba(0,0,0,.28)",i.lineWidth=je,i.beginPath();let s=(20+e()*80)*je,r=0;for(i.moveTo(s,r);r<ke;)s+=(e()-.5)*12*je,r+=(6+e()*8)*je,i.lineTo(s,r);return i.stroke(),rr(i,e,1),gs(t)}function va(n,e){let t=ms(n),i=ps(),s=i.getContext("2d"),r=ke/e;s.fillStyle="#efefef",s.fillRect(0,0,ke,ke);for(let a=0;a<e;a++)for(let o=0;o<e;o++)s.fillStyle="rgba(0,0,0,"+(t()*(ci?.11:.07)).toFixed(3)+")",s.fillRect(a*r,o*r,r,r),ci&&(s.fillStyle="rgba(255,255,255,.35)",s.fillRect(a*r+2*je,o*r+2*je,r-5*je,2*je));s.fillStyle="rgba(30,30,30,.55)";for(let a=0;a<e;a++)s.fillRect(a*r,0,2*je,ke),s.fillRect(0,a*r,ke,2*je);return sr(s,t,500,.12,2,!1),rr(s,t,1.2),gs(i)}function Bu(n){let e=ms(n),t=ps(),i=t.getContext("2d");i.fillStyle="#e4e4e4",i.fillRect(0,0,ke,ke);for(let s=0;s<8;s++)i.fillStyle="rgba(0,0,0,.13)",i.fillRect(s*16*je,0,8*je,ke);i.fillStyle="rgba(0,0,0,.28)";for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=(s*32+16)*je,o=(r*32+16)*je;i.beginPath(),i.moveTo(a,o-5*je),i.lineTo(a+4*je,o),i.lineTo(a,o+5*je),i.lineTo(a-4*je,o),i.closePath(),i.fill(),ci&&(i.fillStyle="rgba(255,255,255,.22)",i.beginPath(),i.arc(a,o,1.6*je,0,7),i.fill(),i.fillStyle="rgba(0,0,0,.28)")}return sr(i,e,400,.1,2,!1),rr(i,e,1.1),gs(t)}function zu(n){let e=ms(n),t=ps(),i=t.getContext("2d"),s=ke/4;for(let r=0;r<4;r++){let a=e()*ke;i.fillStyle="rgba("+(205+e()*40|0)+","+(205+e()*40|0)+","+(205+e()*40|0)+",1)",i.fillRect(0,r*s,ke,s);for(let o=0;o<14*(ci?2:1);o++){i.strokeStyle="rgba(0,0,0,"+(.06+e()*.1).toFixed(2)+")",i.beginPath();let l=r*s+e()*s;i.moveTo(0,l),i.lineTo(ke,l+(e()-.5)*3*je),i.stroke()}i.fillStyle="rgba(20,20,20,.6)",i.fillRect(a%ke,r*s,2*je,s),i.fillRect(0,r*s,ke,2*je)}return rr(i,e,1),gs(t)}function Wp(n){let e=ms(n),t=ps(),i=t.getContext("2d");i.fillStyle="#d6d6d6",i.fillRect(0,0,ke,ke),sr(i,e,1400,.28,4,!0),i.strokeStyle="rgba(0,0,0,.22)",i.lineWidth=je;for(let s=0;s<140*je;s++){let r=e()*ke,a=e()*ke;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(e()-.5)*5*je,a-(3+e()*5)*je),i.stroke()}if(ci)for(let s=0;s<6;s++){let r=e()*ke,a=e()*ke,o=i.createRadialGradient(r,a,1,r,a,(10+e()*18)*je);o.addColorStop(0,"rgba(60,40,20,.28)"),o.addColorStop(1,"rgba(60,40,20,0)"),i.fillStyle=o,i.fillRect(0,0,ke,ke)}return gs(t)}function Zl(n){let e=ms(n),t=ps(),i=t.getContext("2d");return i.fillStyle="#e2e2e2",i.fillRect(0,0,ke,ke),sr(i,e,900,.16,1,!1),i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,0,ke,2*je),i.fillRect(0,0,2*je,ke),i.fillRect(0,ke/2,ke,je),i.fillRect(ke/2,0,je,ke),rr(i,e,1.4),gs(t)}function fs(n){let e=ms(n),t=ps(),i=t.getContext("2d");i.fillStyle="#dcdcdc",i.fillRect(0,0,ke,ke);for(let s=0;s<46*(ci?2:1);s++){i.strokeStyle="rgba(0,0,0,"+(.05+e()*.14).toFixed(2)+")",i.lineWidth=(1+e()*2)*je;let r=e()*ke;i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+(e()-.5)*14*je,ke*.3,r+(e()-.5)*14*je,ke*.7,r+(e()-.5)*8*je,ke),i.stroke()}return sr(i,e,150,.12,2,!1),rr(i,e,.8),gs(t)}function Xp(n,e){switch(ci=!!e,ke=ci?256:128,je=ke/128,n){case"hospital":return{w:va(11,4),f:va(12,4),c:Zl(13),p:qi(14)};case"mansion":return{w:Bu(21),f:zu(22),c:qi(23),p:fs(24)};case"cabin":return{w:Wp(31),f:Wp(32),c:qi(33),p:fs(34)};case"ship":return{w:zu(51),f:zu(52),c:fs(53),p:fs(54)};case"mall":return{w:qi(61),f:va(62,2),c:Zl(63),p:qi(64)};case"museum":return{w:Bu(71),f:va(72,2),c:qi(73),p:qi(74)};case"train":return{w:fs(81),f:Bu(82),c:Zl(83),p:fs(84)};default:return{w:qi(41),f:va(42,2),c:Zl(43),p:fs(44)}}}function qp(n){let e=document.createElement("canvas");e.width=512,e.height=80*n.length;let t=e.getContext("2d");n.forEach((s,r)=>{let a=r*80;t.fillStyle="#17202a",t.fillRect(0,a,512,80),t.strokeStyle="#d8c070",t.lineWidth=5,t.strokeRect(4,a+4,504,72),t.fillStyle="#f4efe0",t.font="bold 40px Inter, DejaVu Sans, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s.toUpperCase(),256,a+80/2+2,480)});let i=new An(e);return i.colorSpace=Pt,i.anisotropy=4,{tex:i,rows:n.length}}function Yp(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new An(n);return i.colorSpace=Pt,i}function jp(){let n=document.createElement("canvas");n.width=64,n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(32,50,2,32,60,56);t.addColorStop(0,"rgba(200,225,255,.9)"),t.addColorStop(.5,"rgba(160,200,255,.35)"),t.addColorStop(1,"rgba(160,200,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(32,62,30,60,0,0,7),e.fill(),e.fillStyle="rgba(0,0,30,.6)",e.beginPath(),e.ellipse(24,40,4,7,0,0,7),e.ellipse(40,40,4,7,0,0,7),e.fill();let i=new An(n);return i.colorSpace=Pt,i}var Ma=new URLSearchParams(location.search),Ev=!!Ma.get("debug"),at=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),or=(n,e,t)=>Math.max(e,Math.min(t,n));function Av(){let n=Ma.get("pjs");if(n){let[e,t]=n.split(":");return{host:e,port:+t,path:"/",secure:!1,debug:0}}return{debug:0}}var Ta=1.6,Zp=.35,Jp=4,d={name:"",code:"",job:"chef",q:1,id:0,role:"crew",phase:"join",lobby:[],map:null,mapId:"",players:new Map,doors:[],bodies:[],tasks:[],prog:[0,0],clues:[],alive:!0,escaped:!1,ghost:!1,charges:{},rage:0,kcd:0,cdTotal:25,scare:2,myScare:2,paused:!1,qbox:null,meeting:null,exitOpen:!1,xcode:[],xn:0,warnLeft:3,warnCd:0,hatchCd:0,blackout:0,mirror:0,inGas:!1,gasT:0,hatchSeen:new Set,xray:0,sprint:0,abilCd:0,danger:!1,flick:0,dark:0,frozenUntil:0,pos:{x:0,y:Ta,z:0},yaw:0,pitch:0,pings:[],lamps:[],waitingQ:!1,emergLeft:1,jump:0,appT:60,stepT:0,onBreak:!1,tl:null,w2:!1,w30:!1,smooth:!1,fps:0,showFps:!1,dangerOn:!1,mode:"classic",aliveN:0,escN:0,auto:!1,forceClassic:!1,autoClassic:!1},F={},Ht={},ar=null,Zn=null,Ql=!1,ec=0;function xt(n,e){j(n).style.display=e?"flex":"none"}function He(n,e,t){let i=document.createElement("div");i.className="tst "+(t||""),i.innerHTML=n,j("toast").appendChild(i),setTimeout(()=>i.classList.add("out"),(e||3500)-400),setTimeout(()=>i.remove(),e||3500)}function Cv(n){let e=j("stormfx");if(!e)return;let t=In(),i=Math.min(.92,.3+.65*(n||1))*(t===0?.45:1),s=r=>{e.style.setProperty("--sa",(i*r).toFixed(2)),e.classList.remove("go"),e.offsetWidth,e.classList.add("go")};s(1),t>=1&&n>.6&&setTimeout(()=>s(.6),170),d.flick=Math.max(d.flick||0,.25)}_p(Cv);function Pn(n,e){let t=j("flash");t.style.background=n,t.style.opacity=.55,setTimeout(()=>t.style.opacity=0,e||250)}var In=()=>Math.min(d.scare,d.myScare),Rv=new Set(["ask","kill","report","emerg","ability","code","warn","hatch","chest","mgdone","gpow"]),It=null,Ln=null;function wt(n){if(Rv.has(n.t)&&(n.px=+d.pos.x.toFixed(2),n.pz=+d.pos.z.toFixed(2)),Zn&&Zn.open)try{Zn.send(n)}catch{}}It=gp({ST:d,V:F,$:j,send:wt,toast:He,esc:at,show:xt,showBanner:Jn,flash:Pn,sfx:Te,scareLvl:In,makeGhost:um,closeQuestion:lr});Ln=xp({ST:d,V:F,$:j,send:wt,toast:He,esc:at,flash:Pn,sfx:Te,scareLvl:In,showBanner:Jn,setMusicRate:Cp});j("code").value=(Ma.get("room")||"").toUpperCase();j("btnJoin").onclick=()=>{let n=j("nm").value.trim(),e=j("code").value.trim().toUpperCase();if(!n)return j("jmsg").textContent="Please type your name.";if(e.length<4)return j("jmsg").textContent="Please type the 4-letter room code.";d.name=n,d.code=e;{let t=j("gfx").value;if(d.auto=t==="a",d.smooth=t==="s",d.q=t==="s"?0:t==="a"?1:+t,d.autoClassic=!1,d.auto)try{d.autoClassic=localStorage.getItem("se_fb")==="1"}catch{}}d.showFps=!!Ma.get("fps"),It.loadPurse(),yp(),sm()};j("nm").addEventListener("keydown",n=>{n.key==="Enter"&&j("btnJoin").click()});j("code").addEventListener("keydown",n=>{n.key==="Enter"&&j("btnJoin").click()});function sm(){j("jmsg").textContent="Connecting\u2026",Ql=!1;try{ar&&ar.destroy()}catch{}ar=new Yl(Av());let n=setTimeout(()=>{Ql||(j("jmsg").textContent="Cannot reach the room. Check the code and the Wi-Fi, and make sure the teacher page is open.")},12e3);ar.on("open",()=>{Zn=ar.connect("shadowesc-"+d.code,{reliable:!0,serialization:"json"}),Zn.on("open",()=>{ec=0,Zn.send({t:"join",name:d.name,job:d.job,hat:It.purse().hat})}),Zn.on("data",e=>{try{Iv(e)}catch(t){console.error(t)}}),Zn.on("close",()=>{clearTimeout(n),Pv()}),Zn.on("error",()=>{})}),ar.on("error",e=>{clearTimeout(n),e.type==="peer-unavailable"?j("jmsg").textContent='Room "'+d.code+'" not found. Check the code with your teacher.':Ql||(j("jmsg").textContent="Connection problem ("+e.type+").")})}function rm(n){if(d.off=!!n,j("offbox").style.display=n?"flex":"none",n){d.paused=!0,document.exitPointerLock&&document.exitPointerLock();for(let e in Ht)Ht[e]=!1;document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}Mp(!!n)}function Pv(){d.phase!=="join"&&(d.off&&rm(!1),j("lost").style.display="flex",j("lostMsg").textContent="Connection lost\u2026 trying to reconnect ("+(ec+1)+")",document.exitPointerLock&&document.exitPointerLock(),ec++<30?setTimeout(sm,2500):j("lostMsg").textContent="The teacher closed the game or the connection is gone. Reload the page to join again.")}function Yu(){let n=d.lobby.find(e=>e.id===d.id);n&&(d.job=n.job),j("lobPlayers").innerHTML=d.lobby.map(e=>'<span class="chip'+(e.id===d.id?" me":"")+'">'+Sn(e.job).emoji+" "+at(e.name)+"</span>").join(""),It.renderShop(),j("jobGrid").innerHTML=ia.map(e=>{let t=d.lobby.find(i=>i.job===e.id&&i.id!==d.id);return'<div class="job'+(e.id===d.job?" sel":"")+(t?" taken":"")+'" data-j="'+e.id+'"><div class="je">'+e.emoji+"</div><b>"+e.name+"</b><small>\u2B50 "+e.abName+'</small><small class="jd">'+e.abDesc+"</small>"+(t?"<em>"+at(t.name)+"</em>":"")+"</div>"}).join(""),j("jobGrid").querySelectorAll(".job").forEach(e=>e.addEventListener("click",()=>{e.classList.contains("taken")||(d.job=e.dataset.j,wt({t:"pick",job:d.job}),Yu(),Te.click())}))}function Iv(n){if(!(It.onMsg(n)||Ln.onMsg(n)))switch(n.t){case"joined":Ql=!0,d.id=n.id,j("lost").style.display="none",d.phase==="join"&&(d.phase="lobby",xt("join",!1),xt("lobby",!0),zh());break;case"reject":j("jmsg").textContent=n.why,ec=99,d.phase="join";break;case"lobby":d.lobby=n.players,d.phase==="lobby"&&Yu();break;case"start":Qv(n);break;case"s":tb(n);break;case"q":ob(n);break;case"deny":d.waitingQ=!1,He(at(n.why),n.alarm?4500:2500,"bad"),n.alarm?(Te.alarm(),Pn("#c00",500)):Te.wrong();break;case"digit":d.xcode[n.i]=n.d,d.xn=n.n,He("\u{1F522} <b>Exit code digit "+(n.i+1)+" of "+n.n+": "+n.d+"</b> (saved in your notebook [C])",4500,"clue"),Te.hint();break;case"alarm":d.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F6A8} <b>Exit alarm!</b> A student is at the keypad in the "+at(n.room)+"!",5e3,"bad"),Te.alarm();break;case"warned":d.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F4E3} <b>"+at(n.name)+"</b> warns: the killer is in the <b>"+at(n.room)+"</b>!",5e3,"bad"),Te.hint();break;case"warnok":d.warnLeft=n.left,He("\u{1F4E3} Warning sent! ("+n.left+" left)",2e3,"good");break;case"hint":ub(n);break;case"res":db(n);break;case"door":Ju(n.id,n.open,!0);break;case"clue":d.clues.push(n.text),He("\u{1F50E} <b>NEW CLUE:</b> "+at(n.text),6e3,"clue"),Te.hint();break;case"dead":nb(n);break;case"revive":ib(n);break;case"escaped":sb(n);break;case"flick":d.flick=1.4,In()>=1&&(d.dark=In()>=2?.5:0,Te.killerNear());break;case"rage":d.rage=n.n,d.pings.push({x:n.x,z:n.z,t:9}),He("\u{1F608} A wrong answer in the <b>"+at(n.room)+"</b>! You feel stronger. (Power "+n.n+")",5e3,"bad");break;case"killok":d.kcd=n.cd;break;case"meet":fb(n);break;case"voted":d.meeting&&(d.meeting.voted=n.voted,Sa());break;case"ready":d.meeting&&(d.meeting.ready=n.ready,Sa());break;case"tp":d.pos.x=n.x,d.pos.z=n.z,d.pos.y=d.ghost?2:Ta,d.yaw=n.yaw,n.swap&&(Pn("#a040ff",500),Te.chime(),He("\u2728 <b>Magic swap!</b> You changed places!",2200,"good")),n.hatch&&(d.hatchCd=25,Pn("#000",450),Te.door(),He("\u{1F573}\uFE0F You slipped through the secret passage!",2500,"good"));break;case"hz":cb(n);break;case"dspawn":Xv(n);break;case"dprog":qv(n);break;case"lights":Yv(n);break;case"abok":d.abilCd=n.cd||0,n.charges&&(d.charges=n.charges),n.what==="axe"?(Te.thud(),Pn("#fff",160)):n.what==="shield"?Te.revive():n.what==="lullaby"&&Te.chime();break;case"shield":for(let e of n.ids)if(e===d.id)d.shield=n.dur,He("\u{1F6E1}\uFE0F <b>Shield up!</b> You cannot be caught for "+n.dur+" seconds.",2500,"good");else{let t=d.players.get(e);t&&(t.shield=n.dur)}break;case"slow":d.slowT=n.dur,He("\u{1F3B5} A sleepy lullaby slows you down\u2026",3e3,"bad"),Te.whisper();break;case"note":n.id!==d.id&&Te.chime();break;case"tst":He(at(n.msg),2500,n.k||"good");break;case"meetend":pb(n);break;case"exitopen":rb(n);break;case"end":ab(n);break;case"off":rm(n.on);break;case"paused":d.paused=n.on,j("pausebox").style.display=n.on?"flex":"none",n.on&&document.exitPointerLock&&document.exitPointerLock();break;case"cfg":d.scare=n.scare,d.forceClassic=n.look==="classic",aa(In()),cr();break;case"danger":d.danger=n.on;break;case"lamp":fm(n.x,n.z);break;case"gone":{let e=d.players.get(n.id);e&&(e.st=1),n.id===d.id&&(d.alive=!1,d.ghost=!0);break}case"abused":d.charges=n.charges;break;case"tolobby":am();break;case"caughtnote":Jn("\u{1F480} "+at(n.name).toUpperCase()+" WAS CAUGHT!",n.left>0?"\u{1F3C3} "+n.left+(n.left===1?" student is":" students are")+" still running!":"Nobody is left\u2026",3800),Te.bodyFound();break}}function am(){d.dangerOn=!1,oa(),j("bodyBanner").style.display="none",d.phase="lobby",d.meeting=null,d.qbox=null;for(let n of["hud","qbox","meet","end","role","pausebox","jump","cluebox","menu","breakbox"])xt(n,!1);j("btnBreak").style.display="none",d.onBreak=!1,xt("lobby",!0),zh(),document.exitPointerLock&&document.exitPointerLock(),j("app").classList.remove("playing"),Yu()}var Lv={w:2.4,f:2,c:2,p:1.2};function Dv(n,e){if(n.s!=="b")return"p";let t=n.y+n.h/2,i=n.y-n.h/2,s=Math.min(n.w,n.d);return t<=.05?"f":i>=e-.05?"c":s<=.8&&(n.h>=2.4||n.h<=.32&&i<.05&&s<=.5)?"w":"p"}function nc(n,e,t){let i=n.attributes.position,s=i.count,r=new Float32Array(s*3),a=new Ye(e);for(let o=0;o<s;o++){let l=t?t(i.getX(o),i.getY(o),i.getZ(o)):1;r[o*3]=a.r*l,r[o*3+1]=a.g*l,r[o*3+2]=a.b*l}n.setAttribute("color",new zt(r,3))}function kv(n,e,t){let i;n.s==="b"?i=new Dt(n.w,n.h,n.d):n.s==="k"?i=new Nn(n.w/2,n.h,7):i=new en(n.w/2,n.w/2,n.h,8),i.translate(n.x,n.y,n.z);let s=i.attributes.position,r=i.attributes.normal,a=i.attributes.uv,o=Lv[e||"p"];for(let l=0;l<s.count;l++){let c=Math.abs(r.getX(l)),u=Math.abs(r.getY(l)),p=Math.abs(r.getZ(l)),h=s.getX(l),g=s.getY(l),x=s.getZ(l);u>=c&&u>=p?a.setXY(l,h/o,x/o):c>=p?a.setXY(l,x/o,g/o):a.setXY(l,h/o,g/o)}return nc(i,n.c,t),i}function Jl(n,e,t){if(!n.length)return null;let i=n.map(r=>kv(r,e,t)),s=mn(i,!1);return i.forEach(r=>r.dispose()),s}function Nv(n,e,t,i,s){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");a.font=i,a.textAlign="center",a.textBaseline="middle",a.lineWidth=6,a.strokeStyle="rgba(0,0,0,.85)",a.strokeText(n,e/2,t/2),a.fillStyle=s||"#fff",a.fillText(n,e/2,t/2);let o=new An(r);return o.colorSpace=Pt,o}function Fv(){if(F.renderer)return;let n=d.q;F.renderer=new Ml({canvas:j("gl"),antialias:n>=2,powerPreference:"high-performance"}),F.prBase=[.55,.8,Math.min(window.devicePixelRatio||1,1.25)][n],F.pr=F.prBase,F.renderer.setPixelRatio(F.pr),F.renderer.shadowMap.enabled=!0,F.renderer.shadowMap.type=ns,F.renderer.setSize(innerWidth,innerHeight,!1),F.camera=new Qt(72,innerWidth/innerHeight,.08,70),F.camera.rotation.order="YXZ",addEventListener("resize",()=>{F.renderer.setSize(innerWidth,innerHeight,!1),F.camera.aspect=innerWidth/innerHeight,F.camera.updateProjectionMatrix()})}function Uv(){let n=d.map,e=n.D,t=F.scene=new Rr;if(t.background=new Ye(e.bg),t.fog=new Cr(e.bg,e.fog),F.camera.clear(),t.add(F.camera),F.look=null,F.staticGroup=null,om(Xu()),F.glowTex=F.glowTex||Yp(),F.pools=F.halos=null,n.lamps.length){let a=[],o=new Float32Array(n.lamps.length*3),l=new Float32Array(n.lamps.length*3);n.lamps.forEach((u,p)=>{let h=new Ni(u.r*2,u.r*2);h.rotateX(-Math.PI/2),h.translate(u.x,.05,u.z),nc(h,u.c),a.push(h);let g=new Ye(u.c);o.set([u.x,u.y,u.z],p*3),l.set([g.r,g.g,g.b],p*3)}),F.pools=new Ke(mn(a,!1),new Tt({map:F.glowTex,vertexColors:!0,transparent:!0,opacity:.5,blending:Gi,depthWrite:!1})),F.poolBase=n.indoor?.5:.75,t.add(F.pools);let c=new Nt;c.setAttribute("position",new zt(o,3)),c.setAttribute("color",new zt(l,3)),F.halos=new Hs(c,new ts({map:F.glowTex,size:2.8,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.7,blending:Gi,depthWrite:!1})),F.halos.frustumCulled=!1,t.add(F.halos)}F.dustN=110,F.dustP=new Float32Array(F.dustN*3);for(let a=0;a<F.dustN;a++)F.dustP[a*3]=(Math.random()-.5)*16,F.dustP[a*3+1]=Math.random()*3.6,F.dustP[a*3+2]=(Math.random()-.5)*16;let i=new Nt;F.dustAttr=new zt(F.dustP,3),i.setAttribute("position",F.dustAttr),F.dust=new Hs(i,new ts({map:F.glowTex,color:n.indoor?13619151:16770442,size:n.indoor?.12:.16,transparent:!0,opacity:n.indoor?.35:.8,depthWrite:!1})),F.dust.frustumCulled=!1,t.add(F.dust),F.wispTex=F.wispTex||jp(),F.wisps=[];for(let a=0;a<3;a++){let o=new ni(new Hn({map:F.wispTex,transparent:!0,opacity:0,depthWrite:!1,blending:Gi}));o.scale.set(1.7,3.4,1),o.userData.ph=a*2.1,t.add(o),F.wisps.push(o)}F.gasS=[];for(let a of n.gas||[])for(let o=0;o<4;o++){let l=new ni(new Hn({map:F.glowTex,color:7012170,transparent:!0,opacity:.32,depthWrite:!1,blending:Gi}));l.scale.set(5.2,3.2,1),l.userData={x:a.x,z:a.z,ph:o*1.7,r:a.r*.6,y:.6+o*.35},t.add(l),F.gasS.push(l)}if(F.hemi=new zr(e.hemi[0],e.hemi[1],e.hemi[2]),t.add(F.hemi),F.hemiBase=e.hemi[2]*1.3,!e.indoor){let a=new Wr(7309e3,.55);a.position.set(-20,40,10),t.add(a)}F.flash=new Vr(16773328,60,28,.55,.55,1.5),F.flash.position.set(.15,-.1,0),F.flash.target.position.set(0,0,-6),F.camera.add(F.flash),F.camera.add(F.flash.target),F.flash.shadow.mapSize.set(512,512),F.flash.shadow.camera.near=.3,F.flash.shadow.camera.far=28,F.flash.shadow.bias=-8e-4,F.lantern=new Xs(16769712,7,7,1.6),F.camera.add(F.lantern),F.doors=[],F.doorLight=[];let s=new vn({color:2238513});for(let a of n.doors){let o=a.o==="v"?new Dt(.3,3,3.4):new Dt(3.4,3,.3),l=a.kind==="gate"?new vn({color:10099740,emissive:3343364}):new vn({color:5913122}),c=new Ke(o,l);c.position.set(a.cx,3/2,a.cz),t.add(c),F.doors[a.id]={mesh:c,open:!1,t:0},F.doorLight[a.id]=new Tt({color:16719904})}for(let a of n.panels){let o=new Ke(new Dt(a.o==="v"?.14:.55,.8,a.o==="v"?.55:.14),s);o.position.set(a.x,1.25,a.z),t.add(o);let l=new Ke(new Dt(.22,.22,.22),F.doorLight[a.door]);l.position.set(a.x,1.45,a.z),t.add(l)}F.markers=new Map;for(let a of d.tasks)a.done||Vv(a.sid);let r=n.exit;F.exitBeam=new Ke(new en(.8,.8,4,12,1,!0),new Tt({color:4259712,transparent:!0,opacity:.25,depthWrite:!1})),F.exitBeam.position.set((r.x0+r.x1)/2,2,(r.z0+r.z1)/2+3),F.exitBeam.visible=!1,t.add(F.exitBeam),F.bodies=[],F.lamps=[],F.xrayMat=new Tt({color:6741503,transparent:!0,opacity:.4,depthTest:!1}),F.xrayGeo=new Xt(.28,1.1,2,6),Zu()}var Xu=()=>d.forceClassic||d.smooth||d.q===0||d.autoClassic?"classic":"rich";function Ov(n){n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())})}function Bv(n){let e=n.D,t=[],i=[];if(!e.indoor)return{deco:t,glass:i};let s=e.seed*7919>>>0,r=()=>{s=s+1831565813|0;let u=Math.imul(s^s>>>15,1|s);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},a=(u,p,h,g,x,_,f,m)=>u.push({s:"b",x:p,y:h+_/2,z:g,w:x,h:_,d:f,c:m}),o=[12597547,3049153,13937677,2600544,9323693,15105570],l=.23,c=e.bg===198408?5209996:3428474;for(let u of n.rooms){for(let h=0;h<2;h++){let g=Math.floor(r()*4),x=r()<.5?-1:1,_=3.6+r()*3,f=o[Math.floor(r()*o.length)],m=g<2,v=m?u.cx+x*_:g===2?u.x0+l:u.x1-l,E=m?g===0?u.z0+l:u.z1-l:u.cz+x*_,S=m?.85:.03,C=m?.03:.85,A=m?.7:.05,y=m?.05:.7;a(t,v,1.25,E,S,1.15,C,15262415),a(t,v,1.95,E,A,.32,y,f);for(let T=0;T<3;T++)a(t,v,1.7-T*.17,E,m?.6:.045,.045,m?.045:.6,5591112)}let p=[];if(u.c===0&&p.push("W"),u.c===2&&p.push("E"),u.r===0&&p.push("N"),u.kind==="exit"&&p.push("W","E"),u.kind!=="hub")for(let h of p){let g=h==="N",x=h==="N"?u.cx:h==="W"?u.x0+l:u.x1-l,_=h==="N"?u.z0+l:u.cz,f=g?2.1:.1,m=g?.1:2.1,v=g?1.85:.07,E=g?.07:1.85,S=2759956,C=g;a(i,x,1.3,_,v,1.3,E,c),i[i.length-1].f=0,a(t,x,1.15,_,C?2.1:.12,.12,C?.12:2.1,S),a(t,x,2.65,_,C?2.1:.12,.12,C?.12:2.1,S),a(t,C?x-1:x,1.15,C?_:_-1,.12,1.6,.12,S),a(t,C?x+1:x,1.15,C?_:_+1,.12,1.6,.12,S),a(t,x,1.3,_,C?.07:.14,1.3,C?.14:.07,S),a(t,x,1.9,_,C?1.85:.14,.06,C?.14:1.85,S)}}return{deco:t,glass:i}}function om(n){let e=F.scene,t=d.map,i=n==="rich",s=t.H;F.staticGroup&&(e.remove(F.staticGroup),Ov(F.staticGroup));let r=F.staticGroup=new Bt;e.add(r),F.look=n,F.tex=Xp(d.mapId,i);let a={w:[],f:[],c:[],p:[]};for(let h of t.parts)a[Dv(h,s)].push(h);let o=h=>i&&(h==="w"||h==="p")?(g,x)=>(x<.9?.7+.3*(x/.9):1)*(s-x<.8?.84+.16*((s-x)/.8):1):null;for(let h of["w","f","c","p"]){let g=Jl(a[h],h,o(h));if(!g)continue;let x=new Ke(g,new vn({vertexColors:!0,map:F.tex[h]}));x.receiveShadow=i,x.castShadow=i&&(h==="w"||h==="p"),r.add(x)}let l=i?Bv(t):{deco:[],glass:[]},c=Jl(l.deco,"p");c&&r.add(new Ke(c,new vn({vertexColors:!0})));let u=Jl(t.glow.filter(h=>!h.f).concat(l.glass)),p=Jl(t.glow.filter(h=>h.f));if(u&&r.add(new Ke(u,new Tt({vertexColors:!0}))),F.flickMat=new Tt({vertexColors:!0}),p&&r.add(new Ke(p,F.flickMat)),i&&t.indoor){let h=t.rooms.map(f=>f.name),g=qp(h),x=h.length,_=[];t.rooms.forEach((f,m)=>{let v=new Ni(3.2,.62),E=v.attributes.uv,S=1-(m+1)/x;for(let C=0;C<E.count;C++)E.setY(C,S+E.getY(C)/x);v.translate(f.cx+5.4,2.8,f.z0+.2+.025),nc(v,16777215),_.push(v)}),r.add(new Ke(mn(_,!1),new vn({vertexColors:!0,map:g.tex})))}}var lm=new en(.35,.35,3.4,10,1,!0),zv=new Tt({color:16765770,transparent:!0,opacity:.2,depthWrite:!1}),cm=new Or(.28),Gv=new Tt({color:16765770});function Vv(n){if(F.markers.has(n))return;let e=d.map.stations[n],t=new Bt,i=new Ke(lm,zv);i.position.y=1.7,t.add(i);let s=new Ke(cm,Gv);s.position.y=2.3,t.add(s),t.position.set(e.x,0,e.z),F.scene.add(t),F.markers.set(n,{g:t,gem:s})}var Hv=new Tt({color:4905215,transparent:!0,opacity:.35,depthWrite:!1}),Wv=new Tt({color:12580095});function ju(n){if(hm("clue"),!n)return;let e=new Bt,t=new Ke(lm,Hv);t.position.y=1.7,e.add(t);let i=new Ke(cm,Wv);i.scale.setScalar(1.5),i.position.y=2.3,e.add(i),e.position.set(n.x,0,n.z),F.scene.add(e),F.markers.set("clue",{g:e,gem:i})}function Xv(n){d.det&&(d.det.cur=n.cur,d.det.found=n.n-1,d.det.need=n.need,ju(n.cur),d.phase!=="meeting"&&(Jn("\u{1F50E} CLUE "+n.n+" of "+n.need+" FOUND!","It is in the <b>"+at(n.cur.room)+"</b> \u2013 go there and read it!<br><small>Look for the blue light.</small>",6e3),Te.alarm(),Pn("#4ad8ff",250)))}function qv(n){d.det&&(d.det.cur=null,d.det.found=n.found,d.det.need=n.need,ju(null),n.unlocked?(d.det.unlocked=!0,Jn("\u{1F5F3}\uFE0F ENOUGH CLUES!","Everybody run to the <b>"+at(n.room)+"</b> and press the red button to VOTE!",8e3),Te.exitAlarm(),Pn("#ff4040",300)):He("\u{1F50E} <b>"+at(n.by)+"</b> read the clue ("+n.found+" / "+n.need+"). The next clue comes soon\u2026",3500,"good"))}function Yv(n){d.ghost&&d.escaped||Math.hypot(d.pos.x-n.x,d.pos.z-n.z)>24||(d.blackout=Math.max(d.blackout,n.secs),d.flick=Math.max(d.flick,.6),In()>=1&&(d.dark=Math.max(d.dark,n.secs)))}function hm(n){let e=F.markers.get(n);e&&(F.scene.remove(e.g),F.markers.delete(n))}function Zu(){d.colList=d.map.cols.slice(),d.map.doors.forEach(n=>{d.doors[n.id]||d.colList.push(n.col)})}function $p(n,e){let t=Zp*Zp,i=d.colList;for(let s=0;s<i.length;s++){let r=i[s],a=n<r.x0?r.x0:n>r.x1?r.x1:n,o=e<r.z0?r.z0:e>r.z1?r.z1:e,l=n-a,c=e-o;if(l*l+c*c<t)return!0}return!1}function Ju(n,e,t){if(d.doors[n]===e)return;d.doors[n]=e,Zu();let i=F.doors&&F.doors[n];i&&(i.open=e),F.doorLight&&F.doorLight[n]&&F.doorLight[n].color.setHex(e?3211104:16719904),t&&Te.door()}var tc=new vn({vertexColors:!0});function le(n,e,t,i,s,r,a,o,l){a!=null&&e.scale(a,o??a,l??a),e.translate(i,s,r),nc(e,t),n.push(e)}var Gu=new Map;function jv(n){if(Gu.has(n.id))return Gu.get(n.id);let e=[],t=_=>new Ft(_,12,9),i=(_,f,m)=>new Dt(_,f,m),s=(_,f)=>new en(_,_,f,12),r=n.color,a=14922895;le(e,new Xt(.22,.4,3,10),r,0,1.02,0,1,1,.82),le(e,t(.21),a,0,1.62,0,1,1.05,1);for(let _ of[-1,1])le(e,t(.058),16777215,_*.08,1.645,.19,1,1,.6),le(e,t(.03),1118481,_*.08,1.645,.215),le(e,i(.1,.02,.02),3811874,_*.08,1.735,.18);le(e,i(.09,.02,.02),9058874,0,1.54,.2),le(e,t(.032),13803644,0,1.6,.215);for(let _ of[-1,1])le(e,t(.05),a,_*.205,1.62,0,.6,1,1);switch(le(e,new en(.07,.08,.14,8),a,0,1.44,0),le(e,new Ft(.22,12,6,0,Math.PI*2,0,Math.PI/2),2759958,0,1.69,-.045,1,.9,1),n.id){case"chef":le(e,s(.2,.26),16777215,0,1.88,0),le(e,t(.25),16777215,0,2.06,0,1,.8,1);break;case"doctor":le(e,s(.22,.06),16777215,0,1.76,0),le(e,s(.06,.02),13621468,0,1.8,.2),le(e,i(.22,.06,.02),16722474,0,1.08,.19),le(e,i(.06,.22,.02),16722474,0,1.08,.19);break;case"librarian":le(e,i(.1,.07,.02),2236962,-.075,1.65,.205),le(e,i(.1,.07,.02),2236962,.075,1.65,.205),le(e,i(.05,.015,.02),2236962,0,1.65,.205),le(e,i(.2,.28,.06),8934860,.3,.85,.12);break;case"scientist":le(e,i(.44,.09,.06),3394798,0,1.76,.17),le(e,new Xt(.235,.3,3,10),16053492,0,.82,0,1,1,.85);break;case"engineer":le(e,new Ft(.24,12,8,0,Math.PI*2,0,Math.PI/2),16763904,0,1.68,0),le(e,i(.5,.04,.34),16763904,0,1.68,.06);break;case"detective":le(e,s(.34,.04),4862752,0,1.78,0),le(e,s(.2,.2),4862752,0,1.9,0),le(e,s(.205,.05),1381653,0,1.83,0);break;case"explorer":le(e,s(.38,.04),13152368,0,1.78,0),le(e,s(.2,.18),13152368,0,1.88,0),le(e,i(.36,.5,.18),3103279,0,1.08,-.27);break;case"artist":le(e,t(.28),13378099,.05,1.82,0,1,.38,1),le(e,s(.03,.08),13378099,.05,1.93,0),le(e,i(.2,.14,.03),14596231,.3,.85,.1);break}let o=[],l=[],c=(_,f,m,v)=>(f&&_.rotateX(f),m&&_.rotateY(m),v&&_.rotateZ(v),_),u=(_,f,m,v,E,S,C)=>le(_,c(s(f,m),Math.PI/2,0,0),v,E,S,C+m/2),p=(_,f,m)=>le(e,new Ft(_,12,8,0,Math.PI*2,0,Math.PI/2),f,0,m,0);switch(n.id){case"chef":le(e,i(.34,.4,.03),16777215,0,.95,.195),le(e,s(.11,.05),13639712,0,1.38,0),u(o,.014,.3,10119738,0,-.52,.02),le(o,t(.05),10119738,0,-.52,.36,1,.45,1);break;case"doctor":le(e,c(new Cn(.14,.014,6,14,Math.PI),0,0,Math.PI),3355443,0,1.32,.15),le(e,t(.038),13621468,0,1.17,.2),le(o,i(.03,.2,.15),9067051,.02,-.5,.1),le(o,i(.02,.17,.12),16777215,.036,-.5,.1);break;case"librarian":le(e,t(.045),13378099,-.055,1.37,.17,1.3,.8,.6),le(e,t(.045),13378099,.055,1.37,.17,1.3,.8,.6),le(e,t(.025),10031394,0,1.37,.18),le(o,i(.04,.2,.15),7027242,0,-.52,.1),le(o,i(.035,.18,.13),16050896,.008,-.52,.1);break;case"scientist":le(o,t(.06),5627272,0,-.52,.1),le(o,s(.022,.09),13625599,0,-.44,.1),le(e,i(.05,.12,.02),2787914,.12,1,.2);break;case"engineer":le(e,s(.25,.07),5913118,0,.72,0,1,1,.86),le(e,i(.08,.1,.06),9071162,.2,.7,.1),u(o,.018,.34,11184810,0,-.52,.02),le(o,new Cn(.045,.018,6,10,Math.PI*1.6),11184810,0,-.52,.39);break;case"detective":le(e,i(.05,.2,.02),9050650,0,1.2,.185),u(o,.012,.18,4862752,0,-.52,.02),le(o,new Cn(.075,.012,6,14),13938487,0,-.52,.28),le(o,c(s(.07,.006),Math.PI/2,0,0),12577023,0,-.52,.28);break;case"explorer":le(e,c(s(.035,.12),Math.PI/2,0,0),2236962,-.05,1.2,.2),le(e,c(s(.035,.12),Math.PI/2,0,0),2236962,.05,1.2,.2),le(o,s(.035,.24),15259816,0,-.52,.08),le(o,s(.037,.03),13382451,0,-.42,.08);break;case"artist":le(e,t(.035),4040191,-.1,1.1,.185,1,1,.4),le(e,t(.03),16765770,.08,.95,.19,1,1,.4),le(e,t(.03),4508774,-.04,.82,.19,1,1,.4),u(o,.012,.3,9067051,0,-.52,.02),le(o,t(.03),16724821,0,-.52,.34,1,1,1.6);break;case"dog":p(.22,3112250,1.68),le(e,i(.3,.03,.2),3112250,0,1.7,.2),le(e,s(.235,.12),16747039,0,1.12,0,1,1,.84),le(e,i(.02,.14,.01),2236962,0,1.3,.19),le(e,c(s(.025,.06),0,0,Math.PI/2),16765770,0,1.22,.2),le(o,t(.05),14152250,0,-.56,.08);break;case"magician":le(e,s(.2,.3),1380380,0,1.9,0),le(e,s(.31,.03),1380380,0,1.76,0),le(e,s(.205,.05),9059032,0,1.81,0),le(e,t(.03),16769882,0,1.9,.2,1,1,.4),le(e,i(.54,.82,.04),5974696,0,1,-.2),le(e,i(.5,.78,.02),2757712,0,1,-.17),le(e,t(.04),13378099,-.05,1.37,.17,1.3,.8,.6),le(e,t(.04),13378099,.05,1.37,.17,1.3,.8,.6),u(o,.012,.36,1118481,0,-.52,.02),u(o,.014,.05,16777215,0,-.52,.38),le(o,t(.028),16773754,0,-.52,.45);break;case"firefighter":p(.25,13378082,1.68),le(e,i(.5,.04,.14),13378082,0,1.69,-.2),le(e,i(.14,.1,.02),15777840,0,1.8,.24),le(e,s(.235,.05),16770138,0,.9,0,1,1,.84),le(e,s(.235,.05),16770138,0,1.08,0,1,1,.84),le(e,s(.075,.36),9082014,0,1.05,-.27),le(o,s(.016,.42),8014370,0,-.5,.05),le(o,i(.03,.1,.16),11581632,0,-.3,.1);break;case"guard":p(.22,2052003,1.68),le(e,i(.3,.03,.2),1389422,0,1.7,.2),le(e,t(.03),15777840,0,1.78,.2,1,1,.4),le(e,t(.04),15777840,.1,1.18,.2,1,1,.4),le(e,s(.235,.05),1381653,0,.72,0,1,1,.84),le(e,i(.12,.03,.12),15777840,-.24,1.3,0),le(e,i(.12,.03,.12),15777840,.24,1.3,0),le(l,i(.04,.4,.3),2052003,-.07,-.35,.12),le(l,i(.05,.12,.12),15777840,-.09,-.35,.12);break;case"musician":le(e,new Cn(.235,.022,6,14,Math.PI),2236962,0,1.62,0),le(e,c(s(.075,.07),0,0,Math.PI/2),14692474,-.235,1.62,0),le(e,c(s(.075,.07),0,0,Math.PI/2),14692474,.235,1.62,0),le(e,t(.17),11887901,0,.92,-.27,1,1.15,.3),le(e,t(.12),11887901,0,1.2,-.27,1,1,.3),le(e,i(.045,.45,.03),3810324,0,1.6,-.27),le(e,i(.07,.1,.03),3810324,0,1.88,-.27),le(e,c(s(.045,.01),Math.PI/2,0,0),1710618,0,1,-.29);break;case"radio":le(e,new Cn(.235,.015,6,14,Math.PI),2236962,0,1.62,0),le(e,c(s(.07,.06),0,0,Math.PI/2),2236962,-.235,1.62,0),le(e,i(.14,.015,.015),2236962,-.15,1.54,.2),le(e,t(.022),16724016,-.08,1.54,.2),le(e,i(.3,.38,.14),5925690,0,1.05,-.25),le(e,s(.01,.75),10066329,.1,1.6,-.28),le(e,t(.03),16724016,.1,1.98,-.28),le(e,s(.008,.5),10066329,-.1,1.5,-.28),le(o,i(.05,.14,.03),2236962,0,-.56,.06),le(o,s(.008,.1),7829367,.015,-.46,.06);break}let h=[];le(h,new Xt(.09,.4,3,6),2830138,0,-.3,0),le(h,i(.17,.08,.28),1381653,0,-.6,.04);let g=_=>{let f=[];return le(f,new Xt(.075,.36,3,6),r,0,-.25,0),le(f,t(.07),a,0,-.52,0),mn(f.concat(_),!1)},x={body:mn(e,!1),leg:mn(h,!1),arm:g([]),armR:o.length?g(o):null,armL:l.length?g(l):null};return x.armR=x.armR||x.arm,x.armL=x.armL||x.arm,Gu.set(n.id,x),x}function $u(n,e){let t=jv(Sn(n)),i=new Bt;i.add(new Ke(t.body,tc));let s=(r,a,o)=>{let l=new Ke(r,tc);return l.position.set(a,o,0),i.add(l),l};return i.children.forEach(r=>{r.castShadow=!0}),i.userData={legL:s(t.leg,-.12,.78),legR:s(t.leg,.12,.78),armL:s(t.armL,-.32,1.3),armR:s(t.armR,.32,1.3)},It.wearHat(i,n,e),i}var ba={};function Zv(n){if(ba[n])return ba[n];let e=[],t=[],i=[],s=l=>new Ft(l,10,8),r=(l,c,u)=>new Dt(l,c,u),a=(l,c)=>new en(l,l,c,8),o=l=>(l.rotateX(Math.PI/2),l);if(n==="dog"){le(e,o(new Xt(.1,.3,3,8)),13208139,0,.32,0),le(e,s(.105),13208139,0,.43,.3),le(e,r(.08,.06,.1),15255968,0,.39,.4),le(e,s(.022),1118481,0,.41,.455);for(let c of[-1,1]){let u=r(.05,.12,.04);u.rotateZ(c*.3),le(e,u,8014370,c*.1,.43,.27),le(e,s(.016),1118481,c*.05,.46,.375)}le(e,a(.108,.035),13639712,0,.37,.2),le(e,s(.02),15777840,0,.33,.3);for(let c of[-1,1])for(let u of[-1,1])le(e,a(.032,.2),12089918,c*.065,.1,u*.15);let l=new Xt(.02,.16,2,6);l.rotateX(-.8),le(t,l,12089918,0,.07,-.072),ba[n]={body:mn(e,!1),tail:mn(t,!1),eyes:null,tailAt:[0,.38,-.25]}}else{le(e,o(new Xt(.07,.22,3,8)),1842210,0,.24,0),le(e,s(.075),1842210,0,.33,.2);for(let u of[-1,1])le(e,new Nn(.03,.07,4),1842210,u*.05,.4,.19),le(i,s(.015),10354506,u*.03,.34,.268);le(e,a(.078,.025),9059032,0,.28,.14);for(let u of[-1,1])for(let p of[-1,1])le(e,a(.022,.14),1842210,u*.045,.07,p*.1);let l=new Xt(.016,.18,2,6);l.rotateX(-.5),le(t,l,1842210,0,.08,-.045);let c=new Xt(.016,.14,2,6);le(t,c,1842210,0,.26,-.16),ba[n]={body:mn(e,!1),tail:mn(t,!1),eyes:mn(i,!1),tailAt:[0,.2,-.2]}}return ba[n]}var Jv=new Tt({vertexColors:!0});function Ku(n){let e=Zv(n),t=new Bt;t.add(new Ke(e.body,tc));let i=new Ke(e.tail,tc);return i.position.set(e.tailAt[0],e.tailAt[1],e.tailAt[2]),t.add(i),e.eyes&&t.add(new Ke(e.eyes,Jv)),t.visible=!1,F.scene.add(t),{g:t,tail:i,kind:n,init:!1,x:0,z:0,yaw:0,tr:[],ph:Math.random()*6}}function Kp(n,e,t,i,s,r,a,o){if(n.g.visible=i,!i){n.init=!1;return}let l,c;if(a)l=e+Math.cos(o)*1-Math.sin(o)*.15,c=t-Math.sin(o)*1-Math.cos(o)*.15;else{let _=n.tr,f=_[_.length-1];(!f||Math.hypot(e-f.x,t-f.z)>.35)&&(_.push({x:e,z:t}),_.length>4&&_.shift()),l=_[0].x,c=_[0].z}(!n.init||Math.hypot(n.x-e,n.z-t)>7)&&(n.x=l,n.z=c,n.init=!0,n.tr=[{x:e,z:t}]);let u=Math.min(1,s*6),p=l-n.x,h=c-n.z,g=Math.hypot(p,h);n.x+=p*u,n.z+=h*u;let x=g>.25;if(x){let _=Math.atan2(p,h)-n.yaw;_=Math.atan2(Math.sin(_),Math.cos(_)),n.yaw+=_*Math.min(1,s*9)}n.g.position.set(n.x,x?Math.abs(Math.sin(r*14+n.ph))*.04:0,n.z),n.g.rotation.y=n.yaw,n.tail.rotation.y=Math.sin(r*(x?18:7)+n.ph)*.55}function um(){let n=new Bt,e=new Tt({color:10475263,transparent:!0,opacity:.45,depthWrite:!1}),t=new Ke(new Xt(.26,1,2,8),e);t.position.y=1,n.add(t);let i=new Ke(new Ft(.22,8,8),e);return i.position.y=1.75,n.add(i),n}function $v(n){let e=$u(n.job,n.hat),t=um(),i=new Ke(F.xrayGeo,F.xrayMat);i.position.y=1,i.renderOrder=999,i.visible=!1,e.add(i);let s=new ni(new Hn({map:Nv(n.name,256,64,"bold 34px sans-serif"),transparent:!0}));s.scale.set(1.6,.4,1),s.position.y=n.hat?2.62:2.35,e.add(s);let r=s.clone();t.add(r),r.position.y=2.3,F.scene.add(e),F.scene.add(t),e.visible=!1,t.visible=!1,F.shieldGeo=F.shieldGeo||new Ft(1.1,14,10),F.shieldMat=F.shieldMat||new Tt({color:4892927,transparent:!0,opacity:.3,depthWrite:!1,side:Fn});let a=new Ke(F.shieldGeo,F.shieldMat);a.position.y=1,a.visible=!1,e.add(a),n.sh=a,n.shield=0,(n.job==="dog"||n.job==="magician")&&(n.pet=Ku(n.job==="dog"?"dog":"cat")),n.tag=s,n.av=e,n.gh=t,n.xr=i,n.cx=n.tx=0,n.cz=n.tz=0,n.cy=n.ty=0,n.cyaw=n.tyaw=0,n.new=!0,n.moving=0,n.stepT=0}function dm(n,e,t){let i=d.players.get(n),s=$u(i?i.job:"chef",i&&i.hat);s.rotation.order="YXZ",s.rotation.x=-Math.PI/2,s.rotation.y=Math.random()*6,s.position.set(e,.25,t);let r=new Ke(new Ur(.9,14),new Tt({color:6948872}));return r.rotation.x=-Math.PI/2,r.position.set(e,.03,t),F.scene.add(s),F.scene.add(r),{id:n,x:e,z:t,a:s,pool:r}}function Kv(){for(let n of F.bodies)F.scene.remove(n.a),F.scene.remove(n.pool);F.bodies=[],d.bodies=[]}function fm(n,e){let t=new Ke(new Ft(.22,10,8),new Tt({color:16771488}));t.position.set(n,.3,e),F.scene.add(t);let i=null;if(d.q>=1&&(i=new Xs(16771504,22,14,1.4),i.position.set(n,1.2,e),F.scene.add(i)),F.lamps.push({m:t,light:i,t:40}),F.lamps.length>4){let s=F.lamps.shift();F.scene.remove(s.m),s.light&&F.scene.remove(s.light)}}function Qv(n){Fv(),d.mode=n.mode||"classic",d.aliveN=0,d.escN=0,d.mapId=n.map,d.map=mp(n.map,{lockAll:d.mode==="survival"}),d.role=n.role,d.id=n.id,d.tasks=n.tasks,d.doors=n.doors.split("").map(e=>e==="1"),d.prog=n.prog,d.clues=n.clues.slice(),d.exitOpen=n.exitOpen,d.hatchCd=d.blackout=d.mirror=0,d.inGas=!1,d.hatchSeen=new Set,d.xcode=(n.xcode||[]).slice(),d.xn=n.xn||0,d.warnLeft=n.warnLeft==null?3:n.warnLeft,d.warnCd=0,d.charges=n.charges,d.alive=n.alive,d.escaped=n.escaped,d.ghost=!n.alive||n.escaped,d.rage=n.rage,d.paused=n.paused,d.scare=n.scare,d.forceClassic=n.look==="classic",d.cdTotal=n.cd,d.kcd=0,d.xray=d.sprint=d.abilCd=0,d.danger=!1,d.pings=[],d.qbox=null,d.meeting=null,d.emergLeft=1,d.waitingQ=!1,d.appT=50+Math.random()*40,d.tl=n.tl,d.w2=n.tl!=null&&n.tl<=120,d.w30=n.tl!=null&&n.tl<=30,d.onBreak=!1,xt("breakbox",!1),j("btnBreak").style.display="block",aa(In()),Uv(),cr(),It.start(n),Ln.start(n),d.det=n.det||null,d.det&&d.det.cur&&ju(d.det.cur),j("fps").style.display=d.showFps?"block":"none",j("chkFps").checked=d.showFps,d.players=new Map(n.players.map(e=>[e.id,Object.assign({},e,{st:0})]));for(let[e,t]of n.status)d.players.has(e)&&(d.players.get(e).st=t);for(let e of d.players.values())e.id!==d.id&&$v(e);F.myPet=d.job==="dog"||d.job==="magician"?Ku(d.job==="dog"?"dog":"cat"):null,d.sniff=d.scan=d.slowT=d.shield=0,d.doors.forEach((e,t)=>{F.doors[t]&&(F.doors[t].open=e,F.doors[t].t=e?1:0,F.doors[t].mesh.visible=!e,e&&F.doorLight[t].color.setHex(3211104))}),Zu();for(let e of n.bodies)F.bodies.push(dm(e.id,e.x,e.z));(n.exitOpen||d.mode==="survival")&&(F.exitBeam.visible=!0),d.pos={x:n.spawn.x,y:d.ghost?2:Ta,z:n.spawn.z},d.yaw=n.spawn.yaw,d.pitch=0,d.phase=n.phase==="meeting"?"meeting":"play";for(let e of["join","lobby","end","lost","qbox"])xt(e,!1);xt("hud",!0),j("app").classList.add("playing"),j("pausebox").style.display=n.paused?"flex":"none",j("hudRole").textContent=Sn(d.job).emoji+" "+Sn(d.job).name,j("hudRole").className="crew",j("hudMap").textContent=d.map.emoji+" "+d.map.name+(d.mode==="survival"?" \xB7 SURVIVAL":d.mode==="detective"?" \xB7 DETECTIVE":""),j("killbtn").style.display="none",Oh(d.mapId),n.resume?He("Reconnected!",2500):eb(),n.brk&&ic(!0),Sm()}function eb(){let n=d.role==="killer";j("roleBig").textContent=n?"YOU ARE THE KILLER":"YOU ARE CREW",j("roleBig").className=n?"k":"c",j("roleSub").innerHTML=n?d.mode==="detective"?"DETECTIVE MODE! Nobody knows it is you. Catch the crew before they find the clues and vote you out!<br>You cannot read clues, but you can join the vote. Press <b>F</b> or <b>click</b> next to a student to catch them.":d.mode==="survival"?"SURVIVAL MODE! Nobody knows it is you. Catch EVERYONE before they escape!<br>The doors are locked until the crew open them. Press <b>F</b> or <b>click</b> next to a student to catch them.":"Nobody knows it is you. Catch the crew one by one, but don't get caught!<br>You still get questions to look busy. Press <b>F</b> or <b>click</b> next to a student to catch them.":d.mode==="detective"?"DETECTIVE MODE! One of your friends is the killer!<br>Clues appear in the rooms. Run to each clue, answer the question to read it, then go to the red button in the main room and VOTE out the killer. Choose carefully \u2013 a wrong vote lets the killer win!":d.mode==="survival"?"SURVIVAL MODE! One of your friends is the killer, but you will not know who!<br>Every door is locked: answer questions to open them. Finish your tasks, open the exit and RUN. If you are caught you become a ghost.<br>Survive!":"One of your friends is the killer! Do your tasks (answer questions) to open the exit, find clues, and vote out the killer.<br>Stay together and watch out!",xt("role",!0),j("roleTapBox").style.display="flex",j("roleShow").style.display="none",d.frozenUntil=performance.now()+3e4,clearTimeout(d.roleT),d.roleT=setTimeout(pm,15e3)}function pm(){j("roleShow").style.display!=="block"&&(clearTimeout(d.roleT),j("roleTapBox").style.display="none",j("roleShow").style.display="block",Te.gong(),setTimeout(()=>{xt("role",!1),d.frozenUntil=performance.now(),d.phase==="play"&&(j("lockhint").style.display="flex"),d.map&&d.map.story&&Jn("\u{1F4CD} "+at(d.map.name),at(d.map.story),7e3)},3500))}j("btnRoleTap").addEventListener("click",pm);function tb(n){if(d.map){It.onSnap(n);for(let[e,t,i,s,r,a]of n.p){let o=d.players.get(e);o&&(o.st=a,e!==d.id&&(o.tx=t,o.ty=i,o.tz=s,o.tyaw=r,o.new&&o.av&&(o.cx=t,o.cy=i,o.cz=s,o.cyaw=r,o.new=!1)))}d.prog[0]=n.pr,n.al!=null&&(d.aliveN=n.al,d.escN=n.es),n.tl!=null&&(d.tl=n.tl,n.tl>130&&(d.w2=!1),n.tl>40&&(d.w30=!1),n.tl<=120&&!d.w2&&(d.w2=!0,He("\u23F0 <b>2 minutes left!</b> Finish the tasks and escape!",5e3,"bad"),Te.warn()),n.tl<=30&&!d.w30&&(d.w30=!0,He("\u23F0 <b>30 seconds left!</b>",5e3,"bad"),Te.warn())),n.d.split("").forEach((e,t)=>Ju(t,e==="1",!0)),n.kc!=null&&(d.kcd=n.kc),n.rg!=null&&(d.rage=n.rg)}}function nb(n){let e=d.players.get(n.id);e&&(e.st=1),F.bodies.push(dm(n.id,n.x,n.z)),d.bodies.push({id:n.id,x:n.x,z:n.z});let t=Math.hypot(d.pos.x-n.x,d.pos.z-n.z);n.you?(d.alive=!1,d.ghost=!0,d.jump=1.7,d.qbox=null,xt("qbox",!1),xt("kpbox",!1),Te.scream(1),Te.sting(),Pn("#a00",500),In()>=2?gb():(j("jump").style.display="flex",xb()),j("jump").style.display="flex",setTimeout(()=>{j("jump").style.display="none",He("\u{1F480} <b>You were caught!</b> You are a ghost now. You can fly around. Press <b>G</b> to earn ghost energy, then help your friends or haunt the killer!",8e3,"bad")},1800),document.exitPointerLock&&document.exitPointerLock()):t<45&&(Te.scream(Math.max(.2,1-t/45)),In()>=2&&t<18&&Pn("#800",300),He("\u{1F631} Someone screamed!",3e3,"bad"))}function ib(n){let e=d.players.get(n.id);e&&(e.st=0);let t=F.bodies.findIndex(i=>i.id===n.id);t>=0&&(F.scene.remove(F.bodies[t].a),F.scene.remove(F.bodies[t].pool),F.bodies.splice(t,1)),d.bodies=d.bodies.filter(i=>i.id!==n.id),Te.revive(),n.id===d.id?(d.alive=!0,d.ghost=!1,d.pos.x=n.x,d.pos.z=n.z,d.pos.y=Ta,He("\u{1F49A} You were revived by the Doctor!",5e3,"good")):He("\u{1F49A} "+at(e?e.name:"Someone")+" was revived!",3500,"good")}function sb(n){let e=d.players.get(n.id);e&&(e.st=2),n.id===d.id?(d.escaped=!0,d.ghost=!0,He(d.mode==="survival"?"\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. Now you are a HELPER \u2013 press <b>V</b> to warn the others, or <b>G</b> to earn ghost energy!":"\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. You can watch the others.",9e3,"good"),Te.escape()):He("\u{1F3C3} "+at(e?e.name:"Someone")+" escaped!",3500,"good")}function rb(){d.exitOpen=!0,F.exitBeam&&(F.exitBeam.visible=!0);let n=d.map.doors.findIndex(e=>e.kind==="gate");n>=0&&Ju(n,!0,!0),Te.exitAlarm(),Ap(),He("\u{1F6AA} <b>ALL TASKS DONE!</b> The EXIT is open. RUN to the green light!",9e3,"good"),d.flick=2}function ab(n){d.phase="ended",d.dangerOn=!1,oa(),j("bodyBanner").style.display="none",document.exitPointerLock&&document.exitPointerLock();for(let s of["hud","qbox","meet","pausebox","jump","cluebox","menu","role","lockhint","breakbox"])xt(s,!1);j("btnBreak").style.display="none",d.onBreak=!1,j("lockhint").style.display="none",document.exitPointerLock&&document.exitPointerLock(),Ln.stop();let e=n.winner==="crew",t=d.role==="killer",i=e!==t;j("endTitle").textContent=e?"\u{1F389} THE CREW WINS!":"\u{1F52A} THE KILLER WINS!",j("endTitle").className=e?"c":"k",j("endSub").innerHTML=(n.reason==="time"?"\u23F0 <b>Time is up!</b><br>":n.reason==="wrongvote"?"\u{1F631} <b>The class voted out an innocent friend!</b><br>":n.mode==="detective"&&e?"\u{1F575}\uFE0F <b>The detectives found the killer!</b><br>":"")+"The killer was <b>"+Sn(n.killer.job).emoji+" "+at(n.killer.name)+"</b>.<br>"+(i?"You won! \u{1F3C6}":"Better luck next time!")+'<br><span style="color:#ffc83a">\u{1FA99} You earned <b>'+It.F.earned+"</b> coins \u2013 spend them in the lobby shop!</span>"+(n.mode==="survival"?'<br><span style="color:#ffd34a">\u{1F3C3} Escape Champion: <b>'+at(n.champ||"\u2014")+"</b> &nbsp;\xB7&nbsp; \u2B50 Top Scorer: <b>"+at(n.top||"\u2014")+"</b></span>":""),j("endTable").innerHTML="<tr><th>Name</th><th>Job</th><th>Tasks</th><th>\u2713</th><th>\u2717</th><th>Result</th>"+(n.mode==="survival"?"<th>\u2B50 Points</th>":"")+"</tr>"+(n.mode==="survival"?n.stats.slice().sort((s,r)=>r.score-s.score):n.stats).map(s=>'<tr class="'+(s.role==="killer"?"kr":"")+'"><td>'+at(s.name)+(s.role==="killer"?" \u{1F52A}":"")+"</td><td>"+Sn(s.job).emoji+"</td><td>"+s.done+"/"+s.total+"</td><td>"+s.correct+"</td><td>"+s.wrong+"</td><td>"+(n.mode==="survival"&&s.order&&s.order<=3?["\u{1F947}","\u{1F948}","\u{1F949}"][s.order-1]+" ":"")+s.status+"</td>"+(n.mode==="survival"?"<td><b>"+s.score+"</b></td>":"")+"</tr>").join(""),xt("end",!0),(i?Te.win:Te.lose)()}function ob(n){if(d.waitingQ=!1,d.phase!=="play")return;d.qbox={qid:n.qid,kind:n.kind,id:n.id,locked:!1,hint:n.hint,hinted:!1,n:n.opts.length},xt("kpbox",!1),j("qTitle").textContent=n.kind==="boss"?"\u{1F6AA} EXIT QUESTION \u2013 answer to open the door!":n.kind==="lock"?"\u{1F512} Unlock the door":n.kind==="clue"?"\u{1F50E} Read the clue \u2013 answer to reveal it!":n.kind==="ghost"?"\u{1F47B} Ghost question \u2013 answer to earn ghost energy!":"\u{1F4DD} Task: "+Qu(n.id),j("qText").textContent=n.text;let e=["#e84b4b","#3b82f6","#2fb36b","#e0a81c"];j("qOpts").innerHTML=n.opts.map((i,s)=>'<button class="opt" data-i="'+s+'" style="--c:'+e[s%4]+'"><span class="ol">'+"ABCD"[s]+"</span> "+at(i)+"</button>").join(""),j("qOpts").querySelectorAll(".opt").forEach(i=>i.addEventListener("click",()=>ed(+i.dataset.i)));let t=j("qHint");t.style.display=n.hint>0&&n.opts.length>=3?"inline-block":"none",t.textContent="\u{1F4A1} "+(Sn(d.job).ab==="hint"?Sn(d.job).abName:"Hint: remove 2 wrong answers")+" ("+n.hint+")",j("qMsg").textContent="",j("qMsg").className="",xt("qbox",!0),document.exitPointerLock&&document.exitPointerLock(),j("lockhint").style.display="none"}function lb(){let n=d.tasks.filter(e=>e.done).length;if(n<d.tasks.length){He("\u{1F6AA} Finish ALL your tasks first ("+n+"/"+d.tasks.length+").",2500,"bad");return}d.qbox={kp:!0,locked:!1,n:0},j("kpCode").textContent=d.xcode.join(" "),j("kpIn").value="",j("kpIn").maxLength=d.xn||10,j("kpIn").placeholder=Array(d.xn||4).fill("\u2022").join(" "),xt("kpbox",!0),document.exitPointerLock&&document.exitPointerLock(),j("lockhint").style.display="none",setTimeout(()=>j("kpIn").focus(),50)}function mm(){let n=j("kpIn").value.replace(/\D/g,"");n&&(wt({t:"code",c:n}),j("kpIn").value="",Te.click())}j("kpOk").addEventListener("click",mm);j("kpIn").addEventListener("keydown",n=>{n.key==="Enter"?mm():n.key==="Escape"&&lr()});j("kpClose").addEventListener("click",lr);document.querySelectorAll("#kpPad button").forEach(n=>n.addEventListener("click",()=>{let e=j("kpIn"),t=n.dataset.k;t==="C"?e.value="":e.value.length<e.maxLength&&(e.value+=t),e.focus(),Te.click()}));function gm(){if(!(!d.escaped||d.mode!=="survival"||d.phase!=="play")){if(d.warnLeft<=0){He("No warnings left.",1500);return}if(d.warnCd>0){He("\u23F3 Wait "+Math.ceil(d.warnCd)+"s\u2026",1200);return}d.warnCd=15,wt({t:"warn"})}}j("btnWarn").addEventListener("click",gm);function cb(n){if(It.onHazard(n))return;let e=In();n.k==="blackout"?(d.blackout=n.secs,d.flick=1,He("\u{1F526} <b>BLACKOUT!</b> The lights died \u2013 use your flashlight!",4500,"bad"),Te.creak()):n.k==="mirror"?(d.mirror=n.secs,He("\u{1F921} <b>FUNHOUSE MIRRORS!</b> Your map is flipped for "+n.secs+" seconds.",4500,"bad"),Te.whisper()):n.k==="axe"?(He("\u{1FA93} <b>CRASH!</b> A door was chopped open!",3500,"good"),Te.thud()):n.k==="storm"?Ep():n.k==="slam"&&(d.flick=.7,He("\u{1F6AA} <b>SLAM!</b> A door locked itself again!",4e3,"bad"),Te.thud())}function hb(){let n=d.map&&d.map.gas;if(!n||!n.length)return!1;for(let e of n)if(Math.hypot(d.pos.x-e.x,d.pos.z-e.z)<e.r)return!0;return!1}function Qu(n){let e=d.map.stations[n];return d.map.rooms[e.room].name+" \u2013 "+e.name}function ed(n){let e=d.qbox;!e||e.locked||(e.locked=!0,wt({t:"ans",qid:e.qid,i:n}),Te.click(),j("qOpts").querySelectorAll(".opt").forEach(t=>{t.disabled=!0,+t.dataset.i===n&&t.classList.add("pick")}))}j("qHint").addEventListener("click",()=>{let n=d.qbox;n&&!n.hinted&&!n.locked&&wt({t:"hint",qid:n.qid})});j("qClose").addEventListener("click",lr);function lr(){d.qbox&&!d.qbox.locked&&wt({t:"cancelq"}),d.qbox=null,xt("qbox",!1),xt("kpbox",!1),xt("mgbox",!1),d.phase==="play"&&(j("lockhint").style.display="flex")}function ub(n){let e=d.qbox;if(!(!e||e.qid!==n.qid)){e.hinted=!0,j("qHint").style.display="none",d.charges.hint=n.left;for(let t of n.remove){let i=j("qOpts").querySelector('[data-i="'+t+'"]');i&&(i.disabled=!0,i.classList.add("gone"))}Te.hint()}}function db(n){let e=d.qbox;if(!e||e.qid!==n.qid)return;let t=j("qMsg");if(n.ok){if(t.textContent=e.kind==="boss"?"\u2705 Correct! The exit door opens \u2013 RUN!":e.kind==="lock"?"\u2705 Correct! The door unlocks!":e.kind==="clue"?"\u2705 Correct! The clue is revealed \u2013 check your clue list [C]!":e.kind==="ghost"?"\u2705 Correct! +1 ghost energy!":"\u2705 Correct! Task complete!",t.className="good",Te.correct(),j("qOpts").querySelectorAll(".opt").forEach(i=>{i.classList.contains("pick")&&i.classList.add("right")}),e.kind==="task"){let i=d.tasks.find(s=>s.sid===e.id);i&&(i.done=!0,hm(e.id))}setTimeout(()=>{d.qbox===e&&(d.qbox=null,xt("qbox",!1),d.phase==="play"&&(j("lockhint").style.display="flex"))},1100)}else{Te.wrong(),Pn("#c00",300);let i=n.right!=null?j("qOpts").querySelector('[data-i="'+n.right+'"]'):null;i&&i.classList.add("right"),j("qOpts").querySelectorAll(".opt").forEach(s=>{s.classList.contains("pick")&&s.classList.add("wrong")}),t.className="bad",d.role==="killer"||d.ghost?t.textContent="\u274C Not quite. The right answer is shown in green.":e.kind==="boss"?t.textContent="\u274C Wrong! Enter your code again at the exit door.":t.textContent=n.saved?"\u274C Wrong! But your Second Chance protected the team ("+n.left+" left).":"\u274C Wrong! The killer heard you and grew stronger\u2026 Try again!",setTimeout(()=>{d.qbox===e&&(d.qbox=null,xt("qbox",!1),d.phase==="play"&&(j("lockhint").style.display="flex"))},2600)}}function Jn(n,e,t){let i=j("bodyBanner");j("bbT").innerHTML=n,j("bbS").innerHTML=e,i.style.display="block",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),clearTimeout(Jn.t),Jn.t=setTimeout(()=>{i.style.display="none"},t||3800)}function fb(n){if(n.stage==="discuss"){d.phase="meeting",d.qbox=null,xt("qbox",!1),j("lockhint").style.display="none",document.exitPointerLock&&document.exitPointerLock(),d.meeting={stage:"discuss",by:n.by,why:n.why,victim:n.victim,end:performance.now()+n.secs*1e3,cand:n.cand,voted:[],my:void 0,ready:n.ready||[],myReady:!1},Pn("#fff",300),Gh(!0);let e=t=>{let i=[...d.players.values()].find(s=>s.name===t);return(i?Sn(i.job).emoji+" ":"")+"<b>"+at(t)+"</b>"};n.why==="body"?(Jn("\u{1F480} BODY FOUND!",e(n.by)+" found "+e(n.victim)+"'s body!<br><small>"+e(n.victim)+" was caught by the killer.</small>",4500),Te.bodyFound()):n.why==="vote"?(Jn("\u{1F5F3}\uFE0F TIME TO VOTE!","Called by "+e(n.by)+"<br><small>Talk it over, then vote. A wrong vote lets the killer win!</small>",4500),Te.alarm()):(Jn("\u{1F6A8} EMERGENCY MEETING","Called by "+e(n.by),3200),Te.alarm())}else d.meeting&&(d.meeting.stage=n.stage,d.meeting.end=performance.now()+n.secs*1e3,d.meeting.cand=n.cand,d.meeting.voted=n.voted,n.stage==="result"&&(d.meeting.res=n,n.ejected&&Te.gong()));xt("meet",!0),Sa()}function Sa(){let n=d.meeting;if(!n)return;let e=j("meetTitle"),t=n.stage==="vote"&&n.cand.includes(d.id)&&n.my===void 0;e.innerHTML=n.why==="body"?"\u{1F480} <b>"+at(n.by)+"</b> found <b>"+at(n.victim)+"</b>'s body!":n.why==="vote"?"\u{1F5F3}\uFE0F <b>"+at(n.by)+"</b> called the FINAL VOTE!":"\u{1F6A8} <b>"+at(n.by)+"</b> called an emergency meeting!",j("meetStage").textContent=n.stage==="discuss"?"DISCUSS \u2013 talk to each other! Who is the killer?":n.stage==="vote"?"VOTE \u2013 who do you think is the killer?":"RESULT";let i=n.res;j("meetGrid").innerHTML=[...d.players.values()].map(o=>{let l=o.st===1||n.stage!=="result"&&!n.cand.includes(o.id),c=n.voted.includes(o.id),u=i?(i.tally.find(p=>p[0]===o.id)||[0,0])[1]:0;return'<div class="vc'+(l?" dead":"")+(n.my===o.id?" sel":"")+(t&&!l?" can":"")+'" data-id="'+o.id+'"><div class="ve">'+Sn(o.job).emoji+"</div><b>"+at(o.name)+(o.id===d.id?" (you)":"")+"</b>"+(l?"<small>\u274C out</small>":"")+(c&&n.stage==="vote"?'<span class="vt">\u2714 voted</span>':"")+(i&&u?'<span class="vn">'+u+" vote"+(u>1?"s":"")+"</span>":"")+"</div>"}).join(""),j("meetGrid").querySelectorAll(".vc.can").forEach(o=>o.addEventListener("click",()=>xm(+o.dataset.id))),j("btnSkip").style.display=t?"inline-block":"none";let s=n.cand.length,r=n.cand.includes(d.id);j("btnReady").style.display=n.stage==="discuss"&&r?"inline-block":"none",j("btnReady").disabled=!!n.myReady,j("btnReady").textContent=n.myReady?"\u2714 Ready - waiting for the others ("+n.ready.length+" of "+s+")":"\u2705 I'm ready to vote ("+n.ready.length+" of "+s+" ready)",j("meetWait").textContent=n.stage==="vote"?r?n.my!==void 0?"\u2714 You voted - "+n.voted.length+" of "+s+" have voted":"Tap who you think is the killer  ("+n.voted.length+" of "+s+" voted)":"You are out - watch the vote.":n.stage==="discuss"?r?"":"You are out - listen to the others.":"",j("meetClues").innerHTML=d.clues.length?"<b>\u{1F4D3} Clues so far:</b><ul>"+d.clues.map(o=>"<li>"+at(o)+"</li>").join("")+"</ul>":"<i>No clues yet.</i>";let a=j("meetRes");i?(a.style.display="block",a.innerHTML=i.ejected?'<div class="big">'+at(i.ejected.name)+' was voted out\u2026</div><div class="'+(i.ejected.killer?"good":"bad")+' big2">'+(i.ejected.killer?"and they WERE the killer! \u{1F389}":"and they were NOT the killer. \u{1F628}")+"</div>":'<div class="big">Nobody was voted out.</div>'):a.style.display="none"}function xm(n){let e=d.meeting;!e||e.my!==void 0||(e.my=n,wt({t:"vote",target:n}),Te.click(),Sa())}j("btnSkip").addEventListener("click",()=>xm(0));j("btnReady").addEventListener("click",()=>{let n=d.meeting;!n||n.myReady||(n.myReady=!0,wt({t:"ready"}),Te.click(),Sa())});setInterval(()=>{let n=d.meeting;!n||d.paused||(j("meetTime").textContent=n.stage==="result"?"":Math.max(0,Math.ceil((n.end-performance.now())/1e3))+"s")},250);function pb(n){d.meeting=null,d.phase="play",xt("meet",!1),j("lockhint").style.display="flex",Gh(!1),Kv();for(let[e,t]of n.status){let i=d.players.get(e);i&&(i.st=t),e===d.id&&(d.alive=t===0,d.ghost=t!==0)}F.camera&&(d.flick=1)}var Qp=["scare_1.jpg","scare_2.jpg","scare_3.jpg"].map(n=>{let e=new Image;return e.src=n,e}),em=-1;function mb(){let n=Qp.map((c,u)=>c.complete&&c.naturalWidth>0?u:-1).filter(c=>c>=0);if(!n.length)return!1;let e=n[Math.floor(Math.random()*n.length)];n.length>1&&e===em&&(e=n[(n.indexOf(e)+1)%n.length]),em=e;let t=Qp[e],i=j("jumpc"),s=i.getContext("2d");i.width=1280,i.height=Math.max(360,Math.min(1e3,Math.round(1280*innerHeight/Math.max(1,innerWidth))));let r=Math.max(i.width/t.naturalWidth,i.height/t.naturalHeight),a=t.naturalWidth*r,o=t.naturalHeight*r;s.drawImage(t,(i.width-a)/2,(i.height-o)/2,a,o),s.fillStyle="rgba(120,0,0,.18)",s.fillRect(0,0,i.width,i.height);let l=j("jump");return l.classList.remove("calm"),l.classList.remove("photo"),l.offsetWidth,l.classList.add("photo"),!0}function gb(){if(mb())return;j("jump").classList.remove("photo");let n=j("jumpc"),e=n.getContext("2d");n.width=640,n.height=480,e.fillStyle="#000",e.fillRect(0,0,640,480);let t=e.createRadialGradient(320,230,20,320,240,260);t.addColorStop(0,"#d9d4c4"),t.addColorStop(1,"#2a2620"),e.fillStyle=t,e.beginPath(),e.ellipse(320,250,170,220,0,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(250,200,48,70,-.2,0,7),e.ellipse(390,200,48,70,.2,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(252,215,9,0,7),e.arc(388,215,9,0,7),e.fill(),e.fillStyle="#300",e.beginPath(),e.moveTo(230,320);for(let i=0;i<=10;i++)e.lineTo(230+i*18,320+(i%2?90:20));for(let i=10;i>=0;i--)e.lineTo(230+i*18,400+(i%2?-10:40));e.closePath(),e.fill(),e.strokeStyle="#a00",e.lineWidth=5;for(let i=0;i<9;i++)e.beginPath(),e.moveTo(200+Math.random()*240,330),e.lineTo(200+Math.random()*240,470),e.stroke();e.fillStyle="rgba(160,0,0,.25)",e.fillRect(0,0,640,480),j("jump").classList.remove("calm")}function xb(){j("jump").classList.remove("photo");let n=j("jumpc"),e=n.getContext("2d");n.width=640,n.height=240,e.fillStyle="#220",e.fillRect(0,0,640,240),e.fillStyle="#fff",e.font="48px sans-serif",e.textAlign="center",e.fillText("You were caught\u2026",320,130),j("jump").classList.add("calm")}function _b(){let n=document.createElement("canvas");n.width=128,n.height=256;let e=n.getContext("2d");e.fillStyle="rgba(0,0,0,.92)",e.beginPath(),e.moveTo(30,250),e.lineTo(40,110),e.quadraticCurveTo(64,20,88,110),e.lineTo(98,250),e.closePath(),e.fill(),e.beginPath(),e.arc(64,62,30,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(52,60,6,10,0,0,7),e.ellipse(76,60,6,10,0,0,7),e.fill();let t=new An(n);return t.colorSpace=Pt,t}addEventListener("keydown",n=>{if(d.off){n.preventDefault();return}if(d.phase==="join"||d.phase==="lobby")return;let e=n.key.toLowerCase();if(!(n.target&&(n.target.tagName==="INPUT"||n.target.tagName==="SELECT"))){if(e==="h"&&(d.phase==="play"||d.phase==="meeting")){ic(!d.onBreak);return}if(!d.onBreak){if(d.qbox){if(It.miniKey(e)){e===" "&&n.preventDefault(),e==="escape"&&lr();return}let t="1234".indexOf(e)>=0?"1234".indexOf(e):"abcd".indexOf(e);if(t>=0&&t<d.qbox.n){let i=j("qOpts").querySelector('[data-i="'+t+'"]');i&&!i.disabled&&ed(t)}e==="escape"&&lr();return}if(Ht[e]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),d.phase==="play"&&!d.paused&&!n.repeat){if(It.ghostKey(e))return;if(e===" "&&!d.ghost)return Ln.sprint();if(e==="x")return It.usePower();if("1234".includes(e)&&!d.ghost)return It.doEmote(+e-1)}!(d.phase!=="play"||d.paused)&&(e==="e"||e==="r"?ym():e==="f"?vm():e==="q"?bm():e==="c"?nd():e==="v"&&gm())}}});addEventListener("keyup",n=>{Ht[n.key.toLowerCase()]=!1});addEventListener("blur",()=>{for(let n in Ht)Ht[n]=!1});document.addEventListener("mousemove",n=>{d.phase!=="play"||d.qbox||d.paused||(document.pointerLockElement===j("gl")||td)&&(d.yaw-=(n.movementX||0)*.0022,d.pitch=or(d.pitch-(n.movementY||0)*.0022,-1.45,1.45))});var td=!1;j("gl").addEventListener("mousedown",()=>{td=!0,d.phase==="play"&&document.pointerLockElement!==j("gl")?_m():vm()});addEventListener("mouseup",()=>{td=!1});function _m(){if(!(d.qbox||d.paused||d.phase!=="play"))try{let n=j("gl").requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}j("lockhint").addEventListener("click",()=>{j("lockhint").style.display="none",_m()});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===j("gl")?j("lockhint").style.display="none":d.phase==="play"&&!d.qbox&&!d.paused&&!d.onBreak&&!j("menu").style.display.includes("flex")&&performance.now()>d.frozenUntil&&(j("lockhint").style.display="flex")});j("btnMenu").addEventListener("click",()=>{xt("menu",!0),document.exitPointerLock&&document.exitPointerLock(),j("lockhint").style.display="none"});j("btnResume").addEventListener("click",()=>{xt("menu",!1),j("lockhint").style.display="flex"});j("btnClues").addEventListener("click",nd);j("btnCluesClose").addEventListener("click",nd);function nd(){let n=j("cluebox").style.display!=="flex";if(n){let e=d.mode==="survival"?'<li style="list-style:none;font-size:26px;color:#7fe3ff">\u{1F522} Your EXIT CODE: <b>'+d.xcode.join(" ")+" "+"_ ".repeat(Math.max(0,(d.xn||d.tasks.length)-d.xcode.length))+"</b></li>":"";j("clueList").innerHTML=e+(d.clues.length?d.clues.map(t=>"<li>"+at(t)+"</li>").join(""):"<li><i>No clues yet. Unlock doors to find clues about the killer!</i></li>"),document.exitPointerLock&&document.exitPointerLock(),j("lockhint").style.display="none"}else j("lockhint").style.display="flex";xt("cluebox",n)}j("myGfx").addEventListener("change",()=>{let n=j("myGfx").value;d.smooth=n==="s",d.autoClassic=!1,n!=="s"&&(d.q=+n),cr()});j("chkFps").addEventListener("change",()=>{d.showFps=j("chkFps").checked,j("fps").style.display=d.showFps?"block":"none"});j("vol").addEventListener("input",()=>Rl(+j("vol").value/100));j("myScare").addEventListener("change",()=>{d.myScare=+j("myScare").value,aa(In())});function id(){if(!d.map||d.escaped)return null;let n=d.pos,e=d.map,t=null,i=a=>{(!t||a.d<t.d)&&(t=a)},s=Ln.nearest();if(s&&s.only)return s;s&&i(s);let r=It.nearChest();if(r&&i(r),!d.ghost&&d.mode==="classic"){for(let o of d.bodies){let l=Math.hypot(n.x-o.x,n.z-o.z);l<3.4&&i({kind:"report",d:l-3,text:"\u{1F6A8} Press <b>E</b> \u2013 REPORT the body!"})}let a=Math.hypot(n.x-e.button.x,n.z-e.button.z);a<2.8&&d.emergLeft>0&&i({kind:"emerg",d:a,text:"\u{1F534} Press <b>E</b> \u2013 Emergency meeting"})}if(d.mode==="detective"&&d.det){let a=d.det.cur;if(a){let o=Math.hypot(n.x-a.x,n.z-a.z);o<3.2&&i({kind:"clue",id:a.sid,d:o,text:"\u{1F50E} Press <b>E</b> \u2013 Read the CLUE (answer a question)"})}if(!d.ghost){let o=Math.hypot(n.x-e.button.x,n.z-e.button.z);o<3.4&&i({kind:d.det.unlocked?"emerg":"locked",d:o,text:d.det.unlocked?"\u{1F534} Press <b>E</b> \u2013 CALL THE VOTE":"\u{1F512} Vote locked \u2013 find "+Math.max(0,d.det.need-d.det.found)+" more clue(s) first"})}}for(let a of d.tasks)if(!a.done&&!(d.ghost&&d.mode==="survival")){let o=e.stations[a.sid],l=Math.hypot(n.x-o.x,n.z-o.z);l<3&&i({kind:"task",id:a.sid,d:l,text:"\u{1F4DD} Press <b>E</b> \u2013 Do task: "+Qu(a.sid)})}if(!d.ghost&&d.role!=="killer"&&e.hatches)for(let a of e.hatches){let o=Math.hypot(n.x-a.x,n.z-a.z);o<2.3&&i({kind:"hatch",id:a.id,d:o-.5,text:d.hatchCd>0?"\u{1F573}\uFE0F Secret passage recharging\u2026 "+Math.ceil(d.hatchCd)+"s":"\u{1F573}\uFE0F Press <b>E</b> \u2013 SECRET PASSAGE (crew only) \u2013 jump to the other side!"})}if(d.mode==="survival"&&!d.ghost){let a=e.doors.find(o=>o.kind==="gate");if(a){let o=Math.hypot(n.x-a.cx,n.z-a.cz);if(o<4.4){let l=d.tasks.filter(c=>c.done).length;i({kind:"keypad",d:o-1,text:l>=d.tasks.length?"\u{1F522} Press <b>E</b> \u2013 Enter your EXIT CODE":"\u{1F6AA} Exit door \u2013 finish your tasks first ("+l+"/"+d.tasks.length+")"})}}}if(d.role!=="killer")for(let a of e.panels){if(d.doors[a.door])continue;let o=Math.hypot(n.x-a.x,n.z-a.z);o<2.6&&i({kind:"lock",id:a.door,d:o,text:"\u{1F512} Press <b>E</b> \u2013 Answer to unlock this door"})}return t}function ym(){if(d.qbox||d.waitingQ)return;let n=id();n&&Ln.interact(n)||n&&(n.kind==="report"?wt({t:"report"}):n.kind==="emerg"?(d.mode!=="detective"&&d.emergLeft--,wt({t:"emerg"})):n.kind==="chest"?wt({t:"chest",id:n.id}):n.kind==="locked"?He("\u{1F512} The vote opens after "+d.det.need+" clues. Found: "+d.det.found+". Find the blue light!",2500,"bad"):n.kind==="keypad"?lb():n.kind==="hatch"?d.hatchCd>0?He("\u23F3 Passage recharging ("+Math.ceil(d.hatchCd)+" s)",1500):wt({t:"hatch",id:n.id}):(d.waitingQ=!0,wt({t:"ask",kind:n.kind,id:n.id}),setTimeout(()=>d.waitingQ=!1,3e3)))}function qu(){if(d.role!=="killer"||!d.alive)return null;let n=null,e=2.7;for(let t of d.players.values()){if(t.id===d.id||t.st!==0||t.new)continue;let i=Math.hypot(d.pos.x-t.tx,d.pos.z-t.tz);i<e&&(e=i,n=t)}return n}function vm(){if(d.role!=="killer"||d.phase!=="play"||d.qbox||d.paused)return;let n=qu();if(n){if(d.kcd>0){He("\u23F3 Wait "+Math.ceil(d.kcd)+"s\u2026",1200);return}wt({t:"kill",target:n.id}),d.kcd=99}}function bm(){let n=Sn(d.job);if(!d.ghost)if(n.ab==="revive"&&d.role==="crew")d.charges.revive>0?wt({t:"ability",what:"revive"}):He("No revives left.",1500);else if(n.ab==="clue"&&d.role==="crew")d.charges.clue>0?(wt({t:"ability",what:"clue"}),d.charges.clue--):He("Already used.",1500);else if(n.ab==="xray"&&d.abilCd<=0)d.xray=n.dur,d.abilCd=n.cd,Te.whisper();else if(n.ab==="sprint"&&d.abilCd<=0)d.sprint=n.dur,d.abilCd=n.cd,Te.run();else if(n.ab==="lamp"&&d.abilCd<=0)d.abilCd=n.cd,fm(d.pos.x,d.pos.z),wt({t:"ability",what:"lamp"}),Te.lamp();else if(n.ab==="axe"&&d.role==="crew"){let e=yb();d.charges.axe>0?e?wt({t:"ability",what:"axe",id:e.id}):He("\u{1FA93} Stand next to a locked door first.",1800):He("No axe swings left.",1500)}else["shield","lullaby","swap"].includes(n.ab)&&d.role==="crew"?d.abilCd>0?He("Recharging\u2026 "+Math.ceil(d.abilCd)+"s",1200):wt({t:"ability",what:n.ab}):n.ab==="sniff"&&d.role==="crew"&&d.abilCd<=0?sd()?(d.sniff=n.dur,d.abilCd=n.cd,Te.bark(),He("\u{1F415} Woof! Follow the arrow!",2e3,"good")):He("Nothing to sniff \u2013 find the exit!",2e3):n.ab==="scan"&&d.role==="crew"&&d.abilCd<=0?(d.scan=n.dur,d.abilCd=n.cd,Te.whisper(),He("\u{1F4E1} Scanning\u2026 watch the map!",2e3,"good")):d.abilCd>0&&He("Recharging\u2026 "+Math.ceil(d.abilCd)+"s",1200)}function yb(){let n=null,e=4.6;for(let t of d.map.doors){if(t.kind!=="lock"||d.doors[t.id])continue;let i=Math.hypot(d.pos.x-t.cx,d.pos.z-t.cz);i<e&&(e=i,n=t)}return n}function sd(){let n=null,e=1e9;for(let t of d.tasks)if(!t.done){let i=d.map.stations[t.sid],s=Math.hypot(d.pos.x-i.x,d.pos.z-i.z);s<e&&(e=s,n={x:i.x,z:i.z})}if(!n){let t=d.map.doors.find(i=>i.kind==="gate");t&&(n={x:t.cx,z:t.cz})}return n}function Sm(){if(!d.map||d.phase==="join")return;let n=d.mode==="survival",e=d.tasks.filter(h=>h.done).length,t=d.mode==="detective"&&d.det,i=t?d.det.found:n?e:d.prog[0],s=t?d.det.need:n?d.tasks.length:d.prog[1];j("progBar").style.width=(s?100*i/s:0)+"%";let r=d.tl!=null?"  \xB7  \u23F1 "+Math.floor(d.tl/60)+":"+String(d.tl%60).padStart(2,"0"):"";j("progTxt").textContent=t?(d.det.unlocked?"\u{1F5F3}\uFE0F VOTE UNLOCKED \u2013 go to the "+d.det.btn.room+" and press the red button!":d.det.cur?"\u{1F50E} Clue "+(d.det.found+1)+" / "+d.det.need+" is in the "+d.det.cur.room+" \u2013 GO!":"\u{1F50E} Clues read "+d.det.found+" / "+d.det.need+" \u2013 the next one comes soon\u2026")+r:(n?e>=d.tasks.length?"\u{1F522} All tasks done \u2013 go to the EXIT door!":"\u{1F4DD} My tasks "+e+" / "+d.tasks.length+"  \xB7  \u{1F522} "+d.xcode.join("")+"_".repeat(Math.max(0,(d.xn||d.tasks.length)-d.xcode.length)):d.exitOpen?"EXIT OPEN \u2013 RUN!":"Escape progress "+i+" / "+s)+(d.mode==="survival"?"  \xB7  \u{1F3C3} "+d.aliveN+" running"+(d.escN?"  \xB7  \u{1F6AA} "+d.escN+" escaped":""):"")+r;let a=j("btnWarn");a.style.display=n&&d.escaped&&d.phase==="play"?"block":"none",a.textContent="\u{1F4E3} Warn others [V] ("+d.warnLeft+" left)",j("progTxt").className=d.tl!=null&&d.tl<=60?"low":"";let o=d.tasks.filter(h=>h.done).length;t?j("taskList").innerHTML="<b>\u{1F50E} Clues "+d.det.found+"/"+d.det.need+"</b>"+(d.det.unlocked?"<div>\u{1F5F3}\uFE0F Vote unlocked!</div>":d.det.cur?"<div>\u{1F4CD} "+at(d.det.cur.room)+"</div>":"<div>\u23F3 Next clue soon\u2026</div>")+(d.ghost?'<div class="gh">\u{1F47B} You are a ghost \u2013 you can still read clues and vote!</div>':""):j("taskList").innerHTML="<b>Your tasks "+o+"/"+d.tasks.length+"</b>"+d.tasks.map(h=>'<div class="'+(h.done?"td":"")+'">'+(h.done?"\u2705 ":"\u2B1C ")+at(Qu(h.sid))+"</div>").join("")+(d.ghost&&!d.escaped?'<div class="gh">'+(n?"\u{1F47B} You are a ghost \u2013 help your friends to escape!":"\u{1F47B} You are a ghost \u2013 keep doing tasks!")+"</div>":"");let l=Sn(d.job),c='<span class="ai">'+l.emoji+"</span><b>"+l.abName+"</b>";if(l.ab==="hint"?c+="<small>in questions \xB7 "+(d.charges.hint||0)+" left</small>":l.ab==="second"?c+="<small>automatic \xB7 "+(d.charges.second||0)+" left</small>":l.ab==="danger"?c+="<small>automatic</small>":l.ab==="revive"?c+="<small>Q \xB7 "+(d.charges.revive||0)+" left</small>":l.ab==="clue"?c+="<small>Q \xB7 "+(d.charges.clue||0)+" left</small>":l.ab==="axe"?c+="<small>Q \xB7 "+(d.charges.axe||0)+" left</small>":c+="<small>Q \xB7 "+(d.abilCd>0?Math.ceil(d.abilCd)+"s":"ready")+"</small>",j("abil").innerHTML=c,d.role==="killer"){let h=qu();j("killbtn").innerHTML="<b>\u{1F52A} "+(d.kcd>.05?Math.ceil(d.kcd)+"s":h?"CATCH "+at(h.name)+"! (F)":"ready")+"</b><small>Power "+d.rage+"/10 \u{1F608}</small>",j("killbtn").className=d.kcd<=.05&&h?"hot":"",j("killbtn").style.display=h?"flex":"none"}It.hud(),Ln.hud(),j("clueN").textContent=d.clues.length;let u=id(),p=j("prompt");if(d.phase==="play"&&!d.qbox&&!d.paused){let h=u?u.text:"";!h&&d.role==="killer"&&qu()&&(h=d.kcd>.05?"":"\u{1F52A} Press <b>F</b> or click to CATCH"),!h&&Sn(d.job).ab==="revive"&&d.charges.revive>0&&!d.ghost&&d.bodies.some(g=>Math.hypot(d.pos.x-g.x,d.pos.z-g.z)<4.5)&&(h="\u{1F49A} Press <b>Q</b> to REVIVE"),p.innerHTML=h,p.style.display=h?"block":"none"}else p.style.display="none";bb()}setInterval(Sm,100);var xs=j("mini"),vb=xs.getContext("2d");function bb(){if(!d.map)return;let n=xs.width/48,e=vb;e.clearRect(0,0,xs.width,xs.height),e.fillStyle="rgba(8,10,16,.72)",e.fillRect(0,0,xs.width,xs.height),e.save(),d.mirror>0&&(e.translate(xs.width,0),e.scale(-1,1)),e.font="8px sans-serif",e.textAlign="center";for(let t of d.map.rooms)e.strokeStyle=t.kind==="exit"?"#35c46a":"#445066",e.lineWidth=1,e.strokeRect(t.x0*n+.5,t.z0*n+.5,16*n,16*n),e.fillStyle=t.kind==="exit"?"#35c46a":"#6b778c",e.fillText(t.name.length>14?t.name.slice(0,13)+".":t.name,t.cx*n,t.cz*n+3);for(let t of d.map.doors)d.doors[t.id]||(e.fillStyle=t.kind==="gate"?"#ff5050":"#ffb347",t.o==="v"?e.fillRect(t.cx*n-1.5,(t.cz-3.4/2)*n,3,3.4*n):e.fillRect((t.cx-3.4/2)*n,t.cz*n-1.5,3.4*n,3));for(let t of d.tasks)if(!t.done){let i=d.map.stations[t.sid];e.fillStyle="#ffd34a",e.fillRect(i.x*n-3,i.z*n-3,6,6)}if(d.mode==="detective"&&d.det){let t=4+Math.sin(performance.now()/220)*2;d.det.cur&&(e.strokeStyle="#4ad8ff",e.lineWidth=2,e.beginPath(),e.arc(d.det.cur.x*n,d.det.cur.z*n,5+t,0,7),e.stroke(),e.fillStyle="#bff4ff",e.fillText("?",d.det.cur.x*n,d.det.cur.z*n+3)),d.det.unlocked&&(e.strokeStyle="#ff4040",e.lineWidth=2,e.beginPath(),e.arc(d.map.button.x*n,d.map.button.z*n,5+t,0,7),e.stroke(),e.fillStyle="#ff6060",e.fillText("VOTE",d.map.button.x*n,d.map.button.z*n-9))}for(let t of d.pings)e.strokeStyle="rgba(255,60,60,"+Math.min(1,t.t/4)+")",e.lineWidth=2,e.beginPath(),e.arc(t.x*n,t.z*n,4+(9-t.t)*1.6,0,7),e.stroke();for(let t of d.map.gas||[])e.fillStyle="rgba(120,255,80,.3)",e.beginPath(),e.arc(t.x*n,t.z*n,t.r*n,0,7),e.fill();if(d.role!=="killer")for(let t of d.map.hatches||[])d.hatchSeen.has(t.id)&&(e.fillStyle="#30d0ff",e.fillRect(t.x*n-3,t.z*n-3,6,6));if(d.sniff>0){let t=sd();t&&(e.strokeStyle="#7dff7d",e.lineWidth=2,e.beginPath(),e.arc(t.x*n,t.z*n,6+Math.sin(performance.now()/150)*2,0,7),e.stroke())}if(d.scan>0)for(let t of d.players.values())t.id!==d.id&&t.st===0&&!t.new&&(e.fillStyle="#7dd3ff",e.beginPath(),e.arc(t.tx*n,t.tz*n,3.2,0,7),e.fill());It.drawMini(e,n),Ln.drawMini(e,n);for(let t of d.bodies)e.fillStyle="#ff3030",e.fillText("\u2716",t.x*n,t.z*n+3);e.save(),e.translate(d.pos.x*n,d.pos.z*n),e.rotate(-d.yaw),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.closePath(),e.fill(),e.restore(),e.restore()}var Vu=performance.now(),$l=0,Hu=0,Kl=0,Wu=0,tm=0,nm=0;function cr(){if(!F.renderer)return;let n=d.smooth;F.prBase=[.55,.8,Math.min(window.devicePixelRatio||1,1.25)][d.q],F.pr=n?Math.min(F.prBase,.5):F.prBase,F.renderer.setPixelRatio(F.pr),F.renderer.setSize(innerWidth,innerHeight,!1),F.camera.far=n?38:70,F.camera.updateProjectionMatrix(),F.scene&&d.map&&(F.scene.fog.density=d.map.D.fog*(n?1.35:1)),F.flash&&(F.flash.distance=n?20:28),F.dust&&(F.dust.visible=!n),F.halos&&(F.halos.visible=!n),F.pools&&(F.pools.visible=!n);for(let t of F.wisps||[])t.visible=!n;F.scene&&d.map&&F.look!==Xu()&&om(Xu());let e=d.q>=2&&!n&&F.look==="rich";F.flash&&F.flash.castShadow!==e&&(F.flash.castShadow=e,F.scene.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})),j("myGfx")&&(j("myGfx").value=n?"s":String(d.q))}function im(){try{localStorage.setItem("se_fb","1")}catch{}}function Mm(n){if(requestAnimationFrame(Mm),!F.renderer||!d.map||d.phase!=="play"&&d.phase!=="meeting"){Vu=n;return}let e=n-Vu;if(d.smooth&&e<31)return;let t=Math.min(.06,e/1e3);Vu=n,Sb(t,n/1e3),F.renderer.render(F.scene,F.camera);let i=Math.min(e,250)/1e3;if($l+=i,Hu++,Kl+=i,Wu++,$l>=1&&(d.fps=Math.round(Hu/$l),$l=0,Hu=0,d.showFps&&(j("fps").textContent=d.fps+" FPS \xB7 "+F.renderer.info.render.calls+" draws \xB7 "+(d.smooth?"Smooth":["Low","Medium","High"][d.q]))),Kl>3&&!Ma.get("nogov")){let s=Kl/Wu;Kl=0,Wu=0,F.look==="rich"&&s>.036?(d.autoClassic=!0,cr(),He("\u26A1 Switched to the simple look to keep the game fast",3500),im()):s>.042&&!d.smooth?(d.smooth=!0,cr(),He("\u26A1 Smooth mode turned on to keep the game fast",3500),im()):s>.055&&F.pr>.42&&(F.pr*=.85,F.renderer.setPixelRatio(F.pr),F.renderer.setSize(innerWidth,innerHeight,!1))}}requestAnimationFrame(Mm);setInterval(()=>{d.fps&&(d.phase==="play"||d.phase==="meeting")&&wt({t:"fps",v:d.fps,q:d.smooth?"Smooth":["Low","Medium","High"][d.q]})},5e3);function Sb(n,e){let t=d.map,i=d.pos,s=d.phase==="play"&&!d.paused&&!d.qbox&&!d.onBreak&&performance.now()>d.frozenUntil&&!d.jump;if(d.warnCd=Math.max(0,d.warnCd-n),d.abilCd=Math.max(0,d.abilCd-n),d.xray=Math.max(0,d.xray-n),d.sprint=Math.max(0,d.sprint-n),d.paused||(d.sniff=Math.max(0,d.sniff-n),d.scan=Math.max(0,d.scan-n),d.slowT=Math.max(0,d.slowT-n),d.shield=Math.max(0,d.shield-n)),!d.paused){d.hatchCd=Math.max(0,d.hatchCd-n),d.blackout=Math.max(0,d.blackout-n),d.mirror=Math.max(0,d.mirror-n),d.kcd=Math.max(0,d.kcd-n),d.flick=Math.max(0,d.flick-n),d.dark=Math.max(0,d.dark-n),d.jump=Math.max(0,d.jump-n);for(let f of d.pings)f.t-=n;d.pings=d.pings.filter(f=>f.t>0)}let r=!d.ghost&&hb();if(r&&!d.inGas&&d.phase==="play"&&performance.now()>d.gasT&&(d.gasT=performance.now()+6e3,He("\u2623\uFE0F <b>Toxic gas!</b> You move slowly \u2013 get out!",2500,"bad")),d.inGas=r,d.map.hatches)for(let f of d.map.hatches)!d.hatchSeen.has(f.id)&&Math.hypot(i.x-f.x,i.z-f.z)<9&&d.hatchSeen.add(f.id);let a=!1,o=Jp;if(s&&!Ln.I.hide){let f=0,m=0;(Ht.w||Ht.arrowup)&&(m+=1),(Ht.s||Ht.arrowdown)&&(m-=1),Ht.a&&(f-=1),Ht.d&&(f+=1),Ht.arrowleft&&(d.yaw+=n*1.9),Ht.arrowright&&(d.yaw-=n*1.9);let v=Math.hypot(f,m);if(v>0){f/=v,m/=v,a=!0,d.role==="killer"&&(o*=1+Math.min(.2,.02*d.rage)),d.sprint>0&&(o*=1.9),It.F.speedT>0&&(o*=1.45),o*=Ln.speed(d.sprint>0||It.F.speedT>0),d.slowT>0&&(o*=.55),d.ghost?o*=1.25:d.inGas&&(o*=.55);let E=-Math.sin(d.yaw),S=-Math.cos(d.yaw),C=Math.cos(d.yaw),A=-Math.sin(d.yaw),y=(E*m+C*f)*o*n,T=(S*m+A*f)*o*n;d.ghost?(i.x=or(i.x+y,.5,48-.5),i.z=or(i.z+T,.5,64-.5),i.y=or(i.y+Math.sin(d.pitch)*m*o*n,.6,t.H-.5)):($p(i.x+y,i.z)||(i.x+=y),$p(i.x,i.z+T)||(i.z+=T)),d.ghost||(d.stepT+=n*(o/Jp),d.stepT>.48&&(d.stepT=0,Te.step(.6)))}Ht[" "]&&d.ghost&&(i.y=Math.min(t.H-.5,i.y+n*2.5))}d.ghost&&s&&Ht.shift&&(i.y=Math.max(.6,i.y-n*2.5)),d.ghost||(nm+=a?n*9:0,i.y=Ta+(a?Math.sin(nm)*.035:0));for(let f of F.gasS||[]){let m=f.userData;f.position.set(m.x+Math.cos(e*.3+m.ph)*m.r,m.y+Math.sin(e*.5+m.ph)*.15,m.z+Math.sin(e*.27+m.ph)*m.r)}let l=performance.now();l-tm>100&&d.phase==="play"&&!d.paused&&(tm=l,wt({t:"pos",x:+i.x.toFixed(2),y:+i.y.toFixed(2),z:+i.z.toFixed(2),yaw:+d.yaw.toFixed(2)}));let c=F.camera,u=d.jump>0?(Math.random()-.5)*.08:0;c.position.set(i.x,i.y,i.z),c.rotation.set(d.pitch+u,d.yaw+u,It.cameraTilt(e)),It.frame(n,e);let p=In(),h=1;d.flick>0&&p>=1?h=Math.random()<.5?.15:1:p>=1&&Math.random()<.004&&(d.flick=.3),d.dark>0&&(h=0);let g=d.blackout>0?p>=1?.12:.55:1;F.hemi.intensity=F.hemiBase*(d.ghost?1.5:1)*(h===0?.25:1)*g,F.flash.intensity=d.ghost?25:60*(h<1?.2+.8*h:1)*(d.dark>0?0:1),F.lantern.intensity=d.ghost?12:7*(d.dark>0?0:1),Ln.frame(n,e);let x=(h===1?.8+.2*Math.sin(e*2.3):h)*(g<1?g*.5:1);if(F.flickMat.color.setScalar((h===1?.75+.25*Math.sin(e*2.3):h)*(g<1?g:1)),F.pools&&(F.pools.material.opacity=F.poolBase*x,F.halos.material.opacity=.7*x),!d.smooth){F.dust.position.set(i.x,0,i.z);let f=F.dustP,m=F.dustN;for(let E=0;E<m;E++){let S=E*3;f[S]+=Math.sin(E*1.3+e*.3)*.12*n,f[S+1]-=(.04+E%5*.01)*n,f[S+2]+=Math.cos(E*.7+e*.25)*.12*n,f[S+1]<0&&(f[S+1]=3.6),f[S]>8?f[S]=-8:f[S]<-8&&(f[S]=8),f[S+2]>8?f[S+2]=-8:f[S+2]<-8&&(f[S+2]=8)}F.dustAttr.needsUpdate=!0;let v=p>=1&&d.phase==="play";for(let E of F.wisps){let S=E.userData.ph;E.position.set(24+Math.sin(e*.11+S)*20,1.8+Math.sin(e*.7+S)*.3,32+Math.cos(e*.083+S*1.3)*26);let C=Math.hypot(E.position.x-i.x,E.position.z-i.z);E.material.opacity=v?or((C-4)/6,0,1)*(p>=2?.26:.14):0}}for(let f of F.doors)if(f){let m=f.open?1:0;f.t+=(m-f.t)*Math.min(1,n*4),f.mesh.position.y=3/2-f.t*(3+.2),f.mesh.visible=f.t<.97}for(let[,f]of F.markers)f.gem.rotation.y+=n*2,f.gem.position.y=2.3+Math.sin(e*2)*.1;for(let f of d.players.values()){if(f.id===d.id||!f.av)continue;let m=Math.min(1,n*10),v=f.cx,E=f.cz;f.cx+=(f.tx-f.cx)*m,f.cy+=(f.ty-f.cy)*m,f.cz+=(f.tz-f.cz)*m;let S=f.tyaw-f.cyaw;S=Math.atan2(Math.sin(S),Math.cos(S)),f.cyaw+=S*m;let C=Math.hypot(f.cx-v,f.cz-E)/Math.max(n,.001);if(f.moving+=((C>.6?1:0)-f.moving)*Math.min(1,n*8),f.av.visible=f.st===0,f.gh.visible=f.st===1&&d.ghost,f.tag.visible=!(d.dark>.05||d.blackout>.05),f.xr.visible=f.st===0&&(d.xray>0||d.ghost||d.role==="killer"&&d.exitOpen),f.av.visible){f.av.position.set(f.cx,0,f.cz),f.av.rotation.y=f.cyaw+Math.PI;let A=f.av.userData,y=Math.sin(e*9)*.6*f.moving;if(A.legL.rotation.x=y,A.legR.rotation.x=-y,A.armL.rotation.x=-y,A.armR.rotation.x=y,It.animateAvatar(f,n,e),f.moving>.5&&C>.6&&(f.stepT+=n,f.stepT>.5)){f.stepT=0;let T=Math.hypot(f.cx-i.x,f.cz-i.z);T<14&&Te.step(.5*(1-T/14),or(Math.sin(Math.atan2(f.cx-i.x,i.z-f.cz)+d.yaw)*.8,-1,1))}}f.gh.visible&&f.gh.position.set(f.cx,.2+Math.sin(e*2+f.id)*.15+(f.cy>1.5?f.cy-1.6:0),f.cz)}F.myPet&&Kp(F.myPet,i.x,i.z,!d.ghost,n,e,!0,d.yaw);for(let f of d.players.values())f.id===d.id||!f.av||(f.pet&&Kp(f.pet,f.cx,f.cz,f.av.visible,n,e,!1),f.sh&&(f.shield=Math.max(0,(f.shield||0)-n),f.sh.visible=f.shield>0&&f.av.visible,f.sh.visible&&f.sh.scale.setScalar(1+Math.sin(e*6)*.03)));j("shieldfx").style.display=d.shield>0?"block":"none";let _=j("sniffArrow");if(d.sniff>0&&!d.ghost){let f=sd();if(f){let m=f.x-i.x,v=f.z-i.z,E=Math.atan2(m*Math.cos(d.yaw)-v*Math.sin(d.yaw),-m*Math.sin(d.yaw)-v*Math.cos(d.yaw));_.style.display="block",_.querySelector("span").style.transform="rotate("+E+"rad)",_.querySelector("small").textContent=Math.round(Math.hypot(m,v))+" m"}else _.style.display="none"}else _.style.display="none";for(let f of F.bodies)f.a.visible=!0;for(let f of F.lamps)f.t-=n,f.t<0&&(F.scene.remove(f.m),f.light&&F.scene.remove(f.light),f.dead=!0);if(F.lamps=F.lamps.filter(f=>!f.dead),d.appT-=n,d.appT<=0&&d.phase==="play"&&p>=2&&!d.ghost&&(Mb(),d.appT=55+Math.random()*60),F.app){F.app.t-=n;let f=new J;c.getWorldDirection(f);let m=F.app.s.position.clone().sub(c.position).normalize();f.dot(m)>.93&&F.app.t<1.3&&(Te.sting(),Pn("#fff",120),F.app.t=0),F.app.t<=0&&(F.scene.remove(F.app.s),F.app=null)}j("danger").style.opacity=d.danger?.25+.2*Math.sin(e*8):0,d.danger!==d.dangerOn&&(d.dangerOn=d.danger,Te.heartLoop(d.danger)),d.danger&&!vp("heartbeat")&&Math.floor(e*1.6)!==Math.floor((e-n)*1.6)&&Te.heart()}function Mb(){F.appTex||(F.appTex=_b());let n=d.yaw+(Math.random()<.5?-1:1)*(.6+Math.random()*.5),e=9,t=new ni(new Hn({map:F.appTex,transparent:!0,fog:!1}));t.scale.set(1.7,3.4,1),t.position.set(d.pos.x-Math.sin(n)*e,1.7,d.pos.z-Math.cos(n)*e),F.scene.add(t),F.app={s:t,t:2.2},d.flick=.5,Te.creak(),Te.thud()}function ic(n){d.onBreak===n||d.phase!=="play"&&d.phase!=="meeting"||(d.onBreak=n,xt("breakbox",n),wt({t:"break",on:n}),n?(document.exitPointerLock&&document.exitPointerLock(),Rl(.12),oa(),d.myScare=0,j("myScare").value="0",aa(0),d.flick=0,d.dark=0,j("danger").style.opacity=0,j("lockhint").style.display="none",Ht.w=Ht.a=Ht.s=Ht.d=!1):(Rl(+j("vol").value/100),Oh(d.mapId),j("lockhint").style.display=d.phase==="play"?"flex":"none"))}j("btnBreak").addEventListener("click",()=>ic(!0));j("btnBreakEnd").addEventListener("click",()=>ic(!1));Ev&&(window.__se={ST:d,V:F,fun:It,intense:Ln,backToLobby:am,send:wt,drop(){Zn&&Zn.close()},setSmooth(n){d.smooth=n,cr()},audioInfo:bp,tp(n,e){d.pos.x=n,d.pos.z=e},nearest:id,interact:ym,answer:ed,toast:He,useAbility:bm,showcase(n,e){let t=ia.slice(n,e);F.scene.add(new Xr(16777215,2.6)),d.pitch=-.05,t.forEach((i,s)=>{let r=$u(i.id),a=(s-(t.length-1)/2)*1.15,o=d.pos.x+Math.cos(d.yaw)*a-Math.sin(d.yaw)*3.6,l=d.pos.z-Math.sin(d.yaw)*a-Math.cos(d.yaw)*3.6;if(r.position.set(o,0,l),r.rotation.y=d.yaw,F.scene.add(r),i.id==="dog"||i.id==="magician"){let c=Ku(i.id==="dog"?"dog":"cat");c.g.visible=!0,c.g.position.set(o+Math.cos(d.yaw)*.55,0,l-Math.sin(d.yaw)*.55+.4),c.g.rotation.y=d.yaw+.5}})},sees:()=>[...d.players.values()].map(n=>[n.id,n.name,n.st,+(n.cx||0).toFixed(1),+(n.cz||0).toFixed(1)])});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

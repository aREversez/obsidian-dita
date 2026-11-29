"use strict";var fl=Object.create;var Xt=Object.defineProperty;var hl=Object.getOwnPropertyDescriptor;var ml=Object.getOwnPropertyNames;var gl=Object.getPrototypeOf,bl=Object.prototype.hasOwnProperty;var vl=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}},yl=(e,t)=>{for(var r in t)Xt(e,r,{get:t[r],enumerable:!0})},on=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ml(t))!bl.call(e,i)&&i!==r&&Xt(e,i,{get:()=>t[i],enumerable:!(o=hl(t,i))||o.enumerable});return e};var Yt=(e,t,r)=>(r=e!=null?fl(gl(e)):{},on(t||!e||!e.__esModule?Xt(r,"default",{value:e,enumerable:!0}):r,e)),wl=e=>on(Xt({},"__esModule",{value:!0}),e);var tr=vl(er=>{(function(e){e.parser=function(p,l){return new r(p,l)},e.SAXParser=r,e.SAXStream=d,e.createStream=c,e.MAX_BUFFER_LENGTH=64*1024;var t=["comment","sgmlDecl","textNode","tagName","doctype","procInstName","procInstBody","entity","attribName","attribValue","cdata","script"];e.EVENTS=["text","processinginstruction","sgmldeclaration","doctype","comment","opentagstart","attribute","opentag","closetag","opencdata","cdata","closecdata","error","end","ready","script","opennamespace","closenamespace"];function r(p,l){if(!(this instanceof r))return new r(p,l);var y=this;i(y),y.q=y.c="",y.bufferCheckPosition=e.MAX_BUFFER_LENGTH,y.encoding=null,y.opt=l||{},y.opt.lowercase=y.opt.lowercase||y.opt.lowercasetags,y.looseCase=y.opt.lowercase?"toLowerCase":"toUpperCase",y.opt.maxEntityCount=y.opt.maxEntityCount||512,y.opt.maxEntityDepth=y.opt.maxEntityDepth||4,y.entityCount=y.entityDepth=0,y.tags=[],y.closed=y.closedRoot=y.sawRoot=!1,y.tag=y.error=null,y.strict=!!p,y.noscript=!!(p||y.opt.noscript),y.state=m.BEGIN,y.strictEntities=y.opt.strictEntities,y.ENTITIES=y.strictEntities?Object.create(e.XML_ENTITIES):Object.create(e.ENTITIES),y.attribList=[],y.opt.xmlns&&(y.ns=Object.create(v)),y.opt.unquotedAttributeValues===void 0&&(y.opt.unquotedAttributeValues=!p),y.trackPosition=y.opt.position!==!1,y.trackPosition&&(y.position=y.line=y.column=0),_(y,"onready")}Object.create||(Object.create=function(p){function l(){}l.prototype=p;var y=new l;return y}),Object.keys||(Object.keys=function(p){var l=[];for(var y in p)p.hasOwnProperty(y)&&l.push(y);return l});function o(p){for(var l=Math.max(e.MAX_BUFFER_LENGTH,10),y=0,b=0,L=t.length;b<L;b++){var q=p[t[b]].length;if(q>l)switch(t[b]){case"textNode":kt(p);break;case"cdata":H(p,"oncdata",p.cdata),p.cdata="";break;case"script":H(p,"onscript",p.script),p.script="";break;default:qe(p,"Max buffer length exceeded: "+t[b])}y=Math.max(y,q)}var V=e.MAX_BUFFER_LENGTH-y;p.bufferCheckPosition=V+p.position}function i(p){for(var l=0,y=t.length;l<y;l++)p[t[l]]=""}function n(p){kt(p),p.cdata!==""&&(H(p,"oncdata",p.cdata),p.cdata=""),p.script!==""&&(H(p,"onscript",p.script),p.script="")}r.prototype={end:function(){Ji(this)},write:pl,resume:function(){return this.error=null,this},close:function(){return this.write(null)},flush:function(){n(this)}};var s;try{s=require("stream").Stream}catch{s=function(){}}s||(s=function(){});var a=e.EVENTS.filter(function(p){return p!=="error"&&p!=="end"});function c(p,l){return new d(p,l)}function u(p,l){if(p.length>=2){if(p[0]===255&&p[1]===254)return"utf-16le";if(p[0]===254&&p[1]===255)return"utf-16be"}return p.length>=3&&p[0]===239&&p[1]===187&&p[2]===191?"utf8":p.length>=4?p[0]===60&&p[1]===0&&p[2]===63&&p[3]===0?"utf-16le":p[0]===0&&p[1]===60&&p[2]===0&&p[3]===63?"utf-16be":"utf8":l?"utf8":null}function d(p,l){if(!(this instanceof d))return new d(p,l);s.apply(this),this._parser=new r(p,l),this.writable=!0,this.readable=!0;var y=this;this._parser.onend=function(){y.emit("end")},this._parser.onerror=function(b){y.emit("error",b),y._parser.error=null},this._decoder=null,this._decoderBuffer=null,a.forEach(function(b){Object.defineProperty(y,"on"+b,{get:function(){return y._parser["on"+b]},set:function(L){if(!L)return y.removeAllListeners(b),y._parser["on"+b]=L,L;y.on(b,L)},enumerable:!0,configurable:!1})})}d.prototype=Object.create(s.prototype,{constructor:{value:d}}),d.prototype._decodeBuffer=function(p,l){if(this._decoderBuffer&&(p=Buffer.concat([this._decoderBuffer,p]),this._decoderBuffer=null),!this._decoder){var y=u(p,l);if(!y)return this._decoderBuffer=p,"";this._parser.encoding=y,this._decoder=new TextDecoder(y)}return this._decoder.decode(p,{stream:!l})},d.prototype.write=function(p){if(typeof Buffer=="function"&&typeof Buffer.isBuffer=="function"&&Buffer.isBuffer(p))p=this._decodeBuffer(p,!1);else if(this._decoderBuffer){var l=this._decodeBuffer(Buffer.alloc(0),!0);l&&(this._parser.write(l),this.emit("data",l))}return this._parser.write(p.toString()),this.emit("data",p),!0},d.prototype.end=function(p){if(p&&p.length&&this.write(p),this._decoderBuffer){var l=this._decodeBuffer(Buffer.alloc(0),!0);l&&(this._parser.write(l),this.emit("data",l))}else if(this._decoder){var y=this._decoder.decode();y&&(this._parser.write(y),this.emit("data",y))}return this._parser.end(),!0},d.prototype.on=function(p,l){var y=this;return!y._parser["on"+p]&&a.indexOf(p)!==-1&&(y._parser["on"+p]=function(){var b=arguments.length===1?[arguments[0]]:Array.apply(null,arguments);b.splice(0,0,p),y.emit.apply(y,b)}),s.prototype.on.call(y,p,l)};var f=/^\[CDATA\[$/i,h=/^DOCTYPE$/i,g="http://www.w3.org/XML/1998/namespace",x="http://www.w3.org/2000/xmlns/",v={xml:g,xmlns:x},w=/[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,E=/[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/,k=/[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,F=/[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;function A(p){return p===" "||p===`
`||p==="\r"||p==="	"}function S(p){return p==='"'||p==="'"}function I(p){return p===">"||A(p)}function T(p,l){return p.test(l)}function R(p,l){return!T(p,l)}var m=0;e.STATE={BEGIN:m++,BEGIN_WHITESPACE:m++,TEXT:m++,TEXT_ENTITY:m++,OPEN_WAKA:m++,SGML_DECL:m++,SGML_DECL_QUOTED:m++,DOCTYPE:m++,DOCTYPE_QUOTED:m++,DOCTYPE_DTD:m++,DOCTYPE_DTD_QUOTED:m++,COMMENT_STARTING:m++,COMMENT:m++,COMMENT_ENDING:m++,COMMENT_ENDED:m++,CDATA:m++,CDATA_ENDING:m++,CDATA_ENDING_2:m++,PROC_INST:m++,PROC_INST_BODY:m++,PROC_INST_ENDING:m++,OPEN_TAG:m++,OPEN_TAG_SLASH:m++,ATTRIB:m++,ATTRIB_NAME:m++,ATTRIB_NAME_SAW_WHITE:m++,ATTRIB_VALUE:m++,ATTRIB_VALUE_QUOTED:m++,ATTRIB_VALUE_CLOSED:m++,ATTRIB_VALUE_UNQUOTED:m++,ATTRIB_VALUE_ENTITY_Q:m++,ATTRIB_VALUE_ENTITY_U:m++,CLOSE_TAG:m++,CLOSE_TAG_SAW_WHITE:m++,SCRIPT:m++,SCRIPT_ENDING:m++},e.XML_ENTITIES=Object.assign(Object.create(null),{amp:"&",gt:">",lt:"<",quot:'"',apos:"'"}),e.ENTITIES=Object.assign(Object.create(null),{amp:"&",gt:">",lt:"<",quot:'"',apos:"'",AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,aelig:230,agrave:224,aring:229,atilde:227,auml:228,ccedil:231,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,iacute:237,icirc:238,igrave:236,iuml:239,ntilde:241,oacute:243,ocirc:244,ograve:242,oslash:248,otilde:245,ouml:246,szlig:223,thorn:254,uacute:250,ucirc:251,ugrave:249,uuml:252,yacute:253,yuml:255,copy:169,reg:174,nbsp:160,iexcl:161,cent:162,pound:163,curren:164,yen:165,brvbar:166,sect:167,uml:168,ordf:170,laquo:171,not:172,shy:173,macr:175,deg:176,plusmn:177,sup1:185,sup2:178,sup3:179,acute:180,micro:181,para:182,middot:183,cedil:184,ordm:186,raquo:187,frac14:188,frac12:189,frac34:190,iquest:191,times:215,divide:247,OElig:338,oelig:339,Scaron:352,scaron:353,Yuml:376,fnof:402,circ:710,tilde:732,Alpha:913,Beta:914,Gamma:915,Delta:916,Epsilon:917,Zeta:918,Eta:919,Theta:920,Iota:921,Kappa:922,Lambda:923,Mu:924,Nu:925,Xi:926,Omicron:927,Pi:928,Rho:929,Sigma:931,Tau:932,Upsilon:933,Phi:934,Chi:935,Psi:936,Omega:937,alpha:945,beta:946,gamma:947,delta:948,epsilon:949,zeta:950,eta:951,theta:952,iota:953,kappa:954,lambda:955,mu:956,nu:957,xi:958,omicron:959,pi:960,rho:961,sigmaf:962,sigma:963,tau:964,upsilon:965,phi:966,chi:967,psi:968,omega:969,thetasym:977,upsih:978,piv:982,ensp:8194,emsp:8195,thinsp:8201,zwnj:8204,zwj:8205,lrm:8206,rlm:8207,ndash:8211,mdash:8212,lsquo:8216,rsquo:8217,sbquo:8218,ldquo:8220,rdquo:8221,bdquo:8222,dagger:8224,Dagger:8225,bull:8226,hellip:8230,permil:8240,prime:8242,Prime:8243,lsaquo:8249,rsaquo:8250,oline:8254,frasl:8260,euro:8364,image:8465,weierp:8472,real:8476,trade:8482,alefsym:8501,larr:8592,uarr:8593,rarr:8594,darr:8595,harr:8596,crarr:8629,lArr:8656,uArr:8657,rArr:8658,dArr:8659,hArr:8660,forall:8704,part:8706,exist:8707,empty:8709,nabla:8711,isin:8712,notin:8713,ni:8715,prod:8719,sum:8721,minus:8722,lowast:8727,radic:8730,prop:8733,infin:8734,ang:8736,and:8743,or:8744,cap:8745,cup:8746,int:8747,there4:8756,sim:8764,cong:8773,asymp:8776,ne:8800,equiv:8801,le:8804,ge:8805,sub:8834,sup:8835,nsub:8836,sube:8838,supe:8839,oplus:8853,otimes:8855,perp:8869,sdot:8901,lceil:8968,rceil:8969,lfloor:8970,rfloor:8971,lang:9001,rang:9002,loz:9674,spades:9824,clubs:9827,hearts:9829,diams:9830}),Object.keys(e.ENTITIES).forEach(function(p){var l=e.ENTITIES[p],y=typeof l=="number"?String.fromCharCode(l):l;e.ENTITIES[p]=y});for(var N in e.STATE)e.STATE[e.STATE[N]]=N;m=e.STATE;function _(p,l,y){p[l]&&p[l](y)}function ge(p){var l=p&&p.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);return l?l[2]:null}function we(p){return p?p.toLowerCase().replace(/[^a-z0-9]/g,""):null}function Gt(p,l){let y=we(p),b=we(l);return!y||!b?!0:b==="utf16"?y==="utf16le"||y==="utf16be":y===b}function Kt(p,l){if(!(!p.strict||!p.encoding||!l||l.name!=="xml")){var y=ge(l.body);y&&!Gt(p.encoding,y)&&B(p,"XML declaration encoding "+y+" does not match detected stream encoding "+p.encoding.toUpperCase())}}function H(p,l,y){p.textNode&&kt(p),_(p,l,y)}function kt(p){p.textNode=Zi(p.opt,p.textNode),p.textNode&&_(p,"ontext",p.textNode),p.textNode=""}function Zi(p,l){return p.trim&&(l=l.trim()),p.normalize&&(l=l.replace(/\s+/g," ")),l}function qe(p,l){return kt(p),p.trackPosition&&(l+=`
Line: `+p.line+`
Column: `+p.column+`
Char: `+p.c),l=new Error(l),p.error=l,_(p,"onerror",l),p}function Ji(p){return p.sawRoot&&!p.closedRoot&&B(p,"Unclosed root tag"),p.state!==m.BEGIN&&p.state!==m.BEGIN_WHITESPACE&&p.state!==m.TEXT&&qe(p,"Unexpected end"),kt(p),p.c="",p.closed=!0,_(p,"onend"),r.call(p,p.strict,p.opt),p}function B(p,l){if(typeof p!="object"||!(p instanceof r))throw new Error("bad call to strictFail");p.strict&&qe(p,l)}function ll(p){p.strict||(p.tagName=p.tagName[p.looseCase]());var l=p.tags[p.tags.length-1]||p,y=p.tag={name:p.tagName,attributes:{}};p.opt.xmlns&&(y.ns=l.ns),p.attribList.length=0,H(p,"onopentagstart",y)}function ao(p,l){var y=p.indexOf(":"),b=y<0?["",p]:p.split(":"),L=b[0],q=b[1];return l&&p==="xmlns"&&(L="xmlns",q=""),{prefix:L,local:q}}function lo(p){if(p.strict||(p.attribName=p.attribName[p.looseCase]()),p.attribList.indexOf(p.attribName)!==-1||p.tag.attributes.hasOwnProperty(p.attribName)){p.attribName=p.attribValue="";return}if(p.opt.xmlns){var l=ao(p.attribName,!0),y=l.prefix,b=l.local;if(y==="xmlns")if(b==="xml"&&p.attribValue!==g)B(p,"xml: prefix must be bound to "+g+`
Actual: `+p.attribValue);else if(b==="xmlns"&&p.attribValue!==x)B(p,"xmlns: prefix must be bound to "+x+`
Actual: `+p.attribValue);else{var L=p.tag,q=p.tags[p.tags.length-1]||p;L.ns===q.ns&&(L.ns=Object.create(q.ns)),L.ns[b]=p.attribValue}p.attribList.push([p.attribName,p.attribValue])}else p.tag.attributes[p.attribName]=p.attribValue,H(p,"onattribute",{name:p.attribName,value:p.attribValue});p.attribName=p.attribValue=""}function He(p,l){if(p.opt.xmlns){var y=p.tag,b=ao(p.tagName);y.prefix=b.prefix,y.local=b.local,y.uri=y.ns[b.prefix]||"",y.prefix&&!y.uri&&(B(p,"Unbound namespace prefix: "+JSON.stringify(p.tagName)),y.uri=b.prefix);var L=p.tags[p.tags.length-1]||p;y.ns&&L.ns!==y.ns&&Object.keys(y.ns).forEach(function(rn){H(p,"onopennamespace",{prefix:rn,uri:y.ns[rn]})});for(var q=0,V=p.attribList.length;q<V;q++){var oe=p.attribList[q],ie=oe[0],Ae=oe[1],K=ao(ie,!0),Te=K.prefix,ul=K.local,tn=Te===""?"":y.ns[Te]||"",uo={name:ie,value:Ae,prefix:Te,local:ul,uri:tn};Te&&Te!=="xmlns"&&!tn&&(B(p,"Unbound namespace prefix: "+JSON.stringify(Te)),uo.uri=Te),p.tag.attributes[ie]=uo,H(p,"onattribute",uo)}p.attribList.length=0}p.tag.isSelfClosing=!!l,p.sawRoot=!0,p.tags.push(p.tag),H(p,"onopentag",p.tag),l||(!p.noscript&&p.tagName.toLowerCase()==="script"?p.state=m.SCRIPT:p.state=m.TEXT,p.tag=null,p.tagName=""),p.attribName=p.attribValue="",p.attribList.length=0}function co(p){if(!p.tagName){B(p,"Weird empty close tag."),p.textNode+="</>",p.state=m.TEXT;return}if(p.script){if(p.tagName!=="script"){p.script+="</"+p.tagName+">",p.tagName="",p.state=m.SCRIPT;return}H(p,"onscript",p.script),p.script=""}var l=p.tags.length,y=p.tagName;p.strict||(y=y[p.looseCase]());for(var b=y;l--;){var L=p.tags[l];if(L.name!==b)B(p,"Unexpected close tag");else break}if(l<0){B(p,"Unmatched closing tag: "+p.tagName),p.textNode+="</"+p.tagName+">",p.state=m.TEXT;return}p.tagName=y;for(var q=p.tags.length;q-- >l;){var V=p.tag=p.tags.pop();p.tagName=p.tag.name,H(p,"onclosetag",p.tagName);var oe={};for(var ie in V.ns)oe[ie]=V.ns[ie];var Ae=p.tags[p.tags.length-1]||p;p.opt.xmlns&&V.ns!==Ae.ns&&Object.keys(V.ns).forEach(function(K){var Te=V.ns[K];H(p,"onclosenamespace",{prefix:K,uri:Te})})}l===0&&(p.closedRoot=!0),p.tagName=p.attribValue=p.attribName="",p.attribList.length=0,p.state=m.TEXT}function cl(p){var l=p.entity,y=l.toLowerCase(),b,L="";return p.ENTITIES[l]?p.ENTITIES[l]:p.ENTITIES[y]?p.ENTITIES[y]:(l=y,l.charAt(0)==="#"&&(l.charAt(1)==="x"?(l=l.slice(2),b=parseInt(l,16),L=b.toString(16)):(l=l.slice(1),b=parseInt(l,10),L=b.toString(10))),l=l.replace(/^0+/,""),isNaN(b)||L.toLowerCase()!==l||b<0||b>1114111||!dl(b)?(B(p,"Invalid character entity"),"&"+p.entity+";"):String.fromCodePoint(b))}function dl(p){return p===9||p===10||p===13||p>=32&&p<=55295||p>=57344&&p<=65533||p>=65536&&p<=1114111}function en(p,l){l==="<"?(p.state=m.OPEN_WAKA,p.startTagPosition=p.position):A(l)||(B(p,"Non-whitespace before first tag."),p.textNode=l,p.state=m.TEXT)}function po(p,l){var y="";return l<p.length&&(y=p.charAt(l)),y}function pl(p){var l=this;if(this.error)throw this.error;if(l.closed)return qe(l,"Cannot write after close. Assign an onready handler.");if(p===null)return Ji(l);typeof p=="object"&&(p=p.toString());for(var y=0,b="";b=po(p,y++),l.c=b,!!b;)switch(l.trackPosition&&(l.position++,b===`
`?(l.line++,l.column=0):l.column++),l.state){case m.BEGIN:if(l.state=m.BEGIN_WHITESPACE,b==="\uFEFF")continue;en(l,b);continue;case m.BEGIN_WHITESPACE:en(l,b);continue;case m.TEXT:if(l.sawRoot&&!l.closedRoot){for(var q=y-1;b&&b!=="<"&&b!=="&";)b=po(p,y++),b&&l.trackPosition&&(l.position++,b===`
`?(l.line++,l.column=0):l.column++);l.textNode+=p.substring(q,y-1)}b==="<"&&!(l.sawRoot&&l.closedRoot&&!l.strict)?(l.state=m.OPEN_WAKA,l.startTagPosition=l.position):(!A(b)&&(!l.sawRoot||l.closedRoot)&&B(l,"Text data outside of root node."),b==="&"?l.state=m.TEXT_ENTITY:l.textNode+=b);continue;case m.SCRIPT:b==="<"?l.state=m.SCRIPT_ENDING:l.script+=b;continue;case m.SCRIPT_ENDING:b==="/"?l.state=m.CLOSE_TAG:(l.script+="<"+b,l.state=m.SCRIPT);continue;case m.OPEN_WAKA:if(b==="!")l.state=m.SGML_DECL,l.sgmlDecl="";else if(!A(b))if(T(w,b))l.state=m.OPEN_TAG,l.tagName=b;else if(b==="/")l.state=m.CLOSE_TAG,l.tagName="";else if(b==="?")l.state=m.PROC_INST,l.procInstName=l.procInstBody="";else{if(B(l,"Unencoded <"),l.startTagPosition+1<l.position){var L=l.position-l.startTagPosition;b=new Array(L).join(" ")+b}l.textNode+="<"+b,l.state=m.TEXT}continue;case m.SGML_DECL:if(l.sgmlDecl+b==="--"){l.state=m.COMMENT,l.comment="",l.sgmlDecl="";continue}l.doctype&&l.doctype!==!0&&l.sgmlDecl?(l.state=m.DOCTYPE_DTD,l.doctype+="<!"+l.sgmlDecl+b,l.sgmlDecl=""):f.test(l.sgmlDecl+b)?(H(l,"onopencdata"),l.state=m.CDATA,l.sgmlDecl="",l.cdata=""):h.test(l.sgmlDecl+b)?(l.state=m.DOCTYPE,(l.doctype||l.sawRoot)&&B(l,"Inappropriately located doctype declaration"),l.doctype="",l.sgmlDecl=""):b===">"?(H(l,"onsgmldeclaration",l.sgmlDecl),l.sgmlDecl="",l.state=m.TEXT):(S(b)&&(l.state=m.SGML_DECL_QUOTED),l.sgmlDecl+=b);continue;case m.SGML_DECL_QUOTED:b===l.q&&(l.state=m.SGML_DECL,l.q=""),l.sgmlDecl+=b;continue;case m.DOCTYPE:b===">"?(l.state=m.TEXT,H(l,"ondoctype",l.doctype),l.doctype=!0):(l.doctype+=b,b==="["?l.state=m.DOCTYPE_DTD:S(b)&&(l.state=m.DOCTYPE_QUOTED,l.q=b));continue;case m.DOCTYPE_QUOTED:l.doctype+=b,b===l.q&&(l.q="",l.state=m.DOCTYPE);continue;case m.DOCTYPE_DTD:b==="]"?(l.doctype+=b,l.state=m.DOCTYPE):b==="<"?(l.state=m.OPEN_WAKA,l.startTagPosition=l.position):S(b)?(l.doctype+=b,l.state=m.DOCTYPE_DTD_QUOTED,l.q=b):l.doctype+=b;continue;case m.DOCTYPE_DTD_QUOTED:l.doctype+=b,b===l.q&&(l.state=m.DOCTYPE_DTD,l.q="");continue;case m.COMMENT:b==="-"?l.state=m.COMMENT_ENDING:l.comment+=b;continue;case m.COMMENT_ENDING:b==="-"?(l.state=m.COMMENT_ENDED,l.comment=Zi(l.opt,l.comment),l.comment&&H(l,"oncomment",l.comment),l.comment=""):(l.comment+="-"+b,l.state=m.COMMENT);continue;case m.COMMENT_ENDED:b!==">"?(B(l,"Malformed comment"),l.comment+="--"+b,l.state=m.COMMENT):l.doctype&&l.doctype!==!0?l.state=m.DOCTYPE_DTD:l.state=m.TEXT;continue;case m.CDATA:for(var q=y-1;b&&b!=="]";)b=po(p,y++),b&&l.trackPosition&&(l.position++,b===`
`?(l.line++,l.column=0):l.column++);l.cdata+=p.substring(q,y-1),b==="]"&&(l.state=m.CDATA_ENDING);continue;case m.CDATA_ENDING:b==="]"?l.state=m.CDATA_ENDING_2:(l.cdata+="]"+b,l.state=m.CDATA);continue;case m.CDATA_ENDING_2:b===">"?(l.cdata&&H(l,"oncdata",l.cdata),H(l,"onclosecdata"),l.cdata="",l.state=m.TEXT):b==="]"?l.cdata+="]":(l.cdata+="]]"+b,l.state=m.CDATA);continue;case m.PROC_INST:b==="?"?l.state=m.PROC_INST_ENDING:A(b)?l.state=m.PROC_INST_BODY:l.procInstName+=b;continue;case m.PROC_INST_BODY:if(!l.procInstBody&&A(b))continue;b==="?"?l.state=m.PROC_INST_ENDING:l.procInstBody+=b;continue;case m.PROC_INST_ENDING:if(b===">"){let Ae={name:l.procInstName,body:l.procInstBody};Kt(l,Ae),H(l,"onprocessinginstruction",Ae),l.procInstName=l.procInstBody="",l.state=m.TEXT}else l.procInstBody+="?"+b,l.state=m.PROC_INST_BODY;continue;case m.OPEN_TAG:T(E,b)?l.tagName+=b:(ll(l),b===">"?He(l):b==="/"?l.state=m.OPEN_TAG_SLASH:(A(b)||B(l,"Invalid character in tag name"),l.state=m.ATTRIB));continue;case m.OPEN_TAG_SLASH:b===">"?(He(l,!0),co(l)):(B(l,"Forward-slash in opening tag not followed by >"),l.state=m.ATTRIB);continue;case m.ATTRIB:if(A(b))continue;b===">"?He(l):b==="/"?l.state=m.OPEN_TAG_SLASH:T(w,b)?(l.attribName=b,l.attribValue="",l.state=m.ATTRIB_NAME):B(l,"Invalid attribute name");continue;case m.ATTRIB_NAME:b==="="?l.state=m.ATTRIB_VALUE:b===">"?(B(l,"Attribute without value"),l.attribValue=l.attribName,lo(l),He(l)):A(b)?l.state=m.ATTRIB_NAME_SAW_WHITE:T(E,b)?l.attribName+=b:B(l,"Invalid attribute name");continue;case m.ATTRIB_NAME_SAW_WHITE:if(b==="=")l.state=m.ATTRIB_VALUE;else{if(A(b))continue;B(l,"Attribute without value"),l.tag.attributes[l.attribName]="",l.attribValue="",H(l,"onattribute",{name:l.attribName,value:""}),l.attribName="",b===">"?He(l):T(w,b)?(l.attribName=b,l.state=m.ATTRIB_NAME):(B(l,"Invalid attribute name"),l.state=m.ATTRIB)}continue;case m.ATTRIB_VALUE:if(A(b))continue;S(b)?(l.q=b,l.state=m.ATTRIB_VALUE_QUOTED):(l.opt.unquotedAttributeValues||qe(l,"Unquoted attribute value"),l.state=m.ATTRIB_VALUE_UNQUOTED,l.attribValue=b);continue;case m.ATTRIB_VALUE_QUOTED:if(b!==l.q){b==="&"?l.state=m.ATTRIB_VALUE_ENTITY_Q:l.attribValue+=b;continue}lo(l),l.q="",l.state=m.ATTRIB_VALUE_CLOSED;continue;case m.ATTRIB_VALUE_CLOSED:A(b)?l.state=m.ATTRIB:b===">"?He(l):b==="/"?l.state=m.OPEN_TAG_SLASH:T(w,b)?(B(l,"No whitespace between attributes"),l.attribName=b,l.attribValue="",l.state=m.ATTRIB_NAME):B(l,"Invalid attribute name");continue;case m.ATTRIB_VALUE_UNQUOTED:if(!I(b)){b==="&"?l.state=m.ATTRIB_VALUE_ENTITY_U:l.attribValue+=b;continue}lo(l),b===">"?He(l):l.state=m.ATTRIB;continue;case m.CLOSE_TAG:if(l.tagName)b===">"?co(l):T(E,b)?l.tagName+=b:l.script?(l.script+="</"+l.tagName+b,l.tagName="",l.state=m.SCRIPT):(A(b)||B(l,"Invalid tagname in closing tag"),l.state=m.CLOSE_TAG_SAW_WHITE);else{if(A(b))continue;R(w,b)?l.script?(l.script+="</"+b,l.state=m.SCRIPT):B(l,"Invalid tagname in closing tag."):l.tagName=b}continue;case m.CLOSE_TAG_SAW_WHITE:if(A(b))continue;b===">"?co(l):B(l,"Invalid characters in closing tag");continue;case m.TEXT_ENTITY:case m.ATTRIB_VALUE_ENTITY_Q:case m.ATTRIB_VALUE_ENTITY_U:var V,oe;switch(l.state){case m.TEXT_ENTITY:V=m.TEXT,oe="textNode";break;case m.ATTRIB_VALUE_ENTITY_Q:V=m.ATTRIB_VALUE_QUOTED,oe="attribValue";break;case m.ATTRIB_VALUE_ENTITY_U:V=m.ATTRIB_VALUE_UNQUOTED,oe="attribValue";break}if(b===";"){var ie=cl(l);l.opt.unparsedEntities&&!Object.values(e.XML_ENTITIES).includes(ie)?((l.entityCount+=1)>l.opt.maxEntityCount&&qe(l,"Parsed entity count exceeds max entity count"),(l.entityDepth+=1)>l.opt.maxEntityDepth&&qe(l,"Parsed entity depth exceeds max entity depth"),l.entity="",l.state=V,l.write(ie),l.entityDepth-=1):(l[oe]+=ie,l.entity="",l.state=V)}else T(l.entity.length?F:k,b)?l.entity+=b:(B(l,"Invalid character in entity name"),l[oe]+="&"+l.entity+b,l.entity="",l.state=V);continue;default:throw new Error(l,"Unknown state: "+l.state)}return l.position>=l.bufferCheckPosition&&o(l),l}String.fromCodePoint||(function(){var p=String.fromCharCode,l=Math.floor,y=function(){var b=16384,L=[],q,V,oe=-1,ie=arguments.length;if(!ie)return"";for(var Ae="";++oe<ie;){var K=Number(arguments[oe]);if(!isFinite(K)||K<0||K>1114111||l(K)!==K)throw RangeError("Invalid code point: "+K);K<=65535?L.push(K):(K-=65536,q=(K>>10)+55296,V=K%1024+56320,L.push(q,V)),(oe+1===ie||L.length>b)&&(Ae+=p.apply(null,L),L.length=0)}return Ae};Object.defineProperty?Object.defineProperty(String,"fromCodePoint",{value:y,configurable:!0,writable:!0}):String.fromCodePoint=y})()})(typeof er>"u"?er.sax={}:er)});var Np={};yl(Np,{default:()=>no});module.exports=wl(Np);var so=require("obsidian"),Qi=require("path");var G=require("obsidian"),oo=require("path");var Y=require("fs"),Q=Yt(require("path"),1),nn={fs:{readText:e=>(0,Y.readFileSync)(e,"utf-8"),readHead(e,t){let r=(0,Y.openSync)(e,"r");try{let o=new Uint8Array(t),i=(0,Y.readSync)(r,o,0,t,0);return o.subarray(0,i)}finally{(0,Y.closeSync)(r)}},exists:e=>(0,Y.existsSync)(e),stat(e){try{let t=(0,Y.statSync)(e);return{size:t.size,mtimeMs:t.mtimeMs}}catch{return}},readDir(e){return(0,Y.readdirSync)(e,{withFileTypes:!0}).map(t=>({name:t.name,isDirectory:t.isDirectory()}))},realPath:e=>(0,Y.realpathSync)(e)},path:{sep:Q.sep,caseSensitive:process.platform!=="win32",resolve:Q.resolve,join:Q.join,dirname:Q.dirname,relative:Q.relative,isAbsolute:Q.isAbsolute,normalize:Q.normalize,extname:Q.extname}};function an(e){return{platform:e,state:new Map}}function xe(e){let t={};return()=>{let r=U().state,o=r.get(t);return o===void 0&&(o=e(),r.set(t,o)),o}}var nt,fo;function ln(e){fo=e}function xl(e,t){let r=nt;nt=e;try{return t()}finally{nt=r}}function Ve(e){let t=nt??fo;if(!t||sn.has(e))return e;let r=((...o)=>nt===t?e(...o):xl(t,()=>e(...o)));return sn.add(r),r}var sn=new WeakSet;function Qt(e,t=[]){let r=e;for(let o of Object.keys(r)){let i=r[o];typeof i=="function"&&!t.includes(i)&&(r[o]=Ve(i))}return e}function U(){let e=nt??fo;if(!e)throw new Error("no platform: call this through an engine (createEngine), or import the Node entry point");return e}var P=(...e)=>U().platform.path.resolve(...e),Zt=(...e)=>U().platform.path.join(...e),ee=e=>U().platform.path.dirname(e),Oe=(e,t)=>U().platform.path.relative(e,t),ne=e=>U().platform.path.isAbsolute(e),st=e=>U().platform.path.normalize(e),cn=e=>U().platform.path.extname(e),dn=()=>U().platform.path.sep,Jt=()=>U().platform.path.caseSensitive;var pn=e=>U().platform.fs.readText(e),un=(e,t)=>U().platform.fs.readHead(e,t),Ee=e=>U().platform.fs.exists(e),at=e=>U().platform.fs.stat(e),fn=e=>U().platform.fs.readDir(e),hn=e=>{let t=U().platform.fs;return t.realPath?t.realPath(e):e};var mn=Yt(tr(),1);var At={topic:"topic/topic",title:"topic/title",shortdesc:"topic/shortdesc",prolog:"topic/prolog",body:"topic/body",section:"topic/section",example:"topic/example",p:"topic/p",note:"topic/note",ul:"topic/ul",ol:"topic/ol",li:"topic/li",sl:"topic/sl",sli:"topic/sli",dl:"topic/dl",dlentry:"topic/dlentry",dt:"topic/dt",dd:"topic/dd",table:"topic/table",tgroup:"topic/tgroup",colspec:"topic/colspec",thead:"topic/thead",tbody:"topic/tbody",row:"topic/row",entry:"topic/entry",simpletable:"topic/simpletable",sthead:"topic/sthead",strow:"topic/strow",stentry:"topic/stentry",image:"topic/image",fig:"topic/fig",codeblock:"topic/codeblock",pre:"topic/pre",xref:"topic/xref",link:"topic/link",linktext:"topic/linktext","related-links":"topic/related-links",b:"topic/b",i:"topic/i",u:"topic/u",tt:"topic/tt",sup:"topic/sup",sub:"topic/sub",q:"topic/q",lq:"topic/lq",keyword:"topic/keyword",term:"topic/term",uicontrol:"topic/uicontrol",wintitle:"topic/wintitle",menucascade:"topic/menucascade",filepath:"topic/filepath",userinput:"topic/userinput",systemoutput:"topic/systemoutput",apiname:"topic/apiname",option:"topic/option",parmname:"topic/parmname",cmdname:"topic/cmdname",varname:"topic/varname",msgnum:"topic/msgnum",ph:"topic/ph","draft-comment":"topic/draft-comment","required-cleanup":"topic/required-cleanup",data:"topic/data","data-about":"topic/data-about",foreign:"topic/foreign",state:"topic/state",codeph:"topic/codeph",coderef:"topic/coderef",synph:"topic/synph",kwd:"topic/kwd",var:"topic/var",oper:"topic/oper",sep:"topic/sep",delim:"topic/delim",fragment:"topic/fragment",fragref:"topic/fragref",synblk:"topic/synblk",synnote:"topic/synnote",synnoteref:"topic/synnoteref",syntaxdiagram:"topic/syntaxdiagram",screen:"topic/screen",msgph:"topic/msgph",msgblock:"topic/msgblock",lines:"topic/lines",fn:"topic/fn",cite:"topic/cite",boolean:"topic/boolean",tm:"topic/tm",indexterm:"topic/indexterm",indextermref:"topic/indextermref","index-see":"topic/index-see","index-see-also":"topic/index-see-also","index-sort-as":"topic/index-sort-as","index-base":"topic/index-base",div:"topic/div",sectiondiv:"topic/sectiondiv",bodydiv:"topic/bodydiv",desc:"topic/desc",alt:"topic/alt",parml:"topic/parml",plentry:"topic/plentry",pt:"topic/pt",pd:"topic/pd","abbreviated-form":"topic/abbreviated-form",glossterm:"topic/glossterm",glossdef:"topic/glossdef",glossentry:"topic/glossentry",glossref:"topic/glossref",glossgroup:"topic/glossgroup",hazardstatement:"topic/hazardstatement",typeofhazard:"topic/typeofhazard",hazardsymbol:"topic/hazardsymbol",howtoavoid:"topic/howtoavoid",consequence:"topic/consequence",object:"topic/object",param:"topic/param",anchor:"topic/anchor",anchorid:"topic/anchorid",anchorkey:"topic/anchorkey",anchorref:"topic/anchorref",task:"topic/topic",taskbody:"topic/body",prereq:"topic/section",context:"topic/section",steps:"topic/ol","steps-unordered":"topic/ul","steps-informal":"topic/section",step:"topic/li",stepsection:"topic/li",cmd:"topic/ph",info:"topic/itemgroup",substeps:"topic/ol",substep:"topic/li",tutorialinfo:"topic/itemgroup",stepxmp:"topic/itemgroup",stepresult:"topic/itemgroup",steptroubleshooting:"topic/itemgroup",choices:"topic/ul",choice:"topic/li",choicetable:"topic/simpletable",chhead:"topic/sthead",chrow:"topic/strow",choptionhd:"topic/stentry",chdeschd:"topic/stentry",choption:"topic/stentry",chdesc:"topic/stentry",result:"topic/section",tasktroubleshooting:"topic/section",postreq:"topic/section",concept:"topic/topic",conbody:"topic/body",conbodydiv:"topic/bodydiv",reference:"topic/topic",refbody:"topic/body",refbodydiv:"topic/bodydiv",refsyn:"topic/section",properties:"topic/simpletable",prophead:"topic/sthead",property:"topic/strow",proptypehd:"topic/stentry",propvaluehd:"topic/stentry",propdeschd:"topic/stentry",proptype:"topic/stentry",propvalue:"topic/stentry",propdesc:"topic/stentry","line-through":"topic/line-through",overline:"topic/overline","equation-inline":"topic/ph","equation-block":"topic/div","equation-number":"topic/ph","equation-figure":"topic/fig",troubleshooting:"topic/topic",troublebody:"topic/body",troubleSolution:"topic/bodydiv",cause:"topic/section",condition:"topic/section",remedy:"topic/section",responsibleParty:"topic/p",glossBody:"topic/body",glossAbbreviation:"topic/title",glossAcronym:"topic/title",glossShortForm:"topic/title",glossSynonym:"topic/title",glossPartOfSpeech:"topic/data",glossProperty:"topic/data",glossStatus:"topic/data",glossAlt:"topic/section",glossAlternateFor:"topic/xref",glossScopeNote:"topic/note",glossSurfaceForm:"topic/p",glossSymbol:"topic/image",glossUsage:"topic/note",prelreqs:"topic/section",closereqs:"topic/section",reqconds:"topic/ul",noconds:"topic/li",reqcond:"topic/li",reqcontp:"topic/li",reqpers:"topic/ul",personnel:"topic/li",perscat:"topic/li",perskill:"topic/li",esttime:"topic/li",supequip:"topic/p",nosupeq:"topic/data",supeqli:"topic/ul",supequi:"topic/li",supplies:"topic/p",nosupply:"topic/data",supplyli:"topic/ul",supply:"topic/li",spares:"topic/p",nospares:"topic/data",sparesli:"topic/ul",spare:"topic/li",safety:"topic/ol",nosafety:"topic/li",safecond:"topic/li",exportanchors:"topic/keywords",dvrResourcePrefix:"topic/data",dvrResourceSuffix:"topic/data",dvrKeyscopePrefix:"topic/data",dvrKeyscopeSuffix:"topic/data",messagepanel:"topic/ul",imagemap:"topic/imagemap",area:"topic/area",shape:"topic/shape",coords:"topic/coords","sort-as":"topic/data",markupname:"topic/keyword",mathml:"topic/foreign",mathmlref:"topic/xref",groupchoice:"topic/figgroup",groupcomp:"topic/figgroup",groupseq:"topic/figgroup",repsep:"topic/ph","change-historylist":"topic/metadata","change-item":"topic/data","change-person":"topic/data","change-organization":"topic/data","change-revisionid":"topic/data","change-request-reference":"topic/data","change-request-system":"topic/data","change-request-id":"topic/data","change-started":"topic/data","change-completed":"topic/data","change-summary":"topic/data","svg-container":"topic/foreign",svgref:"topic/xref",shortcut:"topic/keyword",numcharref:"topic/keyword",parameterentity:"topic/keyword",textentity:"topic/keyword",xmlatt:"topic/keyword",xmlelement:"topic/keyword",xmlnsname:"topic/keyword",xmlpi:"topic/keyword",approved:"topic/data",bookchangehistory:"topic/data",bookevent:"topic/data",bookeventtype:"topic/data",bookid:"topic/data",booklibrary:"topic/ph",booknumber:"topic/data",bookowner:"topic/data",bookpartno:"topic/data",bookrestriction:"topic/data",bookrights:"topic/data",booktitle:"topic/title",booktitlealt:"topic/ph",completed:"topic/ph",copyrfirst:"topic/data",copyrlast:"topic/data",day:"topic/ph",edited:"topic/data",edition:"topic/data",isbn:"topic/data",mainbooktitle:"topic/ph",maintainer:"topic/data",month:"topic/ph",organization:"topic/data",person:"topic/data",printlocation:"topic/data",published:"topic/data",publisherinformation:"topic/publisher",publishtype:"topic/data",reviewed:"topic/data",revisionid:"topic/ph",started:"topic/ph",summary:"topic/ph",tested:"topic/data",volume:"topic/data",year:"topic/ph"};var Tt={map:"map/map",bookmap:"map/map",title:"map/map-title",topicmeta:"map/topicmeta",navtitle:"map/navtitle",linktext:"map/linktext",shortdesc:"map/shortdesc",keywords:"map/keywords",keyword:"map/keyword",booktitle:"map/map-title",mainbooktitle:"map/map-title",booktitlealt:"map/map-title",subtitle:"map/map-title",bookmeta:"map/topicmeta",topicref:"map/topicref",topichead:"map/topichead",topicgroup:"map/topicgroup",keydef:"map/keydef",chapter:"map/topicref",appendix:"map/topicref",part:"map/topicref",preface:"map/topicref",notices:"map/topicref",draftintro:"map/topicref",glossaryref:"map/topicref",dedication:"map/topicref",colophon:"map/topicref",bookabstract:"map/topicref",amendments:"map/topicref",frontmatter:"map/bookmap-structural",backmatter:"map/bookmap-structural",booklists:"map/bookmap-structural",toc:"map/bookmap-structural",figurelist:"map/bookmap-structural",tablelist:"map/bookmap-structural",indexlist:"map/bookmap-structural",glossarylist:"map/bookmap-structural",abbrevlist:"map/bookmap-structural",bibliolist:"map/bookmap-structural",trademarklist:"map/bookmap-structural",reltable:"map/reltable",relheader:"map/relheader",relrow:"map/relrow",relcell:"map/relcell",relcolspec:"map/relcolspec",anchor:"map/anchor",navref:"map/navref",mapref:"map/mapref",ditavalref:"map/topicref",ditavalmeta:"map/topicmeta",anchorref:"map/topicref",topicset:"map/topicref",topicsetref:"map/topicref",glossref:"map/topicref",appendices:"map/topicref",booklist:"map/topicref"};var El="AElig=C6,AMP=26,Aacute=C1,Abreve=102,Acirc=C2,Acy=410,Afr=1D504,Agrave=C0,Alpha=391,Amacr=100,And=2A53,Aogon=104,Aopf=1D538,ApplyFunction=2061,Aring=C5,Ascr=1D49C,Assign=2254,Atilde=C3,Auml=C4,Backslash=2216,Barv=2AE7,Barwed=2306,Bcy=411,Because=2235,Bernoullis=212C,Beta=392,Bfr=1D505,Bopf=1D539,Breve=2D8,Bscr=212C,Bumpeq=224E,CHcy=427,COPY=A9,Cacute=106,Cap=22D2,CapitalDifferentialD=2145,Cayleys=212D,Ccaron=10C,Ccedil=C7,Ccirc=108,Cconint=2230,Cdot=10A,Cedilla=B8,CenterDot=B7,Cfr=212D,Chi=3A7,CircleDot=2299,CircleMinus=2296,CirclePlus=2295,CircleTimes=2297,ClockwiseContourIntegral=2232,CloseCurlyDoubleQuote=201D,CloseCurlyQuote=2019,Colon=2237,Colone=2A74,Congruent=2261,Conint=222F,ContourIntegral=222E,Copf=2102,Coproduct=2210,CounterClockwiseContourIntegral=2233,Cross=2A2F,Cscr=1D49E,Cup=22D3,CupCap=224D,DD=2145,DDotrahd=2911,DJcy=402,DScy=405,DZcy=40F,Dagger=2021,Darr=21A1,Dashv=2AE4,Dcaron=10E,Dcy=414,Del=2207,Delta=394,Dfr=1D507,DiacriticalAcute=B4,DiacriticalDot=2D9,DiacriticalDoubleAcute=2DD,DiacriticalGrave=60,DiacriticalTilde=2DC,Diamond=22C4,DifferentialD=2146,Dopf=1D53B,Dot=A8,DotDot=20DC,DotEqual=2250,DoubleContourIntegral=222F,DoubleDot=A8,DoubleDownArrow=21D3,DoubleLeftArrow=21D0,DoubleLeftRightArrow=21D4,DoubleLeftTee=2AE4,DoubleLongLeftArrow=27F8,DoubleLongLeftRightArrow=27FA,DoubleLongRightArrow=27F9,DoubleRightArrow=21D2,DoubleRightTee=22A8,DoubleUpArrow=21D1,DoubleUpDownArrow=21D5,DoubleVerticalBar=2225,DownArrow=2193,DownArrowBar=2913,DownArrowUpArrow=21F5,DownBreve=311,DownLeftRightVector=2950,DownLeftTeeVector=295E,DownLeftVector=21BD,DownLeftVectorBar=2956,DownRightTeeVector=295F,DownRightVector=21C1,DownRightVectorBar=2957,DownTee=22A4,DownTeeArrow=21A7,Downarrow=21D3,Dscr=1D49F,Dstrok=110,ENG=14A,ETH=D0,Eacute=C9,Ecaron=11A,Ecirc=CA,Ecy=42D,Edot=116,Efr=1D508,Egrave=C8,Element=2208,Emacr=112,EmptySmallSquare=25FB,EmptyVerySmallSquare=25AB,Eogon=118,Eopf=1D53C,Epsilon=395,Equal=2A75,EqualTilde=2242,Equilibrium=21CC,Escr=2130,Esim=2A73,Eta=397,Euml=CB,Exists=2203,ExponentialE=2147,Fcy=424,Ffr=1D509,FilledSmallSquare=25FC,FilledVerySmallSquare=25AA,Fopf=1D53D,ForAll=2200,Fouriertrf=2131,Fscr=2131,GJcy=403,GT=3E,Gamma=393,Gammad=3DC,Gbreve=11E,Gcedil=122,Gcirc=11C,Gcy=413,Gdot=120,Gfr=1D50A,Gg=22D9,Gopf=1D53E,GreaterEqual=2265,GreaterEqualLess=22DB,GreaterFullEqual=2267,GreaterGreater=2AA2,GreaterLess=2277,GreaterSlantEqual=2A7E,GreaterTilde=2273,Gscr=1D4A2,Gt=226B,HARDcy=42A,Hacek=2C7,Hat=5E,Hcirc=124,Hfr=210C,HilbertSpace=210B,Hopf=210D,HorizontalLine=2500,Hscr=210B,Hstrok=126,HumpDownHump=224E,HumpEqual=224F,IEcy=415,IJlig=132,IOcy=401,Iacute=CD,Icirc=CE,Icy=418,Idot=130,Ifr=2111,Igrave=CC,Im=2111,Imacr=12A,ImaginaryI=2148,Implies=21D2,Int=222C,Integral=222B,Intersection=22C2,InvisibleComma=2063,InvisibleTimes=2062,Iogon=12E,Iopf=1D540,Iota=399,Iscr=2110,Itilde=128,Iukcy=406,Iuml=CF,Jcirc=134,Jcy=419,Jfr=1D50D,Jopf=1D541,Jscr=1D4A5,Jsercy=408,Jukcy=404,KHcy=425,KJcy=40C,Kappa=39A,Kcedil=136,Kcy=41A,Kfr=1D50E,Kopf=1D542,Kscr=1D4A6,LJcy=409,LT=3C,Lacute=139,Lambda=39B,Lang=27EA,Laplacetrf=2112,Larr=219E,Lcaron=13D,Lcedil=13B,Lcy=41B,LeftAngleBracket=27E8,LeftArrow=2190,LeftArrowBar=21E4,LeftArrowRightArrow=21C6,LeftCeiling=2308,LeftDoubleBracket=27E6,LeftDownTeeVector=2961,LeftDownVector=21C3,LeftDownVectorBar=2959,LeftFloor=230A,LeftRightArrow=2194,LeftRightVector=294E,LeftTee=22A3,LeftTeeArrow=21A4,LeftTeeVector=295A,LeftTriangle=22B2,LeftTriangleBar=29CF,LeftTriangleEqual=22B4,LeftUpDownVector=2951,LeftUpTeeVector=2960,LeftUpVector=21BF,LeftUpVectorBar=2958,LeftVector=21BC,LeftVectorBar=2952,Leftarrow=21D0,Leftrightarrow=21D4,LessEqualGreater=22DA,LessFullEqual=2266,LessGreater=2276,LessLess=2AA1,LessSlantEqual=2A7D,LessTilde=2272,Lfr=1D50F,Ll=22D8,Lleftarrow=21DA,Lmidot=13F,LongLeftArrow=27F5,LongLeftRightArrow=27F7,LongRightArrow=27F6,Longleftarrow=27F8,Longleftrightarrow=27FA,Longrightarrow=27F9,Lopf=1D543,LowerLeftArrow=2199,LowerRightArrow=2198,Lscr=2112,Lsh=21B0,Lstrok=141,Lt=226A,Map=2905,Mcy=41C,MediumSpace=205F,Mellintrf=2133,Mfr=1D510,MinusPlus=2213,Mopf=1D544,Mscr=2133,Mu=39C,NJcy=40A,Nacute=143,Ncaron=147,Ncedil=145,Ncy=41D,NegativeMediumSpace=200B,NegativeThickSpace=200B,NegativeThinSpace=200B,NegativeVeryThinSpace=200B,NestedGreaterGreater=226B,NestedLessLess=226A,NewLine=A,Nfr=1D511,NoBreak=2060,NonBreakingSpace=A0,Nopf=2115,Not=2AEC,NotCongruent=2262,NotCupCap=226D,NotDoubleVerticalBar=2226,NotElement=2209,NotEqual=2260,NotEqualTilde=2242+338,NotExists=2204,NotGreater=226F,NotGreaterEqual=2271,NotGreaterFullEqual=2267+338,NotGreaterGreater=226B+338,NotGreaterLess=2279,NotGreaterSlantEqual=2A7E+338,NotGreaterTilde=2275,NotHumpDownHump=224E+338,NotHumpEqual=224F+338,NotLeftTriangle=22EA,NotLeftTriangleBar=29CF+338,NotLeftTriangleEqual=22EC,NotLess=226E,NotLessEqual=2270,NotLessGreater=2278,NotLessLess=226A+338,NotLessSlantEqual=2A7D+338,NotLessTilde=2274,NotNestedGreaterGreater=2AA2+338,NotNestedLessLess=2AA1+338,NotPrecedes=2280,NotPrecedesEqual=2AAF+338,NotPrecedesSlantEqual=22E0,NotReverseElement=220C,NotRightTriangle=22EB,NotRightTriangleBar=29D0+338,NotRightTriangleEqual=22ED,NotSquareSubset=228F+338,NotSquareSubsetEqual=22E2,NotSquareSuperset=2290+338,NotSquareSupersetEqual=22E3,NotSubset=2282+20D2,NotSubsetEqual=2288,NotSucceeds=2281,NotSucceedsEqual=2AB0+338,NotSucceedsSlantEqual=22E1,NotSucceedsTilde=227F+338,NotSuperset=2283+20D2,NotSupersetEqual=2289,NotTilde=2241,NotTildeEqual=2244,NotTildeFullEqual=2247,NotTildeTilde=2249,NotVerticalBar=2224,Nscr=1D4A9,Ntilde=D1,Nu=39D,OElig=152,Oacute=D3,Ocirc=D4,Ocy=41E,Odblac=150,Ofr=1D512,Ograve=D2,Omacr=14C,Omega=3A9,Omicron=39F,Oopf=1D546,OpenCurlyDoubleQuote=201C,OpenCurlyQuote=2018,Or=2A54,Oscr=1D4AA,Oslash=D8,Otilde=D5,Otimes=2A37,Ouml=D6,OverBar=203E,OverBrace=23DE,OverBracket=23B4,OverParenthesis=23DC,PartialD=2202,Pcy=41F,Pfr=1D513,Phi=3A6,Pi=3A0,PlusMinus=B1,Poincareplane=210C,Popf=2119,Pr=2ABB,Precedes=227A,PrecedesEqual=2AAF,PrecedesSlantEqual=227C,PrecedesTilde=227E,Prime=2033,Product=220F,Proportion=2237,Proportional=221D,Pscr=1D4AB,Psi=3A8,QUOT=22,Qfr=1D514,Qopf=211A,Qscr=1D4AC,RBarr=2910,REG=AE,Racute=154,Rang=27EB,Rarr=21A0,Rarrtl=2916,Rcaron=158,Rcedil=156,Rcy=420,Re=211C,ReverseElement=220B,ReverseEquilibrium=21CB,ReverseUpEquilibrium=296F,Rfr=211C,Rho=3A1,RightAngleBracket=27E9,RightArrow=2192,RightArrowBar=21E5,RightArrowLeftArrow=21C4,RightCeiling=2309,RightDoubleBracket=27E7,RightDownTeeVector=295D,RightDownVector=21C2,RightDownVectorBar=2955,RightFloor=230B,RightTee=22A2,RightTeeArrow=21A6,RightTeeVector=295B,RightTriangle=22B3,RightTriangleBar=29D0,RightTriangleEqual=22B5,RightUpDownVector=294F,RightUpTeeVector=295C,RightUpVector=21BE,RightUpVectorBar=2954,RightVector=21C0,RightVectorBar=2953,Rightarrow=21D2,Ropf=211D,RoundImplies=2970,Rrightarrow=21DB,Rscr=211B,Rsh=21B1,RuleDelayed=29F4,SHCHcy=429,SHcy=428,SOFTcy=42C,Sacute=15A,Sc=2ABC,Scaron=160,Scedil=15E,Scirc=15C,Scy=421,Sfr=1D516,ShortDownArrow=2193,ShortLeftArrow=2190,ShortRightArrow=2192,ShortUpArrow=2191,Sigma=3A3,SmallCircle=2218,Sopf=1D54A,Sqrt=221A,Square=25A1,SquareIntersection=2293,SquareSubset=228F,SquareSubsetEqual=2291,SquareSuperset=2290,SquareSupersetEqual=2292,SquareUnion=2294,Sscr=1D4AE,Star=22C6,Sub=22D0,Subset=22D0,SubsetEqual=2286,Succeeds=227B,SucceedsEqual=2AB0,SucceedsSlantEqual=227D,SucceedsTilde=227F,SuchThat=220B,Sum=2211,Sup=22D1,Superset=2283,SupersetEqual=2287,Supset=22D1,THORN=DE,TRADE=2122,TSHcy=40B,TScy=426,Tab=9,Tau=3A4,Tcaron=164,Tcedil=162,Tcy=422,Tfr=1D517,Therefore=2234,Theta=398,ThickSpace=205F+200A,ThinSpace=2009,Tilde=223C,TildeEqual=2243,TildeFullEqual=2245,TildeTilde=2248,Topf=1D54B,TripleDot=20DB,Tscr=1D4AF,Tstrok=166,Uacute=DA,Uarr=219F,Uarrocir=2949,Ubrcy=40E,Ubreve=16C,Ucirc=DB,Ucy=423,Udblac=170,Ufr=1D518,Ugrave=D9,Umacr=16A,UnderBar=5F,UnderBrace=23DF,UnderBracket=23B5,UnderParenthesis=23DD,Union=22C3,UnionPlus=228E,Uogon=172,Uopf=1D54C,UpArrow=2191,UpArrowBar=2912,UpArrowDownArrow=21C5,UpDownArrow=2195,UpEquilibrium=296E,UpTee=22A5,UpTeeArrow=21A5,Uparrow=21D1,Updownarrow=21D5,UpperLeftArrow=2196,UpperRightArrow=2197,Upsi=3D2,Upsilon=3A5,Uring=16E,Uscr=1D4B0,Utilde=168,Uuml=DC,VDash=22AB,Vbar=2AEB,Vcy=412,Vdash=22A9,Vdashl=2AE6,Vee=22C1,Verbar=2016,Vert=2016,VerticalBar=2223,VerticalLine=7C,VerticalSeparator=2758,VerticalTilde=2240,VeryThinSpace=200A,Vfr=1D519,Vopf=1D54D,Vscr=1D4B1,Vvdash=22AA,Wcirc=174,Wedge=22C0,Wfr=1D51A,Wopf=1D54E,Wscr=1D4B2,Xfr=1D51B,Xi=39E,Xopf=1D54F,Xscr=1D4B3,YAcy=42F,YIcy=407,YUcy=42E,Yacute=DD,Ycirc=176,Ycy=42B,Yfr=1D51C,Yopf=1D550,Yscr=1D4B4,Yuml=178,ZHcy=416,Zacute=179,Zcaron=17D,Zcy=417,Zdot=17B,ZeroWidthSpace=200B,Zeta=396,Zfr=2128,Zopf=2124,Zscr=1D4B5,aacute=E1,abreve=103,ac=223E,acE=223E+333,acd=223F,acirc=E2,acute=B4,acy=430,aelig=E6,af=2061,afr=1D51E,agrave=E0,alefsym=2135,aleph=2135,alpha=3B1,amacr=101,amalg=2A3F,and=2227,andand=2A55,andd=2A5C,andslope=2A58,andv=2A5A,ang=2220,ange=29A4,angle=2220,angmsd=2221,angmsdaa=29A8,angmsdab=29A9,angmsdac=29AA,angmsdad=29AB,angmsdae=29AC,angmsdaf=29AD,angmsdag=29AE,angmsdah=29AF,angrt=221F,angrtvb=22BE,angrtvbd=299D,angsph=2222,angst=C5,angzarr=237C,aogon=105,aopf=1D552,ap=2248,apE=2A70,apacir=2A6F,ape=224A,apid=224B,approx=2248,approxeq=224A,aring=E5,ascr=1D4B6,ast=2A,asymp=2248,asympeq=224D,atilde=E3,auml=E4,awconint=2233,awint=2A11,bNot=2AED,backcong=224C,backepsilon=3F6,backprime=2035,backsim=223D,backsimeq=22CD,barvee=22BD,barwed=2305,barwedge=2305,bbrk=23B5,bbrktbrk=23B6,bcong=224C,bcy=431,bdquo=201E,becaus=2235,because=2235,bemptyv=29B0,bepsi=3F6,bernou=212C,beta=3B2,beth=2136,between=226C,bfr=1D51F,bigcap=22C2,bigcirc=25EF,bigcup=22C3,bigodot=2A00,bigoplus=2A01,bigotimes=2A02,bigsqcup=2A06,bigstar=2605,bigtriangledown=25BD,bigtriangleup=25B3,biguplus=2A04,bigvee=22C1,bigwedge=22C0,bkarow=290D,blacklozenge=29EB,blacksquare=25AA,blacktriangle=25B4,blacktriangledown=25BE,blacktriangleleft=25C2,blacktriangleright=25B8,blank=2423,blk12=2592,blk14=2591,blk34=2593,block=2588,bne=3D+20E5,bnequiv=2261+20E5,bnot=2310,bopf=1D553,bot=22A5,bottom=22A5,bowtie=22C8,boxDL=2557,boxDR=2554,boxDl=2556,boxDr=2553,boxH=2550,boxHD=2566,boxHU=2569,boxHd=2564,boxHu=2567,boxUL=255D,boxUR=255A,boxUl=255C,boxUr=2559,boxV=2551,boxVH=256C,boxVL=2563,boxVR=2560,boxVh=256B,boxVl=2562,boxVr=255F,boxbox=29C9,boxdL=2555,boxdR=2552,boxdl=2510,boxdr=250C,boxh=2500,boxhD=2565,boxhU=2568,boxhd=252C,boxhu=2534,boxminus=229F,boxplus=229E,boxtimes=22A0,boxuL=255B,boxuR=2558,boxul=2518,boxur=2514,boxv=2502,boxvH=256A,boxvL=2561,boxvR=255E,boxvh=253C,boxvl=2524,boxvr=251C,bprime=2035,breve=2D8,brvbar=A6,bscr=1D4B7,bsemi=204F,bsim=223D,bsime=22CD,bsol=5C,bsolb=29C5,bsolhsub=27C8,bull=2022,bullet=2022,bump=224E,bumpE=2AAE,bumpe=224F,bumpeq=224F,cacute=107,cap=2229,capand=2A44,capbrcup=2A49,capcap=2A4B,capcup=2A47,capdot=2A40,caps=2229+FE00,caret=2041,caron=2C7,ccaps=2A4D,ccaron=10D,ccedil=E7,ccirc=109,ccups=2A4C,ccupssm=2A50,cdot=10B,cedil=B8,cemptyv=29B2,cent=A2,centerdot=B7,cfr=1D520,chcy=447,check=2713,checkmark=2713,chi=3C7,cir=25CB,cirE=29C3,circ=2C6,circeq=2257,circlearrowleft=21BA,circlearrowright=21BB,circledR=AE,circledS=24C8,circledast=229B,circledcirc=229A,circleddash=229D,cire=2257,cirfnint=2A10,cirmid=2AEF,cirscir=29C2,clubs=2663,clubsuit=2663,colon=3A,colone=2254,coloneq=2254,comma=2C,commat=40,comp=2201,compfn=2218,complement=2201,complexes=2102,cong=2245,congdot=2A6D,conint=222E,copf=1D554,coprod=2210,copy=A9,copysr=2117,crarr=21B5,cross=2717,cscr=1D4B8,csub=2ACF,csube=2AD1,csup=2AD0,csupe=2AD2,ctdot=22EF,cudarrl=2938,cudarrr=2935,cuepr=22DE,cuesc=22DF,cularr=21B6,cularrp=293D,cup=222A,cupbrcap=2A48,cupcap=2A46,cupcup=2A4A,cupdot=228D,cupor=2A45,cups=222A+FE00,curarr=21B7,curarrm=293C,curlyeqprec=22DE,curlyeqsucc=22DF,curlyvee=22CE,curlywedge=22CF,curren=A4,curvearrowleft=21B6,curvearrowright=21B7,cuvee=22CE,cuwed=22CF,cwconint=2232,cwint=2231,cylcty=232D,dArr=21D3,dHar=2965,dagger=2020,daleth=2138,darr=2193,dash=2010,dashv=22A3,dbkarow=290F,dblac=2DD,dcaron=10F,dcy=434,dd=2146,ddagger=2021,ddarr=21CA,ddotseq=2A77,deg=B0,delta=3B4,demptyv=29B1,dfisht=297F,dfr=1D521,dharl=21C3,dharr=21C2,diam=22C4,diamond=22C4,diamondsuit=2666,diams=2666,die=A8,digamma=3DD,disin=22F2,div=F7,divide=F7,divideontimes=22C7,divonx=22C7,djcy=452,dlcorn=231E,dlcrop=230D,dollar=24,dopf=1D555,dot=2D9,doteq=2250,doteqdot=2251,dotminus=2238,dotplus=2214,dotsquare=22A1,doublebarwedge=2306,downarrow=2193,downdownarrows=21CA,downharpoonleft=21C3,downharpoonright=21C2,drbkarow=2910,drcorn=231F,drcrop=230C,dscr=1D4B9,dscy=455,dsol=29F6,dstrok=111,dtdot=22F1,dtri=25BF,dtrif=25BE,duarr=21F5,duhar=296F,dwangle=29A6,dzcy=45F,dzigrarr=27FF,eDDot=2A77,eDot=2251,eacute=E9,easter=2A6E,ecaron=11B,ecir=2256,ecirc=EA,ecolon=2255,ecy=44D,edot=117,ee=2147,efDot=2252,efr=1D522,eg=2A9A,egrave=E8,egs=2A96,egsdot=2A98,el=2A99,elinters=23E7,ell=2113,els=2A95,elsdot=2A97,emacr=113,empty=2205,emptyset=2205,emptyv=2205,emsp13=2004,emsp14=2005,emsp=2003,eng=14B,ensp=2002,eogon=119,eopf=1D556,epar=22D5,eparsl=29E3,eplus=2A71,epsi=3B5,epsilon=3B5,epsiv=3F5,eqcirc=2256,eqcolon=2255,eqsim=2242,eqslantgtr=2A96,eqslantless=2A95,equals=3D,equest=225F,equiv=2261,equivDD=2A78,eqvparsl=29E5,erDot=2253,erarr=2971,escr=212F,esdot=2250,esim=2242,eta=3B7,eth=F0,euml=EB,euro=20AC,excl=21,exist=2203,expectation=2130,exponentiale=2147,fallingdotseq=2252,fcy=444,female=2640,ffilig=FB03,fflig=FB00,ffllig=FB04,ffr=1D523,filig=FB01,fjlig=66+6A,flat=266D,fllig=FB02,fltns=25B1,fnof=192,fopf=1D557,forall=2200,fork=22D4,forkv=2AD9,fpartint=2A0D,frac12=BD,frac13=2153,frac14=BC,frac15=2155,frac16=2159,frac18=215B,frac23=2154,frac25=2156,frac34=BE,frac35=2157,frac38=215C,frac45=2158,frac56=215A,frac58=215D,frac78=215E,frasl=2044,frown=2322,fscr=1D4BB,gE=2267,gEl=2A8C,gacute=1F5,gamma=3B3,gammad=3DD,gap=2A86,gbreve=11F,gcirc=11D,gcy=433,gdot=121,ge=2265,gel=22DB,geq=2265,geqq=2267,geqslant=2A7E,ges=2A7E,gescc=2AA9,gesdot=2A80,gesdoto=2A82,gesdotol=2A84,gesl=22DB+FE00,gesles=2A94,gfr=1D524,gg=226B,ggg=22D9,gimel=2137,gjcy=453,gl=2277,glE=2A92,gla=2AA5,glj=2AA4,gnE=2269,gnap=2A8A,gnapprox=2A8A,gne=2A88,gneq=2A88,gneqq=2269,gnsim=22E7,gopf=1D558,grave=60,gscr=210A,gsim=2273,gsime=2A8E,gsiml=2A90,gtcc=2AA7,gtcir=2A7A,gtdot=22D7,gtlPar=2995,gtquest=2A7C,gtrapprox=2A86,gtrarr=2978,gtrdot=22D7,gtreqless=22DB,gtreqqless=2A8C,gtrless=2277,gtrsim=2273,gvertneqq=2269+FE00,gvnE=2269+FE00,hArr=21D4,hairsp=200A,half=BD,hamilt=210B,hardcy=44A,harr=2194,harrcir=2948,harrw=21AD,hbar=210F,hcirc=125,hearts=2665,heartsuit=2665,hellip=2026,hercon=22B9,hfr=1D525,hksearow=2925,hkswarow=2926,hoarr=21FF,homtht=223B,hookleftarrow=21A9,hookrightarrow=21AA,hopf=1D559,horbar=2015,hscr=1D4BD,hslash=210F,hstrok=127,hybull=2043,hyphen=2010,iacute=ED,ic=2063,icirc=EE,icy=438,iecy=435,iexcl=A1,iff=21D4,ifr=1D526,igrave=EC,ii=2148,iiiint=2A0C,iiint=222D,iinfin=29DC,iiota=2129,ijlig=133,imacr=12B,image=2111,imagline=2110,imagpart=2111,imath=131,imof=22B7,imped=1B5,in=2208,incare=2105,infin=221E,infintie=29DD,inodot=131,int=222B,intcal=22BA,integers=2124,intercal=22BA,intlarhk=2A17,intprod=2A3C,iocy=451,iogon=12F,iopf=1D55A,iota=3B9,iprod=2A3C,iquest=BF,iscr=1D4BE,isin=2208,isinE=22F9,isindot=22F5,isins=22F4,isinsv=22F3,isinv=2208,it=2062,itilde=129,iukcy=456,iuml=EF,jcirc=135,jcy=439,jfr=1D527,jmath=237,jopf=1D55B,jscr=1D4BF,jsercy=458,jukcy=454,kappa=3BA,kappav=3F0,kcedil=137,kcy=43A,kfr=1D528,kgreen=138,khcy=445,kjcy=45C,kopf=1D55C,kscr=1D4C0,lAarr=21DA,lArr=21D0,lAtail=291B,lBarr=290E,lE=2266,lEg=2A8B,lHar=2962,lacute=13A,laemptyv=29B4,lagran=2112,lambda=3BB,lang=27E8,langd=2991,langle=27E8,lap=2A85,laquo=AB,larr=2190,larrb=21E4,larrbfs=291F,larrfs=291D,larrhk=21A9,larrlp=21AB,larrpl=2939,larrsim=2973,larrtl=21A2,lat=2AAB,latail=2919,late=2AAD,lates=2AAD+FE00,lbarr=290C,lbbrk=2772,lbrace=7B,lbrack=5B,lbrke=298B,lbrksld=298F,lbrkslu=298D,lcaron=13E,lcedil=13C,lceil=2308,lcub=7B,lcy=43B,ldca=2936,ldquo=201C,ldquor=201E,ldrdhar=2967,ldrushar=294B,ldsh=21B2,le=2264,leftarrow=2190,leftarrowtail=21A2,leftharpoondown=21BD,leftharpoonup=21BC,leftleftarrows=21C7,leftrightarrow=2194,leftrightarrows=21C6,leftrightharpoons=21CB,leftrightsquigarrow=21AD,leftthreetimes=22CB,leg=22DA,leq=2264,leqq=2266,leqslant=2A7D,les=2A7D,lescc=2AA8,lesdot=2A7F,lesdoto=2A81,lesdotor=2A83,lesg=22DA+FE00,lesges=2A93,lessapprox=2A85,lessdot=22D6,lesseqgtr=22DA,lesseqqgtr=2A8B,lessgtr=2276,lesssim=2272,lfisht=297C,lfloor=230A,lfr=1D529,lg=2276,lgE=2A91,lhard=21BD,lharu=21BC,lharul=296A,lhblk=2584,ljcy=459,ll=226A,llarr=21C7,llcorner=231E,llhard=296B,lltri=25FA,lmidot=140,lmoust=23B0,lmoustache=23B0,lnE=2268,lnap=2A89,lnapprox=2A89,lne=2A87,lneq=2A87,lneqq=2268,lnsim=22E6,loang=27EC,loarr=21FD,lobrk=27E6,longleftarrow=27F5,longleftrightarrow=27F7,longmapsto=27FC,longrightarrow=27F6,looparrowleft=21AB,looparrowright=21AC,lopar=2985,lopf=1D55D,loplus=2A2D,lotimes=2A34,lowast=2217,lowbar=5F,loz=25CA,lozenge=25CA,lozf=29EB,lpar=28,lparlt=2993,lrarr=21C6,lrcorner=231F,lrhar=21CB,lrhard=296D,lrm=200E,lrtri=22BF,lsaquo=2039,lscr=1D4C1,lsh=21B0,lsim=2272,lsime=2A8D,lsimg=2A8F,lsqb=5B,lsquo=2018,lsquor=201A,lstrok=142,ltcc=2AA6,ltcir=2A79,ltdot=22D6,lthree=22CB,ltimes=22C9,ltlarr=2976,ltquest=2A7B,ltrPar=2996,ltri=25C3,ltrie=22B4,ltrif=25C2,lurdshar=294A,luruhar=2966,lvertneqq=2268+FE00,lvnE=2268+FE00,mDDot=223A,macr=AF,male=2642,malt=2720,maltese=2720,map=21A6,mapsto=21A6,mapstodown=21A7,mapstoleft=21A4,mapstoup=21A5,marker=25AE,mcomma=2A29,mcy=43C,mdash=2014,measuredangle=2221,mfr=1D52A,mho=2127,micro=B5,mid=2223,midast=2A,midcir=2AF0,middot=B7,minus=2212,minusb=229F,minusd=2238,minusdu=2A2A,mlcp=2ADB,mldr=2026,mnplus=2213,models=22A7,mopf=1D55E,mp=2213,mscr=1D4C2,mstpos=223E,mu=3BC,multimap=22B8,mumap=22B8,nGg=22D9+338,nGt=226B+20D2,nGtv=226B+338,nLeftarrow=21CD,nLeftrightarrow=21CE,nLl=22D8+338,nLt=226A+20D2,nLtv=226A+338,nRightarrow=21CF,nVDash=22AF,nVdash=22AE,nabla=2207,nacute=144,nang=2220+20D2,nap=2249,napE=2A70+338,napid=224B+338,napos=149,napprox=2249,natur=266E,natural=266E,naturals=2115,nbsp=A0,nbump=224E+338,nbumpe=224F+338,ncap=2A43,ncaron=148,ncedil=146,ncong=2247,ncongdot=2A6D+338,ncup=2A42,ncy=43D,ndash=2013,ne=2260,neArr=21D7,nearhk=2924,nearr=2197,nearrow=2197,nedot=2250+338,nequiv=2262,nesear=2928,nesim=2242+338,nexist=2204,nexists=2204,nfr=1D52B,ngE=2267+338,nge=2271,ngeq=2271,ngeqq=2267+338,ngeqslant=2A7E+338,nges=2A7E+338,ngsim=2275,ngt=226F,ngtr=226F,nhArr=21CE,nharr=21AE,nhpar=2AF2,ni=220B,nis=22FC,nisd=22FA,niv=220B,njcy=45A,nlArr=21CD,nlE=2266+338,nlarr=219A,nldr=2025,nle=2270,nleftarrow=219A,nleftrightarrow=21AE,nleq=2270,nleqq=2266+338,nleqslant=2A7D+338,nles=2A7D+338,nless=226E,nlsim=2274,nlt=226E,nltri=22EA,nltrie=22EC,nmid=2224,nopf=1D55F,not=AC,notin=2209,notinE=22F9+338,notindot=22F5+338,notinva=2209,notinvb=22F7,notinvc=22F6,notni=220C,notniva=220C,notnivb=22FE,notnivc=22FD,npar=2226,nparallel=2226,nparsl=2AFD+20E5,npart=2202+338,npolint=2A14,npr=2280,nprcue=22E0,npre=2AAF+338,nprec=2280,npreceq=2AAF+338,nrArr=21CF,nrarr=219B,nrarrc=2933+338,nrarrw=219D+338,nrightarrow=219B,nrtri=22EB,nrtrie=22ED,nsc=2281,nsccue=22E1,nsce=2AB0+338,nscr=1D4C3,nshortmid=2224,nshortparallel=2226,nsim=2241,nsime=2244,nsimeq=2244,nsmid=2224,nspar=2226,nsqsube=22E2,nsqsupe=22E3,nsub=2284,nsubE=2AC5+338,nsube=2288,nsubset=2282+20D2,nsubseteq=2288,nsubseteqq=2AC5+338,nsucc=2281,nsucceq=2AB0+338,nsup=2285,nsupE=2AC6+338,nsupe=2289,nsupset=2283+20D2,nsupseteq=2289,nsupseteqq=2AC6+338,ntgl=2279,ntilde=F1,ntlg=2278,ntriangleleft=22EA,ntrianglelefteq=22EC,ntriangleright=22EB,ntrianglerighteq=22ED,nu=3BD,num=23,numero=2116,numsp=2007,nvDash=22AD,nvHarr=2904,nvap=224D+20D2,nvdash=22AC,nvge=2265+20D2,nvgt=3E+20D2,nvinfin=29DE,nvlArr=2902,nvle=2264+20D2,nvlt=3C+20D2,nvltrie=22B4+20D2,nvrArr=2903,nvrtrie=22B5+20D2,nvsim=223C+20D2,nwArr=21D6,nwarhk=2923,nwarr=2196,nwarrow=2196,nwnear=2927,oS=24C8,oacute=F3,oast=229B,ocir=229A,ocirc=F4,ocy=43E,odash=229D,odblac=151,odiv=2A38,odot=2299,odsold=29BC,oelig=153,ofcir=29BF,ofr=1D52C,ogon=2DB,ograve=F2,ogt=29C1,ohbar=29B5,ohm=3A9,oint=222E,olarr=21BA,olcir=29BE,olcross=29BB,oline=203E,olt=29C0,omacr=14D,omega=3C9,omicron=3BF,omid=29B6,ominus=2296,oopf=1D560,opar=29B7,operp=29B9,oplus=2295,or=2228,orarr=21BB,ord=2A5D,order=2134,orderof=2134,ordf=AA,ordm=BA,origof=22B6,oror=2A56,orslope=2A57,orv=2A5B,oscr=2134,oslash=F8,osol=2298,otilde=F5,otimes=2297,otimesas=2A36,ouml=F6,ovbar=233D,par=2225,para=B6,parallel=2225,parsim=2AF3,parsl=2AFD,part=2202,pcy=43F,percnt=25,period=2E,permil=2030,perp=22A5,pertenk=2031,pfr=1D52D,phi=3C6,phiv=3D5,phmmat=2133,phone=260E,pi=3C0,pitchfork=22D4,piv=3D6,planck=210F,planckh=210E,plankv=210F,plus=2B,plusacir=2A23,plusb=229E,pluscir=2A22,plusdo=2214,plusdu=2A25,pluse=2A72,plusmn=B1,plussim=2A26,plustwo=2A27,pm=B1,pointint=2A15,popf=1D561,pound=A3,pr=227A,prE=2AB3,prap=2AB7,prcue=227C,pre=2AAF,prec=227A,precapprox=2AB7,preccurlyeq=227C,preceq=2AAF,precnapprox=2AB9,precneqq=2AB5,precnsim=22E8,precsim=227E,prime=2032,primes=2119,prnE=2AB5,prnap=2AB9,prnsim=22E8,prod=220F,profalar=232E,profline=2312,profsurf=2313,prop=221D,propto=221D,prsim=227E,prurel=22B0,pscr=1D4C5,psi=3C8,puncsp=2008,qfr=1D52E,qint=2A0C,qopf=1D562,qprime=2057,qscr=1D4C6,quaternions=210D,quatint=2A16,quest=3F,questeq=225F,rAarr=21DB,rArr=21D2,rAtail=291C,rBarr=290F,rHar=2964,race=223D+331,racute=155,radic=221A,raemptyv=29B3,rang=27E9,rangd=2992,range=29A5,rangle=27E9,raquo=BB,rarr=2192,rarrap=2975,rarrb=21E5,rarrbfs=2920,rarrc=2933,rarrfs=291E,rarrhk=21AA,rarrlp=21AC,rarrpl=2945,rarrsim=2974,rarrtl=21A3,rarrw=219D,ratail=291A,ratio=2236,rationals=211A,rbarr=290D,rbbrk=2773,rbrace=7D,rbrack=5D,rbrke=298C,rbrksld=298E,rbrkslu=2990,rcaron=159,rcedil=157,rceil=2309,rcub=7D,rcy=440,rdca=2937,rdldhar=2969,rdquo=201D,rdquor=201D,rdsh=21B3,real=211C,realine=211B,realpart=211C,reals=211D,rect=25AD,reg=AE,rfisht=297D,rfloor=230B,rfr=1D52F,rhard=21C1,rharu=21C0,rharul=296C,rho=3C1,rhov=3F1,rightarrow=2192,rightarrowtail=21A3,rightharpoondown=21C1,rightharpoonup=21C0,rightleftarrows=21C4,rightleftharpoons=21CC,rightrightarrows=21C9,rightsquigarrow=219D,rightthreetimes=22CC,ring=2DA,risingdotseq=2253,rlarr=21C4,rlhar=21CC,rlm=200F,rmoust=23B1,rmoustache=23B1,rnmid=2AEE,roang=27ED,roarr=21FE,robrk=27E7,ropar=2986,ropf=1D563,roplus=2A2E,rotimes=2A35,rpar=29,rpargt=2994,rppolint=2A12,rrarr=21C9,rsaquo=203A,rscr=1D4C7,rsh=21B1,rsqb=5D,rsquo=2019,rsquor=2019,rthree=22CC,rtimes=22CA,rtri=25B9,rtrie=22B5,rtrif=25B8,rtriltri=29CE,ruluhar=2968,rx=211E,sacute=15B,sbquo=201A,sc=227B,scE=2AB4,scap=2AB8,scaron=161,sccue=227D,sce=2AB0,scedil=15F,scirc=15D,scnE=2AB6,scnap=2ABA,scnsim=22E9,scpolint=2A13,scsim=227F,scy=441,sdot=22C5,sdotb=22A1,sdote=2A66,seArr=21D8,searhk=2925,searr=2198,searrow=2198,sect=A7,semi=3B,seswar=2929,setminus=2216,setmn=2216,sext=2736,sfr=1D530,sfrown=2322,sharp=266F,shchcy=449,shcy=448,shortmid=2223,shortparallel=2225,shy=AD,sigma=3C3,sigmaf=3C2,sigmav=3C2,sim=223C,simdot=2A6A,sime=2243,simeq=2243,simg=2A9E,simgE=2AA0,siml=2A9D,simlE=2A9F,simne=2246,simplus=2A24,simrarr=2972,slarr=2190,smallsetminus=2216,smashp=2A33,smeparsl=29E4,smid=2223,smile=2323,smt=2AAA,smte=2AAC,smtes=2AAC+FE00,softcy=44C,sol=2F,solb=29C4,solbar=233F,sopf=1D564,spades=2660,spadesuit=2660,spar=2225,sqcap=2293,sqcaps=2293+FE00,sqcup=2294,sqcups=2294+FE00,sqsub=228F,sqsube=2291,sqsubset=228F,sqsubseteq=2291,sqsup=2290,sqsupe=2292,sqsupset=2290,sqsupseteq=2292,squ=25A1,square=25A1,squarf=25AA,squf=25AA,srarr=2192,sscr=1D4C8,ssetmn=2216,ssmile=2323,sstarf=22C6,star=2606,starf=2605,straightepsilon=3F5,straightphi=3D5,strns=AF,sub=2282,subE=2AC5,subdot=2ABD,sube=2286,subedot=2AC3,submult=2AC1,subnE=2ACB,subne=228A,subplus=2ABF,subrarr=2979,subset=2282,subseteq=2286,subseteqq=2AC5,subsetneq=228A,subsetneqq=2ACB,subsim=2AC7,subsub=2AD5,subsup=2AD3,succ=227B,succapprox=2AB8,succcurlyeq=227D,succeq=2AB0,succnapprox=2ABA,succneqq=2AB6,succnsim=22E9,succsim=227F,sum=2211,sung=266A,sup1=B9,sup2=B2,sup3=B3,sup=2283,supE=2AC6,supdot=2ABE,supdsub=2AD8,supe=2287,supedot=2AC4,suphsol=27C9,suphsub=2AD7,suplarr=297B,supmult=2AC2,supnE=2ACC,supne=228B,supplus=2AC0,supset=2283,supseteq=2287,supseteqq=2AC6,supsetneq=228B,supsetneqq=2ACC,supsim=2AC8,supsub=2AD4,supsup=2AD6,swArr=21D9,swarhk=2926,swarr=2199,swarrow=2199,swnwar=292A,szlig=DF,target=2316,tau=3C4,tbrk=23B4,tcaron=165,tcedil=163,tcy=442,tdot=20DB,telrec=2315,tfr=1D531,there4=2234,therefore=2234,theta=3B8,thetasym=3D1,thetav=3D1,thickapprox=2248,thicksim=223C,thinsp=2009,thkap=2248,thksim=223C,thorn=FE,tilde=2DC,times=D7,timesb=22A0,timesbar=2A31,timesd=2A30,tint=222D,toea=2928,top=22A4,topbot=2336,topcir=2AF1,topf=1D565,topfork=2ADA,tosa=2929,tprime=2034,trade=2122,triangle=25B5,triangledown=25BF,triangleleft=25C3,trianglelefteq=22B4,triangleq=225C,triangleright=25B9,trianglerighteq=22B5,tridot=25EC,trie=225C,triminus=2A3A,triplus=2A39,trisb=29CD,tritime=2A3B,trpezium=23E2,tscr=1D4C9,tscy=446,tshcy=45B,tstrok=167,twixt=226C,twoheadleftarrow=219E,twoheadrightarrow=21A0,uArr=21D1,uHar=2963,uacute=FA,uarr=2191,ubrcy=45E,ubreve=16D,ucirc=FB,ucy=443,udarr=21C5,udblac=171,udhar=296E,ufisht=297E,ufr=1D532,ugrave=F9,uharl=21BF,uharr=21BE,uhblk=2580,ulcorn=231C,ulcorner=231C,ulcrop=230F,ultri=25F8,umacr=16B,uml=A8,uogon=173,uopf=1D566,uparrow=2191,updownarrow=2195,upharpoonleft=21BF,upharpoonright=21BE,uplus=228E,upsi=3C5,upsih=3D2,upsilon=3C5,upuparrows=21C8,urcorn=231D,urcorner=231D,urcrop=230E,uring=16F,urtri=25F9,uscr=1D4CA,utdot=22F0,utilde=169,utri=25B5,utrif=25B4,uuarr=21C8,uuml=FC,uwangle=29A7,vArr=21D5,vBar=2AE8,vBarv=2AE9,vDash=22A8,vangrt=299C,varepsilon=3F5,varkappa=3F0,varnothing=2205,varphi=3D5,varpi=3D6,varpropto=221D,varr=2195,varrho=3F1,varsigma=3C2,varsubsetneq=228A+FE00,varsubsetneqq=2ACB+FE00,varsupsetneq=228B+FE00,varsupsetneqq=2ACC+FE00,vartheta=3D1,vartriangleleft=22B2,vartriangleright=22B3,vcy=432,vdash=22A2,vee=2228,veebar=22BB,veeeq=225A,vellip=22EE,verbar=7C,vert=7C,vfr=1D533,vltri=22B2,vnsub=2282+20D2,vnsup=2283+20D2,vopf=1D567,vprop=221D,vrtri=22B3,vscr=1D4CB,vsubnE=2ACB+FE00,vsubne=228A+FE00,vsupnE=2ACC+FE00,vsupne=228B+FE00,vzigzag=299A,wcirc=175,wedbar=2A5F,wedge=2227,wedgeq=2259,weierp=2118,wfr=1D534,wopf=1D568,wp=2118,wr=2240,wreath=2240,wscr=1D4CC,xcap=22C2,xcirc=25EF,xcup=22C3,xdtri=25BD,xfr=1D535,xhArr=27FA,xharr=27F7,xi=3BE,xlArr=27F8,xlarr=27F5,xmap=27FC,xnis=22FB,xodot=2A00,xopf=1D569,xoplus=2A01,xotime=2A02,xrArr=27F9,xrarr=27F6,xscr=1D4CD,xsqcup=2A06,xuplus=2A04,xutri=25B3,xvee=22C1,xwedge=22C0,yacute=FD,yacy=44F,ycirc=177,ycy=44B,yen=A5,yfr=1D536,yicy=457,yopf=1D56A,yscr=1D4CE,yucy=44E,yuml=FF,zacute=17A,zcaron=17E,zcy=437,zdot=17C,zeetrf=2128,zeta=3B6,zfr=1D537,zhcy=436,zigrarr=21DD,zopf=1D56B,zscr=1D4CF,zwj=200D,zwnj=200C",rr;function ho(e){if(!rr){rr=new Map;for(let t of El.split(",")){let r=t.indexOf("=");r<0||rr.set(t.slice(0,r),t.slice(r+1).split("+").map(o=>String.fromCodePoint(parseInt(o,16))).join(""))}}return rr.get(e)}var kl=/^(topic|map)\//,Al=new Set(["topic","task","concept","reference","glossentry","glossgroup","troubleshooting","hi-d","pr-d","sw-d","ui-d","ut-d","abbrev-d","xml-d","markup-d","delay-d","equation-d","hazard-d","taskreq-d","svg-d","mathml-d","map","mapgroup-d","bookmap","glossref-d","ditavalref-d"]);function Tl(e){let t=new Set(Object.values(e));return function(o,i){let n=e[o];if(n)return n;if(i){let s=i.trim().split(/\s+/);for(let a=s.length-1;a>=0;a--){let c=s[a],u=c.indexOf("/");if(u>0){if(Al.has(c.slice(0,u))){let d=e[c.slice(u+1)];if(d)return d}if(t.has(c))return c}}for(let a of s)if(kl.test(a))return a}}}function Sl(){return{startLine:0,startCol:0,endLine:0,endCol:0}}function Cl(e){let t=[],r=[],o=0;for(;o<e.length;){let i=e.indexOf("<",o);if(i<0)break;if(e.startsWith("<!--",i)){let f=e.indexOf("-->",i+4);if(f<0)break;r.push({start:i,end:f+3,contentStart:i+4,contentEnd:f}),o=f+3;continue}if(e.startsWith("<![CDATA[",i)){let f=e.indexOf("]]>",i+9);o=f<0?e.length:f+3;continue}if(e.startsWith("<?",i)||e.startsWith("<!",i)){let f=i+2;for(;f<e.length;){let h=e[f];if(h==='"'||h==="'"){let g=e.indexOf(h,f+1);if(g<0)break;f=g+1;continue}if(h===">")break;f++}o=f+1;continue}let n=/^([A-Za-z_:][\w.:-]*)/.exec(e.slice(i+1));if(!n){o=i+1;continue}let s=n[1],a=i+1+s.length,c=!1,u=-1;for(;a<e.length;){let f=e[a];if(f==='"'||f==="'"){let h=e.indexOf(f,a+1);if(h<0)break;a=h+1;continue}if(f===">"){c=e[a-1]==="/",u=a;break}a++}if(u<0)break;let d=e[i+1]==="/";t.push({name:s,selfClosing:c,isClose:d,start:i,end:u+1}),o=u+1}return{tags:t,comments:r}}function gn(e){let t=Tl(e);return function(o){let i=mn.default.parser(!0,{trim:!1,normalize:!1}),n={type:"element",children:[],sourceRange:Sl()},s=[n],a="",c=0,u=0,d,{tags:f,comments:h}=Cl(o),g=0,x=0;function v(){let T=0,R=0;return function(N){let _=T,ge=R,we=o.indexOf(`
`,_);for(;we!==-1&&we<N;)_=we+1,ge++,we=o.indexOf(`
`,_);return T=_,R=ge,{line:ge,col:N-_}}}let w=v(),E=v();function k(T,R){let m=T.toLowerCase();for(let N=g;N<Math.min(g+8,f.length);N++){let _=f[N];if(!(_.isClose!==R||_.name.toLowerCase()!==m))return g=N+1,_}}function F(){return{line:i.line,col:i.column}}function A(T){for(let R=x;R<Math.min(x+8,h.length);R++){let m=h[R];if(o.slice(m.contentStart,m.contentEnd)===T)return x=R+1,m}}function S(){if(a.length>0){let T=s[s.length-1];T&&T.children.push({type:"text",text:a,children:[],sourceRange:{startLine:c,startCol:u,endLine:i.line,endCol:i.column}}),a=""}}i.onopentag=T=>{S();let R=T.name,m=T.attributes.class,N=t(R,m),_=m?m.trim().split(/\s+/).filter(Boolean):void 0,ge=k(R,!1),we=ge?w(ge.start):{line:i.line,col:Math.max(0,i.column-1)};ge?.selfClosing?d=ge?w(ge.end):F():d=void 0;let Gt={type:"element",tagName:R,classTokens:_,baseType:N,attributes:T.attributes,children:[],sourceRange:{startLine:we.line,startCol:we.col,endLine:0,endCol:0}},Kt=s[s.length-1];Kt&&Kt.children.push(Gt),s.push(Gt)},i.onclosetag=()=>{S();let T=s.pop();if(T){let R;if(d)R=d,d=void 0;else{let m=k(T.tagName||"",!0);R=m&&m.end>=0?w(m.end):F()}T.sourceRange.endLine=R.line,T.sourceRange.endCol=R.col}},i.ontext=T=>{a.length===0&&(c=i.line,u=i.column),a+=T},i.oncdata=T=>{a.length===0&&(c=i.line,u=i.column),a+=T},i.oncomment=T=>{S();let R=s[s.length-1],m=A(T),N=m?E(m.start):F(),_=m?E(m.end):F();R&&R.children.push({type:"comment",comment:T,children:[],sourceRange:{startLine:N.line,startCol:N.col,endLine:_.line,endCol:_.col}})},i.onerror=T=>{throw new Error(`SAX parse error at line ${i.line}:${i.column}: ${T.message}`)},i.write(o).close();let I=n.children.find(T=>T.type==="element");if(!I)throw new Error("No root element found in DITA document");return{root:I,sourceRange:I.sourceRange}}}var Dl={nbsp:"\xA0",copy:"\xA9",reg:"\xAE",trade:"\u2122",deg:"\xB0",plusmn:"\xB1",micro:"\xB5",middot:"\xB7",laquo:"\xAB",raquo:"\xBB",sect:"\xA7",para:"\xB6",times:"\xD7",divide:"\xF7",frac12:"\xBD",frac14:"\xBC",frac34:"\xBE",sup1:"\xB9",sup2:"\xB2",sup3:"\xB3",cent:"\xA2",pound:"\xA3",yen:"\xA5",euro:"\u20AC",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026",bull:"\u2022",dagger:"\u2020",Dagger:"\u2021",prime:"\u2032",Prime:"\u2033",larr:"\u2190",uarr:"\u2191",rarr:"\u2192",darr:"\u2193",harr:"\u2194"},Ol=new Set(["amp","lt","gt","quot","apos"]),Rl=8,Pl=/(<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->)|&([a-zA-Z_][a-zA-Z0-9_.-]*);/g,Fl={"&":"&amp;","<":"&lt;",">":"&gt;"};function W(e){let t=/<!ENTITY\s+([^\s%]\S*)\s+(?:"([^"]*)"|'([^']*)')\s*>/g,r=new Map,o;for(;(o=t.exec(e))!==null;)r.has(o[1])||r.set(o[1],o[2]??o[3]);let i=Ll(e),n=(s,a)=>s.replace(Pl,(c,u,d)=>{if(u!==void 0||Ol.has(d))return c;let f=r.get(d);if(f!==void 0)return a<Rl?n(f,a+1):`&amp;${d};`;let h=Dl[d]??ho(d);return h!==void 0?h.replace(/[&<>]/g,g=>Fl[g]):`&amp;${d};`});return n(i,0)}function Ll(e){let t=e.indexOf("<!DOCTYPE");if(t<0)return e;let r=e.indexOf("[",t),o=e.indexOf(">",t);if(r>=0&&(o<0||r<o)){let i=e.indexOf("]>",r);if(i>=0)return e.substring(0,t)+e.substring(i+2)}return o>=0?e.substring(0,t)+e.substring(o+1):e}var Ml=gn(At),Bl=gn(Tt);function Se(e){return Ml(e)}function Z(e){return Bl(e)}var St=new Set(["topic/body","topic/section","topic/example","topic/fig","topic/div","topic/bodydiv","topic/sectiondiv","topic/topic","topic/abstract","topic/related-links","topic/imagemap","topic/ul","topic/ol","topic/sl","topic/dl"]),bn=new Set(["topic/p","topic/ul","topic/ol","topic/sl","topic/dl","topic/table","topic/simpletable","topic/fig","topic/note","topic/pre","topic/lines","topic/lq","topic/div"]),vn=new Set(["topic/li","topic/entry","topic/stentry","topic/dd","topic/note","topic/itemgroup","topic/lq"]);var be={content:"Referenced content could not be resolved ({0})",xref:"\u2192 {0} ({1})",missingKey:"key is not defined or has no target",missingFile:"target file does not exist",parseError:"target file cannot be parsed as XML",missingId:"target ID does not exist",outsideWorkspace:"target file is outside the workspace"};function Ct(e,...t){let r=e;for(let o=0;o<t.length;o++)r=r.split(`{${o}}`).join(t[o]);return r}var Re=/^[a-z][a-z0-9+.-]*:/i;function or(e){return Re.test(e)||/^[\\/]/.test(e)||/\.(html?|pdf)$/i.test(e)}function yn(e){return!e||e==="dita"||e==="ditamap"}function mo(e){let t=e.replace(/[\u0000-\u0020\u007f-\u009f]/g,"");if(t==="")return!1;if(t.startsWith("#"))return!0;let r=/^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(t);return r?/^(https?|mailto)$/i.test(r[1]):!0}function wn(e){return e.inTableHeader===!0}function C(e,t){return e.attributes?.[t]}var Il={note:"Note",notice:"Notice",warning:"Warning",danger:"Danger",important:"Important",tip:"Tip",restriction:"Restriction",attention:"Attention",caution:"Caution",fastpath:"Fastpath",remember:"Remember",trouble:"Trouble"};function O(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function xn(e){let t=e.match(/^(\d+(?:\.\d*)?)?\*$/);if(t)return t[1]?parseFloat(t[1]):1}function go(e){return e==="left"||e==="right"||e==="center"||e==="justify"?e:void 0}function Dt(e){return e.type==="text"?e.text||"":(e.children||[]).map(Dt).join("")}function yo(e){return e?(e.children||[]).some(t=>t.type==="element"||t.type==="text"&&(t.text||"").trim()!==""):!1}function En(e,t,r,o){return t?o({...e,children:[t]},{...r,headingLevel:r.headingLevel+1}):""}function kn(e,t,r){let o=e.children||[],i=f=>f.type==="element"&&f.baseType==="topic/desc",n=o.filter(i);if(n.length===0)return r(e,t);let s=n.find(f=>yo(f)),a=o.filter(f=>!i(f));if(!s)return r({...e,children:a},t);let c=r({...e,children:[s]},t),u=o.find(f=>f.type==="element"&&f.baseType==="topic/title"),d=u?r({...e,children:[u]},t):"";if(d.includes("<caption")){let f=d.replace(/<\/caption>(?![\s\S]*<\/caption>)/,()=>` ${c}</caption>`);return f===d?r(e,t):f+r({...e,children:a.filter(h=>h!==u)},t)}return`<caption class="tabledesc">${d}${c}</caption>`+r({...e,children:a.filter(f=>f!==u)},t)}function $l(e){return(e.children||[]).filter(t=>t.type==="text").map(t=>t.text||"").join("").trim()}function Ot(e,t=[]){let r=$l(e),o=r?[...t,r]:t,i=e.children||[],n=i.filter(u=>u.type==="element"&&u.baseType==="topic/indexterm"),a=i.filter(u=>u.type==="element"&&(u.baseType==="topic/index-see"||u.baseType==="topic/index-see-also")).map(u=>{let d=Ot(u).map(h=>h.path.join(", ")),f=u.baseType==="topic/index-see-also"?"see also":"see";return d.length?`${f}: ${d.join("; ")}`:""}).filter(Boolean);if(n.length===0)return o.length>0?[{path:o,seeAnnotations:a}]:[];let c=n.flatMap(u=>Ot(u,o));return a.length>0&&o.length>0?[{path:o,seeAnnotations:a},...c]:c}function wo(e){let t=[];for(let r of e.children||[])if(r.type==="element"){if(r.baseType==="topic/indexterm"){t.push(r);continue}t.push(...wo(r))}return t}function An(e,t){let r=e.path.map(O).join(" \u203A "),o=e.seeAnnotations.length?` <span class="indexterm-chip__see">(${e.seeAnnotations.map(O).join("; ")})</span>`:"",i=t.indexLabel||"Index";return`<span class="indexterm-chip" title="${O(i)}: ${r}">\u{1F4D1} ${r}${o}</span>`}function ir(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Nl=new Set(["math","mrow","mi","mn","mo","mtext","mspace","ms","mglyph","mfrac","msqrt","mroot","mstyle","merror","mpadded","mphantom","mfenced","menclose","msub","msup","msubsup","munder","mover","munderover","mmultiscripts","mprescripts","none","mtable","mtr","mtd","mlabeledtr","maligngroup","malignmark","mstack","mlongdiv","msgroup","msrow","mscarries","mscarry","msline","maction","semantics","annotation","annotation-xml"]);function _l(e){let t=e.toLowerCase();return t.startsWith("on")||t==="href"||t==="src"||t==="style"||t==="xlink:href"}function bo(e,t){let r=e.attributes||{};if(r[t]!==void 0)return r[t];for(let[o,i]of Object.entries(r))if(nr(o)===t)return i}function nr(e){let t=e.indexOf(":");return t===-1?e:e.slice(t+1)}function ql(e){let t=bo(e,"open"),r=bo(e,"close"),o=bo(e,"separators"),i=t!==void 0?t:"(",n=r!==void 0?r:")",s=o!==void 0?o:",",a=(e.children||[]).filter(u=>u.type!=="comment"&&(u.type!=="text"||(u.text||"").trim()!=="")).map(sr),c="";i!==""&&(c+=`<mo>${ir(i)}</mo>`);for(let u=0;u<a.length;u++)if(c+=a[u],u<a.length-1&&s!==""){let d=s[Math.min(u,s.length-1)];c+=`<mo>${ir(d)}</mo>`}return n!==""&&(c+=`<mo>${ir(n)}</mo>`),`<mrow>${c}</mrow>`}function vo(e){return(e.children||[]).some(t=>t.type!=="comment")}function sr(e){if(e.type==="text")return ir(e.text||"");let t=nr((e.tagName||"").toLowerCase());if(!Nl.has(t))return(e.children||[]).map(sr).join("");if(t==="mfenced")return ql(e);let r=Object.entries(e.attributes||{}).filter(([i])=>{let n=i.toLowerCase();return n!=="xmlns"&&!n.startsWith("xmlns:")&&!_l(nr(n))}).map(([i,n])=>$(nr(i),n)).join(""),o=(e.children||[]).map(sr).join("");return`<${t}${r}>${o}</${t}>`}function $(e,t){return t==null?"":` ${e}="${O(t)}"`}var Hl=xe(()=>({n:0}));function Vl(e,t){let r=(e.children||[]).filter(h=>h.type==="element"),o=r.find(h=>h.baseType==="topic/shape"),i=r.find(h=>h.baseType==="topic/coords"),n=r.find(h=>h.baseType==="topic/xref"),s=o?Dt(o).trim().toLowerCase():"",a=i?Dt(i).trim().replace(/\s+/g," "):"",c=n&&C(n,"href")||"",u,d;if(c)if(c.startsWith("#"))u=c.includes("/")?"#"+c.split("/").pop():c;else{let h=t.isInCurrentBook?.(c);if(h){let g=c.indexOf("#"),x=g>=0?c.slice(g+1):"",v=x?x.includes("/")?x.split("/").pop():x:"";d=h+(v?"#"+v:""),u="#"}else mo(c)&&(u=c)}let f=n?Dt(n).trim():"";if(!f&&n){let h=C(n,"keyref");h&&(f=t.resolveKey?.(h)||"")}if(!f&&c){let h=c.startsWith("#")?c.includes("/")?c.split("/").pop():c.slice(1):c;f=t.resolveTitle?.(h)||""}return f||(f=c),`<area${$("shape",s||void 0)}${$("coords",a||void 0)}${$("href",u)}${$("alt",f||void 0)}${$("title",f||void 0)}${d?` data-dita-book-xref="${O(d)}"`:""}>`}var ar={"topic/foreign":e=>`<span class="foreign-content">${(e.children||[]).map(sr).join("")}</span>`,"topic/topic":(e,t,r)=>{let o=C(e,"id"),i=C(e,"xml:lang");return`<article${$("id",o)}${$("lang",i)} class="topic">${r(e,t)}</article>`},"topic/title":(e,t,r)=>{let o=Math.min(Math.max(t.headingLevel,1),6),i=t.ownerBaseType;if(i==="topic/table"||i==="topic/simpletable")return yo(e)?`<caption class="title tabletitle">${r(e,t)}</caption>`:"";if(i==="topic/fig"||i==="topic/imagemap")return yo(e)?`<span class="figtitle">${r(e,t)}</span>`:"";let n=i==="topic/section"||i==="topic/example"?"title sectiontitle":`title topictitle${o}`;return`<h${o} class="${n}">${r(e,t)}</h${o}>`},"topic/shortdesc":(e,t,r)=>`<p class="shortdesc">${r(e,t)}</p>`,"topic/body":(e,t,r)=>`<main class="body">${r(e,t)}</main>`,"topic/section":(e,t,r)=>{let o=C(e,"id");return`<section${$("id",o)} class="section">${r(e,t)}</section>`},"topic/example":(e,t,r)=>{let o=C(e,"id");return`<section${$("id",o)} class="example">${r(e,t)}</section>`},"topic/p":(e,t,r)=>`<p class="p">${r(e,t)}</p>`,"topic/itemgroup":(e,t,r)=>`<div class="itemgroup">${r(e,t)}</div>`,"topic/note":(e,t,r)=>{let o=C(e,"type")||"note",i=C(e,"spectitle"),n=C(e,"othertype"),s=t.noteLabels||Il,a;return i?a=i:o==="other"&&n?a=n:a=s[o]||o,`<div class="note note--${O(o)} ${O(o)} note_${O(o)}"><span class="note__label note__title">${O(a)}:</span> <div class="note__body">${r(e,t)}</div></div>`},"topic/draft-comment":(e,t,r)=>{if(t.suppressDraftComment)return"";let o=C(e,"author"),i=t.draftCommentLabel||"Comment",n=o?`${i} ${o}:`:`${i}:`,s=t.draftCommentMeta||{time:"time",disposition:"disposition"},a=[C(e,"time")&&`${s.time}: ${C(e,"time")}`,C(e,"disposition")&&`${s.disposition}: ${C(e,"disposition")}`].filter(Boolean).join(" \xB7 "),c=a?$("title",a):"",u=t.ownerBaseType||"",d=(e.children||[]).some(x=>x.type==="element"&&!!x.baseType&&bn.has(x.baseType)),f=St.has(u)||d&&vn.has(u),h=f?"div":"span";return`<${h} class="${f?"draft-comment draft-comment--block":"draft-comment"}"${c}><span class="draft-comment__label">${O(n)}</span> ${r(e,t)}</${h}>`},"topic/ul":(e,t,r)=>`<ul class="ul">${r(e,t)}</ul>`,"topic/ol":(e,t,r)=>`<ol class="ol">${r(e,t)}</ol>`,"topic/li":(e,t,r)=>`<li class="li">${r(e,t)}</li>`,"topic/sl":(e,t,r)=>`<ul class="simple-list sl">${r(e,t)}</ul>`,"topic/sli":(e,t,r)=>`<li class="li sli">${r(e,t)}</li>`,"topic/dl":(e,t,r)=>`<dl class="dl">${r(e,t)}</dl>`,"topic/dlentry":(e,t,r)=>`<div class="dlentry">${r(e,t)}</div>`,"topic/dt":(e,t,r)=>`<dt class="dt dlterm">${r(e,t)}</dt>`,"topic/dd":(e,t,r)=>`<dd class="dd">${r(e,t)}</dd>`,"topic/table":(e,t,r)=>{let o=C(e,"id"),n=(e.children||[]).some(s=>s.type==="element"&&s.baseType==="topic/tgroup"&&(s.children||[]).some(a=>a.type==="element"&&a.baseType==="topic/colspec"&&!!a.attributes?.colwidth))?"table cals-table cals-table--fixed-layout":"table cals-table";return`<table${$("id",o)} class="${n}">${kn(e,t,r)}</table>`},"topic/tgroup":(e,t,r)=>{let o=(e.children||[]).filter(h=>h.type==="element"&&h.baseType==="topic/colspec"),i=new Map;o.forEach((h,g)=>{let x=h.attributes?.colname;if(x){let v=h.attributes?.colnum?parseInt(h.attributes.colnum,10):g+1;i.set(x,v)}});let n=go(C(e,"align")),s=o.map(h=>go(h.attributes?.align)||n);function a(h){if(h.type!=="element")return h;if(h.baseType==="topic/row"){let x=1,v=(h.children||[]).map(w=>{let E=a(w);if(E.type!=="element"||E.baseType!=="topic/entry")return E;let k={...E.attributes},F=k.namest&&i.has(k.namest)?i.get(k.namest):x,A=k.colspan?parseInt(k.colspan,10):1;if(!k.align){let S=s[F-1];S&&(k.align=S)}return x=F+(isNaN(A)||A<1?1:A),{...E,attributes:k}});return{...h,children:v}}let g=(h.children||[]).map(a);if(h.baseType==="topic/entry"){let x={...h.attributes},{namest:v,nameend:w}=x;if(v&&w&&!x.colspan){let E=i.get(v),k=i.get(w);E!==void 0&&k!==void 0&&(x.colspan=String(k-E+1))}if(x.morerows!==void 0&&!x.rowspan){let E=parseInt(x.morerows,10);isNaN(E)||(x.rowspan=String(E+1))}return{...h,attributes:x,children:g}}return{...h,children:g}}let c=a(e),u="";if(o.length>0){let h=0,g=!1;for(let v of o){let w=v.attributes?.colwidth,E=w?xn(w):void 0;E!==void 0&&(g=!0,h+=E)}u=`<colgroup>${o.map(v=>{let w=v.attributes?.colwidth;if(!w)return"<col>";let E=xn(w);return E!==void 0&&g&&h>0?`<col style="width: ${(E/h*100).toFixed(2)}%">`:/^\d+(?:\.\d+)?$/.test(w)?`<col style="width: ${O(w)}px">`:`<col style="width: ${O(w)}">`}).join("")}</colgroup>`}let d={...t,parentBaseType:"topic/tgroup"},f={...c,children:(c.children||[]).filter(h=>!(h.type==="element"&&h.baseType==="topic/colspec"))};return u+r(f,d)},"topic/colspec":()=>"","topic/thead":(e,t,r)=>`<thead class="thead">${r(e,{...t,inTableHeader:!0})}</thead>`,"topic/tbody":(e,t,r)=>`<tbody class="tbody">${r(e,{...t,inTableHeader:!1})}</tbody>`,"topic/row":(e,t,r)=>`<tr class="row">${r(e,t)}</tr>`,"topic/entry":(e,t,r)=>{let o=wn(t)?"th":"td",i=C(e,"colspan"),n=C(e,"rowspan"),s=go(C(e,"align")),a=` class="entry"${$("colspan",i)}${$("rowspan",n)}${s?` style="text-align: ${s}"`:""}`;return`<${o}${a}>${r(e,t)}</${o}>`},"topic/simpletable":(e,t,r)=>{let o=C(e,"id");return`<table${$("id",o)} class="simple-table simpletable">${kn(e,t,r)}</table>`},"topic/sthead":(e,t,r)=>`<thead class="sthead">${r(e,{...t,inTableHeader:!0})}</thead>`,"topic/strow":(e,t,r)=>`<tr class="strow">${r(e,{...t,inTableHeader:!1})}</tr>`,"topic/stentry":(e,t,r)=>{let o=wn(t)?"th":"td";return`<${o} class="stentry">${r(e,t)}</${o}>`},"topic/image":(e,t)=>{let r=C(e,"href")||"",o=C(e,"placement")||"inline",i=C(e,"width"),n=C(e,"height"),s=C(e,"scale"),a=C(e,"scalefit"),c=!!(i||n);if(!i&&!n&&r&&t.getImageDimensions){let S=t.getImageDimensions(r);S&&(i=String(S.width),n=String(S.height))}let u=(e.children||[]).find(S=>S.type==="element"&&S.baseType==="topic/alt"),f=(u?Dt(u).trim():"")||C(e,"alt"),h=`${$("width",i)}${$("height",n)}`,g=r?t.asWebviewUri(r):"",x=o==="break"?' class="image image-break"':' class="image"',v;if(a!=="yes"&&s&&!c){let S=parseFloat(s);!isNaN(S)&&S>0&&(v=`--dita-scale:${S/100}`)}let w=a!=="yes"&&!s&&!c,E=f!==void 0?$("alt",f):"",k=f?$("title",f):"",F=$("style",v),A=w?' data-dita-default-scale="1"':"";return`<img src="${O(g)}"${E}${k}${h}${x}${F}${A} loading="lazy" data-dita-src="${O(r)}">`},"topic/fig":(e,t,r)=>{let o=C(e,"id"),i=(e.children||[]).find(u=>u.type==="element"&&u.baseType==="topic/title"),n=(e.children||[]).filter(u=>!(u.type==="element"&&u.baseType==="topic/title")),s=r({...e,children:n},t),a=En(e,i,t,r),c=a?`<figcaption>${a}</figcaption>`:"";return`<figure${$("id",o)} class="fig">${s}${c}</figure>`},"topic/imagemap":(e,t,r)=>{let o=C(e,"id"),i=(e.children||[]).filter(g=>g.type==="element"),n=i.find(g=>g.baseType==="topic/title"),s=i.find(g=>g.baseType==="topic/image"),a=i.filter(g=>g.baseType==="topic/area"),c=`dita-imagemap-${++Hl().n}`,u="";s&&(u=ar["topic/image"](s,t,r),u=u.replace(/^<img/,`<img usemap="#${O(c)}"`),u=u.replace(/ data-dita-default-scale="1"/g,""));let d=`<map${$("name",c)}${$("id",c)}>${a.map(g=>Vl(g,t)).join("")}</map>`,f=En(e,n,t,r),h=f?`<figcaption>${f}</figcaption>`:"";return`<figure${$("id",o)} class="fig imagemap">${u}${d}${h}</figure>`},"topic/area":()=>"","topic/shape":()=>"","topic/coords":()=>"","topic/codeblock":(e,t,r)=>{let o=C(e,"outputclass")||"",i=o.replace(/^language-/,""),n=`<pre class="pre codeblock ${O(o)}"><code>${r(e,t)}</code></pre>`;if(!i)return n;let s=`<div class="codeblock-lang">${O(i)}</div>`;return`<div class="codeblock-wrap">${n}${s}</div>`},"topic/pre":(e,t,r)=>`<pre class="pre preformatted">${r(e,t)}</pre>`,"topic/xref":(e,t,r)=>{let o=C(e,"href")||"";if(!o){if(vo(e)){let a=r(e,t),c=C(e,"keyref");return c?`<span class="xref unresolved-keyref" title="Unresolved key: ${O(c)}">${a}</span>`:`<span class="xref">${a}</span>`}let s=C(e,"keyref");return s?`<span class="xref unresolved-keyref" title="Unresolved key: ${O(s)}">[${O(s)}]</span>`:""}if(!vo(e)&&t.refError){let s=C(e,"scope");if(s!=="external"&&s!=="peer"&&yn(C(e,"format"))){let a=t.refError(o);if(a!==void 0){let c={...be,...t.refErrorTexts},u=Ct(c.xref,o,a);return`<span class="xref-broken" title="${O(o)}">${O(u)}</span>`}}}let i;if(vo(e))i=r(e,t);else if(o.startsWith("#")){let s=o.includes("/")?o.split("/").pop():o.slice(1);i=O(t.resolveTitle?.(s)??"")||O(o)}else i=O(t.resolveTitle?.(o)??"")||O(o);if(o.startsWith("#")){let s=o.includes("/")?"#"+o.split("/").pop():o;return`<a href="${O(s)}" class="xref">${i}</a>`}let n=t.isInCurrentBook?.(o);if(n){let s=o.indexOf("#"),a=s>=0?o.slice(s+1):"",c=a?a.includes("/")?a.split("/").pop():a:"",u=n+(c?"#"+c:"");return`<a href="#" class="xref" data-dita-book-xref="${O(u)}">${i}</a>`}return t.clickableExternalXrefs?`<a href="#" class="xref" data-dita-href="${O(o)}">${i}</a>`:`<span class="xref-external">\u2192 ${i}</span>`},"topic/link":(e,t,r)=>{let o=C(e,"href"),i=C(e,"keyref"),n=o||i||"";return n?mo(n)?`<a href="${O(n)}" class="link">${r(e,t)}</a>`:`<span class="link" title="${O(n)}">${r(e,t)}</span>`:r(e,t)},"topic/linktext":(e,t,r)=>r(e,t),"topic/related-links":(e,t,r)=>`<aside class="related-links"><h2>Related links</h2>${r(e,t)}</aside>`,"topic/b":(e,t,r)=>`<strong class="ph b">${r(e,t)}</strong>`,"topic/i":(e,t,r)=>`<em class="ph i">${r(e,t)}</em>`,"topic/u":(e,t,r)=>`<u class="ph u">${r(e,t)}</u>`,"topic/tt":(e,t,r)=>`<code class="ph tt">${r(e,t)}</code>`,"topic/sup":(e,t,r)=>`<sup class="ph sup">${r(e,t)}</sup>`,"topic/sub":(e,t,r)=>`<sub class="ph sub">${r(e,t)}</sub>`,"topic/line-through":(e,t,r)=>`<s class="ph line-through">${r(e,t)}</s>`,"topic/overline":(e,t,r)=>`<span class="ph overline">${r(e,t)}</span>`,"topic/q":(e,t,r)=>`<q class="q">${r(e,t)}</q>`,"topic/lq":(e,t,r)=>`<blockquote class="lq">${r(e,t)}</blockquote>`,"topic/keyword":(e,t,r)=>`<span class="keyword">${r(e,t)}</span>`,"topic/term":(e,t,r)=>`<span class="term">${r(e,t)}</span>`,"topic/ph":(e,t,r)=>{let o=C(e,"keyref"),i=(e.children||[]).some(n=>n.type==="element"||(n.text||"").trim()!=="");if(o&&!i&&t.resolveKey){let n=t.resolveKey(o);return n?`<span class="ph">${O(n)}</span>`:`<span class="ph unresolved-keyref" title="Unresolved key: ${O(o)}">[${O(o)}]</span>`}return`<span class="ph">${r(e,t)}</span>`},"topic/uicontrol":(e,t,r)=>`<span class="uicontrol">${r(e,t)}</span>`,"topic/wintitle":(e,t,r)=>`<span class="wintitle">${r(e,t)}</span>`,"topic/menucascade":(e,t,r)=>`<span class="menucascade">${r(e,t)}</span>`,"topic/filepath":(e,t,r)=>`<span class="filepath">${r(e,t)}</span>`,"topic/userinput":(e,t,r)=>`<span class="userinput">${r(e,t)}</span>`,"topic/systemoutput":(e,t,r)=>`<span class="systemoutput">${r(e,t)}</span>`,"topic/apiname":(e,t,r)=>`<span class="apiname">${r(e,t)}</span>`,"topic/option":(e,t,r)=>`<span class="option">${r(e,t)}</span>`,"topic/parmname":(e,t,r)=>`<span class="parmname">${r(e,t)}</span>`,"topic/cmdname":(e,t,r)=>`<span class="cmdname">${r(e,t)}</span>`,"topic/varname":(e,t,r)=>`<span class="varname">${r(e,t)}</span>`,"topic/msgnum":(e,t,r)=>`<span class="msgnum">${r(e,t)}</span>`,"topic/codeph":(e,t,r)=>`<code class="codeph">${r(e,t)}</code>`,"topic/coderef":(e,t,r)=>`<span class="coderef">${r(e,t)}</span>`,"topic/synph":(e,t,r)=>`<span class="synph">${r(e,t)}</span>`,"topic/kwd":(e,t,r)=>`<span class="kwd">${r(e,t)}</span>`,"topic/var":(e,t,r)=>`<span class="var">${r(e,t)}</span>`,"topic/oper":(e,t,r)=>`<span class="oper">${r(e,t)}</span>`,"topic/sep":(e,t,r)=>`<span class="sep">${r(e,t)}</span>`,"topic/delim":(e,t,r)=>`<span class="delim">${r(e,t)}</span>`,"topic/fragment":(e,t,r)=>`<span class="fragment">${r(e,t)}</span>`,"topic/fragref":(e,t,r)=>`<span class="fragref">${r(e,t)}</span>`,"topic/synblk":(e,t,r)=>`<pre class="figgroup synblk">${r(e,t)}</pre>`,"topic/synnote":(e,t,r)=>`<div class="synnote">${r(e,t)}</div>`,"topic/synnoteref":(e,t,r)=>`<span class="synnoteref">${r(e,t)}</span>`,"topic/syntaxdiagram":(e,t,r)=>`<div class="syntaxdiagram">${r(e,t)}</div>`,"topic/screen":(e,t,r)=>`<pre class="pre screen">${r(e,t)}</pre>`,"topic/msgph":(e,t,r)=>`<span class="msgph">${r(e,t)}</span>`,"topic/msgblock":(e,t,r)=>`<pre class="pre msgblock">${r(e,t)}</pre>`,"topic/lines":(e,t,r)=>`<pre class="pre lines">${r(e,t)}</pre>`,"topic/fn":(e,t,r)=>{let o=C(e,"id");return`<sup class="fn${o?` fn-call-${O(o)}`:""}">${r(e,t)}</sup>`},"topic/cite":(e,t,r)=>`<cite class="cite">${r(e,t)}</cite>`,"topic/boolean":(e,t,r)=>{let o=C(e,"value")||"";return`<span class="boolean" data-value="${O(o)}">${O(o)||r(e,t)}</span>`},"topic/tm":(e,t,r)=>`<span class="tm">${r(e,t)}</span>`,"topic/indexterm":(e,t)=>t.suppressIndexterm?"":Ot(e).map(r=>An(r,t)).join(""),"topic/indextermref":e=>{let t=C(e,"keyref");return t?`<span class="indexterm-chip indexterm-chip--ref" title="indextermref">\u{1F4D1} ${O(t)}</span>`:""},"topic/index-see":()=>"","topic/index-see-also":()=>"","topic/index-sort-as":()=>"","topic/index-base":()=>"","topic/div":(e,t,r)=>`<div class="body-div div">${r(e,t)}</div>`,"topic/sectiondiv":(e,t,r)=>`<div class="section-div sectiondiv">${r(e,t)}</div>`,"topic/bodydiv":(e,t,r)=>`<div class="body-div bodydiv">${r(e,t)}</div>`,"topic/figgroup":(e,t,r)=>`<div class="figgroup">${r(e,t)}</div>`,"topic/desc":(e,t,r)=>`<span class="desc">${r(e,t)}</span>`,"topic/alt":(e,t,r)=>`<span class="alt">${r(e,t)}</span>`,"topic/parml":(e,t,r)=>`<dl class="parml">${r(e,t)}</dl>`,"topic/plentry":(e,t,r)=>`<div class="plentry">${r(e,t)}</div>`,"topic/pt":(e,t,r)=>`<dt class="pt">${r(e,t)}</dt>`,"topic/pd":(e,t,r)=>`<dd class="pd">${r(e,t)}</dd>`,"topic/abbreviated-form":(e,t,r)=>{let o=C(e,"keyref");return o&&t.resolveKey?`<abbr class="abbreviated-form" title="${O(o)}">${O(t.resolveKey(o)||o)}</abbr>`:`<abbr class="abbreviated-form">${r(e,t)}</abbr>`},"topic/glossterm":(e,t,r)=>`<dfn class="glossterm">${r(e,t)}</dfn>`,"topic/glossdef":(e,t,r)=>`<dd class="glossdef">${r(e,t)}</dd>`,"topic/glossentry":(e,t,r)=>`<dl class="glossentry">${r(e,t)}</dl>`,"topic/glossref":(e,t,r)=>`<span class="glossref">${r(e,t)}</span>`,"topic/glossgroup":(e,t,r)=>`<div class="glossgroup">${r(e,t)}</div>`,"topic/hazardstatement":(e,t,r)=>`<div class="hazardstatement">${r(e,t)}</div>`,"topic/typeofhazard":(e,t,r)=>`<span class="typeofhazard">${r(e,t)}</span>`,"topic/hazardsymbol":()=>"","topic/howtoavoid":(e,t,r)=>`<p class="howtoavoid">${r(e,t)}</p>`,"topic/consequence":(e,t,r)=>`<p class="consequence">${r(e,t)}</p>`,"topic/object":(e,t,r)=>`<object class="dita-object object">${r(e,t)}</object>`,"topic/param":()=>"","topic/anchor":e=>{let t=C(e,"id");return t?`<a${$("id",t)}></a>`:""},"topic/anchorid":e=>{let t=C(e,"id");return t?`<span${$("id",t)}></span>`:""},"topic/anchorkey":()=>"","topic/anchorref":()=>"","topic/prolog":(e,t)=>{if(t.suppressIndexterm)return"";let r=wo(e);if(r.length===0)return"";let o=r.flatMap(i=>Ot(i)).map(i=>An(i,t)).join("");return o?`<div class="indexterm-chip-group" title="${O(t.indexLabel||"Index")}">${o}</div>`:""},"topic/keywords":()=>"","topic/metadata":()=>"","topic/publisher":()=>""};var Tn=new Set(["topic/codeblock","topic/codeph","topic/filepath","topic/varname","topic/cmdname","topic/msgph","topic/systemoutput","topic/userinput","topic/apiname","topic/parmname","topic/option"]),zl="no-cjk-spacing";function Sn(e){return!!e&&/[\u4E00-\u9FFF]/.test(e)}function Cn(e){return!!e&&/[A-Za-z0-9]/.test(e)}function xo(e,t){return Sn(e)&&Cn(t)||Cn(e)&&Sn(t)}function Ul(e,t){return e&&Tn.has(e)||t.baseType&&Tn.has(t.baseType)?!0:(t.attributes?.outputclass||"").split(/\s+/).includes(zl)}function Dn(e,t){if(e.type==="text")return e.text||"";let r=(e.children||[]).map(o=>Dn(o,t)).join("");return r===""&&t&&e.attributes?.keyref?t(e.attributes.keyref)||"":r}function Wl(e){return e.type!=="element"||!e.attributes?.keyref?!1:!(e.children||[]).some(t=>t.type==="element"||(t.text||"")!=="")}function Eo(e,t,r){let o=e.map(n=>Dn(n,r)),i=e.map(()=>({before:!1,after:!1}));if(!r)return i;e.forEach((n,s)=>{if(!Wl(n)||Ul(t,n))return;let a=o[s];if(!a)return;let c;for(let d=s-1;d>=0&&c===void 0;d--)o[d]&&(c=o[d][o[d].length-1]);let u;for(let d=s+1;d<e.length&&u===void 0;d++)o[d]&&(u=o[d][0]);i[s].before=xo(c,a[0]),i[s].after=xo(a[a.length-1],u)});for(let n=1;n<i.length;n++)i[n].before&&i[n-1].after&&(i[n].before=!1);return i}var jl=new Set(["topic/section","topic/example","topic/fig","topic/imagemap","topic/related-links"]),Gl=new Set(["topic/tgroup","topic/link","topic/linktext"]);function Kl(e){return jl.has(e)}var Ln=["props","platform","product","audience","otherprops","deliveryTarget","base","importance","rev","status"],Xl={otherprops:"Other"};function Mn(e){return Xl[e]||e.charAt(0).toUpperCase()+e.slice(1)}function Pe(e,t){let r={...t},o=e||{};for(let i of Ln){let n=o[i];n&&n.trim()&&(r[i]=n)}return r}function lt(e){return So(e).map(r=>`${encodeURIComponent(r.attr)}:${encodeURIComponent(r.value)}`).join(",")}function To(e){return So(e).map(t=>`<span class="profiling-chip">${ke(Mn(t.attr))} <span class="profiling-chip__value">[${ke(t.value)}]</span></span>`).join("")}function So(e){let t=[];for(let r of Ln){let o=e[r];if(o)for(let i of o.trim().split(/\s+/))i&&t.push({attr:r,value:i})}return t}var Bn=new Set(["topic/ph","topic/b","topic/i","topic/u","topic/sup","topic/sub","topic/term","topic/keyword","topic/tm","topic/xref","topic/cite","topic/q","topic/filepath","topic/userinput","topic/systemoutput","topic/varname","topic/cmdname","topic/wintitle","topic/uicontrol","topic/menucascade","topic/shortcut"]);function Yl(e){return So(e.attributes||{})}function Ql(e,t,r,o){let i=e.indexOf(">"),n=i>=0?e.slice(0,i):e,a=/ class="/.test(n)?e.replace(/ class="([^"]*)"/,(h,g)=>` class="${g?`${g} profiled`:"profiled"}"`):e.replace(/^<([a-zA-Z][a-zA-Z0-9]*)/,'<$1 class="profiled"');a=a.replace(/^<([a-zA-Z][a-zA-Z0-9]*)/,`<$1 data-profile-keys="${r}"`);let c=/^<([a-zA-Z][a-zA-Z0-9]*)/.exec(a),u=c?c[1]:t,d=`</${u}>`,f=a.lastIndexOf(d);if(f===-1)return a;if(u==="tr"){let h=a.lastIndexOf("</td>",f),g=a.lastIndexOf("</th>",f),x=Math.max(h,g);return x===-1?a:`${a.slice(0,x)}<span class="profiling-label">${o}</span>${a.slice(x)}`}return`${a.slice(0,f)}<span class="profiling-label">${o}</span>${a.slice(f)}`}function On(e,t,r){let o=Yl(t);if(o.length===0)return e;let i=t.baseType?Bn.has(t.baseType):!1,n=o.map(c=>`<span class="profiling-chip">${ke(Mn(c.attr))} <span class="profiling-chip__value">[${ke(c.value)}]</span></span>`).join(""),s=ke(o.map(c=>`${encodeURIComponent(c.attr)}:${encodeURIComponent(c.value)}`).join(","));return!i&&r?Ql(e,r,s,n):`<span class="${i?"profiled profiled--inline":"profiled"}" data-profile-keys="${s}">${e}<span class="profiling-label">${n}</span></span>`}function ke(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Zl(e,t,r){let o=e.indexOf(">"),i=o>=0?e.slice(0,o):e,s=/ title="/.test(i)?"":` data-dita-tagname="${t}"`;return e.replace(/^<([a-zA-Z][a-zA-Z0-9]*)/,`<$1${s} data-line="${r.startLine}" data-end-line="${r.endLine}" data-start-col="${r.startCol}" data-end-col="${r.endCol}"`)}function lr(e,t){return{...e,sourceRange:t,children:e.children?.map(r=>lr(r,t))}}function ko(e,t){let r=Object.fromEntries(Object.entries(e.attributes||{}).filter(([n])=>n!=="conref"&&n!=="conrefend"&&n!=="conkeyref"));if(t.baseType&&t.baseType===e.baseType){let n=t.attributes?.keyref&&!r.keyref?{keyref:t.attributes.keyref}:{};return{...e,children:(t.children||[]).map(s=>lr(s,e.sourceRange)),attributes:{...n,...r}}}let o=lr(t,e.sourceRange),i=Object.fromEntries(Object.entries(o.attributes||{}).filter(([n])=>n!=="conref"&&n!=="conrefend"&&n!=="conkeyref"&&n!=="id"));return{...o,attributes:{...i,...r}}}function Ao(e,t){let r=t.conrefSource?.(e);if(r)return{file:r,line:e.sourceRange.startLine,col:e.sourceRange.startCol}}var Jl=new Set(["table","thead","tbody","tfoot","tr","td","th","colgroup","caption"]),ec=new Set(["td","th"]);function In(e){return(/^<([a-zA-Z][a-zA-Z0-9]*)/.exec(e)?.[1]??"").toLowerCase()}function tc(e,t){let r=In(e);return Jl.has(r)?"cell":t&&Bn.has(t)?"inline":"block"}function rc(e,t,r,o){let i=tc(e,r),s=i!=="cell"||ec.has(In(e))?` tabindex="${o?-1:0}" aria-describedby="dv-conref-jump-hint"`:"",a=`data-conref="${i}" data-conref-file="${ke(t.file)}" data-conref-line="${t.line}" data-conref-col="${t.col}"${s}`;return e.replace(/^<([a-zA-Z][a-zA-Z0-9]*)/,(c,u)=>`<${u} ${a}`)}var oc=10;function Rn(e,t){let r=t.resolveChainHop;if(!r)return e;let o=new Set([e]),i=e;for(let n=1;;n++){if(!i.attributes?.conref&&!i.attributes?.conkeyref)return i;let s=r(i);if(!s)return i;if(o.has(s)||n>=oc)return e;o.add(s),i=s}}function ic(e,t){let r=e.attributes?.conkeyref;if(r&&t.resolveConkeyref&&!t.conrefChain?.has(r)){let s=t.resolveConkeyref(r);if(s){let a=Rn(s,t);return{node:ko(e,a),chainKey:r,mark:Ao(a,t)}}}let o=e.attributes?.conref;if(!o||!t.resolveConref){if(r&&!o&&t.resolveConkeyref&&!t.conrefChain?.has(r)){let s=t.conkeyrefError?.(r);if(s!==void 0)return{node:e,refErrorReason:s,refErrorRef:r}}return{node:e}}if(t.conrefChain?.has(o))return{node:e};let i=t.resolveConref(o);if(!i){let s=t.refError?.(o);return s!==void 0?{node:e,refErrorReason:s,refErrorRef:o}:{node:e}}let n=Rn(i,t);return{node:ko(e,n),chainKey:o,mark:Ao(n,t)}}function nc(e,t,r,o){let i={...be,...t.refErrorTexts},n=e.sourceRange,s=ke(Ct(i.content,o)),a=` title="${ke(r)}" data-line="${n.startLine}" data-end-line="${n.endLine}" data-start-col="${n.startCol}" data-end-col="${n.endCol}"`,c=e.baseType;if(c==="topic/row"||c==="topic/strow")return`<tr class="ref-error-row"><td class="ref-error"${a} colspan="1000">${s}</td></tr>`;if(c==="topic/tbody"||c==="topic/thead"||c==="topic/tgroup"||c==="topic/sthead")return`<tbody class="ref-error-rows"><tr class="ref-error-row"><td class="ref-error"${a} colspan="1000">${s}</td></tr></tbody>`;if(c==="topic/entry"||c==="topic/stentry")return`<td class="ref-error"${a}>${s}</td>`;if(c==="topic/li"||c==="topic/sli")return`<li class="ref-error"${a}>${s}</li>`;let u=St.has(t.parentBaseType||"")?"div":"span";return`<${u} class="ref-error"${a}>${s}</${u}>`}function Pn(e,t,r){if(e.baseType!=="topic/xref"||!r.resolveKeyHref||e.attributes?.href)return e;let o=r.resolveKeyHref(t);return o?{...e,attributes:{...e.attributes,href:o}}:{...e,attributes:{...e.attributes,keyref:t}}}function sc(e,t){let r=e.attributes?.keyref;if(!r||!t.resolveKey)return e;if((e.children||[]).some(s=>s.type==="element"||(s.text||"").trim()!==""))return Pn(e,r,t);let i=t.resolveKey(r);if(!i)return e;let n=Object.fromEntries(Object.entries(e.attributes||{}).filter(([s])=>s!=="keyref"));return{...Pn({...e,attributes:n},r,t),children:[{type:"text",text:i,children:[],sourceRange:e.sourceRange}]}}function $n(e,t,r,o){let i=e.baseType,n=i?ar[i]:void 0,a=(i?Kl(i):!1)?t.headingLevel+1:t.headingLevel,c={...t,headingLevel:a,parentBaseType:i,ownerBaseType:t.parentBaseType,conrefChain:r?new Set([...t.conrefChain||[],r]):t.conrefChain,insideConref:t.insideConref||!!o};if(n){let u=n(e,c,Fn);if(i&&!Gl.has(i)){let d=e.tagName||i.split("/").pop()||i;u=Zl(u,d,e.sourceRange),o&&(u=rc(u,o,i,!!t.insideConref)),u=On(u,e,d)}return u}return On(Fn(e,c),e)}function ac(e,t,r,o){return t.map((i,n)=>{let s=Ao(i,r);if(n===0){let a=ko(e,i);return $n(a,r,o,s)}return cr(lr(i,e.sourceRange),r,s)}).join("")}function lc(e,t){let r=(e.comment||"").replace(/\r\n?/g,`
`).trim();if(!r)return"";let o=St.has(t.parentBaseType||""),i=o?"div":"span",n=o?"dv-comment dv-comment--block":"dv-comment",s=e.sourceRange;return`<${i} class="${n}" data-dita-tagname="comment" data-line="${s.startLine}" data-end-line="${s.endLine}" data-start-col="${s.startCol}" data-end-col="${s.endCol}">`+ke(r)+`</${i}>`}function cr(e,t,r){if(e.type==="text")return ke(e.text||"");if(e.type==="comment")return lc(e,t);let o=e.attributes?.conref,i=e.attributes?.conrefend;if(o&&i&&t.resolveConrefRange&&!t.conrefChain?.has(o)){let a=t.resolveConrefRange(o,i);if(a&&a.length>0)return ac(e,a,t,o)}let n=ic(e,t);if(n.refErrorReason!==void 0)return nc(e,t,n.refErrorRef??o,n.refErrorReason);let s=sc(n.node,t);return $n(s,t,n.chainKey,n.mark??r)}var cc=new Set(["topic/table","topic/tgroup","topic/thead","topic/tbody","topic/row","topic/simpletable","topic/sthead","topic/strow","topic/pre","topic/codeblock","topic/lines","topic/title"]);function Fn(e,t){let r=!!e.baseType&&cc.has(e.baseType),o=(e.children||[]).filter(n=>!(r&&n.type==="comment")),i=Eo(o,e.baseType,t.resolveKey);return o.map((n,s)=>{let a=cr(n,t);return(i[s].before?" ":"")+a+(i[s].after?" ":"")}).join("")}function Co(e,t){return cr(e,t)}function Nn(e){let t=P(e);try{return Ee(t)?hn(t):t}catch{return t}}function _n(e,t){let r=Oe(Nn(e),Nn(t));return r===""?!0:r!==".."&&!r.startsWith(".."+dn())&&!ne(r)}function qn(e,t){return e.some(r=>_n(r,t))}var dc=xe(()=>({roots:void 0}));function ct(e){let t=dc().roots;return t===void 0||qn(t,e)}function ue(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Pt(e,t){return t==null?"":` ${e}="${ue(t)}"`}function ve(e,t){return e.attributes?.[t]}var Vn={chapter:"Chapter",part:"Part",appendix:"Appendix",preface:"Preface",notices:"Notices",draftintro:"Draft Intro",dedication:"Dedication",colophon:"Colophon",bookabstract:"Abstract",amendments:"Amendments",glossaryref:"Glossary"},pc=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];function uc(e){let t="";for(let[r,o]of pc)for(;e>=r;)t+=o,e-=r;return t}var fc=({role:e,ordinal:t})=>t?`${e} ${t}`:e;function Ft(e=fc){let t=[],r=[],o=[],i=(s,a)=>{for(;s.length<=a;)s.push(0);return s[a]++,s.length=a+1,s[a]},n=s=>{t.length=Math.min(t.length,s+1),r.length=Math.min(r.length,s+1),o.length=Math.min(o.length,s+1)};return(s,a)=>{if(!s)return;let c=Vn[s];if(c){if(n(a),s==="chapter")return e({tagName:s,role:c,ordinal:String(i(t,a))});if(s==="part")return e({tagName:s,role:c,ordinal:uc(i(r,a))});if(s==="appendix"){let u=i(o,a),d="",f=u;for(;f>0;)f--,d=String.fromCharCode(65+f%26)+d,f=Math.floor(f/26);return e({tagName:s,role:c,ordinal:d})}return e({tagName:s,role:c})}}}function Ce(e,t){let r=(e.children||[]).filter(a=>a.type==="element"&&a.baseType==="map/map-title");if(r.length===0)return;let o=r.find(a=>a.tagName==="booktitle")||r.find(a=>a.tagName==="mainbooktitle")||r[0],i=(o.children||[]).filter(a=>a.type==="element"&&a.baseType==="map/map-title"),n=i.find(a=>a.tagName==="mainbooktitle")||i[0]||o;return se(n,t).trim()||void 0}function se(e,t){if(e.type==="text")return e.text||"";let r=(e.children||[]).map(o=>se(o,t)).join("");if(!r.trim()&&t){let o=e.attributes?.keyref;if(o){let i=t(o);if(i)return i}}return r}function Hn(e,t,r){for(let o of t){let i=(e.children||[]).find(n=>n.type==="element"&&n.baseType===o);if(i){let n=se(i,r).trim();if(n)return n}}}function zn(e,t){return Lt(e,t).text}function Lt(e,t,r={}){let o=ve(e,"keys"),i=ve(e,"href"),n=(e.children||[]).find(a=>a.type==="element"&&a.baseType==="map/topicmeta");if(n){let a=Hn(n,["map/navtitle","map/linktext"],t);if(a)return{text:a,explicit:!0};let c=r.keywords===!1?void 0:n.children.find(u=>u.type==="element"&&u.baseType==="map/keywords");if(c){let u=Hn(c,["map/keyword"],t);if(u)return{text:u,explicit:!0}}}let s=ve(e,"navtitle");if(s)return{text:s,explicit:!0};if(i){let a=i.replace(/\\/g,"/").split("/"),c=a[a.length-1]||"",u=c.lastIndexOf(".");return{text:u>0?c.substring(0,u):c,explicit:!1}}return o?{text:o,explicit:!1}:{text:"(unnamed)",explicit:!1}}function hc(e){return!!ve(e,"href")}function Oo(e){let t=Pe(e.attributes,{}),r=lt(t);return{boxClass:r?" profiled":"",label:r?`<span class="profiling-label">${To(t)}</span>`:""}}function dt(e,t,r){return(e.children||[]).filter(o=>o.type==="element").map(o=>r(o,t)).join("")}function Do(e,t,r){let o=ve(e,"href")||"",i=ve(e,"keys")||"",n=zn(e,t.resolveKey),s=hc(e),a=t.depth??0,c=t.roleLabel?t.roleLabel(e.tagName,a):e.tagName?Vn[e.tagName]:void 0,u=Pe(e.attributes,t.inheritedProfiling||{}),d={...t,depth:a+1,inheritedProfiling:u},f=dt(e,d,r),h=c?`<span class="map-tree-badge">${ue(c)}</span>`:"",g=lt(u),x=g?Pt("data-profile-keys",g):"",{boxClass:v,label:w}=Oo(e),E=s?'<span class="map-tree-icon map-tree-icon--file" aria-hidden="true">\u{1F4C4}</span>':'<span class="map-tree-icon map-tree-icon--key" aria-hidden="true">\u{1F511}</span>',k=ue(n),F=Pt("data-keys",i),A=o?Pt("data-href",o):"";return s?`<li class="map-tree-item map-tree-item--nav${v}" role="treeitem"${F}${A}${x}>
      <a href="#" class="map-tree-link" data-href="${ue(o)}">${E}${h}<span class="map-tree-label">${k}</span></a>
      ${f?`<ul class="map-tree" role="group">${f}</ul>`:""}
      ${w}
    </li>`:`<li class="map-tree-item map-tree-item--keydef${v}" role="treeitem"${F}${A}${x}>
    ${E}${h}<span class="map-tree-label map-tree-label--keydef">${k}</span>
    ${f?`<ul class="map-tree" role="group">${f}</ul>`:""}
    ${w}
  </li>`}function mc(e,t){let r=(e.children||[]).filter(n=>n.type==="element"&&n.baseType==="map/map-title");if(r.length===0)return`<h1 class="map-title">${ue(se(e,t.resolveKey).trim())}</h1>`;let o=r.find(n=>n.tagName==="mainbooktitle")||r[0],i=r.filter(n=>n!==o).map(n=>se(n,t.resolveKey).trim()).filter(n=>n).map(n=>`<p class="book-subtitle">${ue(n)}</p>`).join("");return`<div class="book-titlepage"><h1 class="map-title">${ue(se(o,t.resolveKey).trim())}</h1>${i}</div>`}var gc={"map/map":(e,t,r)=>{let o=e.children.find(u=>u.type==="element"&&u.baseType==="map/map-title"),i=o?mc(o,t):"",n=e.children.filter(u=>u.type!=="element"||u.baseType!=="map/map-title"),s=Pe(e.attributes,t.inheritedProfiling||{}),a={...t,inheritedProfiling:s},c=n.filter(u=>u.type==="element").map(u=>r(u,a)).join("");return`<div class="ditamap-container">
      ${i}
      <ul class="map-tree" role="tree" aria-label="${ue(t.treeLabel||"Document outline")}">${c}</ul>
    </div>`},"map/map-title":(e,t,r)=>`<h1 class="map-title">${ue(se(e,t.resolveKey))}</h1>`,"map/topicref":Do,"map/topichead":(e,t,r)=>{let o=zn(e,t.resolveKey),i=Pe(e.attributes,t.inheritedProfiling||{}),n={...t,depth:(t.depth??0)+1,inheritedProfiling:i},s=dt(e,n,r),a=lt(i),c=a?Pt("data-profile-keys",a):"",{boxClass:u,label:d}=Oo(e);return`<li class="map-tree-item map-tree-item--head${u}" role="treeitem"${c}>
      <span class="map-tree-label map-tree-label--head">${ue(o)}</span>
      ${s?`<ul class="map-tree" role="group">${s}</ul>`:""}
      ${d}
    </li>`},"map/topicgroup":(e,t,r)=>{let o=Pe(e.attributes,t.inheritedProfiling||{}),i={...t,inheritedProfiling:o};return`<li class="map-tree-item map-tree-item--group" role="none">
      <ul class="map-tree" role="group">${dt(e,i,r)}</ul>
    </li>`},"map/bookmap-structural":(e,t,r)=>{let o=e.tagName?e.tagName.charAt(0).toUpperCase()+e.tagName.slice(1):"(unnamed)",i=Pe(e.attributes,t.inheritedProfiling||{}),n={...t,inheritedProfiling:i},s=dt(e,n,r),a=lt(i),c=a?Pt("data-profile-keys",a):"",{boxClass:u,label:d}=Oo(e);return`<li class="map-tree-item map-tree-item--structural${u}" role="treeitem"${c}>
      <span class="map-tree-label map-tree-label--structural">${ue(o)}</span>
      ${s?`<ul class="map-tree" role="group">${s}</ul>`:""}
      ${d}
    </li>`},"map/keydef":Do,"map/reltable":(e,t,r)=>`<div class="map-reltable"><h2 class="map-reltable-title">Related Information</h2>
      <table class="map-reltable-table"><tbody>${e.children.filter(n=>n.type==="element"&&(n.baseType==="map/relheader"||n.baseType==="map/relrow")).map(n=>r(n,t)).join("")}</tbody></table>
    </div>`,"map/relheader":(e,t)=>`<tr class="relheader">${e.children.filter(o=>o.type==="element"&&o.baseType==="map/relcolspec").map(o=>{let i=ve(o,"navtitle")||se(o,t.resolveKey).trim();return ue(i)}).map(o=>`<th>${o}</th>`).join("")}</tr>`,"map/relrow":(e,t,r)=>`<tr class="relrow">${e.children.filter(i=>i.type==="element"&&i.baseType==="map/relcell").map(i=>r(i,t)).map(i=>`<td>${i}</td>`).join("")}</tr>`,"map/relcell":(e,t,r)=>`<span class="relcell-content"><ul class="map-tree map-tree--inline">${dt(e,t,r)}</ul></span>`,"map/relcolspec":()=>"","map/topicmeta":()=>"","map/linktext":()=>"","map/navtitle":()=>"","map/shortdesc":()=>"","map/keywords":()=>"","map/keyword":()=>"","map/anchor":()=>"","map/navref":()=>"","map/mapref":Do};function bc(e,t){return!(!e||e.startsWith("#")||t==="external"||t==="peer"||/^[a-z][a-z0-9+.-]*:/i.test(e)||ne(e))}function pt(e){if(e.type!=="element")return!1;let t=e.baseType;if(t!=="map/topicref"&&t!=="map/keydef"&&t!=="map/mapref")return!1;let r=e.attributes?.href;return!r||!bc(r,e.attributes?.scope)?!1:r.split("#")[0].toLowerCase().endsWith(".ditamap")||e.attributes?.format==="ditamap"}function Rt(e,t,r,o,i,n="normal",s=[[]]){if(e.type!=="element")return;let a=e.baseType,c=ve(e,"keyscope"),u=c?s.flatMap(h=>c.trim().split(/\s+/).filter(Boolean).map(g=>h.concat(g))):s;if(a==="map/reltable")return;if(pt(e)){for(let h of e.children||[])Rt(h,t,r,o,i,n,u);return}let d=ve(e,"processing-role"),f=d==="resource-only"?"resource-only":d==="normal"?"normal":a==="map/keydef"?"resource-only":n;if(a==="map/topicref"||a==="map/keydef"||a==="map/mapref"||a==="map/topichead"){let h=ve(e,"href"),g=ve(e,"keys"),x=Lt(e,o);r.push({href:h,displayName:x.text,displayNameExplicit:x.explicit,depth:t,keys:g,role:f==="resource-only"?void 0:i(e.tagName,t),resourceOnly:f==="resource-only",scopeChains:u});for(let v of e.children||[])Rt(v,t+1,r,o,i,f,u)}else if(a==="map/topicgroup"||a==="map/bookmap-structural")for(let h of e.children||[])Rt(h,t,r,o,i,f,u);else for(let h of e.children||[])Rt(h,t,r,o,i,f,u)}function Mt(e,t,r){let o=[],i=Ft(r);for(let n of e.children||[])Rt(n,0,o,t,i);return o}function Ro(e,t){function r(i,n){if(i.type==="text")return"";let s=i.baseType,a=s?gc[s]:void 0;return a?a(i,n,r):dt(i,n,r)}let o={docDir:t.docDir,resolveKey:t.resolveKey,roleLabel:Ft(t.roleFormat),depth:0,treeLabel:t.treeLabel};return r(e,o)}var Un=xe(()=>({overlay:new Map,revision:0,recorder:void 0}));function Wn(e){let t=st(e).replace(/\\/g,"/");return Jt()?t:t.toLowerCase()}function ce(e,t="utf-8"){let r=Wn(e),o=Un();o.recorder?.add(r);let i=o.overlay.get(r);return i?i.text:pn(e)}function dr(e){let t=Un().overlay.get(Wn(e));if(t)return`dirty:${t.rev}`;let r=at(e);return r?`${r.mtimeMs}:${r.size}`:"?"}var vc=65536;function yc(e,t){try{return un(e,t)}catch{return}}function pr(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function Po(e,t,r){let o="";for(let i=t;i<r&&i<e.length;i++)o+=String.fromCharCode(e[i]&127);return o}function wc(e){if(e.length<24)return;let t=pr(e);if(!(t.getUint32(0)!==2303741511||t.getUint32(4)!==218765834)&&Po(e,12,16)==="IHDR")return{width:t.getUint32(16),height:t.getUint32(20)}}function xc(e){if(e.length<10)return;let t=Po(e,0,6);if(t!=="GIF87a"&&t!=="GIF89a")return;let r=pr(e);return{width:r.getUint16(6,!0),height:r.getUint16(8,!0)}}function Ec(e){if(e.length<26||Po(e,0,2)!=="BM")return;let t=pr(e),r=t.getInt32(18,!0),o=t.getInt32(22,!0);return{width:Math.abs(r),height:Math.abs(o)}}function jn(e){if(e.length<4)return;let t=pr(e);if(t.getUint16(0)!==65496)return;let r=2;for(;r+4<=e.length;){if(e[r]!==255){r++;continue}let o=e[r+1];if(o===216||o===1||o>=208&&o<=215){r+=2;continue}if(r+4>e.length)break;let i=t.getUint16(r+2);if(o>=192&&o<=207&&o!==196&&o!==200&&o!==204)return r+9>e.length?void 0:{height:t.getUint16(r+5),width:t.getUint16(r+7)};if(o===218)return;r+=2+i}}function kc(e){let r=new TextDecoder("utf-8",{ignoreBOM:!0}).decode(e).match(/<svg\b[^>]*>/);if(!r)return;let o=r[0],i=o.match(/\bwidth="([\d.]+)(?:px)?"/),n=o.match(/\bheight="([\d.]+)(?:px)?"/);if(i&&n){let a=parseFloat(i[1]),c=parseFloat(n[1]);if(a>0&&c>0)return{width:a,height:c}}let s=o.match(/\bviewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*"/);if(s){let a=parseFloat(s[1]),c=parseFloat(s[2]);if(a>0&&c>0)return{width:a,height:c}}}var Ac={".png":wc,".gif":xc,".bmp":Ec,".jpg":jn,".jpeg":jn,".svg":kc},Fe=xe(()=>new Map),Gn=1e3;function Fo(e){let t=at(e);if(!t){Fe().delete(e);return}let r=t.mtimeMs,o=Fe().get(e);if(o&&o.mtimeMs===r)return Fe().delete(e),Fe().set(e,o),o.dimensions;let i=Ac[cn(e).toLowerCase()],n;if(i){let s=yc(e,vc);if(s)try{n=i(s)}catch{n=void 0}}if(Fe().size>=Gn){let s=Fe().keys().next().value;s!==void 0&&Fe().delete(s)}return Fe().set(e,{mtimeMs:r,dimensions:n}),n}function ze(e){let t=new Map,r=new WeakMap;function o(d,f){r.set(d,f)}function i(d){return r.get(d)}function n(d){return s(P(e,D(d)))}function s(d){if(ct(d)){if(t.has(d))return t.get(d);if(!Ee(d)){t.set(d,void 0);return}try{let f=ce(d,"utf-8"),h=/\.ditamap$/i.test(d)?Z(W(f)):Se(W(f));return t.set(d,h.root),h.root}catch{t.set(d,void 0);return}}}function a(d,f){if(d.attributes?.id===f)return d;for(let h of d.children||[]){let g=a(h,f);if(g)return g}}function c(d,f,h){let g=a(d,f);if(!g)return;let x=(g.children||[]).find(v=>v.type==="element"&&v.baseType==="topic/title");if(x)return se(x,h)}function u(){return[...t.keys()]}return Qt({loadFile:n,loadAbsPath:s,findElementById:a,findTitleOfElement:c,touchedFiles:u,noteOrigin:o,originOf:i})}function Lo(e,t,r){let o=r??ze(e);return Ve((i,n)=>{let s=i.indexOf("#");if(s<0)return;let a=i.substring(0,s),u=i.substring(s+1).split("/"),d=u.length>1?u[1]:u[0];if(!d)return;let f=n?o.originOf(n):void 0;if(n&&!f)return;let h=f?f.root:t,g=f?.file;if(!a){if(!h)return;let k=o.findElementById(h,d);return k&&o.noteOrigin(k,{file:g,root:h}),k}let x=g?ee(g):e,v=P(x,D(a)),w=o.loadAbsPath(v);if(!w)return;let E=o.findElementById(w,d);if(E)return o.noteOrigin(E,{file:v,root:w}),E})}function Mo(e,t,r){let o=r??ze(e);function i(s){let a=s.indexOf("#");if(a<0)return;let c=s.substring(0,a),d=s.substring(a+1).replace(/^\.\/+/,"").split("/"),f=d.length>1?d[1]:d[0];if(!c)return t?{root:t,id:f}:void 0;let h=o.loadFile(c);if(h)return{root:h,id:f,file:P(e,D(c))}}function n(s,a,c){if(s.attributes?.id===a&&c)return{el:s,parent:c};for(let u of s.children||[]){let d=n(u,a,s);if(d)return d}}return Ve((s,a)=>{let c=i(s),u=i(a);if(!c||!u)return;let d=n(c.root,c.id,void 0),f=n(u.root,u.id,void 0);if(!d||!f||d.parent!==f.parent)return;let h=(d.parent.children||[]).filter(w=>w.type==="element"),g=h.indexOf(d.el),x=h.indexOf(f.el);if(g<0||x<0||x<g)return;let v=h.slice(g,x+1);for(let w of v)o.noteOrigin(w,{file:c.file,root:c.root});return v})}function Bo(e,t,r,o=be){let i=r??ze(e);return Ve(n=>{if(!n)return;let s=n.indexOf("#"),a=s>=0?n.substring(0,s):n,c=s>=0?n.substring(s+1).replace(/^\.\/+/,""):"",u=c.split("/"),d=u.length>1?u[1]:u[0];if(or(a))return;if(!a)return!c||!d||!t||i.findElementById(t,d)?void 0:o.missingId;if(s<0&&!/\.(dita|xml|ditamap)$/i.test(a))return;let f=P(e,D(a)),h=i.loadAbsPath(f);if(!h)return Ee(f)?ct(f)?o.parseError:o.outsideWorkspace??be.outsideWorkspace:o.missingFile;if(d)return i.findElementById(h,d)?void 0:o.missingId})}function Io(e,t,r){let o=t??ze(e);return Ve(i=>{if(!i||Re.test(i)||ne(i))return;let n=i.indexOf("#");if(n<0){if(!/\.(dita|xml|ditamap)$/i.test(i))return;let d=o.loadFile(i);if(!d)return;if(/\.ditamap$/i.test(i))return Ce(d,r);let f=(d.children||[]).find(h=>h.type==="element"&&h.baseType==="topic/title");return f?se(f,r):void 0}let s=i.substring(0,n),c=i.substring(n+1).split("/")[0],u=o.loadFile(s);if(u)return o.findTitleOfElement(u,c,r)})}var Kn={note:"Note",notice:"Notice",warning:"Warning",danger:"Danger",important:"Important",tip:"Tip",restriction:"Restriction",attention:"Attention",caution:"Caution",fastpath:"Fastpath",remember:"Remember",trouble:"Trouble"},Xn={note:"\u6CE8",notice:"\u6CE8\u610F",warning:"\u8B66\u544A",danger:"\u5371\u9669",important:"\u91CD\u8981",tip:"\u63D0\u793A",restriction:"\u9650\u5236",attention:"\u7559\u610F",caution:"\u5C0F\u5FC3",fastpath:"\u6377\u5F84",remember:"\u5207\u8BB0",trouble:"\u6545\u969C\u6392\u9664"};function $o(e,t){return(e.attributes?.["xml:lang"]||t||"").startsWith("zh")?Xn:Kn}function No(e,t){return(e.attributes?.["xml:lang"]||t||"").startsWith("zh")?"\u7D22\u5F15":"Index"}function _o(e,t){return(e.attributes?.["xml:lang"]||t||"").startsWith("zh")?"\u8BC4\u8BBA\u8005":"Comment"}function qo(e,t){return(e.attributes?.["xml:lang"]||t||"").startsWith("zh")?{time:"\u65F6\u95F4",disposition:"\u5904\u7F6E"}:{time:"time",disposition:"disposition"}}function Ho(e,t){return Ve(r=>{if(!r||Re.test(r)||ne(r))return;let o=r.split("#")[0];if(!o)return;let i=P(e,D(o));return t.has(i)?i:void 0})}function D(e){if(!e.includes("%"))return e;try{return decodeURIComponent(e)}catch{return e}}function Tc(e,t){return!(!e||e.startsWith("#")||t==="external"||t==="peer"||Re.test(e)||ne(e))}function Yn(e,t,r){if(e.type!=="element")return;let o=e.attributes?.href;if(o&&e.attributes&&Tc(o,e.attributes.scope)){let i=o.indexOf("#"),n=i>=0?o.substring(0,i):o,s=i>=0?o.substring(i):"";if(n){let a=P(t,n);e.attributes.href=st(Oe(r,a)).replace(/\\/g,"/")+s}}for(let i of e.children||[])Yn(i,t,r)}function ye(e,t,r=ce,o){if(e.type==="element"){if(pt(e)){let i=e.attributes.href,n=P(t,D(i.split("#")[0]));if(o||(o=new Set),!o.has(n)){o.add(n);try{let s=r(n,"utf-8"),c=(Z(W(s)).root.children||[]).filter(u=>u.type==="element");if(c.length>0){let u=ee(n);if(u!==P(t))for(let d of c)Yn(d,u,t);e.children||(e.children=[]),e.children.push(...c)}}catch{}for(let s of e.children||[])ye(s,t,r,o);o.delete(n);return}}for(let i of e.children||[])ye(i,t,r,o)}}function Vo(e){return e.type==="text"?e.text||"":(e.children||[]).map(Vo).join("")}function Sc(e,t){for(let r of t){let o=(e.children||[]).find(n=>n.type==="element"&&n.baseType===r);if(o){let n=Vo(o).trim();if(n)return n}let i=(e.children||[]).find(n=>n.type==="element"&&n.baseType==="map/keywords");if(i){let n=(i.children||[]).find(s=>s.type==="element"&&s.baseType===r);if(n){let s=Vo(n).trim();if(s)return s}}}}function Cc(e){let t=(e.children||[]).find(r=>r.type==="element"&&r.baseType==="map/topicmeta");if(t)return Sc(t,["map/keyword","map/linktext","map/navtitle","map/shortdesc"])}function Qn(e){return e.split(/\s+/).filter(Boolean)}function Zn(e,t){let r=[e];for(let o=0;o<t.length;o++)r.push(t.slice(o).join(".")+"."+e);return r}function Jn(e,t){let r=new Set([e]);for(let o of t)for(let i of Zn(e,o))r.add(i);return[...r]}function zo(e,t){return`${e}\0${t}`}function ur(e,t,r){let o=e.split(".");for(let i of t)for(let n=i.length;n>=0;n--){let s=i.slice(0,n);for(let a=0;a<o.length;a++){let c=s.concat(o.slice(0,a)).join("/"),u=r.get(zo(c,o.slice(a).join(".")));if(u!==void 0)return u}}}function fr(){return{values:new Map,defs:new Map,topicScopes:new Map}}function es(e){let t=P(e);return Jt()?t:t.toLowerCase()}function ts(e,t){return e.topicScopes.get(es(t))}function Dc(e,t,r){let o=es(t),i=e.topicScopes.get(o),n=JSON.stringify(r);i?i.some(s=>JSON.stringify(s)===n)||i.push(r):e.topicScopes.set(o,[r])}function rs(e,t){return ts(e,t)?.[0]??[[]]}function Oc(e,t){return!e||t==="external"||/^[a-z][a-z0-9+.-]*:/i.test(e)?void 0:e.split("#")[0]||void 0}function os(e,t,r,o,i){let n=r(e,"utf-8"),a=Z(W(n)).root,c=ee(e);ye(a,c,r);function u(d,f){if(d.type!=="element")return;let h=d.baseType,g=f,x=d.attributes?.keyscope;if(x){let v=Qn(x);v.length&&(g=g.flatMap(w=>v.map(E=>w.concat(E))))}if((h==="map/topicref"||h==="map/keydef")&&d.attributes?.keys){let v=Cc(d);for(let w of Qn(d.attributes.keys)){for(let E of Jn(w,g))t.has(E)||(t.set(E,v||w),o?.set(E,{href:d.attributes?.href,baseDir:c}));if(i)for(let E of g){let k=zo(E.join("/"),w);i.values.has(k)||(i.values.set(k,v||w),i.defs.set(k,{href:d.attributes?.href,baseDir:c}))}}}if(i&&h==="map/topicref"&&!pt(d)){let v=Oc(d.attributes?.href,d.attributes?.scope);v&&Dc(i,P(c,D(v)),g)}for(let v of d.children||[])u(v,g)}for(let d of a.children||[])u(d,[[]])}function Uo(e){return e!==void 0&&dr(e)!=="?"}function is(e,t){return Uo(e)?[e]:t()}function Wo(e,t,r,o=()=>{}){let i=[],n=(f,h)=>(i.push(f),r(f,h)),s=is(e,()=>t),a="none";e!==void 0&&(i.push(e),a=Uo(e)?"active":"missing");let c=new Map,u=new Map,d=fr();for(let f of s)try{os(f,c,n,u,d)}catch(h){o(f,h)}return Rc(c,u),Pc(c,d),{keys:c,defs:u,scopes:d,files:[...new Set(i)],status:a}}var ns=new WeakMap;function Rc(e,t){ns.set(e,t)}function Bt(e){return ns.get(e)}var ss=new WeakMap;function Pc(e,t){ss.set(e,t)}function jo(e){return ss.get(e)}function as(e){let t=e.split("/").filter(i=>i!==""),r=t[0],o=t.length>1?t[t.length-1]:void 0;return{keyName:r,elementId:o}}function ls(e){let t=e.indexOf("#");if(t<0)return;let r=e.slice(t+1).split("/").filter(i=>i!=="");if(r.length===0)return;let o=r[r.length-1];try{return decodeURIComponent(o)}catch{return o}}function Go(e,t){if(e.attributes?.id===t)return e;for(let r of e.children||[]){let o=Go(r,t);if(o)return o}}function Ko(e,t,r){if(!e)return;let{keyName:o,elementId:i}=as(e);if(!o)return;let n=t.get(o);if(!n||!n.href)return;let s=r(n.baseDir,n.href);if(!s)return;let a=i??ls(n.href);return a?Go(s,a):s}function cs(e,t,r,o,i=()=>!0){let{keyName:n,elementId:s}=as(e);if(!n)return;let a=t.get(n);if(!a||!a.href)return"missingKey";if(or(a.href.split("#")[0]))return;let c=r(a.baseDir,a.href);if(!c)return o(a.baseDir,a.href)?i(a.baseDir,a.href)?"parseError":"outsideWorkspace":"missingFile";let u=s??ls(a.href);if(u)return Go(c,u)?void 0:"missingId"}function Xo(e){let{docDir:t,ownRoot:r,titleMap:o,keyMap:i,asWebviewUri:n,headingLevel:s,uiLanguage:a}=e,c=ze(t),u=Lo(t,r,c),d=Mo(t,r,c),f=Io(t,c),h=jo(i),g=h?e.keyScope??(e.docFile?rs(h,e.docFile):void 0):void 0,v={headingLevel:s,asWebviewUri:n,documentDir:t,resolveTitle:A=>o.get(A)||f(A),resolveKey:A=>h&&g?ur(A,g,h.values):i.get(A),resolveConref:A=>u(A),resolveConrefRange:(A,S)=>d(A,S),noteLabels:$o(r,a),draftCommentLabel:_o(r,a),draftCommentMeta:qo(r,a),suppressIndexterm:e.suppressIndexterm,suppressDraftComment:e.suppressDraftComment,getImageDimensions:A=>{try{let S=P(t,D(A));return e.collectDependencies?.add(S),Fo(S)}catch{return}}};if(e.markConrefs&&e.docFile){let A=e.docFile;v.conrefSource=S=>c.originOf(S)?.file??A}if(e.includeIndexLabel&&(v.indexLabel=No(r,a)),e.bookMembers&&(v.isInCurrentBook=Ho(t,e.bookMembers)),e.clickableExternalXrefs&&(v.clickableExternalXrefs=!0),e.refErrors){let A={...be,...e.refErrorTexts};v.refErrorTexts=A,v.refError=Bo(t,r,c,A)}let w,E=e.keyDefs??Bt(i),k=E&&!e.keyDefs&&h&&g?{get:A=>ur(A,g,h.defs)}:E;if(k&&E&&E.size>0){v.resolveKeyHref=S=>{let I=k.get(S);if(!I?.href)return;let T=I.href;if(Re.test(T)||ne(T))return T;let R=T.indexOf("#"),m=R>=0?T.slice(0,R):T,N=R>=0?T.slice(R):"";if(!m)return N||void 0;let _=P(I.baseDir,D(m));return Oe(t,_).replace(/\\/g,"/")+N};let A=(S,I)=>{let T=P(S,D(I.split("#")[0]));return e.collectDependencies?.add(T),c.loadAbsPath(T)};if(v.resolveConkeyref=S=>{let I=Ko(S,k,(T,R)=>{let m=P(T,D(R.split("#")[0])),N=A(T,R);return N&&(w={file:m,root:N}),N});return I&&w&&c.noteOrigin(I,w),I},e.refErrors){let S={...be,...e.refErrorTexts};v.conkeyrefError=I=>{let T=cs(I,k,A,(R,m)=>Ee(P(R,D(m.split("#")[0]))),(R,m)=>ct(P(R,D(m.split("#")[0]))));return T===void 0?void 0:S[T]}}}v.resolveChainHop=A=>{let S=A.attributes?.conkeyref;if(S&&v.resolveConkeyref){w=void 0;let T=v.resolveConkeyref(S);if(T)return T}let I=A.attributes?.conref;return I?u(I,A):void 0};let F=Object.values(e).filter(A=>typeof A=="function");return{ctx:Qt(v,F),touchedFiles:()=>c.touchedFiles()}}function hr(e){return e.type==="text"?e.text||"":(e.children||[]).map(hr).join("")}function ds(e){let t=new Map;function r(o){if(o.type==="element"){let i=o.attributes?.id;if(i){let n=(o.children||[]).find(s=>s.type==="element"&&s.baseType==="topic/title");n&&t.set(i,hr(n))}for(let n of o.children||[])r(n)}}return r(e),t}function Ue(e){let{xml:t,docDir:r,keyMap:o,asWebviewUri:i,headingLevel:n,uiLanguage:s,suppressIndexterm:a,suppressDraftComment:c,collectDependencies:u,bookMembers:d,clickableExternalXrefs:f,docFile:h,markConrefs:g,refErrors:x,refErrorTexts:v,keyScope:w}=e;try{let E=W(t),k=Se(E),F=ds(k.root),{ctx:A,touchedFiles:S}=Xo({docDir:r,ownRoot:k.root,titleMap:F,keyMap:o,asWebviewUri:i,headingLevel:n,uiLanguage:s,includeIndexLabel:!0,suppressIndexterm:a,suppressDraftComment:c,bookMembers:d,clickableExternalXrefs:f,collectDependencies:u,docFile:h,markConrefs:g,refErrors:x,refErrorTexts:v,keyScope:w}),I=Co(k.root,A);if(u)for(let m of S())u.add(m);let T=(k.root.children||[]).find(m=>m.type==="element"&&m.baseType==="topic/title"),R=T?hr(T):void 0;return{doc:k,html:I,title:R}}catch(E){return{html:"",error:`Error rendering topic: ${E instanceof Error?E.message:String(E)}`}}}function Yo(e,t,r){let o=[],i=new Set,n=e;for(;n.length>=t.length;){if(ps(n,o,i),r&&o.length>0)return o;let s=ee(n);if(s===n)break;n=s}return o}function ps(e,t,r){if(r.has(e))return;r.add(e);let o;try{o=fn(e)}catch(i){console.warn(`Failed to read directory ${e}:`,i instanceof Error?i.message:i);return}for(let i of o){let n=Zt(e,i.name);i.isDirectory?ps(n,t,r):i.name.toLowerCase().endsWith(".ditamap")&&t.push(n)}}var us=32*1024*1024,pf=xe(()=>({entries:new Map,bytes:0,budget:us}));function It(e,t){let r=Yo(ee(e),t.root,t.nearestOnly??!0);return Wo(void 0,r,ce,t.onError)}var Lc=new Set(["href","conref","conkeyref","keyref"]),Mc=/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>/g;function Bc(e){return!e.includes("<!")&&!e.includes("<?")?e:e.replace(Mc,t=>t.replace(/[^\r\n]/g," "))}var fs=/<([A-Za-z][\w.-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g,mr=/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;function Jo(e,t=Lc){let r=[],o=Bc(e);fs.lastIndex=0;let i;for(;(i=fs.exec(o))!==null;){let n=i[1],s=i[2];if(!s)continue;let a=i.index+1+n.length,c,u;mr.lastIndex=0;let d;for(;(d=mr.exec(s))!==null;){let f=d[2]??d[3];d[1]==="scope"?c=f:d[1]==="format"&&(u=f)}for(mr.lastIndex=0;(d=mr.exec(s))!==null;){if(!t.has(d[1]))continue;let f=d[0].indexOf("=")+1+(d[0].slice(d[0].indexOf("=")+1).match(/["']/)?.index??0),h=a+d.index+f+1,g=d[2]??d[3];r.push({attr:d[1],value:g,valueStart:h,valueEnd:h+g.length,tagName:n,scope:c,format:u})}}return r}function ms(e){return e.replace(/^\.\/+/,"")}function We(e){let t=ms(e),r=t.indexOf("/");return r>=0?{topicId:t.substring(0,r),elementId:t.substring(r+1)}:{topicId:void 0,elementId:t}}function je(e){let t=[],r=/\bid\s*=\s*"([^"]+)"/g,o;for(;(o=r.exec(e))!==null;)t.push(o[1]);return t}function ei(e,t){let r=0,o=0;for(let i=0;i<t&&i<e.length;i++)e.charCodeAt(i)===10&&(r++,o=i+1);return{line:r,col:t-o}}function ti(e,t){let r=e.lastIndexOf("<",t-1);if(r<0)return{kind:"none"};let o=e.substring(r,t);if(o.includes(">")||o.startsWith("<!")||o.startsWith("<?"))return{kind:"none"};let i=/^<(\/?)([\w.-]*)$/.exec(o);if(i)return{kind:"tag",prefix:i[2],closing:i[1]==="/"};let n=/^<\/?([\w.-]+)/.exec(o),s=n?n[1]:void 0,a=/([\w:.-]+)\s*=\s*"([^"]*)$/.exec(o);if(a)return{kind:"attrValue",tagName:s,attrName:a[1],prefix:a[2],valueStart:t-a[2].length};if(/[\s"']([\w:.-]*)$/.test(o)){let c=/([\w:.-]*)$/.exec(o);return{kind:"attrName",tagName:s,prefix:c?c[1]:""}}return{kind:"none"}}function gr(e){let t=e.replace(/<!--[\s\S]*?-->/g," ").replace(/<!\[CDATA\[[\s\S]*?\]\]>/g," ").replace(/<\?[\s\S]*?\?>/g," ").replace(/<![^>]*>/g," "),r=[],o=/<(\/?)([A-Za-z][\w.-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g,i;for(;(i=o.exec(t))!==null;)if(i[1]){let n=r.lastIndexOf(i[2]);n>=0&&(r.length=n)}else/\/\s*$/.test(i[3])||r.push(i[2]);return r[r.length-1]}var Ic=["id","conref","conkeyref","keyref","outputclass","props","audience","platform","product","otherprops","deliveryTarget","rev","importance","translate","xml:lang"],ut=["href","keys","keyref","navtitle","format","scope","processing-role","toc","type","collection-type"],$c={xref:["href","format","scope","type"],link:["href","format","scope","type"],image:["href","height","width","placement","align","scale"],note:["type","othertype"],topicref:ut,keydef:["keys","href","format","scope","processing-role"],mapref:["href","format","processing-role"],chapter:ut,part:ut,appendix:ut,preface:ut,glossaryref:ut,topichead:["navtitle","collection-type"],table:["frame","colsep","rowsep","pgwide"],tgroup:["cols"],colspec:["colname","colwidth","colnum"],entry:["colname","namest","nameend","morerows","valign","align"],codeblock:["outputclass","scale"],ph:["keyref"],keyword:["keyref"],term:["keyref"],lq:["href","reftitle"],fig:["frame","expanse"],section:["spectitle"]};function ri(e){let r=[...e?$c[e]||[]:[]];for(let o of Ic)r.includes(o)||r.push(o);return r}function oi(e){return e.type==="text"?e.text||"":(e.children||[]).map(oi).join("")}function Qo(e){let t=(e.children||[]).find(o=>o.type==="element"&&o.baseType==="topic/title");return t&&oi(t).trim()||void 0}var Nc=new Set(["topic","concept","task","reference","glossentry","glossgroup","troubleshooting"]);function hs(e){return e.baseType==="topic/topic"||!!e.tagName&&Nc.has(e.tagName)}function ii(e){function t(r){let o=[];for(let i of r.children||[]){if(i.type!=="element")continue;let n=i.baseType;hs(i)?o.push({name:Qo(i)||i.attributes?.id||"(topic)",detail:i.tagName,kind:"topic",range:i.sourceRange,children:t(i)}):n==="topic/section"||n==="topic/example"?o.push({name:Qo(i)||(n==="topic/example"?"(example)":"(section)"),detail:i.tagName,kind:"section",range:i.sourceRange,children:t(i)}):o.push(...t(i))}return o}return hs(e)?[{name:Qo(e)||e.attributes?.id||"(topic)",detail:e.tagName,kind:"topic",range:e.sourceRange,children:t(e)}]:t(e)}function Zo(e){let t=(e.children||[]).find(n=>n.type==="element"&&n.baseType==="map/topicmeta");if(t)for(let n of["map/navtitle","map/linktext"]){let s=(t.children||[]).find(a=>a.type==="element"&&a.baseType===n);if(s){let a=oi(s).trim();if(a)return a}}let r=e.attributes?.navtitle;if(r)return r;let o=e.attributes?.href;if(o)return o;let i=e.attributes?.keys;return i||"(unnamed)"}function ni(e,t){let r=Ft(t);function o(i,n){let s=[];for(let a of i.children||[]){if(a.type!=="element")continue;let c=a.baseType;if(c==="map/topicref"||c==="map/mapref"){let u=r(a.tagName,n);s.push({name:Zo(a),detail:u||a.tagName,kind:"ref",range:a.sourceRange,children:o(a,n+1)})}else if(c==="map/keydef")s.push({name:a.attributes?.keys||"(keydef)",detail:a.tagName,kind:"keydef",range:a.sourceRange,children:o(a,n+1)});else if(c==="map/topichead")s.push({name:Zo(a),detail:a.tagName,kind:"head",range:a.sourceRange,children:o(a,n+1)});else if(c==="map/bookmap-structural")s.push({name:a.tagName||"(container)",kind:"structural",range:a.sourceRange,children:o(a,n)});else{if(c==="map/reltable")continue;s.push(...o(a,n))}}return s}return o(e,0)}var Ge=["ph","codeph","keyword","term","xref","b","i","u","tt","sup","sub","uicontrol","menucascade","userinput","systemoutput","varname","filepath","cmdname","apiname","parmname","option","image","q","indexterm","fn","data","tm","cite","abbreviated-form","xmlelement","xmlatt","msgph","wintitle","shortcut","synph"],Ke=["p","ul","ol","dl","note","table","simpletable","fig","codeblock","pre","lines","lq","sl","image","object","div","hazardstatement","draft-comment","required-cleanup","foreign","data"],si=["p","section","example","ul","ol","dl","note","table","simpletable","fig","codeblock","pre","lines","lq","sl","image","div","bodydiv","sectiondiv","hazardstatement","object","foreign","data","draft-comment","required-cleanup","fn","indexterm"],Le=[...new Set([...Ke,...Ge])],gs=["title",...Ke],$t=["title","titlealts","shortdesc","abstract","prolog"],Nt=["topicmeta","topicref","keydef","mapref","topicgroup","topichead"],bs={concept:[...$t,"conbody","related-links"],task:[...$t,"taskbody","related-links"],reference:[...$t,"refbody","related-links"],topic:[...$t,"body","related-links"],glossentry:["glossterm","glossdef","glossBody","prolog"],troubleshooting:[...$t,"troublebody","related-links"],body:si,conbody:si,refbody:["section","refsyn","properties","table","simpletable","example","dl","p","ul","ol","note","codeblock"],taskbody:["prereq","context","steps","steps-unordered","steps-informal","result","example","postreq","section"],troublebody:["condition","troubleSolution","section","example"],section:gs,example:gs,sectiondiv:Ke,bodydiv:si,div:Le,prereq:Ke,context:Ke,result:Ke,postreq:Ke,steps:["step","stepsection"],"steps-unordered":["step","stepsection"],step:["cmd","info","substeps","stepxmp","choices","choicetable","stepresult","steptroubleshooting","tutorialinfo"],substeps:["substep"],substep:["cmd","info","stepxmp","choices","choicetable","stepresult"],choices:["choice"],ul:["li"],ol:["li"],sl:["sli"],dl:["dlhead","dlentry"],dlentry:["dt","dd"],dlhead:["dthd","ddhd"],li:Le,dd:Le,sli:Ge,table:["title","desc","tgroup"],tgroup:["colspec","thead","tbody"],thead:["row"],tbody:["row"],row:["entry"],entry:Le,simpletable:["sthead","strow"],sthead:["stentry"],strow:["stentry"],stentry:Le,fig:["title","desc","image","figgroup","codeblock","pre","lines","simpletable","table"],note:Le,p:Ge,title:Ge,shortdesc:Ge,desc:Ge,cmd:Ge,info:Le,lq:Le,prolog:["author","source","publisher","copyright","critdates","permissions","metadata","resourceid","data"],metadata:["audience","category","keywords","prodinfo","othermeta","data"],keywords:["keyword","indexterm"],prodinfo:["prodname","vrmlist","brand","component","featnum","prognum","platform","series"],"related-links":["link","linklist","linkpool"],link:["linktext","desc"],linklist:["title","desc","link","linklist"],map:["title","topicmeta","topicref","topichead","topicgroup","keydef","mapref","reltable","anchor","navref","topicset","data"],bookmap:["booktitle","bookmeta","frontmatter","chapter","part","appendices","appendix","backmatter","reltable"],booktitle:["mainbooktitle","booktitlealt"],topicref:Nt,topichead:Nt,topicgroup:["topicref","topichead","keydef","mapref","topicmeta"],chapter:Nt,part:[...Nt,"chapter"],appendix:Nt,appendices:["appendix","topicmeta"],keydef:["topicmeta","topicref"],mapref:["topicmeta"],topicmeta:["navtitle","linktext","shortdesc","keywords","data","othermeta","searchtitle","resourceid","author"],reltable:["relheader","relrow"],relheader:["relcolspec"],relrow:["relcell"],relcolspec:["topicref"],relcell:["topicref"]},ai={topic:["concept","task","reference","topic","glossentry","troubleshooting"],map:["map","bookmap"]},_t={"note:type":["note","tip","important","caution","warning","danger","attention","remember","restriction","fastpath","trouble","notice","other"],scope:["local","peer","external"],format:["dita","ditamap","html","pdf","xml","txt"],"processing-role":["normal","resource-only"],toc:["yes","no"],print:["yes","no","printonly"],search:["yes","no"],locktitle:["yes","no"],linking:["normal","targetonly","sourceonly","none"],"collection-type":["unordered","sequence","choice","family"],type:["fn","section","table","fig","li","step","topic","concept","task","reference"],placement:["inline","break"],align:["left","right","center","current","justify"],valign:["top","middle","bottom"],frame:["all","bottom","none","sides","top","topbot"],colsep:["0","1"],rowsep:["0","1"],pgwide:["0","1"],importance:["obsolete","deprecated","optional","default","low","normal","high","recommended","required","urgent"],status:["new","changed","deleted","unchanged"],translate:["yes","no","-dita-use-conref-target"],"xml:lang":["en-US","en-GB","zh-CN","zh-TW","ja-JP","ko-KR","de-DE","fr-FR","es-ES","ru-RU"]},li={href:"topic",conref:"topic",conrefend:"topic"},vs=new Set(["image","object","imagemap"]),ci=/\.(png|jpe?g|gif|svg|webp|bmp|tiff?|ico|emf)$/i;var ys=90;function di(e){return Math.max(1,ys-e)}async function pi(e,t,r){let o=ti(e,t);switch(o.kind){case"tag":return o.closing?_c(e,t,o.prefix??""):qc(e,t,o.prefix??"",r);case"attrName":return Vc(e,t,o.tagName,o.prefix??"");case"attrValue":return Uc(e,t,o.tagName,o.attrName??"",o.prefix??"",r);default:return}}function _c(e,t,r){let o=t-r.length-2,i=gr(e.slice(0,Math.max(o,0)));if(i)return{from:t-r.length,suggestions:[{label:i,kind:"closeTag",detail:"close tag",insert:`${i}>`,boost:ys}]}}function qc(e,t,r,o){let i=t-r.length-1,n=gr(e.slice(0,Math.max(i,0))),s=o.isMap?Tt:At,a=n?bs[n]??[]:o.isMap?ai.map:ai.topic,c=new Map(a.map((d,f)=>[d,di(f)])),u=Object.keys(s).map(d=>({label:d,kind:"tag",detail:s[d],insert:d,boost:c.get(d)??0}));for(let[d,f]of c)d in s||u.push({label:d,kind:"tag",insert:d,boost:f});return{from:t-r.length,suggestions:u}}function Hc(e,t,r){let o=e.lastIndexOf("<",t-1),i=e.slice(o,t-r.length),n=new Set;for(let s of i.matchAll(/([\w:.-]+)\s*=\s*(?:"[^"]*"|'[^']*')/g))n.add(s[1]);return n}function Vc(e,t,r,o){let i=Hc(e,t,o),n=ri(r).filter(s=>!i.has(s));if(n.length!==0)return{from:t-o.length,suggestions:n.map((s,a)=>({label:s,kind:"attribute",insert:`${s}=""`,cursor:s.length+2,continueAfter:zc(r,s),boost:di(a)}))}}function zc(e,t){return t==="keyref"||t==="conkeyref"||t in li||e!==void 0&&`${e}:${t}`in _t||t in _t}async function Uc(e,t,r,o,i,n){let s=t-i.length;if(o==="keyref"||o==="conkeyref"){if(i.includes("/"))return;let c=[];for(let[u,d]of n.keys())c.push({label:u,kind:"key",detail:d!==u?d:void 0,insert:u,boost:0});return c.length>0?{from:s,suggestions:c}:void 0}if(o in li)return Wc(e,t,r,i,n);let a=(r!==void 0?_t[`${r}:${o}`]:void 0)??_t[o];if(a)return{from:s,suggestions:a.map((c,u)=>({label:c,kind:"value",insert:c,boost:di(u)}))}}async function Wc(e,t,r,o,i){let n=t-o.length,s=o.indexOf("#");if(s>=0){let u=o.slice(0,s),d=u?i.idsIn(u):je(e);if(!d||d.length===0)return;let f=o.slice(s+1);return{from:n+s+1+f.lastIndexOf("/")+1,suggestions:d.map(g=>({label:g,kind:"id",insert:g,boost:0}))}}let a=r!==void 0&&vs.has(r)?"image":"topic",c=await i.files(a);if(c.length!==0)return{from:n,suggestions:c.map(u=>({label:u,kind:"file",insert:u,boost:0}))}}var xs=Yt(tr(),1);var jc=/\.(dita|ditamap|xml)$/i,Gc=/^[a-z][a-z0-9+.-]*:/i,Kc=["href","conref","conrefend"],Xc=["keyref","conkeyref"];function Es(e){let t=[0];for(let r=0;r<e.length;r++)e.charCodeAt(r)===10&&t.push(r+1);return t}function ks(e,t,r,o){let i=e[Math.min(Math.max(0,r),e.length-1)];return Math.min(t.length,i+Math.max(0,o))}function Xe(e,t){let r=0,o=e.length-1;for(;r<o;){let i=r+o+1>>1;e[i]<=t?r=i:o=i-1}return{line:r,col:t-e[r]}}function ui(e,t){let r;for(let o=t+1;o<e.length;o++){let i=e[o];if(r)i===r&&(r=void 0);else if(i==='"'||i==="'")r=i;else if(i===">")return o+1}return t+1}function Yc(e,t,r){let o=ks(t,e,r.sourceRange.startLine,r.sourceRange.startCol),i=ui(e,o),n=Xe(t,i);return{startLine:r.sourceRange.startLine,startCol:r.sourceRange.startCol,endLine:n.line,endCol:n.col}}function Qc(e){let t=e.indexOf("<!DOCTYPE");if(t<0)return e;let r=t+9,o,i=!1;for(;r<e.length;r++){let s=e[r];if(o)s===o&&(o=void 0);else if(s==='"'||s==="'")o=s;else if(s==="[")i=!0;else if(s==="]")i=!1;else if(s===">"&&!i){r++;break}}let n=e.slice(t,r).replace(/[^\n]/g," ");return e.slice(0,t)+n+e.slice(r)}var Zc=/(<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->)|&([A-Za-z_][\w.-]*);/g,Jc=new Set(["amp","lt","gt","quot","apos"]);function As(e){return Qc(e).replace(Zc,(t,r,o)=>r!==void 0||Jc.has(o)?t:" ".repeat(t.length))}function ed(e){let t=As(e),r=xs.default.parser(!0,{trim:!1,normalize:!1}),o;r.onerror=g=>{throw o={line:r.line,column:r.column,message:g.message},g};try{r.write(t).close()}catch{}if(!o)return;let i=o.message.split(`
`)[0].trim()||o.message,n=Es(e),s=ks(n,e,o.line,Math.max(0,o.column-1)),a=Math.max(e.lastIndexOf("<",s),e.lastIndexOf("<",s-1)),c=a>=0?ui(e,a):-1,u=a>=0&&s<c,d=u?e.lastIndexOf("<",a-1):-1;if(d>=0&&/[A-Za-z_:]/.test(e[d+1]??"")&&ui(e,d)>a){let g=/^<([^\s/>]+)/.exec(e.slice(d))?.[1]??"",x=d+e.slice(d,a).trimEnd().length,v=Xe(n,d),w=Xe(n,x);return{severity:"error",message:`The <${g}> tag is missing its closing ">"`,startLine:v.line,startCol:v.col,endLine:w.line,endCol:w.col}}let f=u?Xe(n,a):Xe(n,s),h=u?Xe(n,c):Xe(n,Math.min(e.length,s+1));return{severity:"error",message:i,startLine:f.line,startCol:f.col,endLine:h.line,endCol:h.col}}function Ts(e){return(e.children??[]).filter(t=>t.type==="element")}function fi(e,t){t(e);for(let r of Ts(e))fi(r,t)}function td(e){let t=new Map;return fi(e,r=>{let o=r.attributes?.id;o&&!t.has(o)&&t.set(o,r.sourceRange.startLine)}),t}function ws(e,t){let{topicId:r,elementId:o}=We(e);return(r?[r,o]:[o]).filter(n=>n!=="").find(n=>!t(n))}function rd(e){let t=e.indexOf("/");return(t<0?e:e.slice(0,t)).trim()}function qt(e,t,r){e.out.push({severity:"warning",message:r,...Yc(e.text,e.starts,t)})}function od(e,t){let r=e.attributes?.scope;return!(r==="external"||r==="peer"||Gc.test(t)||ne(t))}function id(e,t,r){let o=(t.attributes?.[r]??"").trim();if(!o||o==="#")return;let i=o.indexOf("#"),n=(i<0?o:o.slice(0,i)).split("?")[0],s=i<0?"":o.slice(i+1);if(!n){let d=s?ws(D(s),f=>e.ownIds.has(f)):void 0;d!==void 0&&qt(e,t,`No element with id "${d}" in this file`);return}if(!od(t,o))return;let a=P(e.docDir,D(n));if(e.deps?.add(a),!e.fileExists(a)){qt(e,t,`File not found: ${n}`);return}if(!s||!e.idsIn||!jc.test(a))return;let c=e.idsIn(a),u=c?ws(D(s),d=>c.includes(d)):void 0;u!==void 0&&qt(e,t,`No element with id "${u}" in ${n}`)}function nd(e,t,r){let o=(t.attributes?.[r]??"").trim();if(!o)return;let i=rd(o);e.keys.size!==0&&i&&!e.keys.has(i)&&qt(e,t,`Key "${i}" is not defined by the maps near this document`)}function sd(e,t){let r=(o,i)=>{let n=o.attributes?.id;if(n){let a=i.get(n);a===void 0?i.set(n,o.sourceRange.startLine):qt(e,o,`Duplicate id "${n}"; first used on line ${a+1}`)}let s=o.baseType==="topic/topic"?new Map:i;for(let a of Ts(o))r(a,s)};r(t,new Map)}function hi(e){let{xml:t,absPath:r,keys:o,keyFiles:i,fileExists:n=Ee,idsIn:s,collectDependencies:a}=e;if(a)for(let h of i??[])a.add(h);let c=ed(t);if(c)return[c];let u=e.isMap??/\.ditamap$/i.test(r),d;try{d=(u?Z:Se)(As(t)).root}catch(h){return[{severity:"error",message:h instanceof Error?h.message:String(h),startLine:0,startCol:0,endLine:0,endCol:0}]}let f={text:t,starts:Es(t),docDir:ee(r),keys:o??new Map,fileExists:n,idsIn:s,deps:a,ownIds:td(d),out:[]};return sd(f,d),fi(d,h=>{for(let g of Xc)nd(f,h,g);if(!h.attributes?.keyref)for(let g of Kc)id(f,h,g)}),f.out.sort((h,g)=>h.startLine-g.startLine||h.startCol-g.startCol)}var ad=new Set(["node_modules","out"]),ld=/\.(dita|ditamap|xml)$/i,cd=3,dd=200;async function mi(e,t,r={}){let o=r.maxDepth??cd,i=r.maxResults??dd,n=r.isCancelled??(()=>!1),s=[];async function a(c,u){if(u>o||s.length>=i||n())return;let d;try{d=await t(c)}catch(f){console.warn(`Failed to read directory ${c}:`,f instanceof Error?f.message:f);return}for(let f of d){if(n())return;if(f.name.startsWith(".")||ad.has(f.name))continue;let h=Zt(c,f.name);f.isDirectory?await a(h,u+1):ld.test(f.name)&&s.push(br(e,h))}}return await a(e,0),s}function br(e,t){return st(Oe(e,t)).replace(/\\/g,"/")}function gi(e){let t=Z(W(e.xml)),r=(o,i)=>(e.collectDependencies?.add(P(o)),ce(o,i));return ye(t.root,e.docDir,r),Ro(t.root,{docDir:e.docDir,resolveKey:o=>e.keyMap?.get(o),roleFormat:e.roleFormat,treeLabel:e.treeLabel})}var Ss=Yt(tr(),1),Cs=["props","platform","product","audience","otherprops","deliveryTarget","base","importance","rev","status"],pd=new Set(["base","importance","rev","status"]),ud=new Set(["include","exclude","flag","passthrough"]);function Ds(e,t){return`${e}:${t}`}var bi=e=>e.split(/\s+/).filter(Boolean);function vi(e,t,r){r.length!==0&&(e[t]??=[]).push(...r)}function fd(e,t){let r=e.replace(/([^\s()]+)\(([^)]*)\)/g,(o,i,n)=>(vi(t,i,bi(n))," "));vi(t,"props",bi(r))}function yi(e){let t={};if(!e)return t;for(let r of Cs){let o=e[r];!o||!o.trim()||(r==="props"?fd(o,t):vi(t,r,bi(o)))}return t}function vr(e){let t={};for(let o of(e??"").split(",")){let i=o.indexOf(":");if(i<=0)continue;let n,s;try{n=decodeURIComponent(o.slice(0,i)),s=decodeURIComponent(o.slice(i+1))}catch{continue}(t[n]??=[]).push(s)}let r={};for(let[o,i]of Object.entries(t))r[o]=i.join(" ");return yi(r)}function wi(e){let t=[],r,o=Ss.default.parser(!0,{trim:!0});o.onopentag=i=>{if(i.name!=="prop")return;let n=i.attributes;if(!n.att||!n.action||!ud.has(n.action))return;let s={att:n.att,action:n.action};n.val!==void 0&&n.val!==""&&(s.val=n.val),t.push(s)},o.onerror=i=>{r??=i.message.split(`
`)[0],o.error=null,o.onopentag=void 0};try{o.write(e).close()}catch(i){r??=i instanceof Error?i.message:String(i)}return r===void 0?{rules:t}:{rules:t,error:r}}function yr(e,t,r){if(!e||pd.has(t))return"include";let o="include";for(let i of e.rules)if(i.att===t){if(i.val===r)return i.action;i.val===void 0&&(o=i.action)}return o}function xi(e){return e?!(e.ditaval?.rules.some(r=>r.action==="exclude")??!1)&&(e.hidden?.size??0)===0:!0}function Os(e,t,r){return e.hidden?.has(Ds(t,r))===!0||yr(e.ditaval,t,r)==="exclude"}function wr(e,t){if(xi(t))return!1;let r=t;for(let[o,i]of Object.entries(e))if(i.length>0&&i.every(n=>Os(r,o,n)))return!0;return!1}function Ei(e,t=[]){let r=new Map,o=(i,n)=>{let s=r.get(i);s||r.set(i,s=new Set),s.add(n)};for(let i of e)for(let[n,s]of Object.entries(i))for(let a of s)o(n,a);for(let i of t){let n=i.indexOf(":");n>0&&o(i.slice(0,n),i.slice(n+1))}return[...r.entries()].sort(([i],[n])=>i.localeCompare(n)).map(([i,n])=>({att:i,values:[...n].sort((s,a)=>s.localeCompare(a))}))}function Ht(e,t){if(xi(t))return 0;let r=0,o=i=>{let n=[];for(let s of i.children??[]){if(s.type==="element"&&wr(yi(s.attributes),t)){r++;continue}o(s),n.push(s)}i.children=n};return o(e),r}var hd=/^[a-z][a-z0-9+.-]*:/i;function Ye(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ki(e,t){let r=e.href;if(!r||r.startsWith("#")||hd.test(r)||ne(r))return;let o=D(r.split("#")[0]),i=o.toLowerCase();if(!(!i.endsWith(".dita")&&!i.endsWith(".xml")))return P(t,o)}function Rs(e){return e.role?`<p class="dita-book-role">${Ye(e.role)}</p>`:""}function Ps(e,t){return Math.min(6,Math.max(1,t+e.depth))}function Ai(e){let t=Z(W(e.xml)),r=e.collectDependencies??new Set,o=e.readFile??(v=>ce(v,"utf-8")),i=(v,w)=>(r.add(P(v)),o(v));ye(t.root,e.docDir,i),Ht(t.root,e.filter);let n=e.keyMap??new Map,s=v=>n.get(v),a=Mt(t.root,s,e.roleFormat),c=Ce(t.root,s),u=new Set,d=[];for(let v of a){if(v.resourceOnly)continue;let w=ki(v,e.docDir);w&&u.add(w),d.push({entry:v,absPath:w})}let f=e.headingLevel??1,h=[],g=new Set;for(let v of d){let{entry:w,absPath:E}=v;if(!E){if(w.href||!w.displayName)continue;let I=Ps(w,f);h.push(`<section class="dita-book-division" data-depth="${w.depth}">${Rs(w)}<h${I} class="dita-book-division-title">${Ye(w.displayName)}</h${I}></section>`);continue}if((w.href??"").includes("#")&&g.has(E))continue;g.add(E),r.add(E);let k;try{k=o(E)}catch{h.push(`<p class="dita-book-missing">${Ye(e.labels?.missingTopic??"Missing topic")}: <code>${Ye(w.href??E)}</code></p>`);continue}let F=ee(E),S=Ue({xml:k,docDir:F,keyMap:n,asWebviewUri:I=>e.toResourceUrl?e.toResourceUrl(P(F,D(I))):"",headingLevel:Ps(w,f),uiLanguage:e.uiLanguage,collectDependencies:r,bookMembers:u,docFile:E,markConrefs:!0,refErrors:!0,refErrorTexts:e.refErrorTexts});if(S.error!==void 0){h.push(`<p class="dita-book-error">${Ye(S.error)}</p>`);continue}h.push(`<section class="dita-book-topic" data-dita-book-file="${Ye(E)}" data-depth="${w.depth}">${Rs(w)}${S.html}</section>`)}return{html:`<article class="dita-book">${c?`<header class="dita-book-titlepage"><h1 class="dita-book-title">${Ye(c)}</h1></header>`:""}${h.join(`
`)}</article>`,title:c,members:[...u]}}function ft(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ti(e){return e?.role?`<p class="dita-site-role">${ft(e.role)}</p>`:""}function Fs(e){return e.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi,(t,r)=>{let o=r.toLowerCase();if(o==="amp")return"&";if(o==="lt")return"<";if(o==="gt")return">";if(o==="quot")return'"';if(o==="apos")return"'";let i=o.startsWith("#x")?parseInt(o.slice(2),16):parseInt(o.slice(1),10);return Number.isFinite(i)?String.fromCodePoint(i):t})}function md(e){let t;try{t=W(e)}catch{return}let r=t.replace(/<!--[\s\S]*?-->/g,"");return/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i.exec(r)?.[1]}function gd(e,t){let r=e.replace(/<[^>]*\bkeyref=(?:"([^"]+)"|'([^']+)')[^>]*\/?>/gi,(i,n,s)=>t(Fs(n??s??""))??i);return Fs(r.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g,"")).replace(/\s+/g," ").trim()||void 0}function bd(e){let t=at(e);return t?`${t.mtimeMs}:${t.size}`:void 0}function Si(e,t){let r=t===void 0?"":` data-depth="${t}"`;return`<article class="dita-site-page" data-dita-book-file="${ft(e)}"${r}>`}function vd(e,t,r,o,i,n){let s=[],a=[],c=new Set,u=[];for(let d=0;d<e.length;d++){let f=e[d];for(;u.length>0&&u[u.length-1]>=f.depth;)u.pop();let h=u.length;if(f.resourceOnly)continue;let g=ki(f,t);if(g){if(c.has(g))continue;c.add(g),a.push(g),i.add(g);let v=f.displayName;if(!f.displayNameExplicit)try{let w=n?bd(g):void 0,E=w!==void 0?n?.get(g):void 0,k;E&&E.stamp===w?k=E.title:(k=md(r(g))??null,w!==void 0&&n?.set(g,{stamp:w,title:k})),v=(k===null?void 0:gd(k,o))??v}catch{}s.push({absPath:g,title:v,depth:h,role:f.role,href:f.href}),u.push(f.depth);continue}f.href||!f.displayName||!(d+1<e.length&&e[d+1].depth>f.depth)||(s.push({title:f.displayName,depth:h,role:f.role,isGroup:!0}),u.push(f.depth))}return{entries:s,members:a}}function Ci(e){let t=Z(W(e.xml)),r=e.collectDependencies??new Set,o=e.readFile??(k=>ce(k,"utf-8")),i=(k,F)=>(r.add(P(k)),o(k));ye(t.root,e.docDir,i),Ht(t.root,e.filter);let n=e.keyMap??new Map,s=k=>n.get(k),a=Mt(t.root,s,e.roleFormat),c=Ce(t.root,s),{entries:u,members:d}=vd(a,e.docDir,o,s,r,e.titleCache);for(let k of d)r.add(k);let f=e.current?P(e.current):void 0,h=f&&d.includes(f)?f:d[0],g=u.find(k=>k.absPath===h);if(!h){let k=e.labels?.noTopics??"This map has no topics.";return{html:`<article class="dita-site-page dita-site-empty"><p class="dita-site-empty-text">${ft(k)}</p></article>`,title:c,entries:u,members:d}}let x;try{x=o(h)}catch{let k=e.labels?.missingTopic??"Missing topic";return{html:Si(h,g?.depth)+`${Ti(g)}<p class="dita-site-missing">${ft(k)}: <code>${ft(g?.href??h)}</code></p></article>`,title:c,entries:u,members:d,current:h}}let v=ee(h),E=Ue({xml:x,docDir:v,keyMap:n,asWebviewUri:k=>e.toResourceUrl?e.toResourceUrl(P(v,D(k))):"",headingLevel:1,uiLanguage:e.uiLanguage,collectDependencies:r,bookMembers:new Set(d),docFile:h,markConrefs:!0,refErrors:!0,refErrorTexts:e.refErrorTexts});return E.error!==void 0?{html:Si(h,g?.depth)+`${Ti(g)}<p class="dita-site-error">${ft(E.error)}</p></article>`,title:c,entries:u,members:d,current:h}:{html:Si(h,g?.depth)+`${Ti(g)}${E.html}</article>`,title:c,topicTitle:E.title,entries:u,members:d,current:h}}ln(an(nn));var z=require("path");var yd={Preface:"\u524D\u8A00",Notices:"\u58F0\u660E","Draft Intro":"\u8349\u7A3F\u5BFC\u8BED",Dedication:"\u732E\u8BCD",Colophon:"\u540E\u8BB0",Abstract:"\u6458\u8981",Amendments:"\u4FEE\u8BA2\u8BB0\u5F55",Glossary:"\u672F\u8BED\u8868"},wd=({tagName:e,role:t,ordinal:r})=>{if(r){if(e==="chapter")return`\u7B2C ${r} \u7AE0`;if(e==="part")return`\u7B2C ${r} \u90E8\u5206`;if(e==="appendix")return`\u9644\u5F55 ${r}`}return(e==="chapter"?"\u7AE0":e==="part"?"\u90E8\u5206":e==="appendix"?"\u9644\u5F55":void 0)??yd[t]??t};function xr(e){return e&&/^zh/i.test(e)?wd:void 0}function Ls(e){return e&&/^zh/i.test(e)?"\u6587\u6863\u5927\u7EB2":"Document outline"}function Ms(e){return{missingTopic:e&&/^zh/i.test(e)?"\u627E\u4E0D\u5230\u4E3B\u9898":"Missing topic"}}function Er(e){let t=e&&/^zh/i.test(e);return{missingTopic:t?"\u627E\u4E0D\u5230\u4E3B\u9898":"Missing topic",noTopics:t?"\u8FD9\u5F20\u6620\u5C04\u6CA1\u6709\u4E3B\u9898\u3002":"This map has no topics."}}function kr(e,t,r){let o=It(e,{root:t,onError:(i,n)=>console.warn(`DITA Viewer: could not read keys from ${i}:`,n instanceof Error?n.message:n)});for(let i of o.files)r.add(i);return o.keys}function Ar(e){let{xml:t,absPath:r,vaultRoot:o,toResourceUrl:i,uiLanguage:n}=e,s=(0,z.dirname)(r),a=new Set([r]),c=u=>{let d=(0,z.resolve)(s,D(u)),f=(0,z.relative)(o,d);return f===""||f.startsWith("..")||(0,z.isAbsolute)(f)?"":i(f.split(z.sep).join("/"))};try{let u=kr(r,o,a),d=Ue({xml:t,docDir:s,keyMap:u,asWebviewUri:c,headingLevel:1,uiLanguage:n,collectDependencies:a,docFile:r,markConrefs:!0,clickableExternalXrefs:!0});return{html:d.html,title:d.title,error:d.error,dependencies:a}}catch(u){return{html:"",error:u instanceof Error?u.message:String(u),dependencies:a}}}function Tr(e){let{xml:t,absPath:r,vaultRoot:o,uiLanguage:i}=e,n=new Set([r]);try{let s=kr(r,o,n);return{html:gi({xml:t,docDir:(0,z.dirname)(r),keyMap:s,roleFormat:xr(i),treeLabel:Ls(i),collectDependencies:n}),dependencies:n}}catch(s){return{html:"",error:s instanceof Error?s.message:String(s),dependencies:n}}}function Bs(e){let{xml:t,absPath:r,vaultRoot:o,toResourceUrl:i,uiLanguage:n,filter:s}=e,a=new Set([r]);try{let c=kr(r,o,a),u=Ai({xml:t,docDir:(0,z.dirname)(r),keyMap:c,roleFormat:xr(n),labels:Ms(n),uiLanguage:n,filter:s,toResourceUrl:d=>{let f=(0,z.relative)(o,d);return f===""||f.startsWith("..")||(0,z.isAbsolute)(f)?"":i(f.split(z.sep).join("/"))},collectDependencies:a});return{html:u.html,title:u.title,dependencies:a}}catch(c){return{html:"",error:c instanceof Error?c.message:String(c),dependencies:a}}}function Is(e){let{xml:t,absPath:r,vaultRoot:o,toResourceUrl:i,uiLanguage:n,current:s,titleCache:a,filter:c}=e,u=new Set([r]);try{let d=kr(r,o,u),f=Ci({xml:t,docDir:(0,z.dirname)(r),keyMap:d,roleFormat:xr(n),labels:Er(n),uiLanguage:n,filter:c,current:s,titleCache:a,toResourceUrl:h=>{let g=(0,z.relative)(o,h);return g===""||g.startsWith("..")||(0,z.isAbsolute)(g)?"":i(g.split(z.sep).join("/"))},collectDependencies:u});return{html:f.html,title:f.title,entries:f.entries,current:f.current,topicTitle:f.topicTitle,dependencies:u}}catch(d){return{html:"",error:d instanceof Error?d.message:String(d),entries:[],dependencies:u}}}var Me=["reading","source","split","site","book"],xd=["reading","source","split"];function Sr(e){return e?Me:xd}function Di(e){return e==="site"?"site":e==="book"?"book":"topic"}var de={reading:"Reading view",source:"Source mode",split:"Live preview (side by side)",site:"Site view",book:"Book view"},Cr={reading:"book-open",source:"code",split:"separator-vertical",site:"panel-left",book:"book"};function Oi(e){return typeof e=="string"&&Me.includes(e)}function Dr(e,t){return Oi(e)?e:t}function $s(e){return e==="reading"?"source":"reading"}function te(e){return{editor:e==="source"||e==="split",preview:e!=="source"}}var Or={defaultMode:"reading",previewDelayMs:300},Be={min:100,max:2e3};function Rr(e){let t=typeof e=="object"&&e!==null?e:{},r=typeof t.previewDelayMs=="number"&&Number.isFinite(t.previewDelayMs)?Math.round(t.previewDelayMs):Or.previewDelayMs;return{defaultMode:Dr(t.defaultMode,Or.defaultMode),previewDelayMs:Math.min(Be.max,Math.max(Be.min,r))}}function Ns(e,t){return t||e!=="site"&&e!=="book"?e:"reading"}var fe=require("@codemirror/state"),M=require("@codemirror/view"),Ie=require("@codemirror/language"),$e=require("@codemirror/commands"),ht=require("@codemirror/autocomplete"),mt=require("@codemirror/search"),J=require("@lezer/highlight");var Qe=require("@lezer/lr"),X=require("@lezer/highlight"),Ri=1,Ed=2,kd=3,Ad=4,Td=5,Sd=36,Cd=37,Dd=38,Od=11,Rd=13;function Pd(e){return e==45||e==46||e==58||e>=65&&e<=90||e==95||e>=97&&e<=122||e>=161}function Fd(e){return e==9||e==10||e==13||e==32}var _s=null,qs=null,Hs=0;function Pi(e,t){let r=e.pos+t;if(qs==e&&Hs==r)return _s;for(;Fd(e.peek(t));)t++;let o="";for(;;){let i=e.peek(t);if(!Pd(i))break;o+=String.fromCharCode(i),t++}return qs=e,Hs=r,_s=o||null}function Vs(e,t){this.name=e,this.parent=t}var Ld=new Qe.ContextTracker({start:null,shift(e,t,r,o){return t==Ri?new Vs(Pi(o,1)||"",e):e},reduce(e,t){return t==Od&&e?e.parent:e},reuse(e,t,r,o){let i=t.type.id;return i==Ri||i==Rd?new Vs(Pi(o,1)||"",e):e},strict:!1}),Md=new Qe.ExternalTokenizer((e,t)=>{if(e.next==60){if(e.advance(),e.next==47){e.advance();let r=Pi(e,0);if(!r)return e.acceptToken(Td);if(t.context&&r==t.context.name)return e.acceptToken(Ed);for(let o=t.context;o;o=o.parent)if(o.name==r)return e.acceptToken(kd,-2);e.acceptToken(Ad)}else if(e.next!=33&&e.next!=63)return e.acceptToken(Ri)}},{contextual:!0});function Fi(e,t){return new Qe.ExternalTokenizer(r=>{let o=0,i=t.charCodeAt(0);e:for(;!(r.next<0);r.advance(),o++)if(r.next==i){for(let n=1;n<t.length;n++)if(r.peek(n)!=t.charCodeAt(n))continue e;break}o&&r.acceptToken(e)})}var Bd=Fi(Sd,"-->"),Id=Fi(Cd,"?>"),$d=Fi(Dd,"]]>"),Nd=(0,X.styleTags)({Text:X.tags.content,"StartTag StartCloseTag EndTag SelfCloseEndTag":X.tags.angleBracket,TagName:X.tags.tagName,"MismatchedCloseTag/TagName":[X.tags.tagName,X.tags.invalid],AttributeName:X.tags.attributeName,AttributeValue:X.tags.attributeValue,Is:X.tags.definitionOperator,"EntityReference CharacterReference":X.tags.character,Comment:X.tags.blockComment,ProcessingInst:X.tags.processingInstruction,DoctypeDecl:X.tags.documentMeta,Cdata:X.tags.special(X.tags.string)}),zs=Qe.LRParser.deserialize({version:14,states:",lOQOaOOOrOxO'#CfOzOpO'#CiO!tOaO'#CgOOOP'#Cg'#CgO!{OrO'#CrO#TOtO'#CsO#]OpO'#CtOOOP'#DT'#DTOOOP'#Cv'#CvQQOaOOOOOW'#Cw'#CwO#eOxO,59QOOOP,59Q,59QOOOO'#Cx'#CxO#mOpO,59TO#uO!bO,59TOOOP'#C|'#C|O$TOaO,59RO$[OpO'#CoOOOP,59R,59ROOOQ'#C}'#C}O$dOrO,59^OOOP,59^,59^OOOS'#DO'#DOO$lOtO,59_OOOP,59_,59_O$tOpO,59`O$|OpO,59`OOOP-E6t-E6tOOOW-E6u-E6uOOOP1G.l1G.lOOOO-E6v-E6vO%UO!bO1G.oO%UO!bO1G.oO%dOpO'#CkO%lO!bO'#CyO%zO!bO1G.oOOOP1G.o1G.oOOOP1G.w1G.wOOOP-E6z-E6zOOOP1G.m1G.mO&VOpO,59ZO&_OpO,59ZOOOQ-E6{-E6{OOOP1G.x1G.xOOOS-E6|-E6|OOOP1G.y1G.yO&gOpO1G.zO&gOpO1G.zOOOP1G.z1G.zO&oO!bO7+$ZO&}O!bO7+$ZOOOP7+$Z7+$ZOOOP7+$c7+$cO'YOpO,59VO'bOpO,59VO'mO!bO,59eOOOO-E6w-E6wO'{OpO1G.uO'{OpO1G.uOOOP1G.u1G.uO(TOpO7+$fOOOP7+$f7+$fO(]O!bO<<GuOOOP<<Gu<<GuOOOP<<G}<<G}O'bOpO1G.qO'bOpO1G.qO(hO#tO'#CnO(vO&jO'#CnOOOO1G.q1G.qO)UOpO7+$aOOOP7+$a7+$aOOOP<<HQ<<HQOOOPAN=aAN=aOOOPAN=iAN=iO'bOpO7+$]OOOO7+$]7+$]OOOO'#Cz'#CzO)^O#tO,59YOOOO,59Y,59YOOOO'#C{'#C{O)lO&jO,59YOOOP<<G{<<G{OOOO<<Gw<<GwOOOO-E6x-E6xOOOO1G.t1G.tOOOO-E6y-E6y",stateData:")z~OPQOSVOTWOVWOWWOXWOiXOyPO!QTO!SUO~OvZOx]O~O^`Oz^O~OPQOQcOSVOTWOVWOWWOXWOyPO!QTO!SUO~ORdO~P!SOteO!PgO~OuhO!RjO~O^lOz^O~OvZOxoO~O^qOz^O~O[vO`sOdwOz^O~ORyO~P!SO^{Oz^O~OteO!P}O~OuhO!R!PO~O^!QOz^O~O[!SOz^O~O[!VO`sOd!WOz^O~Oa!YOz^O~Oz^O[mX`mXdmX~O[!VO`sOd!WO~O^!]Oz^O~O[!_Oz^O~O[!aOz^O~O[!cO`sOd!dOz^O~O[!cO`sOd!dO~Oa!eOz^O~Oz^O{!gO}!hO~Oz^O[ma`madma~O[!kOz^O~O[!lOz^O~O[!mO`sOd!nO~OW!qOX!qO{!sO|!qO~OW!tOX!tO}!sO!O!tO~O[!vOz^O~OW!qOX!qO{!yO|!qO~OW!tOX!tO}!yO!O!tO~O",goto:"%cxPPPPPPPPPPyyP!PP!VPP!`!jP!pyyyP!v!|#S$[$k$q$w$}%TPPPP%ZXWORYbXRORYb_t`qru!T!U!bQ!i!YS!p!e!fR!w!oQdRRybXSORYbQYORmYQ[PRn[Q_QQkVjp_krz!R!T!X!Z!^!`!f!j!oQr`QzcQ!RlQ!TqQ!XsQ!ZtQ!^{Q!`!QQ!f!YQ!j!]R!o!eQu`S!UqrU![u!U!bR!b!TQ!r!gR!x!rQ!u!hR!z!uQbRRxbQfTR|fQiUR!OiSXOYTaRb",nodeNames:"\u26A0 StartTag StartCloseTag MissingCloseTag StartCloseTag StartCloseTag Document Text EntityReference CharacterReference Cdata Element EndTag OpenTag TagName Attribute AttributeName Is AttributeValue CloseTag SelfCloseEndTag SelfClosingTag Comment ProcessingInst MismatchedCloseTag DoctypeDecl",maxTerm:50,context:Ld,nodeProps:[["closedBy",1,"SelfCloseEndTag EndTag",13,"CloseTag MissingCloseTag"],["openedBy",12,"StartTag StartCloseTag",19,"OpenTag",20,"StartTag"],["isolate",-6,13,18,19,21,22,24,""]],propSources:[Nd],skippedNodes:[0],repeatNodeCount:9,tokenData:"!)v~R!YOX$qXY)iYZ)iZ]$q]^)i^p$qpq)iqr$qrs*vsv$qvw+fwx/ix}$q}!O0[!O!P$q!P!Q2z!Q![$q![!]4n!]!^$q!^!_8U!_!`!#t!`!a!$l!a!b!%d!b!c$q!c!}4n!}#P$q#P#Q!'W#Q#R$q#R#S4n#S#T$q#T#o4n#o%W$q%W%o4n%o%p$q%p&a4n&a&b$q&b1p4n1p4U$q4U4d4n4d4e$q4e$IS4n$IS$I`$q$I`$Ib4n$Ib$Kh$q$Kh%#t4n%#t&/x$q&/x&Et4n&Et&FV$q&FV;'S4n;'S;:j8O;:j;=`)c<%l?&r$q?&r?Ah4n?Ah?BY$q?BY?Mn4n?MnO$qi$zXVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qa%nVVP!O`Ov%gwx&Tx!^%g!^!_&o!_;'S%g;'S;=`'W<%lO%gP&YTVPOv&Tw!^&T!_;'S&T;'S;=`&i<%lO&TP&lP;=`<%l&T`&tS!O`Ov&ox;'S&o;'S;=`'Q<%lO&o`'TP;=`<%l&oa'ZP;=`<%l%gX'eWVP|WOr'^rs&Tsv'^w!^'^!^!_'}!_;'S'^;'S;=`(i<%lO'^W(ST|WOr'}sv'}w;'S'};'S;=`(c<%lO'}W(fP;=`<%l'}X(lP;=`<%l'^h(vV|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oh)`P;=`<%l(oi)fP;=`<%l$qo)t`VP|W!O`zUOX$qXY)iYZ)iZ]$q]^)i^p$qpq)iqr$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk+PV{YVP!O`Ov%gwx&Tx!^%g!^!_&o!_;'S%g;'S;=`'W<%lO%g~+iast,n![!]-r!c!}-r#R#S-r#T#o-r%W%o-r%p&a-r&b1p-r4U4d-r4e$IS-r$I`$Ib-r$Kh%#t-r&/x&Et-r&FV;'S-r;'S;:j/c?&r?Ah-r?BY?Mn-r~,qQ!Q![,w#l#m-V~,zQ!Q![,w!]!^-Q~-VOX~~-YR!Q![-c!c!i-c#T#Z-c~-fS!Q![-c!]!^-Q!c!i-c#T#Z-c~-ug}!O-r!O!P-r!Q![-r![!]-r!]!^/^!c!}-r#R#S-r#T#o-r$}%O-r%W%o-r%p&a-r&b1p-r1p4U-r4U4d-r4e$IS-r$I`$Ib-r$Je$Jg-r$Kh%#t-r&/x&Et-r&FV;'S-r;'S;:j/c?&r?Ah-r?BY?Mn-r~/cOW~~/fP;=`<%l-rk/rW}bVP|WOr'^rs&Tsv'^w!^'^!^!_'}!_;'S'^;'S;=`(i<%lO'^k0eZVP|W!O`Or$qrs%gsv$qwx'^x}$q}!O1W!O!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk1aZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a2S!a;'S$q;'S;=`)c<%lO$qk2_X!PQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qm3TZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a3v!a;'S$q;'S;=`)c<%lO$qm4RXdSVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qo4{!P`S^QVP|W!O`Or$qrs%gsv$qwx'^x}$q}!O4n!O!P4n!P!Q$q!Q![4n![!]4n!]!^$q!^!_(o!_!c$q!c!}4n!}#R$q#R#S4n#S#T$q#T#o4n#o$}$q$}%O4n%O%W$q%W%o4n%o%p$q%p&a4n&a&b$q&b1p4n1p4U4n4U4d4n4d4e$q4e$IS4n$IS$I`$q$I`$Ib4n$Ib$Je$q$Je$Jg4n$Jg$Kh$q$Kh%#t4n%#t&/x$q&/x&Et4n&Et&FV$q&FV;'S4n;'S;:j8O;:j;=`)c<%l?&r$q?&r?Ah4n?Ah?BY$q?BY?Mn4n?MnO$qo8RP;=`<%l4ni8]Y|W!O`Oq(oqr8{rs&osv(owx'}x!a(o!a!b!#U!b;'S(o;'S;=`)]<%lO(oi9S_|W!O`Or(ors&osv(owx'}x}(o}!O:R!O!f(o!f!g;e!g!}(o!}#ODh#O#W(o#W#XLp#X;'S(o;'S;=`)]<%lO(oi:YX|W!O`Or(ors&osv(owx'}x}(o}!O:u!O;'S(o;'S;=`)]<%lO(oi;OV!QP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oi;lX|W!O`Or(ors&osv(owx'}x!q(o!q!r<X!r;'S(o;'S;=`)]<%lO(oi<`X|W!O`Or(ors&osv(owx'}x!e(o!e!f<{!f;'S(o;'S;=`)]<%lO(oi=SX|W!O`Or(ors&osv(owx'}x!v(o!v!w=o!w;'S(o;'S;=`)]<%lO(oi=vX|W!O`Or(ors&osv(owx'}x!{(o!{!|>c!|;'S(o;'S;=`)]<%lO(oi>jX|W!O`Or(ors&osv(owx'}x!r(o!r!s?V!s;'S(o;'S;=`)]<%lO(oi?^X|W!O`Or(ors&osv(owx'}x!g(o!g!h?y!h;'S(o;'S;=`)]<%lO(oi@QY|W!O`Or?yrs@psv?yvwA[wxBdx!`?y!`!aCr!a;'S?y;'S;=`Db<%lO?ya@uV!O`Ov@pvxA[x!`@p!`!aAy!a;'S@p;'S;=`B^<%lO@pPA_TO!`A[!`!aAn!a;'SA[;'S;=`As<%lOA[PAsOiPPAvP;=`<%lA[aBQSiP!O`Ov&ox;'S&o;'S;=`'Q<%lO&oaBaP;=`<%l@pXBiX|WOrBdrsA[svBdvwA[w!`Bd!`!aCU!a;'SBd;'S;=`Cl<%lOBdXC]TiP|WOr'}sv'}w;'S'};'S;=`(c<%lO'}XCoP;=`<%lBdiC{ViP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oiDeP;=`<%l?yiDoZ|W!O`Or(ors&osv(owx'}x!e(o!e!fEb!f#V(o#V#WIr#W;'S(o;'S;=`)]<%lO(oiEiX|W!O`Or(ors&osv(owx'}x!f(o!f!gFU!g;'S(o;'S;=`)]<%lO(oiF]X|W!O`Or(ors&osv(owx'}x!c(o!c!dFx!d;'S(o;'S;=`)]<%lO(oiGPX|W!O`Or(ors&osv(owx'}x!v(o!v!wGl!w;'S(o;'S;=`)]<%lO(oiGsX|W!O`Or(ors&osv(owx'}x!c(o!c!dH`!d;'S(o;'S;=`)]<%lO(oiHgX|W!O`Or(ors&osv(owx'}x!}(o!}#OIS#O;'S(o;'S;=`)]<%lO(oiI]V|W!O`yPOr(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(oiIyX|W!O`Or(ors&osv(owx'}x#W(o#W#XJf#X;'S(o;'S;=`)]<%lO(oiJmX|W!O`Or(ors&osv(owx'}x#T(o#T#UKY#U;'S(o;'S;=`)]<%lO(oiKaX|W!O`Or(ors&osv(owx'}x#h(o#h#iK|#i;'S(o;'S;=`)]<%lO(oiLTX|W!O`Or(ors&osv(owx'}x#T(o#T#UH`#U;'S(o;'S;=`)]<%lO(oiLwX|W!O`Or(ors&osv(owx'}x#c(o#c#dMd#d;'S(o;'S;=`)]<%lO(oiMkX|W!O`Or(ors&osv(owx'}x#V(o#V#WNW#W;'S(o;'S;=`)]<%lO(oiN_X|W!O`Or(ors&osv(owx'}x#h(o#h#iNz#i;'S(o;'S;=`)]<%lO(oi! RX|W!O`Or(ors&osv(owx'}x#m(o#m#n! n#n;'S(o;'S;=`)]<%lO(oi! uX|W!O`Or(ors&osv(owx'}x#d(o#d#e!!b#e;'S(o;'S;=`)]<%lO(oi!!iX|W!O`Or(ors&osv(owx'}x#X(o#X#Y?y#Y;'S(o;'S;=`)]<%lO(oi!#_V!SP|W!O`Or(ors&osv(owx'}x;'S(o;'S;=`)]<%lO(ok!$PXaQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qo!$wX[UVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk!%mZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a!&`!a;'S$q;'S;=`)c<%lO$qk!&kX!RQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$qk!'aZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_#P$q#P#Q!(S#Q;'S$q;'S;=`)c<%lO$qk!(]ZVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_!`$q!`!a!)O!a;'S$q;'S;=`)c<%lO$qk!)ZXxQVP|W!O`Or$qrs%gsv$qwx'^x!^$q!^!_(o!_;'S$q;'S;=`)c<%lO$q",tokenizers:[Md,Bd,Id,$d,0,1,2,3,4],topRules:{Document:[0,6]},tokenPrec:0});var pe=require("@codemirror/language"),Gs=require("@codemirror/state"),Ks=require("@codemirror/view");function Pr(e,t){let r=t&&t.getChild("TagName");return r?e.sliceString(r.from,r.to):""}function Li(e,t){let r=t&&t.firstChild;return!r||r.name!="OpenTag"?"":Pr(e,r)}function _d(e,t,r){let o=t&&t.getChildren("Attribute").find(n=>n.from<=r&&n.to>=r),i=o&&o.getChild("AttributeName");return i?e.sliceString(i.from,i.to):""}function Mi(e){for(let t=e&&e.parent;t;t=t.parent)if(t.name=="Element")return t;return null}function qd(e,t){var r;let o=(0,pe.syntaxTree)(e).resolveInner(t,-1),i=null;for(let n=o;!i&&n.parent;n=n.parent)(n.name=="OpenTag"||n.name=="CloseTag"||n.name=="SelfClosingTag"||n.name=="MismatchedCloseTag")&&(i=n);if(i&&(i.to>t||i.lastChild.type.isError)){let n=i.parent;if(o.name=="TagName")return i.name=="CloseTag"||i.name=="MismatchedCloseTag"?{type:"closeTag",from:o.from,context:n}:{type:"openTag",from:o.from,context:Mi(n)};if(o.name=="AttributeName")return{type:"attrName",from:o.from,context:i};if(o.name=="AttributeValue")return{type:"attrValue",from:o.from,context:i};let s=o==i||o.name=="Attribute"?o.childBefore(t):o;return s?.name=="StartTag"?{type:"openTag",from:t,context:Mi(n)}:s?.name=="StartCloseTag"&&s.to<=t?{type:"closeTag",from:t,context:n}:s?.name=="Is"?{type:"attrValue",from:t,context:i}:s?{type:"attrName",from:t,context:i}:null}else if(o.name=="StartCloseTag")return{type:"closeTag",from:t,context:o.parent};for(;o.parent&&o.to==t&&!(!((r=o.lastChild)===null||r===void 0)&&r.type.isError);)o=o.parent;return o.name=="Element"||o.name=="Text"||o.name=="Document"?{type:"tag",from:t,context:o.name=="Element"?o:Mi(o)}:null}var Ii=class{constructor(t,r,o){this.attrs=r,this.attrValues=o,this.children=[],this.name=t.name,this.completion=Object.assign(Object.assign({type:"type"},t.completion||{}),{label:this.name}),this.openCompletion=Object.assign(Object.assign({},this.completion),{label:"<"+this.name}),this.closeCompletion=Object.assign(Object.assign({},this.completion),{label:"</"+this.name+">",boost:2}),this.closeNameCompletion=Object.assign(Object.assign({},this.completion),{label:this.name+">"}),this.text=t.textContent?t.textContent.map(i=>({label:i,type:"text"})):[]}},Bi=/^[:\-\.\w\u00b7-\uffff]*$/;function Us(e){return Object.assign(Object.assign({type:"property"},e.completion||{}),{label:e.name})}function Ws(e){return typeof e=="string"?{label:`"${e}"`,type:"constant"}:/^"/.test(e.label)?e:Object.assign(Object.assign({},e),{label:`"${e.label}"`})}function Hd(e,t){let r=[],o=[],i=Object.create(null);for(let c of t){let u=Us(c);r.push(u),c.global&&o.push(u),c.values&&(i[c.name]=c.values.map(Ws))}let n=[],s=[],a=Object.create(null);for(let c of e){let u=o,d=i;c.attributes&&(u=u.concat(c.attributes.map(h=>typeof h=="string"?r.find(g=>g.label==h)||{label:h,type:"property"}:(h.values&&(d==i&&(d=Object.create(d)),d[h.name]=h.values.map(Ws)),Us(h)))));let f=new Ii(c,u,d);a[f.name]=f,n.push(f),c.top&&s.push(f)}s.length||(s=n);for(let c=0;c<n.length;c++){let u=e[c],d=n[c];if(u.children)for(let f of u.children)a[f]&&d.children.push(a[f]);else d.children=n}return c=>{var u;let{doc:d}=c.state,f=qd(c.state,c.pos);if(!f||f.type=="tag"&&!c.explicit)return null;let{type:h,from:g,context:x}=f;if(h=="openTag"){let v=s,w=Li(d,x);if(w){let E=a[w];v=E?.children||n}return{from:g,options:v.map(E=>E.completion),validFor:Bi}}else if(h=="closeTag"){let v=Li(d,x);return v?{from:g,to:c.pos+(d.sliceString(c.pos,c.pos+1)==">"?1:0),options:[((u=a[v])===null||u===void 0?void 0:u.closeNameCompletion)||{label:v+">",type:"type"}],validFor:Bi}:null}else if(h=="attrName"){let v=a[Pr(d,x)];return{from:g,options:v?.attrs||o,validFor:Bi}}else if(h=="attrValue"){let v=_d(d,x,g);if(!v)return null;let w=a[Pr(d,x)],E=(w?.attrValues||i)[v];return!E||!E.length?null:{from:g,to:c.pos+(d.sliceString(c.pos,c.pos+1)=='"'?1:0),options:E,validFor:/^"[^"]*"?$/}}else if(h=="tag"){let v=Li(d,x),w=a[v],E=[],k=x&&x.lastChild;v&&(!k||k.name!="CloseTag"||Pr(d,k)!=v)&&E.push(w?w.closeCompletion:{label:"</"+v+">",type:"type",boost:2});let F=E.concat((w?.children||(x?n:s)).map(A=>A.openCompletion));if(x&&w?.text.length){let A=x.firstChild;A.to>c.pos-20&&!/\S/.test(c.state.sliceDoc(A.to,c.pos))&&(F=F.concat(w.text))}return{from:g,options:F,validFor:/^<\/?[:\-\.\w\u00b7-\uffff]*$/}}else return null}}var $i=pe.LRLanguage.define({name:"xml",parser:zs.configure({props:[pe.indentNodeProp.add({Element(e){let t=/^\s*<\//.test(e.textAfter);return e.lineIndent(e.node.from)+(t?0:e.unit)},"OpenTag CloseTag SelfClosingTag"(e){return e.column(e.node.from)+e.unit}}),pe.foldNodeProp.add({Element(e){let t=e.firstChild,r=e.lastChild;return!t||t.name!="OpenTag"?null:{from:t.to,to:r.name=="CloseTag"?r.from:e.to}}}),pe.bracketMatchingHandle.add({"OpenTag CloseTag":e=>e.getChild("TagName")})]}),languageData:{commentTokens:{block:{open:"<!--",close:"-->"}},indentOnInput:/^\s*<\/$/}});function Xs(e={}){let t=[$i.data.of({autocomplete:Hd(e.elements||[],e.attributes||[])})];return e.autoCloseTags!==!1&&t.push(Vd),new pe.LanguageSupport($i,t)}function js(e,t,r=e.length){if(!t)return"";let o=t.firstChild,i=o&&o.getChild("TagName");return i?e.sliceString(i.from,Math.min(i.to,r)):""}var Vd=Ks.EditorView.inputHandler.of((e,t,r,o,i)=>{if(e.composing||e.state.readOnly||t!=r||o!=">"&&o!="/"||!$i.isActiveAt(e.state,t,-1))return!1;let n=i(),{state:s}=n,a=s.changeByRange(c=>{var u,d,f;let{head:h}=c,g=s.doc.sliceString(h-1,h)==o,x=(0,pe.syntaxTree)(s).resolveInner(h,-1),v;if(g&&o==">"&&x.name=="EndTag"){let w=x.parent;if(((d=(u=w.parent)===null||u===void 0?void 0:u.lastChild)===null||d===void 0?void 0:d.name)!="CloseTag"&&(v=js(s.doc,w.parent,h))){let E=h+(s.doc.sliceString(h,h+1)===">"?1:0),k=`</${v}>`;return{range:c,changes:{from:h,to:E,insert:k}}}}else if(g&&o=="/"&&x.name=="StartCloseTag"){let w=x.parent;if(x.from==h-2&&((f=w.lastChild)===null||f===void 0?void 0:f.name)!="CloseTag"&&(v=js(s.doc,w,h))){let E=h+(s.doc.sliceString(h,h+1)===">"?1:0),k=`${v}>`;return{range:Gs.EditorSelection.cursor(h+k.length,-1),changes:{from:h,to:E,insert:k}}}}return{range:c}});return a.changes.empty?!1:(e.dispatch([n,s.update(a,{userEvent:"input.complete",scrollIntoView:!0})]),!0)});function Qs(e,t){if(e===t)return;let r=Math.min(e.length,t.length),o=0;for(;o<r&&e.charCodeAt(o)===t.charCodeAt(o);)o++;o>0&&Ys(e.charCodeAt(o-1))&&o--;let i=e.length,n=t.length;for(;i>o&&n>o&&e.charCodeAt(i-1)===t.charCodeAt(n-1);)i--,n--;return i<e.length&&i>o&&Ys(e.charCodeAt(i-1))&&(i++,n++),{from:o,to:i,insert:t.slice(o,n)}}function Ys(e){return e>=55296&&e<=56319}var zd=new Set(["href","conref","conrefend"]),Ud=new Set(["keyref","conkeyref"]),Zs=/([A-Za-z_:][\w.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;function Wd(e){return/[A-Za-z_:]/.test(e)}function jd(e,t){let r=e.lastIndexOf("<",t);if(r<0)return;let o=e[r+1];if(o===void 0||!Wd(o)&&o!=="/")return;let i;for(let n=r+1;n<e.length;n++){let s=e[n];if(i)s===i&&(i=void 0);else if(s==='"'||s==="'")i=s;else{if(s==="<")return;if(s===">")return n<t?void 0:{start:r,end:n+1}}}}function Ni(e,t){let r=jd(e,t);if(!r)return;let o=e.slice(r.start,r.end);Zs.lastIndex=0;let i;for(;(i=Zs.exec(o))!==null;){let n=i[1],s=zd.has(n)?"file":Ud.has(n)?"key":void 0;if(!s)continue;let a=r.start+i.index;if(t<a||t>a+i[0].length)continue;let c=i[2]??i[3]??"";if(c.trim())return{kind:s,attribute:n,value:c}}}function Js(e,t){let r=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),i=new RegExp(`\\bid\\s*=\\s*(?:"${r}"|'${r}')`).exec(e);if(!i)return;let n=e.lastIndexOf("<",i.index),s=n>=0?n:i.index,a=e.slice(0,s).split(`
`).length-1,c=s-(e.lastIndexOf(`
`,s-1)+1);return{line:a,col:c}}var ea=fe.Annotation.define(),Gd=600,Mr=fe.StateEffect.define();function ta(e,t){if(e.dom.isConnected)try{return t(e.state.doc.toString())}catch(r){console.warn("DITA Viewer: could not check the source:",r instanceof Error?r.message:r);return}}var Fr=fe.StateField.define({create:()=>[],update(e,t){for(let r of t.effects)if(r.is(Mr))return r.value;return t.docChanged?e.flatMap(r=>{let o=t.changes.mapPos(r.from,1),i=t.changes.mapPos(r.to,-1);return o<i?[{...r,from:o,to:i}]:[]}):e}}),Kd=M.EditorView.decorations.compute([Fr],e=>{let t=e.field(Fr).flatMap(r=>{let o=Math.min(r.from,e.doc.length),i=Math.min(r.to,e.doc.length);return o>=i?[]:[M.Decoration.mark({class:r.severity==="error"?"cm-dita-problem-error":"cm-dita-problem-warning",attributes:{title:r.message}}).range(o,i)]});return M.Decoration.set(t,!0)}),Lr=class e extends M.GutterMarker{constructor(r){super();this.severity=r}severity;eq(r){return r instanceof e&&r.severity===this.severity}toDOM(){return createSpan({cls:`cm-dita-problem-dot cm-dita-problem-dot-${this.severity}`,title:this.severity==="error"?"Error":"Warning"})}};function Xd(e){let t=new fe.RangeSetBuilder,r=new Map;for(let o of e.field(Fr)){let i=e.doc.lineAt(Math.min(o.from,e.doc.length)).from;r.get(i)!=="error"&&r.set(i,o.severity)}for(let[o,i]of[...r].sort((n,s)=>n[0]-s[0]))t.add(o,o,new Lr(i));return t.finish()}var Yd=(0,M.gutter)({class:"cm-dita-problem-gutter",markers:e=>Xd(e.state),lineMarkerChange:e=>e.transactions.some(t=>t.effects.some(r=>r.is(Mr)))||e.docChanged,initialSpacer:()=>new Lr("error")});function Qd(e){return M.ViewPlugin.fromClass(class{constructor(t){this.view=t;this.win=t.dom.ownerDocument.defaultView??window,this.schedule()}view;timer;win;update(t){t.docChanged&&this.schedule()}destroy(){this.timer!==void 0&&this.win.clearTimeout(this.timer)}schedule(){this.timer!==void 0&&this.win.clearTimeout(this.timer),this.timer=this.win.setTimeout(()=>this.run(),Gd)}run(){this.timer!==void 0&&(this.win.clearTimeout(this.timer),this.timer=void 0);let t=ta(this.view,e);t&&this.view.dispatch({effects:Mr.of(t)})}})}function Zd(e,t){let r=e.state.doc.lineAt(t);return Ni(r.text,t-r.from)}var Jd=Ie.HighlightStyle.define([{tag:[J.tags.angleBracket,J.tags.punctuation],color:"var(--code-punctuation)"},{tag:J.tags.tagName,color:"var(--code-tag)"},{tag:J.tags.attributeName,color:"var(--code-property)"},{tag:[J.tags.attributeValue,J.tags.string],color:"var(--code-string)"},{tag:J.tags.definitionOperator,color:"var(--code-operator, var(--code-punctuation))"},{tag:[J.tags.blockComment,J.tags.comment],color:"var(--code-comment)",fontStyle:"italic"},{tag:[J.tags.processingInstruction,J.tags.documentMeta],color:"var(--code-important, var(--code-keyword))"},{tag:[J.tags.character,J.tags.special(J.tags.string)],color:"var(--code-value)"},{tag:J.tags.invalid,color:"var(--text-error)",textDecoration:"underline wavy"}]),ep=M.EditorView.theme({"&":{height:"100%",color:"var(--text-normal)",backgroundColor:"var(--background-primary)",fontSize:"var(--font-text-size, 16px)"},"&.cm-focused":{outline:"none"},".cm-scroller":{fontFamily:"var(--font-monospace, ui-monospace, monospace)",fontSize:"var(--code-size, 0.875em)",lineHeight:"var(--line-height-normal, 1.5)"},".cm-content":{caretColor:"var(--caret-color, var(--text-normal))",padding:"var(--size-4-2, 8px) 0"},".cm-cursor, .cm-dropCursor":{borderLeftColor:"var(--caret-color, var(--text-normal))"},"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":{backgroundColor:"var(--text-selection)"},".cm-activeLine":{backgroundColor:"var(--background-modifier-hover)"},".cm-gutters":{backgroundColor:"var(--background-primary)",color:"var(--text-faint)",border:"none"},".cm-activeLineGutter":{backgroundColor:"var(--background-modifier-hover)",color:"var(--text-muted)"},".cm-matchingBracket":{backgroundColor:"var(--background-modifier-hover)",outline:"1px solid var(--text-faint)"},".cm-selectionMatch":{backgroundColor:"var(--text-highlight-bg, var(--background-modifier-hover))"},".cm-searchMatch":{backgroundColor:"var(--text-highlight-bg)"},".cm-dita-problem-error":{textDecoration:"underline wavy var(--text-error)",textUnderlineOffset:"2px"},".cm-dita-problem-warning":{textDecoration:"underline wavy var(--text-warning, var(--text-muted))",textUnderlineOffset:"2px"},"&.cm-editor .cm-content.cm-dita-reference-hover":{cursor:"pointer !important"},".cm-dita-problem-dot":{display:"inline-block",width:"6px",height:"6px",borderRadius:"50%",margin:"0 2px"},".cm-dita-problem-dot-error":{backgroundColor:"var(--text-error)"},".cm-dita-problem-dot-warning":{backgroundColor:"var(--text-warning, var(--text-muted))"},".cm-tooltip":{backgroundColor:"var(--background-primary)",color:"var(--text-normal)",border:"1px solid var(--background-modifier-border)",borderRadius:"var(--radius-s, 4px)",boxShadow:"var(--shadow-s)"},".cm-tooltip.cm-tooltip-autocomplete > ul":{fontFamily:"var(--font-monospace, monospace)",maxHeight:"16em"},".cm-tooltip-autocomplete ul li[aria-selected]":{backgroundColor:"var(--interactive-accent)",color:"var(--text-on-accent)"},".cm-completionDetail":{color:"var(--text-muted)",fontStyle:"normal",marginLeft:"1em"},".cm-tooltip-autocomplete ul li[aria-selected] .cm-completionDetail":{color:"inherit"},".cm-completionMatchedText":{textDecoration:"none",fontWeight:"bold"},".cm-panels":{backgroundColor:"var(--background-secondary)",color:"var(--text-normal)"},".cm-panels.cm-panels-bottom":{borderTop:"1px solid var(--background-modifier-border)"},".cm-panel.cm-search input, .cm-panel.cm-search button":{fontSize:"inherit"}});function tp(e){return[...e.lint?[Fr,Yd]:[],(0,M.lineNumbers)(),(0,M.highlightActiveLineGutter)(),(0,M.highlightActiveLine)(),(0,M.drawSelection)(),(0,$e.history)(),(0,Ie.bracketMatching)(),(0,ht.closeBrackets)(),(0,mt.highlightSelectionMatches)(),Ie.indentUnit.of("  "),fe.EditorState.tabSize.of(2),M.EditorView.lineWrapping,M.EditorView.contentAttributes.of({spellcheck:"false",autocapitalize:"off",autocorrect:"off"}),Xs(),...e.completion?[(0,ht.autocompletion)({override:[e.completion],icons:!1})]:[],...e.lint?[Kd,Qd(e.lint)]:[],(0,Ie.syntaxHighlighting)(Jd),ep,M.keymap.of([...ht.closeBracketsKeymap,...$e.defaultKeymap,...mt.searchKeymap,...$e.historyKeymap,$e.indentWithTab]),M.EditorView.updateListener.of(t=>{let r=t.transactions.some(o=>o.annotation(ea));if(t.docChanged&&!r&&e.onChange(t.state.doc.toString()),t.selectionSet||t.docChanged){let o=t.state.doc.lineAt(t.state.selection.main.head).number-1,i=t.startState.doc.lineAt(Math.min(t.startState.selection.main.head,t.startState.doc.length)).number-1;(o!==i||t.docChanged)&&e.onCursorLine(o)}}),M.EditorView.domEventHandlers({scroll:()=>(e.onScroll(),!1)}),...e.onReference?[M.EditorView.domEventHandlers({mousedown:(t,r)=>{if(t.button!==0||!t.ctrlKey&&!t.metaKey)return!1;let o=r.posAtCoords({x:t.clientX,y:t.clientY}),i=o===null?void 0:Ni(r.state.doc.toString(),o);return i?(t.preventDefault(),e.onReference(i,t),!0):!1},mousemove:(t,r)=>{let o=t.ctrlKey||t.metaKey?r.posAtCoords({x:t.clientX,y:t.clientY}):null;return r.contentDOM.toggleClass("cm-dita-reference-hover",o!==null&&Zd(r,o)!==void 0),!1},mouseleave:(t,r)=>(r.contentDOM.removeClass("cm-dita-reference-hover"),!1)})]:[]]}function ra(e,t){let r=tp(t),o=new M.EditorView({parent:e,state:fe.EditorState.create({doc:t.text,extensions:r})});return{view:o,getText:()=>o.state.doc.toString(),load(i,n){if(n){o.setState(fe.EditorState.create({doc:i,extensions:r}));return}let s=Qs(o.state.doc.toString(),i);s&&o.dispatch({changes:s,annotations:ea.of(!0)})},topLine(){let i=Math.max(0,o.scrollDOM.scrollTop-o.documentPadding.top),n=o.lineBlockAtHeight(i),s=o.state.doc.lineAt(n.from).number-1,a=n.height>0?Math.min(1,Math.max(0,(i-n.top)/n.height)):0;return s+a},scrollToTopLine(i){let n=o.state.doc,s=Math.min(n.lines-1,Math.max(0,Math.floor(i))),a=o.lineBlockAt(n.line(s+1).from),c=Math.min(1,Math.max(0,i-s));o.scrollDOM.scrollTop=a.top+c*a.height+o.documentPadding.top},reveal(i,n){let s=o.state.doc,a=s.line(Math.min(s.lines,Math.max(1,i+1))),c=Math.min(a.to,a.from+Math.max(0,n));o.dispatch({selection:{anchor:c},effects:M.EditorView.scrollIntoView(c,{y:"center"})})},recheck(){if(!t.lint)return;let i=ta(o,t.lint);i&&o.dispatch({effects:Mr.of(i)})},remeasure:()=>o.requestMeasure(),focus:()=>o.focus(),openSearch:()=>{(0,mt.openSearchPanel)(o)},destroy:()=>o.destroy()}}var Br=require("fs"),vt=require("path");var gt=require("path");function bt(e){return e===""||e===".."||e.startsWith(`..${gt.sep}`)||(0,gt.isAbsolute)(e)}function oa(e,t){let r=(0,gt.relative)(e,t);return r===""||!bt(r)}var rp=new Set(["node_modules","out"]);function ia(e){return(0,Br.readdirSync)(e,{withFileTypes:!0}).map(t=>({name:t.name,isDirectory:t.isDirectory()}))}function op(e,t=3,r=200){let o=[],i=(n,s)=>{if(s>t||o.length>=r)return;let a;try{a=ia(n)}catch{return}for(let c of a){if(c.name.startsWith(".")||rp.has(c.name))continue;let u=(0,vt.join)(n,c.name);c.isDirectory?i(u,s+1):ci.test(c.name)&&o.push(br(e,u))}};return i(e,0),o}function na(e){let{absPath:t,vaultRoot:r,isMap:o}=e,i=e.ttl??3e3,n=e.now??Date.now,s=(0,vt.dirname)(t),a=new Map;function c(d,f){let h=a.get(d);if(h&&n()-h.at<i)return h.value;let g=f();return a.set(d,{at:n(),value:g}),g}let u=()=>c("keys",()=>{try{return It(t,{root:r,onError:()=>{}})}catch{return{keys:new Map,defs:new Map,scopes:fr(),files:[],status:"none"}}});return{isMap:o,keys:()=>u().keys,keyFiles:()=>u().files,files:d=>d==="image"?c("images",()=>op(s)):c("topics",()=>mi(s,ia)),idsIn:d=>{let f=(0,vt.resolve)(s,D(d));if(oa(r,f))return c(`ids:${f}`,()=>{try{return je((0,Br.readFileSync)(f,"utf8"))}catch{return}})}}}var sa=require("@codemirror/autocomplete");var ip={tag:"keyword",closeTag:"keyword",attribute:"property",value:"constant",key:"variable",file:"text",id:"variable"};function np(e){return{label:e.label,detail:e.detail,type:ip[e.kind],boost:e.boost,apply:(t,r,o,i)=>{t.dispatch({changes:{from:o,to:i,insert:e.insert},selection:{anchor:o+(e.cursor??e.insert.length)},userEvent:"input.complete"});let n=t.dom.ownerDocument.defaultView??window;e.continueAfter&&n.setTimeout(()=>(0,sa.startCompletion)(t),0)}}}function aa(e){return async t=>{let r=e();if(!r)return null;let o=await pi(t.state.doc.toString(),t.pos,r);return!o||o.suggestions.length===0?null:{from:o.from,options:o.suggestions.map(np),filter:!0}}}function la(e){let t=new Map;for(let i of e){if(!Number.isFinite(i.line)||!Number.isFinite(i.top))continue;let n=t.get(i.line);(n===void 0||i.top<n)&&t.set(i.line,i.top)}let r=[...t.entries()].sort((i,n)=>i[0]-n[0]),o=[];for(let[i,n]of r)o.length>0&&n<o[o.length-1].top||o.push({line:i,top:n});return o}function Ir(e,t){let r=la(e);if(r.length===0)return;if(t<=r[0].line)return r[0].line<=0?r[0].top:r[0].top*Math.max(0,t/r[0].line);let o=r[r.length-1];if(t>=o.line)return o.top;let i=0,n=r.length-1;for(;i<n;){let u=i+n+1>>1;r[u].line<=t?i=u:n=u-1}let s=r[i],a=r[i+1],c=(t-s.line)/(a.line-s.line);return s.top+c*(a.top-s.top)}function _i(e,t){let r=la(e);if(r.length===0)return;if(t<=r[0].top)return r[0].top<=0?r[0].line:r[0].line*Math.max(0,t/r[0].top);let o=r[r.length-1];if(t>=o.top)return o.line;let i=0,n=r.length-1;for(;i<n;){let c=i+n+1>>1;r[c].top<=t?i=c:n=c-1}let s=r[i],a=r[i+1];return s.line+(t-s.top)/(a.top-s.top)*(a.line-s.line)}var Vt=class e{expected;at=0;expect(t,r=performance.now()){this.expected=t,this.at=r}isEcho(t,r=performance.now()){return this.expected!==void 0&&r-this.at<e.WINDOW_MS&&Math.abs(t-this.expected)<=e.TOLERANCE_PX}static TOLERANCE_PX=1.5;static WINDOW_MS=500};function ca(e,t,r,o=0){return e>=t&&e<=t+r-o}var sp=250,ap=8,$r=class{constructor(t){this.host=t}host;syncFrame=0;syncEditorFrame=0;quietUntil=0;previewEcho=new Vt;editorEcho=new Vt;queueFromEditor(){if(!this.isSplit()||this.syncFrame||this.quietActive())return;let t=this.host.editor();t&&(this.editorEcho.isEcho(t.view.scrollDOM.scrollTop,this.host.now())||(this.syncFrame=this.host.nextFrame(()=>{this.syncFrame=0,this.syncPreviewToEditor()})))}syncNow(){this.syncPreviewToEditor()}syncPreviewToEditor(){let t=this.editorInSplit();if(!t)return;let r=t.view.scrollDOM;if(r.scrollTop<=0){this.setPreviewScroll(0);return}if(r.scrollTop+r.clientHeight>=r.scrollHeight-1){this.setPreviewScroll(this.host.scroller.scrollHeight);return}let o=Ir(this.measureAnchors(),t.topLine());o!==void 0&&this.setPreviewScroll(o)}queueFromPreview(){!this.isSplit()||this.syncEditorFrame||this.quietActive()||this.previewEcho.isEcho(this.host.scroller.scrollTop,this.host.now())||(this.syncEditorFrame=this.host.nextFrame(()=>{this.syncEditorFrame=0,this.syncEditorToPreview()}))}syncEditorToPreview(){let t=this.editorInSplit();if(!t)return;let r=this.host.scroller,o=t.view.scrollDOM;if(r.scrollTop<=0)o.scrollTop=0;else if(r.scrollTop+r.clientHeight>=r.scrollHeight-1)o.scrollTop=o.scrollHeight;else{let i=_i(this.measureAnchors(),r.scrollTop);if(i===void 0)return;t.scrollToTopLine(i)}this.editorEcho.expect(o.scrollTop,this.host.now())}revealLine(t){if(!this.isSplit()||this.quietActive())return;let r=Ir(this.measureAnchors(),t);if(r===void 0)return;let o=this.host.scroller.clientHeight;ca(r,this.host.scroller.scrollTop,o,o*.2)||this.setPreviewScroll(Math.max(0,r-o*.3))}offsetForLine(t){return Ir(this.measureAnchors(),t)}lineAtPreviewTop(){let t=_i(this.measureAnchors(),this.host.scroller.scrollTop+ap);return t===void 0?void 0:Math.floor(t)}setPreviewScroll(t){this.host.scroller.scrollTop=t,this.previewEcho.expect(this.host.scroller.scrollTop,this.host.now())}quiet(){this.quietUntil=this.host.now()+sp}destroy(){this.syncFrame&&this.host.cancelFrame(this.syncFrame),this.syncEditorFrame&&this.host.cancelFrame(this.syncEditorFrame),this.syncFrame=0,this.syncEditorFrame=0}isSplit(){return this.host.mode()==="split"}quietActive(){return this.host.now()<this.quietUntil}editorInSplit(){return this.isSplit()?this.host.editor():void 0}measureAnchors(){let t=this.host.scroller,r=t.getBoundingClientRect().top-t.scrollTop,o=[];return this.host.shadow.querySelectorAll("[data-line]").forEach(i=>{i.getClientRects().length!==0&&o.push({line:Number(i.getAttribute("data-line")),top:i.getBoundingClientRect().top-r})}),o}};var _r=require("obsidian");var he=require("path");function Ne(e,t,r,o){let i=r.indexOf("#"),n=i<0?r:r.slice(0,i);if(!n)return;let s=o?(0,he.dirname)(o):(0,he.resolve)(e,(0,he.dirname)(t)),a=(0,he.relative)(e,(0,he.resolve)(s,D(n)));if(!(a===""||a.startsWith("..")||(0,he.isAbsolute)(a)))return{path:a.split(he.sep).join("/"),fragment:i<0?"":r.slice(i+1)}}function Ze(e){return/^(https?:|mailto:)/i.test(e)}function da(e){let t=e.indexOf("/");return(t<0?e:e.slice(0,t)).trim()}function qi(e){let t=e.indexOf("#");return D((t<0?e:e.slice(0,t)).split("?")[0])}function Hi(e){let t=e.indexOf("#");return t<0?"":D(e.slice(t+1))}var Je="dita-viewer";var Nr=class{constructor(t){this.host=t}host;entries=[];pages=[];currentPath;shownPath;titles=new Map;mapTitle;mapPathValue;pendingAnchor;titleSeq=0;get current(){return this.currentPath}get shown(){return this.shownPath}restore(t){this.currentPath=t}get mapPath(){return this.mapPathValue}get titleCache(){return this.titles}hasPage(t){return this.pages.some(r=>r.absPath===t)}reset(){this.entries=[],this.pages=[],this.currentPath=void 0,this.shownPath=void 0,this.titles.clear(),this.mapTitle=void 0,this.mapPathValue=void 0,this.pendingAnchor=void 0,this.host.el?.replaceChildren(),this.updateActions()}applyResult(t,r){this.mapTitle=t.title,this.entries=t.entries,this.pages=t.entries.filter(o=>o.absPath!==void 0).map(o=>({absPath:o.absPath,title:o.title})),this.currentPath=t.current,this.shownPath=t.current,this.mapPathValue=r,this.renderSidebar(),this.updateActions()}revertToShown(){this.currentPath!==this.shownPath&&(this.currentPath=this.shownPath,this.renderSidebar(),this.updateActions())}openPage(t,r){if(!(this.host.mode()!=="site"||!t)){if(t===this.currentPath){r?this.scrollToAnchor(r):this.host.setPreviewScroll(0);return}this.currentPath=t,this.pendingAnchor=r,this.host.setPreviewScroll(0),this.host.markStale(),te(this.host.mode()).preview&&this.host.render()}}step(t){let r=this.pages.findIndex(i=>i.absPath===this.currentPath),o=this.pages[r+t];o&&this.openPage(o.absPath)}scrollToAnchor(t){let r=D(t);if(!r)return;this.host.shadow().getElementById(r)?.scrollIntoView({block:"start"})}clearPendingAnchor(){this.pendingAnchor=void 0}applyPendingAnchor(){let t=this.pendingAnchor;this.pendingAnchor=void 0,t&&this.host.mode()==="site"&&this.host.nextFrame(()=>this.scrollToAnchor(t))}updateActions(){let{prevAction:t,nextAction:r}=this.host;if(!t||!r)return;let o=this.host.mode()==="site";if(t.toggleClass("dita-hidden",!o),r.toggleClass("dita-hidden",!o),!o)return;let i=this.pages.findIndex(a=>a.absPath===this.currentPath),n=i>0?this.pages[i-1]:void 0,s=i>=0?this.pages[i+1]:void 0;this.setAction(t,n,"Previous topic"),this.setAction(r,s,"Next topic")}setAction(t,r,o){let i=r===void 0;t.toggleClass("is-disabled",i),t.setAttribute("aria-disabled",i?"true":"false"),t.setAttribute("aria-label",r?`${o}: ${r.title}`:o)}renderSidebar(){let t=this.host.el;if(!t)return;let r=t.querySelector(".dita-site-nav-scroll")?.scrollTop??0;t.replaceChildren();let i=t.createDiv({cls:"dita-site-nav-header"}).createDiv({cls:"dita-site-nav-title",text:this.mapTitle??this.host.file()?.basename??"Site"}),n=`dita-site-nav-title-${++this.titleSeq}`;i.id=n;let s=t.createDiv({cls:"dita-site-nav-scroll"}),a=s.createEl("nav",{cls:"dita-site-nav-tree"}),c=Er(_r.moment.locale());if(a.setAttribute("aria-labelledby",n),this.entries.length===0){s.createDiv({cls:"dita-site-nav-empty",text:c.noTopics});return}let d=[{depth:-1,list:a.createEl("ul",{cls:"dita-site-tree"})}];for(let h=0;h<this.entries.length;h++){let g=this.entries[h];for(;d.length>1&&d[d.length-1].depth>=g.depth;)d.pop();let v=d[d.length-1].list.createEl("li",{cls:"dita-site-item"}),w=this.entries[h+1],E=w!==void 0&&w.depth>g.depth;if(g.isGroup||!g.absPath){let k=v.createDiv({cls:"dita-site-group"});g.role&&k.createSpan({cls:"dita-site-role",text:g.role}),k.createSpan({cls:"dita-site-group-label",text:g.title})}else{let k=v.createEl("a",{cls:"dita-site-link",href:"#"});k.dataset.siteTarget=g.absPath,g.role&&k.createSpan({cls:"dita-site-role",text:g.role}),k.createSpan({cls:"dita-site-label",text:g.title}),g.absPath===this.currentPath&&(k.addClass("is-active"),k.setAttribute("aria-current","page"))}if(E){let k=v.createEl("ul",{cls:"dita-site-children"});d.push({depth:g.depth,list:k})}}s.scrollTop=r;let f=s.querySelector(".dita-site-link.is-active");f&&this.host.nextFrame(()=>{if(!f.isConnected)return;let h=f.getBoundingClientRect(),g=s.getBoundingClientRect();h.top<g.top?s.scrollTop-=g.top-h.top+8:h.bottom>g.bottom&&(s.scrollTop+=h.bottom-g.bottom+8)})}onNavHover(t){let r=t.target?.closest("a[data-site-target]"),o=r?.dataset.siteTarget,i=this.host.vaultRoot(),n=this.host.file();if(!r||!o||!i||!n)return;let s=Ne(i,n.path,o);s&&this.host.app.workspace.trigger("hover-link",{event:t,source:Je,hoverParent:this.host.hoverParent,targetEl:r,linktext:s.path,sourcePath:n.path})}onNavClick(t){let r=t.target?.closest("[data-site-target]"),o=r?.dataset.siteTarget;if(!(!r||!o)){if(t.preventDefault(),_r.Keymap.isModEvent(t)){this.host.openSource(o,{},t);return}this.openPage(o)}}};var et=require("path");function pa(e,t){let r=(0,et.relative)(e,t);return bt(r)?void 0:r.split(et.sep).join("/")}function ua(e,t){if(typeof t!="string"||t==="")return;let r=(0,et.resolve)(e,t);return bt((0,et.relative)(e,r))?void 0:r}var rt=require("obsidian");var _e=require("obsidian");var Vi=["dita","ditamap"];function fa(e){let t=e.lastIndexOf("."),r=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t>r+1?e.slice(t+1).toLowerCase():""}function zt(e){return Vi.includes(e.toLowerCase())}function yt(e){return e.toLowerCase()==="ditamap"}function ha(e){return zt(fa(e))}function tt(e){return yt(fa(e))}var zi=200,Ut=class extends _e.SuggestModal{constructor(r,o,i,n){super(r);this.onPick=n;this.items=o,this.setPlaceholder(i)}onPick;items;getSuggestions(r){let o=r.trim().toLowerCase();return o?this.items.filter(i=>i.name.toLowerCase().includes(o)||i.id.includes(o)):[...this.items]}renderSuggestion(r,o){o.setText(r.name)}onChooseSuggestion(r){this.onPick(r)}},qr=class extends _e.SuggestModal{files;constructor(t){super(t),this.files=t.vault.getFiles().filter(r=>zt(r.extension)).sort((r,o)=>r.path.localeCompare(o.path)),this.setPlaceholder("Open a DITA topic or map\u2026"),this.setInstructions([{command:"\u21B5",purpose:"to open"},{command:_e.Platform.isMacOS?"cmd \u21B5":"ctrl \u21B5",purpose:"to open in new tab"}]),this.scope.register(["Mod"],"Enter",r=>{let o=this.chooser;return o?(o.useSelectedItem(r),!1):!0})}getSuggestions(t){let r=t.trim().toLowerCase();if(!r)return this.files.slice(0,zi);let o=this.files.filter(i=>i.path.toLowerCase().includes(r));return o.sort((i,n)=>Number(n.basename.toLowerCase().includes(r))-Number(i.basename.toLowerCase().includes(r))||i.path.localeCompare(n.path)),o.slice(0,zi)}renderSuggestion(t,r){r.createDiv({text:t.basename}),r.createDiv({cls:"dita-suggest-path",text:t.path})}onChooseSuggestion(t,r){this.app.workspace.getLeaf(_e.Keymap.isModEvent(r)).openFile(t)}},Hr=class extends _e.SuggestModal{constructor(r,o,i){super(r);this.files=o;this.onPick=i;this.setPlaceholder("Choose a DITAVAL file\u2026")}files;onPick;getSuggestions(r){let o=r.trim().toLowerCase();return(o?this.files.filter(n=>n.toLowerCase().includes(o)):[...this.files]).slice(0,zi)}renderSuggestion(r,o){o.createDiv({text:r.split("/").pop()??r}),o.createDiv({cls:"dita-suggest-path",text:r})}onChooseSuggestion(r){this.onPick(r)}};var lp={otherprops:"Other props"};function ma(e){return lp[e]??e.charAt(0).toUpperCase()+e.slice(1)}function Ui(e){return e===0?"Nothing is hidden.":e===1?"1 element is hidden.":`${e} elements are hidden.`}var Vr=class{constructor(t,r,o,i){this.parent=t;this.host=r;this.isIgnored=o;this.onClose=i;this.el=t.createDiv({cls:"dita-profile-panel"}),this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label","Conditional processing"),this.el.hide()}parent;host;isIgnored;onClose;el;status;showAllButton;opened=!1;onPointerDown=t=>{let r=t.target;r&&(this.el.contains(r)||this.isIgnored(r))||this.close()};onKeyDown=t=>{t.key==="Escape"&&(t.stopPropagation(),this.close())};get isOpen(){return this.opened}open(){if(this.opened)return;this.opened=!0,this.refresh(),this.el.show(),this.el.ownerDocument.addEventListener("mousedown",this.onPointerDown,!0),this.el.addEventListener("keydown",this.onKeyDown),this.el.querySelector("button, input")?.focus()}close(){this.opened&&(this.opened=!1,this.el.hide(),this.el.ownerDocument.removeEventListener("mousedown",this.onPointerDown,!0),this.el.removeEventListener("keydown",this.onKeyDown),this.onClose())}destroy(){this.close(),this.el.remove()}refresh(){if(!this.opened)return;let t=this.host;this.el.empty(),this.el.createDiv({cls:"dita-profile-title",text:"Conditional processing"});let r=this.el.createDiv({cls:"dita-profile-file"}),o=t.ditavalPath();r.createSpan({cls:"dita-profile-file-label",text:"DITAVAL"});let i=r.createSpan({cls:"dita-profile-file-name",text:o?o.split("/").pop()??o:"None"});o&&i.setAttribute("title",o),r.createEl("button",{cls:"dita-profile-button",text:o?"Change\u2026":"Choose\u2026"}).addEventListener("click",()=>t.chooseDitaval()),o&&r.createEl("button",{cls:"dita-profile-button",text:"Clear"}).addEventListener("click",()=>t.clearDitaval());let s=t.ditavalError();s&&this.el.createDiv({cls:"dita-profile-error",text:s});let a=t.groups(),c=t.hidden(),u=t.ditaval(),d=this.el.createDiv({cls:"dita-profile-values"});a.length===0&&d.createDiv({cls:"dita-profile-empty",text:"This page has no profiled content."});for(let w of a){let E=d.createDiv({cls:"dita-profile-group"});E.createDiv({cls:"dita-profile-group-title",text:ma(w.att)});for(let k of w.values){let F=yr(u,w.att,k)==="exclude",A=E.createEl("label",{cls:"dita-profile-row"}),S=A.createEl("input",{type:"checkbox"});S.checked=!F&&!c.has(`${w.att}:${k}`),A.createSpan({text:k}),F?(S.disabled=!0,A.addClass("is-by-file"),A.setAttribute("title","Left out by the DITAVAL file")):S.addEventListener("change",()=>t.setValueHidden(w.att,k,!S.checked))}}let h=this.el.createDiv({cls:"dita-profile-options"}).createEl("label",{cls:"dita-profile-row"}),g=h.createEl("input",{type:"checkbox"});g.checked=t.highlight(),h.createSpan({text:"Highlight profiled content"}),g.addEventListener("change",()=>t.setHighlight(g.checked));let x=this.el.createDiv({cls:"dita-profile-footer"});this.status=x.createSpan({cls:"dita-profile-status",text:Ui(t.hiddenCount())});let v=x.createEl("button",{cls:"dita-profile-button",text:"Show all"});v.disabled=c.size===0,v.addEventListener("click",()=>t.showAll()),this.showAllButton=v}updateStatus(){this.opened&&(this.status?.setText(Ui(this.host.hiddenCount())),this.showAllButton&&(this.showAllButton.disabled=this.host.hidden().size===0))}};var zr=require("fs"),me=require("path");var Ur={hidden:[],highlight:!0},cp=500;function ba(e){return/\.ditaval$/i.test(e)}function va(e){return typeof e!="string"||!ba(e)||(0,me.isAbsolute)(e)||/^([a-zA-Z]:|[\\/])/.test(e)?!1:!e.split(/[\\/]/).some(t=>t==="..")}function ya(e){let t=typeof e=="object"&&e!==null?e:{},r=[];if(Array.isArray(t.hidden)){let i=new Set;for(let n of t.hidden)if(!(typeof n!="string"||n.indexOf(":")<=0||i.has(n))&&(i.add(n),r.push(n),r.length>=cp))break}let o={hidden:r,highlight:typeof t.highlight=="boolean"?t.highlight:Ur.highlight};return va(t.ditaval)&&(o.ditaval=t.ditaval.replace(/\\/g,"/")),o}function wa(e){return e.ditaval===void 0&&e.hidden.length===0&&e.highlight===Ur.highlight}function xa(e,t){if(!va(t))return;let r=(0,me.resolve)(e,t),o=(0,me.relative)(e,r);return o===""||o.startsWith("..")||(0,me.isAbsolute)(o)?void 0:r}function Ea(e){let t;try{t=(0,zr.readFileSync)(e,"utf-8")}catch(o){return o.code==="ENOENT"?{error:"The DITAVAL file does not exist.",missing:!0}:{error:`The DITAVAL file could not be read: ${o instanceof Error?o.message:String(o)}`}}let r=wi(t.replace(/^\uFEFF/,""));return r.error!==void 0?{ditaval:r,error:`The DITAVAL file is not well-formed XML (${r.error}).`}:{ditaval:r}}function ka(e,t){if(!(!e&&t.length===0))return{ditaval:e,hidden:new Set(t)}}var dp=new Set(["node_modules"]),pp=8,ga=500;function Aa(e){let t=[],r=(o,i)=>{if(t.length>=ga)return;let n;try{n=(0,zr.readdirSync)(o,{withFileTypes:!0})}catch{return}for(let s of n){if(s.name.startsWith(".")||dp.has(s.name))continue;let a=(0,me.join)(o,s.name);if(s.isDirectory())i<pp&&r(a,i+1);else if(s.isFile()&&ba(s.name)&&(t.push((0,me.relative)(e,a).split(me.sep).join("/")),t.length>=ga))return}};return r(e,0),t.sort((o,i)=>o.localeCompare(i))}var Wr=class{constructor(t){this.host=t}host;profile={...Ur,hidden:[]};ditaval;ditavalAbs;ditavalError;filteredCount=0;panel;get state(){return this.profile}get isDefault(){return wa(this.profile)}hasDitaval(){return this.profile.ditaval!==void 0}get dependency(){return this.ditavalAbs}attach(){let t=this.host.container();t&&(this.panel=new Vr(t,this.panelHost(),r=>this.host.isIgnoredClick(r),()=>this.updateAction()),this.reload(),this.updateAction())}restore(t){this.profile=ya(t),this.reload(),this.host.body()&&this.applyState()}filter(){return ka(this.ditaval,this.profile.hidden)}reload(){let t=this.ditavalAbs;this.ditaval=void 0,this.ditavalAbs=void 0,this.ditavalError=void 0;let r=this.profile.ditaval,o=this.host.app?.vault.adapter;if(t&&this.host.removeDependency(t),!r||!(o instanceof rt.FileSystemAdapter))return;let i=xa(o.getBasePath(),r);if(!i){this.ditavalError="The DITAVAL path points outside the vault.";return}this.ditavalAbs=i,this.host.addDependency(i);let n=Ea(i);this.ditavalError=n.error,n.error===void 0&&(this.ditaval=n.ditaval)}applyFilter(){let t=this.host.body();if(!t)return;t.classList.toggle("hide-profiling",!this.profile.highlight);let r=this.filter(),o=new Map,i=0;t.querySelectorAll("[data-profile-keys]").forEach(n=>{let s=n.getAttribute("data-profile-keys")??"",a=o.get(s);a===void 0&&(a=wr(vr(s),r),o.set(s,a)),n.classList.toggle("profile-filtered-out",a),a&&!n.parentElement?.closest(".profile-filtered-out")&&i++}),this.filteredCount=i,this.updateAction(),this.panel?.updateStatus()}reset(){this.filteredCount=0,this.updateAction()}setVisible(t){let r=this.host.action();r&&(r.toggleClass("dita-hidden",!t),t||this.panel?.close())}togglePanel(){this.panel&&(this.panel.isOpen?this.panel.close():this.panel.open())}refreshPanel(){this.panel?.refresh()}destroy(){this.panel?.destroy(),this.panel=void 0}choose(){let t=this.host.app.vault.adapter;if(!(t instanceof rt.FileSystemAdapter)){new rt.Notice("DITA Viewer needs a vault stored on the local file system.");return}let r=Aa(t.getBasePath());if(r.length===0){new rt.Notice("No .ditaval files were found in this vault.");return}new Hr(this.host.app,r,o=>this.set(o)).open()}clear(){this.set(void 0)}set(t){this.profile={...this.profile,ditaval:t},t===void 0&&delete this.profile.ditaval,this.reload(),this.ditavalError&&new rt.Notice(this.ditavalError),this.changed(),this.panel?.refresh()}applyState(){this.changed(),this.panel?.refresh()}changed(){this.host.saveLayout(),this.applyFilter(),this.host.refreshFind();let t=this.host.mode();this.host.isMapFile()&&(t==="site"||t==="book")&&(this.host.markStale(),this.host.render())}updateAction(){let t=this.host.action();if(!t)return;let r=this.filter()!==void 0||this.ditavalError!==void 0;t.toggleClass("is-active",r);let o=["Conditional processing"];this.profile.ditaval&&o.push(this.profile.ditaval.split("/").pop()??this.profile.ditaval),this.ditavalError&&o.push(this.ditavalError),this.filteredCount>0&&o.push(`${this.filteredCount} hidden`),t.setAttribute("aria-label",o.join(" \xB7 "))}panelHost(){return{groups:()=>{let t=[],r=new Set;return this.host.body()?.querySelectorAll("[data-profile-keys]").forEach(o=>{let i=o.getAttribute("data-profile-keys")??"";r.has(i)||(r.add(i),t.push(vr(i)))}),Ei(t,this.profile.hidden)},hidden:()=>new Set(this.profile.hidden),ditaval:()=>this.ditaval,ditavalPath:()=>this.profile.ditaval,ditavalError:()=>this.ditavalError,highlight:()=>this.profile.highlight,hiddenCount:()=>this.filteredCount,setValueHidden:(t,r,o)=>{let i=`${t}:${r}`,n=this.profile.hidden.filter(s=>s!==i);this.profile={...this.profile,hidden:o?[...n,i]:n},this.changed()},showAll:()=>{this.profile={...this.profile,hidden:[]},this.changed(),this.panel?.refresh()},setHighlight:t=>{this.profile={...this.profile,highlight:t},this.host.body()?.classList.toggle("hide-profiling",!t),this.host.saveLayout()},chooseDitaval:()=>this.choose(),clearDitaval:()=>this.clear()}}};var up=300;function Wi(e){e?.hide?.()}function fp(e,t){let r=e;if(!(r.staticPos||typeof r.position!="function")){r.staticPos=t;try{r.position()}catch{}}}var jr=class{constructor(t){this.host=t}host;popover=null;link;pointer;hideTimer=0;hideTimerWin;get hoverPopover(){return this.popover}set hoverPopover(t){this.popover=t;let r=t?.targetEl,o=this.host.host();t&&this.pointer&&o&&r===o&&fp(t,this.pointer)}left(){this.link=void 0,this.pointer=void 0}onMove(t){let r=this.host.host(),o=this.targetAt(t.target);if(o&&r&&(this.pointer={x:t.clientX,y:t.clientY}),o?.el===this.link)return;this.link=o?.el;let i=r?.win??window;this.hideTimerWin&&this.hideTimerWin.clearTimeout(this.hideTimer),this.hideTimerWin=void 0;let n=this.host.file();if(!o||!r||!n){this.hideTimerWin=i,this.hideTimer=i.setTimeout(()=>{let s=this.hoverPopover;s&&!this.link&&!s.hoverEl?.matches(":hover")&&Wi(s)},up);return}Wi(this.hoverPopover),r.ownerDocument.body.dispatchEvent(new MouseEvent("mouseover",{bubbles:!0})),this.host.app.workspace.trigger("hover-link",{event:t,source:Je,hoverParent:this.host.hoverParent,targetEl:r,linktext:o.linktext,sourcePath:n.path})}destroy(){(this.hideTimerWin??this.host.host()?.win??window).clearTimeout(this.hideTimer),this.hideTimerWin=void 0,Wi(this.hoverPopover)}targetAt(t){let r=this.host.vaultRoot(),o=this.host.file(),i=t instanceof Element?t:null;if(!i||!r||!o)return;let n=u=>u.closest("[data-dita-book-file]")?.getAttribute("data-dita-book-file")??void 0,s=i.closest("a.map-tree-link[data-href]")??i.closest("[data-dita-book-xref]")??i.closest("a[data-dita-href]")??i.closest("a[href]");if(!s)return;let a=s.getAttribute("data-href")??s.getAttribute("data-dita-book-xref")??s.getAttribute("data-dita-href")??s.getAttribute("href")??"";if(!a||Ze(a)||a.startsWith("#"))return;let c=Ne(r,o.path,a,n(s));if(c)return{el:s,linktext:c.fragment?`${c.path}#${c.fragment}`:c.path}}};var j=require("obsidian");var re=require("path");var wt={blockSize:16,blockOffset:3,cellSize:15,cellOffset:2,inlineSize:11,inlineOffset:1};function Ta(e){let t=e.getAttribute("data-conref");return t==="inline"||t==="cell"?t:"block"}function xt(e,t,r){let o=parseFloat(e.getPropertyValue(t));return Number.isFinite(o)?o:r}function Gr(e){let t=parseFloat(e);return Number.isFinite(t)?t:0}function Sa(e,t,r){let o=Gr(t.borderLeftWidth),i=Gr(t.borderTopWidth),n=Gr(t.borderRightWidth),s=Gr(t.borderBottomWidth);if(r==="inline"){let h=xt(t,"--conref-icon-inline-size",wt.inlineSize),g=xt(t,"--conref-icon-inline-offset",wt.inlineOffset),x=e.right-n-g,v=(e.top+i+e.bottom-s)/2;return{left:x-h,top:v-h/2,right:x,bottom:v+h/2}}let a=r==="cell",c=a?xt(t,"--conref-icon-cell-size",wt.cellSize):xt(t,"--conref-icon-block-size",wt.blockSize),u=a?xt(t,"--conref-icon-cell-offset",wt.cellOffset):xt(t,"--conref-icon-block-offset",wt.blockOffset),d=e.left+o+u,f=e.top+i+u;return{left:d,top:f,right:d+c,bottom:f+c}}function Ca(e,t,r){return t>=e.left-3&&t<=e.right+3&&r>=e.top-3&&r<=e.bottom+3}function Da(e,t){if(!t||t.startsWith("#"))return;let r=Jo(e),o=r.find(i=>i.attr==="href"&&i.value===t)??r.find(i=>i.attr==="href"&&D(i.value)===D(t));return o?ei(e,o.valueStart):void 0}var Kr=class{constructor(t){this.host=t}host;pending;returnMode;get backMode(){return this.returnMode}request(t){let r=t??{},o=typeof r.ditaLine=="number"&&Number.isFinite(r.ditaLine)?r.ditaLine:void 0,i=typeof r.ditaCol=="number"&&Number.isFinite(r.ditaCol)?r.ditaCol:void 0,n=typeof r.ditaId=="string"&&r.ditaId?r.ditaId:void 0;if(o===void 0&&n===void 0){typeof r.line=="number"&&Number.isFinite(r.line)&&this.goToLine(r.line);return}this.pending={line:o,col:i,id:n},this.applyPending()}applyPending(){let t=this.pending,r=this.host.editor();if(!(!t||!r)&&!(t.id&&r.getText()==="")){if(this.pending=void 0,t.id){this.revealId(t.id);return}this.showSource(t.line??0,t.col??0)}}clearBack(){this.returnMode=void 0,this.updateBackAction()}reset(){this.pending=void 0,this.clearBack()}updateBackAction(){this.host.showBackTo(this.returnMode)}openReference(t,r){let o=this.host.file(),i=this.host.vaultRoot();if(!o||!i)return;let n=(0,re.join)(i,o.path);if(t.kind==="key"){let c=da(t.value),u=this.host.keys(),d=u?Bt(u)?.get(c):void 0,f=d?.href??"",h=f?qi(f):"";if(!d||!h){new j.Notice(`Key "${c}" has no file target.`);return}let g=Hi(f);this.openSource((0,re.resolve)(d.baseDir,h),g?{id:g}:{},r);return}let s=qi(t.value),a=Hi(t.value);if(!s){a&&this.revealId(a);return}if(/^(https?:|mailto:)/i.test(t.value)){window.open(t.value,"_blank");return}this.openSource((0,re.resolve)((0,re.dirname)(n),s),a?{id:a}:{},r)}openSource(t,r,o){let i=this.host.vaultRoot();if(!i)return;let n=(0,re.relative)(i,t);if(n.startsWith("..")||(0,re.isAbsolute)(n)){new j.Notice("The target file is outside the vault.");return}let s=(0,j.normalizePath)(n);if(s===this.host.file()?.path){r.id?this.revealId(r.id):r.line!==void 0&&this.showSource(r.line,r.col??0);return}let a=this.host.app.vault.getAbstractFileByPath(s);if(!(a instanceof j.TFile)){new j.Notice(`File not found: ${n}`);return}let c=r.id?{ditaId:r.id}:r.line!==void 0?{ditaLine:r.line,ditaCol:r.col??0}:void 0;this.host.app.workspace.getLeaf(o?j.Keymap.isModEvent(o):!1).openFile(a,c?{eState:c}:void 0)}revealId(t){let r=this.host.editor();if(!r)return;let o=We(t).elementId,i=Js(r.getText(),o);if(!i){new j.Notice(`No element with id "${o}" in this file.`);return}this.showSource(i.line,i.col)}showSource(t,r){let o=this.host.editor();if(!o)return;let i=te(this.host.mode()).editor,n=this.host.mode();i||(this.host.setMode("split"),this.returnMode=n,this.updateBackAction()),this.host.quietSync();let s=()=>{o.reveal(t,r),o.focus()};i?s():this.host.nextFrame(s)}goToLine(t){if(!this.host.editor())return;if(te(this.host.mode()).editor){this.showSource(t,0);return}let r=this.host.offsetForLine(t);if(r===void 0){this.showSource(t,0);return}this.host.setPreviewScroll(Math.max(0,r))}revealOutlineEntry(t){let r=Da(this.host.getViewData(),t);if(r){this.showSource(r.line,r.col);return}let o=this.host.file();if(!o||!t||t.startsWith("#"))return;let i=this.host.app.vault.getAbstractFileByPath((0,j.normalizePath)((0,re.join)((0,re.dirname)(o.path),D(t.split("#")[0]))));if(i instanceof j.TFile){this.openSourceBeside(i,0,0);return}new j.Notice("The topic for this outline entry was not found.")}openSourceBeside(t,r,o){let i=this.host.app.workspace.getLeaf("split","vertical"),n={ditaLine:Number.isFinite(r)?r:0,ditaCol:Number.isFinite(o)?o:0};i.openFile(t,{eState:n}).then(()=>this.host.setSourceMode(i.view))}revealBookSection(t,r){let o=t.getAttribute("data-dita-book-file"),i=this.host.vaultRoot();if(!o||!i)return;let n=(0,re.relative)(i,o);if(n.startsWith("..")||(0,re.isAbsolute)(n)){new j.Notice("The topic is outside the vault.");return}let s=this.host.app.vault.getAbstractFileByPath((0,j.normalizePath)(n));if(!(s instanceof j.TFile)){new j.Notice(`File not found: ${n}`);return}let a=r?.closest("[data-line]"),c=a&&t.contains(a)?a:t.querySelector("[data-line]"),u=c?Number(c.getAttribute("data-line")):0,d=c?Number(c.getAttribute("data-start-col")??0):0;this.openSourceBeside(s,u,d)}conrefBadge(t){let r=t.target?.closest("[data-conref]"),o=r?.ownerDocument.defaultView;if(!r||!o)return;let i=Sa(r.getBoundingClientRect(),o.getComputedStyle(r),Ta(r));return Ca(i,t.clientX,t.clientY)?r:void 0}onConrefHover(t){let r=this.host.previewHost();r&&r.classList.toggle("dv-conref-hot",this.conrefBadge(t)!==void 0)}jumpToConref(t,r){let o=t.getAttribute("data-conref-file"),i=Number(t.getAttribute("data-conref-line")),n=Number(t.getAttribute("data-conref-col")??0);!o||!Number.isFinite(i)||this.openSource(o,{line:i,col:Number.isFinite(n)?n:0},r)}};var De=require("obsidian");var Fa=require("path");var Pa=require("obsidian");function Oa(e){let t="",r=[],o=[];return e.forEach((i,n)=>{n>0&&i.breakBefore&&(t+=""),r.push(t.length),o.push(i.text.length),t+=i.text}),{text:t,starts:r,lengths:o}}function hp(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ra(e,t,r){let o=t.split(/\s+/).filter(Boolean);if(o.length===0)return[];let i=new RegExp(o.map(hp).join("\\s+"),r?"gu":"giu"),n=[];for(let s=i.exec(e);s&&(n.push({start:s.index,end:s.index+s[0].length}),!(n.length>=2e3));s=i.exec(e));return n}function ji(e,t,r){let o=r==="end"?t-1:t,i=0,n=e.starts.length-1;for(;i<n;){let a=i+n+1>>1;e.starts[a]<=o?i=a:n=a-1}let s=Math.min(Math.max(0,o-e.starts[i]),e.lengths[i]-1);return{part:i,offset:r==="end"?s+1:s}}var gp=1,Xr=class{constructor(t){this.host=t;let r=gp++;if(this.allName=`dita-find-${r}`,this.currentName=`dita-find-current-${r}`,this.win=t.shadow.host.ownerDocument.defaultView??window,this.canHighlight=typeof this.win.CSSStyleSheet=="function"&&typeof this.win.Highlight=="function"&&typeof this.win.CSS?.highlights?.set=="function",this.canHighlight){let o=new this.win.CSSStyleSheet;o.replaceSync(`::highlight(${this.allName}) { background-color: var(--text-highlight-bg, #ffd54f); color: inherit; }::highlight(${this.currentName}) { background-color: var(--interactive-accent, #ff7043); color: var(--text-on-accent, #fff); }`),t.shadow.adoptedStyleSheets=[...t.shadow.adoptedStyleSheets,o],this.sheet=o}this.bar=t.barParent.createDiv({cls:"dita-find"}),this.input=this.bar.createEl("input",{type:"text",cls:"dita-find-input",attr:{placeholder:"Find","aria-label":"Find in preview",spellcheck:"false"}}),this.count=this.bar.createDiv({cls:"dita-find-count"}),this.caseButton=this.button("case-sensitive","Match case",()=>this.toggleCase()),this.button("chevron-up","Previous match (Shift+Enter)",()=>this.step(-1)),this.button("chevron-down","Next match (Enter)",()=>this.step(1)),this.button("x","Close (Esc)",()=>this.close()),this.input.addEventListener("input",()=>this.search()),this.input.addEventListener("keydown",o=>this.onKey(o))}host;bar;input;count;caseButton;allName;currentName;win;sheet;canHighlight;ranges=[];current=-1;matchCase=!1;opened=!1;lastQuery="";get isOpen(){return this.opened}open(){let t=this.host.selectedText().trim();t&&!t.includes(`
`)&&t.length<=200&&(this.input.value=t),this.opened=!0,this.bar.addClass("is-open"),this.bar.parentElement?.addClass("has-find"),this.input.focus(),this.input.select(),this.search()}close(){this.opened&&(this.opened=!1,this.bar.removeClass("is-open"),this.bar.parentElement?.removeClass("has-find"),this.clearHighlights(),this.host.onClose())}refresh(){this.opened&&this.search(!0)}destroy(){this.clearHighlights(),this.bar.remove(),this.bar.parentElement?.removeClass("has-find");let t=this.sheet;if(t){let r=this.host.shadow;r.adoptedStyleSheets=r.adoptedStyleSheets.filter(o=>o!==t)}this.sheet=void 0}search(t=!1){let r=this.input.value,o=t&&r===this.lastQuery?this.current:0;this.lastQuery=r,this.ranges=this.findRanges(r),this.current=this.ranges.length===0?-1:Math.min(Math.max(0,o),this.ranges.length-1),this.paint(),!t&&this.current>=0&&this.reveal()}findRanges(t){if(!t.trim())return[];let r=this.textNodes(),o=Oa(r.parts),i=[];for(let n of Ra(o.text,t,this.matchCase)){let s=ji(o,n.start,"start"),a=ji(o,n.end,"end"),c=this.host.body.ownerDocument.createRange();c.setStart(r.nodes[s.part],s.offset),c.setEnd(r.nodes[a.part],a.offset),i.push(c)}return i}textNodes(){let r=this.host.body.ownerDocument.createTreeWalker(this.host.body,NodeFilter.SHOW_TEXT),o=[],i=[],n=new Map,s=new Map,a=d=>{let f=s.get(d);return f===void 0&&(f=d.getClientRects().length>0&&!d.closest(".dv-visually-hidden, script, style"),s.set(d,f)),f},c=d=>{let f=n.get(d);if(f)return f;let h=d;for(;h.parentElement&&h!==this.host.body;){let g=this.win.getComputedStyle(h).display;if(!g.startsWith("inline")&&g!=="contents")break;h=h.parentElement}return n.set(d,h),h},u;for(let d=r.nextNode();d;d=r.nextNode()){let f=d.parentElement;if(!f||d.data.length===0||!a(f))continue;let h=c(f);o.push(d),i.push({text:d.data,breakBefore:u!==void 0&&h!==u}),u=h}return{nodes:o,parts:i}}paint(){if(this.canHighlight){let r=this.win.CSS.highlights;if(r.delete(this.allName),r.delete(this.currentName),this.ranges.length>0&&(r.set(this.allName,new this.win.Highlight(...this.ranges)),this.current>=0)){let o=new this.win.Highlight(this.ranges[this.current]);o.priority=1,r.set(this.currentName,o)}}let t=this.ranges.length;this.count.setText(this.input.value.trim()?t===0?"No results":`${this.current+1} / ${t>=2e3?`${t}+`:t}`:""),this.bar.toggleClass("has-no-results",t===0&&!!this.input.value.trim())}clearHighlights(){this.canHighlight&&(this.win.CSS.highlights.delete(this.allName),this.win.CSS.highlights.delete(this.currentName)),this.ranges=[],this.current=-1}step(t){this.ranges.length!==0&&(this.current=(this.current+t+this.ranges.length)%this.ranges.length,this.paint(),this.reveal())}reveal(){this.ranges[this.current]?.startContainer.parentElement?.scrollIntoView({block:"center",inline:"nearest"})}button(t,r,o){let i=this.bar.createDiv({cls:"clickable-icon dita-find-button",attr:{"aria-label":r,role:"button",tabindex:"0"}});return(0,Pa.setIcon)(i,t),i.addEventListener("click",o),i.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),o())}),i}toggleCase(){this.matchCase=!this.matchCase,this.caseButton.toggleClass("is-active",this.matchCase),this.search()}onKey(t){t.key==="Enter"?(t.preventDefault(),this.step(t.shiftKey?-1:1)):t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.close())}};var Yr=class{constructor(t){this.host=t}host;find;selection(){let t=this.host.shadow(),r=this.host.host()?.ownerDocument;return t?.getSelection?.()??r?.getSelection()??null}showSearch(){if(!te(this.host.mode()).preview){this.host.editor()?.openSearch();return}let t=this.host.shadow(),r=this.host.body(),o=this.host.container(),i=this.host.scroller();!t||!r||!o||!i||(this.find??=new Xr({shadow:t,body:r,barParent:o,selectedText:()=>this.selection()?.toString()??"",onClose:()=>i.focus({preventScroll:!0})}),this.find.open())}refreshFind(){this.find?.refresh()}closeFind(){this.find?.close()}destroy(){this.find?.destroy(),this.find=void 0}selectAll(){let t=this.host.body(),r=this.selection();t&&r&&r.selectAllChildren(t)}async copySelection(){let t=this.selection()?.toString()??"";if(t)try{await navigator.clipboard.writeText(t)}catch(r){console.warn("DITA Viewer: could not copy the selection",r)}}onKey(t){if((t.ctrlKey||t.metaKey)&&!t.altKey&&!t.shiftKey&&t.key.toLowerCase()==="a"){t.preventDefault(),this.selectAll();return}if(t.key!=="Enter"&&t.key!==" "&&t.key!=="Spacebar")return;let r=t.composedPath()[0],o=r instanceof Element?r.closest("[data-conref]"):null;o&&(t.preventDefault(),this.host.nav().jumpToConref(o))}onContextMenu(t){t.preventDefault();let r=t.target,o=r?.closest("a.map-tree-link[data-href]"),i=this.host.mode(),n=i==="book"||i==="site"?r?.closest("[data-dita-book-file]"):null,s=(this.selection()?.toString()??"")!=="",a=this.host.nav(),c=new De.Menu,u=this.host.backMode();if(u&&u!==i&&(c.addItem(d=>d.setTitle(`Back to ${de[u]}`).setIcon("arrow-left").onClick(()=>this.host.goBack())),c.addSeparator()),o){let d=o.getAttribute("data-href")??"";c.addItem(f=>f.setTitle("Open").setIcon("file-text").onClick(()=>this.openRelative(d))),c.addItem(f=>f.setTitle("Reveal in source").setIcon("code").onClick(()=>a.revealOutlineEntry(d))),c.addSeparator()}else if(n)c.addItem(d=>d.setTitle("Reveal in source").setIcon("code").onClick(()=>a.revealBookSection(n,r))),c.addSeparator();else if(this.host.mode()==="split"){let d=r?.closest("[data-line]");d&&(c.addItem(f=>f.setTitle("Reveal in source").setIcon("code").onClick(()=>this.revealLine(d))),c.addSeparator())}c.addItem(d=>d.setTitle("Copy").setIcon("copy").setDisabled(!s).onClick(()=>{this.copySelection()})),c.addItem(d=>d.setTitle("Select all").setIcon("text-select").onClick(()=>this.selectAll())),c.showAtMouseEvent(t)}onClick(t){let r=this.host.nav(),o=r.conrefBadge(t);if(o){t.preventDefault(),r.jumpToConref(o,t);return}let i=t.target?.closest("a.map-tree-link[data-href]");if(i&&this.host.file()){t.preventDefault(),this.openRelative(i.getAttribute("data-href")??"",t);return}let n=t.target?.closest("[data-dita-book-xref]");if(n){t.preventDefault();let d=n.getAttribute("data-dita-book-xref")??"";this.host.mode()==="site"?this.jumpInSite(d):this.jumpInBook(d);return}let s=t.target?.closest("a[data-dita-href]");if(s&&this.host.file()){t.preventDefault();let d=s.getAttribute("data-dita-href")??"";if(Ze(d))window.open(d,"_blank");else if(d&&!d.startsWith("#")){let f=s.closest("[data-dita-book-file]");this.openRelative(d,t,f?.getAttribute("data-dita-book-file")??void 0)}return}let a=t.target?.closest("a[href]");if(!a||!this.host.file()){this.jumpToSource(t);return}let c=a.getAttribute("href")??"";if(t.preventDefault(),Ze(c)){window.open(c,"_blank");return}if(c.startsWith("#")){this.host.shadow()?.getElementById(D(c.slice(1)))?.scrollIntoView({block:"start"});return}let u=a.closest("[data-dita-book-file]");this.openRelative(c,t,u?.getAttribute("data-dita-book-file")??void 0)}openRelative(t,r,o){let i=this.host.vaultRoot(),n=this.host.file();if(!i||!n)return;let s=Ne(i,n.path,t,o);if(!s)return;if(this.host.mode()==="site"&&!(r&&De.Keymap.isModEvent(r))){let c=(0,Fa.resolve)(i,s.path);if(this.host.site()?.hasPage(c)){this.jumpInSite(s.fragment?`${c}#${s.fragment}`:c);return}}let a=this.host.app.vault.getAbstractFileByPath((0,De.normalizePath)(s.path));a instanceof De.TFile&&this.host.app.workspace.getLeaf(r?De.Keymap.isModEvent(r):!1).openFile(a)}jumpInBook(t){if(!t)return;let r=t.indexOf("#"),o=r<0?t:t.slice(0,r),i=r<0?"":D(t.slice(r+1)),n;if(this.host.shadow()?.querySelectorAll("[data-dita-book-file]").forEach(a=>{!n&&a.getAttribute("data-dita-book-file")===o&&(n=a)}),!n){o&&this.host.nav().openSource(o,{});return}((i?Array.from(n.querySelectorAll("[id]")).find(a=>a.id===i):void 0)??n).scrollIntoView({block:"start"})}jumpInSite(t){if(!t)return;let r=t.indexOf("#"),o=r<0?t:t.slice(0,r),i=r<0?"":D(t.slice(r+1)),n=this.host.site();if(n){if(o&&o!==n.current){if(n.hasPage(o)){n.openPage(o,i||void 0);return}o&&this.host.nav().openSource(o,i?{id:i}:{});return}i?n.scrollToAnchor(i):this.host.setPreviewScroll(0)}}jumpToSource(t){if(this.host.mode()!=="split"||this.host.host()?.ownerDocument?.getSelection()?.isCollapsed===!1)return;let o=t.target?.closest("[data-line]");o&&this.revealLine(o)}revealLine(t){let r=Number(t.getAttribute("data-line")),o=Number(t.getAttribute("data-start-col")??0);Number.isFinite(r)&&(this.host.quietSync(),this.host.editor()?.reveal(r,Number.isFinite(o)?o:0))}};var bp={set:(e,t)=>window.setTimeout(e,t),clear:e=>window.clearTimeout(e)};function La(e){return{set:(t,r)=>e().setTimeout(t,r),clear:t=>e().clearTimeout(t)}}function Gi(e,t,r=bp){let o,i=!1,n=()=>{i=!1,o=void 0,e()},s=(()=>{i&&r.clear(o),i=!0,o=r.set(n,t())});return s.flush=()=>{i&&(r.clear(o),n())},s.cancel=()=>{i&&(r.clear(o),i=!1,o=void 0)},s.pending=()=>i,s}function vp(e){let t=[],r=0;for(let o of e)t.push(r),r+=o.length+1;return t}function Ma(e,t){let r=vp(e),o=(r[r.length-1]??0)+(e[e.length-1]??"").length,i=(n,s)=>{let a=Math.min(Math.max(0,n),e.length-1);return(r[a]??0)+Math.min(Math.max(0,s),(e[a]??"").length)};return t.flatMap(n=>{if(o===0)return[];let s=i(n.startLine,n.startCol),a=i(n.endLine,n.endCol);return s>=o&&(s=o-1),a<=s&&(a=Math.min(o,s+1)),a>o&&(a=o),[{from:s,to:a,severity:n.severity,message:n.message}]})}var Qr=require("fs");var yp=200;function wp(e){try{let t=(0,Qr.statSync)(e);return`${t.mtimeMs}:${t.size}`}catch{return"?"}}function Ba(e=r=>(0,Qr.readFileSync)(r,"utf8"),t=wp){let r=new Map;return Object.assign(i=>{let n=t(i),s=r.get(i);if(s&&s.stamp===n)return s.ids;let a;if(n!=="?")try{a=je(e(i))}catch{a=void 0}return!r.has(i)&&r.size>=yp&&r.delete(r.keys().next().value),r.set(i,{stamp:n,ids:a}),a},{forget:i=>{r.delete(i)}})}function Ia(e){return e.includes(`\r
`)?`\r
`:`
`}function Ki(e){return e.includes("\r")?e.replace(/\r\n?/g,`
`):e}function $a(e,t){return t===`
`?e:Ki(e).replace(/\n/g,t)}var xp=6,Ep=new Set(["(section)","(example)"]);function kp(e){let t=e.indexOf("<!DOCTYPE");if(t<0)return e;let r=t+9,o,i=!1;for(;r<e.length;r++){let n=e[r];if(o)n===o&&(o=void 0);else if(n==='"'||n==="'")o=n;else if(n==="[")i=!0;else if(n==="]")i=!1;else if(n===">"&&!i){r++;break}}return e.slice(0,t)+e.slice(t,r).replace(/[^\n]/g," ")+e.slice(r)}function Ap(e){let t=[0];for(let r=0;r<e.length;r++)e[r]===`
`&&t.push(r+1);return t}function Tp(e,t,r,o){let i=Math.min(Math.max(0,r),e.length-1);return{line:i,col:o,offset:Math.min(t,e[i]+Math.max(0,o))}}var eo=e=>`${e.startLine}:${e.startCol}`;function Sp(e){let t=new Map,r=o=>{if(o.type==="element"){t.set(eo(o.sourceRange),o);for(let i of o.children)r(i)}};return r(e),t}function Na(e){return e.type!=="element"?!1:e.attributes?.keyref?!0:e.children.some(Na)}function Cp(e,t){if(e.kind==="ref"||e.kind==="head"){let o=t.children.find(i=>i.type==="element"&&i.baseType==="map/topicmeta");return o?o.children.filter(i=>i.type==="element"&&(i.baseType==="map/navtitle"||i.baseType==="map/linktext"||i.baseType==="map/keywords")):[]}let r=t.children.find(o=>o.type==="element"&&o.baseType==="topic/title");return r?[r]:[]}function Dp(e,t,r){if(e.kind==="ref"||e.kind==="head")return Lt(t,r,{keywords:!1}).text||void 0;let o=t.children.find(i=>i.type==="element"&&i.baseType==="topic/title");return o&&se(o,r).trim()||void 0}function _a(e,t=!1,r=new Set){if(e.type!=="element")return r;let o=e.attributes?.["processing-role"],i=o==="resource-only"||o!=="normal"&&t;i&&r.add(eo(e.sourceRange));for(let n of e.children)_a(n,i,r);return r}function Zr(e,t,r,o,i,n){for(let s of e)if(!(s.kind==="keydef"||i.has(eo(s.range)))){if(s.kind==="structural"){Zr(s.children,t,r,o,i,n);continue}if(s.kind==="section"&&Ep.has(n(s))){Zr(s.children,t,r,o,i,n);continue}r.push({heading:n(s),level:Math.min(t+1,xp),position:{start:o(s.range.startLine,s.range.startCol),end:o(s.range.endLine,s.range.endCol)}}),Zr(s.children,t+1,r,o,i,n)}}function qa(e,t){let r=-1;for(let o=0;o<e.length;o++)e[o].position.start.line<=t&&(r=o);return r<0&&e.length>0?0:r}function Op(e,t){let r=Ce(e,t),o=e.children.find(i=>i.type==="element"&&i.tagName==="booktitle")??e.children.find(i=>i.type==="element"&&i.tagName==="title");return r&&o?{name:r,range:o.sourceRange}:void 0}function Rp(e,t,r){let o=kp(e.replace(/^\uFEFF/,"")),i=r?h=>r.get(h):void 0,n,s,a=new Set,c=h=>h.name;try{let h=(t?Z:Se)(W(o));if(n=t?ni(h.root):ii(h.root),t&&(s=Op(h.root,i),a=_a(h.root)),i){let g=Sp(h.root);c=x=>{let v=g.get(eo(x.range)),w=v?Cp(x,v):[];return(v&&w.some(Na)?Dp(x,v,i):void 0)??x.name}}}catch{return}let u=Ap(o),d=(h,g)=>Tp(u,o.length,h,g),f=[];return s&&f.push({heading:s.name,level:1,position:{start:d(s.range.startLine,s.range.startCol),end:d(s.range.endLine,s.range.endCol)}}),Zr(n,s?1:0,f,d,a,c),f}var Jr=class e{static MAX_ENTRIES=50;entries=new Map;headingsFor(t,r,o,i){let n=this.entries.get(t);if(n&&n.text===r&&n.keys===i)return n.headings;let s=Rp(r,o,i)??n?.headings??[];return!n&&this.entries.size>=e.MAX_ENTRIES&&this.entries.delete(this.entries.keys().next().value),this.entries.set(t,{text:r,keys:i,headings:s}),s}lastKnown(t){return this.entries.get(t)?.headings??[]}forget(t){this.entries.delete(t)}};var Ha="outline";function Pp(e){let t=[],r=o=>{let i=o?.vChildren?.children;if(Array.isArray(i))for(let n of i)t.push(n),r(n)};return r(e?.root),t}function Fp(e){return typeof e?.position?.start?.line=="number"&&typeof e.position.end?.line=="number"}function Lp(e,t){if(t===void 0)return null;let r=Pp(e).filter(i=>Fp(i.heading)),o=qa(r.map(i=>i.heading),t);return o<0?null:r[o]}function Va(e,t,r,o){return t?e.find(i=>r(i)===t)??null:e.find(i=>i===o)??e[0]??null}function Mp(e){let t=e;return!!t&&typeof t.getHeadings=="function"&&typeof t.findCorrespondingLeaf=="function"}function za(e){return e.workspace.getLeavesOfType(Ha).filter(t=>!t.isDeferred).map(t=>t.view)}function ot(e,t){for(let r of za(e))if(!(t&&r.file!==t))try{r.requestUpdate?.()}catch{}}function Ua(e,t){for(let r of za(e))if(r.file===t&&!(typeof r.findActiveHeading!="function"||typeof r.setHighlightedItem!="function"))try{r.setHighlightedItem(r.findActiveHeading(null))}catch{}}function Wa(e,t){let r=!0,o=!1,i,n=new WeakSet,s=d=>{let f=d.getHeadings,h=d.findCorrespondingLeaf,g=d.findActiveHeading,x=function(){try{if(r&&this.file&&t.isDita(this.file))return t.headings(this.file)}catch(E){return console.error("DITA Viewer: could not list headings for the Outline",E),[]}return f.call(this)},v=function(){try{if(r&&this.file&&t.isDita(this.file))return t.leafFor(this,this.file)}catch(E){return console.error("DITA Viewer: could not find the pane for the Outline",E),null}return h.call(this)},w=typeof g=="function"?function(E){try{if(r&&this.file&&t.isDita(this.file))return Lp(this.tree,t.activeLine(this,this.file))}catch(k){return console.error("DITA Viewer: could not find the current heading for the Outline",k),null}return g.call(this,E)}:void 0;d.getHeadings=x,d.findCorrespondingLeaf=v,w&&(d.findActiveHeading=w),i=()=>{d.getHeadings===x&&(d.getHeadings=f),d.findCorrespondingLeaf===v&&(d.findCorrespondingLeaf=h),w&&d.findActiveHeading===w&&(d.findActiveHeading=g)}},a=()=>{if(!(!r||o))for(let d of e.workspace.getLeavesOfType(Ha)){if(d.isDeferred){n.has(d)||(n.add(d),d.loadIfDeferred?.().then(a,()=>{}));continue}let f=Object.getPrototypeOf(d.view);if(!Mp(f)){console.warn("DITA Viewer: the Outline view has changed shape; DITA headings stay off the Outline."),o=!0;return}s(f),o=!0,ot(e,null);return}};e.workspace.onLayoutReady(a);let c=e.workspace.on("layout-change",a),u=e.workspace.on("active-leaf-change",a);return()=>{r=!1,e.workspace.offref(c),e.workspace.offref(u),i?.(),ot(e,null)}}var ja=`/*
 * dita-core: host-neutral stylesheet for rendered DITA content.
 *
 * Derived from the VS Code DITA Viewer's media/styles.css (lines 14-905 and the DITAMAP tree section, the
 * topic-content rules, plus the .ditamap outline tree and reltable rules; book/site chrome stays with the VS Code host).
 * Differences from that file, and nothing else:
 *   - every --vscode-* reference became a --dita-* host token (see TOKENS.md),
 *     so the sheet no longer knows which application is hosting it;
 *   - :root / .vscode-dark selectors also match a Shadow DOM host
 *     (:host / :host([data-scheme="dark"]));
 *   - \`body\` rules also match \`.dita-body\`, \`html.dv-conref-hot\` also
 *     matches \`:host(.dv-conref-hot)\` (the extra selector matches nothing in
 *     the other kind of host, so one sheet serves both);
 *   - the image button, context menu and toast read finer tokens
 *     (--dita-btn-*, --dita-menu-*, --dita-toast-*) that fall back to the
 *     shared ones, so a host that defines only the shared tokens is unchanged;
 *   - the two #c0392b literals in .hazardstatement use --color-danger-border
 *     (identical value by default; the extension now does the same).
 * A host supplies colours, fonts and sizes by defining the --dita-* tokens
 * (and may override the --color-* palette); it never edits this file.
 */
@layer dv-base, wh-compat;
@layer dv-base {
:host, :root {
  --body-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --code-font: 'SF Mono', Monaco, 'Cascadia Code', 'Consolas', monospace;
  --line-height: 1.6;
  --max-width: 900px;
  --color-border: #ddd;
  --table-border: #999;
  --color-note-bg: #f0f7ff;
  --color-warning-bg: #fffbf0;
  --color-danger-bg: #fef2f2;
  --color-important-bg: #f8f4ff;
  --color-tip-bg: #f0fdf4;
  --color-note-border: #4a90d9;
  --color-warning-border: #e6a23c;
  --color-danger-border: #c0392b;
  --color-important-border: #8e44ad;
  --color-tip-border: #27ae60;
  /* Bound directly to VS Code's own live theme variable (falls back to a
     light gray if it's ever unavailable) so this always tracks the real,
     current theme instead of relying on a manually-computed .vscode-dark
     class that can go stale relative to the actual active theme. */
  --color-code-bg: var(--dita-code-bg, #f8f8f8);
  --color-link: #2b6cb0;
  --color-code-lang-bg: var(--dita-code-inline-bg, #e8e8e8);
  --color-profiling-bg: #eaf7c9;
  --color-profiling-border: #b8d878;
  --color-profiling-label-bg: #8fb84e;
  --color-profiling-label-text: #2a3a12;
  --color-indexterm-chip-bg: #e6f0fa;
  --color-indexterm-chip-text: #2c5282;
  --color-comment-bg: #efefef;
  --color-comment-border: #c4c4c4;
  --color-comment-text: #6b6b6b;
  /* <draft-comment>: Oxygen's light-green review box with a dark-green rule
     on the right edge -- deliberately louder than the quiet XML-comment gray
     above, because a draft comment is an actionable review note. */
  --color-draft-comment-bg: #90ee90;
  --color-draft-comment-border: #006400;
  --color-draft-comment-text: #143d14;
  --color-menucascade-arrow: #767676;
  /* Broken-reference hints (.ref-error / .xref-broken): a muted rose that
     reads as an error without shouting -- distinct from the orange
     unresolved-keyref chip and the red danger callout. */
  --color-ref-error-bg: #f8efee;
  --color-ref-error-fg: #97534a;
  --color-ref-error-border: #dfc1bb;
}

.vscode-dark, :host([data-scheme="dark"]) {
  --color-border: #555;
  --table-border: #777;
  --color-note-bg: #1a2633;
  --color-warning-bg: #33281a;
  --color-danger-bg: #331a1a;
  --color-important-bg: #261a33;
  --color-tip-bg: #1a3326;
  --color-link: #6ab0f3;
  --color-code-bg: var(--dita-code-bg, #555);
  --color-code-lang-bg: var(--dita-code-inline-bg, #666);
  --color-profiling-bg: #3a4a1f;
  --color-profiling-border: #5a7530;
  --color-profiling-label-bg: #6b8f39;
  --color-profiling-label-text: #eef7dc;
  --color-indexterm-chip-bg: #1f2f42;
  --color-indexterm-chip-text: #9dc4ea;
  --color-comment-bg: #2b2b2b;
  --color-comment-border: #4d4d4d;
  --color-comment-text: #9a9a9a;
  /* Same green family as light, dimmed to sit on the dark canvas. */
  --color-draft-comment-bg: #1e3320;
  --color-draft-comment-border: #4c8f4c;
  --color-draft-comment-text: #b8dcb8;
  --color-menucascade-arrow: #aaaaaa;
  /* Semi-transparent rose over the dark canvas, same hue family as light. */
  --color-ref-error-bg: rgba(224, 133, 120, 0.12);
  --color-ref-error-fg: #d99a90;
  --color-ref-error-border: rgba(224, 133, 120, 0.45);
}

body, .dita-body {
  font-family: var(--body-font);
  font-size: 1em;
  line-height: var(--line-height);
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: var(--dita-fg);
}

/* Every source edit swaps this div's entire innerHTML in one mutation
   (see #dita-content-root's 'updateContent' message handler, shared by
   DitaViewerProvider.ts and MapViewerProvider.ts) -- not a small, targeted
   change the browser's default CSS Scroll Anchoring is designed for (it
   tries to auto-compensate scrollTop to keep whatever it picks as the
   "anchor node" visually fixed when content changes near the viewport).
   When virtually the entire subtree is replaced at once, the previous
   anchor node is gone and whatever the browser picks as a replacement has
   no reliable relationship to what was actually on screen, so its
   compensation can shift scroll position in ways that don't correspond to
   anything real -- consistent with the reported "typing edits far from
   the current scroll position occasionally causes an unexplained extra
   scroll shift" behavior. Turning it off here means scrollTop simply
   stays exactly where it was as a fixed number across the swap, which is
   what both providers' content-only update already assumes; the
   extension's own explicit logic (applyHighlightLine, scrollToLine -- the
   topic viewer only, map view has no scroll-sync of its own) is the only
   thing that should ever intentionally move it. */
#dita-content-root {
  overflow-anchor: none;
}

/* In-place mode switch (toolbar-persistence work): added to the OLD content
   root by the mode button's click handler the instant it fires, since its
   own label flips immediately while the new stage is still being rendered
   asynchronously on the host side (getModeToggleScript). Gives that gap a
   visible "switching" state instead of the button and the page silently
   disagreeing for a moment. Needs no matching removal -- applyModeStage
   (MapViewerProvider.ts) discards this exact node once the new stage lands
   and inserts a fresh, undimmed one in its place. */
#dita-content-root.mode-switching {
  opacity: 0.5;
  transition: opacity 0.1s ease-out;
  pointer-events: none;
  /* Positioning context for .dita-mode-switch-overlay below -- scoped to
     this class rather than added unconditionally so it never affects
     #dita-content-root's normal (non-switching) layout. */
  position: relative;
}

/* getModeToggleScript's delayed "still switching" overlay: only appended if
   a switch takes longer than its 400ms grace period (see that script's own
   comment for why), as a child of the OLD #dita-content-root, so it is
   scoped to the content area alone -- the toolbar above it stays fully
   visible and interactive throughout, which is the entire point of the
   in-place-switch work this belongs to. .dita-loading-spinner is the same
   spinner the full-reload path's book-mode placeholder uses
   (MapViewerProvider.ts's generateLoadingHtml); here it is a small overlay
   instead of a full-page one. */
.dita-mode-switch-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--dita-fg-muted, #999);
}

/* Topic article */
.topic > h1:first-child { margin-top: 0; }

/* Short description */
.shortdesc {
  background: var(--color-note-bg);
  color: var(--dita-fg-muted, var(--dita-fg));
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-size: 1.05em;
  line-height: 1.6;
}

/* Headings */
h1, h2, h3, h4, h5, h6 {
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  font-weight: 600;
}

h1 { font-size: 1.8em; border-bottom: 2px solid var(--color-border); padding-bottom: 0.3em; }
h2 { font-size: 1.5em; }
h3 { font-size: 1.3em; }
h4 { font-size: 1.15em; }

/* Paragraphs */
p { margin: 0.75em 0; }

/* Note boxes */
.note {
  border-left: 4px solid var(--color-note-border);
  background: var(--color-note-bg);
  color: var(--dita-fg);
  padding: 0.75rem 1rem;
  margin: 1rem 0;
  border-radius: 0 4px 4px 0;
}

.note__label { font-weight: 600; text-transform: capitalize; }
/* The note text sits in .note__body for the benefit of WebHelp-style css. In
   the own shell it stays inline, so the label and the text share a line as
   they always did (a block here pushes the text onto its own line). */
body:not(.wh_topic_page) .note__body,
.dita-body:not(.wh_topic_page) .note__body { display: inline; }
.note--warning { border-left-color: var(--color-warning-border); background: var(--color-warning-bg); }
.note--danger { border-left-color: var(--color-danger-border); background: var(--color-danger-bg); }
.note--important { border-left-color: var(--color-important-border); background: var(--color-important-bg); }
.note--tip { border-left-color: var(--color-tip-border); background: var(--color-tip-bg); }

/* Conref'd content: anything pulled in by conref / conkeyref / conrefend.
   Oxygen's Author mode paints it with a gray background and puts a jump
   button in the top-left corner; a flat opaque gray fights VS Code's themes
   (and the note/section tints underneath), so this is a translucent neutral
   that composes with whatever is behind it, plus a thin leading bar that
   stays visible on dark themes where a faint tint nearly vanishes.
   All of it is drawn as background layers on the element itself -- no
   ::before/::after (profiling already owns those on li/ul/ol and the
   non-inline elements) and no wrapper element. The renderer only emits
   data-conref when the preview opts in, so "Export as HTML" and the diff
   view never carry it. The jump icon is a background too, so it has no DOM
   of its own: the click zone is recomputed from the SAME custom properties
   below in conrefJumpScript.ts (getComputedStyle().getPropertyValue())
   -- the vars are the single source of truth, do not re-hardcode the
   numbers on either side. Padding on the block/inline variants gives the
   tint some air on both sides (so it reads as a chunk around the content
   rather than a tight underline) and keeps the leading bar (flush with
   the inner-border edge) clear of the first glyph. */
:host, :root {
  --color-conref-bg: rgba(128, 128, 128, 0.13);
  --color-conref-bar: rgba(128, 128, 128, 0.55);
  /* Oxygen paints the reuse badge as a few OPEN horizontal strokes (lines of
     text), not a filled/closed page rectangle -- strokes read as airy chrome on
     the translucent tint, whereas a solid glyph competes with content and, on
     dark themes, a white fill glowed. Three lines (not four) keep it lighter;
     the last runs a touch longer and gets a small right arrowhead so the same
     gesture means "jump to source". Light-mode grays below; .vscode-dark
     (after this block) lifts them so the strokes stay legible on dark. */
  --conref-jump-icon: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%3E%3Cg%20fill='none'%20stroke='%239c9c9c'%20stroke-width='1'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M2%204h7M2%208h7M2%2012h9'/%3E%3Cpath%20d='M9.5%2010.5l1.8%201.5-1.8%201.5'%20stroke='%23808080'/%3E%3C/g%3E%3C/svg%3E");
  /* Geometry read by both the paint rules below and the webview hit-test
     in conrefJumpScript.ts. Change here, both sides move together. */
  --conref-bar-width: 3px;
  --conref-icon-block-size: 16px;
  --conref-icon-block-offset: 3px;
  --conref-icon-cell-size: 15px;
  --conref-icon-cell-offset: 2px;
  --conref-icon-inline-size: 11px;
  --conref-icon-inline-offset: 1px;
  /* Inline slot: the padding-right reserved on the element so the icon
     sits clear of the trailing glyph. Derives as
     offset + size + 1px visual gap, but kept as a flat token so the
     script's hit-test reads the exact same number. */
  --conref-icon-inline-slot: 13px;
}
/* Dark-mode badge: same open-line glyph, lifted to light grays so the strokes
   stay legible over a dark canvas without glowing. Must sit AFTER the :root
   block -- .vscode-dark is on <html>, the same element :root targets, so it
   wins on source order, not specificity. */
.vscode-dark, :host([data-scheme="dark"]) {
  --conref-jump-icon: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%3E%3Cg%20fill='none'%20stroke='%238a8a8a'%20stroke-width='1'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M2%204h7M2%208h7M2%2012h9'/%3E%3Cpath%20d='M9.5%2010.5l1.8%201.5-1.8%201.5'%20stroke='%23a0a0a0'/%3E%3C/g%3E%3C/svg%3E");
}
[data-conref][data-conref] {
  background-repeat: no-repeat;
}
[data-conref="block"][data-conref] {
  /* top clears the icon (offset 3 + size 16 + a small gap, hardcoded to match
     the tokens above); left/right symmetric so the leading bar sits at
     the same distance from the first glyph as the right padding does
     from the last; bottom gives the tint some air under the text. */
  padding-top: 22px;
  padding-right: 10px;
  padding-bottom: 6px;
  padding-left: 10px;
  background-image:
    var(--conref-jump-icon),
    linear-gradient(var(--color-conref-bar), var(--color-conref-bar)),
    linear-gradient(var(--color-conref-bg), var(--color-conref-bg));
  background-position:
    var(--conref-icon-block-offset) var(--conref-icon-block-offset),
    left top,
    0 0;
  background-size:
    var(--conref-icon-block-size) var(--conref-icon-block-size),
    var(--conref-bar-width) 100%,
    auto;
}
/* A list's indent IS its padding-left (ul, ol { padding-left: 1.5em }); the
   longhand above would flatten it to 10px and push the markers out under the
   bar. Keep the indent and add the same 10px of air on top. */
ul[data-conref="block"][data-conref],
ol[data-conref="block"][data-conref],
.simple-list[data-conref="block"][data-conref] {
  padding-left: calc(1.5em + 10px);
}
/* A whole <note> reused: the generic block padding would replace .note's own
   0.75rem 1rem. Keep its horizontal padding (1rem already clears the 3px bar
   and the icon) and bottom; only the top yields, to the icon line. */
.note[data-conref="block"][data-conref] {
  padding: 22px 1rem 0.75rem 1rem;
}
[data-conref="inline"][data-conref] {
  /* left padding mirrors the block treatment on a smaller scale; slice
     (the default box-decoration-break) means only the very first line of
     a wrapped run gets the leading gap, which is what Oxygen shows too.
     padding-right is the slot; the icon hugs the right edge inside it. */
  padding: 0 var(--conref-icon-inline-slot) 0 3px;
  border-radius: 2px;
  background-image:
    var(--conref-jump-icon),
    linear-gradient(var(--color-conref-bg), var(--color-conref-bg));
  background-position:
    right var(--conref-icon-inline-offset) center,
    0 0;
  background-size:
    var(--conref-icon-inline-size) var(--conref-icon-inline-size),
    auto;
}
[data-conref="cell"][data-conref] {
  /* Reserve a left gutter so the top-left badge never sits on the first
     glyph -- a <td>'s default 0.75rem left padding is shorter than the
     16px icon, which is why the cell badge was overlapping "Cell A".
     Only padding-left is overridden; top/right/bottom keep the table's
     own 0.5rem/0.75rem so rows stay the same height and text tops stay
     aligned with non-reused sibling cells. */
  padding-left: calc(var(--conref-icon-cell-offset) + var(--conref-icon-cell-size) + 2px);
  background-image:
    var(--conref-jump-icon),
    linear-gradient(var(--color-conref-bg), var(--color-conref-bg));
  background-position:
    var(--conref-icon-cell-offset) var(--conref-icon-cell-offset),
    0 0;
  background-size:
    var(--conref-icon-cell-size) var(--conref-icon-cell-size),
    auto;
}
/* Set by the hover hit-test in conrefJumpScript.ts while the pointer is over
   the icon (a background cannot take its own cursor). */
html.dv-conref-hot [data-conref],
html.dv-conref-hot [data-conref] *,
:host(.dv-conref-hot) [data-conref],
:host(.dv-conref-hot) [data-conref] * {
  cursor: pointer;
}
/* Keyboard / screen-reader focus for the jump badge (see conrefJumpScript.ts:
   renderer.ts makes every mark focusable). The badge is a background, so the
   ring is drawn on the element that carries it. :focus-visible, not :focus, so
   a pointer click that lands on the element doesn't ring it -- matching the
   site-nav treatment. Negative offset keeps the ring inside the tint box so it
   never spills onto a neighbouring block. */
[data-conref][data-conref]:focus-visible {
  outline: 2px solid var(--dita-focus, #007fd4);
  outline-offset: -2px;
}
/* The single hidden node every reused element's aria-describedby points at
   (injected by conrefJumpScript.ts). It must be gone from the layout yet still
   present in the accessibility tree, so it is clipped rather than display:none
   -- display:none would remove the description screen readers announce on
   focus, defeating the whole affordance. */
.dv-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* Profiling / conditional-processing attribute highlighting (props,
   otherprops, audience, platform, product, base, importance, rev, status).
   Mirrors Oxygen's default "show profiling" style: a tinted box around the
   profiled content with a small label naming the attribute/value that
   matched, rather than hiding anything. Toggled off via body.hide-profiling
   (see the toolbar button in DitaViewerProvider.ts) -- pure CSS, no
   re-render needed. */
.profiled {
  /* .profiled applies directly to the real element (see injectBlockProfiling
     in renderer.ts), not a synthetic wrapper -- so we must NOT use border or
     padding on the left side: border takes box-model space shifting content
     and nested list markers, and any decoration on <li>/<ul>/<ol> visually
     interferes with the browser's list-marker positioning. box-shadow paints
     outward from the border-box edge without affecting layout, so the green
     highlight ring never pushes content or covers nested bullets/numbers.
     This box-shadow default is kept only for <li>/<ul>/<ol> (see the
     override right below, which switches everything else to a real
     border). */
  box-shadow: 0 0 0 1.5px var(--color-profiling-border);
  border-radius: 3px;
  background: none;
  padding: 0.4rem 0.6rem;
  margin: 0.5rem 0;
}
/* Every OTHER block-level profiled element (section, div, p, dl, note,
   ...) draws its highlight with a real border instead of the box-shadow
   above. Reported symptom: two independently-profiled block elements
   stacked directly next to each other (e.g. two sibling <section>s, each
   with its own profiling attribute) rendering with their left/right sides
   looking "not closed". box-shadow is purely a paint effect layered
   outside the border-box -- it has no guaranteed closed-rectangle
   semantics of its own the way an actual border does, and at a boundary
   where two elements' painted regions sit close together (their margins
   collapsed to the usual gap above), a thin 1.5px ring is exactly the
   kind of decoration where that can go visibly wrong. A real border
   doesn't share that ambiguity: border-left/right/top/bottom are each
   unconditionally part of the element's own box, drawn every time,
   regardless of what's rendered nearby. This is safe everywhere except
   <li>/<ul>/<ol> -- border-radius/border don't affect list-marker
   positioning on any other element, and for a block element with the
   default width: auto, adding a border doesn't change its outer width
   either (the browser narrows the content area to compensate, same as it
   already does for padding). */
.profiled:not(li):not(ul):not(ol):not(tr):not(.profiled--inline) {
  box-shadow: none;
  border: 1.5px solid var(--color-profiling-border);
}
/* <li>/<ul>/<ol> can't take the same real-border treatment above -- border
   is real box-model space, and shifting an <li>'s own border-box shifts
   where the browser hangs its list-marker, per the comment on .profiled
   itself. box-shadow (and, tried next, outline) turned out not to be
   reliable substitutes: both are paint-only effects layered outside the
   border-box, and reported symptoms kept recurring on <li> specifically
   whenever it had a block-level child like <p> inside it (plain
   text-only <li>s were fine) -- e.g. box-shadow's the exact thing that
   was going wrong for section before switching it to border, and outline
   reproduced the identical "right side won't close" symptom for a
   profiled <li> containing a <p>, plus introduced a new "crossing lines"
   regression that plain border sidesteps.
   Sidestepping the question of exactly which decoration property is safe
   in this Chromium build for a list-item box with block children: draw
   the ring with a real border, but on an absolutely-positioned ::before
   pseudo-element instead of on the <li> itself. An absolutely-positioned
   element is taken out of normal flow entirely, so it cannot move the
   list-marker (nothing about the <li>'s own box model changed -- no new
   border, no new padding, nothing the marker-positioning algorithm could
   react to) while still being a literal border on a literal box, with
   the same unambiguous every-side-drawn-every-time guarantee that fixed
   section. It also can't fragment across the <li>'s own wrapped lines the
   way an inline element's decoration can: this pseudo-element covers the
   <li>'s box exactly once, top to bottom, regardless of how many lines
   its content wraps to internally -- which is what rules out the
   crossing-lines regression outline introduced. */
.profiled:is(li, ul, ol) {
  position: relative;
  box-shadow: none;
}
.profiled:is(li, ul, ol)::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border: 1.5px solid var(--color-profiling-border);
  border-radius: 3px;
  pointer-events: none;
}
.profiled--inline {
  display: inline;

  padding: 0 0.2rem;
  margin: 0;
  border-radius: 2px;
  /* Deliberately NOT setting a custom line-height or box-decoration-break
     here (both were tried and reverted). box-decoration-break: clone
     closed the box on both sides at a line wrap, but the reference tool
     this preview is meant to match (Oxygen) leaves it open on purpose --
     previous line's trailing edge unclosed, next line's leading edge
     unclosed -- which is just the CSS default (slice) already gives us
     for free. And the extra line-height added to keep clone's padding
     from bleeding into neighbouring lines pushed up *every* line this
     element touches, including plain single-line usage, making profiled
     phrases visibly taller/inconsistent with surrounding text -- worse
     than the problem it was solving. Staying with the plain defaults here
     keeps single-line height consistent everywhere and matches Oxygen's
     open-sided wrap look. */
}
.profiled--inline .profiling-label {
  float: none;
  position: static;
  display: inline-flex;
  align-items: center;
  margin-left: 0.3em;
  vertical-align: middle;
}
/* No special containment here for the trailing .profiling-chip (unlike
   .profiled block-level handling below): earlier attempts to reserve
   vertical room via padding+line-height, or to shrink the chip itself to
   fit, both traded one visible problem for another (crossing borders on
   wrapped lines, or a chip that looks flatter/smaller than every other
   .profiling-chip elsewhere). Left at CSS defaults, matching Oxygen's own
   rendering and keeping height consistent whether or not this element
   happens to wrap. */
/* Clearfix: .profiling-label below is \`float: right\` so it can share the
   last line with short content (see the comment on .profiling-label) --
   but a float is intentionally excluded from its containing block's own
   height calculation unless that container is cleared or establishes a
   new block formatting context, and .profiled does neither on its own.
   When the label doesn't fit on the same line as the preceding text (long
   or wrapping content) it drops to a line of its own below -- and without
   this rule, .profiled's box-shadow border is sized from the non-floated
   text alone, so it closes *before* that dropped line: the label then
   visually sits outside/below its own green box, and can bleed into the
   top margin of the very next .profiled sibling, breaking what should be
   two clean, separate borders. The classic content:""; display:table;
   clear:both idiom forces an (invisible) trailing box that clears the
   float, so .profiled's own height -- and therefore its border -- always
   extends down to actually contain the label. Scoped away from
   .profiled--inline (label is float:none there, nothing to clear) and
   away from tr.profiled (a <tr> doesn't render ::after reliably, and its
   own label lives inside a <td> which already establishes its own block
   formatting context and needs no help containing floats).
*/
.profiled:not(.profiled--inline):not(tr)::after {
  content: '';
  display: table;
  clear: both;
}
/* float rather than a dedicated bottom-padding + position:absolute slot:
   the box no longer has to reserve a fixed amount of vertical space for
   the label regardless of how little content actually needs it (a
   single-line profiled step/bullet used to look disproportionately tall,
   with a big empty gap between the text and the label sitting below it).
   Floating right lets the label sit on the *same* line as short content
   for free, while still correctly dropping to its own line -- and staying
   right-aligned there, matching Oxygen's convention and the ditamap tree
   view's own box (see mapTypeMap.ts) -- whenever the preceding content is
   itself block-level (a nested list, a wrapped multi-line paragraph) and
   doesn't leave room on the same line. .profiled--inline above overrides
   this back to float:none, since a label attached to an inline phrase
   (ph/b/i/xref/...) needs to sit immediately next to that phrase
   mid-sentence, not escape to the edge of the whole paragraph. */
.profiling-label {
  float: right;
  display: flex;
  gap: 0.3rem;
  flex-wrap: wrap;
  margin-left: 0.5em;
}
.profiling-chip {
  background: var(--color-profiling-label-bg);
  color: var(--color-profiling-label-text);
  font-size: 0.7em;
  font-weight: 600;
  padding: 0.05rem 0.4rem;
  border-radius: 3px;
  white-space: nowrap;
}
.profiling-chip__value { font-weight: 400; }
/* Index term chips: small inline markers showing an authored <indexterm>'s
   term path right where it appears in the running text -- not a compiled,
   sorted back-of-book index (see the comment on topic/indexterm's renderer
   in baseTypeMap.ts for why: sorting only makes sense for scripts with a
   stable alphabetic/stroke order, so a generated index page would be
   meaningless for e.g. Chinese content). Deliberately understated (smaller,
   lower-contrast than profiling-chip) since these appear far more densely
   in typical content than profiling markers do, and shouldn't compete with
   the actual text for attention. */
.indexterm-chip {
  display: inline-block;
  background: var(--color-indexterm-chip-bg);
  color: var(--color-indexterm-chip-text);
  font-size: 0.72em;
  padding: 0.02rem 0.35rem;
  border-radius: 3px;
  white-space: nowrap;
  margin: 0 0.15em;
  cursor: default;
}
.indexterm-chip--ref { font-style: italic; }
.indexterm-chip__see { font-style: italic; opacity: 0.85; }
/* An XML comment's own text, shown where the author wrote it (Oxygen's Author
   mode does the same). Deliberately quiet -- muted colour, no border of its
   own -- because it is not document content: the reader should be able to see
   it, and to skip over it without the page looking broken. Block comments
   (one written between two blocks rather than inside a sentence) get a
   leading rule so the whole run reads as one comment instead of stray text. */
.dv-comment {
  background: var(--color-comment-bg);
  color: var(--color-comment-text);
  font-style: italic;
  border-radius: 3px;
  padding: 0 0.2em;
  white-space: pre-wrap;
  /* A wrapped inline comment must paint each line's box, not just the first. */
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.dv-comment--block {
  display: block;
  margin: 0.5em 0;
  padding: 0.15em 0.6em;
  border-left: 3px solid var(--color-comment-border);
  border-radius: 0 3px 3px 0;
}
/* <draft-comment> (topic/draft-comment): Oxygen Author-mode style review
   annotation -- a green box led by a bold "Comment {author}:" label, with a
   dark-green rule on the right edge so it reads as marginalia, not content.
   Inline by default (the element is legal inside a sentence); the --block
   variant is used between blocks, same split as .dv-comment--block. */
.draft-comment {
  background: var(--color-draft-comment-bg);
  color: var(--color-draft-comment-text);
  padding: 0.1em 0.4em;
  border-right: 3px solid var(--color-draft-comment-border);
  /* A wrapped inline comment must paint each line's box, not just the first. */
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.draft-comment--block {
  display: block;
  margin: 0.5em 0;
  padding: 0.35em 0.75em;
  border-right-width: 5px;
}
.draft-comment__label {
  font-weight: 700;
}
/* A link inside the box would take --color-link, which is only 3.8:1 on the
   light green (AA wants 4.5:1). Use the box's own text colour (8.7:1) and keep
   an underline so it still reads as a link. */
.draft-comment a,
.draft-comment .xref,
.draft-comment .link {
  color: inherit;
  text-decoration: underline;
}
body.hide-profiling .profiled,
.dita-body.hide-profiling .profiled {
  background: none;
  box-shadow: none;
  padding: 0;
  margin: 0;
}
/* The general reset above zeroes padding on every side, including left --
   correct for everything else profiling touches, but a profiled ul/ol
   relies on that left padding for its own children's marker gutter (see
   ul.profiled/ol.profiled above), not just for the now-hidden box. Without
   restoring it here, turning Flags off would silently break nested-list
   indentation for exactly the same reason it broke with the box visible,
   just conditionally instead of always. */
body.hide-profiling ul.profiled,
body.hide-profiling ol.profiled,
.dita-body.hide-profiling ul.profiled,
.dita-body.hide-profiling ol.profiled {
  padding-left: 1.5em;
}
body.hide-profiling .profiled--inline,
.dita-body.hide-profiling .profiled--inline { display: inline; }
body.hide-profiling .profiling-label,
.dita-body.hide-profiling .profiling-label { display: none; }

/* Phase 2 (the filter panel): actually hides content, unlike the toggle
   above which only hides the highlight decoration. !important because
   this needs to override whatever display value .profiled/.profiled--inline
   set, and nothing else in this stylesheet should ever legitimately want
   to re-show something the person explicitly filtered out. */
.profile-filtered-out { display: none !important; }

/* Lists */
ul, ol { padding-left: 1.5em; }
li { margin: 0.25em 0; }
/* Profiling on list elements: box-shadow doesn't affect layout, but the
   generic .profiled padding still overrides the base padding-left both
   rules above rely on. li's own padding-left is normally 0 (a plain li's
   marker-gutter comes entirely from its *parent* ul/ol's padding, not
   from the li itself) -- .profiled's shorthand would otherwise add
   0.6rem there, shifting a profiled li's text right of its plain
   siblings, so it's zeroed back out. ul/ol are the opposite case: their
   own padding-left of 1.5em IS the marker gutter their own <li> children
   need, so when the ul/ol itself is profiled, that 1.5em has to be
   restored (not just zeroed) or its children's markers lose their
   reserved space entirely and the whole nested list stops looking nested
   at all. The top/bottom padding is kept so the box-shadow ring has
   breathing room above and below the content either way. */
li.profiled { padding-left: 0; }
ul.profiled, ol.profiled { padding-left: 1.5em; }
.simple-list { list-style: none; padding-left: 1.5em; }

/* Definition lists */
dl { margin: 1em 0; }
.dlentry { margin: 0.5em 0; }
dt { font-weight: 600; margin-top: 0.5em; }
dd { margin-left: 1.5em; }

/* Tables */
table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.95em; border: 2px solid var(--table-border); }
table th, table td { border: 1px solid var(--table-border); padding: 0.5rem 0.75rem; text-align: left; vertical-align: top; overflow-wrap: break-word; }
table th { background: var(--color-code-bg); color: var(--dita-fg); font-weight: 600; }

/* Profiling on table rows: the generic .profiled treatment below (box-
   shadow ring + padding + margin) is built for ordinary block content and
   doesn't fit a <tr> living inside this table's border-collapse: collapse
   model. box-shadow paints independently of the collapsed border grid, so
   a ring drawn straight on a row can drift out of alignment with the
   row's actual cell edges (the "green block is offset" symptom), and two
   separately-profiled adjacent rows each painting their own independent
   ring don't share one continuous edge the way collapsed borders do,
   leaving a visible gap/seam between them (the "border between rows is
   incomplete" symptom). Coloring each cell's own border instead works
   *with* border-collapse: a shared edge between two profiled rows merges
   down to a single line, same as any other collapsed border, so
   consecutive profiled rows read as one unbroken green outline. */
tr.profiled {
  box-shadow: none;
  padding: 0;
  margin: 0;
  background: none;
}
tr.profiled > td,
tr.profiled > th {
  border-color: var(--color-profiling-border);
}
body.hide-profiling tr.profiled > td,
body.hide-profiling tr.profiled > th,
.dita-body.hide-profiling tr.profiled > td,
.dita-body.hide-profiling tr.profiled > th {
  border-color: var(--table-border);
}

/* CALS tables whose <colgroup> carries real colwidth hints (see
   baseTypeMap.ts's 'topic/table' renderer): with the default 'auto' table
   layout those widths are only a hint, and a column with a long unbroken
   run of CJK text (or any content wider than the column's proportional
   share) can force the browser to redistribute space away from a
   short-content column regardless of what colwidth says -- symptom: a
   narrow first column with a couple characters ends up wide, and a long
   multi-paragraph second column ends up squeezed. 'fixed' makes colgroup
   widths authoritative and independent of content. overflow-wrap above
   keeps long unbroken content from overflowing its now content-independent
   column. */
.cals-table--fixed-layout { table-layout: fixed; }

/* Simpletables are meant to be lighter-weight than CALS tables */
.simple-table th, .simple-table td { padding: 0.4rem 0.6rem; }
.simple-table th { background: transparent; border-bottom-width: 2px; }

/* Foreign content (MathML, embedded SVG) \u2014 DITA doesn't signal whether a
   <mathml>/<foreign> block is meant inline or as its own line the way
   <image>'s @placement does, so this stays in normal inline flow by
   default; a small margin just keeps it from crowding adjacent text. */
.foreign-content { margin: 0 0.15em; }

/* Images */
/* --dita-scale is the only remaining size hint here, driven by the DITA
   source's own @scale attribute -- it sizes the image relative to its OWN
   natural pixel dimensions via 'zoom'. Per-image display sizing (separate
   from @scale, and not tied to the DITA source at all) is applied at
   runtime as an inline width/max-width on the specific <img>, via the
   per-image zoom controls injected by the webview script -- see
   .dita-img-wrap / .dita-img-toolbar below. */
img { max-width: 100%; height: auto; border-radius: 4px; vertical-align: middle; cursor: zoom-in; zoom: var(--dita-scale, 1); }
.image-break { display: block; margin: 1rem 0; }
img[data-load-error] { cursor: default; }

/* Per-image zoom/maximize toolbar: a small overlay pinned to the image's
   own top-right corner, shown on hover (or keyboard focus-within, for
   accessibility) rather than a page-wide toolbar, since the control now
   only ever affects the one image it's attached to. Wrapper is an inline
   <span>, not a <div>, so it stays validly nestable inside inline DITA
   contexts like <p> without forcing a block break. */
.dita-img-wrap { position: relative; display: inline-block; max-width: 100%; line-height: 0; }
.dita-img-toolbar {
  position: absolute; top: 4px; right: 4px; z-index: 10;
  display: flex; gap: 2px;
  opacity: 0; pointer-events: none; transition: opacity 0.15s;
}
.dita-img-wrap:hover .dita-img-toolbar,
.dita-img-wrap:focus-within .dita-img-toolbar {
  opacity: 1; pointer-events: auto;
}
.dita-img-btn {
  padding: 1px 5px; border-radius: 3px; line-height: 1.5; font-size: 12px; cursor: pointer;
  border: 1px solid var(--dita-btn-border, var(--dita-border, #555));
  background: var(--dita-bg, rgba(30, 30, 30, 0.85));
  color: var(--dita-btn-fg, var(--dita-fg, #eee));
}
.dita-img-btn:hover { opacity: 0.85; }

/* Custom right-click "Copy Image" menu (see contextmenu handling in the
   webview script) -- styled to read as a native-ish context menu using
   VS Code's own menu theme tokens, since a real OS context menu isn't
   available consistently across every host this extension runs in. */
.dita-img-ctxmenu {
  position: fixed; z-index: 100000;
  background: var(--dita-menu-bg, var(--dita-bg-elevated, var(--dita-bg, #1e1e1e)));
  border: 1px solid var(--dita-menu-border, var(--dita-border, #454545));
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  padding: 2px;
  min-width: 140px;
}
.dita-img-ctxmenu-item {
  display: block; width: 100%; text-align: left;
  padding: 4px 10px; border: none; border-radius: 3px;
  font-size: 13px; cursor: pointer;
  background: transparent;
  color: var(--dita-menu-fg, var(--dita-fg, #ccc));
}
.dita-img-ctxmenu-item:hover,
.dita-img-ctxmenu-item:focus {
  background: var(--dita-menu-hover-bg, var(--dita-hover-bg, #2a2d2e));
  color: var(--dita-menu-hover-fg, var(--dita-selected-fg, var(--dita-fg, #ccc)));
  outline: none;
}
.dita-img-ctxmenu-item:disabled { cursor: default; opacity: 0.7; }
/* Group divider for the sidebar's multi-item context menu (see
   getSiteOpenSourceScript), matching how a native menu separates groups. */
.dita-img-ctxmenu-sep {
  height: 1px; margin: 2px 4px;
  background: var(--dita-menu-sep, var(--dita-border, #454545));
}

/* Transient feedback pill for the lightbox's Ctrl+C copy path, which has
   no menu item of its own to update the way the right-click menu does. */
.dita-img-toast {
  position: fixed; left: 50%; bottom: 48px; transform: translateX(-50%);
  z-index: 100001;
  background: var(--dita-toast-bg, var(--dita-bg-elevated, var(--dita-bg, #1e1e1e)));
  border: 1px solid var(--dita-toast-border, var(--dita-border, #454545));
  color: var(--dita-toast-fg, var(--dita-fg, #ccc));
  padding: 6px 14px; border-radius: 4px; font-size: 13px;
  /* UI chrome, not document content: stays sans-serif regardless of the
     reading-font toggle (Serif is a common choice there, and a serif toast
     reads noticeably slower for a quick transient message). */
  font-family: var(--dita-font, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  max-width: 92vw;
  /* Kept to one line: a short toast that wraps to two is more disruptive
     to read at a glance than one that's simply not padded to a fixed box
     width. The message itself is kept short enough to fit in the common
     case; text-overflow is only a safety net for an unusually long locale
     string or width-option label. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
}
/* For feedback tied to a top-of-page control (the width dropdown): a
   bottom toast is easy to miss entirely, or costs a big jump down to
   notice, right after the user's focus and click just landed at the top. */
.dita-img-toast--top { bottom: auto; top: 48px; }

/* Figures */
/* Left-aligned rather than centered: a fig's image should sit flush with
   the surrounding body text's left edge (and, inside a list item, with the
   li's text rather than its marker), matching how DITA authors read
   figures in Oxygen. figure has no left/right margin of its own, so this
   naturally follows whatever indent its containing block already has. */
figure { margin: 1.5rem 0; text-align: left; }
figcaption { font-style: italic; margin-top: 0.4rem; font-size: 0.95em; text-align: left; counter-increment: dita-fig; }

/* A figure's image is a block with no margin of its own. Inline, it sat in a
   line box (line-height leaves a strip under it) and, for placement="break",
   carried .image-break's 1rem bottom margin -- either way the caption floated
   well away from the picture it names. In the live preview enhanceImages()
   wraps every image in span.dita-img-wrap (inline-block), so the margin lives
   INSIDE the wrapper and the wrapper itself sits in a line box: both the
   descendant rule and the wrapper rule are needed. The wrapper shrinks to the
   image (fit-content) so the hover toolbar stays anchored to the picture. */
figure.fig img.image { display: block; margin: 0; }
figure.fig > .dita-img-wrap { display: block; width: fit-content; margin: 0; }
figure.fig > .dita-img-wrap + .dita-img-wrap,
figure.fig > img.image + img.image { margin-top: 0.5rem; }

/* Figure / table numbering ("Figure 1.", "Table 1."). Generated, not authored:
   each titled <figcaption> / <caption.tabletitle> bumps a counter and ::before
   prints it, so the markup needs no label spans (and the diff panel, which
   shares both elements, numbers the same way). Counters restart on a top-level
   topic only -- the way DITA-OT numbers per output file -- so nested topics
   continue the count and a Book page of many topics restarts per topic.
   Untitled figures and tables are not counted. The label words come from a
   custom property so a language only has to override the property. */
:root { --fig-label: "Figure "; --tbl-label: "Table "; }
:lang(zh) { --fig-label: "\u56FE "; --tbl-label: "\u8868 "; }
:lang(zh-TW), :lang(zh-HK), :lang(zh-MO), :lang(zh-Hant) { --fig-label: "\u5716 "; --tbl-label: "\u8868 "; }
article.topic:not(.topic .topic) { counter-reset: dita-fig dita-tbl; }
figcaption::before { content: var(--fig-label) counter(dita-fig) ". "; font-style: normal; font-weight: 600; }
caption.tabletitle,
caption.tabledesc {
  caption-side: top;
  text-align: left;
  font-size: 0.95em;
  padding: 0 0 0.4rem;
}
/* Only a titled caption is numbered: a table with just a <desc> has a caption
   (the desc lives in it) but no "Table N.". */
caption.tabletitle { counter-increment: dita-tbl; }
/* A table's desc follows the title inside the caption. On its own line and a
   little quieter, so the two do not read as one sentence ("Table 1. Torque
   Maximum values ..."). opacity, not a colour: it follows light and dark themes. */
caption.tabletitle .desc { display: block; opacity: 0.8; }
caption.tabletitle::before { content: var(--tbl-label) counter(dita-tbl) ". "; font-weight: 600; }

/* Code blocks */
pre.codeblock, pre.preformatted {
  background: var(--color-code-bg);
  color: var(--dita-fg);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 1rem;
  overflow-x: auto;
  font-family: var(--code-font);
  font-size: 0.9em;
  line-height: 1.5;
  position: relative;
}

/* Wraps a codeblock that has a language label. This element -- not the
   <pre> itself -- is what .codeblock-lang is positioned against: <pre>
   has overflow-x:auto for wide code, and an absolutely-positioned child of
   a scrolling box scrolls along with its content, so the label used to
   drift out of view as soon as the code was scrolled horizontally.
   .codeblock-wrap sits outside that scrolling area, so the label stays
   pinned to the visible top-right corner regardless of scroll position. */
.codeblock-wrap {
  position: relative;
}

.codeblock-lang {
  font-family: var(--code-font);
  font-size: 0.72em;
  background: var(--color-code-lang-bg);
  color: var(--dita-fg);
  padding: 0.1em 0.5em;
  border-radius: 0 3px 0 3px;
  position: absolute;
  top: 0;
  right: 0;
  pointer-events: none;
}

code {
  font-family: var(--code-font);
  font-size: 0.9em;
  color: var(--dita-fg);
  background: var(--color-code-bg);
  padding: 0.15em 0.3em;
  border-radius: 3px;
}

pre code { background: none; padding: 0; border-radius: 0; }

/* Links */
.xref { color: var(--color-link); text-decoration: none; }
.xref:hover { text-decoration: underline; }
.xref-external { font-style: italic; font-size: 0.9em; opacity: 0.7; }
/* Broken-reference hints (RenderContext.refError). A conref that pulled
   nothing renders as a dashed placeholder chip in place of the silently
   empty element; an empty xref whose target is gone keeps the arrow hint
   but reads as an error. Both carry the raw reference in title= and the
   referencing element's data-line range, so click-to-source and diff
   highlighting keep working on them. */
.ref-error {
  display: inline-block;
  padding: 0 0.4em;
  border: 1px dashed var(--color-ref-error-border);
  border-radius: 4px;
  background: var(--color-ref-error-bg);
  color: var(--color-ref-error-fg);
  font-size: 0.9em;
  font-style: normal;
  cursor: help;
}
/* The same chip in a block, list or table slot (see renderRefErrorPlaceholder):
   inline-block would drop the list marker and break the table cell. */
div.ref-error { display: block; width: fit-content; }
li.ref-error { display: list-item; }
td.ref-error { display: table-cell; }
.xref-broken {
  font-style: italic;
  font-size: 0.9em;
  color: var(--color-ref-error-fg);
  border-bottom: 1px dashed var(--color-ref-error-fg);
  cursor: help;
}
.link { color: var(--color-link); text-decoration: none; }
.link:hover { text-decoration: underline; }

/* Inline formatting */
.keyword { font-weight: 500; }
.term { font-style: italic; border-bottom: 1px dotted; }
/* Phrase span only: the highlight domain (b/i/u/tt/sup/sub/line-through/overline) now also carries the html5 \`ph\` token and must not be dimmed. overline is the one hi-d member rendered as a <span>, so it is excluded here too. */
span.ph:not(.unresolved-keyref):not(.overline) { opacity: 0.8; }
.overline { text-decoration: overline; }
.unresolved-keyref { opacity: 1; color: #e67e22; border: 1px dashed #e67e22; padding: 0 0.3em; border-radius: 3px; cursor: help; }

/* User Interface domain */
.uicontrol { font-weight: 500; color: var(--dita-link); }
.menucascade .uicontrol + .uicontrol::before { content: ' \u203A '; color: var(--color-menucascade-arrow); font-weight: normal; }
.wintitle { font-style: italic; font-weight: 600; }
.filepath { font-family: var(--code-font); font-size: 0.9em; padding: 0.1em 0.3em; background: var(--color-code-bg); border-radius: 3px; color: var(--dita-fg); }
.userinput { font-family: var(--code-font); font-size: 0.9em; padding: 0.1em 0.3em; background: var(--color-code-bg); border-radius: 3px; border: 1px dashed var(--color-border); color: var(--dita-fg); }
.systemoutput { font-family: var(--code-font); font-size: 0.9em; padding: 0.1em 0.3em; background: var(--color-code-bg); border-radius: 3px; color: var(--dita-fg); }
.apiname { font-family: var(--code-font); font-size: 0.9em; font-weight: 500; }
.parmname { font-family: var(--code-font); font-size: 0.9em; font-style: italic; }
.option { font-family: var(--code-font); font-size: 0.9em; color: var(--color-link); }
.cmdname { font-family: var(--code-font); font-size: 0.9em; font-weight: 600; }
.varname { font-family: var(--code-font); font-size: 0.9em; font-style: italic; color: var(--color-link); }
.msgnum { font-family: var(--code-font); font-size: 0.85em; padding: 0.1em 0.3em; border: 1px solid var(--color-border); border-radius: 3px; }
/* msgph: the variable/substitutable portion of a message (OASIS DITA 1.3.2,
   sec. 3.2.7.2) -- semantically a varname-like placeholder embedded in
   message text, not plain prose. Previously fell through to no dedicated
   rule and rendered indistinguishable from surrounding text. */
.msgph { font-family: var(--code-font); font-size: 0.9em; font-style: italic; padding: 0 0.2em; color: var(--color-link); }

/* Programming domain */
.codeph { font-family: var(--code-font); font-size: 0.9em; background: var(--color-code-bg); padding: 0.1em 0.3em; border-radius: 3px; color: var(--dita-fg); }
.synph { font-family: var(--code-font); font-size: 0.9em; }
.kwd { font-weight: 600; font-family: var(--code-font); }
.var { font-style: italic; font-family: var(--code-font); }
.oper { font-weight: 600; color: var(--color-link); }
.sep { color: var(--color-border); }
.delim { font-weight: 600; color: var(--color-link); }
.syntaxdiagram { border: 1px solid var(--color-border); border-radius: 4px; padding: 1rem; margin: 1rem 0; overflow-x: auto; }
.synblk { background: var(--color-code-bg); color: var(--dita-fg); border: 1px solid var(--color-border); border-radius: 4px; padding: 0.75rem; margin: 0.5rem 0; overflow-x: auto; font-family: var(--code-font); font-size: 0.9em; }
.synnote { font-size: 0.9em; margin: 0.5rem 0; padding: 0.5rem; border-left: 3px solid var(--color-border); }
.fragment { font-family: var(--code-font); font-size: 0.9em; }
.fragref { font-family: var(--code-font); font-size: 0.9em; color: var(--color-link); }

/* Software domain */
.screen { background: var(--color-code-bg); color: var(--dita-fg); border: 1px solid var(--color-border); border-radius: 4px; padding: 1rem; overflow-x: auto; font-family: var(--code-font); font-size: 0.9em; line-height: 1.5; white-space: pre-wrap; }
.msgph { font-family: var(--code-font); font-size: 0.9em; }
.msgblock { background: var(--color-code-bg); color: var(--dita-fg); border: 1px solid var(--color-border); border-radius: 4px; padding: 0.75rem; font-family: var(--code-font); font-size: 0.9em; white-space: pre-wrap; }

/* Body elements */
.lines { background: var(--color-code-bg); color: var(--dita-fg); border: 1px solid var(--color-border); border-radius: 4px; padding: 0.75rem 1rem; font-family: var(--code-font); font-size: 0.9em; line-height: 1.5; white-space: pre-wrap; }
.fn { font-size: 0.75em; vertical-align: super; cursor: help; color: var(--color-link); }
cite { font-style: italic; }
.boolean { font-family: var(--code-font); font-size: 0.9em; font-weight: 500; }
.tm { font-size: 0.75em; vertical-align: super; }
.body-div { margin: 0.75rem 0; }
.section-div { margin: 0.75rem 0; }
.figgroup { margin: 0.75rem 0; }

/* Parameter lists */
.parml { margin: 1em 0; }
.plentry { margin: 0.5em 0; }
.pt { font-weight: 600; font-family: var(--code-font); font-size: 0.95em; margin-top: 0.5em; }
.pd { margin-left: 1.5em; }

/* Abbreviation / Glossary */
.abbreviated-form { border-bottom: 1px dotted var(--color-border); cursor: help; }
.glossterm { font-weight: 600; font-style: italic; }
.glossdef { margin-left: 1.5em; }
.glossentry { margin: 1em 0; }

/* Hazard */
.hazardstatement { border-left: 4px solid var(--color-danger-border); background: var(--color-danger-bg); color: var(--dita-fg); padding: 0.75rem 1rem; margin: 1rem 0; border-radius: 0 4px 4px 0; }
.typeofhazard { font-weight: 600; color: var(--color-danger-border); }
.howtoavoid { margin: 0.5rem 0; }
.consequence { margin: 0.5rem 0; }

/* Other */

/* Related links */
.related-links { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid var(--color-border); }
.related-links h2 { font-size: 1.1em; margin-top: 0; }

/* Quotes */
blockquote { border-left: 3px solid var(--color-border); margin: 1rem 0; padding: 0.5rem 1rem; font-style: italic; }
q { font-style: italic; }

/* Section spacing */
section, .example { margin: 1.5rem 0; }

/* \u2500\u2500 DITAMAP tree view \u2500\u2500 */

.ditamap-container {
  padding: 0 0.5rem;
}

.map-title {
  font-size: 1.6em;
  font-weight: 600;
  margin: 0 0 1rem 0;
  padding-bottom: 0.3em;
  border-bottom: 2px solid var(--color-border);
}

/* BookMap title page: mainbooktitle headline with booktitlealt/subtitle beneath */
.book-titlepage {
  margin: 0 0 1.25rem 0;
  padding-bottom: 0.4em;
  border-bottom: 2px solid var(--color-border);
}

.book-titlepage .map-title {
  margin: 0;
  padding-bottom: 0;
  border-bottom: none;
  font-size: 1.9em;
}

.book-subtitle {
  margin: 0.2em 0 0 0;
  font-size: 1.05em;
  font-style: italic;
  opacity: 0.75;
}

/* \u2500\u2500 Book view: a whole .ditamap's topics on one page \u2500\u2500 */

.dita-book {
  padding: 0 0.5rem;
}

.dita-book-titlepage {
  margin: 0 0 2rem 0;
}

.dita-book-title {
  margin: 0;
  font-size: 1.9em;
  font-weight: 600;
}

.dita-book-topic {
  margin: 0 0 2.5rem 0;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--dita-border, currentColor);
}

.dita-book-topic:last-child {
  border-bottom: none;
}

/* BookMap division label above a topic's own title ("Chapter 1", "\u7B2C 1 \u7AE0"). */
.dita-book-role {
  margin: 0 0 0.35rem 0;
  font-size: 0.78em;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--dita-fg-muted, inherit);
}

.dita-book-division {
  margin: 2.5rem 0 1rem 0;
}

.dita-book-division-title {
  margin: 0;
}

.dita-book-missing,
.dita-book-error {
  margin: 1rem 0;
  padding: 0.5rem 0.75rem;
  border-left: 3px solid var(--dita-border, currentColor);
  color: var(--dita-fg-muted, inherit);
}

/* \u2500\u2500 Site view: one topic per page, with a host-rendered sidebar \u2500\u2500 */

/* One page beside a sidebar is not a full-pane reading page: start it at the
   same top padding as the host's sidebar header instead of the 2rem reading
   padding on .dita-body, so the page and sidebar line up. */
.dita-body.dita-body--site {
  padding-top: 0.75rem;
}

.dita-site-page {
  padding: 0 0.5rem;
}

/* BookMap division label above the page's own title ("Chapter 1", "\u7B2C 1 \u7AE0"). */
.dita-site-role {
  margin: 0 0 0.35rem 0;
  font-size: 0.78em;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--dita-fg-muted, inherit);
}

.dita-site-empty,
.dita-site-missing,
.dita-site-error {
  margin: 1rem 0;
  padding: 0.5rem 0.75rem;
  border-left: 3px solid var(--dita-border, currentColor);
  color: var(--dita-fg-muted, inherit);
}

.dita-site-missing code {
  background: var(--dita-code-inline-bg, var(--dita-code-bg, transparent));
  color: inherit;
}

.map-tree {
  list-style: none;
  padding-left: 1.2em;
  margin: 0.25em 0;
}

.map-tree--inline {
  padding-left: 0;
}

.map-tree-item {
  margin: 0.15em 0;
  padding: 0.25em 0.4em;
}

.map-tree-item--nav {
  cursor: pointer;
  border-radius: 4px;
  margin-left: -0.4em;
  transition: background-color 0.1s ease;
}

.map-tree-item--nav:hover {
  background-color: var(--dita-hover-bg, rgba(128, 128, 128, 0.1));
}

.map-tree-item--keydef {
  opacity: 0.7;
}

.map-tree-item--head {
  font-weight: 600;
}

.map-tree-item--group {
  border-left: 2px solid var(--color-border);
  padding-left: 0.5em;
}

.map-tree-icon {
  margin-right: 0.35em;
  font-size: 0.9em;
  user-select: none;
}

/* BookMap role badge (Chapter / Appendix / Part \u2026) */
.map-tree-badge {
  display: inline-block;
  margin-right: 0.45em;
  padding: 0.05em 0.45em;
  border-radius: 3px;
  font-size: 0.72em;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--color-link, #4a76c9);
  border: 1px solid currentColor;
  opacity: 0.85;
  vertical-align: 0.1em;
  user-select: none;
}

.map-tree-link {
  color: var(--color-link);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.map-tree-link:hover {
  text-decoration: underline;
}

.map-tree-label {
  vertical-align: middle;
}

.map-tree-label--keydef {
  font-style: italic;
  color: var(--dita-fg);
}

.map-tree-label--head {
  font-weight: 600;
}

/* Reltable */
.map-reltable {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.map-reltable-title {
  font-size: 1.1em;
  margin: 0 0 0.5rem 0;
}

.map-reltable-table {
  width: 100%;
  border-collapse: collapse;
}

.relheader th {
  font-weight: 600;
  background: var(--color-code-bg);
  color: var(--dita-fg);
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--color-border);
}

.relrow td {
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--color-border);
}

.relcell-content {
  display: block;
}

} /* @layer dv-base */
`;var Ga=`/*
 * Obsidian theme adapter for dita-core.
 *
 * This sheet is the only place that knows Obsidian's variable names. It runs
 * inside the preview's Shadow DOM, after dita-content.css, and does three jobs:
 *
 *   1. Define the host tokens (--dita-*) from Obsidian's variables, so the
 *      preview takes its colours, fonts and size from whatever theme is active.
 *   2. Derive the callout/profiling palette (--color-*) from Obsidian's colour
 *      palette with color-mix() against the page background. A derived colour
 *      is a function of the theme's own variables, so it is right in light and
 *      dark and in themes this file has never seen.
 *   3. Pick up the theme's heading look (--h1-size, --h1-color, ...).
 *
 * Obsidian defines its variables on <body>; custom properties inherit through
 * the shadow boundary, theme selectors do not. That is the isolation: a
 * theme's rules for \`table\`, \`code\`, \`a\`, \`blockquote\` cannot reach the
 * preview, while its variables still flow in.
 *
 * Users and theme authors can override anything from a CSS snippet by setting
 * a token on \`.dita-view\` (outer rules beat :host rules), e.g.
 *     .dita-view { --dita-link: #c2410c; --dita-note-bg: #eef; }
 * Hooks: every --dita-* token below, plus --dita-max-width and the
 * --dita-<kind>-bg / --dita-<kind>-border pairs for note, warning, danger,
 * important and tip.
 */

:host {
  /* Neutralise inherited text styling from the surrounding view (a theme that
     centres, letter-spaces or upper-cases .view-content must not leak in).
     Only inherited properties can leak through the shadow boundary, so those
     are reset one by one; the \`all\` shorthand does the same but is flagged by
     Obsidian's CSS lint. Custom properties are not touched, so tokens flow. */
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  font-stretch: normal;
  letter-spacing: normal;
  word-spacing: normal;
  text-align: start;
  text-indent: 0;
  text-transform: none;
  text-shadow: none;
  white-space: normal;
  word-break: normal;
  overflow-wrap: normal;
  hyphens: manual;
  tab-size: 8;
  direction: ltr;
  cursor: auto;
  visibility: visible;
  list-style: disc outside none;
  quotes: auto;
  display: block;
  box-sizing: border-box;

  /* Obsidian turns text selection off on much of its workspace chrome, and
     \`user-select: auto\` inherits that "none" through the shadow boundary, so
     the preview must say outright that its text can be selected and copied. */
  -webkit-user-select: text;
  user-select: text;

  /* 1. Host tokens */
  --dita-fg: var(--text-normal);
  --dita-fg-muted: var(--text-muted);
  --dita-bg: var(--background-primary);
  --dita-bg-elevated: var(--background-secondary);
  --dita-border: var(--background-modifier-border);
  --dita-focus: var(--interactive-accent);
  --dita-hover-bg: var(--background-modifier-hover);
  --dita-selected-fg: var(--text-on-accent);
  --dita-link: var(--link-color, var(--text-accent));
  --dita-code-bg: var(--code-background, var(--background-secondary));
  --dita-code-inline-bg: var(--code-background, var(--background-secondary));
  --dita-font: var(--font-text, var(--font-interface, sans-serif));

  /* Typography the core sheet reads */
  --body-font: var(--dita-font);
  --code-font: var(--font-monospace, ui-monospace, monospace);
  --line-height: var(--line-height-normal, 1.5);
  --max-width: var(--dita-max-width, var(--file-line-width, 900px));

  font-family: var(--dita-font);
  font-size: var(--font-text-size, 16px);
  color: var(--dita-fg);
  line-height: var(--line-height);

  /* 2. Palette, derived from the theme. The tint strength is 10% for panel
     backgrounds, which keeps text on them at the contrast the theme chose for
     its own page background. */
  --color-border: var(--dita-border);
  --table-border: var(--background-modifier-border-hover, var(--dita-border));
  --color-link: var(--dita-link);
  --color-code-bg: var(--dita-code-bg);
  --color-code-lang-bg: var(--dita-code-inline-bg);

  --color-note-bg: var(--dita-note-bg, color-mix(in srgb, var(--color-blue) 10%, var(--dita-bg)));
  --color-warning-bg: var(--dita-warning-bg, color-mix(in srgb, var(--color-orange) 10%, var(--dita-bg)));
  --color-danger-bg: var(--dita-danger-bg, color-mix(in srgb, var(--color-red) 10%, var(--dita-bg)));
  --color-important-bg: var(--dita-important-bg, color-mix(in srgb, var(--color-purple) 10%, var(--dita-bg)));
  --color-tip-bg: var(--dita-tip-bg, color-mix(in srgb, var(--color-green) 10%, var(--dita-bg)));
  --color-note-border: var(--dita-note-border, var(--color-blue));
  --color-warning-border: var(--dita-warning-border, var(--color-orange));
  --color-danger-border: var(--dita-danger-border, var(--color-red));
  --color-important-border: var(--dita-important-border, var(--color-purple));
  --color-tip-border: var(--dita-tip-border, var(--color-green));

  /* Conditional-processing highlight and index chips. Text on all of these is
     the theme's own body colour (chips: with a 20% accent cast), over a faint
     tint of the accent. The tint shares were chosen so that body text keeps
     4.5:1 against them even in a theme whose own text/background contrast is
     only ~5.6 (Solarized dark); test/theme.test.ts checks this against a set
     of theme archetypes. Raising a share makes the tint more visible and
     eventually fails that test -- brighter accents belong in the border. */
  --color-profiling-bg: color-mix(in srgb, var(--color-yellow) 10%, var(--dita-bg));
  --color-profiling-border: color-mix(in srgb, var(--color-yellow) 55%, var(--dita-bg));
  --color-profiling-label-bg: color-mix(in srgb, var(--color-yellow) 16%, var(--dita-bg));
  --color-profiling-label-text: var(--dita-fg);
  --color-indexterm-chip-bg: color-mix(in srgb, var(--color-blue) 8%, var(--dita-bg));
  --color-indexterm-chip-text: color-mix(in srgb, var(--color-blue) 20%, var(--dita-fg));
  --color-menucascade-arrow: var(--dita-fg-muted);

  /* Review annotations: XML comments, <draft-comment> and broken-reference
     hints. All three are derived here for the same reason as the callouts:
     the core sheet's own values are a fixed light/dark palette, and a theme
     that is neither would get a box that fights its page.

       - an XML comment is marginalia, so it stays quieter than body text;
       - a draft comment is an actionable review note, so it gets a green
         wash and a green rule, with body text on top;
       - a broken reference is an error worth noticing but not a danger
         callout: a rose tint and a dashed rose rule around text that stays
         at the theme's own contrast. The text colour is the theme's error
         colour when it has one (Obsidian's own themes do), and body colour
         otherwise -- some palettes have no red dark enough to read on their
         own page, and the rule and tint still mark the place. */
  --color-comment-bg: color-mix(in srgb, var(--dita-fg) 7%, var(--dita-bg));
  --color-comment-border: color-mix(in srgb, var(--dita-fg) 30%, var(--dita-bg));
  --color-comment-text: var(--dita-fg-muted);

  --color-draft-comment-bg: color-mix(in srgb, var(--color-green) 14%, var(--dita-bg));
  --color-draft-comment-border: color-mix(in srgb, var(--color-green) 70%, var(--dita-bg));
  --color-draft-comment-text: var(--dita-fg);

  --color-ref-error-bg: color-mix(in srgb, var(--text-error, var(--color-red)) 8%, var(--dita-bg));
  --color-ref-error-border: color-mix(in srgb, var(--text-error, var(--color-red)) 45%, var(--dita-bg));
  /* The theme's error colour, pulled a fifth of the way to body text: that is
     what keeps a theme's own red readable on a tint of itself, and a theme
     with no --text-error at all simply gets body text. */
  --color-ref-error-fg: color-mix(in srgb, var(--text-error, var(--dita-fg)) 80%, var(--dita-fg));

  --color-conref-bg: color-mix(in srgb, var(--dita-fg) 7%, transparent);
  --color-conref-bar: color-mix(in srgb, var(--dita-fg) 35%, transparent);
}

/* 3. Theme headings. Fallbacks are the core sheet's own sizes, so a theme that
   defines none of these changes nothing. */
.dita-body h1 { font-size: var(--h1-size, 1.8em); font-weight: var(--h1-weight, 600); color: var(--h1-color, inherit); font-family: var(--h1-font, inherit); }
.dita-body h2 { font-size: var(--h2-size, 1.5em); font-weight: var(--h2-weight, 600); color: var(--h2-color, inherit); font-family: var(--h2-font, inherit); }
.dita-body h3 { font-size: var(--h3-size, 1.3em); font-weight: var(--h3-weight, 600); color: var(--h3-color, inherit); font-family: var(--h3-font, inherit); }
.dita-body h4 { font-size: var(--h4-size, 1.15em); font-weight: var(--h4-weight, 600); color: var(--h4-color, inherit); font-family: var(--h4-font, inherit); }
.dita-body h5 { font-size: var(--h5-size, 1em); font-weight: var(--h5-weight, 600); color: var(--h5-color, inherit); font-family: var(--h5-font, inherit); }
.dita-body h6 { font-size: var(--h6-size, 1em); font-weight: var(--h6-weight, 600); color: var(--h6-color, inherit); font-family: var(--h6-font, inherit); }

/* Text selection and focus follow the theme's accent. */
::selection { background: var(--text-selection, color-mix(in srgb, var(--dita-focus) 30%, transparent)); }
:focus-visible { outline: 2px solid var(--dita-focus); outline-offset: 2px; }

/* 4. Nothing may widen the page. Long unbroken text (an inline code span, a
   file path, a URL) breaks where it must instead of running past the pane,
   which would put a horizontal scrollbar on the whole preview. Preformatted
   blocks do not wrap and scroll on their own, as the core sheet has it. */
.dita-body { overflow-wrap: anywhere; }

/* A formula cannot wrap (MathML has no line breaking), so one wider than the
   page scrolls inside its own box rather than taking the page with it. */
.dita-body .foreign-content {
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  vertical-align: middle;
}
`;var Ka=new WeakMap;function to(e){let t=Ka.get(e);if(!t){let r=e.defaultView??window;t=[ja,Ga].map(o=>{let i=new r.CSSStyleSheet;return i.replaceSync(o),i}),Ka.set(e,t)}return t}function Ya(e,t){return{insert:t.open+e+t.close,caret:t.open.length,select:e.length}}var Xa="{{caret}}";function Qa(e,t,r){let o=e.lastIndexOf(`
`,Math.max(0,t-1))+1,i=/^[ \t]*/.exec(e.slice(o,t))?.[0]??"",s=r.split(`
`).map((u,d)=>d===0?u:i+u).join(`
`),a=s.indexOf(Xa),c=a<0?s.length:a;return{insert:s.replace(Xa,""),caret:c,select:0}}function ro(e,t){let r=new DOMParser().parseFromString(`<!DOCTYPE html><body>${t}`,"text/html");e.replaceChildren(...Array.from(r.body.childNodes))}var Et="dita-viewer-topic";function Za(e,t){e.toggleClass("dita-hidden",!t)}var ae=class e extends G.TextFileView{constructor(r,o){super(r);this.plugin=o;this.mode=o.settings.defaultMode;let i=La(()=>this.containerEl?.win??window);this.scheduleRender=Gi(()=>{this.render()},()=>this.plugin.settings.previewDelayMs,i),this.scheduleOutlineRefresh=Gi(()=>{this.isMapFile()&&(this.envCache=void 0),ot(this.app,this.file)},()=>this.plugin.settings.previewDelayMs,i),this.profiling=new Wr({app:this.app,body:()=>this.body,container:()=>this.container,action:()=>this.profileAction,isIgnoredClick:n=>this.profileAction?.contains(n)||n.instanceOf(Element)&&n.closest(".modal-container")!==null,isMapFile:()=>this.isMapFile(),mode:()=>this.mode,addDependency:n=>this.dependencies.add(n),removeDependency:n=>this.dependencies.delete(n),markStale:()=>{this.previewStale=!0},render:()=>{this.render()},refreshFind:()=>this.interact.refreshFind(),saveLayout:()=>this.app.workspace.requestSaveLayout()}),this.hover=new jr({app:this.app,hoverParent:this,file:()=>this.file,host:()=>this.host,vaultRoot:()=>this.vaultRoot()}),this.nav=new Kr({app:this.app,file:()=>this.file,mode:()=>this.mode,vaultRoot:()=>this.vaultRoot(),editor:()=>this.editor,keys:()=>this.completionEnv()?.keys(),getViewData:()=>this.getViewData(),setMode:n=>this.setMode(n),showBackTo:n=>{if(!this.backAction)return;let s=n!==void 0&&n!==this.mode;Za(this.backAction,s),s&&n!==void 0&&this.backAction.setAttribute("aria-label",`Back to ${de[n]}`)},previewHost:()=>this.host,quietSync:()=>this.sync?.quiet(),offsetForLine:n=>this.sync?.offsetForLine(n),setPreviewScroll:n=>this.sync?.setPreviewScroll(n),nextFrame:n=>this.nextFrame(n),setSourceMode:n=>{n instanceof e&&n.setMode("source")}}),this.interact=new Yr({app:this.app,file:()=>this.file,mode:()=>this.mode,vaultRoot:()=>this.vaultRoot(),body:()=>this.body,shadow:()=>this.shadow,host:()=>this.host,container:()=>this.container,scroller:()=>this.scroller,editor:()=>this.editor,site:()=>this.site,nav:()=>this.nav,setPreviewScroll:n=>this.sync?.setPreviewScroll(n),quietSync:()=>this.sync?.quiet(),goBack:()=>this.goBack(),backMode:()=>this.nav.backMode})}plugin;mode;container;errorEl;editorEl;scroller;host;shadow;body;editor;modeAction;backAction;siteNav;site;pendingSitePage;dependencies=new Set;lintDependencies=new Set;rendering=!1;renderAgain=!1;previewStale=!0;scheduleRender;scheduleOutlineRefresh;sync;outlineMarkFrame=0;hover;get hoverPopover(){return this.hover.hoverPopover}set hoverPopover(r){this.hover.hoverPopover=r}idReader=Ba();nav;interact;eol=`
`;profiling;profileAction;getViewType(){return Et}getDisplayText(){return this.file?.basename??"DITA"}isMapFile(){return yt(this.file?.extension??"")}getIcon(){return"file-text"}canAcceptExtension(r){return zt(r)}async onOpen(){this.mode=Ns(this.mode,this.isMapFile()),this.contentEl.addClass("dita-pane"),this.container=this.contentEl.createDiv({cls:"dita-container"}),this.errorEl=this.container.createDiv({cls:"dita-error"}),this.errorEl.hide();let r=this.container.createDiv({cls:"dita-panes"});this.editorEl=r.createDiv({cls:"dita-source"}),this.siteNav=r.createDiv({cls:"dita-site-nav"}),this.scroller=r.createDiv({cls:"dita-scroller"}),this.host=this.scroller.createDiv({cls:"dita-view"}),this.shadow=this.host.attachShadow({mode:"open"}),this.shadow.adoptedStyleSheets=to(this.host.ownerDocument),this.body=this.shadow.createDiv({cls:"dita-body"}),this.body.id="dita-content-root";let o=this.shadow.createDiv({cls:"dv-visually-hidden",text:"Jump to the source of the reused content"});o.id="dv-conref-jump-hint",this.sync=new $r({scroller:this.scroller,shadow:this.shadow,editor:()=>this.editor,mode:()=>this.mode,nextFrame:s=>this.nextFrame(s),cancelFrame:s=>this.containerEl.win.cancelAnimationFrame(s),now:()=>this.containerEl.win.performance.now()}),this.shadow.addEventListener("click",s=>this.interact.onClick(s)),this.shadow.addEventListener("contextmenu",s=>this.interact.onContextMenu(s)),this.shadow.addEventListener("mouseover",s=>this.hover.onMove(s)),this.host.addEventListener("mouseleave",()=>this.hover.left()),this.shadow.addEventListener("pointermove",s=>this.nav.onConrefHover(s)),this.host.addEventListener("pointerleave",()=>this.host.classList.remove("dv-conref-hot")),this.scroller.tabIndex=-1,this.scroller.addEventListener("keydown",s=>this.interact.onKey(s)),this.scroller.addEventListener("scroll",()=>{this.sync.queueFromPreview(),this.markOutlineHeading()},{passive:!0}),this.editor=ra(this.editorEl,{text:this.data??"",onChange:s=>this.onEdited(s),onScroll:()=>this.sync.queueFromEditor(),onCursorLine:s=>{this.sync.revealLine(s),this.markOutlineHeading()},completion:aa(()=>this.completionEnv()),lint:s=>this.lintSource(s),onReference:(s,a)=>this.nav.openReference(s,a)}),this.backAction=this.addAction("arrow-left","Back to the previous view",()=>this.goBack()),Za(this.backAction,!1);let i=this.addAction("chevron-left","Previous topic",()=>this.site.step(-1));i.addClass("dita-site-step");let n=this.addAction("chevron-right","Next topic",()=>this.site.step(1));n.addClass("dita-site-step"),this.site=new Nr({app:this.app,hoverParent:this,el:this.siteNav,prevAction:i,nextAction:n,file:()=>this.file,mode:()=>this.mode,vaultRoot:()=>this.vaultRoot(),shadow:()=>this.shadow,markStale:()=>{this.previewStale=!0},render:()=>{this.render()},setPreviewScroll:s=>this.sync.setPreviewScroll(s),nextFrame:s=>this.nextFrame(s),openSource:(s,a,c)=>this.nav.openSource(s,a,c)}),this.takeSitePage(),this.siteNav.addEventListener("click",s=>this.site.onNavClick(s)),this.siteNav.addEventListener("mouseover",s=>this.site.onNavHover(s)),this.modeAction=this.addAction(Cr[this.mode],"View mode",s=>this.showModeMenu(s)),this.profileAction=this.addAction("filter","Conditional processing",()=>this.toggleProfilePanel()),this.profileAction.addClass("dita-profile-action"),this.profiling.attach(),this.updateScheme(),this.applyMode(),this.nav.applyPending()}envCache;completionEnv(){let r=this.file,o=this.app.vault.adapter;if(!(!r||!o.getBasePath)){if(this.envCache?.path!==r.path){let i=o.getBasePath();this.envCache={path:r.path,env:na({absPath:(0,oo.join)(i,r.path),vaultRoot:i,isMap:yt(r.extension)})}}return this.envCache.env}}outlineKeys(){return this.completionEnv()?.keys()}nextFrame(r){return this.containerEl.win.requestAnimationFrame(r)}async onClose(){this.scheduleRender.cancel(),this.scheduleOutlineRefresh.cancel(),this.sync?.destroy(),this.outlineMarkFrame&&this.containerEl.win.cancelAnimationFrame(this.outlineMarkFrame),this.interact.destroy(),this.hover.destroy(),this.profiling.destroy(),this.editor?.destroy()}getViewData(){let r=this.editor?this.editor.getText():this.data;return $a(r,this.eol)}setViewData(r,o){if(this.data=r,this.envCache=void 0,this.eol=Ia(r),this.file&&(this.mode==="site"||this.mode==="book")&&!this.isMapFile()&&(this.mode="reading",this.nav.clearBack(),this.container&&this.applyMode()),this.file&&this.site?.mapPath!==void 0&&this.site.mapPath!==this.file.path&&this.site.reset(),this.takeSitePage(),this.scheduleRender.cancel(),!this.editor){ot(this.app,this.file);return}this.editor.load(Ki(r),o),this.previewStale=!0,ot(this.app,this.file),this.nav.applyPending(),te(this.mode).preview&&this.render()}takeSitePage(){let r=this.pendingSitePage;!r||!this.site||!this.file||(this.pendingSitePage=void 0,this.file.path===r.file&&this.isMapFile()&&this.site.restore(r.page))}clear(){this.data="",this.nav.reset(),this.scheduleRender.cancel(),this.editor?.load("",!0),this.body?.replaceChildren(),this.profiling.reset(),this.site?.reset(),this.dependencies.clear(),this.lintDependencies.clear(),this.showError(void 0),this.previewStale=!0}getMode(){return this.mode}setMode(r){r!==this.mode&&((r==="site"||r==="book")&&!this.isMapFile()||(Di(r)!==Di(this.mode)&&(this.previewStale=!0,r==="site"&&this.sync?.setPreviewScroll(0)),this.nav.clearBack(),this.mode=r,this.applyMode(),this.app.workspace.requestSaveLayout()))}toggleMode(){this.setMode($s(this.mode))}getState(){let r={...super.getState(),mode:this.mode};this.profiling.isDefault||(r.profiling=this.profiling.state);let o=this.vaultRoot(),i=this.site?.current??this.pendingSitePage?.page,n=o&&i?pa(o,i):void 0;return n&&(r.sitePage=n),r}async setState(r,o){let i=r;this.mode=Dr(i?.mode,this.mode);let n=this.vaultRoot(),s=n?ua(n,i?.sitePage):void 0;s&&typeof i?.file=="string"&&(this.pendingSitePage={page:s,file:i.file},this.file?.path===i.file&&this.takeSitePage()),i&&"profiling"in i&&this.profiling.restore(i.profiling),this.container&&this.applyMode(),await super.setState(r,o)}setEphemeralState(r){this.nav.request(r)}onPaneMenu(r,o){super.onPaneMenu(r,o),r.addSeparator(),this.addModeItems(r)}showModeMenu(r){let o=new G.Menu;this.addModeItems(o),o.showAtMouseEvent(r)}addModeItems(r){let o=this.nav.backMode;o&&o!==this.mode&&(r.addItem(i=>i.setTitle(`Back to ${de[o]}`).setIcon("arrow-left").onClick(()=>this.setMode(o))),r.addSeparator());for(let i of Sr(this.isMapFile()))r.addItem(n=>n.setTitle(de[i]).setIcon(Cr[i]).setChecked(i===this.mode).onClick(()=>this.setMode(i)))}applyMode(){let r=te(this.mode);this.container.dataset.mode=this.mode,this.body?.classList.toggle("dita-body--site",this.mode==="site"),(0,G.setIcon)(this.modeAction,Cr[this.mode]),this.modeAction.setAttribute("aria-label",de[this.mode]),this.site?.updateActions(),this.updateBackAction(),this.profiling.setVisible(r.preview),r.preview||this.interact.closeFind(),r.preview&&this.previewStale&&this.file&&this.render(),this.markOutlineHeading(),r.editor&&this.nextFrame(()=>{this.editor.remeasure(),this.mode==="split"&&this.sync.syncNow()})}goBack(){let r=this.nav.backMode;r&&this.setMode(r)}updateBackAction(){this.nav.updateBackAction()}onEdited(r){this.data=r,this.requestSave(),this.previewStale=!0,this.scheduleOutlineRefresh(),te(this.mode).preview&&this.scheduleRender()}hasSource(){return te(this.mode).editor}applyWrap(r){let o=this.editor?.view;if(!o)return;let i=o.state.selection.main,n=Ya(o.state.sliceDoc(i.from,i.to),r);o.dispatch({changes:{from:i.from,to:i.to,insert:n.insert},selection:{anchor:i.from+n.caret,head:i.from+n.caret+n.select},scrollIntoView:!0}),o.focus()}applyStructure(r){let o=this.editor?.view;if(!o)return;let i=o.state.selection.main.head,n=Qa(o.state.sliceDoc(0,i),i,r.template);o.dispatch({changes:{from:i,insert:n.insert},selection:{anchor:i+n.caret},scrollIntoView:!0}),o.focus()}lintSource(r){let o=this.file,i=this.vaultRoot();if(this.lintDependencies=new Set,!o||!i)return[];let n=this.completionEnv(),s=new Set,a=hi({xml:r,absPath:(0,oo.join)(i,o.path),keys:n?.keys(),keyFiles:n?.keyFiles(),idsIn:this.idReader,collectDependencies:s});return this.lintDependencies=s,Ma(r.split(`
`),a)}dependsOnAbsolutePath(r){return this.dependencies.has(r)||this.lintDependencies.has(r)}async refresh(r){this.envCache=void 0,r!==void 0&&this.idReader.forget(r),this.editor?.recheck(),this.previewStale=!0,ot(this.app,this.file),te(this.mode).preview&&await this.render(),this.profiling.refreshPanel()}updateScheme(){if(!this.host)return;let r=this.host.ownerDocument.body.classList.contains("theme-dark");this.host.setAttribute("data-scheme",r?"dark":"light")}hasPreview(){return te(this.mode).preview}hasDitaval(){return this.profiling.hasDitaval()}toggleProfilePanel(){this.profiling.togglePanel()}chooseDitaval(){this.profiling.choose()}clearDitaval(){this.profiling.clear()}async render(){if(this.rendering){this.renderAgain=!0;return}this.rendering=!0;try{do{this.renderAgain=!1;try{this.renderOnce()}catch(r){console.error("DITA Viewer: render failed",r),this.showError(`DITA Viewer could not render this file: ${r instanceof Error?r.message:String(r)}`)}}while(this.renderAgain)}finally{this.rendering=!1}}renderOnce(){let r=this.file;if(!r)return;let o=this.app.vault.adapter;if(!(o instanceof G.FileSystemAdapter)){this.showError("DITA Viewer needs a vault stored on the local file system.");return}let i=o.getBasePath(),n=(0,oo.join)(i,r.path),s=this.scroller.scrollTop;this.profiling.reload();let a=this.profiling.filter(),c;if(this.isMapFile()&&this.mode==="site"){let d=Is({xml:this.data,absPath:n,vaultRoot:i,toResourceUrl:f=>o.getResourcePath((0,G.normalizePath)(f)),uiLanguage:G.moment.locale(),current:this.site.current,titleCache:this.site.titleCache,filter:a});if(c=d,d.error===void 0){let f=this.site.shown;this.site.applyResult(d,r.path),this.site.shown!==f&&this.app.workspace.requestSaveLayout()}}else this.isMapFile()&&this.mode==="book"?c=Bs({xml:this.data,absPath:n,vaultRoot:i,toResourceUrl:d=>o.getResourcePath((0,G.normalizePath)(d)),uiLanguage:G.moment.locale(),filter:a}):this.isMapFile()?c=Tr({xml:this.data,absPath:n,vaultRoot:i,uiLanguage:G.moment.locale()}):c=Ar({xml:this.data,absPath:n,vaultRoot:i,toResourceUrl:d=>o.getResourcePath((0,G.normalizePath)(d)),uiLanguage:G.moment.locale()});this.dependencies=c.dependencies;let u=this.profiling.dependency;if(u&&this.dependencies.add(u),c.error!==void 0){this.showError(c.error),this.site.clearPendingAnchor(),this.mode==="site"&&this.site.revertToShown();return}this.showError(void 0),ro(this.body,c.html),this.profiling.applyFilter(),this.interact.refreshFind(),this.previewStale=!1,this.updateScheme(),this.sync.setPreviewScroll(s),this.markOutlineHeading(),this.site.applyPendingAnchor()}showError(r){if(this.errorEl){if(r===void 0){this.errorEl.hide();return}this.errorEl.setText(r),this.errorEl.show()}}outlineLine(){if(this.editor){if(te(this.mode).editor){let r=this.editor.view.state;return r.doc.lineAt(r.selection.main.head).number-1}if(this.mode==="reading")return this.sync.lineAtPreviewTop()}}markOutlineHeading(){this.outlineMarkFrame||!this.file||(this.outlineMarkFrame=this.nextFrame(()=>{this.outlineMarkFrame=0,this.file&&Ua(this.app,this.file)}))}showSearch(){this.interact.showSearch()}vaultRoot(){let r=this.app.vault.adapter;return r instanceof G.FileSystemAdapter?r.getBasePath():void 0}};var Wt=require("obsidian");var it={defaultMode:{name:"Default view mode",desc:"How a DITA file opens the first time. Each pane then remembers the mode you last chose for it. Site and book views apply to .ditamap files; a .dita topic opens in reading view instead."},previewDelayMs:{name:"Live preview delay",desc:"How long to wait after you stop typing before the side-by-side preview updates, in milliseconds."}},Xi=50;function Ja(){let e={};for(let t of Me)e[t]=de[t];return[{...it.defaultMode,control:{type:"dropdown",key:"defaultMode",options:e}},{...it.previewDelayMs,control:{type:"slider",key:"previewDelayMs",min:Be.min,max:Be.max,step:Xi}}]}function el(e,t){return t==="defaultMode"||t==="previewDelayMs"?e[t]:void 0}function tl(e,t,r){if(t!=="defaultMode"&&t!=="previewDelayMs"||t==="defaultMode"&&!Oi(r)||t==="previewDelayMs"&&!(typeof r=="number"&&Number.isFinite(r)))return!1;let o=Rr({...e,[t]:r});return o.defaultMode===e.defaultMode&&o.previewDelayMs===e.previewDelayMs?!1:(Object.assign(e,o),!0)}var io=class extends Wt.PluginSettingTab{constructor(r,o,i){super(r,o);this.host=i}host;getSettingDefinitions(){return Ja()}getControlValue(r){return el(this.host.settings,r)}async setControlValue(r,o){tl(this.host.settings,r,o)&&await this.host.saveSettings()}display(){let{containerEl:r}=this;r.empty(),new Wt.Setting(r).setName(it.defaultMode.name).setDesc(it.defaultMode.desc).addDropdown(o=>{for(let i of Me)o.addOption(i,de[i]);o.setValue(this.host.settings.defaultMode).onChange(i=>this.setControlValue("defaultMode",i))}),new Wt.Setting(r).setName(it.previewDelayMs.name).setDesc(it.previewDelayMs.desc).addSlider(o=>o.setLimits(Be.min,Be.max,Xi).setValue(this.host.settings.previewDelayMs).setDynamicTooltip().onChange(i=>this.setControlValue("previewDelayMs",i)))}};var jt=require("path");function rl(e,t){let r=(0,jt.relative)(e,t);return r===""||!bt(r)}function ol(e,t){let r=(0,jt.dirname)(e),o=(0,jt.dirname)(t);return rl(r,o)||rl(o,r)}var le=require("obsidian"),il=require("path");var $p=Vi;function nl(e){let t=e.embedRegistry;if(!t||typeof t.isExtensionRegistered!="function"||typeof t.registerExtensions!="function"||typeof t.unregisterExtensions!="function")return console.warn("DITA Viewer: Obsidian has no embed registry here; DITA links will not preview on hover."),()=>{};let r=t,o=$p.filter(i=>!r.isExtensionRegistered(i));return o.length===0?()=>{}:(r.registerExtensions(o,(i,n,s)=>new Yi(i,n,s)),()=>r.unregisterExtensions(o))}var Yi=class extends le.Component{constructor(r,o,i){super();this.info=r;this.file=o;this.subpath=i}info;file;subpath;alive=!0;onunload(){this.alive=!1}async loadFile(){let{app:r,containerEl:o}=this.info;o.addClass("dita-embed");let i=r.vault.adapter;if(!(i instanceof le.FileSystemAdapter)){o.createDiv({cls:"dita-embed-error",text:"A DITA file can only be previewed from a vault on disk."});return}let n=i.getBasePath(),s=(0,il.join)(n,this.file.path),a=yt(this.file.extension),c;try{let v=await r.vault.cachedRead(this.file);c=a?Tr({xml:v,absPath:s,vaultRoot:n,uiLanguage:le.moment.locale()}):Ar({xml:v,absPath:s,vaultRoot:n,toResourceUrl:w=>i.getResourcePath((0,le.normalizePath)(w)),uiLanguage:le.moment.locale()})}catch(v){let w=v instanceof Error?v.message:String(v);o.createDiv({cls:"dita-embed-error",text:`Could not read ${this.file.path}: ${w}`});return}if(c.error!==void 0){o.createDiv({cls:"dita-embed-error",text:c.error});return}let u=o.createDiv({cls:"dita-view"}),d=u.attachShadow({mode:"open"});d.adoptedStyleSheets=to(u.ownerDocument);let f=d.createDiv({cls:"dita-body"});ro(f,c.html);let h=()=>u.setAttribute("data-scheme",u.ownerDocument.body.classList.contains("theme-dark")?"dark":"light");h(),this.registerEvent(r.workspace.on("css-change",h)),d.addEventListener("click",v=>this.onClick(v,n));let g=this.subpath.replace(/^#/,"");try{g=decodeURIComponent(g)}catch{}let x=g?We(g).elementId:void 0;x&&this.scrollWhenShown(u,()=>d.getElementById(x)?.scrollIntoView({block:"start"}))}scrollWhenShown(r,o,i=60){r.isConnected&&r.offsetHeight>0?o():i>0&&this.alive&&r.win.requestAnimationFrame(()=>this.scrollWhenShown(r,o,i-1))}onClick(r,o){let i=r.target?.closest("a[data-dita-href], a[href]");if(!i)return;r.preventDefault();let n=i.getAttribute("data-dita-href")??i.getAttribute("href")??"";if(Ze(n)){window.open(n,"_blank");return}let s=Ne(o,this.file.path,n),a=s&&this.info.app.vault.getAbstractFileByPath((0,le.normalizePath)(s.path));a instanceof le.TFile&&this.info.app.workspace.getLeaf(le.Keymap.isModEvent(r)).openFile(a)}};var sl=[{id:"b",name:"Bold (<b>)",open:"<b>",close:"</b>"},{id:"i",name:"Italic (<i>)",open:"<i>",close:"</i>"},{id:"u",name:"Underline (<u>)",open:"<u>",close:"</u>"},{id:"codeph",name:"Code phrase (<codeph>)",open:"<codeph>",close:"</codeph>"},{id:"cmd",name:"Command (<cmd>)",open:"<cmd>",close:"</cmd>"},{id:"filepath",name:"File path (<filepath>)",open:"<filepath>",close:"</filepath>"},{id:"userinput",name:"User input (<userinput>)",open:"<userinput>",close:"</userinput>"},{id:"term",name:"Term (<term>)",open:"<term>",close:"</term>"},{id:"ph",name:"Phrase (<ph>)",open:"<ph>",close:"</ph>"},{id:"q",name:"Quotation (<q>)",open:"<q>",close:"</q>"}],al=[{id:"step",name:"Step",template:`<step>
  <cmd>{{caret}}</cmd>
</step>`},{id:"note",name:"Note",template:`<note>
  <p>{{caret}}</p>
</note>`},{id:"table",name:"Table (two columns)",template:["<table>","  <title>{{caret}}</title>",'  <tgroup cols="2">',"    <thead>","      <row>","        <entry></entry>","        <entry></entry>","      </row>","    </thead>","    <tbody>","      <row>","        <entry></entry>","        <entry></entry>","      </row>","    </tbody>","  </tgroup>","</table>"].join(`
`)},{id:"ul",name:"Unordered list",template:`<ul>
  <li>{{caret}}</li>
</ul>`}];var no=class extends so.Plugin{settings={...Or};headings=new Jr;async onload(){this.settings=Rr(await this.loadData()),this.registerView(Et,t=>new ae(t,this)),this.registerExtensions(["dita","ditamap"],Et),this.addSettingTab(new io(this.app,this,this)),this.registerHoverLinkSource(Je,{display:"DITA Viewer",defaultMod:!0}),this.register(nl(this.app)),this.register(Wa(this.app,{isDita:t=>ha(t.path),headings:t=>this.outlineHeadings(t),leafFor:(t,r)=>this.leafShowing(r,t.leaf.group),activeLine:(t,r)=>{let o=this.leafShowing(r,t.leaf.group)?.view;return o instanceof ae?o.outlineLine():void 0}}));for(let t of Me)this.addCommand({id:`mode-${t}`,name:de[t],checkCallback:r=>{let o=this.app.workspace.getActiveViewOfType(ae);return!o||!Sr(o.isMapFile()).includes(t)?!1:(r||o.setMode(t),!0)}});this.addCommand({id:"toggle-mode",name:"Toggle reading view and source mode",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?(t||r.toggleMode(),!0):!1}}),this.addCommand({id:"wrap-in-element",name:"Wrap selection in an element",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?.hasSource()?(t||new Ut(this.app,sl,"Wrap in\u2026",o=>r.applyWrap(o)).open(),!0):!1}}),this.addCommand({id:"insert-structure",name:"Insert a structure",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?.hasSource()?(t||new Ut(this.app,al,"Insert\u2026",o=>r.applyStructure(o)).open(),!0):!1}}),this.addCommand({id:"profiling-panel",name:"Show or hide the conditional processing panel",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?.hasPreview()?(t||r.toggleProfilePanel(),!0):!1}}),this.addCommand({id:"apply-ditaval",name:"Apply a DITAVAL file",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?(t||r.chooseDitaval(),!0):!1}}),this.addCommand({id:"clear-ditaval",name:"Clear the DITAVAL file",checkCallback:t=>{let r=this.app.workspace.getActiveViewOfType(ae);return r?.hasDitaval()?(t||r.clearDitaval(),!0):!1}}),this.addCommand({id:"quick-switch",name:"Quick switch to a DITA file",callback:()=>new qr(this.app).open()}),this.registerEvent(this.app.workspace.on("css-change",()=>this.eachView(t=>t.updateScheme()))),this.registerEvent(this.app.vault.on("modify",t=>this.onVaultChange(t.path,tt(t.path)))),this.app.workspace.onLayoutReady(()=>{this.registerEvent(this.app.vault.on("create",t=>this.onVaultChange(t.path,tt(t.path),!0))),this.registerEvent(this.app.vault.on("delete",t=>{this.headings.forget(t.path),this.onVaultChange(t.path,tt(t.path),!0)})),this.registerEvent(this.app.vault.on("rename",(t,r)=>{this.headings.forget(r);let o=tt(t.path)||tt(r);this.onVaultChange(r,o,!0),this.onVaultChange(t.path,o,!0)}))})}async saveSettings(){await this.saveData(this.settings)}outlineHeadings(t){let r=this.eachViewOf(t)[0];return r?this.headings.headingsFor(t.path,r.getViewData(),tt(t.path),r.outlineKeys()):this.headings.lastKnown(t.path)}leafShowing(t,r){let o=this.app.workspace,i=o.getLeavesOfType(Et).filter(n=>n.view instanceof ae&&n.view.file===t);return Va(i,r,n=>n.group,o.getMostRecentLeaf())}eachViewOf(t){let r=[];return this.eachView(o=>{o.file===t&&r.push(o)}),r}eachView(t){for(let r of this.app.workspace.getLeavesOfType(Et))r.view instanceof ae&&t(r.view)}onVaultChange(t,r=!1,o=!1){let i=this.app.vault.adapter;if(!(i instanceof so.FileSystemAdapter))return;let n=i.getBasePath(),s=(0,Qi.join)(n,t);this.eachView(a=>{if(a.file?.path===t)return;(r&&o||a.dependsOnAbsolutePath(s)||r&&a.file!==null&&ol(s,(0,Qi.join)(n,a.file.path)))&&a.refresh(s)})}};
/*! Bundled license information:

sax/lib/sax.js:
  (*! http://mths.be/fromcodepoint v0.1.0 by @mathias *)
*/
